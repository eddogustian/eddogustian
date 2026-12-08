# Eddo Gustian — Technical Architecture & Operations Guide

Platform **Personal Branding, Katalog Produk & Konsultasi 1-on-1** bergaya **Editorial Minimalism + Product Studio Hub** yang 100% digerakkan oleh CMS internal (`/admin`), mendukung multi-halaman bilingual dengan **Bahasa Indonesia (`id`) sebagai default** tanpa prefix dan **Bahasa Inggris (`en`) via prefix `/en`**.

---

## 1. Arsitektur Sistem

```text
                        ┌────────────────────────────────────┐
                        │     Traefik v3.7 Reverse Proxy     │
                        │  (Shared VPS: TLS le, web network) │
                        └─────────────────┬──────────────────┘
                                          │
                        ┌─────────────────▼──────────────────┐
                        │   Next.js 16.5 (eddogustian_app)   │
                        │                                    │
                        │  • src/proxy.ts (/id/* -> 301 /*)  │
                        │  • Public Pages (/ & /en/*)        │
                        │  • Admin CMS (/admin, Auth.js v5)  │
                        │  • Server Actions (Zod + Resend)   │
                        │  • API (/api/health, /api/inquiries)│
                        │  • Tag Cache: "portfolio-content"  │
                        └────────┬─────────────────┬─────────┘
                                 │                 │
                ┌────────────────▼───┐        ┌────▼─────────────────┐
                │ Shared PostgreSQL  │        │    External APIs     │
                │ ("postgres" @ web) │        │ • GitHub OAuth       │
                │  7 Core Models     │        │ • Resend Email API   │
                └────────────────────┘        └──────────────────────┘
```

### Prinsip Desain Teknis
1. **Default Indonesian Routing & Redirect Clean URL (`src/proxy.ts`):**
   - Rute tanpa prefix (`/`, `/products`, `/konsultasi`, `/resume`, `/contact`, `/privacy`, `/terms`) secara langsung me-render locale `"id"`.
   - Rute `/en` dan `/en/*` me-render locale `"en"`.
   - Permintaan ke `/id` atau `/id/*` otomatis di-redirect **301** ke URL bersih tanpa `/id` melalui `src/proxy.ts` (konvensi Next.js 16 pengganti `middleware.ts`).
2. **100% CMS-Driven + Cache Tag Invalidation (`src/lib/portfolio.ts`):**
   - Seluruh teks UI, metrik Bento, daftar produk, studi kasus C-A-D-R, paket & checklist konsultasi, riwayat resume, dan dokumen legal dibaca via `getDynamicPortfolioData(locale)` dengan `unstable_cache` (`tags: ["portfolio-content"]`, `revalidate: 3600`).
   - Memiliki fallback otomatis ke `PORTFOLIO_DATA` (`src/data/fallback-portfolio.ts`) apabila database belum tersedia saat build time atau pada mode static export GitHub Pages.
   - Setiap mutasi di `/admin` melalui `src/actions/portfolio.ts` memanggil `revalidateTag("portfolio-content", { expire: 0 })` serta `revalidatePath` untuk seluruh 14 rute publik sehingga perubahan tampil instan.
3. **Database Layer (`src/lib/prisma.ts` & `prisma.config.ts`):**
   - Menggunakan **Prisma 7** dengan driver adapter resmi `@prisma/adapter-pg` dan connection pool `pg` (`Pool`).
4. **Keamanan & Autentikasi Admin (`src/auth.ts`):**
   - Menggunakan **Auth.js v5** (`next-auth@beta`) dengan provider **GitHub OAuth** dan strategi sesi JWT.
   - Akses dibatasi eksklusif lewat whitelist `ADMIN_GITHUB_ID` / `ADMIN_GITHUB_EMAIL` (fail-closed terhadap nilai placeholder) serta diverifikasi ulang di setiap Server Action melalui `requireAdminSession()`.

---

## 2. Peta Rute & Fitur Aplikasi

