import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("home", "id");
}

export default async function HomePage() {
  return renderPortfolioPage("home", "id");
}
