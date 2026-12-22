import NavLink from "./NavLink";
import Image from "next/image";
import { withBasePath } from "./base-path";
import { OTHER_LANG, hasEnglish, localePath, tr, type Lang } from "./i18n";

const CHEVRON = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Header({ lang = "id", path }: { lang?: Lang; path?: string }) {
  const t = (text: string) => tr(lang, text);
  const l = (target: string) => withBasePath(localePath(lang, target));
  const other = OTHER_LANG[lang];
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {t("Lewati ke isi")}
        </a>
        <a className="nav__logo" href={l("/")}>
          <Image className="nav__logo-img" src={withBasePath("/logo-full.svg")} alt="N⁻¹ Labs" width={211} height={28} priority />
        </a>
        <nav className="nav__links" aria-label={t("Utama")}>
          <div className="nav__item">
            <a className="nav__link" href={l("/#order")}>
              Order
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={l("/#layanan")}>
              {t("Layanan")} {CHEVRON}
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">{t("Operasional")}</p>
                  <a href={l("/#order")}>
                    {t("Sistem Order")}<span>{t("Pesanan dalam satu alur")}</span>
                  </a>
                  <a href={l("/#layanan")}>
                    {t("Sistem Gudang")}<span>{t("Stok masuk dan keluar")}</span>
                  </a>
                  <a href={l("/#layanan")}>
                    {t("Sistem Kasir")}<span>{t("Transaksi di toko")}</span>
                  </a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">{t("Keuangan dan toko")}</p>
                  <a href={l("/#layanan")}>
                    {t("Sistem Keuangan")}<span>{t("Arus kas dan laporan")}</span>
                  </a>
                  <a href={l("/#layanan")}>
                    E-commerce<span>{t("Katalog, keranjang, pesanan")}</span>
                  </a>
                  <a href={l("/#layanan")}>
                    Website<span>{t("Profil usaha di ponsel")}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={l("/#mulai")}>
              {t("Mulai")}
            </a>
          </div>
          <div className="nav__item">
            <NavLink href="/produk" lang={lang}>{t("Produk")}</NavLink>
          </div>
          <div className="nav__item">
            <NavLink href="/portofolio" lang={lang}>{t("Portofolio")}</NavLink>
          </div>
          <div className="nav__item">
            <NavLink href="/visi" lang={lang}>{t("Visi")}</NavLink>
          </div>
        </nav>
        <div className="nav__actions">
          {path && hasEnglish(path) && (
            <a
              className="btn btn--secondary nav__lang"
              href={withBasePath(localePath(other, path))}
              hrefLang={other}
              lang={other}
              aria-label={other === "en" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
            >
              {other.toUpperCase()}
            </a>
          )}
          <a className="btn btn--primary" href={path === "/" ? "#ceritakan" : l("/session")}>
            {t("Konsultasi")}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
