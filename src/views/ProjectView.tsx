import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FallbackImage } from "@/components/media/FallbackImage";
import { LiteYouTubeEmbed } from "@/components/media/LiteYouTubeEmbed";
import { MetadataRow, type MetadataItem } from "@/components/ui/MetadataRow";
import { Reveal } from "@/components/ui/Reveal";
import { getCategories, getNextProject, getPortfolioProjects, getProjectBySlug, type Project } from "@/data/projects";
import { getSite } from "@/data/site";
import { alternates, href, projectHref, type Locale } from "@/i18n/config";
import { playerWidthClass } from "@/utils/aspect";
import { youtubeThumbnail, youtubeThumbnailChain } from "@/utils/youtube";

export function projectStaticParams() {
  return getPortfolioProjects().map((p) => ({ slug: p.slug }));
}

export function projectMetadata(slug: string, locale: Locale): Metadata {
  const project = getProjectBySlug(slug, locale);
  if (!project) return {};
  const image = project.poster ?? youtubeThumbnail(project.youtubeId, "hqdefault");
  return {
    title: project.title,
    description: project.summary,
    alternates: alternates(locale, { slug }),
    openGraph: { title: project.title, description: project.summary, images: [image] },
  };
}

function posterSources(p: Project) {
  return p.poster ? [p.poster, ...youtubeThumbnailChain(p.youtubeId)] : youtubeThumbnailChain(p.youtubeId);
}