### Halaman Publik (`ID` Default & `EN`)
| Halaman | Rute ID (Default) | Rute EN | Deskripsi Fitur |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | `/en` | Hero two-tone, status availability emerald, 3-column bento metrics, stack strip, `01` Intro, `02` Produk Unggulan, `03` Studi Kasus C-A-D-R, `04` Preview Konsultasi 1-on-1, `05` Open Source, `06` Terhubung + JSON-LD `Person`. |
| **Produk & Layanan** | `/products` | `/en/products` | Katalog lengkap dengan filter kategori (`Semua`, `Layanan & Audit`, `SaaS & Produk Digital`, `Boilerplate & Template`, `Open Source & Tools`), Slide-Over Detail Drawer, dan tautan diskusi ke `/contact?topic=<slug>`. |
| **Konsultasi 1-on-1** | `/konsultasi` | `/en/konsultasi` | Hero + Metadata Bar (`HOST`, `FORMAT`, `LANG`), grid 2x2 topik (`Topic 01`–`04`), 3 paket durasi dengan perks, checklist persiapan, dan deliverables pasca sesi. |
| **Resume / CV** | `/resume` | `/en/resume` | Profil profesional, tombol unduh PDF (`/Eddo'sCV.pdf`), `01` Ringkasan, `02` Keahlian Teknis per kategori, `03` Pengalaman Kerja (*most recent first* + toggle tampilkan sebelumnya jika > 4), `04` Proyek Sorotan, `05` Pendidikan. |
| **Kontak & Intake** | `/contact` | `/en/contact` | Email langsung SLA 24 jam + `Copy Email`, switch mode form (*Proyek & Arsitektur* vs *Booking 1-on-1*) dengan auto-fill query param (`?package=`, `?topic=`), simpan ke DB + notifikasi Resend, serta grid sosial media. |
| **Kebijakan Privasi** | `/privacy` | `/en/privacy` | Dokumen legal bernomor (`01`–`07`) bilingual yang dikelola dari CMS + cross-link ke `/terms`. |
| **Ketentuan Layanan** | `/terms` | `/en/terms` | Dokumen ketentuan layanan bernomor (`01`–`08`) bilingual yang dikelola dari CMS + cross-link ke `/privacy`. |

### Fitur Global & Interaktif
- **Command Palette (`Ctrl + K` / `Cmd + K`):** Pencarian cepat terindeks untuk seluruh halaman, produk, paket konsultasi, pengalaman resume, studi kasus, serta aksi cepat (Salin Email, Switch `ID`/`EN`, Unduh CV PDF, akses `/admin`).
- **Slide-Over Detail Drawers:** Panel samping untuk membaca detail lengkap produk (deliverables, stack, harga) maupun studi kasus kerangka **C-A-D-R** (*Context, Architectural Decisions, Execution, Results*).
- **Floating Quick-Action Pill:** Tombol melayang di kanan bawah (*"Hai! Mau tanya apa?"*) untuk mengirim pertanyaan singkat dari halaman mana pun.
- **Healthcheck Endpoint (`/api/health`):** Menguji koneksi live ke PostgreSQL (`SELECT 1`) untuk Docker & Traefik healthcheck.

### Admin CMS 5-Tab (`/admin`)
1. **Produk & Layanan:** CRUD `ProductItem` (`SERVICE`, `SAAS`, `TEMPLATE`, `OPEN_SOURCE`), toggle `Unggulan Home`, serta sub-tab CRUD `CaseStudy` (C-A-D-R).
2. **Konsultasi 1-on-1:** CRUD `ConsultationPackage` (termasuk `perks` & badge `Recommended`) serta editor konten `/konsultasi` (4 topik, checklist persiapan, deliverables).
3. **Resume & Pengalaman:** CRUD `ResumeExperience` & `ResumeEducation`, plus editor ringkasan CV, URL PDF, keahlian teknis, dan proyek sorotan.
4. **Profil, Hero & Legal:** Editor `SiteConfig` untuk Hero, Bento Metrics, Intro `01`, Open Source `05`, menu navigasi, sosial media, footer, serta dokumen lengkap `/privacy` dan `/terms`.
5. **Inquiry Leads:** Daftar prospek dari formulir `/contact` dan quick-modal, filter & update status (`NEW`, `CONTACTED`, `CLOSED`), serta fitur balas email langsung via Resend.

---

