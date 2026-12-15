import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import { tr } from "../../i18n";
import ProdukView from "../../views/ProdukView";

export const metadata: Metadata = pageMetadata({
  title: tr("en", "Produk | N⁻¹ Labs (N-1 Labs)"),
  description: tr("en", "Produk N⁻¹ Labs (N-1 Labs): Getruzz (Produk App) dan Systemma (Produk Sistem)."),
  path: "/produk",
  lang: "en",
});

export default function ProdukPageEn() {
  return <ProdukView lang="en" />;
}
