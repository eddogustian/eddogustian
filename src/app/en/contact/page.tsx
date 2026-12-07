import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("contact", "en");
}

export default async function EnContactPage() {
  return renderPortfolioPage("contact", "en");
}
