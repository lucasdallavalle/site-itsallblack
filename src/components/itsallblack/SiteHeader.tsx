"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "@/components/itsallblack/BrandMark";
import { brand } from "@/lib/itsallblack";

const links = [
  { href: "#manifesto", label: "Manifesto" },
  { href: "#metodo", label: "Método" },
  { href: "#cursos", label: "Cursos" },
  { href: "#contato", label: "Contato" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-black/76 backdrop-blur-xl">
      <div className="relative mx-auto flex w-full max-w-[1560px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
        <BrandMark compact className="origin-left scale-[0.92]" />

        <nav className="hidden items-center gap-2 whitespace-nowrap lg:flex lg:gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-white/10 px-3 py-2 text-[0.64rem] uppercase tracking-[0.22em] text-white/80 transition hover:border-white/30 hover:bg-white/6 lg:px-4"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={brand.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-white px-4 py-2 text-[0.64rem] uppercase tracking-[0.22em] text-black transition hover:-translate-y-0.5 lg:inline-flex"
          >
            WhatsApp
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white transition hover:border-white/30 hover:bg-white/10 lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 top-0 h-px w-4 bg-current transition duration-300 ${
                menuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-px w-4 bg-current transition duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-3 h-px w-4 bg-current transition duration-300 ${
                menuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="site-menu"
        className={`overflow-hidden border-white/8 bg-black/96 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen ? "max-h-[75svh] border-b opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1560px] px-4 pb-4 sm:px-6">
          <div className="grid gap-3 rounded-[24px] border border-white/10 bg-white/4 p-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-[18px] border border-white/10 px-4 py-4 text-[0.82rem] uppercase tracking-[0.24em] text-white/84 transition hover:border-white/22 hover:bg-white/7"
              >
                <span>{link.label}</span>
                <span className="text-white/42">↗</span>
              </Link>
            ))}
            <Link
              href={brand.whatsappHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-between rounded-[18px] bg-white px-4 py-4 text-[0.82rem] uppercase tracking-[0.24em] text-black transition hover:-translate-y-0.5"
            >
              <span>WhatsApp</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
