import type { Locale, LocalizedText } from "@/types/portfolio";

export function tLoc(
  val: LocalizedText | null | undefined,
  locale: Locale,
  fallback = ""
): string {
  if (!val) return fallback;
  return val[locale] || val.id || val.en || fallback;
}

export function localeHref(rawPath: string, locale: Locale): string {
  if (rawPath.startsWith("http") || rawPath.startsWith("mailto:")) {
    return rawPath;
  }
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  if (locale === "id") {
    return normalized;
  }
  if (normalized === "/") {
    return "/en";
  }
  if (normalized.startsWith("/en")) {
    return normalized;
  }
  return `/en${normalized}`;
}

export function switchLocalePath(
  pathname: string,
  targetLocale: Locale
): string {
  const stripped =
    pathname === "/en"
      ? "/"
      : pathname.startsWith("/en/")
        ? pathname.slice(3)
        : pathname || "/";

  if (targetLocale === "id") {
    return stripped;
  }
  return stripped === "/" ? "/en" : `/en${stripped}`;
}
