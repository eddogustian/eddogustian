import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("terms", "id");
}

export default async function TermsPage() {
  return renderPortfolioPage("terms", "id");
}
