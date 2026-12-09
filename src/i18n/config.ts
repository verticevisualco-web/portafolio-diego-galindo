/**
 * Idiomas del sitio. El español vive en la raíz (/, /proyectos…) y el inglés bajo /en
 * (/en, /en/projects…). Las rutas se declaran aquí una sola vez para ambos idiomas.
 */
export type Locale = "es" | "en";

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "es";

export type RouteKey = "home" | "projects" | "color" | "about" | "contact";

const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { es: "/", en: "/en" },
  projects: { es: "/proyectos", en: "/en/projects" },
  color: { es: "/color", en: "/en/color" },
  about: { es: "/sobre-mi", en: "/en/about" },
  contact: { es: "/contacto", en: "/en/contact" },
};

/** Ruta de una página en un idioma. */
export function href(locale: Locale, key: RouteKey): string {
  return routes[key][locale];
}

/** Ruta del caso de estudio de un proyecto en un idioma. */
export function projectHref(locale: Locale, slug: string): string {
  return `${routes.projects[locale]}/${slug}`;
}

/** Idioma de una ruta a partir de su prefijo. */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/**
 * Ruta equivalente en el otro idioma (para el selector ES/EN).
 * Si no se reconoce la ruta, lleva a la portada del idioma destino.
 */
export function switchLocalePath(pathname: string, to: Locale): string {
  const from = localeFromPath(pathname);
  const clean = pathname.replace(/\/+$/, "") || "/";
  for (const key of Object.keys(routes) as RouteKey[]) {
    const base = routes[key][from];
    if (clean === base) return routes[key][to];
    if (key === "projects" && clean.startsWith(`${base}/`)) {
      return `${routes.projects[to]}${clean.slice(base.length)}`;
    }
  }
  return routes.home[to];
}

/** Metadatos de idioma alternativo (hreflang) para una página. */
export function alternates(locale: Locale, path: { key: RouteKey } | { slug: string }) {
  const build = (l: Locale) => ("key" in path ? href(l, path.key) : projectHref(l, path.slug));
  return {
    canonical: build(locale),
    languages: { es: build("es"), en: build("en"), "x-default": build(defaultLocale) },
  };
}
