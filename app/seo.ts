import type { Metadata } from "next";
import { withBasePath } from "./base-path";
import { contact } from "./content";
import { hasEnglish, localePath, type Lang } from "./i18n";

export const SITE_URL = "https://n-1labs.com";
export const SITE_NAME = "N⁻¹ Labs";
export const SITE_ALTERNATE_NAME = "N-1 Labs";

function ogImage(lang: Lang) {
  return {
    url: withBasePath(`/og/${lang}.png`),
    width: 1200,
    height: 630,
    alt:
      lang === "en"
        ? "Orders come in by chat. The missed ones surface when a customer asks. N-1 Labs"
        : "Pesanan masuk lewat chat. Yang terlewat baru ketahuan saat pelanggan bertanya. N-1 Labs",
  };
}

type PageSeo = {
  title: string;
  description: string;
  path: string;
  lang?: Lang;
};

export function pageMetadata({ title, description, path, lang = "id" }: PageSeo): Metadata {
  const url = withBasePath(localePath(lang, path));
  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(hasEnglish(path)
        ? {
            languages: {
              id: withBasePath(path),
              en: withBasePath(localePath("en", path)),
              "x-default": withBasePath(path),
            },
          }
        : {}),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [ogImage(lang)],
      locale: lang === "en" ? "en_US" : "id_ID",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(lang).url] },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  url: `${SITE_URL}${withBasePath("/")}`,
  logo: `${SITE_URL}${withBasePath("/logo.png")}`,
  email: contact.email,
  telephone: `+${contact.whatsapp}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  foundingDate: "2026-09-02",
  sameAs: [
    "https://github.com/n1git",
    ...[contact.instagram, contact.tiktok, contact.youtube].filter((url): url is string => Boolean(url)),
  ],
};
