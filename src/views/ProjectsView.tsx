import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CategoryFilter } from "@/components/ui/CategoryFilter";
import { getPortfolioProjects } from "@/data/projects";
import { getSite } from "@/data/site";
import { alternates, type Locale } from "@/i18n/config";

export function projectsMetadata(locale: Locale): Metadata {
  const { labels } = getSite(locale);
  return { title: labels.projectsTitle, description: labels.projectsIntro, alternates: alternates(locale, { key: "projects" }) };
}

export function ProjectsView({ locale }: { locale: Locale }) {
  const { labels } = getSite(locale);

  return (
    <>
      <PageHero eyebrow={labels.projectsEyebrow} title={labels.projectsTitle} intro={labels.projectsIntro} />
      <section className="container-editorial mt-12 md:mt-16">
        <CategoryFilter
          projects={getPortfolioProjects(locale)}
          locale={locale}
          labels={{ all: labels.filterAll, filter: labels.filterLabel, empty: labels.emptyCategory, view: labels.viewProject }}
        />
      </section>
    </>
  );
}
