import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("products", "en");
}

export default async function EnProductsPage() {
  return renderPortfolioPage("products", "en");
}
