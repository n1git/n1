export type Contact = {
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
};

export const contact: Contact = {
  whatsapp: "6285691966199",
  whatsappDisplay: "+62 856-9196-6199",
  email: "contact@n-1labs.com",
};

export type Testimonial = {
  quote: string[];
  name: string;
  role: string;
  logo?: { src: string; alt: string };
  links: { label: string; href: string }[];
  platforms: { name: string; use: string }[];
};

export const testimonials: Testimonial[] = [
  {
    quote: [
      "Awalnya kami membutuhkan sistem yang bisa membantu mengelola bisnis Aurora secara lebih terstruktur, terutama karena kebutuhan penjualan kami cukup beragam, mulai dari agen dan reseller hingga pelanggan retail.",
      "Bersama N-1 Labs, kami berhasil membangun ekosistem digital yang mengakomodasi kebutuhan tersebut dalam platform yang berbeda. Mulai dari website utama untuk memperkenalkan brand Aurora, sistem manajemen dan katalog khusus agen untuk mengelola produk serta pemesanan, hingga online store untuk pelanggan retail.",
      "Yang kami apresiasi adalah bagaimana sistemnya dibangun dengan memahami alur bisnis kami, bukan sekadar membuat website dengan tampilan yang bagus. Setiap platform memiliki fungsi dan target pengguna yang jelas, sehingga proses bisnis menjadi lebih terstruktur.",
      "Bagi kami, N-1 Labs bukan hanya partner dalam pengembangan teknologi, tetapi juga partner yang membantu menerjemahkan kebutuhan bisnis menjadi solusi digital yang benar-benar bisa digunakan.",
    ],
    name: "Yoan",
    role: "Owner · Aurora Hijab",
    logo: { src: "/clients/aurora-hijab.png", alt: "Logo Aurora Hijab" },
    links: [
      { label: "aurorahijab.com", href: "https://aurorahijab.com" },
      { label: "@aurorahijab.co", href: "https://www.instagram.com/aurorahijab.co/" },
      { label: "@yoanjett", href: "https://www.instagram.com/yoanjett/" },
    ],
    platforms: [
      { name: "Website utama", use: "Memperkenalkan brand" },
      { name: "Sistem dan katalog agen", use: "Mengelola produk dan pemesanan" },
      { name: "Online store", use: "Melayani pelanggan retail" },
    ],
  },
];

export type Service = { name: string; description: string };

export const services: Service[] = [
  {
    name: "Sistem Keuangan",
    description: "Catat pemasukan dan pengeluaran, pantau arus kas, dan lihat laporan tanpa rekap manual.",
  },
  {
    name: "Sistem Order",
    description: "Pesanan dari WhatsApp, pelanggan, atau agen terkumpul dalam satu alur, dari masuk sampai selesai.",
  },
  {
    name: "Sistem Gudang",
    description: "Pantau stok masuk dan keluar agar ketersediaan barang selalu jelas.",
  },
  {
    name: "Sistem Kasir",
    description: "Catat transaksi penjualan di toko dengan cepat dan rapi.",
  },
  {
    name: "E-commerce",
    description: "Toko online lengkap dengan katalog produk, keranjang, dan pesanan.",
  },
  {
    name: "Website",
    description: "Website profil usaha yang rapi dan nyaman dibuka di ponsel maupun komputer.",
  },
];

export const painPoints = [
  "Pencatatan keuangan, pesanan, atau stok masih manual di buku atau spreadsheet.",
  "Data tersebar di banyak tempat sehingga sulit dilacak.",
  "Pelanggan atau agen memesan lewat chat dan sulit dirapikan.",
  "Usaha belum punya toko online atau website resmi.",
];

export type Booking = {
  dpAmount?: number;
  bank?: { name: string; number: string; holder: string };
};

export const booking: Booking = {};

