import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import { tr } from "../../i18n";
import VisiView from "../../views/VisiView";

export const metadata: Metadata = pageMetadata({
  title: tr("en", "Filosofi, Visi, dan Roadmap | N⁻¹ Labs (N-1 Labs)"),
  description: tr(
    "en",
    "Filosofi N⁻¹, visi, misi, fokus teknologi, dan roadmap N⁻¹ Labs (N-1 Labs): dari sistem bisnis dan AI Agent menuju teknologi AI Indonesia yang mandiri.",
  ),
  path: "/visi",
  lang: "en",
});

export default function VisiPageEn() {
  return <VisiView lang="en" />;
}
