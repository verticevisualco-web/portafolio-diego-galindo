"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SocialLink } from "@/data/profile";
import type { NavItem } from "@/data/site";
import { localeFromPath, switchLocalePath } from "@/i18n/config";

interface PillNavProps {
  brand: [string, string];
  items: readonly NavItem[];
  socials: SocialLink[];
  email: string;
  labels: { home: string; menu: string; closeMenu: string; contact: string; switchLanguage: string; switchLanguageAria: string };
  homeHref: string;
  contactHref: string;
}

/**
 * Navegación flotante en dos píldoras: "Menú" (abre una capa a pantalla completa)
 * y "Contacto" con un círculo de acento. La marca queda discreta a la izquierda.
 */
export function PillNav({ brand, items, socials, email, labels, homeHref, contactHref }: PillNavProps) {
  const pathname = usePathname();
  const otherLocale = localeFromPath(pathname) === "es" ? "en" : "es";
  const switchHref = switchLocalePath(pathname, otherLocale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  // Fondo sutil en cuanto la página se desplaza; arriba del todo la barra queda transparente.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pill =
    "flex h-10 items-center gap-2.5 rounded-full border border-line px-3.5 sm:gap-3 sm:px-4 text-[0.8125rem] tracking-wide backdrop-blur-md transition-colors duration-500 ease-cine";

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-cine ${
          scrolled && !open ? "border-line bg-bg/75 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-editorial flex h-[var(--nav-height)] items-center justify-between">
          <Link
            href={homeHref}
            aria-label={labels.home}
            className={`pointer-events-auto font-serif text-[0.9375rem] italic leading-[1.05] tracking-tight sm:text-lg transition-colors duration-500 ease-cine hover:text-accent`}
          >
            <span className="block sm:inline">{brand[0]}</span> <span className="block sm:inline">{brand[1]}</span>
          </Link>

          <div className="pointer-events-auto flex items-center gap-2 md:absolute md:left-1/2 md:-translate-x-1/2">
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="menu-principal"
              onClick={() => setOpen((v) => !v)}
              className={`${pill} cursor-pointer bg-bg/70 text-fg hover:border-fg/30`}
            >
              {open ? labels.closeMenu : labels.menu}
              <span
                aria-hidden
                className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ease-cine ${open ? "scale-150 bg-accent" : "bg-fg"}`}
              />
            </button>
            <Link href={contactHref} className={`${pill} group bg-elevated/80 pr-1.5 text-fg hover:border-accent/50`}>
              {labels.contact}
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-500 ease-cine group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>

          {/* Selector de idioma: a la derecha en escritorio; en móvil vive dentro del menú */}
          <Link
            href={switchHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={labels.switchLanguageAria}
            className={`${pill} pointer-events-auto hidden bg-bg/70 text-xs uppercase tracking-[0.16em] text-muted hover:border-accent/50 hover:text-fg md:flex`}
          >
            {labels.switchLanguage}
          </Link>
        </div>
      </header>

      {/* Capa de menú */}
      <div
        id="menu-principal"
        role="dialog"
        aria-modal="true"
        aria-label={labels.menu}
        inert={!open}
        className={`fixed inset-0 z-40 bg-bg transition-[opacity,visibility] duration-700 ease-cine ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container-editorial flex h-full flex-col justify-between pb-10 pt-[calc(var(--nav-height)+3rem)]">
          <nav>
            <ul className="border-t border-line">
              {items.map((item, i) => {
                const current = item.href === homeHref ? pathname === homeHref : pathname.startsWith(item.href);
                return (
                  <li
                    key={item.href}
                    className={`border-b border-line transition-all duration-700 ease-cine ${
                      open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                    style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                  >
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className="group flex items-baseline gap-6 py-5 md:py-6"
                    >
                      <span className="w-8 text-xs tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`font-serif text-5xl leading-none transition-all duration-500 ease-cine group-hover:translate-x-2 group-hover:italic md:text-7xl ${
                          current ? "text-accent" : "text-fg"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <a href={`mailto:${email}`} className="transition-colors duration-500 hover:text-accent">
              {email}
            </a>
            <ul className="flex items-center gap-6">
              <li>
                <Link
                  href={switchHref}
                  hrefLang={otherLocale}
                  lang={otherLocale}
                  aria-label={labels.switchLanguageAria}
                  className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-[0.16em] text-fg transition-colors duration-500 hover:border-accent/50"
                >
                  {labels.switchLanguage}
                </Link>
              </li>
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.14em] transition-colors duration-500 hover:text-fg"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