export const scaleOptions = [
  "Sederhana: satu fungsi utama",
  "Menengah: beberapa modul",
  "Kompleks: banyak modul atau integrasi",
  "Belum tahu, perlu konsultasi",
];

export const startSteps = [
  { title: "Konsultasi", body: "Klik tombol Konsultasi di pojok kanan atas website dan isi formulir untuk memulai diskusi mengenai kebutuhan bisnis Anda." },
  { title: "Analisis & Penawaran", body: "Kami menganalisis kebutuhan Anda dan menyusun solusi beserta penawaran harga tertulis per tahap." },
  { title: "Persetujuan & Pengembangan", body: "Setelah penawaran disetujui dan DP dibayarkan, pengembangan sistem dimulai sesuai kesepakatan." },
  { title: "Evaluasi & Penyempurnaan", body: "Anda dapat meninjau hasil setiap tahap dan memberikan masukan sebelum sistem dilanjutkan ke tahap berikutnya." },
  { title: "Implementasi & Maintenance", body: "Sistem diserahkan dan siap digunakan dalam operasional bisnis Anda. Kami juga menyediakan opsi maintenance dengan cakupan dan biaya yang disepakati bersama." },
];

export const startOptions = ["Secepatnya", "1–3 bulan ke depan", "Belum pasti"];

export const identity = [
  { label: "Nama Perusahaan", value: "N⁻¹ Labs" },
  { label: "Didirikan", value: "2 September 2026" },
  { label: "Lokasi", value: "Semarang, Jawa Tengah, Indonesia" },
  { label: "Industri", value: "Artificial Intelligence & Technology" },
  {
    label: "Arah Jangka Panjang",
    value: "AI Technology Company yang membangun teknologi AI secara mandiri",
  },
];

export const stats = [
  { value: "2026", label: "Founded" },
  { value: "Semarang", label: "Jawa Tengah, ID" },
  { value: "AI & Tech", label: "Industry" },
];

export const missionPillars = [
  {
    title: "1. Develop",
    body: "Mengembangkan AI dan AI Agent yang dipakai langsung untuk kebutuhan bisnis dan operasional.",
  },
  {
    title: "2. Integrate",
    body: "Menghubungkan sistem AI ke sistem bisnis, dari komunikasi pelanggan sampai proses operasional internal.",
  },
  {
    title: "3. Automate",
    body: "Mengotomatiskan proses bisnis, layanan pelanggan, dan pengolahan data.",
  },
  {
    title: "4. Research",
    body: "Meneliti dan mengembangkan teknologi AI secara berkelanjutan.",
  },
  {
    title: "5. Build",
    body: "Membangun software dan infrastructure sendiri, dari sistem bisnis sampai AI infrastructure.",
  },
  {
    title: "6. Scale",
    body: "Mengembangkan kemampuan engineering dan computing sampai siap untuk skala industri dan nasional.",
  },
  {
    title: "7. Protect",
    body: "Menuju LLM Indonesia, dan dalam jangka panjang mendukung teknologi strategis nasional untuk kepentingan dan kedaulatan bangsa.",
    wide: true,
  },
];

export type TechDomain = {
  name: string;
  items: string[];
  vision?: boolean;
};

export const techDomains: TechDomain[] = [
  {
    name: "Artificial Intelligence",
    items: [
      "AI Agent",
      "Large Language Model (LLM) application",
      "Natural Language Processing",
      "AI Automation",
      "AI Knowledge Systems",
    ],
  },
  {
    name: "AI Infrastructure",
    items: [
      "AI Agent infrastructure",
      "Model integration",
      "AI orchestration",
      "Data infrastructure",
      "AI communication infrastructure",
    ],
  },
  {
    name: "Software Engineering",
    items: ["Web applications", "Backend systems", "API", "Database systems", "ERP", "E-commerce"],
  },
  {
    name: "Automation",
    items: [
      "Business process automation",
      "Customer service automation",
      "Workflow automation",
      "Data processing",
    ],
  },
  {
    name: "Digital Products",
    items: ["SaaS", "E-commerce", "Game", "Business platforms"],
  },
  {
    name: "Future Research",
    vision: true,
    items: ["LLM", "AI infrastructure", "Intelligent systems", "National-scale AI technology"],
  },
];

