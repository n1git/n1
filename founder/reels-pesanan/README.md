# Pantau yang hijau

Promo N-1 Labs, 35 detik, dari naskah reels nomor 1 (`founder/reels.md` di repo n1). Satu hari di toko Gus: pesanan Zes tenggelam di antara chat lain. Ilustrasi, bukan kasus klien.

- Penonton: pemilik usaha yang menerima pesanan lewat chat. Tujuan: kunjungan ke n-1labs.com.
- Narator bahasa Inggris, teks layar bahasa Indonesia.
- Celah cerita: ke mana pesanan hijau itu? Ditutup saat daftar menyala.
- Loop: "And what about your own shop?" disambung kalimat pertama.

| Hook | Tuas | Skor |
|---|---|---:|
| Pantau yang hijau: "If you sell through chat, this order is about to disappear." | celah, relevan, permainan | 43 |
| "This customer paid at three. Nobody knows." | celah, konflik | 38 |
| "Gus sold a shirt today. He has no idea." | celah, kejutan | 37 |
| "One black shirt. Fifty chats. Find it." | permainan, angka | 36 |
| "It is 9.47 p.m. and Zes is still waiting." | cermin emosi | 35 |

## Render ulang

Kode ini memakai komponen dari proyek Remotion `n1labs/reels` di repo `irwanasas/terrata`, jadi tidak bisa dirender sendirian.

1. Salin `src/` ke `n1labs/reels/src/pesanan/` dan `audio/` ke `n1labs/reels/public/pesanan/`.
2. Daftarkan di `src/Root.tsx`:

```tsx
import {Pesanan, PESANAN_FRAMES} from './pesanan/Pesanan';
<Composition id="Pesanan" component={Pesanan} durationInFrames={PESANAN_FRAMES} fps={30} width={1080} height={1920} defaultProps={{fx: false}} />
```

3. Render komposisi `Pesanan` sesuai `references/pipeline.md` di skill `roblox-brainrot`. Berkas mp4 tidak disimpan di repo.
