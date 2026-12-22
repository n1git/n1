import { testimonials } from "./content";
import { ORDER_HTML, PROBLEM_HTML, STORY_HTML } from "./story-html";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const TESTIMONIALS_HTML = testimonials.length
  ? `
<section class="section" id="testimoni" aria-labelledby="testimoni-h">
<div class="wrap">
<h2 id="testimoni-h">Testimoni</h2>
${testimonials
  .map(
    (item) => `<figure class="testi">
<figcaption class="testi__side">
<div class="testi__who">${item.logo ? `<img class="testi__av" src="__BASE__${item.logo.src}" alt="${escapeHtml(item.logo.alt)}" width="64" height="64" loading="lazy">` : ""}<div><b>${escapeHtml(item.name)}</b><span>${escapeHtml(item.role)}</span></div></div>
<ul class="testi__links">${item.links.map((link) => `<li><a href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a></li>`).join("")}</ul>
<dl class="testi__sys">${item.platforms.map((platform) => `<div><dt>${escapeHtml(platform.name)}</dt><dd>${escapeHtml(platform.use)}</dd></div>`).join("")}</dl>
</figcaption>
<blockquote class="testi__quote"><p class="testi__pull">${escapeHtml(item.quote[item.quote.length - 1])}</p>
<details class="fold"><summary>Baca cerita lengkapnya</summary><div class="fold__body">${item.quote.slice(0, -1).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div></details></blockquote>
</figure>`,
  )
  .join("\n")}
</div>
</section>
`
  : "";

export const LANDING_HTML = `
<section class="hero hero--collage" data-enter aria-labelledby="hero-h">
<div class="wrap"><div class="hero-text grid hero__grid">
<div class="hero__text span-5">
<h1 id="hero-h">Pesanan di chat gampang terlewat.</h1>
<p class="hero__lead">Kami bangun sistem yang mengumpulkannya dalam satu daftar.</p>
<div class="btn-row"><a class="btn btn--primary" href="#ceritakan">Ceritakan masalah Anda<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a></div>
<p class="hero__proof"><a class="hero__ref" href="#testimoni">Baca cerita Aurora Hijab</a></p>
</div>
<div class="hero__art span-6 start-7" role="img" aria-label="Daftar pesanan dari WhatsApp, pelanggan, dan agen dalam satu jendela, dengan pesanan nomor 1042 yang sedang diproses">
<span class="hero__tag">Contoh tampilan</span>
<div class="ly-piece ly-piece--main" aria-hidden="true"><div class="ui ui-panel ui-win" data-ui="window" data-open="Baru" data-work="Diproses" data-done="Dikirim">
<div class="ui-win__bar"><span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="ui-win__crumb">Pesanan <i>/</i> <b>Baru</b></span><span class="ui-spacer"></span><span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Cari</span><span class="ui-kbd">/</span></span></div>
<div class="ui-win__body">
<nav class="ui-win__side" aria-hidden="true">
<span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>Baru<em>4</em></span>
<span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>Diproses<em>7</em></span>
<span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 4.5h11v8h-11z"/><path d="m2.5 5 5.5 4 5.5-4"/></svg>Dikirim<em>12</em></span>
<span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Selesai</span>
<span class="ui-win__label">Sumber</span>
<span class="ui-win__nav"><span class="ui-win__hash">#</span>WhatsApp</span>
<span class="ui-win__nav"><span class="ui-win__hash">#</span>Agen</span>
</nav>
<div class="ui-win__main">
<div class="ui-win__cols" aria-hidden="true"><span>Pemesan</span><span>Pesanan</span><span>Status</span><span>Masuk</span></div>
<ul class="ui-win__rows"><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">DP</span><span class="ui-win__who">Dewi Pramesti</span><span class="ui-win__sub">3 kaos polos hitam · WhatsApp</span><span class="ui-win__st" data-st>Baru</span><span class="ui-win__age">2m</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">BS</span><span class="ui-win__who">Budi Santoso</span><span class="ui-win__sub">12 dus teh celup · agen</span><span class="ui-win__st" data-st>Baru</span><span class="ui-win__age">6m</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">SW</span><span class="ui-win__who">Sari Wulandari</span><span class="ui-win__sub">2 hampers lebaran · WhatsApp</span><span class="ui-win__st" data-st>Baru</span><span class="ui-win__age">11m</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">AS</span><span class="ui-win__who">Agus Setiawan</span><span class="ui-win__sub">40 nasi kotak · pelanggan</span><span class="ui-win__st is-you" data-st>Perlu dicek</span><span class="ui-win__age">18m</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="5">RK</span><span class="ui-win__who">Rina Kartika</span><span class="ui-win__sub">5 kg kopi robusta · agen</span><span class="ui-win__st is-done" data-st>Dikirim</span><span class="ui-win__age">24m</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">YP</span><span class="ui-win__who">Yoga Pratama</span><span class="ui-win__sub">1 set seragam · WhatsApp</span><span class="ui-win__st is-done" data-st>Dikirim</span><span class="ui-win__age">31m</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">WA</span><span class="ui-win__who">Wening Astuti</span><span class="ui-win__sub">6 toples kue kering · pelanggan</span><span class="ui-win__st is-done" data-st>Dikirim</span><span class="ui-win__age">47m</span></li></ul>
</div>
</div>
</div></div>
<div class="ly-piece ly-piece--note" aria-hidden="true"><div class="ui ui-panel ui-checks" data-ui="checklist"><div class="ui-checks__head"><div class="ui-title">Pesanan #1042</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>3 dari 4</div></div><div class="ui-checks__bar"><i data-checks-bar style="--k:0.75"></i></div><ul class="ui-checks__list"><li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Dicatat dari WhatsApp</span></li><li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Stok dipotong</span></li><li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Pembayaran diterima</span></li><li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Dikirim ke Banyumanik</span></li></ul></div></div>
</div>
</div></div>
</section>

${STORY_HTML}

${ORDER_HTML}

${TESTIMONIALS_HTML}

<section class="section ground-inverse" id="mulai" aria-labelledby="mulai-h">
<div class="wrap">
<div class="method">
<div class="method__head">
<h2 id="mulai-h">Metode N⁻¹: Anda periksa tiap tahap sebelum lanjut</h2>
<p class="t-lead steps__lead">N⁻¹ berarti selalu satu langkah sebelum selesai. Satu langkah itu pemeriksaan Anda. Tahap berikutnya baru dimulai setelah Anda setuju.</p>
<p class="method__time"><b>1 sampai 2 minggu</b><span>untuk tahap pertama</span></p>
</div>
<div class="method__steps">
<h3 class="steps__h3">Lima langkah dari konsultasi sampai selesai</h3>
<details class="fold fold--step" name="langkah"><summary><img src="__BASE__/steps/step1.svg" alt="" width="44" height="44" loading="lazy"><span>Konsultasi</span></summary><div class="fold__body"><p>Klik tombol Konsultasi di kanan atas, lalu ceritakan kebutuhan bisnis Anda.</p></div></details>
<details class="fold fold--step" name="langkah"><summary><img src="__BASE__/steps/step2.svg" alt="" width="44" height="44" loading="lazy"><span>Analisis &amp; Penawaran</span></summary><div class="fold__body"><p>Kami pelajari kebutuhan Anda, lalu mengirim rancangan sistem dan penawaran harga tertulis per tahap.</p></div></details>
<details class="fold fold--step" name="langkah"><summary><img src="__BASE__/steps/step3.svg" alt="" width="44" height="44" loading="lazy"><span>Persetujuan &amp; Pengembangan</span></summary><div class="fold__body"><p>Setelah Anda menyetujui penawaran dan membayar DP, kami mulai membangun.</p></div></details>
<details class="fold fold--step" name="langkah"><summary><img src="__BASE__/steps/step4.svg" alt="" width="44" height="44" loading="lazy"><span>Evaluasi &amp; Penyempurnaan</span></summary><div class="fold__body"><p>Anda memeriksa hasil tiap tahap dan memberi masukan sebelum kami lanjut ke tahap berikutnya.</p></div></details>
<details class="fold fold--step" name="langkah"><summary><img src="__BASE__/steps/step5.svg" alt="" width="44" height="44" loading="lazy"><span>Implementasi &amp; Maintenance</span></summary><div class="fold__body"><p>Kami menyerahkan sistem yang siap dipakai. Kalau Anda butuh maintenance, cakupan dan biayanya kita sepakati bersama.</p></div></details>
<details class="fold fold--brief"><summary>Lihat contoh ringkasan proyek</summary><div class="fold__body">
<div class="frame frame--split frame--fill span-6 start-7" role="img" aria-label="Contoh ringkasan proyek sistem order terintegrasi: ruang lingkup, pendekatan per tahap, hasil akhir, dan maintenance">
<div class="stage "><div class="at-corner to-edge" style="--ax:40px;--ay:40px" aria-hidden="true"><div class="ui ui-doc" data-ui="doc"><article class="ui-doc__page">
<div class="ui-doc__label">Ringkasan Proyek</div>
<div class="ui-doc__title">Sistem Manajemen Pesanan Terintegrasi</div>
<div class="ui-doc__text steps__meta"><b>Industri Klien</b> Distribusi &amp; Retail</div>
<div class="ui-doc__label steps__h">Gambaran Proyek</div>
<div class="ui-doc__text">Sistem pesanan terpusat untuk merapikan pencatatan pesanan dan mengurangi kerja administrasi manual.</div>
<div class="ui-doc__label steps__h">Tantangan Bisnis</div>
<ul class="steps__ul"><li>Pesanan yang masuk dari banyak saluran sulit dikelola.</li><li>Pencatatan manual meningkatkan risiko kesalahan dan pesanan ganda.</li><li>Status pesanan dan data pelanggan belum tertata di satu tempat.</li></ul>
<div class="ui-doc__label steps__h">Solusi yang Diusulkan</div>
<div class="ui-doc__text">Satu sistem yang mengumpulkan pesanan dari WhatsApp, pelanggan, dan agen penjualan dalam satu alur kerja.</div>
<div class="ui-doc__label steps__h">Ruang Lingkup Proyek</div>
<ul class="steps__ul"><li>Pencatatan dan pengelolaan pesanan terpusat.</li><li>Pelacakan pesanan dari pelanggan dan agen penjualan.</li><li>Pemantauan status pesanan dan dasbor pengelolaan.</li><li>Data pesanan yang rapi untuk pelaporan operasional.</li></ul>
<div class="ui-doc__label steps__h">Pendekatan Proyek</div>
<div class="ui-doc__text"><mark class="ui-doc__mark is-on">Pengembangan bertahap sesuai milestone yang disepakati</mark>, dengan evaluasi dan persetujuan di setiap tahap.</div>
<div class="ui-doc__label steps__h">Hasil Akhir</div>
<div class="ui-doc__text">Sistem pesanan yang disesuaikan dengan alur kerja operasional klien, siap dipakai setelah proyek selesai.</div>
<div class="ui-doc__label steps__h">Maintenance &amp; Dukungan</div>
<div class="ui-doc__text"><mark class="ui-doc__mark" data-kind="Maintenance" data-msg="Maintenance dan dukungan teknis dikerjakan lewat perjanjian layanan terpisah." data-where="Ringkasan proyek, Maintenance &amp; Dukungan">Maintenance dan dukungan teknis setelah implementasi tersedia melalui perjanjian layanan terpisah.</mark> Fitur tambahan dan pengembangan sistem dihitung dan ditawarkan terpisah.</div>
<div class="ui-doc__text steps__fine"><mark class="ui-doc__mark" data-kind="Harga" data-msg="Tetap per tahap, tertulis sebelum Anda membayar." data-where="Ringkasan proyek, catatan akhir">Ringkasan proyek ini hanya ilustrasi.</mark> Lingkup, harga, dan jadwal final ditentukan setelah konsultasi.</div>
</article><aside class="ui-doc__note ui-panel is-on" aria-live="polite"><div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Tahap</span></div><div class="ui-doc__msg" data-doc-msg>Dikerjakan per tahap, dievaluasi dan disetujui di tiap tahap.</div><div class="ui-doc__where" data-doc-where>Ringkasan proyek, Pendekatan Proyek</div></aside></div></div></div>
</div>
</div></details>
</div>
</div>
</div>
</section>
<section class="section" id="produk" aria-labelledby="produk-h">
<div class="wrap">
<h2 id="produk-h">Sistem kami yang sudah berjalan</h2>
<div class="proof">
<figure class="proof__item">
<div class="proof__shot"><picture><source media="(max-width: 639px)" srcset="__BASE__/produk/systemma-m.webp" width="780" height="900"><img src="__BASE__/produk/systemma.webp" alt="Layar pesanan Systemma: nomor pesanan, agen, status pembayaran, dan nilai pesanan" width="1600" height="1000" loading="lazy"></picture></div>
<figcaption><h3>Systemma</h3><p>Sistem pre-order custom untuk satu usaha dengan puluhan agen. Agen memesan per batch dan membayar DP; admin memeriksa pembayaran dan mengatur produksi serta pengiriman.</p><small>Tampilan asli, data contoh.</small></figcaption>
</figure>
<figure class="proof__item proof__item--shop" id="toko">
<ol class="proof__flow" tabindex="0" aria-label="Alur belanja di Systemma Retail">
<li><div class="proof__shot"><img src="__BASE__/produk/retail-1.webp" alt="Halaman produk: warna, ukuran, sisa stok, dan tombol tambah ke keranjang" width="780" height="890" loading="lazy"></div><span>Pilih produk</span></li>
<li><div class="proof__shot"><img src="__BASE__/produk/retail-2.webp" alt="Checkout: pilihan kurir JNE dan SiCepat dengan ongkos kirim dan total bayar" width="780" height="890" loading="lazy"></div><span>Pilih kurir</span></li>
<li><div class="proof__shot"><img src="__BASE__/produk/retail-3.webp" alt="Status pesanan: sudah dibayar, dengan rincian barang dan ongkos kirim" width="780" height="890" loading="lazy"></div><span>Dibayar</span></li>
</ol>
<figcaption><h3>Toko online: Systemma Retail</h3><p>Untuk pembeli langsung. Stok, keranjang, ongkos kirim, pembayaran, dan status pesanan ada di satu alur. Pembeli juga bisa chat ke admin. <a class="link" href="https://shop.aurorahijab.com" target="_blank" rel="noopener noreferrer">Buka tokonya</a></p><small>Tampilan asli, data contoh.</small></figcaption>
</figure>
<figure class="proof__item">
<div class="proof__shot"><img src="__BASE__/produk/ruzz.webp" alt="Papan peringkat latihan mingguan di Ruzz" width="1130" height="1022" loading="lazy"></div>
<figcaption><h3>Ruzz</h3><p>Platform klub olahraga kami sendiri. Anggota mencatat latihan, pengelola mengurus kelas dan pembayaran. <a class="link" href="https://getruzz.com" target="_blank" rel="noopener noreferrer">Buka Ruzz</a></p><small>Tampilan asli, data contoh.</small></figcaption>
</figure>
</div>
</div>
</section>

<section class="section" id="layanan" aria-labelledby="layanan-h">
<div class="wrap">
<div class="others">
<h2 id="layanan-h">Lima sistem lain <span class="muted">ditambahkan satu per satu setelah sistem order berjalan.</span></h2>
<div>
<details class="fold fold--sys" name="sistem"><summary><span>Sistem gudang</span></summary><div class="fold__body"><p>Barang masuk dan keluar tercatat per rak, jadi stok yang menipis terlihat sebelum habis.</p>
<div class="panel"><div class="stage stage--fade-br"><div class="at-corner" style="--ax:40px;--ay:48px"><div class="ui ui-panel ui-win" data-ui="window" data-open="Habis" data-work="Dicek" data-done="Dipesan">
<div class="ui-win__bar"><span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="ui-win__crumb">Gudang <i>/</i> <b>Stok</b></span><span class="ui-spacer"></span><span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Cari barang</span><span class="ui-kbd">/</span></span></div>
<div class="ui-win__body">
<nav class="ui-win__side" aria-hidden="true">
<span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>Stok<em>86</em></span>
<span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"/></svg>Masuk<em>9</em></span>
<span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 3v9.5M3.8 8.5 8 12.7l4.2-4.2"/></svg>Keluar<em>17</em></span>
<span class="ui-win__label">Rak</span>
<span class="ui-win__nav"><span class="ui-win__hash">#</span>A</span>
<span class="ui-win__nav"><span class="ui-win__hash">#</span>B</span>
</nav>
<div class="ui-win__main">
<div class="ui-win__cols" aria-hidden="true"><span>Barang</span><span>Lokasi</span><span>Status</span><span>Hitung</span></div>
<ul class="ui-win__rows"><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="1">KP</span><span class="ui-win__who">Kaos polos hitam L</span><span class="ui-win__sub">Rak A2 · 14 lembar</span><span class="ui-win__st is-done" data-st>Aman</span><span class="ui-win__age">hari ini</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="3">TC</span><span class="ui-win__who">Teh celup 25 kantong</span><span class="ui-win__sub">Rak B1 · 6 dus</span><span class="ui-win__st is-you" data-st>Menipis</span><span class="ui-win__age">hari ini</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="4">KR</span><span class="ui-win__who">Kopi robusta 1 kg</span><span class="ui-win__sub">Rak B3 · 22 kg</span><span class="ui-win__st is-done" data-st>Aman</span><span class="ui-win__age">kemarin</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="2">NK</span><span class="ui-win__who">Kotak nasi kertas</span><span class="ui-win__sub">Rak C1 · 0 pak</span><span class="ui-win__st" data-st>Habis</span><span class="ui-win__age">kemarin</span></li><li class="ui-win__row" data-row><span class="ui-avatar" data-tone="5">TK</span><span class="ui-win__who">Toples kue 500 g</span><span class="ui-win__sub">Rak C4 · 31 buah</span><span class="ui-win__st is-done" data-st>Aman</span><span class="ui-win__age">2 hari</span></li></ul>
</div>
</div>
</div></div></div></div>
</div></details>
<details class="fold fold--sys" name="sistem"><summary><span>Sistem keuangan</span></summary><div class="fold__body"><p>Pemasukan dan pengeluaran masuk ke laporan tanpa rekap manual.</p>
<div class="panel"><div class="stage stage--fade-br"><div class="at-corner" style="--ax:24px;--ay:40px"><div class="ui ui-panel ui-stat" data-ui="stat" data-from="38" data-to="46" data-suffix=" jt">
<div class="ui-stat__head"><div class="ui-stat__top"><span class="ui-stat__label">Pemasukan bulan ini</span><span class="ui-stat__range">30 hari<svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5"/></svg></span></div>
<div class="ui-stat__line"><span class="ui-stat__num" data-stat-num>46 jt</span><span class="ui-stat__sub">Rp, dari semua penjualan</span></div></div>
<div class="ui-stat__chart"><svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/><path class="ui-stat__cover" fill-rule="evenodd" d=""/><g class="ui-stat__bars"><rect rx="3" x="0.00" y="49.04" width="21.14" height="70.96"/><rect rx="3" x="29.14" y="40.86" width="21.14" height="79.14"/><rect rx="3" x="58.29" y="44.95" width="21.14" height="75.05"/><rect rx="3" x="87.43" y="36.76" width="21.14" height="83.24"/><rect rx="3" x="116.57" y="42.22" width="21.14" height="77.78"/><rect rx="3" x="145.71" y="34.04" width="21.14" height="85.96"/><rect rx="3" x="174.86" y="38.13" width="21.14" height="81.87"/><rect rx="3" x="204.00" y="29.94" width="21.14" height="90.06"/><rect rx="3" x="233.14" y="35.40" width="21.14" height="84.60"/><rect rx="3" x="262.29" y="25.85" width="21.14" height="94.15"/><rect rx="3" x="291.43" y="31.31" width="21.14" height="88.69"/><rect rx="3" x="320.57" y="23.12" width="21.14" height="96.88"/><rect rx="3" x="349.71" y="27.21" width="21.14" height="92.79"/><rect rx="3" x="378.86" y="16.30" width="21.14" height="103.70"/></g></svg>
<div class="ui-stat__axis" aria-hidden="true"><span>Minggu 1</span><span>Minggu 3</span><span>Hari ini</span></div></div>
</div></div></div></div>
</div></details>
<details class="fold fold--sys" name="sistem"><summary><span>Sistem kasir</span></summary><div class="fold__body"><p>Cari barang, tambah ke struk, dan transaksi tercatat saat itu juga.</p>
<div class="panel"><div class="stage stage--fade-b"><div class="at-rise fit to-edge" style="--fit-max:380px;--ay:40px"><div class="ui ui-panel ui-search" data-ui="search"><div class="ui-search__field"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-search__q"><span data-search-q>kopi robusta</span><i class="ui-search__caret"></i></span><kbd class="ui-search__kbd">F2</kbd></div><div class="ui-search__group">Barang</div><ul class="ui-search__list" data-search-list><li class="ui-search__row is-sel"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg></span><span class="ui-search__t"><b>Kopi robusta</b> 1 kg</span><span class="ui-search__m">Rp85.000</span></li><li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg></span><span class="ui-search__t"><b>Kopi robusta</b> 250 g</span><span class="ui-search__m">Rp24.000</span></li><li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg></span><span class="ui-search__t"><b>Kopi robusta</b> sachet</span><span class="ui-search__m">Rp3.500</span></li></ul><div class="ui-search__foot"><span><kbd>Enter</kbd> tambah ke struk</span></div></div></div></div></div>
</div></details>
<details class="fold fold--sys" name="sistem"><summary><span>Toko online</span></summary><div class="fold__body"><p>Katalog, keranjang, dan pesanan toko online masuk ke alur yang sama. <a class="link" href="#toko">Lihat contoh yang sudah berjalan</a></p>
<div class="panel"><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:380px;--ax:32px;--ay:calc(100% - 180px);--ay-sm:calc(100% - 180px)"><div class="ui ui-notify" data-ui="notify"><ul class="ui-notify__list" data-notify-list>
<li class="ui-note"><span class="ui-avatar ui-note__av" data-tone="4">SW</span><span class="ui-note__text"><span class="ui-note__title">Pesanan toko online baru<time>baru</time></span><span class="ui-note__body">Sari Wulandari, 2 hampers lebaran</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Buka</span></li>
<li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Pembayaran diterima<time>4m</time></span><span class="ui-note__body">Pesanan #1039, transfer bank</span></span></li>
<li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Keranjang dibayar<time>12m</time></span><span class="ui-note__body">3 barang dari katalog</span></span></li>
</ul></div></div></div></div>
</div></details>
<details class="fold fold--sys" name="sistem"><summary><span>Website profil usaha</span></summary><div class="fold__body"><p>Halaman profil dan layanan usaha Anda, dibuat agar terbaca di ponsel.</p>
<div class="panel"><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:340px;--ay:40px"><div class="ui ui-panel ui-checks" data-ui="checklist"><div class="ui-checks__head"><div class="ui-title">Website profil usaha</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>3 dari 5</div></div><div class="ui-checks__bar"><i data-checks-bar style="--k:0.6"></i></div><ul class="ui-checks__list"><li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Halaman profil dan layanan</span></li><li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Tampilan ponsel diperiksa</span></li><li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Tombol WhatsApp terpasang</span></li><li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Halaman kontak</span></li><li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Terbit di domain usaha</span></li></ul></div></div></div></div>
</div></details>
</div>
</div>
</div>
</section>

__FAQ__

${PROBLEM_HTML}
`;
