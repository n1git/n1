import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import HomeView from "../views/HomeView";

export const metadata: Metadata = pageMetadata({
  title: "WhatsApp Order Systems for Shops and Agents | N⁻¹ Labs (N-1 Labs)",
  description:
    "Orders from WhatsApp, customers, and agents in one list. Custom order systems by N⁻¹ Labs (N-1 Labs), Semarang, Indonesia. A fixed written price per stage and a free first consultation.",
  path: "/",
  lang: "en",
});

export default function HomeEn() {
  return <HomeView lang="en" />;
}
