import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("konsultasi", "en");
}

export default async function EnKonsultasiPage() {
  return renderPortfolioPage("konsultasi", "en");
}
