import { contact } from "./content";

type InboxRow = {
  initials: string;
  tone: number;
  name: string;
  message: string;
  late?: string;
  order?: { text: string; status: string };
  positions: number[];
};

const ROWS: InboxRow[] = [
  {
    initials: "DW", tone: 1, name: "Dewi", message: "Kak, pesan 1 kaos hitam L ya", late: "Kak, pesanan saya tadi pagi sudah dikirim?",
    order: { text: "1 kaos hitam L", status: "Baru" }, positions: [0, 3, 8, 9, 0, 0],
  },
  {
    initials: "RD", tone: 3, name: "Rudi, agen", message: "Pesan suara, 0:42",
    order: { text: "Pesan suara", status: "Perlu dicek" }, positions: [-1, 0, 5, 6, 7, 1],
  },
  {
    initials: "SR", tone: 4, name: "Sari, agen", message: "Foto catatan pesanan",
    order: { text: "Foto catatan pesanan", status: "Perlu dicek" }, positions: [-1, 1, 6, 7, 8, 2],
  },
  {
    initials: "LN", tone: 2, name: "Lina, agen", message: "20 kaos putih M ya, Kak",
    order: { text: "20 kaos putih M", status: "Baru" }, positions: [-1, 2, 7, 8, 9, 3],
  },
  {
    initials: "TN", tone: 5, name: "Tono", message: "Pesan 2 kaos navy XL",
    order: { text: "2 kaos navy XL", status: "Baru" }, positions: [-1, -1, 0, 2, 3, 4],
  },
  { initials: "NT", tone: 6, name: "Nita", message: "Ongkir ke Solo berapa?", positions: [-1, -1, 1, 3, 4, -1] },
  { initials: "AY", tone: 1, name: "Ayu", message: "Kak? Masih buka?", positions: [-1, -1, 2, 4, 5, -1] },
  { initials: "BD", tone: 3, name: "Budi", message: "Sudah saya transfer ya", positions: [-1, -1, 3, 5, 6, -1] },
  { initials: "GR", tone: 4, name: "Grup agen", message: "14 pesan baru", positions: [-1, -1, -1, 0, 1, -1] },
  { initials: "YG", tone: 2, name: "Yoga", message: "Bisa kirim besok?", positions: [-1, -1, 4, 1, 2, -1] },
  { initials: "KR", tone: 6, name: "Kurir", message: "Paket sudah diambil", positions: [1, 4, 10, 10, 10, -1] },
  { initials: "SP", tone: 5, name: "Supplier kain", message: "Barang siap, Bu", positions: [2, 5, 11, 11, 11, -1] },
];

const CAPTIONS = [
  "Chat Dewi ada di paling atas",
  "Chat Dewi turun ke urutan 4",
  "Chat Dewi turun ke urutan 38",
  "Chat Dewi turun ke urutan 52",
  "Dewi bertanya lagi",
  "Pesanan Dewi ada di urutan pertama",
];

const inboxRow = (row: InboxRow, index: number) => `<li class="inbox__row${index === 0 ? " is-key" : ""}${row.order ? "" : " is-talk"}" data-pos="${row.positions.join(",")}" style="--y:${row.positions[0]}"${row.positions[0] < 0 ? ' data-off=""' : ""}>
<span class="ui-avatar" data-tone="${row.tone}">${row.initials}</span>
<span class="inbox__who">${row.name}</span>
<span class="inbox__msg">${row.message}</span>
${row.late ? `<span class="inbox__late">${row.late}</span>` : ""}
${row.order ? `<span class="inbox__order">${row.order.text}</span><span class="inbox__st${row.order.status === "Baru" ? "" : " is-check"}">${row.order.status}</span>` : ""}
</li>`;

export const STORY_HTML = `<section class="section" id="cerita" aria-labelledby="cerita-h">
<div class="wrap">
<div class="day" data-story>
<div class="day__side">
<h2 id="cerita-h">Satu hari merekap pesanan dari chat</h2>
<div class="inbox ui" data-inbox data-state="0" aria-hidden="true">
<div class="inbox__bar"><b class="inbox__chat">WhatsApp usaha</b><b class="inbox__list">Daftar pesanan</b><span>Contoh</span></div>
<ul class="inbox__rows">
${ROWS.map(inboxRow).join("\n")}
</ul>
<p class="inbox__cap">${CAPTIONS.map((caption, index) => `<span data-cap="${index}">${caption}</span>`).join("")}</p>
</div>
</div>
<ol class="day__list">
<li><time>09.12</time><q>Kak, pesan 1 kaos hitam L ya</q><p>Anda balas "siap", lalu lanjut membungkus.</p></li>
<li><time>11.40</time><p>Tiga agen mengirim pesanan hampir bersamaan. Satu lewat pesan suara, satu lewat foto catatan.</p></li>
<li><time>15.05</time><p>Dewi, pembeli yang tadi pagi, sudah transfer. Chat-nya tenggelam di bawah puluhan chat baru.</p></li>
<li><time>21.30</time><p>Toko tutup. Anda menggulir chat satu per satu dan menyalin pesanan ke buku.</p></li>
<li class="is-hit"><time>21.47</time><q>Kak, pesanan saya tadi pagi sudah dikirim?</q><p>Pesanan itu belum pernah tercatat.</p></li>
<li class="is-turn"><p>Di sistem order, pesanan jam 09.12 sudah masuk daftar sejak pagi.</p><a class="link" href="#order">Coba sendiri</a></li>
</ol>
</div>
</div>
</section>`;

