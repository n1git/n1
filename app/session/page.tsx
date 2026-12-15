import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import SessionView from "../views/SessionView";

export const metadata: Metadata = pageMetadata({
  title: "Konsultasi | N⁻¹ Labs (N-1 Labs)",
  description:
    "Konsultasi pembuatan sistem keuangan, order, gudang, kasir, e-commerce, dan website di N⁻¹ Labs (N-1 Labs).",
  path: "/session",
});

export default function SessionPage() {
  return <SessionView lang="id" />;
}
