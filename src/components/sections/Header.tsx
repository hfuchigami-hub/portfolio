"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { href: "#services", label: "サービス" },
  { href: "#stats", label: "実績" },
  { href: "#cases", label: "事例" },
  { href: "#gallery", label: "制作実績" },
  { href: "#testimonials", label: "お客さまの声" },
  { href: "#process", label: "導入の流れ" },
  { href: "#faq", label: "FAQ" },
  { href: "#profile", label: "プロフィール" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a1628]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="min-w-0 shrink text-sm font-semibold tracking-tight text-foreground sm:text-base"
        >
          H.Fuchigami{" "}
          <span className="text-accent">AIWorks</span>
          <span className="text-accent">.</span>
        </a>
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-3">
          <nav className="hidden items-center gap-1 md:flex" aria-label="メイン">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex shrink-0 rounded-xl bg-orange-600 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:px-4 sm:text-sm"
            onClick={() => setOpen(false)}
          >
            お問い合わせ
          </a>
          <button
            type="button"
            className="inline-flex shrink-0 rounded-lg p-2 text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-[#0a1628] px-4 py-3 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="モバイル">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-surface"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
