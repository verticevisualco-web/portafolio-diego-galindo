import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProfile } from "@/data/profile";
import { getSite } from "@/data/site";
import { alternates, type Locale } from "@/i18n/config";

export function contactMetadata(locale: Locale): Metadata {
  const { labels } = getSite(locale);
  return { title: labels.contactTitle, description: labels.contactIntro, alternates: alternates(locale, { key: "contact" }) };
}

export function ContactView({ locale }: { locale: Locale }) {
  const { labels } = getSite(locale);
  const profile = getProfile(locale);
  const { contact } = profile;

  return (
    <>
      <PageHero eyebrow={labels.contactTitle} title={labels.contactHeadline} intro={labels.contactIntro} />

      {/* Correo como protagonista */}
      <section className="container-editorial mt-16 md:mt-24">
        <Reveal>
          <p className="eyebrow mb-6">{labels.contactEmailCta}</p>
          <a
            href={`mailto:${contact.email}`}
            className="group inline-block max-w-full break-all font-serif text-[clamp(1.5rem,5.2vw,5rem)] leading-[1.05] text-fg transition-colors duration-500 ease-cine hover:text-accent"
          >
            {contact.email}
            <span aria-hidden className="mt-3 block h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-cine group-hover:scale-x-100" />
          </a>
        </Reveal>
        {contact.phone && (
          <Reveal delay={80} className="mt-8">
            <p className="eyebrow mb-3">{labels.contactPhone}</p>
            <a
              href={contact.phone.href}
              className="font-serif text-3xl tabular-nums text-fg transition-colors duration-500 ease-cine hover:text-accent md:text-4xl"
            >
              {contact.phone.display}
            </a>
          </Reveal>
        )}
        <Reveal delay={120} className="mt-10 flex flex-wrap gap-3">
          <Button href={`mailto:${contact.email}`} external>
            {labels.contactEmailCta}
          </Button>
          {contact.whatsapp && (
            <Button href={contact.whatsapp} external variant="line">
              {labels.contactWhatsappCta}
            </Button>
          )}
        </Reveal>
      </section>

      {/* Datos en tarjetas */}
      <section className="container-editorial mt-24 grid gap-4 md:mt-32 md:grid-cols-3">
        <Reveal className="flex min-h-[14rem] flex-col justify-between gap-8 rounded-[1.25rem] border border-line bg-elevated p-6 md:p-8">
          <h2 className="eyebrow flex items-center gap-3">
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            {labels.contactAvailability}
          </h2>
          <div>
            <p className="font-serif text-2xl leading-snug text-fg">{contact.availability}</p>
            <p className="mt-2 text-sm text-muted">{contact.responseTime}</p>
          </div>
        </Reveal>

        <Reveal delay={100} className="flex min-h-[14rem] flex-col justify-between gap-8 rounded-[1.25rem] border border-line bg-elevated p-6 md:p-8">
          <h2 className="eyebrow">{labels.location}</h2>
          <p className="font-serif text-2xl leading-snug text-fg">{profile.location}</p>
        </Reveal>

        <Reveal delay={200} className="flex min-h-[14rem] flex-col justify-between gap-8 rounded-[1.25rem] border border-line bg-elevated p-6 md:p-8">
          <h2 className="eyebrow">{labels.contactSocials}</h2>
          <ul>
            {profile.socials.map((s) => (
              <li key={s.href} className="border-b border-line last:border-b-0">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3 font-serif text-2xl text-fg transition-colors duration-500 ease-cine hover:text-accent"
                >
                  {s.label}
                  <span aria-hidden className="text-base transition-transform duration-500 ease-cine group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