## 3. Tech Stack & Tools yang Digunakan

| Kategori | Tool / Package | Versi (di `package.json` / Compose) | Fungsi & Kegunaan |
| :--- | :--- | :--- | :--- |
| **Core Framework** | Next.js (App Router + Turbopack) | `16.5.0` | Rendering multi-halaman bilingual, `output: "standalone"` (VPS) & `output: "export"` (GitHub Pages), `cacheComponents`, `partialPrefetching`, Server Actions, dan SEO `generateMetadata` (`hreflang`). |
| **UI Library** | React & React DOM | `19.3.1` | Server & Client Components untuk antarmuka interaktif dan streaming. |
| **Language** | TypeScript | `^5` | Type-safety penuh dari skema database hingga komponen UI dan Server Actions. |
| **Styling & Design** | Tailwind CSS + `@tailwindcss/turbopack` + `tw-animate-css` | `4.3.3` / `^1.4.0` | Utility-first styling dengan palet editorial (`#FAFAFA`, `#FFFFFF`, `#E4E4E7`, `#09090B`, `#10B981`) dan font `Plus Jakarta Sans` + `JetBrains Mono`. |
| **UI Primitives** | `@base-ui/react`, `shadcn`, `class-variance-authority`, `cn` | `^1.9.0` / `^4.24.1` | Komponen aksesibel (`Dialog`, `Sheet`, `Button`, `Input`, `Badge`, `Select`, `Textarea`) bergaya `base-nova`. |
| **Command Palette** | `cmdk` | `^1.1.1` | Modal pencarian power-user `Ctrl + K` / `Cmd + K`. |
| **Icons** | `lucide-react` + custom SVG brand icons | `^1.88.0` | Ikon UI teknis dan ikon brand (`GitHub`, `LinkedIn`, `X`, `Instagram`) di `src/components/icons/brand-icons.tsx`. |
| **Database** | PostgreSQL | `17-alpine` | Penyimpanan relasional & kolom `Json` bilingual untuk seluruh konten CMS dan leads. |
| **ORM & Adapter** | `prisma`, `@prisma/client`, `@prisma/adapter-pg`, `pg`, `tsx` | `^7.10.1` / `^8.23.1` | Manajemen skema, migrasi SQL, seeding TypeScript, dan query type-safe ke PostgreSQL 17. |
| **Authentication** | `next-auth` (Auth.js v5) | `^5.0.0-beta.32` | Autentikasi GitHub OAuth dengan proteksi whitelist admin (`ADMIN_GITHUB_ID` / `ADMIN_GITHUB_EMAIL`). |
| **Validation** | `zod` | `^4.6.7` | Validasi input formulir intake publik di Route Handler / Server Action sebelum masuk database. |
| **Transactional Email** | `resend` | `^6.42.0` | Pengiriman notifikasi lead baru dan balasan email langsung dari `/admin`. |
| **Containerization** | Docker & Docker Compose | `node:22-alpine`, `postgres:17-alpine` (lokal) | Lingkungan lokal terisolasi dan image multi-stage produksi yang ringan. |
| **Reverse Proxy** | Traefik (Shared VPS Infra) | `traefik:v3.7` | Terminasi HTTPS otomatis (`certresolver=le`, entrypoint `websecure`) via label Docker pada network eksternal `web`. |
| **CI/CD & Backup** | GitLab CI/CD, GitHub Actions, `deploy.sh`, `scripts/` | — | Pipeline `code-analysis` → `build` → `deploy` SSH zero-downtime + mirror statis GitHub Pages + backup `pg_dump` dari shared `postgres`. |

---

## 4. Skema Database (`prisma/schema.prisma`)

