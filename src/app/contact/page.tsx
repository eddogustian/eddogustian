import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("contact", "id");
}

export default async function ContactPage() {
  return renderPortfolioPage("contact", "id");
}
