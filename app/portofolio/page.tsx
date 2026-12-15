import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import PortofolioView from "../views/PortofolioView";

export const metadata: Metadata = pageMetadata({
  title: "Portofolio | N⁻¹ Labs (N-1 Labs)",
  description: "Enam proyek N⁻¹ Labs (N-1 Labs): masalah, solusi, fungsi, dampak, dan hal yang dipelajari.",
  path: "/portofolio",
});

export default function PortofolioPage() {
  return <PortofolioView lang="id" />;
}
