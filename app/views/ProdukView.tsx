import Header from "../Header";
import Footer from "../Footer";
import { withBasePath } from "../base-path";
import { SubBack, SubHero } from "../Sub";
import { GETRUZZ_VISUAL, SYSTEMMA_VISUAL } from "../sub-visuals";
import { productCategories } from "../content";
import { localePath, tr, translateHtml, type Lang } from "../i18n";

const VISUALS: Record<string, { html: string; dark: boolean }> = {
  Getruzz: { html: GETRUZZ_VISUAL, dark: false },
  Systemma: { html: SYSTEMMA_VISUAL, dark: true },
};

export default function ProdukView({ lang }: { lang: Lang }) {
  const t = (text: string) => tr(lang, text);
  const items = productCategories.flatMap((category) =>
    category.products.map((product) => ({ ...product, category: category.name })),
  );

  return (
    <>
      <Header lang={lang} path="/produk" />

      <main className="sub" id="top">
        <div className="wrap">
          <SubBack lang={lang} />
          <SubHero
            label={t("Produk")}
            title={t("Produk buatan kami sendiri")}
            lead={t("Dua produk yang sudah berjalan: Produk App untuk pengguna akhir, dan Produk Sistem untuk operasional bisnis.")}
          />

          {items.map((product, index) => {
            const visual = VISUALS[product.name];
            return (
              <section
                className={`prod${index % 2 ? " prod--flip" : ""}`}
                key={product.name}
                aria-labelledby={`${product.name}-h`}
              >
                <div className="prod-text">
                  <span className="sub-label">{t(product.category)}</span>
                  <h2 id={`${product.name}-h`}>{product.name}</h2>
                  <p className="tagline">{t(product.tagline)}</p>
                  <p>{t(product.description)}</p>
                  {product.url && (
                    <a className="sub-link" href={product.url} target="_blank" rel="noopener noreferrer">
                      {t("Kunjungi")} {product.name}
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                </div>
                {visual && (
                  <div
                    className={`prod-visual${visual.dark ? " prod-visual--dark" : ""}`}
                    role="img"
                    aria-label={`${t("Ilustrasi")} ${product.name}`}
                    dangerouslySetInnerHTML={{ __html: translateHtml(visual.html, lang) }}
                  />
                )}
              </section>
            );
          })}

          <div className="sub-links">
            <a className="sub-link" href={withBasePath(localePath(lang, "/portofolio"))}>
              {t("Lihat enam proyek di portofolio")}
            </a>
          </div>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