export type ProductCategory = {
  name: string;
  products: {
    name: string;
    tagline: string;
    description: string;
    url?: string;
  }[];
};

export const productCategories: ProductCategory[] = [
  {
    name: "Produk App",
    products: [
      {
        name: "Getruzz",
        tagline: "Platform klub olahraga",
        description:
          "Satu akun untuk dua sisi: personal gratis (log latihan, sosial, grup) dan bisnis berbayar (manajemen klub).",
        url: "https://getruzz.com",
      },
    ],
  },
  {
    name: "Produk Sistem",
    products: [
      {
        name: "Systemma",
        tagline: "Sistem custom pre-order agen",
        description:
          "Sistem custom untuk satu usaha dengan puluhan agen: agen memesan per batch dan membayar DP, admin memeriksa pembayaran, produksi, dan pengiriman.",
      },
    ],
  },
];

export const buildAreas = [
  {
    title: "Intelligent Systems",
    body: "AI Agent yang bertindak sebagai lapisan cerdas antara pelanggan dan sistem bisnis. Ia memahami konteks percakapan, tidak hanya mencocokkan kata kunci.",
  },
  {
    title: "Business Infrastructure",
    body: "Sistem backend, database, dan API yang menjadi tulang punggung operasional bisnis, dari ERP hingga e-commerce.",
  },
  {
    title: "Automation Layer",
    body: "Otomatisasi proses bisnis dan layanan pelanggan yang mengurangi beban kerja manual dan meningkatkan konsistensi operasional.",
  },
  {
    title: "Digital Products",
    body: "Produk digital lintas kategori, dari platform bisnis sampai game, untuk menguji kemampuan engineering dan desain sistem.",
  },
];

export type Project = {
  num: string;
  title: string;
  position: string;
  problem: string;
  solution: string;
  flow?: string;
  function: string[];
  impact: string[];
  learned: string;
};

