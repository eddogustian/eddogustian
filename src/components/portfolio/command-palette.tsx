"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type {
  CaseStudyData,
  ConsultationPackageData,
  Locale,
  ProductItemData,
  ResumeExperienceData,
  SiteConfigData,
} from "@/types/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: Locale;
  siteConfig: SiteConfigData;
  products: ProductItemData[];
  caseStudies: CaseStudyData[];
  consultationPackages: ConsultationPackageData[];
  experiences: ResumeExperienceData[];
  onSelectProduct: (item: ProductItemData) => void;
  onSelectCaseStudy: (cs: CaseStudyData) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onSwitchLocale: (target: Locale) => void;
}

interface PaletteItem {
  id: string;
  group: "PAGES" | "PRODUCTS" | "TOOLS & OPEN SOURCE" | "ACTIONS" | "SOCIAL";
  label: string;
  description?: string;
  rightLabel: string;
  keywords: string;
  onSelect: () => void;
}

const GROUP_ORDER: PaletteItem["group"][] = [
  "PAGES",
  "PRODUCTS",
  "TOOLS & OPEN SOURCE",
  "ACTIONS",
  "SOCIAL",
];

function extractHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function CommandPalette({
  open,
  onOpenChange,
  locale,
  siteConfig,
  products,
  caseStudies,
  consultationPackages,
  experiences,
  onSelectProduct,
  onSelectCaseStudy,
  onCopyEmail,
  emailCopied,
  onSwitchLocale,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isDark, setIsDark] = React.useState(false);

  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const itemRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);
  const restoreFocusRef = React.useRef(false);
  const inputModeRef = React.useRef<"keyboard" | "mouse">("keyboard");

  // Sync dark mode state from documentElement when modal opens
  React.useEffect(() => {
    if (open) {
      setIsDark(document.documentElement.classList.contains("dark"));
    }
  }, [open]);

  // Global Ctrl+K / Cmd+K shortcut
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  // Lock body scroll, reset state, and manage focus on open/close
  React.useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    restoreFocusRef.current = false;
    setQuery("");
    setActiveIndex(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      if (restoreFocusRef.current) {
        previousFocusRef.current?.focus?.();
      }
    };
  }, [open]);

  const dismissModal = React.useCallback(() => {
    restoreFocusRef.current = true;
    onOpenChange(false);
  }, [onOpenChange]);

  const closeAndRun = React.useCallback(
    (action: () => void) => {
      restoreFocusRef.current = false;
      onOpenChange(false);
      action();
    },
    [onOpenChange]
  );

  const goTo = React.useCallback(
    (rawPath: string) => {
      closeAndRun(() => {
        router.push(localeHref(rawPath, locale));
      });
    },
    [closeAndRun, locale, router]
  );

  const toggleDarkMode = React.useCallback(() => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    setIsDark(nextDark);
  }, []);

  // Build full localized command index
  const allItems = React.useMemo<PaletteItem[]>(() => {
    const items: PaletteItem[] = [];

    // 1. PAGES
    const pageDefs = [
      {
        id: "page-home",
        label: locale === "id" ? "Beranda" : "Home",
        href: "/",
        keywords: "home beranda utama start index",
      },
      {
        id: "page-products",
        label: locale === "id" ? "Produk & Layanan" : "Products & Services",
        href: "/products",
        keywords: "produk products layanan services saas template boilerplate",
      },
      {
        id: "page-konsultasi",
        label: locale === "id" ? "Konsultasi 1-on-1" : "1-on-1 Consultation",
        href: "/konsultasi",
        keywords: "konsultasi consultation 1-on-1 advisory booking sesi",
      },
      {
        id: "page-resume",
        label: "Resume",
        href: "/resume",
        keywords: `resume cv pengalaman experience pendidikan ${experiences.map((e) => e.company).join(" ")}`,
      },
      {
        id: "page-contact",
        label: locale === "id" ? "Kontak" : "Contact",
        href: "/contact",
        keywords: "kontak contact email form inquiry pesan",
      },
      {
        id: "page-privacy",
        label: locale === "id" ? "Kebijakan Privasi" : "Privacy Policy",
        href: "/privacy",
        keywords: "privacy privasi legal kebijakan",
      },
      {
        id: "page-terms",
        label: locale === "id" ? "Ketentuan Layanan" : "Terms of Service",
        href: "/terms",
        keywords: "terms ketentuan legal syarat",
      },
    ];

    for (const p of pageDefs) {
      const localizedPath = localeHref(p.href, locale);
      items.push({
        id: p.id,
        group: "PAGES",
        label: p.label,
        rightLabel: localizedPath,
        keywords: `${p.label} ${localizedPath} ${p.keywords}`,
        onSelect: () => goTo(p.href),
      });
    }

    // 2. PRODUCTS (non-open-source products + case studies)
    const standardProducts = products.filter(
      (p) => p.category !== "OPEN_SOURCE"
    );
    for (const prod of standardProducts) {
      const title = tLoc(prod.title, locale);
      const shortDesc = tLoc(prod.shortDesc, locale);
      items.push({
        id: `prod-${prod.id}`,
        group: "PRODUCTS",
        label: title,
        description: shortDesc,
        rightLabel: localeHref("/products", locale),
        keywords: `${title} ${shortDesc} ${prod.slug} ${prod.monogram} ${prod.category}`,
        onSelect: () => closeAndRun(() => onSelectProduct(prod)),
      });
    }

    for (const cs of caseStudies) {
      const title = tLoc(cs.title, locale);
      const summary = tLoc(cs.summary, locale);
      items.push({
        id: `cs-${cs.id}`,
        group: "PRODUCTS",
        label: title,
        description: summary,
        rightLabel: `${cs.clientName} · ${cs.year}`,
        keywords: `${title} ${summary} ${cs.clientName} ${cs.stack.join(" ")} case study studi kasus`,
        onSelect: () => closeAndRun(() => onSelectCaseStudy(cs)),
      });
    }

    // 3. TOOLS & OPEN SOURCE
    const openSourceProducts = products.filter(
      (p) => p.category === "OPEN_SOURCE"
    );
    for (const tool of openSourceProducts) {
      const title = tLoc(tool.title, locale);
      const shortDesc = tLoc(tool.shortDesc, locale);
      items.push({
        id: `tool-${tool.id}`,
        group: "TOOLS & OPEN SOURCE",
        label: title,
        description: shortDesc,
        rightLabel: "Open Source",
        keywords: `${title} ${shortDesc} ${tool.slug} tools open source cli github`,
        onSelect: () => closeAndRun(() => onSelectProduct(tool)),
      });
    }

    if (siteConfig.openSourceData?.githubUrl) {
      const osTitle = tLoc(siteConfig.openSourceData.title, locale);
      items.push({
        id: "tool-github-oss",
        group: "TOOLS & OPEN SOURCE",
        label: "GitHub Open Source",
        description: osTitle,
        rightLabel: extractHost(siteConfig.openSourceData.githubUrl),
        keywords: `github open source repositori tools ${osTitle} ${siteConfig.openSourceData.highlights.join(" ")}`,
        onSelect: () =>
          closeAndRun(() => {
            window.open(
              siteConfig.openSourceData.githubUrl,
              "_blank",
              "noopener,noreferrer"
            );
          }),
      });
    }

    // 4. ACTIONS
    items.push({
      id: "action-email",
      group: "ACTIONS",
      label: locale === "id" ? "Email langsung" : "Send direct email",
      description: siteConfig.contactEmail,
      rightLabel: emailCopied
        ? locale === "id"
          ? "Disalin"
          : "Copied"
        : "mailto:",
      keywords: `email mail copy salin kontak ${siteConfig.contactEmail}`,
      onSelect: () =>
        closeAndRun(() => {
          onCopyEmail();
          window.location.href = `mailto:${siteConfig.contactEmail}`;
        }),
    });

    items.push({
      id: "action-book-1on1",
      group: "ACTIONS",
      label:
        locale === "id"
          ? "Booking Konsultasi 1-on-1"
          : "Book 1-on-1 Consultation",
      description:
        consultationPackages.length > 0
          ? consultationPackages
              .map((pkg) => tLoc(pkg.title, locale))
              .join(" · ")
          : undefined,
      rightLabel: localeHref("/konsultasi", locale),
      keywords: "booking konsultasi 1-on-1 schedule jadwal advisory",
      onSelect: () => goTo("/konsultasi"),
    });

    items.push({
      id: "action-download-resume",
      group: "ACTIONS",
      label:
        locale === "id" ? "Unduh Resume (PDF)" : "Download Resume (PDF)",
      rightLabel: "PDF",
      keywords: "download unduh cv resume pdf",
      onSelect: () =>
        closeAndRun(() => {
          const pdfUrl = siteConfig.resumePdfUrl.startsWith("/")
            ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${siteConfig.resumePdfUrl}`
            : siteConfig.resumePdfUrl;
          window.open(pdfUrl, "_blank", "noopener,noreferrer");
        }),
    });

    items.push({
      id: "action-switch-locale",
      group: "ACTIONS",
      label:
        locale === "id"
          ? "Ganti Bahasa ke English"
          : "Switch Language to Bahasa Indonesia",
      rightLabel: locale === "id" ? "EN" : "ID",
      keywords: "language bahasa switch ganti english indonesia id en",
      onSelect: () =>
        closeAndRun(() => {
          onSwitchLocale(locale === "id" ? "en" : "id");
        }),
    });

    items.push({
      id: "action-toggle-dark",
      group: "ACTIONS",
      label:
        locale === "id"
          ? isDark
            ? "Ganti ke Mode Terang"
            : "Ganti ke Mode Gelap"
          : isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
      rightLabel: isDark ? "Light" : "Dark",
      keywords: "theme tema dark light gelap terang mode toggle",
      onSelect: () => closeAndRun(toggleDarkMode),
    });

    items.push({
      id: "action-admin",
      group: "ACTIONS",
      label: "Admin CMS",
      rightLabel: "/admin",
      keywords: "admin cms dashboard login manage",
      onSelect: () =>
        closeAndRun(() => {
          if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
            window.open(
              "https://eddogustian.com/admin",
              "_blank",
              "noopener,noreferrer"
            );
          } else {
            router.push("/admin");
          }
        }),
    });

    // 5. SOCIAL
    for (const [idx, soc] of siteConfig.socials.entries()) {
      items.push({
        id: `social-${soc.platform}-${idx}`,
        group: "SOCIAL",
        label: soc.platform,
        description: soc.handle,
        rightLabel: extractHost(soc.url),
        keywords: `social sosial ${soc.platform} ${soc.handle} ${soc.url}`,
        onSelect: () =>
          closeAndRun(() => {
            window.open(soc.url, "_blank", "noopener,noreferrer");
          }),
      });
    }

    return items;
  }, [
    caseStudies,
    closeAndRun,
    consultationPackages,
    emailCopied,
    experiences,
    goTo,
    isDark,
    locale,
    onCopyEmail,
    onSelectCaseStudy,
    onSelectProduct,
    onSwitchLocale,
    products,
    router,
    siteConfig,
    toggleDarkMode,
  ]);

  // Multi-token case-insensitive filtering
  const filteredItems = React.useMemo(() => {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length === 0) return allItems;

    return allItems.filter((item) => {
      const haystack =
        `${item.label} ${item.description ?? ""} ${item.rightLabel} ${item.keywords}`.toLowerCase();
      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [allItems, query]);

  // Group filtered items while preserving flat indices for keyboard navigation
  const groupedSections = React.useMemo(() => {
    let flatCounter = 0;
    return GROUP_ORDER.map((groupName) => {
      const entries = filteredItems
        .filter((item) => item.group === groupName)
        .map((item) => ({
          item,
          flatIndex: flatCounter++,
        }));
      return { groupName, entries };
    }).filter((section) => section.entries.length > 0);
  }, [filteredItems]);

  // Flat ordered list matching visual render order
  const flatOrderedItems = React.useMemo(
    () => groupedSections.flatMap((s) => s.entries.map((e) => e.item)),
    [groupedSections]
  );

  // Clamp activeIndex if filtered list shrinks
  const safeActiveIndex =
    flatOrderedItems.length === 0
      ? -1
      : Math.min(activeIndex, flatOrderedItems.length - 1);

  // Trim stale refs and auto-scroll active item into view on keyboard navigation
  React.useEffect(() => {
    itemRefs.current.length = flatOrderedItems.length;
    if (!open || safeActiveIndex < 0) return;
    if (inputModeRef.current === "keyboard") {
      itemRefs.current[safeActiveIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [open, safeActiveIndex, flatOrderedItems.length]);

  // Keyboard navigation inside open Spotlight modal
  React.useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismissModal();
        return;
      }

      const count = flatOrderedItems.length;
      if (count === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        inputModeRef.current = "keyboard";
        setActiveIndex((prev) => (prev + 1) % count);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        inputModeRef.current = "keyboard";
        setActiveIndex((prev) => (prev - 1 + count) % count);
      } else if (e.key === "Home") {
        e.preventDefault();
        inputModeRef.current = "keyboard";
        setActiveIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        inputModeRef.current = "keyboard";
        setActiveIndex(count - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = flatOrderedItems[safeActiveIndex];
        selected?.onSelect();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, flatOrderedItems, safeActiveIndex, dismissModal]);

  if (!open) return null;

  const activeItem =
    safeActiveIndex >= 0 ? flatOrderedItems[safeActiveIndex] : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === "id" ? "Pencarian Cepat" : "Command Palette"}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          dismissModal();
        }
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/80 backdrop-blur-md px-4 pt-[12vh] sm:pt-[15vh] animate-in fade-in-0 duration-150"
    >
      <div className="w-full max-w-[560px] overflow-hidden rounded-2xl bg-card text-card-foreground border border-border shadow-2xl animate-in fade-in-0 zoom-in-95 duration-150">
        {/* Input Header with Accent Bottom Divider */}
        <div className="border-b-2 border-primary">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
              inputModeRef.current = "keyboard";
            }}
            placeholder={
              locale === "id"
                ? "Cari halaman, produk, tautan, aksi..."
                : "Search pages, products, links, actions..."
            }
            aria-label={
              locale === "id"
                ? "Cari halaman, produk, tautan, aksi"
                : "Search pages, products, links, actions"
            }
            role="combobox"
            aria-expanded="true"
            aria-controls="spotlight-command-list"
            aria-activedescendant={
              activeItem ? `spotlight-item-${activeItem.id}` : undefined
            }
            autoComplete="off"
            spellCheck={false}
            className="w-full border-0 bg-transparent px-5 py-4 text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:outline-none focus:ring-0"
          />
        </div>

        {/* Scrollable Grouped Results */}
        <div
          id="spotlight-command-list"
          role="listbox"
          className="max-h-[380px] overflow-y-auto px-3 py-2 spotlight-scrollbar"
        >
          {groupedSections.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              {locale === "id"
                ? "Tidak ada hasil ditemukan."
                : "No results found."}
            </div>
          ) : (
            groupedSections.map((section) => (
              <div key={section.groupName} className="mb-1 last:mb-0">
                <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground px-3 pt-3 pb-1.5 select-none">
                  {section.groupName}
                </div>
                <div className="space-y-0.5">
                  {section.entries.map(({ item, flatIndex }) => {
                    const isActive = flatIndex === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        id={`spotlight-item-${item.id}`}
                        ref={(el) => {
                          itemRefs.current[flatIndex] = el;
                        }}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseMove={() => {
                          inputModeRef.current = "mouse";
                          if (activeIndex !== flatIndex) {
                            setActiveIndex(flatIndex);
                          }
                        }}
                        onClick={() => item.onSelect()}
                        className={`relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-lg px-3 py-2.5 text-left cursor-pointer transition-colors before:content-[''] before:absolute before:left-0 before:inset-y-0 before:w-[3px] before:bg-primary before:transition-opacity ${
                          isActive
                            ? "bg-muted text-foreground before:opacity-100"
                            : "text-foreground/90 hover:bg-muted/60 before:opacity-0"
                        }`}
                      >
                        <span className="min-w-0 truncate text-sm">
                          <span className="font-medium text-foreground">
                            {item.label}
                          </span>
                          {item.description && (
                            <span className="text-muted-foreground">
                              {" "}
                              — {item.description}
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 font-mono text-xs text-muted-foreground">
                          {item.rightLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="border-t border-border bg-muted/30 px-4 py-2.5 flex items-center justify-center gap-4 text-xs text-muted-foreground select-none">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-background border border-border rounded shadow-2xs text-foreground">
              ↑↓
            </kbd>
            <span>{locale === "id" ? "navigasi" : "navigate"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-background border border-border rounded shadow-2xs text-foreground">
              ↵
            </kbd>
            <span>{locale === "id" ? "buka" : "open"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-background border border-border rounded shadow-2xs text-foreground">
              esc
            </kbd>
            <span>{locale === "id" ? "tutup" : "close"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