1. **`SiteConfig`**: Konfigurasi tunggal (`id = "default"`) berisi identitas Hero, 3 Bento Metrics, stack, domains, paragraf Intro, konten halaman `/konsultasi`, data Open Source, keahlian teknis & sorotan resume, dokumen legal (`privacyContent`, `termsContent`), navigasi, sosial media, dan footer.
2. **`ProductItem`**: Katalog item untuk `/products` dan Home (`SERVICE`, `SAAS`, `TEMPLATE`, `OPEN_SOURCE`) lengkap dengan `monogram`, `isFeatured`, `features` bilingual, dan detail drawer.
3. **`CaseStudy`**: Studi kasus teknis berbasis kerangka **C-A-D-R** (`context`, `decisions`, `execution`, `results`) dan metrik dampak.
4. **`ConsultationPackage`**: Paket durasi konsultasi 1-on-1 (`1-jam`, `2-jam` Recommended, `4-jam`) beserta daftar `perks`.
5. **`ResumeExperience`**: Riwayat pengalaman kerja (`role`, `company`, `employmentType`, `location`, `period`, `description`, `techStack`, `sortOrder`, `isVisible`).
6. **`ResumeEducation`**: Riwayat pendidikan formal (`degree`, `institution`, `period`, `note`, `sortOrder`).
7. **`InquiryLead`**: Data prospek yang masuk dari formulir `/contact` atau quick-action pill dengan status (`NEW`, `CONTACTED`, `CLOSED`) dan `adminNotes`.

---

## 5. Struktur Direktori Utama

```text
├── .env.example                   # Template environment lokal (.env.local)
├── .env.production.example        # Template environment produksi (VPS .env)
├── .github/workflows/
│   └── deploy-pages.yml           # GitHub Actions deploy mirror statis ke GitHub Pages
├── .gitlab-ci.yml                 # Pipeline GitLab CI/CD (code-analysis, build, deploy)
├── .npmrc                         # legacy-peer-deps=true untuk kompatibilitas React 19
├── ARCHITECTURE.md                # Dokumentasi teknis arsitektur & deployment (file ini)
├── Dockerfile                     # Multi-stage standalone Next.js build + Prisma CLI
├── README.md                      # Profil GitHub & CTA ke situs utama / dokumentasi teknis
├── deploy.sh                      # Zero-downtime rollout + migrasi Prisma + healthcheck
├── docker-compose.local.yml       # Stack lokal (postgres:17-alpine + node:22-alpine)
├── docker-compose.prod.yml        # Stack produksi (app -> network "web" Traefik + shared postgres)
├── next.config.ts                 # Mode dual: standalone (VPS) & static export (GitHub Pages)
├── prisma.config.ts               # Konfigurasi Prisma 7 (schema, migrations, seed, env)
├── scripts/
│   ├── backup-db.sh               # Skrip pg_dump dari shared container "postgres" (retensi 14 hari)
│   ├── build-gh-pages.mjs         # Static export Next.js (output: "export") ke ./out
│   └── init-prod-db.sql           # SQL inisialisasi user & DB khusus di shared Postgres VPS
├── public/Eddo'sCV.pdf            # File CV PDF yang diunduh dari halaman /resume
├── prisma/
│   ├── schema.prisma              # 7 model PostgreSQL
│   ├── seed.ts                    # Seeder idempoten bilingual (ID & EN)
│   └── migrations/                # Riwayat migrasi SQL
└── src/
    ├── auth.ts                    # Auth.js v5 GitHub OAuth + whitelist admin
    ├── proxy.ts                   # Redirect 301 /id/* -> /*
    ├── actions/portfolio.ts       # Public & Admin Server Actions + revalidateTag/Path
    ├── data/fallback-portfolio.ts # Data fallback statis PORTFOLIO_DATA
    ├── lib/
    │   ├── prisma.ts              # Singleton PrismaClient + @prisma/adapter-pg
    │   ├── portfolio.ts           # Query & unstable_cache ("portfolio-content")
    │   ├── i18n-routes.ts         # Helper localeHref, switchLocalePath, tLoc
    │   └── render-page.tsx        # Shared page metadata (hreflang) & view renderer
    ├── types/portfolio.ts         # Definisi TypeScript seluruh entitas CMS
    ├── components/
    │   ├── icons/brand-icons.tsx  # Ikon SVG GitHub, LinkedIn, X, Instagram
    │   ├── portfolio/             # SiteChrome, CommandPalette, Drawers, ContactIntakeForm
    │   ├── pages/                 # HomeView, ProductsView, KonsultasiView, ResumeView, ContactView, LegalView
    │   ├── admin/                 # 5 tab CMS (/admin)
    │   └── ui/                    # Primitives shadcn/base-ui
    └── app/
        ├── page.tsx, products/, konsultasi/, resume/, contact/, privacy/, terms/
        ├── en/                    # Mirror rute Bahasa Inggris (/en, /en/products, ...)
        ├── admin/page.tsx         # Dashboard Admin CMS
        └── api/
            ├── auth/[...nextauth]/route.ts
            ├── health/route.ts
            └── inquiries/route.ts # Public intake API (CORS untuk GitHub Pages mirror)
```

