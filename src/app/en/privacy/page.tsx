import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("privacy", "en");
}

export default async function EnPrivacyPage() {
  return renderPortfolioPage("privacy", "en");
}
