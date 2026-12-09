import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import { getSite, siteUrl } from "@/data/site";
import { href } from "@/i18n/config";
import "./globals.css";

/*
 * 404 para direcciones que no coinciden con ninguna ruta. El sitio tiene un layout raíz
 * por idioma (/(es) y /en), así que esta página es bilingüe y no lleva navegación.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `404 · ${getSite("es").labels.notFoundTitle}`,
};

export default function GlobalNotFound() {
  const es = getSite("es").labels;
  const en = getSite("en").labels;
  const link =
    "group inline-flex items-center gap-3 rounded-full border border-line bg-elevated/60 py-1.5 pl-5 pr-1.5 text-sm text-fg transition-colors duration-500 ease-cine hover:border-accent/50";
  const dot =
    "flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-500 ease-cine group-hover:translate-x-0.5";

  return (
    <html lang="es" className={fontVariables}>
      <body className="bg-bg font-sans text-fg">
        <main className="film-grain relative flex min-h-[100svh] items-center overflow-hidden">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[45vw] italic leading-none text-fg/[0.03] tabular-nums"
          >
            404
          </span>
          <div className="container-editorial relative">
            <p className="eyebrow mb-6 tabular-nums">404</p>
            <h1 className="max-w-3xl font-serif text-6xl italic leading-[0.95] md:text-8xl">{es.notFoundTitle}</h1>
            <p lang="en" className="mt-4 font-serif text-2xl italic text-muted md:text-3xl">
              {en.notFoundTitle}
            </p>
            <div className="mt-12 flex flex-wrap gap-3">
              <a href={href("es", "home")} className={link}>
                {es.notFoundCta}
                <span aria-hidden className={dot}>→</span>
              </a>
              <a href={href("en", "home")} lang="en" className={link}>
                {en.notFoundCta}
                <span aria-hidden className={dot}>→</span>
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
