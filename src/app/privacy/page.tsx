import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("privacy", "id");
}

export default async function PrivacyPage() {
  return renderPortfolioPage("privacy", "id");
}
