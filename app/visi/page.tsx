import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import VisiView from "../views/VisiView";

export const metadata: Metadata = pageMetadata({
  title: "Filosofi, Visi, dan Roadmap | N⁻¹ Labs (N-1 Labs)",
  description:
    "Filosofi N⁻¹, visi, misi, fokus teknologi, dan roadmap N⁻¹ Labs (N-1 Labs): dari sistem bisnis dan AI Agent menuju teknologi AI Indonesia yang mandiri.",
  path: "/visi",
});

export default function VisiPage() {
  return <VisiView lang="id" />;
}
