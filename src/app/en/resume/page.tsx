import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("resume", "en");
}

export default async function EnResumePage() {
  return renderPortfolioPage("resume", "en");
}
