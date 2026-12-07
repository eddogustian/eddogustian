import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("resume", "id");
}

export default async function ResumePage() {
  return renderPortfolioPage("resume", "id");
}
