import Header from "../Header";
import Footer from "../Footer";
import { BASE_PATH } from "../base-path";
import { LANDING_HTML } from "../landing-html";
import { organizationJsonLd } from "../seo";
import { translateHtml, type Lang } from "../i18n";

const PAGE_HTML: Record<Lang, string> = {
  id: LANDING_HTML.replaceAll("__BASE__", BASE_PATH),
  en: translateHtml(LANDING_HTML, "en")
    .replaceAll("__BASE__/session", `${BASE_PATH}/en/session`)
    .replaceAll("__BASE__", BASE_PATH),
};

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }} />
      <Header lang={lang} path="/" />
      <main id="top" dangerouslySetInnerHTML={{ __html: PAGE_HTML[lang] }} />
      <Footer lang={lang} />
    </>
  );
}
