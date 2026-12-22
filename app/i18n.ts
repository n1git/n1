import { EN } from "./i18n-en";

export type Lang = "id" | "en";

export const OTHER_LANG: Record<Lang, Lang> = { id: "en", en: "id" };

const EN_PAGES = ["/", "/produk", "/portofolio", "/session", "/visi"];

export function hasEnglish(path: string): boolean {
  return EN_PAGES.includes(path.split("#")[0]);
}

export function tr(lang: Lang, text: string): string {
  return lang === "en" ? (EN[text] ?? text) : text;
}

export function localePath(lang: Lang, path: string): string {
  if (lang === "id") return path;
  const hashAt = path.indexOf("#");
  const base = hashAt === -1 ? path : path.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : path.slice(hashAt);
  if (!EN_PAGES.includes(base)) return path;
  return (base === "/" ? "/en" : `/en${base}`) + hash;
}

export function translateHtml(html: string, lang: Lang): string {
  if (lang === "id") return html;
  const swap = (value: string) => EN[value] ?? value;
  return html
    .replace(/>([^<>]+)</g, (match, text: string) => {
      const key = text.trim();
      const out = EN[key];
      return out ? match.replace(key, () => out) : match;
    })
    .replace(
      /(aria-label|alt|data-open|data-work|data-done|data-kind|data-msg|data-where|data-text|data-new|data-check|data-to|data-noqty|data-nodest|data-unclear|placeholder)="([^"]*)"/g,
      (_match, attr: string, value: string) => `${attr}="${swap(value)}"`,
    )
    .replace(/"(label|sub|meta|alt)": "([^"]*)"/g, (_match, key: string, value: string) => `"${key}": "${swap(value)}"`);
}