---

## 6. Menjalankan Secara Lokal (Docker)

### 1. Konfigurasi `.env.local`
Salin `.env.example` menjadi `.env.local` dan lengkapi variabelnya:

```env
DATABASE_URL=postgresql://portfolio_user:portfolio_local_password@db:5432/portfolio_dev?schema=public
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Generate dengan: openssl rand -base64 32
AUTH_SECRET=isi_random_string_32_karakter

# GitHub OAuth App (Callback: http://localhost:3000/api/auth/callback/github)
AUTH_GITHUB_ID=isi_client_id_github_oauth
AUTH_GITHUB_SECRET=isi_client_secret_github_oauth

# Whitelist Admin (cek numeric ID di https://api.github.com/users/<username>)
ADMIN_GITHUB_ID=12345678
ADMIN_GITHUB_EMAIL=email-github-anda@domain.com

# Resend Email Notification
RESEND_API_KEY=re_placeholder_key
NOTIFICATION_FROM_EMAIL=Portfolio Intake <onboarding@resend.dev>
NOTIFICATION_TO_EMAIL=hi@eddogustian.com
```

### 2. Jalankan Container, Migrasi & Seed
```bash
# Nyalakan PostgreSQL & Next.js dev server
docker compose -f docker-compose.local.yml up -d

# Jalankan migrasi & seed database (jika baru pertama kali setup)
docker compose -f docker-compose.local.yml exec web npx prisma migrate deploy
docker compose -f docker-compose.local.yml exec web npx prisma db seed
```

Akses aplikasi secara lokal:
- **Bahasa Indonesia (Default):** `http://localhost:3000/` (`/products`, `/konsultasi`, `/resume`, `/contact`, `/privacy`, `/terms`)
- **Bahasa Inggris:** `http://localhost:3000/en` (`/en/products`, `/en/konsultasi`, `/en/resume`, `/en/contact`, `/en/privacy`, `/en/terms`)
- **Admin CMS:** `http://localhost:3000/admin`
- **Healthcheck:** `http://localhost:3000/api/health`

*(Jika Anda mengubah `.env.local`, recreate container `web` agar env baru terbaca: `docker compose -f docker-compose.local.yml up -d --force-recreate web`.)*

---

## 7. Production Deployment (Shared Postgres + Traefik v3.7 + GitLab CI/CD)