export const projects: Project[] = [
  {
    num: "01",
    title: "AI Agent Customer Service",
    position: "AI Agent sebagai digital workforce.",
    problem:
      "Layanan pelanggan konvensional terbatas oleh jam operasional dan kapasitas human agent, sehingga respons terhadap pertanyaan berulang sering lambat dan tidak konsisten.",
    solution:
      "N⁻¹ Labs mengembangkan AI Agent yang mampu menjawab pelanggan secara otomatis dengan memanfaatkan knowledge perusahaan, memahami konteks percakapan, serta menjawab pertanyaan umum (FAQ) sebelum diteruskan ke human agent bila diperlukan.",
    function: [
      "Menjawab pelanggan secara otomatis dan kontekstual",
      "Memanfaatkan knowledge base perusahaan",
      "Beroperasi 24/7 tanpa batasan jam kerja",
      "Menjadi lapisan cerdas antara pelanggan dan sistem bisnis",
    ],
    impact: [
      "Respons pelanggan lebih cepat dan konsisten",
      "Beban human agent berkurang untuk pertanyaan rutin",
      "Layanan tersedia tanpa henti, kapan pun dibutuhkan",
    ],
    learned:
      "Dari proyek ini N⁻¹ Labs belajar merancang AI Agent yang memahami konteks percakapan dan terhubung ke sistem knowledge. Pengalaman itu dipakai di proyek AI Agent berikutnya.",
  },
  {
    num: "02",
    title: "Voucher Management System",
    position: "Sistem voucher digital end-to-end: Create → Distribute → Claim → Validate → Redeem → Track.",
    problem:
      "Pengelolaan voucher secara manual rentan terhadap duplikasi klaim, sulit dilacak, dan menyulitkan proses validasi saat digunakan dalam kampanye berskala besar.",
    solution:
      "N⁻¹ Labs membangun sistem voucher digital yang menangani seluruh siklus voucher: pembuatan, distribusi, klaim oleh pengguna, validasi, redemption, dan pelacakan transaksi.",
    function: [
      "Mendukung campaign dan promotion",
      "Mendukung customer acquisition",
      "Validasi voucher secara real-time",
      "Redemption tracking dan transaction linkage",
    ],
    impact: [
      "Mencegah klaim ganda (anti-duplicate claim)",
      "Meningkatkan keandalan program promosi",
      "Data transaksi tercatat dan terlacak dengan jelas",
    ],
    learned:
      "Dari proyek ini N⁻¹ Labs belajar merancang sistem transaksional yang andal dan aman, yang dipakai lagi di sistem bisnis berikutnya.",
  },
  {
    num: "03",
    title: "WhatsApp Environment for AI Customer Service",
    position: "WhatsApp sebagai bagian dari AI Customer Service infrastructure.",
    problem:
      "Layanan pelanggan berbasis WhatsApp umumnya dikelola secara manual, sehingga sulit diintegrasikan dengan AI Agent, riwayat percakapan, dan sistem bisnis secara konsisten.",
    solution:
      "N⁻¹ Labs membangun environment WhatsApp yang menjadi infrastruktur komunikasi bagi AI Customer Service.",
    flow: "Customer → WhatsApp → WhatsApp API → AI Agent → Knowledge / Business System → Response",
    function: [
      "Conversation dan contact management",
      "Chat history tersimpan dan terstruktur",
      "AI response dan human handover",
      "Customer follow-up dan status percakapan",
      "Pengelolaan 24-hour messaging window",
    ],
    impact: [
      "Layanan pelanggan lebih terstruktur di kanal WhatsApp",
      "Transisi mulus antara AI Agent dan human agent",
      "Percakapan pelanggan tercatat secara konsisten",
    ],
    learned:
      "Dari proyek ini N⁻¹ Labs belajar membangun AI communication infrastructure, dengan WhatsApp sebagai bagian dari sistem AI Customer Service.",
  },
  {
    num: "04",
    title: "E-Commerce",
    position: "End-to-end commerce system, dari frontend sampai backend.",
    problem:
      "Bisnis yang ingin berjualan secara digital membutuhkan sistem commerce yang menyatukan katalog produk, transaksi, pembayaran, dan pengelolaan operasional dalam satu platform yang andal.",
    solution:
      "N⁻¹ Labs membangun sistem e-commerce end-to-end yang mencakup seluruh alur belanja, dari katalog produk sampai pengelolaan admin dan analitik bisnis.",
    function: [
      "Product catalog dan customer management",
      "Cart dan checkout",
      "Order management dan payment integration",
      "Transaction data dan admin management",
    ],
    impact: [
      "Proses jual-beli digital berjalan end-to-end",
      "Data transaksi tersedia untuk business analytics",
      "Operasional toko dapat dikelola secara terpusat",
    ],
    learned:
      "Proyek ini mencakup sistem commerce secara utuh: frontend, backend, dan integrasi pembayaran. Ini bagian dari kemampuan software engineering inti N⁻¹ Labs.",
  },
  {
    num: "05",
    title: "Own a Dungeon",
    position: "Eksplorasi N⁻¹ Labs dalam interactive digital products dan game technology.",
    problem:
      "N⁻¹ Labs ingin mengeksplorasi kapabilitas engineering di luar sistem bisnis konvensional, melalui produk interaktif yang menuntut real-time interaction dan desain sistem yang kompleks.",
    solution:
      "Own a Dungeon adalah produk game digital yang dikembangkan N⁻¹ Labs, mencakup game mechanics, sistem dungeon, interaksi pemain, digital assets/environment, antarmuka pengguna, backend logic, hingga pengelolaan data permainan.",
    function: [
      "Game mechanics dan sistem dungeon",
      "Interaksi pemain secara real-time",
      "Digital assets dan environment",
      "Backend logic dan pengelolaan data permainan",
    ],
    impact: [
      "Memperluas kapabilitas engineering di luar sistem bisnis",
      "Menguji real-time interaction dan system design pada skala berbeda",
    ],
    learned:
      "Meski berbeda kategori dari proyek bisnis lainnya, proyek ini tetap memakai kemampuan inti N⁻¹ Labs: system design, backend engineering, real-time interaction, dan digital product development. Kemampuan yang sama dibutuhkan untuk sistem AI yang responsif dan interaktif.",
  },
  {
    num: "06",
    title: "ERP Management System for Swimming Club",
    position: "Membangun centralized management system untuk mengintegrasikan aktivitas operasional swimming club.",
    problem:
      "Operasional swimming club yang melibatkan banyak entitas (anggota, pelatih, kelas, dan jadwal) sulit dikelola tanpa satu sistem data yang terpusat.",
    solution:
      "N⁻¹ Labs mengembangkan sistem ERP yang mencakup member management, student database, coach management, class management, penjadwalan, absensi, administrasi, manajemen operasional, dan pelaporan, semuanya dalam satu sistem data terpusat.",
    function: [
      "Member dan student database management",
      "Coach dan class management",
      "Penjadwalan dan absensi",
      "Administrasi, operasional, dan pelaporan",
    ],
    impact: [
      "Operasional multi-entitas terkelola dalam satu sistem terpusat",
      "Struktur data relasional yang matang untuk skala enterprise",
    ],
    learned:
      "Dari proyek ini N⁻¹ Labs belajar merancang sistem operasional multi-entitas dengan struktur data relasional yang rapi, yang juga dibutuhkan sistem enterprise.",
  },
];

