import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { PillNav } from "@/components/layout/PillNav";
import { getProfile } from "@/data/profile";
import { getSite } from "@/data/site";
import { fontVariables } from "@/app/fonts";
import { href, type Locale } from "@/i18n/config";

/** Metadatos base de cada idioma (los usan los layouts raíz de /(es) y /en). */
export function rootMetadata(locale: Locale): Metadata {
  const site = getSite(locale);
  const { name } = getProfile(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s · ${name}` },
    description: site.description,
    openGraph: {
      type: "website",
      locale: site.ogLocale,
      alternateLocale: locale === "es" ? "en_US" : "es_CO",
      siteName: name,
      title: site.title,
      description: site.description,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const rootViewport: Viewport = {
  themeColor: "#0C0C0E",
  colorScheme: "dark",
};

/** Documento completo de un idioma: <html lang>, navegación, contenido y pie. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const site = getSite(locale);
  const profile = getProfile(locale);
  const { labels } = site;

  return (
    <html lang={locale} className={fontVariables}>
      <body className="bg-bg font-sans text-fg">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-elevated focus:px-4 focus:py-2"
        >
          {labels.skipToContent}
        </a>
        <PillNav
          brand={profile.nameLines}
          items={site.nav}
          socials={profile.socials}
          email={profile.contact.email}
          homeHref={href(locale, "home")}
          contactHref={href(locale, "contact")}
          labels={{
            home: labels.home,
            menu: labels.menu,
            closeMenu: labels.close,
            contact: labels.contactTitle,
            switchLanguage: labels.switchLanguage,
            switchLanguageAria: labels.switchLanguageAria,
          }}
        />
        <main id="contenido">{children}</main>
        <Footer
          name={profile.name}
          nameLines={profile.nameLines}
          email={profile.contact.email}
          socials={profile.socials}
          nav={site.nav}
          labels={{
            question: labels.footerQuestion,
            cta: labels.contactCta,
            rights: labels.rights,
            dot: labels.footerWordmarkDot,
          }}
        />
      </body>
    </html>
  );
}