Arsitektur produksi mengikuti setup infrastruktur shared VPS (`/project/server-infrastructure`):
- **Reverse Proxy:** Container `traefik:v3.7` pada external network `web` (TLS Let's Encrypt resolver `le`, redirect HTTP `:80` → HTTPS `:443`).
- **Database:** Shared container `postgres` yang terhubung ke network `web` (hostname internal `postgres:5432`).

### 1. Provisioning Database di Shared PostgreSQL (Sekali Saja)
```bash
# Edit password di scripts/init-prod-db.sql terlebih dahulu, lalu jalankan:
docker exec -i postgres psql -U postgres < scripts/init-prod-db.sql
```

### 2. Siapkan Direktori & `.env` Produksi di VPS
- Salin `.env.production.example` menjadi `.env` di direktori deploy (mis. `/srv/apps/eddogustian/.env`), atau simpan sebagai GitLab CI **File Variable** bernama `ENV_PRODUCTION`.
- Pastikan `DATABASE_URL` mengarah ke hostname **`postgres:5432`** (bukan `localhost` atau `db`):
  ```env
  DATABASE_URL=postgresql://eddogustian_user:PASSWORD_KUAT@postgres:5432/eddogustian_prod?schema=public
  ```

### 3. Build & Push Image ke Docker Hub (Manual dari Mesin Build)
Jika deploy langsung via Docker Hub (`kanandigital/eddogustian`) tanpa GitLab CI runner:
```bash
# 1. Build (disertai tag versi & alias prod/latest)
docker build -f Dockerfile \
  -t kanandigital/eddogustian:1.0.0-prod \
  -t kanandigital/eddogustian:latest \
  -t kanandigital/eddogustian:prod .

# 2. Login & Push ke Docker Hub
docker login
docker push kanandigital/eddogustian:1.0.0-prod
docker push kanandigital/eddogustian:prod
docker push kanandigital/eddogustian:latest

# 3. Update & Uji di VPS (di direktori /srv/apps/eddogustian)
docker compose -f docker-compose.prod.yml pull app
docker compose -f docker-compose.prod.yml run --rm --no-deps app npx prisma migrate deploy
docker compose -f docker-compose.prod.yml up -d
```

### 4. Variabel GitLab CI/CD (Opsional Otomatis)
Daftarkan di **Settings → CI/CD → Variables**:
- `SERVER_HOST`, `SERVER_PORT` (opsional, default `22`), `SERVER_USERNAME`, `SERVER_SSH_KEY` (masked), `VPS_DEPLOY_DIR` (mis. `/srv/apps/eddogustian`)
- `ENV_PRODUCTION` (tipe **File** berisi konfigurasi `.env` produksi)
- `DEPLOY_REGISTRY_USER` & `DEPLOY_REGISTRY_PASSWORD` (GitLab Deploy Token `read_registry`)

### 5. Zero-Downtime Rollout & Backup Otomatis
- Pipeline `.gitlab-ci.yml` menjalankan `code-analysis` (`prisma generate`, `tsc --noEmit`, `lint`, `build`) → `build-production-image` → `deploy_production` (menjalankan `deploy.sh` yang melakukan pull image, `npx prisma migrate deploy`, rolling update `app`, verifikasi `/api/health`, dan prune image lama).
- Jika melakukan seed data awal pertama kali di produksi:
  ```bash
  docker compose -f docker-compose.prod.yml exec app npx prisma db seed
  ```
- Daftarkan cron harian di VPS untuk backup database terkompresi (retensi 14 hari):
  ```cron
  0 2 * * * cd /srv/apps/eddogustian && ./scripts/backup-db.sh >> /var/log/eddogustian-backup.log 2>&1
  ```

---

## 8. GitHub Pages Mirror (`https://eddogustian.github.io/eddogustian/`)

Repository ini mendukung **dua target deployment dari satu codebase UI yang sama**:
1. **Production Full-Stack VPS (`https://eddogustian.kanandigital.com`):** Next.js `standalone` + PostgreSQL + `/admin` CMS.
2. **GitHub Pages Static Mirror (`https://eddogustian.github.io/eddogustian/`):** Next.js `output: "export"` via [`.github/workflows/deploy-pages.yml`](file:///project/eddogustian/.github/workflows/deploy-pages.yml) dan [`scripts/build-gh-pages.mjs`](file:///project/eddogustian/scripts/build-gh-pages.mjs).

### Cara Kerja Mirror
- Saat `npm run build:pages` dijalankan (oleh GitHub Actions pada setiap push ke `main` atau `master`), `actions/configure-pages@v5` mengisi `PAGES_BASE_PATH` secara otomatis, lalu [`next.config.ts`](file:///project/eddogustian/next.config.ts) beralih ke `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }` dan merender seluruh 14 rute publik (`/`, `/products`, `/konsultasi`, `/resume`, `/contact`, `/privacy`, `/terms`, `/en/*`) + `Eddo'sCV.pdf` + `.nojekyll` ke `./out`.
- Form kontak pada GitHub Pages mengirim payload melalui endpoint CORS-enabled `POST https://eddogustian.kanandigital.com/api/inquiries` ([`src/app/api/inquiries/route.ts`](file:///project/eddogustian/src/app/api/inquiries/route.ts)) agar tetap masuk ke PostgreSQL & Resend VPS.
- Aktifkan di GitHub: **Repository Settings → Pages → Build and deployment → Source: `GitHub Actions`**.
