import type { Metadata } from "next";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { clients, metrics } from "@/data/clients";
import { getGear } from "@/data/gear";
import { getProfile } from "@/data/profile";
import { getSite } from "@/data/site";
import { alternates, href, type Locale } from "@/i18n/config";

export function aboutMetadata(locale: Locale): Metadata {
  return {
    title: getSite(locale).labels.about,
    description: getProfile(locale).bio[0],
    alternates: alternates(locale, { key: "about" }),
  };
}

function SectionTitle({ n, label }: { n: string; label: string }) {
  return (
    <Reveal as="header" className="mb-10 flex items-end justify-between border-b border-line pb-6 md:mb-14">
      <h2 className="font-serif text-5xl italic leading-none md:text-7xl">{label}</h2>
      <span className="text-xs tabular-nums text-accent">{n}</span>
    </Reveal>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  const { labels } = getSite(locale);
  const profile = getProfile(locale);
  const gear = getGear(locale);
  // Numeración de secciones según las que se muestran.
  const hasPath = profile.milestones.length > 0;
  const n = (i: number) => String(i).padStart(2, "0");

  return (
    <>
      <div className="border-b border-line">
        <AboutSplit profile={profile} eyebrow={labels.about} headingLevel="h1" />
      </div>

      {/* Cómo trabajo */}
      <section className="container-editorial mt-28 md:mt-40">
        <SectionTitle n="01" label={labels.aboutApproach} />
        <ol className="grid gap-4 md:grid-cols-3">
          {profile.approach.map((a, i) => (
            <Reveal
              as="li"
              key={a}
              delay={i * 100}
              className="flex min-h-[18rem] flex-col justify-between gap-10 rounded-[1.25rem] border border-line bg-elevated p-6 md:p-8"
            >
              <span className="font-serif text-6xl italic leading-none text-accent/80 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-serif text-2xl leading-snug text-fg">{a}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Trayectoria */}
      {hasPath && (
      <section className="container-editorial mt-28 md:mt-40">
        <SectionTitle n={n(2)} label={labels.aboutPath} />
        <ul>
          {profile.milestones.map((m, i) => (
            <Reveal
              as="li"
              key={m.period}
              delay={i * 80}
              className="group grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <span className="text-sm tabular-nums text-muted md:col-span-3">{m.period}</span>
              <p className="font-serif text-3xl leading-tight text-fg transition-colors duration-500 ease-cine group-hover:text-accent md:col-span-5 md:text-4xl">
                {m.title}
              </p>
              <p className="text-sm leading-relaxed text-muted md:col-span-4">{m.detail}</p>
            </Reveal>
          ))}
        </ul>
      </section>
      )}

      {/* Equipo */}
      <section className="container-editorial mt-28 md:mt-40">
        <SectionTitle n={n(hasPath ? 3 : 2)} label={labels.aboutGear} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gear.map((g, i) => (
            <Reveal key={g.label} delay={i * 80} className="rounded-[1.25rem] border border-line bg-elevated p-6 md:p-8">
              <h3 className="eyebrow mb-5 text-accent">{g.label}</h3>
              <ul className="space-y-3">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-fg">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Marcas y cifras */}
      <section className="mt-28 md:mt-40">
        <div className="container-editorial">
          <SectionTitle n={n(hasPath ? 4 : 3)} label={labels.clientsEyebrow} />
        </div>
        <ClientsMarquee clients={clients} metrics={metrics} />
      </section>

      <Reveal className="container-editorial mt-20 flex justify-center md:mt-28">
        <Button href={href(locale, "contact")}>{labels.contactCta}</Button>
      </Reveal>
    </>
  );
}
