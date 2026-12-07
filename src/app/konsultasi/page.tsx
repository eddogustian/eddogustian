import { buildPageMetadata, renderPortfolioPage } from "@/lib/render-page";

export async function generateMetadata() {
  return buildPageMetadata("konsultasi", "id");
}

export default async function KonsultasiPage() {
  return renderPortfolioPage("konsultasi", "id");
}
