import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("terms", "en");
}

export default async function EnTermsPage() {
  return renderPortfolioPage("terms", "en");
}
