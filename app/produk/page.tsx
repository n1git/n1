import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import ProdukView from "../views/ProdukView";

export const metadata: Metadata = pageMetadata({
  title: "Produk | N⁻¹ Labs (N-1 Labs)",
  description: "Produk N⁻¹ Labs (N-1 Labs): Getruzz (Produk App) dan Systemma (Produk Sistem).",
  path: "/produk",
});

export default function ProdukPage() {
  return <ProdukView lang="id" />;
}
