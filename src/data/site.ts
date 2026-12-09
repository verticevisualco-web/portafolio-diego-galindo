import { href, type Locale } from "@/i18n/config";
import { profile } from "./profile";

export interface NavItem {
  label: string;
  href: string;
}

const es = {
  home: "Inicio",
  skipToContent: "Saltar al contenido",
  play: "Reproducir",
  showreel: "Showreel",
  featured: "Selección",
  featuredIntro: "Una muestra de trabajos recientes.",
  allProjects: "Ver todos los proyectos",
  viewProject: "Ver caso",
  filterAll: "Todo",
  filterLabel: "Filtrar por categoría",
  projectsTitle: "Proyectos",
  projectsEyebrow: "Trabajo seleccionado",
  projectsIntro: "Deporte, hospitalidad, cine y marca. Cada caso incluye el reto, el enfoque y lo que se entregó.",
  emptyCategory: "Aún no hay proyectos en esta categoría.",
  client: "Cliente",
  role: "Rol",
  year: "Año",
  location: "Lugar",
  format: "Formato",
  duration: "Duración",
  challenge: "El reto",
  approach: "El enfoque",
  deliverables: "Entregables",
  stills: "Fotogramas",
  credits: "Créditos",
  nextProject: "Siguiente proyecto",
  backToProjects: "Todos los proyectos",
  about: "Sobre mí",
  aboutApproach: "Cómo trabajo",
  aboutPath: "Trayectoria",
  aboutGear: "Equipo y capacidades",
  contactTitle: "Contacto",
  contactHeadline: "Hablemos.",
  contactEmailCta: "Escríbeme",
  contactIntro: "Cuéntame el proyecto: qué quieres contar, para quién y cuándo.",
  contactWhatsappCta: "Escribir por WhatsApp",
  contactPhone: "Teléfono",
  contactSocials: "Redes",
  contactAvailability: "Disponibilidad",
  contactCta: "Hablemos de tu proyecto",
  notFoundTitle: "Esta página no existe",
  notFoundCta: "Volver al inicio",
  rights: "Todos los derechos reservados.",
  colorEyebrow: "Proceso",
  colorTitle: "Color",
  colorIntro:
    "Cómo revelo el color: del material LOG a la corrección técnica en REC.709 y al grade final en Lumetri Color. Cambia de etapa y arrastra el divisor para comparar.",
  colorFrameTitle: "Proceso de corrección de color interactivo",
  colorOpenFull: "Abrir a pantalla completa",
  colorPage: "/color-grading/index.html",
  menu: "Menú",
  closeMenu: "Cerrar menú",
  close: "Cerrar",
  scrollHint: "Desliza",
  watchShowreel: "Ver showreel",
  clientsEyebrow: "Clientes",
  clientsTitle: "Han confiado en mi mirada",
  footerQuestion: "¿Tienes una historia que merece ser contada?",
  footerWordmarkDot: ".",
  /** Texto del selector de idioma: muestra el idioma al que se cambia. */
  switchLanguage: "EN",
  switchLanguageAria: "View this page in English",
};

export type Labels = typeof es;

const en: Labels = {
  home: "Home",
  skipToContent: "Skip to content",
  play: "Play",
  showreel: "Showreel",
  featured: "Selected work",
  featuredIntro: "A selection of recent work.",
  allProjects: "See all projects",
  viewProject: "View case",
  filterAll: "All",
  filterLabel: "Filter by category",
  projectsTitle: "Projects",
  projectsEyebrow: "Selected work",
  projectsIntro: "Sport, hospitality, film and brand. Each case covers the brief, the approach and what was delivered.",
  emptyCategory: "No projects in this category yet.",
  client: "Client",
  role: "Role",
  year: "Year",
  location: "Location",
  format: "Format",
  duration: "Duration",
  challenge: "The brief",
  approach: "The approach",
  deliverables: "Deliverables",
  stills: "Stills",
  credits: "Credits",
  nextProject: "Next project",
  backToProjects: "All projects",
  about: "About",
  aboutApproach: "How I work",
  aboutPath: "Experience",
  aboutGear: "Gear & capabilities",
  contactTitle: "Contact",
  contactHeadline: "Let's talk.",
  contactEmailCta: "Email me",
  contactIntro: "Tell me about your project: what you want to say, who it's for and when.",
  contactWhatsappCta: "Message on WhatsApp",
  contactPhone: "Phone",
  contactSocials: "Social",
  contactAvailability: "Availability",
  contactCta: "Let's talk about your project",
  notFoundTitle: "This page doesn't exist",
  notFoundCta: "Back to home",
  rights: "All rights reserved.",
  colorEyebrow: "Process",
  colorTitle: "Color",
  colorIntro:
    "How I develop color: from LOG footage to a technical REC.709 correction and the final grade in Lumetri Color. Switch stages and drag the divider to compare.",
  colorFrameTitle: "Interactive color grading process",
  colorOpenFull: "Open full screen",
  colorPage: "/color-grading/en/index.html",
  menu: "Menu",
  closeMenu: "Close menu",
  close: "Close",
  scrollHint: "Scroll",
  watchShowreel: "Watch showreel",
  clientsEyebrow: "Clients",
  clientsTitle: "They trusted my eye",
  footerQuestion: "Got a story worth telling?",
  footerWordmarkDot: ".",
  switchLanguage: "ES",
  switchLanguageAria: "Ver esta página en español",
};

const labels: Record<Locale, Labels> = { es, en };

const meta: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  es: {
    title: `${profile.name} · Realizador audiovisual`,
    description: `Portafolio de ${profile.name}: realización audiovisual, cobertura de eventos, montaje, edición de audio y planificación de contenidos para deporte, hospitalidad, marcas y making of.`,
    ogLocale: "es_CO",
  },
  en: {
    title: `${profile.name} · Filmmaker`,
    description: `Portfolio of ${profile.name}: filmmaking, event coverage, editing, sound editing and content planning for sport, hospitality, brands and making-of.`,
    ogLocale: "en_US",
  },
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function getSite(locale: Locale) {
  const l = labels[locale];
  const nav: NavItem[] = [
    { label: l.home, href: href(locale, "home") },
    { label: l.projectsTitle, href: href(locale, "projects") },
    { label: l.colorTitle, href: href(locale, "color") },
    { label: l.about, href: href(locale, "about") },
    { label: l.contactTitle, href: href(locale, "contact") },
  ];
  return { locale, url: siteUrl, ...meta[locale], nav, labels: l };
}
