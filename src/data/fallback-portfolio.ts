import type {
  CaseStudyData,
  ConsultationPackageData,
  ProductItemData,
  ResumeEducationData,
  ResumeExperienceData,
  SiteConfigData,
} from "@/types/portfolio";

export const PORTFOLIO_DATA: {
  siteConfig: SiteConfigData;
  products: ProductItemData[];
  caseStudies: CaseStudyData[];
  consultationPackages: ConsultationPackageData[];
  experiences: ResumeExperienceData[];
  educations: ResumeEducationData[];
} = {
  siteConfig: {
    id: "default",
    brandName: "Eddo Gustian",
    heroFirstName: "Eddo",
    heroLastName: "Gustian.",
    role: {
      id: "Senior Software Engineer & IT Consultant",
      en: "Senior Software Engineer & IT Consultant",
    },
    availabilityText: {
      id: "Tersedia untuk konsultasi & proyek baru",
      en: "Available for consulting & new projects",
    },
    isAvailable: true,
    bio: {
      id: "10+ tahun membangun produk digital & sistem backend skala produksi. Membantu tim engineering merancang arsitektur modern, infrastruktur reliable, dan workflow AI yang terukur.",
      en: "10+ years building digital products and production-grade backend systems. Helping engineering teams craft modern architectures, reliable infrastructure, and pragmatic AI workflows.",
    },
    metrics: [
      {
        label: { id: "Pengalaman", en: "Experience" },
        value: "10+ yrs",
        subtext: {
          id: "Membangun produk & sistem",
          en: "Building products & systems",
        },
      },
      {
        label: { id: "Dampak", en: "Impact" },
        value: "100K+",
        subtext: {
          id: "Pengguna & developer terbantu",
          en: "Users & developers helped",
        },
      },
      {
        label: { id: "Produk dibangun", en: "Products built" },
        value: "9+",
        subtext: {
          id: "platform · SaaS · tools",
          en: "platforms · SaaS · tools",
        },
      },
    ],
    coreStack: [
      "Laravel",
      "Next.js",
      "PostgreSQL",
      "Docker & NGINX",
      "Claude / AI Agents",
      "GitHub",
    ],
    domains: [
      { id: "Web", en: "Web" },
      { id: "Backend", en: "Backend" },
      { id: "AI Workflows", en: "AI Workflows" },
      { id: "Open Source", en: "Open Source" },
    ],
    introParagraphs: [
      {
        id: "Saya fokus merancang sistem yang tetap tenang saat traffic naik, mudah dirawat oleh tim ramping, dan punya batasan arsitektur yang jelas sejak hari pertama. Dari API transaksi bervolume tinggi hingga portal operasional internal, setiap trade-off teknis diukur dari reliabilitas dan kecepatan rilis.",
        en: "I focus on designing systems that stay calm under load, remain maintainable for lean teams, and establish clear architectural boundaries from day one. From high-throughput transactional APIs to internal enterprise portals, every technical trade-off is measured against reliability and shipping velocity.",
      },
      {
        id: "Selain membangun produk digital sendiri, saya mendampingi founder, CTO, dan engineering lead lewat sesi konsultasi 1-on-1 serta audit arsitektur agar keputusan teknologi tepat sasaran sebelum menulis ribuan baris kode.",
        en: "Alongside building my own digital products, I partner with founders, CTOs, and engineering leads through 1-on-1 advisory sessions and architecture audits to ensure high-leverage technical decisions before scaling codebases.",
      },
    ],
    sectionHeaders: {
      intro: {
        number: "01",
        title: { id: "Intro", en: "Intro" },
        subtitle: { id: "a quick read", en: "a quick read" },
      },
      featuredProducts: {
        number: "02",
        title: {
          id: "Layanan & Produk Unggulan",
          en: "Featured Services & Products",
        },
        subtitle: { id: "selected work & studio", en: "selected work & studio" },
      },
      caseStudies: {
        number: "03",
        title: {
          id: "Studi Kasus Terpilih",
          en: "Selected Case Studies",
        },
        subtitle: { id: "C-A-D-R breakdown", en: "C-A-D-R breakdown" },
      },
      consultation: {
        number: "04",
        title: {
          id: "Konsultasi 1-on-1",
          en: "1-on-1 Consultation",
        },
        subtitle: { id: "private advisory", en: "private advisory" },
      },
      openSource: {
        number: "05",
        title: {
          id: "Open Source & Tools",
          en: "Open Source & Tools",
        },
        subtitle: { id: "free utilities", en: "free utilities" },
      },
      connect: {
        number: "06",
        title: {
          id: "Terhubung",
          en: "Connect",
        },
        subtitle: { id: "say hello", en: "say hello" },
      },
    },
    consultationPageContent: {
      heroTitle: {
        id: "Konsultasi 1-on-1.",
        en: "Consultation 1-on-1.",
      },
      heroSubtitle: {
        id: "Arahan langsung dari praktisi 10+ tahun, bukan teoritis — pesan sesi privat kalau kamu sedang stuck di proyek nyata: review arsitektur, debug blocker, pilih stack, atau rancang workflow sistem.",
        en: "Direct guidance from a 10+ year practitioner, zero fluff — book a private session when you are stuck on a real project: architecture review, debugging blockers, stack selection, or system workflows.",
      },
      hostName: "Eddo Gustian",
      formatLabel: {
        id: "Google Meet · WIB",
        en: "Google Meet · WIB (UTC+7)",
      },
      langLabel: "ID · EN",
      topics: [
        {
          id: "topic-01",
          number: "Topic 01",
          title: {
            id: "Backend & System Architecture",
            en: "Backend & System Architecture",
          },
          description: {
            id: "Desain modular monolith vs microservices, idempotency transaksi, antrean background job, dan batas domain yang bersih.",
            en: "Modular monolith vs microservices trade-offs, transactional idempotency, background job queues, and clean domain boundaries.",
          },
          tags: ["System Design", "API", "Idempotency"],
        },
        {
          id: "topic-02",
          number: "Topic 02",
          title: {
            id: "AI-Assisted Development & Workflow",
            en: "AI-Assisted Development & Workflow",
          },
          description: {
            id: "Mengintegrasikan AI coding agents (Claude Code / LLM pipeline) ke repo produksi dengan guardrails dan evaluasi terukur.",
            en: "Integrating AI coding agents (Claude Code / LLM pipelines) into production repos with reliable guardrails and evals.",
          },
          tags: ["AI Agents", "LLM Evals", "SDLC"],
        },
        {
          id: "topic-03",
          number: "Topic 03",
          title: {
            id: "Database Performance & Scaling",
            en: "Database Performance & Scaling",
          },
          description: {
            id: "Bedah query lambat PostgreSQL, strategi indexing, locking concurrency, caching layer, hingga migrasi zero-downtime.",
            en: "Profiling slow PostgreSQL queries, indexing strategy, concurrency locking, caching layers, and zero-downtime migrations.",
          },
          tags: ["PostgreSQL", "Indexing", "Docker & NGINX"],
        },
        {
          id: "topic-04",
          number: "Topic 04",
          title: {
            id: "Project Review & Debug Blocker",
            en: "Project Review & Debug Blocker",
          },
          description: {
            id: "Pair-debugging bug sulit di produksi, code review PR kritis, atau validasi keputusan build vs buy sebelum deadline.",
            en: "Pair-debugging stubborn production issues, reviewing critical PRs, or validating build-vs-buy trade-offs before launch.",
          },
          tags: ["Code Review", "Debug Blocker", "Action Plan"],
        },
      ],
      prepChecklist: {
        id: [
          "Siapkan ringkasan konteks proyek & kendala utama (2–3 poin)",
          "Sertakan diagram arsitektur, skema DB, atau potongan kode terkait",
          "Tulis daftar pertanyaan prioritas agar sesi 100% fokus",
          "Pastikan akses repo/staging siap jika ingin live code walkthrough",
        ],
        en: [
          "Prepare a short 2–3 bullet summary of project context and blockers",
          "Share relevant architecture diagrams, DB schemas, or code snippets",
          "List top-priority questions so the session stays 100% focused",
          "Have repo or staging access ready if you want a live walkthrough",
        ],
      },
      deliverables: {
        id: [
          "Rekaman video & audio penuh sesi Google Meet",
          "Ringkasan Action Plan tertulis dalam 24 jam setelah sesi",
          "Rekomendasi stack, skema, atau referensi pattern yang dibahas",
          "Follow-up klarifikasi singkat via email dalam 7 hari",
        ],
        en: [
          "Full Google Meet video & audio recording of the session",
          "Written Action Plan summary delivered within 24 hours",
          "Recommended stack, schema tweaks, or architectural patterns discussed",
          "Short async email follow-up clarification within 7 days",
        ],
      },
      bottomCtaTitle: {
        id: "Got questions? Belum yakin paket mana yang pas?",
        en: "Got questions? Not sure which slot fits best?",
      },
      bottomCtaLabel: {
        id: "Ceritakan kebutuhanmu di halaman kontak →",
        en: "Tell me what you are working on →",
      },
    },
    openSourceData: {
      title: {
        id: "Utilitas gratis untuk developer & tim DevOps",
        en: "Free utilities for developers & DevOps teams",
      },
      description: {
        id: "Kumpulan starter CLI, template Docker + NGINX hardened untuk VPS Ubuntu, dan paket integrasi Laravel/Next.js yang saya pakai di proyek nyata.",
        en: "A curated set of CLI utilities, hardened Docker + NGINX templates for Ubuntu VPS, and Laravel/Next.js integration packages used in real production builds.",
      },
      highlights: [
        "CLI Utilities",
        "Docker Templates",
        "Integration Packages",
      ],
      githubUrl: "https://github.com/eddogustian",
      ctaLabel: {
        id: "GitHub · Lihat semua tools",
        en: "GitHub · Explore all tools",
      },
    },
    technicalSkills: [
      {
        id: "skill-backend",
        category: { id: "Backend", en: "Backend" },
        items: [
          "PHP 8.3 / Laravel",
          "Node.js / TypeScript",
          "Next.js Server Actions",
          "REST & Webhook Architecture",
          "Queue Workers & Idempotency",
        ],
      },
      {
        id: "skill-frontend",
        category: { id: "Frontend", en: "Frontend" },
        items: [
          "React 19 / Next.js App Router",
          "TypeScript Strict",
          "Tailwind CSS",
          "shadcn/ui & Design Systems",
          "SEO & Core Web Vitals",
        ],
      },
      {
        id: "skill-database",
        category: { id: "Database", en: "Database" },
        items: [
          "PostgreSQL 17",
          "Prisma ORM & Query Tuning",
          "Redis Caching & Locking",
          "Indexing & EXPLAIN ANALYZE",
          "Zero-Downtime Migrations",
        ],
      },
      {
        id: "skill-devops",
        category: {
          id: "DevOps & Infrastructure",
          en: "DevOps & Infrastructure",
        },
        items: [
          "Docker & Multi-Stage Builds",
          "NGINX Reverse Proxy & TLS",
          "Ubuntu VPS Hardening",
          "GitLab CI/CD Pipelines",
          "Automated pg_dump Backups",
        ],
      },
      {
        id: "skill-ai",
        category: { id: "AI & Automation", en: "AI & Automation" },
        items: [
          "Claude Code & Agentic SDLC",
          "Structured LLM Outputs (Zod)",
          "Hybrid RAG (pgvector + FTS)",
          "Workflow Automation",
          "Prompt Guardrails & Evals",
        ],
      },
    ],
    resumeSummary: {
      id: "Senior Software Engineer & IT Consultant dengan pengalaman lebih dari 10 tahun merancang, membangun, dan menskalakan produk digital serta infrastruktur backend di industri fintech, SaaS B2B, dan logistik enterprise. Terbiasa menjembatani kebutuhan bisnis dengan arsitektur teknis yang pragmatis, mulai dari desain skema PostgreSQL berkinerja tinggi, pengembangan aplikasi Next.js & Laravel, hingga otomatisasi deployment Docker + NGINX di VPS Ubuntu.",
      en: "Senior Software Engineer & IT Consultant with 10+ years of experience designing, building, and scaling digital products and backend infrastructure across fintech, B2B SaaS, and enterprise logistics. Skilled at translating business goals into pragmatic technical architectures—from high-performance PostgreSQL schemas and Next.js/Laravel platforms to automated Docker + NGINX deployments on Ubuntu VPS.",
    },
    resumeNotableProjects: [
      {
        id: "np-studio-cms",
        title: {
          id: "Editorial Studio Hub & Bilingual Prisma CMS",
          en: "Editorial Studio Hub & Bilingual Prisma CMS",
        },
        year: "2026",
        description: {
          id: "Arsitektur portal personal branding & konsultasi 100% CMS-driven dengan Next.js 16 App Router, PostgreSQL 17, Auth.js v5, dan invalidasi cache berbasis tag.",
          en: "100% CMS-driven personal branding & consulting hub built with Next.js 16 App Router, PostgreSQL 17, Auth.js v5, and tag-based cache revalidation.",
        },
        stack: ["Next.js 16", "Prisma 7", "PostgreSQL", "Docker"],
        url: "https://github.com/eddogustian",
      },
      {
        id: "np-idempotent-gateway",
        title: {
          id: "Idempotent Payment Webhook Dispatcher",
          en: "Idempotent Payment Webhook Dispatcher",
        },
        year: "2025",
        description: {
          id: "Service worker untuk memproses ratusan ribu notifikasi pembayaran per hari dengan deduplikasi atomik dan exponential backoff.",
          en: "Worker service processing hundreds of thousands of daily payment webhooks with atomic deduplication and exponential backoff.",
        },
        stack: ["Laravel", "PostgreSQL", "Redis", "Supervisor"],
        url: null,
      },
      {
        id: "np-vps-kit",
        title: {
          id: "Hardened VPS Docker + NGINX Blueprint",
          en: "Hardened VPS Docker + NGINX Blueprint",
        },
        year: "2025",
        description: {
          id: "Kumpulan konfigurasi produksi untuk deployment aplikasi Node.js/PHP di Ubuntu VPS lengkap dengan TLS otomatis dan rotasi backup database.",
          en: "Production-hardened blueprint for deploying Node.js/PHP apps on Ubuntu VPS with automated TLS and rotating database backups.",
        },
        stack: ["Docker", "NGINX", "Bash", "GitLab CI"],
        url: "https://github.com/eddogustian",
      },
    ],
    resumePdfUrl: "/Eddo'sCV.pdf",
    privacyContent: {
      eyebrow: { id: "Legal · Privasi", en: "Legal · Privacy" },
      title: { id: "Kebijakan Privasi.", en: "Privacy Policy." },
      updatedAt: {
        id: "Terakhir diperbarui: Desember 2026",
        en: "Last updated: December 2026",
      },
      intro: {
        id: "Kebijakan Privasi ini menjelaskan bagaimana situs eddogustian.com yang dikelola oleh Eddo Gustian mengumpulkan, menggunakan, dan melindungi informasi yang Anda kirimkan.",
        en: "This Privacy Policy explains how eddogustian.com, operated by Eddo Gustian, collects, uses, and safeguards the information you submit.",
      },
      sections: [
        {
          number: "01",
          title: { id: "Informasi yang Dikumpulkan", en: "Information Collected" },
          body: {
            id: "Saat Anda mengirim formulir kontak atau pemesanan sesi konsultasi 1-on-1, kami hanya menyimpan data yang Anda isi secara sadar: nama, alamat email, nama perusahaan (opsional), topik/paket, estimasi anggaran, dan isi pesan.",
            en: "When you submit a contact form or 1-on-1 consultation request, we only collect the information you voluntarily provide: name, email address, company (optional), topic/package, estimated budget, and message.",
          },
        },
        {
          number: "02",
          title: { id: "Tujuan Penggunaan Data", en: "How We Use Data" },
          body: {
            id: "Data digunakan semata-mata untuk menanggapi pertanyaan proyek, menjadwalkan sesi konsultasi, mengirimkan ringkasan action plan, dan komunikasi lanjutan yang Anda setujui. Kami tidak pernah menjual atau menyewakan data kepada pihak ketiga.",
            en: "Your data is used strictly to reply to project inquiries, schedule consultation sessions, deliver written action plans, and maintain agreed follow-ups. We never sell or rent personal data to third parties.",
          },
        },
        {
          number: "03",
          title: { id: "Penyimpanan & Keamanan", en: "Storage & Security" },
          body: {
            id: "Seluruh inquiry disimpan di database PostgreSQL terisolasi dengan kontrol akses terenkripsi (TLS/HTTPS) dan hanya dapat diakses oleh admin terautentikasi.",
            en: "All inquiries are stored in an isolated PostgreSQL database protected by encrypted transport (TLS/HTTPS) and restricted strictly to authenticated administrative access.",
          },
        },
        {
          number: "04",
          title: { id: "Layanan Pihak Ketiga", en: "Third-Party Services" },
          body: {
            id: "Pengiriman notifikasi email transaksional menggunakan layanan Resend, dan sesi tatap muka daring dilaksanakan melalui Google Meet sesuai jadwal yang disepakati.",
            en: "Transactional email notifications are delivered via Resend, and live advisory sessions are conducted over Google Meet at the scheduled time.",
          },
        },
        {
          number: "05",
          title: { id: "Cookie & Preferensi Bahasa", en: "Cookies & Locale Preference" },
          body: {
            id: "Kami menggunakan cookie fungsional minimal seperti preferensi bahasa (NEXT_LOCALE) serta cookie sesi aman khusus untuk autentikasi admin CMS.",
            en: "We use minimal functional cookies such as language preference (NEXT_LOCALE) and secure session cookies strictly for CMS admin authentication.",
          },
        },
        {
          number: "06",
          title: { id: "Retensi & Penghapusan Data", en: "Data Retention & Deletion" },
          body: {
            id: "Anda berhak meminta salinan, pembaruan, atau penghapusan permanen data inquiry Anda kapan saja dengan menghubungi email resmi kami.",
            en: "You may request access, correction, or permanent deletion of your inquiry data at any time by contacting our official email address.",
          },
        },
        {
          number: "07",
          title: { id: "Kontak Kebijakan Privasi", en: "Privacy Contact" },
          body: {
            id: "Pertanyaan terkait kebijakan privasi dapat dikirimkan ke hi@eddogustian.com dan akan ditindaklanjuti maksimal dalam 24 jam kerja.",
            en: "Questions regarding this Privacy Policy can be sent to hi@eddogustian.com and will be addressed within 24 business hours.",
          },
        },
      ],
    },
    termsContent: {
      eyebrow: { id: "Legal · Ketentuan", en: "Legal · Terms" },
      title: { id: "Ketentuan Layanan.", en: "Terms of Service." },
      updatedAt: {
        id: "Terakhir diperbarui: Desember 2026",
        en: "Last updated: December 2026",
      },
      intro: {
        id: "Dengan mengakses situs atau memesan layanan konsultasi, audit teknis, maupun produk digital dari Eddo Gustian, Anda menyetujui ketentuan berikut.",
        en: "By accessing this website or engaging consulting services, technical audits, or digital products from Eddo Gustian, you agree to the following terms.",
      },
      sections: [
        {
          number: "01",
          title: { id: "Ruang Lingkup Layanan", en: "Scope of Services" },
          body: {
            id: "Layanan mencakup konsultasi arsitektur 1-on-1, audit sistem, pendampingan engineering, serta distribusi boilerplate atau alat bantu digital sesuai cakupan yang disepakati tertulis.",
            en: "Services cover 1-on-1 architecture advisory, system audits, engineering leadership, and distribution of boilerplates or digital tools as agreed in writing.",
          },
        },
        {
          number: "02",
          title: { id: "Penjadwalan Sesi 1-on-1", en: "1-on-1 Scheduling" },
          body: {
            id: "Sesi konsultasi berlangsung sesuai durasi paket (1, 2, atau 4 jam) melalui Google Meet. Perubahan jadwal dapat dilakukan minimal 24 jam sebelum sesi dimulai.",
            en: "Consultation sessions run according to the selected slot (1, 2, or 4 hours) via Google Meet. Rescheduling is accepted at least 24 hours prior to the session.",
          },
        },
        {
          number: "03",
          title: { id: "Kerahasiaan (NDA)", en: "Confidentiality (NDA)" },
          body: {
            id: "Seluruh kode sumber, diagram arsitektur, kredensial, dan informasi bisnis yang dibagikan selama audit maupun sesi 1-on-1 dijaga kerahasiaannya secara ketat.",
            en: "All source code, architecture diagrams, credentials, and business context shared during audits or 1-on-1 sessions are treated as strictly confidential.",
          },
        },
        {
          number: "04",
          title: { id: "Hak Kekayaan Intelektual", en: "Intellectual Property" },
          body: {
            id: "Kode khusus yang dibuat dalam kontrak proyek menjadi milik klien setelah pelunasan. Boilerplate dan materi publik tetap mengikuti lisensi masing-masing repositori.",
            en: "Custom code delivered under client project contracts transfers upon final payment. Public boilerplates and materials remain governed by their respective licenses.",
          },
        },
        {
          number: "05",
          title: { id: "Pembayaran & Penagihan", en: "Fees & Invoicing" },
          body: {
            id: "Tarif proyek maupun sesi By Request dikonfirmasi melalui invoice resmi sebelum pekerjaan atau sesi dimulai.",
            en: "Project fees and By Request session rates are confirmed via official invoice prior to kickoff or session confirmation.",
          },
        },
        {
          number: "06",
          title: { id: "Batasan Rekomendasi Teknis", en: "Advisory Disclaimer" },
          body: {
            id: "Rekomendasi teknis diberikan berdasarkan kondisi terbaik dan informasi yang tersedia saat sesi; keputusan implementasi akhir di lingkungan produksi tetap berada pada tim klien.",
            en: "Technical recommendations are provided in good faith based on information available during the engagement; final production rollout decisions remain with the client team.",
          },
        },
        {
          number: "07",
          title: { id: "Perubahan Ketentuan", en: "Updates to Terms" },
          body: {
            id: "Ketentuan ini dapat diperbarui sewaktu-waktu menyesuaikan layanan terbaru tanpa mengurangi komitmen terhadap perjanjian aktif yang sedang berjalan.",
            en: "These terms may be updated periodically to reflect new offerings without altering commitments under active written agreements.",
          },
        },
        {
          number: "08",
          title: { id: "Hukum & Kontak", en: "Governing Law & Contact" },
          body: {
            id: "Ketentuan ini tunduk pada hukum Republik Indonesia. Hubungi hi@eddogustian.com apabila memerlukan perjanjian kerja sama khusus (MSA/NDA).",
            en: "These terms are governed by the laws of the Republic of Indonesia. Contact hi@eddogustian.com if a custom MSA or NDA is required.",
          },
        },
      ],
    },
    navLinks: [
      { id: "nav-produk", label: { id: "produk", en: "products" }, href: "/products" },
      { id: "nav-1on1", label: { id: "1-on-1", en: "1-on-1" }, href: "/konsultasi" },
      { id: "nav-resume", label: { id: "resume", en: "resume" }, href: "/resume" },
    ],
    socials: [
      {
        platform: "Instagram",
        handle: "@eddogustian7",
        url: "https://instagram.com/eddogustian7",
      },
      {
        platform: "Threads",
        handle: "@eddogustian7",
        url: "https://www.threads.com/@eddogustian7",
      },
      {
        platform: "TikTok",
        handle: "@eddogustian7",
        url: "https://www.tiktok.com/@eddogustian7",
      },
      {
        platform: "X",
        handle: "@eddogustian7",
        url: "https://x.com/eddogustian7",
      },
      {
        platform: "GitHub",
        handle: "@eddogustian",
        url: "https://github.com/eddogustian",
      },
      {
        platform: "LinkedIn",
        handle: "in/eddogustian7",
        url: "https://linkedin.com/in/eddogustian7",
      },
    ],
    contactEmail: "hi@eddogustian.com",
    responseTimeBadge: {
      id: "Biasanya saya balas dalam 24 jam",
      en: "Usually replies within 24 hours",
    },
    collaborationTitle: {
      id: "Yuk kerja sama.",
      en: "Let's work together.",
    },
    collaborationDesc: {
      id: "Ceritakan target produk, bottleneck arsitektur, atau kebutuhan konsultasi tim Anda. Saya akan balas dengan langkah awal yang konkret.",
      en: "Share your product goals, architecture bottlenecks, or advisory needs. I will reply with concrete next steps.",
    },
    floatingPillText: {
      id: "Hai! Mau tanya apa?",
      en: "Hi! Got a question?",
    },
    footerCopyright: "© 2026 Eddo Gustian",
    footerLinks: [
      { label: { id: "Privasi", en: "Privacy" }, href: "/privacy" },
      { label: { id: "Ketentuan", en: "Terms" }, href: "/terms" },
    ],
    releaseVersion: "v2026.12",
    locationText: { id: "Kota Bekasi", en: "Bekasi City" },
  },

  products: [
    // SERVICE (Layanan & Audit)
    {
      id: "prd-arch-audit",
      slug: "architecture-system-audit",
      category: "SERVICE",
      monogram: "AR",
      iconName: "ShieldCheck",
      title: {
        id: "Audit Arsitektur & Skalabilitas",
        en: "Architecture & Scalability Audit",
      },
      badge: { id: "Populer", en: "Popular" },
      shortDesc: {
        id: "Evaluasi mendalam bottleneck database, API latency, dan ketahanan deployment dalam 5 hari kerja.",
        en: "Deep evaluation of database bottlenecks, API latency, and deployment resilience within 5 business days.",
      },
      fullDesc: {
        id: "Layanan audit menyeluruh untuk tim yang merasakan sistem mulai melambat, biaya cloud membengkak, atau rilis fitur makin berisiko. Anda mendapatkan peta risiko teknis dan roadmap perbaikan terprioritas.",
        en: "A comprehensive audit for teams experiencing slowdowns, rising cloud bills, or risky deployments. You receive a clear risk map and prioritized remediation roadmap.",
      },
      features: {
        id: [
          "Profiling query PostgreSQL & strategi indexing",
          "Review concurrency, caching & queue reliability",
          "Audit konfigurasi Docker, NGINX & failover",
          "Sesi presentasi temuan bersama tim inti",
        ],
        en: [
          "PostgreSQL query profiling & indexing strategy",
          "Concurrency, caching & queue reliability review",
          "Docker, NGINX & failover configuration audit",
          "Executive & engineering readout presentation",
        ],
      },
      stack: ["PostgreSQL", "Next.js", "Laravel", "Docker"],
      priceLabel: { id: "Mulai Rp 12jt / audit", en: "From $850 / audit" },
      externalUrl: null,
      ctaLabel: { id: "Diskusi proyek", en: "Discuss project" },
      isFeatured: true,
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: "prd-fractional-lead",
      slug: "fractional-tech-lead-mvp",
      category: "SERVICE",
      monogram: "TL",
      iconName: "Cpu",
      title: {
        id: "Fractional Tech Lead & MVP Build",
        en: "Fractional Tech Lead & MVP Build",
      },
      badge: { id: "Slot terbatas", en: "Limited slots" },
      shortDesc: {
        id: "Bangun platform SaaS atau portal bisnis siap produksi dengan standar clean code dan CI/CD penuh.",
        en: "Build production-ready SaaS platforms or business portals with clean architecture and full CI/CD.",
      },
      fullDesc: {
        id: "Pendampingan teknis langsung dari fase perancangan skema data hingga rilis ke VPS atau cloud. Cocok untuk founder maupun tim internal yang butuh akselerasi rilis.",
        en: "Hands-on technical leadership from data modeling to production release on VPS or cloud. Ideal for founders or lean teams accelerating critical product launches.",
      },
      features: {
        id: [
          "Arsitektur Next.js App Router + PostgreSQL",
          "Autentikasi aman, RBAC & CMS terintegrasi",
          "Pipeline GitLab CI/CD + backup otomatis",
          "Handover dokumentasi & transfer pengetahuan tim",
        ],
        en: [
          "Next.js App Router + PostgreSQL architecture",
          "Secure auth, RBAC & integrated CMS",
          "GitLab CI/CD pipeline + automated backups",
          "Full documentation & team handover",
        ],
      },
      stack: ["Next.js", "TypeScript", "Prisma", "NGINX"],
      priceLabel: { id: "By Request", en: "By Request" },
      externalUrl: null,
      ctaLabel: { id: "Diskusi proyek", en: "Discuss project" },
      isFeatured: true,
      sortOrder: 2,
      isPublished: true,
    },

    // SAAS (SaaS & Produk Digital)
    {
      id: "prd-ops-triage",
      slug: "incident-triage-copilot",
      category: "SAAS",
      monogram: "IT",
      iconName: "Sparkles",
      title: {
        id: "Incident Triage Copilot",
        en: "Incident Triage Copilot",
      },
      badge: { id: "Produk Digital", en: "Digital Product" },
      shortDesc: {
        id: "Workspace AI terstruktur untuk merangkum log error, korelasi commit, dan menyusun draft post-mortem otomatis.",
        en: "Structured AI workspace to summarize error logs, correlate commits, and draft incident post-mortems automatically.",
      },
      fullDesc: {
        id: "Dibangun untuk tim on-call yang lelah memilah log tersebar di berbagai service. Menggabungkan structured outputs dengan rule deterministik.",
        en: "Built for on-call engineering teams tired of sifting through scattered service logs. Combines structured LLM outputs with deterministic triage rules.",
      },
      features: {
        id: [
          "Ekstraksi root-cause terstruktur berbasis Zod",
          "Korelasi deployment GitLab & error trace",
          "Ekspor draft post-mortem ke Markdown / Notion",
        ],
        en: [
          "Zod-validated structured root-cause extraction",
          "GitLab deployment & error trace correlation",
          "One-click Markdown / Notion post-mortem export",
        ],
      },
      stack: ["Next.js", "PostgreSQL", "Claude AI", "TypeScript"],
      priceLabel: { id: "Early Access", en: "Early Access" },
      externalUrl: "https://github.com/eddogustian",
      ctaLabel: { id: "Kunjungi situs", en: "Visit site" },
      isFeatured: true,
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: "prd-invoice-ledger",
      slug: "reconcile-ledger-saas",
      category: "SAAS",
      monogram: "RL",
      iconName: "Database",
      title: {
        id: "ReconcileLedger Core",
        en: "ReconcileLedger Core",
      },
      badge: { id: "B2B SaaS", en: "B2B SaaS" },
      shortDesc: {
        id: "Engine pencocokan mutasi bank dan settlement payment gateway otomatis untuk tim finance & SaaS.",
        en: "Automated bank mutation and payment gateway settlement reconciliation engine for finance & SaaS teams.",
      },
      fullDesc: {
        id: "Menghilangkan rekonsiliasi manual spreadsheet dengan matching rule idempotent, audit trail penuh, dan deteksi anomali biaya admin.",
        en: "Replaces brittle spreadsheet reconciliation with idempotent matching rules, full audit trails, and automated fee anomaly detection.",
      },
      features: {
        id: [
          "Parser multi-format mutasi & webhook gateway",
          "Audit trail perubahan status tak bisa diubah",
          "Ekspor laporan siap tutup buku bulanan",
        ],
        en: [
          "Multi-format statement & gateway webhook parser",
          "Immutable ledger status audit trail",
          "Month-end close ready reconciliation exports",
        ],
      },
      stack: ["Laravel", "PostgreSQL", "Redis", "Docker"],
      priceLabel: { id: "By Request", en: "By Request" },
      externalUrl: null,
      ctaLabel: { id: "Diskusi proyek", en: "Discuss project" },
      isFeatured: false,
      sortOrder: 4,
      isPublished: true,
    },

    // TEMPLATE (Boilerplate & Template)
    {
      id: "prd-editorial-hub",
      slug: "editorial-cms-hub-starter",
      category: "TEMPLATE",
      monogram: "NX",
      iconName: "LayoutTemplate",
      title: {
        id: "Editorial Studio Hub + Prisma CMS",
        en: "Editorial Studio Hub + Prisma CMS",
      },
      badge: { id: "Populer", en: "Popular" },
      shortDesc: {
        id: "Boilerplate Next.js App Router bilingual, Auth.js v5, PostgreSQL CMS, dan Command Palette siap VPS.",
        en: "Bilingual Next.js App Router boilerplate with Auth.js v5, PostgreSQL CMS, and Command Palette ready for VPS.",
      },
      fullDesc: {
        id: "Pondasi siap pakai untuk konsultan, studio independen, maupun senior engineer yang ingin langsung online dengan kontrol konten 100% dari dashboard admin.",
        en: "Production-ready foundation for consultants, indie studios, and senior engineers wanting instant bilingual publishing and full CMS control.",
      },
      features: {
        id: [
          "Routing bilingual default ID + /en & hreflang SEO",
          "Auth.js v5 GitHub OAuth dengan whitelist admin",
          "Tag-based cache revalidation instan dari /admin",
          "Dockerfile standalone + GitLab CI siap deploy",
        ],
        en: [
          "Default ID + /en bilingual routing & hreflang SEO",
          "Auth.js v5 GitHub OAuth with admin allowlist",
          "Instant tag-based cache revalidation from /admin",
          "Standalone Dockerfile + ready-to-run GitLab CI",
        ],
      },
      stack: ["Next.js 16", "Prisma 7", "Tailwind 4", "Docker"],
      priceLabel: { id: "Lisensi Komersial", en: "Commercial License" },
      externalUrl: "https://github.com/eddogustian",
      ctaLabel: { id: "Kunjungi situs", en: "Visit site" },
      isFeatured: true,
      sortOrder: 5,
      isPublished: true,
    },
    {
      id: "prd-laravel-saas-core",
      slug: "laravel-multi-tenant-core",
      category: "TEMPLATE",
      monogram: "LV",
      iconName: "Boxes",
      title: {
        id: "Laravel Multi-Tenant SaaS Core",
        en: "Laravel Multi-Tenant SaaS Core",
      },
      badge: null,
      shortDesc: {
        id: "Starter kit B2B SaaS dengan isolasi tenant, audit log, webhook queue, dan Docker stack.",
        en: "B2B SaaS starter kit featuring tenant isolation, audit logging, webhook queues, and Docker stack.",
      },
      fullDesc: {
        id: "Memangkas 4–6 minggu setup awal proyek B2B dengan struktur modul bersih, test coverage inti, dan monitoring siap pakai.",
        en: "Cuts 4–6 weeks off initial B2B SaaS setup with clean domain modules, core test suites, and production observability.",
      },
      features: {
        id: [
          "Role & permission scoped per organisasi",
          "Idempotent webhook processor + Horizon",
          "Konfigurasi PostgreSQL + Redis Docker Compose",
        ],
        en: [
          "Organization-scoped roles & permissions",
          "Idempotent webhook processor + Horizon",
          "PostgreSQL + Redis Docker Compose setup",
        ],
      },
      stack: ["Laravel", "PostgreSQL", "Redis", "Docker"],
      priceLabel: { id: "Tersedia", en: "Available" },
      externalUrl: "https://github.com/eddogustian",
      ctaLabel: { id: "Kunjungi situs", en: "Visit site" },
      isFeatured: false,
      sortOrder: 6,
      isPublished: true,
    },

    // OPEN_SOURCE (Open Source & Tools)
    {
      id: "prd-vps-blueprint",
      slug: "ubuntu-vps-docker-nginx-kit",
      category: "OPEN_SOURCE",
      monogram: "DK",
      iconName: "Terminal",
      title: {
        id: "VPS Docker + NGINX Hardened Kit",
        en: "VPS Docker + NGINX Hardened Kit",
      },
      badge: { id: "Open Source", en: "Open Source" },
      shortDesc: {
        id: "Template siap pakai untuk menjalankan Next.js & PostgreSQL di Ubuntu VPS lengkap dengan backup otomatis.",
        en: "Ready-to-use templates to run Next.js & PostgreSQL on Ubuntu VPS complete with automated backups.",
      },
      fullDesc: {
        id: "Berisi konfigurasi NGINX gzip & caching, skrip pg_dump rotasi 14 hari, serta contoh pipeline GitLab CI/CD zero-downtime.",
        en: "Includes tuned NGINX gzip & caching configs, 14-day rotating pg_dump scripts, and zero-downtime GitLab CI/CD pipeline examples.",
      },
      features: {
        id: [
          "NGINX reverse proxy + header keamanan standar",
          "Skrip backup PostgreSQL terkompresi",
          "Multi-stage Dockerfile standalone hemat RAM",
        ],
        en: [
          "NGINX reverse proxy + hardened security headers",
          "Compressed PostgreSQL backup script",
          "Low-footprint standalone multi-stage Dockerfile",
        ],
      },
      stack: ["Docker", "NGINX", "Bash", "PostgreSQL"],
      priceLabel: { id: "Gratis / MIT", en: "Free / MIT" },
      externalUrl: "https://github.com/eddogustian",
      ctaLabel: { id: "Kunjungi situs", en: "Visit site" },
      isFeatured: false,
      sortOrder: 7,
      isPublished: true,
    },
    {
      id: "prd-agents-rules",
      slug: "agentic-repo-guardrails-cli",
      category: "OPEN_SOURCE",
      monogram: "AG",
      iconName: "Bot",
      title: {
        id: "Agentic Repo Guardrails Pack",
        en: "Agentic Repo Guardrails Pack",
      },
      badge: { id: "Open Source", en: "Open Source" },
      shortDesc: {
        id: "Preset AGENTS.md, checklist review AI diff, dan helper verifikasi CI untuk tim pengguna Claude & coding agents.",
        en: "AGENTS.md presets, AI diff review checklists, and CI verification helpers for teams using Claude & coding agents.",
      },
      fullDesc: {
        id: "Membantu tim engineering menjaga konsistensi arsitektur saat berkolaborasi dengan AI coding agent pada codebase monorepo maupun Next.js/Laravel.",
        en: "Helps engineering teams preserve architectural integrity when collaborating with AI coding agents across Next.js and Laravel repos.",
      },
      features: {
        id: [
          "Template AGENTS.md terstruktur per stack",
          "Gate verifikasi typecheck + lint + test",
          "Panduan context boundaries untuk repo besar",
        ],
        en: [
          "Stack-specific structured AGENTS.md templates",
          "Typecheck + lint + test verification gates",
          "Context boundary guidelines for large repos",
        ],
      },
      stack: ["Claude", "GitHub Actions", "TypeScript", "CLI"],
      priceLabel: { id: "Gratis / MIT", en: "Free / MIT" },
      externalUrl: "https://github.com/eddogustian",
      ctaLabel: { id: "Kunjungi situs", en: "Visit site" },
      isFeatured: false,
      sortOrder: 8,
      isPublished: true,
    },
  ],

  caseStudies: [
    {
      id: "cs-payment-reconcile",
      slug: "b2b-payment-reconciliation-engine",
      clientName: "FinOps Platform · Jakarta",
      year: "2025",
      title: {
        id: "Mesin Rekonsiliasi Pembayaran 120K+ Transaksi/Hari",
        en: "Payment Reconciliation Engine Handling 120K+ Daily Tx",
      },
      summary: {
        id: "Menghilangkan bottleneck timeout batch malam dan duplikasi webhook pada platform settlement B2B.",
        en: "Eliminated nightly batch timeouts and duplicate webhook settlement issues on a B2B payments platform.",
      },
      context: {
        id: "Sistem legacy memproses rekonsiliasi secara sinkron dalam satu job monolitik, menyebabkan lock tabel PostgreSQL selama 45 menit dan webhook partner sering retry hingga terjadi double-credit.",
        en: "The legacy system ran settlement reconciliation synchronously inside one monolithic job, locking PostgreSQL tables for 45 minutes and triggering partner webhook retries that caused duplicate credits.",
      },
      decisions: {
        id: "Memisahkan ingestion webhook dengan idempotency key unik di level database, memecah batch rekonsiliasi menjadi partitioned queue workers, dan menambahkan composite partial index untuk query status pending.",
        en: "Decoupled webhook ingestion with database-enforced idempotency keys, sharded reconciliation into partitioned queue workers, and introduced composite partial indexes for pending ledger lookups.",
      },
      execution: {
        id: "Migrasi bertahap dalam 3 sprint tanpa downtime menggunakan dual-write verification script dan shadow ledger comparison selama 14 hari sebelum cutover penuh.",
        en: "Executed a zero-downtime 3-sprint migration using dual-write verification scripts and 14 days of shadow ledger parity checks prior to full cutover.",
      },
      results: {
        id: "Waktu proses batch turun dari 45 menit menjadi 3,5 menit, nol insiden double-credit sejak rilis, dan kapasitas throughput naik 4x tanpa upgrade spesifikasi server.",
        en: "Batch processing dropped from 45 minutes to 3.5 minutes, zero duplicate-credit incidents since launch, and 4x throughput headroom without upgrading server hardware.",
      },
      metrics: [
        { label: { id: "Durasi Batch", en: "Batch Duration" }, value: "-92%" },
        { label: { id: "Duplikasi", en: "Duplicates" }, value: "0" },
        { label: { id: "Throughput", en: "Throughput" }, value: "4x" },
      ],
      stack: ["Laravel", "PostgreSQL", "Redis", "Docker"],
      liveUrl: null,
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: "cs-ops-portal",
      slug: "multi-region-operations-portal",
      clientName: "Enterprise Supply Chain · ID & SG",
      year: "2026",
      title: {
        id: "Portal Operasional Real-Time & AI Triage Assistant",
        en: "Real-Time Operations Portal & AI Triage Assistant",
      },
      summary: {
        id: "Menyatukan 4 dashboard terpisah menjadi satu hub Next.js cepat dengan ringkasan insiden berbasis LLM.",
        en: "Unified 4 fragmented dashboards into a fast Next.js hub with structured LLM incident triage.",
      },
      context: {
        id: "Tim operasional harus mengecek 4 aplikasi berbeda untuk melacak keterlambatan pengiriman lintas gudang, memakan rata-rata 18 menit per tiket eskalasi.",
        en: "Operations teams had to cross-check 4 separate internal apps to trace cross-warehouse shipment delays, spending an average of 18 minutes per escalation ticket.",
      },
      decisions: {
        id: "Membangun BFF layer terpadu di Next.js App Router dengan tag-based caching, skema PostgreSQL read-model teroptimasi, serta pipeline LLM terstruktur yang menghasilkan ringkasan root-cause dan draft aksi.",
        en: "Built a unified BFF layer in Next.js App Router with tag-based caching, an optimized PostgreSQL read-model, and a structured LLM triage pipeline generating root-cause summaries and recommended actions.",
      },
      execution: {
        id: "Dirilis dengan Docker + NGINX reverse proxy di VPS cluster internal, lengkap dengan GitLab CI/CD otomatis dan role-based access control untuk 180 staf operasional.",
        en: "Deployed via Docker + NGINX reverse proxy on an internal VPS cluster with automated GitLab CI/CD and granular RBAC serving 180 operations staff.",
      },
      results: {
        id: "Waktu triase insiden turun 64%, skor adopsi internal mencapai 96% dalam bulan pertama, dan p95 page load stabil di bawah 180ms.",
        en: "Incident triage time dropped by 64%, internal adoption reached 96% in month one, and p95 page loads held steady under 180ms.",
      },
      metrics: [
        { label: { id: "Waktu Triase", en: "Triage Time" }, value: "-64%" },
        { label: { id: "p95 Latency", en: "p95 Latency" }, value: "<180ms" },
        { label: { id: "Adopsi Tim", en: "Team Adoption" }, value: "96%" },
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "AI Agents"],
      liveUrl: null,
      sortOrder: 2,
      isPublished: true,
    },
  ],

  consultationPackages: [
    {
      id: "pkg-1-jam",
      slug: "1-jam",
      title: { id: "Konsultasi 1 Jam", en: "1-Hour Consultation" },
      durationLabel: { id: "1 Jam", en: "1 Hour" },
      sessionsLabel: { id: "1x Sesi · 60 menit", en: "1x Session · 60 mins" },
      minutes: 60,
      priceLabel: { id: "By Request", en: "By Request" },
      description: {
        id: "Fokus cepat untuk review arsitektur, validasi pilihan stack, atau unblock masalah teknis mendesak.",
        en: "Fast, focused session for architecture review, stack validation, or unblocking an urgent technical bottleneck.",
      },
      perks: {
        id: [
          "1x Sesi privat Google Meet (60 menit)",
          "Rekaman video & audio penuh",
          "Ringkasan action plan tertulis",
        ],
        en: [
          "1x Private Google Meet session (60 mins)",
          "Full video & audio recording",
          "Written action plan summary",
        ],
      },
      isPopular: false,
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: "pkg-2-jam",
      slug: "2-jam",
      title: { id: "Konsultasi 2 Jam", en: "2-Hour Consultation" },
      durationLabel: { id: "2 Jam", en: "2 Hours" },
      sessionsLabel: { id: "Bisa 2 sesi · 120 menit", en: "Split 2 sessions · 120 mins" },
      minutes: 120,
      priceLabel: { id: "By Request", en: "By Request" },
      description: {
        id: "Bedah codebase, desain skema PostgreSQL, pair-debugging mendalam, dan roadmap eksekusi 30 hari.",
        en: "Codebase deep dive, PostgreSQL schema design, pair-debugging, and a concrete 30-day execution roadmap.",
      },
      perks: {
        id: [
          "Bisa dibagi menjadi 2 sesi (2 × 60 menit)",
          "Rekaman video & audio semua sesi",
          "Action plan tertulis + review skema / PR",
          "Follow-up email 7 hari pasca sesi",
        ],
        en: [
          "Splittable into 2 sessions (2 × 60 mins)",
          "Full video & audio recordings",
          "Written action plan + schema / PR review",
          "7-day async email follow-up",
        ],
      },
      isPopular: true,
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: "pkg-4-jam",
      slug: "4-jam",
      title: { id: "Konsultasi 4 Jam", en: "4-Hour Consultation" },
      durationLabel: { id: "4 Jam", en: "4 Hours" },
      sessionsLabel: { id: "Bisa 4 sesi · 240 menit", en: "Split 4 sessions · 240 mins" },
      minutes: 240,
      priceLabel: { id: "By Request", en: "By Request" },
      description: {
        id: "Pendampingan menyeluruh untuk migrasi sistem, setup CI/CD & Docker HA, atau adopsi workflow AI tim.",
        en: "Comprehensive advisory for system migrations, CI/CD & Docker HA setup, or team-wide AI workflow adoption.",
      },
      perks: {
        id: [
          "Fleksibel hingga 4 sesi (total 240 menit)",
          "Rekaman video & audio seluruh sesi",
          "Dokumen arsitektur & action plan lengkap",
          "Dukungan async prioritas selama 14 hari",
        ],
        en: [
          "Flexible up to 4 sessions (240 mins total)",
          "Full video & audio recordings",
          "Complete architecture notes & action plan",
          "14-day priority async follow-up",
        ],
      },
      isPopular: false,
      sortOrder: 3,
      isPublished: true,
    },
  ],

  experiences: [
    {
      id: "exp-brins",
      role: {
        id: "Senior Software Engineer - Backend",
        en: "Senior Software Engineer - Backend",
      },
      company: "PT. BRI Asuransi Indonesia",
      employmentType: { id: "Full-time · Hybrid", en: "Full-time · Hybrid" },
      location: "South Jakarta, Jakarta, Indonesia",
      period: { id: "Mar 2023 — Sekarang", en: "Mar 2023 — Present" },
      description: {
        id: "Mengembangkan REST API B2B untuk BRISURF guna menyederhanakan alur kerja asuransi end-to-end termasuk pemrosesan polis, klaim, subrogasi, refund, dan rekonsiliasi keuangan. (Penghargaan: Best Employee 2024)",
        en: "Developed B2B REST APIs for BRISURF, streamlining end-to-end insurance workflows including policy processing, claim, subrogation, refund, and financial reconciliation. (Award: Best Employee 2024)",
      },
      techStack: [
        "Swagger API",
        "REST API",
        "Atlassian",
        "Backend Architecture",
        "Financial Reconciliation",
      ],
      sortOrder: 1,
      isVisible: true,
    },
    {
      id: "exp-kanan",
      role: {
        id: "Software Developer",
        en: "Software Developer",
      },
      company: "Kanan Digital Solutions",
      employmentType: { id: "Freelance", en: "Freelance" },
      location: "Kota Bekasi, West Java, Indonesia",
      period: { id: "Des 2020 — Sekarang", en: "Dec 2020 — Present" },
      description: {
        id: "Mengelola proyek pengembangan perangkat lunak end-to-end dan perbaikan proses bisnis klien, mulai dari perancangan arsitektur, pengembangan full-stack, hingga deployment produksi.",
        en: "Leading end-to-end software development and business process improvement projects for clients, from architecture design and full-stack delivery to production deployment.",
      },
      techStack: [
        "Project Management",
        "Business Process Improvement",
        "Laravel",
        "Next.js",
        "PostgreSQL",
      ],
      sortOrder: 2,
      isVisible: true,
    },
    {
      id: "exp-realco",
      role: {
        id: "Back End Developer",
        en: "Back End Developer",
      },
      company: "RealCo Indonesia",
      employmentType: { id: "Full-time", en: "Full-time" },
      location: "West Jakarta, Indonesia",
      period: { id: "Sep 2021 — Feb 2023", en: "Sep 2021 — Feb 2023" },
      description: {
        id: "Merancang dan membangun fitur baru, REST API, manajemen database & caching, logika bisnis, serta optimasi performa CMS dan pengembangan platform e-commerce Awal Mula termasuk pembuatan plugin/ekstensi reusable dan pelatihan pengguna.",
        en: "Designed and implemented new features, REST APIs, database & caching management, business logic, high-availability CMS optimization, reusable libraries/plugins, and user training while building the Awal Mula curated e-commerce platform.",
      },
      techStack: ["REST APIs", "MySQL", "AJAX", "WordPress", "Caching"],
      sortOrder: 3,
      isVisible: true,
    },
    {
      id: "exp-alba",
      role: {
        id: "Back End Developer",
        en: "Back End Developer",
      },
      company: "PT Alba Digital Teknologi",
      employmentType: { id: "Full-time", en: "Full-time" },
      location: "Tangerang City, Banten, Indonesia",
      period: { id: "Sep 2020 — Agu 2021", en: "Sep 2020 — Aug 2021" },
      description: {
        id: "Mengembangkan layanan backend, integrasi API, manajemen database MySQL, dan logika aplikasi web skala produksi.",
        en: "Built production backend services, API integrations, MySQL database workflows, and core web application logic.",
      },
      techStack: ["MySQL", "AJAX", "PHP", "REST API", "Backend"],
      sortOrder: 4,
      isVisible: true,
    },
    {
      id: "exp-nadyne",
      role: {
        id: "Web Developer",
        en: "Web Developer",
      },
      company: "Nadyne Media Tama",
      employmentType: { id: "Full-time", en: "Full-time" },
      location: "South Jakarta, Indonesia",
      period: { id: "Sep 2017 — Agu 2020", en: "Sep 2017 — Aug 2020" },
      description: {
        id: "Mengembangkan sistem dan aplikasi web untuk platform push SMS global dan monetisasi layanan data seluler NADYNE yang terhubung dengan 150+ koneksi langsung operator dan jangkauan 500+ operator melalui jaringan IP privat yang andal.",
        en: "Developed web applications and portals powering NADYNE's global push SMS and mobile data monetization platform across 150+ direct carrier connections and 500+ operators over redundant dedicated IP networks.",
      },
      techStack: ["MySQL", "AJAX", "PHP", "Web Development", "SMS Gateway"],
      sortOrder: 5,
      isVisible: true,
    },
  ],

  educations: [
    {
      id: "edu-unindra",
      degree: {
        id: "Sarjana (S1), Teknik Informatika",
        en: "Bachelor's Degree, Informatics",
      },
      institution: "Universitas Indraprasta PGRI (UNINDRA)",
      period: "2019 — 2021",
      note: null,
      sortOrder: 1,
    },
    {
      id: "edu-ipb",
      degree: {
        id: "Diploma (D3), Informatika",
        en: "Associate's Degree, Informatics",
      },
      institution: "IPB University",
      period: "2014 — 2017",
      note: {
        id: "Aktivitas & organisasi: Micro IT Community IPB, Volleyball",
        en: "Activities and societies: Micro IT Community IPB, Volleyball",
      },
      sortOrder: 2,
    },
  ],
};
