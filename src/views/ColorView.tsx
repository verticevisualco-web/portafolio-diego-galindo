import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AutoHeightFrame } from "@/components/media/AutoHeightFrame";
import { Button } from "@/components/ui/Button";
import { getSite } from "@/data/site";
import { alternates, type Locale } from "@/i18n/config";

export function colorMetadata(locale: Locale): Metadata {
  const { labels } = getSite(locale);
  return { title: labels.colorTitle, description: labels.colorIntro, alternates: alternates(locale, { key: "color" }) };
}

export function ColorView({ locale }: { locale: Locale }) {
  const { labels } = getSite(locale);

  return (
    <>
      <PageHero eyebrow={labels.colorEyebrow} title={labels.colorTitle} intro={labels.colorIntro}>
        <Button href={labels.colorPage} external variant="line">
          {labels.colorOpenFull}
        </Button>
      </PageHero>

      {/* Página interactiva autocontenida (public/color-grading/index.html), generada desde color-grading/ */}
      <section className="mt-12 md:mt-16">
        <AutoHeightFrame src={labels.colorPage} title={labels.colorFrameTitle} />
      </section>
    </>
  );
}
