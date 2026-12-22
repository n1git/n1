import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "../public/kit/system.css";
import "../public/kit/ui/cards.css";
import "../public/kit/motion/motion.css";
import "../public/kit/layout/layout.css";
import "../public/kit/icons/icon.css";
import "../public/kit/ui/base.css";
import "../public/kit/ui/window/fragment.css";
import "../public/kit/ui/chat/fragment.css";
import "../public/kit/ui/checklist/fragment.css";
import "../public/kit/ui/stat/fragment.css";
import "../public/kit/ui/search/fragment.css";
import "../public/kit/ui/notify/fragment.css";
import "../public/kit/ui/doc/fragment.css";
import "../public/kit/diagrams/diagram.css";
import "./site.css";
import "./sub.css";
import { BASE_PATH, withBasePath } from "./base-path";
import { SITE_URL, pageMetadata } from "./seo";

const sans = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  variable: "--f-sans",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

const mono = localFont({
  src: [
    { path: "./fonts/dm-mono-400.woff2", weight: "400" },
    { path: "./fonts/dm-mono-500.woff2", weight: "500" },
  ],
  variable: "--f-mono",
  preload: false,
  adjustFontFallback: false,
});

const TITLE = "Sistem Order WhatsApp untuk Usaha dan Agen | N⁻¹ Labs (N-1 Labs)";
const DESCRIPTION =
  "Pesanan dari WhatsApp, pelanggan, dan agen dalam satu daftar. Sistem order custom dari N⁻¹ Labs (N-1 Labs), Semarang. Harga tetap tertulis per tahap, konsultasi awal gratis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/" }),
  icons: {
    icon: [
      { url: withBasePath("/favicon.ico"), sizes: "48x48" },
      { url: withBasePath("/logo-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: withBasePath("/apple-touch-icon.png"),
  },
};

const HEAD_INIT = `document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);document.addEventListener('touchstart',function(){},{passive:true});`;

const LANG_INIT = `if(location.pathname.indexOf(${JSON.stringify(BASE_PATH + "/en")})===0)document.documentElement.lang="en";`;

const KIT_SCRIPTS = ["/kit/system.js", "/kit/motion/motion.js", "/kit/layout/layout.js", "/kit/diagrams/mount.js"];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${sans.variable} ${mono.variable}`}
      data-type="software"
      data-radius="soft"
      data-ground="sky"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_INIT + LANG_INIT }} />
      </head>
      <body>
        {children}
        {KIT_SCRIPTS.map((src) => (
          <Script key={src} type="module" src={withBasePath(src)} strategy="afterInteractive" />
        ))}
      </body>
    </html>
  );
}
