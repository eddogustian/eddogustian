import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("home", "en");
}

export default async function EnHomePage() {
  return renderPortfolioPage("home", "en");
}
