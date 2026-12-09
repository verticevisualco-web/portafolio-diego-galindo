import Link from "next/link";
import { getCategories, type Project } from "@/data/projects";
import { projectHref, type Locale } from "@/i18n/config";
import { youtubeThumbnailChain } from "@/utils/youtube";
import { FallbackImage } from "./FallbackImage";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  index?: number;
  viewLabel: string;
  sizes?: string;
}

export function ProjectCard({ project, locale, index, viewLabel, sizes = "(min-width: 768px) 50vw, 100vw" }: ProjectCardProps) {
  const sources = project.poster
    ? [project.poster, ...youtubeThumbnailChain(project.youtubeId)]
    : youtubeThumbnailChain(project.youtubeId);

  return (
    <Link href={projectHref(locale, project.slug)} className="group block">
      <div className="film-grain relative aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-line bg-elevated">
        <FallbackImage
          sources={sources}
          alt={project.title}
          sizes={sizes}
          className="object-cover opacity-90 transition-all duration-[1400ms] ease-cine group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-fg/20 bg-bg/60 px-3 py-1 text-[0.6875rem] uppercase tracking-[0.18em] text-fg backdrop-blur-md">
          {getCategories(locale)[project.category]}
        </span>
        <span className="absolute bottom-4 right-4 flex items-center gap-2.5 rounded-full border border-fg/20 bg-bg/60 py-1 pl-3.5 pr-1 text-xs text-fg opacity-0 backdrop-blur-md transition-all duration-700 ease-cine group-hover:opacity-100 group-focus-visible:opacity-100">
          {viewLabel}
          <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-bg">
            →
          </span>
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          {index !== undefined && (
            <p className="mb-2 text-xs tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</p>
          )}
          <h3 className="font-serif text-3xl leading-tight text-fg transition-colors duration-500 ease-cine group-hover:text-accent md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-muted">
            {project.client} · {project.role.join(" · ")}
          </p>
        </div>
        <span className="shrink-0 pt-1 text-sm tabular-nums text-muted">{project.year}</span>
      </div>
    </Link>
  );
}
