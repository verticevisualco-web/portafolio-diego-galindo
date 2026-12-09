import { FallbackImage } from "@/components/media/FallbackImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Profile } from "@/data/profile";

interface AboutSplitProps {
  profile: Profile;
  eyebrow: string;
  /** Si se omite, no se muestra el botón (p. ej. en la propia página Sobre mí). */
  ctaLabel?: string;
  /** Destino del botón (página Sobre mí del idioma actual). */
  ctaHref?: string;
  /** h1 cuando la sección abre la página. */
  headingLevel?: "h1" | "h2";
}

/** Imagen a sangre que queda fija mientras el panel de texto se desliza por encima. */
export function AboutSplit({ profile, eyebrow, ctaLabel, ctaHref, headingLevel: Heading = "h2" }: AboutSplitProps) {
  return (
    <section className="relative md:grid md:grid-cols-2">
      <div className="film-grain relative h-[70svh] overflow-hidden bg-elevated md:sticky md:top-0 md:h-[100svh]">
        {profile.portrait && (
          <>
            <FallbackImage sources={[profile.portrait]} alt={profile.name} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_30%]" />
            {/* Velado superior para que la navegación se lea sobre una foto clara */}
            <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/70 to-transparent" />
          </>
        )}
        {!profile.portrait && (
          <span
            aria-hidden
            className="absolute inset-0 flex items-end p-8 font-serif text-[22vw] italic leading-none text-fg/[0.04] md:text-[14vw]"
          >
            {profile.name.split(" ")[0]}
          </span>
        )}
      </div>

      <div className="flex min-h-[100svh] items-center border-line bg-bg md:border-l">
        <div className="px-[var(--gutter)] py-24 md:px-16 lg:px-24">
          <Reveal>
            <p className="eyebrow mb-6">{eyebrow}</p>
            <Heading className="font-serif text-5xl leading-[1] md:text-7xl">{profile.manifesto}</Heading>
          </Reveal>
          <Reveal delay={120} className="mt-10 space-y-5 text-base leading-relaxed text-muted">
            {profile.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={200} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
            {profile.socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.16em] text-muted transition-colors duration-500 hover:text-fg"
              >
                {s.label}
              </a>
            ))}
          </Reveal>
          {ctaLabel && ctaHref && (
            <Reveal delay={260} className="mt-12">
              <Button href={ctaHref}>{ctaLabel}</Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
