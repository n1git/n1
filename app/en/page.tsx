import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import HomeView from "../views/HomeView";

export const metadata: Metadata = pageMetadata({
  title: "N⁻¹ Labs (N-1 Labs) | Custom business systems from Semarang",
  description:
    "N⁻¹ Labs (N-1 Labs) is a custom business systems studio in Semarang, Indonesia. We build order, finance, warehouse, and cashier systems, e-commerce, and websites around how your business works.",
  path: "/",
  lang: "en",
});

export default function HomeEn() {
  return <HomeView lang="en" />;
}
