"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { withBasePath } from "./base-path";
import { localePath, type Lang } from "./i18n";

export default function NavLink({ href, lang = "id", children }: { href: string; lang?: Lang; children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const target = localePath(lang, href);
  const current = pathname.replace(/\/$/, "") === target;
  return (
    <a className="nav__link" href={withBasePath(target)} aria-current={current ? "page" : undefined}>
      {children}
    </a>
  );
}