export function ProjectView({ slug, locale }: { slug: string; locale: Locale }) {
  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();

  const next = getNextProject(slug, locale);
  const { labels } = getSite(locale);
  const categories = getCategories(locale);
  const vertical = project.aspectRatio === "9:16";
  const verticalStills = project.stills.length > 0 && project.stills.every((s) => s.orientation === "vertical");
  // Fotos verticales: filas completas de 5 o 4 en escritorio cuando el número lo permite; si no, tres columnas.
  const count = project.stills.length;
  const verticalGrid =
    count % 5 === 0
      ? "grid-cols-2 md:grid-cols-5"
      : count % 4 === 0
        ? "grid-cols-2 md:grid-cols-4"
        : "grid-cols-2 md:grid-cols-3";
  // En videos verticales el reproductor usa la miniatura vertical de YouTube (el póster suele ser horizontal).
  const playerPoster = vertical ? undefined : project.poster;
  const videos = [
    { youtubeId: project.youtubeId, aspectRatio: project.aspectRatio, title: project.title },
    ...(project.extraVideos ?? []),
  ];

  const metadata: MetadataItem[] = [
    { label: labels.client, value: project.client },
    { label: labels.role, value: project.role },
    { label: labels.year, value: String(project.year), numeric: true },
    { label: labels.location, value: project.location },
    { label: labels.format, value: project.format ?? "" },
    { label: labels.duration, value: project.duration ?? "", numeric: true },
  ];

  return (
    <article>
      {/* Portada del caso: fotograma a sangre, velado, título en serif itálica */}
      <header className="film-grain relative flex min-h-[85svh] items-end overflow-hidden bg-elevated">
        <FallbackImage sources={posterSources(project)} alt="" sizes="100vw" priority className="object-cover opacity-50 grayscale-[35%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/30 to-bg" />

        <div className="container-editorial reveal relative pb-12 pt-[calc(var(--nav-height)+3rem)] md:pb-16">
          <Link
            href={href(locale, "projects")}
            className="eyebrow inline-flex items-center gap-2 transition-colors duration-500 ease-cine hover:text-accent"
          >
            <span aria-hidden>←</span> {labels.backToProjects}
          </Link>
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <span className="inline-block rounded-full border border-fg/20 bg-bg/50 px-3 py-1 text-[0.6875rem] uppercase tracking-[0.18em] text-fg backdrop-blur-md">
                {categories[project.category]}
              </span>
              <h1 className="mt-6 font-serif text-6xl italic leading-[0.9] tracking-tight sm:text-7xl md:text-[8rem]">
                {project.title}
              </h1>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-muted md:col-span-4 md:justify-self-end">{project.summary}</p>
          </div>
        </div>
      </header>

      {/* Video(s): cada reproductor es un facade; ningún iframe hasta el clic */}
      <section className="container-editorial mt-12 md:mt-16">
        {videos.length === 1 ? (
          <Reveal className={playerWidthClass[project.aspectRatio]}>
            <LiteYouTubeEmbed
              id={project.youtubeId}
              title={project.title}
              aspectRatio={project.aspectRatio}
              poster={playerPoster}
              playLabel={labels.play}
              className="rounded-[1.25rem] border border-line"
            />
          </Reveal>
        ) : (
          <div
            className={`mx-auto grid gap-4 ${
              vertical ? (videos.length === 2 ? "max-w-[54rem] grid-cols-2" : "grid-cols-2 md:grid-cols-3") : "md:grid-cols-2"
            }`}
          >
            {videos.map((v, i) => (
              <Reveal key={v.youtubeId} delay={i * 100}>
                <LiteYouTubeEmbed
                  id={v.youtubeId}
                  title={v.title}
                  aspectRatio={v.aspectRatio}
                  poster={i === 0 ? playerPoster : undefined}
                  playLabel={labels.play}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="rounded-[1.25rem] border border-line"
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Ficha técnica */}
      <Reveal as="section" className="container-editorial mt-6 md:mt-8">
        <MetadataRow items={metadata} />
      </Reveal>

      {/* Narrativa */}
      <section className="container-editorial mt-28 space-y-20 md:mt-40 md:space-y-28">
        {[
          { n: "01", label: labels.challenge, body: project.narrative.challenge },
          { n: "02", label: labels.approach, body: project.narrative.approach },
        ].map((block) => (
          <Reveal key={block.label} className="grid gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
            <h2 className="flex gap-4 md:col-span-3">
              <span className="text-xs tabular-nums text-accent">{block.n}</span>
              <span className="eyebrow">{block.label}</span>
            </h2>
            <p className="font-serif text-2xl leading-snug text-fg md:col-span-9 md:text-[2.6rem] md:leading-[1.2]">
              {block.body}
            </p>
          </Reveal>
        ))}

        <Reveal className="grid gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
          <h2 className="flex gap-4 md:col-span-3">
            <span className="text-xs tabular-nums text-accent">03</span>
            <span className="eyebrow">{labels.deliverables}</span>
          </h2>
          <ul className="grid gap-3 md:col-span-9 md:grid-cols-2">
            {project.narrative.deliverables.map((d, i) => (
              <li key={d} className="flex items-baseline gap-5 rounded-[1rem] border border-line bg-elevated px-5 py-4 text-fg">
                <span className="text-xs tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Fotogramas */}
      {project.stills.length > 0 && (
        <section className="container-editorial mt-28 md:mt-40">
          <Reveal as="header" className="mb-8 flex items-end justify-between border-b border-line pb-6">
            <h2 className="font-serif text-4xl italic md:text-6xl">{labels.stills}</h2>
            <span className="text-xs tabular-nums text-muted">{String(project.stills.length).padStart(2, "0")}</span>
          </Reveal>
          <div className={`grid gap-4 ${verticalStills ? verticalGrid : "md:grid-cols-6"}`}>
            {project.stills.map((still, i) => (
              <Reveal
                key={still.src}
                delay={i * 80}
                className={`relative overflow-hidden rounded-[1.25rem] border border-line bg-elevated ${
                  verticalStills ? "aspect-[3/4]" : i === 0 ? "aspect-video md:col-span-6" : "aspect-[4/3] md:col-span-3"
                }`}
              >
                <FallbackImage
                  sources={[still.src]}
                  alt={still.alt}
                  sizes={verticalStills ? "(min-width: 768px) 33vw, 50vw" : i === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Créditos */}
      {project.credits && project.credits.length > 0 && (
        <Reveal as="section" className="container-editorial mt-28 md:mt-40">
          <div className="grid gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
            <h2 className="eyebrow md:col-span-3">{labels.credits}</h2>
            <dl className="md:col-span-9">
              {project.credits.map((c) => (
                <div key={`${c.role}-${c.name}`} className="flex justify-between gap-6 border-b border-line py-4 first:pt-0">
                  <dt className="text-sm text-muted">{c.role}</dt>
                  <dd className="text-right font-serif text-xl text-fg">{c.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      )}

      {/* Siguiente proyecto: tarjeta a sangre con su fotograma */}
      {next && (
        <nav aria-label={labels.nextProject} className="container-editorial mt-32 md:mt-44">
          <Link
            href={projectHref(locale, next.slug)}
            className="film-grain group relative flex min-h-[60svh] items-end overflow-hidden rounded-[1.5rem] border border-line bg-elevated"
          >
            <FallbackImage
              sources={posterSources(next)}
              alt=""
              sizes="100vw"
              className="object-cover opacity-40 grayscale-[35%] transition-all duration-[1400ms] ease-cine group-hover:scale-[1.03] group-hover:opacity-60"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent" />
            <div className="relative flex w-full flex-col gap-8 p-6 md:flex-row md:items-end md:justify-between md:p-12">
              <div>
                <p className="eyebrow mb-4">{labels.nextProject}</p>
                <p className="font-serif text-5xl italic leading-[0.95] text-fg md:text-8xl">{next.title}</p>
                <p className="mt-4 text-sm text-muted">
                  {categories[next.category]} · {next.client}
                </p>
              </div>
              <span
                aria-hidden
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-xl text-bg transition-transform duration-700 ease-cine group-hover:translate-x-1 md:h-20 md:w-20"
              >
                →
              </span>
            </div>
          </Link>
        </nav>
      )}
    </article>
  );
}