export const journey = [
  { title: "Software Engineering", body: "Web, backend, API, dan database sebagai dasar seluruh sistem." },
  { title: "Business Systems", body: "Sistem bisnis seperti ERP dan e-commerce yang menjawab kebutuhan operasional nyata." },
  { title: "Automation", body: "Otomatisasi proses bisnis dan layanan pelanggan untuk efisiensi operasional." },
  { title: "AI Agent", body: "Lapisan kecerdasan yang memahami konteks dan menjadi digital workforce." },
  { title: "AI Infrastructure", body: "Orkestrasi model, integrasi, dan infrastruktur data untuk sistem AI berskala.", vision: true },
  { title: "AI Research", body: "Riset model dan computing menuju pengembangan model sendiri.", vision: true },
  { title: "LLM Development", body: "Kontribusi terhadap kemampuan Indonesia membangun LLM secara mandiri.", vision: true },
  { title: "Indonesian AI Technology", body: "Teknologi AI Indonesia yang mandiri, berdaulat, dan berskala nasional.", vision: true },
];

export const visionPoints = [
  "Pengembangan teknologi AI Indonesia yang dibangun dan dikuasai secara mandiri.",
  "Pengembangan kemampuan Large Language Model (LLM).",
  "Membantu Indonesia memiliki kemampuan membangun dan mengembangkan LLM sendiri.",
  "Pengembangan AI infrastructure dan AI engineering capability yang solid.",
  "Pengembangan teknologi yang relevan untuk kebutuhan industri maupun pemerintahan.",
  "Dalam jangka panjang, berkontribusi terhadap keamanan nasional melalui teknologi.",
  "Membuka kemungkinan kerja sama dengan institusi pertahanan dan militer Indonesia.",
];

export const positioningFlow = ["AI Technology Company", "AI Infrastructure", "AI Research", "National Technology Capability"];

