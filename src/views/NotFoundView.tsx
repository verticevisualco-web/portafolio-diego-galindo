import { Button } from "@/components/ui/Button";
import { getSite } from "@/data/site";
import { href, type Locale } from "@/i18n/config";

export function NotFoundView({ locale }: { locale: Locale }) {
  const { labels } = getSite(locale);
  return (
    <section className="film-grain relative flex min-h-[90svh] items-center overflow-hidden">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[45vw] italic leading-none text-fg/[0.03] tabular-nums"
      >
        404
      </span>
      <div className="container-editorial relative">
        <p className="eyebrow mb-6 tabular-nums">404</p>
        <h1 className="max-w-3xl font-serif text-6xl italic leading-[0.95] md:text-8xl">{labels.notFoundTitle}</h1>
        <div className="mt-12">
          <Button href={href(locale, "home")}>{labels.notFoundCta}</Button>
        </div>
      </div>
    </section>
  );
}
