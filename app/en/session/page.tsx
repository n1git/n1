import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import { tr } from "../../i18n";
import SessionView from "../../views/SessionView";

export const metadata: Metadata = pageMetadata({
  title: tr("en", "Konsultasi | N⁻¹ Labs (N-1 Labs)"),
  description: tr("en", "Konsultasi pembuatan sistem keuangan, order, gudang, kasir, e-commerce, dan website di N⁻¹ Labs (N-1 Labs)."),
  path: "/session",
  lang: "en",
});

export default function SessionPageEn() {
  return <SessionView lang="en" />;
}
