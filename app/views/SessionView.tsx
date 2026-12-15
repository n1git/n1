import Header from "../Header";
import Footer from "../Footer";
import BookingForm from "@/components/booking/BookingForm";
import { SubBack, SubHero } from "../Sub";
import { services } from "../content";
import { tr, type Lang } from "../i18n";

export default function SessionView({ lang }: { lang: Lang }) {
  const t = (text: string) => tr(lang, text);
  return (
    <>
      <Header lang={lang} path="/session" />

      <main className="sub" id="top">
        <div className="wrap">
          <SubBack lang={lang} />
          <SubHero
            label={t("Konsultasi")}
            title={t("Ceritakan sistem yang Anda butuhkan")}
            lead={t("Konsultasi awal gratis. DP baru dibayar setelah Anda menyetujui penawaran tertulis.")}
          />

          <div className="book">
            <div className="book-form">
              <BookingForm lang={lang} />
            </div>

            <aside className="book-side" aria-label={t("Alur setelah konsultasi")}>
              <h2>{t("Setelah Anda mengirim form")}</h2>
              <ol>
                <li>
                  <span>
                    <b>{t("Kode konsultasi")}</b>
                    {t("Anda langsung mendapat kode. Belum ada pembayaran.")}
                  </span>
                </li>
                <li>
                  <span>
                    <b>{t("Konsultasi awal gratis")}</b>
                    {t("Kami menghubungi Anda lewat WhatsApp dalam satu hari kerja.")}
                  </span>
                </li>
                <li>
                  <span>
                    <b>{t("Penawaran tertulis")}</b>
                    {t("Harga tetap per tahap, sebelum Anda membayar apa pun.")}
                  </span>
                </li>
                <li>
                  <span>
                    <b>{t("DP setelah setuju")}</b>
                    {t("DP menjadi bagian dari tahap pertama. Tahap berikutnya dibayar setelah tahap sebelumnya Anda periksa dan sepakati.")}
                  </span>
                </li>
              </ol>
              <ul className="book-services" aria-label={t("Layanan yang tersedia")}>
                {services.map((service) => (
                  <li key={service.name}>{t(service.name)}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
