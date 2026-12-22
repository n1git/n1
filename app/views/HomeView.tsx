import Header from "../Header";
import Footer from "../Footer";
import LandingInteractions from "../LandingInteractions";
import { BASE_PATH } from "../base-path";
import { LANDING_HTML } from "../landing-html";
import { organizationJsonLd } from "../seo";
import { translateHtml, type Lang } from "../i18n";
import { faqEntries } from "@/data/faq";
import { faqEntriesEn } from "@/data/faq-en";

const FAQ_IDS = ["pricing", "timeline", "why-us", "location"];

function faqFor(lang: Lang) {
  const entries = lang === "en" ? faqEntriesEn : faqEntries;
  return FAQ_IDS.flatMap((id) => entries.find((entry) => entry.id === id) ?? []);
}

function faqHtml(lang: Lang): string {
  const items = faqFor(lang).map(
    (entry) => `<details class="fold"><summary>${entry.question}</summary><div class="fold__body">${entry.answer.split("\n\n").map((text) => `<p>${text}</p>`).join("")}</div></details>`,
  );
  const title = lang === "en" ? "Before you decide" : "Sebelum Anda memutuskan";
  return `<section class="section" id="tanya" aria-labelledby="tanya-h"><div class="wrap"><h2 id="tanya-h">${title}</h2><div class="ask">${items.join("")}</div></div></section>`;
}

const PAGE_HTML: Record<Lang, string> = {
  id: LANDING_HTML.replaceAll("__BASE__", BASE_PATH).replace("__FAQ__", () => faqHtml("id")),
  en: translateHtml(LANDING_HTML, "en").replaceAll("__BASE__", BASE_PATH).replace("__FAQ__", () => faqHtml("en")),
};

function jsonLd(lang: Lang): string {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqFor(lang).map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
  return JSON.stringify([organizationJsonLd, faq]).replace(/</g, "\\u003c");
}

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
      <Header lang={lang} path="/" />
      <main id="top" dangerouslySetInnerHTML={{ __html: PAGE_HTML[lang] }} />
      <Footer lang={lang} cta={false} />
      <LandingInteractions />
    </>
  );
}
