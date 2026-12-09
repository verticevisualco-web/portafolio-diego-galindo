import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ShowreelHero } from "@/components/media/ShowreelHero";
import { ProjectWheel } from "@/components/media/ProjectWheel";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { clients, metrics } from "@/data/clients";
import { getFeaturedProjects, getShowreel } from "@/data/projects";
import { getProfile } from "@/data/profile";
import { getSite } from "@/data/site";
import { alternates, href, type Locale } from "@/i18n/config";
import type { Metadata } from "next";

function SectionHeader({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <Reveal
      as="header"
      className="mb-12 flex flex-col gap-6 border-b border-line pb-8 md:mb-16 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="font-serif text-5xl leading-[1] md:text-7xl">{title}</h2>
      </div>
      {action}
    </Reveal>
  );
}

export function homeMetadata(locale: Locale): Metadata {
  return { alternates: alternates(locale, { key: "home" }) };
}

export function HomeView({ locale }: { locale: Locale }) {
  const showreel = getShowreel(locale);
  if (!showreel) notFound();
  const featured = getFeaturedProjects(locale);
  const { labels } = getSite(locale);
  const profile = getProfile(locale);

  return (
    <>
      <ShowreelHero
        showreel={showreel}
        nameLines={profile.nameLines}
        title={profile.title}
        manifesto={profile.manifesto}
        location={profile.location}
        labels={{
          watch: labels.watchShowreel,
          close: labels.close,
          scrollHint: labels.scrollHint,
          showreel: labels.showreel,
        }}
      />

      <section className="container-editorial mt-28 md:mt-40">
        <SectionHeader
          eyebrow={labels.featured}
          title={labels.featuredIntro}
          action={
            <Button href={href(locale, "projects")} variant="text">
              {labels.allProjects}
            </Button>
          }
        />
      </section>
      <section aria-label={labels.featured} className="-mt-4 md:-mt-8">
        <ProjectWheel projects={featured} locale={locale} viewLabel={labels.viewProject} />
      </section>

      <div className="mt-28 border-y border-line md:mt-40">
        <AboutSplit profile={profile} eyebrow={labels.about} ctaLabel={labels.about} ctaHref={href(locale, "about")} />
      </div>


      <section className="mt-28 md:mt-40">
        <div className="container-editorial">
          <SectionHeader eyebrow={labels.clientsEyebrow} title={labels.clientsTitle} />
        </div>
        <ClientsMarquee clients={clients} metrics={metrics} />
      </section>
    </>
  );
}
