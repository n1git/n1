import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import Header from "../Header";
import Footer from "../Footer";
import BookingForm from "@/components/booking/BookingForm";
import { SubBack, SubHero } from "../Sub";
import { services } from "../content";

export const metadata: Metadata = pageMetadata({
  title: "Konsultasi | N⁻¹ Labs (N-1 Labs)",
  description:
    "Konsultasi pembuatan sistem keuangan, order, gudang, kasir, e-commerce, dan website di N⁻¹ Labs (N-1 Labs).",
  path: "/session",
});

export default function BookingPage() {
  return (
    <>
      <Header />

      <main className="sub" id="top">
        <div className="wrap">
          <SubBack />
          <SubHero
            label="Konsultasi"
            title="Ceritakan sistem yang Anda butuhkan"
            lead="Konsultasi awal gratis. DP baru dibayar setelah Anda menyetujui penawaran tertulis."
          />

          <div className="book">
            <div className="book-form">
              <BookingForm />
            </div>

            <aside className="book-side" aria-label="Alur setelah konsultasi">
              <h2>Setelah Anda mengirim form</h2>
              <ol>
                <li>
                  <span>
                    <b>Kode konsultasi</b>
                    Anda langsung mendapat kode. Belum ada pembayaran.
                  </span>
                </li>
                <li>
                  <span>
                    <b>Konsultasi awal gratis</b>
                    Kami menghubungi Anda lewat WhatsApp dalam satu hari kerja.
                  </span>
                </li>
                <li>
                  <span>
                    <b>Penawaran tertulis</b>
                    Harga tetap per tahap, sebelum Anda membayar apa pun.
                  </span>
                </li>
                <li>
                  <span>
                    <b>DP setelah setuju</b>
                    DP menjadi bagian dari tahap pertama. Tahap berikutnya dibayar setelah tahap sebelumnya Anda periksa dan sepakati.
                  </span>
                </li>
              </ol>
              <ul className="book-services" aria-label="Layanan yang tersedia">
                {services.map((service) => (
                  <li key={service.name}>{service.name}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