const SAMPLES = [
  ["Pesanan lengkap", "Kak, pesan 3 kaos hitam L sama 1 kaos putih M, kirim ke Banyumanik ya"],
  ["Tanpa alamat", "Min, 2 dus teh celup dan 5 kg gula ya"],
  ["Kurang jelas", "Kak, mau yang kemarin lagi dong"],
];

export const ORDER_HTML = `<section class="section" id="order" aria-labelledby="order-h">
<div class="wrap">
<div class="grid grid--top">
<h2 class="span-5" id="order-h">Tulis pesanan seperti di chat, lihat hasilnya di daftar</h2>
<p class="span-6 start-7">Sistem order menampung pesanan dari WhatsApp, pelanggan, dan agen di satu tempat. Ini demo sederhana: kalau pesannya kurang jelas, statusnya "Perlu dicek". Tulisan Anda tidak dikirim ke mana pun.</p>
</div>
<div class="try" data-try>
<form class="try__chat" action="#order">
<label for="try-in">Pesan dari pelanggan</label>
<textarea id="try-in" rows="4" maxlength="240">${SAMPLES[0][1]}</textarea>
<div class="try__samples" role="group" aria-label="Contoh pesan">
${SAMPLES.map(([label, text]) => `<button type="button" class="chip" data-text="${text}">${label}</button>`).join("\n")}
</div>
<button class="btn btn--primary" type="submit">Catat pesanan</button>
</form>
<div class="try__list">
<div class="try__head"><h3>Daftar pesanan</h3></div>
<ul data-try-rows aria-live="polite">
<li><span class="try__no">#1041</span><div><b>1 kaos hitam L</b><span>Dewi</span></div><span class="try__st">Baru</span></li>
<li><span class="try__no">#1040</span><div><b>20 kaos putih M</b><span>Lina, agen</span></div><span class="try__st">Baru</span></li>
</ul>
<template data-try-text data-new="Baru" data-check="Perlu dicek" data-to="Kirim ke" data-noqty="Jumlah belum disebut" data-nodest="Alamat belum disebut" data-unclear="Isi pesan perlu dibaca lagi"></template>
</div>
</div>
</div>
</section>`;

const PROBLEMS = [
  ["Pesanan terlewat", "Pesanan dari chat sering terlewat, dan saya baru tahu saat pelanggan bertanya."],
  ["Stok tidak cocok", "Catatan stok sering tidak cocok dengan barang di rak."],
  ["Rekap masih manual", "Saya masih merekap pesanan dan keuangan dengan tangan setiap hari."],
  ["Agen susah dikelola", "Agen memesan lewat banyak chat, dan saya sulit melacak siapa pesan apa."],
];

export const PROBLEM_HTML = `<section class="section" id="ceritakan" aria-labelledby="ceritakan-h">
<div class="wrap">
<form class="tell" data-tell action="https://wa.me/${contact.whatsapp}" target="_blank">
<div class="tell__head">
<h2 id="ceritakan-h">Apa yang paling merepotkan di usaha Anda?</h2>
<p>Pilih yang paling mirip atau tulis sendiri. Kalau bukan bidang kami, kami akan bilang.</p>
</div>
<div class="tell__body">
<div class="tell__chips" role="group" aria-label="Masalah yang sering muncul">
${PROBLEMS.map(([label, text]) => `<button type="button" class="chip" aria-pressed="false" data-text="${text}">${label}</button>`).join("\n")}
</div>
<label for="tell-in">Cerita Anda</label>
<textarea id="tell-in" name="text" rows="5" maxlength="1000" placeholder="Contoh: pesanan masuk dari 12 agen lewat chat, dan saya merekapnya tiap malam."></textarea>
<p class="tell__err" role="alert" data-text="Tulis masalahnya dulu, satu kalimat cukup." hidden></p>
<div class="tell__go"><button class="btn btn--primary" type="submit" data-text="Halo N⁻¹ Labs, saya mau cerita masalah di usaha saya.">Kirim lewat WhatsApp</button><p>WhatsApp terbuka dengan cerita Anda. Anda yang menekan kirim.</p></div>
</div>
</form>
</div>
</section>`;
