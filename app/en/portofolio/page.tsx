import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import { tr } from "../../i18n";
import PortofolioView from "../../views/PortofolioView";

export const metadata: Metadata = pageMetadata({
  title: tr("en", "Portofolio | N⁻¹ Labs (N-1 Labs)"),
  description: tr("en", "Enam proyek N⁻¹ Labs (N-1 Labs): masalah, solusi, fungsi, dampak, dan hal yang dipelajari."),
  path: "/portofolio",
  lang: "en",
});

export default function PortofolioPageEn() {
  return <PortofolioView lang="en" />;
}
