import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("products", "id");
}

export default async function ProductsPage() {
  return renderPortfolioPage("products", "id");
}