export const llmStages = [
  { title: "1. AI Application", body: "Membangun produk dan sistem berbasis AI untuk kebutuhan nyata." },
  { title: "2. AI Agent & Infrastructure", body: "Mengembangkan orkestrasi, integrasi model, dan infrastruktur data." },
  { title: "3. Data & Computing", body: "Membangun kapasitas data dan komputasi sebagai prasyarat riset model." },
  { title: "4. Model Engineering & LLM", body: "Riset dan rekayasa model menuju foundation model Indonesia." },
];

export const llmReasons = [
  "Kemandirian teknologi AI mengurangi ketergantungan terhadap model dan infrastruktur asing.",
  "LLM yang dibangun secara lokal dapat lebih memahami konteks bahasa, budaya, dan kebutuhan Indonesia.",
  "Kemampuan ini juga dibutuhkan untuk teknologi strategis nasional.",
];

export const securityAreas = [
  "National security",
  "Cyber defense",
  "Border security",
  "Intelligence analysis",
  "Information processing",
  "Situational awareness",
  "Decision-support systems",
  "Monitoring and early-warning systems",
];

export const values = [
  { title: "Build", body: "Kami membangun. Setiap ide diarahkan menjadi sistem yang nyata dan bisa dipakai." },
  { title: "Research", body: 'Riset adalah bagian dari proses kerja kami, sesuai semangat "Labs" dalam nama kami.' },
  { title: "Precision", body: "Kami teliti merancang sistem, karena kesalahan kecil bisa berdampak besar di skala produksi." },
  { title: "Ownership", body: "Kami mengembangkan teknologi sendiri agar kemampuannya menjadi milik dan kendali kami." },
  { title: "Innovation", body: "Kami mencoba pendekatan baru dalam merancang AI Agent, sistem, dan produk digital." },
  { title: "Integrity", body: "Kami menyampaikan kemampuan apa adanya dan membedakan yang sudah ada dari yang masih menjadi visi." },
  { title: "Impact", body: "Kami mengukur keberhasilan dari dampak bagi pengguna, industri, dan bangsa." },
];

export const roadmapPhases = [
  {
    phase: "Phase 1: Foundation",
    year: "2026",
    items: ["Software systems", "AI Agent", "Automation", "Business systems", "Digital products"],
  },
  {
    phase: "Phase 2: AI Infrastructure",
    year: "2027 – 2028",
    items: ["AI infrastructure", "Agent orchestration", "Data systems", "AI platform", "Advanced AI products"],
  },
  {
    phase: "Phase 3: AI Research",
    year: "2028 – 2030",
    items: ["Model research", "AI infrastructure", "Computing", "Dataset engineering", "LLM research"],
  },
  {
    phase: "Phase 4: Indonesian AI Technology",
    year: "2030+",
    items: ["Indonesian LLM", "AI infrastructure", "Strategic technology", "Government collaboration", "National security technology"],
  },
];

export const positioningCards = [
  { title: "Corporate", body: "N⁻¹ Labs adalah mitra teknologi yang membangun sistem AI, automation, dan software untuk mendukung pertumbuhan bisnis secara berkelanjutan." },
  { title: "Investor", body: "N⁻¹ Labs membangun kapabilitas secara bertahap, dari software engineering menuju AI infrastructure, dengan arah jangka panjang pada teknologi AI strategis Indonesia." },
  { title: "Government", body: "N⁻¹ Labs adalah perusahaan teknologi Indonesia yang ingin mendukung kemandirian teknologi AI nasional, termasuk kebutuhan strategis pemerintah." },
  { title: "Technology", body: "N⁻¹ Labs merancang AI Agent, sistem orkestrasi, dan infrastruktur data untuk membangun kapabilitas AI yang lebih dalam, termasuk riset model." },
  { title: "International", body: "N⁻¹ Labs is an Indonesian AI technology company building intelligent systems today, with a long-term ambition to contribute to Indonesia's sovereign AI capability." },
];
