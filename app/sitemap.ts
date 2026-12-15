import type { MetadataRoute } from "next";
import { SITE_URL } from "./seo";
import { withBasePath } from "./base-path";
import { hasEnglish, localePath } from "./i18n";

export const dynamic = "force-static";

const PATHS = ["/", "/produk", "/portofolio", "/visi", "/session", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) => {
    const id = `${SITE_URL}${withBasePath(path)}`;
    if (!hasEnglish(path)) return [{ url: id }];
    const en = `${SITE_URL}${withBasePath(localePath("en", path))}`;
    const alternates = { languages: { id, en } };
    return [
      { url: id, alternates },
      { url: en, alternates },
    ];
  });
}
