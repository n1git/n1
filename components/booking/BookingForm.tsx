"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { withBasePath } from "@/app/base-path";
import { localePath, tr, type Lang } from "@/app/i18n";
import {
  contact,
  scaleOptions,
  services,
  startOptions,
} from "@/app/content";
import {
  BOOKING_BACKEND_ENABLED,
  generateBookingId,
  normalizePhone,
  sendBooking,
  type BookingPayload,
} from "@/lib/booking/booking";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WHATSAPP_URL = `https://wa.me/${contact.whatsapp}`;

function buildWhatsAppUrl(data: BookingPayload, lang: Lang): string {
  const t = (text: string) => tr(lang, text);
  const lines = [
    t("Halo N⁻¹ Labs, saya sudah mengisi form konsultasi."),
    `${t("Kode:")} ${data.bookingId}`,
    `${t("Nama:")} ${data.name}`,
    ...(data.business ? [`${t("Usaha:")} ${data.business}`] : []),
    `Email: ${data.email}`,
    `${t("Layanan:")} ${t(data.service)}`,
    `${t("Skala:")} ${t(data.scale)}`,
    `${t("Target mulai:")} ${t(data.start)}`,
    `${t("Kebutuhan:")} ${data.description}`,
    "",
    t("Saya ingin konsultasi awal."),
  ];
  return `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
}

type Errors = Partial<Record<"name" | "email" | "phone" | "service" | "scale" | "start" | "description" | "agreed", string>>;

export default function BookingForm({ lang = "id" }: { lang?: Lang }) {
  const t = (text: string) => tr(lang, text);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [service, setService] = useState("");
  const [scale, setScale] = useState("");
  const [start, setStart] = useState("");
  const [description, setDescription] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<BookingPayload | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) doneRef.current?.scrollIntoView({ block: "start" });
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data: BookingPayload = {
      bookingId: generateBookingId(),
      name: name.trim(),
      email: email.trim(),
      phone: normalizePhone(phone),
      business: business.trim(),
      service,
      scale,
      start,
      description: description.trim(),
    };

    const next: Errors = {};
    if (!data.name) next.name = t("Tulis nama Anda.");
    if (!data.email) next.email = t("Tulis alamat email Anda.");
    else if (!EMAIL_PATTERN.test(data.email)) next.email = t("Tulis email dengan format nama@domain.com.");
    if (!data.phone) next.phone = t("Tulis nomor WhatsApp Anda.");
    else if (data.phone.length < 10 || data.phone.length > 15) next.phone = t("Nomor WhatsApp harus 10 sampai 15 angka.");
    if (!data.service) next.service = t("Pilih layanan yang Anda butuhkan.");
    if (!data.scale) next.scale = t("Pilih skala proyek.");
    if (!data.start) next.start = t("Pilih target mulai.");
    if (!data.description) next.description = t("Jelaskan kebutuhan Anda.");
    if (!agreed) next.agreed = t("Centang persetujuan untuk melanjutkan.");

    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`bf-${first}`)?.focus();
      return;
    }

    sendBooking(data, honeypot);
    setSubmitted(data);
  }

  const count = Object.keys(errors).length;

  function field(key: keyof Errors) {
    return {
      id: `bf-${key}`,
      "aria-invalid": errors[key] ? (true as const) : undefined,
      "aria-describedby": errors[key] ? `bf-${key}-e` : undefined,
    };
  }

  function error(key: keyof Errors) {
    return errors[key] ? (
      <span className="field__error" id={`bf-${key}-e`}>
        {errors[key]}
      </span>
    ) : null;
  }

  if (submitted) {
    return (
      <div className="book-done" role="status" ref={doneRef} style={{ scrollMarginTop: "calc(var(--nav) + var(--s-4))" }}>
        <h2>{t(BOOKING_BACKEND_ENABLED ? "Konsultasi diterima" : "Satu langkah lagi: kirim lewat WhatsApp")}</h2>
        <p className="book-code">{submitted.bookingId}</p>
        {!BOOKING_BACKEND_ENABLED && (
          <p>{t("Permintaan Anda belum terkirim. Tekan tombol di bawah, lalu kirim pesan yang sudah terisi di WhatsApp.")}</p>
        )}
        <a className="btn btn--primary" style={{ marginBlock: "var(--s-5)" }} href={buildWhatsAppUrl(submitted, lang)} target="_blank" rel="noopener noreferrer">
          {BOOKING_BACKEND_ENABLED ? "Chat via WhatsApp" : t("Kirim lewat WhatsApp")}
        </a>
        <p>{t("Belum ada pembayaran yang perlu Anda lakukan sekarang. Langkah berikutnya:")}</p>
        <ol>
          <li>{t("Kami menghubungi Anda lewat WhatsApp dalam satu hari kerja untuk konsultasi awal gratis.")}</li>
          <li>{t("Anda menerima penawaran tertulis dengan harga tetap per tahap.")}</li>
          <li>
            {t("DP dibayar setelah Anda menyetujui penawaran dan menjadi bagian dari tahap pertama. Tahap berikutnya dibayar setelah tahap sebelumnya Anda periksa dan sepakati.")}
          </li>
        </ol>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span className="l">{t("Nama *")}</span>
        <input {...field("name")} type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={100} />
        {error("name")}
      </label>
      <label className="field">
        <span className="l">{t("Nama usaha")}</span>
        <input id="bf-business" type="text" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" maxLength={100} />
      </label>
      <label className="field">
        <span className="l">Email *</span>
        <input {...field("email")} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={200} />
        {error("email")}
      </label>
      <label className="field">
        <span className="l">{t("Nomor WhatsApp *")}</span>
        <input {...field("phone")} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" maxLength={30} />
        {error("phone")}
      </label>
      <label className="field full">
        <span className="l">{t("Layanan *")}</span>
        <select {...field("service")} value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">{t("Pilih layanan")}</option>
          {services.map((item) => (
            <option key={item.name} value={item.name}>
              {t(item.name)}
            </option>
          ))}
        </select>
        {error("service")}
      </label>
      <label className="field">
        <span className="l">{t("Skala proyek *")}</span>
        <select {...field("scale")} value={scale} onChange={(e) => setScale(e.target.value)}>
          <option value="">{t("Pilih skala")}</option>
          {scaleOptions.map((item) => (
            <option key={item} value={item}>
              {t(item)}
            </option>
          ))}
        </select>
        {error("scale")}
      </label>
      <label className="field">
        <span className="l">{t("Target mulai *")}</span>
        <select {...field("start")} value={start} onChange={(e) => setStart(e.target.value)}>
          <option value="">{t("Pilih target")}</option>
          {startOptions.map((item) => (
            <option key={item} value={item}>
              {t(item)}
            </option>
          ))}
        </select>
        {error("start")}
      </label>
      <label className="field full">
        <span className="l">{t("Jelaskan kebutuhan Anda *")}</span>
        <textarea {...field("description")} value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000} rows={5} placeholder={t("Jelaskan kebutuhan Anda, tantangan yang dihadapi, dan gambaran operasional bisnis Anda.")} />
        {error("description")}
      </label>

      <input className="booking-honeypot" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />

      <div className="full">
        <label className="check">
          <input {...field("agreed")} type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span>
            {t("Saya memahami DP dibayar setelah saya menyetujui penawaran tertulis dan menjadi bagian dari tahap pertama, dan tahap berikutnya dibayar setelah tahap sebelumnya saya periksa dan sepakati.")}
          </span>
        </label>
        {error("agreed")}
      </div>

      <p className="field__hint full">
        {t("Data dipakai hanya untuk menindaklanjuti konsultasi ini.")} <a href={withBasePath(localePath(lang, "/privacy"))}>{t("Kebijakan privasi")}</a>
      </p>

      <div className="full">
        <button type="submit" className="btn btn--primary booking-submit">
          {t("Ajukan konsultasi")}
        </button>
        <p className="field__hint" role="status" style={{ marginTop: "var(--s-3)" }}>
          {count ? `${count} ${t("isian perlu diperbaiki sebelum dikirim.")}` : ""}
        </p>
      </div>
    </form>
  );
}
