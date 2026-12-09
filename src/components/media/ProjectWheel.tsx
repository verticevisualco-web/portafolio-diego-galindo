import Link from "next/link";
import type { CSSProperties } from "react";
import { getCategories, type Project } from "@/data/projects";
import { projectHref, type Locale } from "@/i18n/config";
import { youtubeThumbnailChain } from "@/utils/youtube";
import { FallbackImage } from "./FallbackImage";

interface ProjectWheelProps {
  projects: Project[];
  locale: Locale;
  viewLabel: string;
}

/** Mínimo de tarjetas en la rueda para que se vea llena; si hay menos proyectos, se repiten. */
const MIN_CARDS = 8;

/**
 * Rueda 3D de proyectos que gira de forma continua (solo CSS).
 * Al pasar el cursor (o enfocar con teclado) la tarjeta se adelanta y la rueda se detiene.
 * Las tarjetas repetidas se ocultan a lectores de pantalla y al tabulador.
 */
export function ProjectWheel({ projects, locale, viewLabel }: ProjectWheelProps) {
  if (projects.length === 0) return null;
  const categories = getCategories(locale);

  const repeats = Math.max(1, Math.ceil(MIN_CARDS / projects.length));
  const cards = Array.from({ length: repeats }, (_, r) => projects.map((p) => ({ p, copy: r > 0 }))).flat();

  return (
    <div className="wheel-stage" style={{ "--n": cards.length } as CSSProperties}>
      <div className="wheel-tilt">
        <ul className="wheel-ring">
          {cards.map(({ p, copy }, i) => {
            const sources = p.poster ? [p.poster, ...youtubeThumbnailChain(p.youtubeId)] : youtubeThumbnailChain(p.youtubeId);
            return (
              <li key={`${p.slug}-${i}`} className="wheel-card" style={{ "--i": i } as CSSProperties} aria-hidden={copy || undefined}>
                <Link
                  href={projectHref(locale, p.slug)}
                  tabIndex={copy ? -1 : undefined}
                  className="group relative block h-full overflow-hidden rounded-[1.25rem] border border-line bg-elevated"
                >
                  <FallbackImage
                    sources={sources}
                    alt=""
                    sizes="(min-width: 768px) 28rem, 20rem"
                    className="object-cover opacity-85 transition-opacity duration-700 ease-cine group-hover:opacity-100"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-fg/20 bg-bg/60 px-2.5 py-0.5 text-[0.625rem] uppercase tracking-[0.18em] text-fg backdrop-blur-md">
                    {categories[p.category]}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3 md:p-5">
                    <h3 className="font-serif text-xl italic leading-[1.05] text-fg md:text-3xl">{p.title}</h3>
                    <p className="mt-1.5 text-xs text-muted">
                      {p.client} · <span className="tabular-nums">{p.year}</span>
                    </p>
                    <span className="mt-3 flex items-center gap-2 text-xs text-fg opacity-0 transition-opacity duration-500 ease-cine group-hover:opacity-100 group-focus-visible:opacity-100">
                      {viewLabel}
                      <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[0.625rem] text-bg">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
