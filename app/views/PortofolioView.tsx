import Header from "../Header";
import Footer from "../Footer";
import Portfolio from "../Portfolio";
import { SubBack, SubHero, Tag } from "../Sub";
import { withBasePath } from "../base-path";
import { projects } from "../content";
import { localePath, tr, type Lang } from "../i18n";

export default function PortofolioView({ lang }: { lang: Lang }) {
  const t = (text: string) => tr(lang, text);
  return (
    <>
      <Header lang={lang} path="/portofolio" />

      <main className="sub" id="top">
        <div className="wrap">
          <SubBack lang={lang} />
          <SubHero
            label={t("Portofolio")}
            title={t("Enam proyek, enam fondasi")}
            lead={t("Setiap proyek menggambarkan satu langkah membangun kapabilitas, dari software engineering dan sistem bisnis sampai automation dan AI Agent.")}
          >
            <div className="sub-tags">
              <Tag kind="existing" />
            </div>
          </SubHero>

          <nav className="sub-toc" aria-label={t("Daftar proyek")}>
            {projects.map((project) => (
              <a key={project.num} href={`#proyek-${project.num}`}>
                {project.num} {project.title}
              </a>
            ))}
          </nav>

          <Portfolio projects={projects} lang={lang} />

          <div className="sub-links">
            <a className="sub-link" href={withBasePath(localePath(lang, "/produk"))}>
              {t("Lihat produk yang sudah berjalan")}
            </a>
            <a className="sub-link" href={withBasePath(localePath(lang, "/session"))}>
              {t("Konsultasi")}
            </a>
          </div>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
