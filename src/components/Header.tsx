"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import { href, langInfo, navKeys, switcherLangs, translatePath, type Lang } from "@/lib/routes";
import { ease } from "@/lib/ui";
import { Logo } from "./Logo";

// Flytende «glasspille»-meny. På mobil åpnes en meny over hele skjermen der
// lenkene glir inn etter hverandre, og hamburgeren blir til et kryss.

function isActive(pathname: string, target: string) {
  return pathname === target || pathname.startsWith(`${target}/`);
}

export function Header({ lang, nav, ui }: { lang: Lang; nav: Content["nav"]; ui: Content["ui"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const [langOpen, setLangOpen] = useState(false);
  const langBox = useRef<HTMLDivElement>(null);
  const items = navKeys.map((key) => ({ key, href: href(lang, key), label: nav[key] }));
  const mobileItems = [...items, { key: "contact", href: href(lang, "contact"), label: nav.contact }];

  // Lås scrollingen bak menyen, og lukk den med Esc.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Språkvelgeren lukkes med Esc og ved klikk utenfor.
  useEffect(() => {
    if (!langOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLangOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!langBox.current?.contains(event.target as Node)) setLangOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [langOpen]);

  return (
    <header className={`sticky top-0 px-3 pt-3 sm:px-5 sm:pt-4 ${open ? "z-[60]" : "z-40"}`}>
      <div className="relative z-10 mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border border-line bg-white/80 pl-5 pr-2 sm:gap-6 shadow-[0_12px_40px_-20px_rgba(7,24,49,0.35)] backdrop-blur-xl sm:h-16 sm:pl-7">
        <Link href={href(lang, "home")} aria-label={ui.homeLabel} onClick={close} className="inline-flex min-h-11 shrink-0 items-center">
          <Logo variant="compact" alt="" preload className="h-8 w-auto shrink-0 sm:h-10" />
        </Link>

        <nav aria-label={ui.mainMenu} className="hidden xl:block">
          <ul className="flex items-center gap-1 text-[0.95rem]">
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-3.5 py-2 transition-colors duration-300 ${
                      active ? "bg-navy/[0.06] text-navy" : "text-ink-muted hover:bg-navy/[0.04] hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Språkvelgeren: samme side på et annet språk. På mobil ligger språkene i menyen i stedet,
              så knappen og menyknappen får plass. Uten JavaScript finnes de samme lenkene nederst på siden. */}
          <div ref={langBox} className="relative hidden sm:block">
            <button
              type="button"
              aria-expanded={langOpen}
              aria-controls="sprakvalg"
              onClick={() => setLangOpen((v) => !v)}
              className="relative inline-flex h-9 items-center gap-1 rounded-full border border-line pl-3 pr-2 text-xs font-medium uppercase tracking-wider text-ink-muted transition-colors duration-200 ease-calm after:absolute after:-inset-1 after:content-[''] hover:border-navy/30 hover:text-navy"
            >
              {langInfo[lang].short}
              <span className="sr-only"> – {ui.chooseLanguage}</span>
              <svg viewBox="0 0 12 12" aria-hidden="true" className={`h-3 w-3 transition-transform duration-200 ease-calm motion-reduce:transition-none ${langOpen ? "rotate-180" : ""}`}>
                <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <ul
              id="sprakvalg"
              aria-label={ui.chooseLanguage}
              inert={!langOpen}
              className={`absolute right-0 top-full mt-2 min-w-40 overflow-hidden rounded-2xl border border-line bg-white py-1.5 shadow-[0_18px_50px_-20px_rgba(7,24,49,0.35)] transition-opacity duration-200 ease-calm motion-reduce:transition-none ${
                langOpen ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {switcherLangs(lang).map((l) => (
                <li key={l}>
                  <Link
                    href={translatePath(pathname, l)}
                    hrefLang={langInfo[l].hreflang}
                    lang={langInfo[l].html}
                    aria-current={l === lang ? "true" : undefined}
                    onClick={() => setLangOpen(false)}
                    className={`flex min-h-11 items-center justify-between gap-4 px-4 text-sm transition-colors duration-200 ease-calm hover:bg-navy/[0.04] ${
                      l === lang ? "font-medium text-navy" : "text-ink-muted hover:text-navy"
                    }`}
                  >
                    {langInfo[l].label}
                    <span aria-hidden="true" className="text-xs uppercase tracking-wider text-ink-muted">
                      {langInfo[l].short}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={href(lang, "contact")}
            className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-navy px-4 text-sm font-medium text-cream transition-[background-color,scale] duration-200 ${ease} hover:bg-navy-soft active:scale-[0.97] max-[389px]:hidden sm:px-5`}
          >
            <span className="sm:hidden">{ui.requestQuoteShort}</span>
            <span className="hidden sm:inline">{ui.requestQuote}</span>
          </Link>
          <button
            type="button"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden"
            aria-expanded={open}
            aria-controls="mobilmeny"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? ui.closeMenu : ui.openMenu}</span>
            <span
              aria-hidden="true"
              className={`absolute h-px w-5 bg-current transition-transform duration-500 ${ease} ${open ? "rotate-45" : "-translate-y-1"}`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-px w-5 bg-current transition-transform duration-500 ${ease} ${open ? "-rotate-45" : "translate-y-1"}`}
            />
          </button>
        </div>
      </div>

      {/* Mobilmeny over hele skjermen */}
      <nav
        id="mobilmeny"
        aria-label={ui.mobileMenu}
        inert={!open}
        className={`fixed inset-0 bg-white/95 px-6 pt-28 backdrop-blur-2xl transition-opacity duration-500 xl:hidden ${ease} ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="mx-auto flex max-w-xl flex-col">
          {mobileItems.map((item, i) => {
            const active = isActive(pathname, item.href);
            return (
              <li
                key={item.key}
                className={`border-b border-line transition-[opacity,translate] duration-700 ${ease} ${
                  open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-display text-3xl ${active ? "text-navy" : "text-ink-muted"}`}
                  onClick={close}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-base">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <ul
          aria-label={ui.chooseLanguage}
          className={`mx-auto mt-8 flex max-w-xl flex-wrap gap-2 transition-opacity duration-700 motion-reduce:transition-none ${ease} ${open ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: open ? `${80 + mobileItems.length * 45}ms` : "0ms" }}
        >
          {switcherLangs(lang).map((l) => (
            <li key={l}>
              <Link
                href={translatePath(pathname, l)}
                hrefLang={langInfo[l].hreflang}
                lang={langInfo[l].html}
                aria-current={l === lang ? "true" : undefined}
                onClick={close}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${
                  l === lang ? "border-navy bg-navy text-cream" : "border-line text-ink-muted"
                }`}
              >
                {langInfo[l].label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
