import type { Locale } from "@/i18n/config";

export interface SocialLink {
  label: string;
  href: string;
}

export interface Milestone {
  period: string;
  title: string;
  detail: string;
}

export interface Profile {
  name: string;
  /** Nombre repartido en dos líneas para titulares a gran escala. */
  nameLines: [string, string];
  title: string;
  location: string;
  manifesto: string;
  /** Retrato en /public (p. ej. "/images/retrato.jpg"). Si falta, se muestra un fondo neutro. */
  portrait?: string;
  bio: string[];
  approach: string[];
  milestones: Milestone[];
  contact: {
    email: string;
    phone?: { display: string; href: string };
    whatsapp?: string;
    availability: string;
    responseTime: string;
  };
  socials: SocialLink[];
}

export const profile: Profile = {
  name: "Diego Fernando Galindo Noguera",
  nameLines: ["Diego Fernando", "Galindo Noguera"],
  title: "Realizador audiovisual · Director y editor",
  location: "Colombia · Disponible para viajar",
  manifesto: "Cubro el detalle. Del rodaje a la estrategia, cada pieza pensada para contar y para llegar.",
  portrait: "/images/retrato.jpg",
  bio: [
    "Soy realizador audiovisual. Cuento con equipo propio para cubrir eventos o levantar una producción de alto nivel, con iluminación que va de línea cine a kits portátiles para creación de contenido.",
    "Me gusta cubrir el detalle: lo que pasa entre una acción y la siguiente. Edito el audio, hago el montaje y planifico los contenidos para que cada pieza tenga un propósito claro.",
    "También estudio el tráfico de las cuentas y analizo métricas globales de contenido para descubrir tendencias antes de que aparezcan.",
    "En mi flujo de trabajo me apoyo en la inteligencia artificial para optimizar las piezas y agilizar tareas rutinarias de edición y la creación de motion graphics. Así dedico más tiempo a lo que importa: la historia y el detalle.",
  ],
  approach: [
    "Cubro el detalle. Lo que pasa entre una acción y la siguiente suele ser donde está la historia.",
    "Escalo el equipo al proyecto: de iluminación de línea cine a un kit portátil para creación de contenido, sin perder calidad de imagen.",
    "Pienso más allá del rodaje: edito el audio, monto, planifico los contenidos y leo las métricas para que cada pieza llegue a quien debe.",
  ],
  milestones: [
    {
      period: "2025 — hoy",
      title: "Realizador audiovisual independiente · Vértice Visual",
      detail: "Cobertura de eventos, hospitalidad, piezas de marca y making of.",
    },
    {
      period: "2024",
      title: "Prácticas profesionales · Sancho BBDO",
      detail: "Área de research, como editor de video e investigador.",
    },
  ],
  contact: {
    email: "diego.galindo.filmmaking@gmail.com",
    phone: { display: "+57 314 330 6173", href: "tel:+573143306173" },
    whatsapp: "https://wa.me/573143306173",
    availability: "Agenda abierta para proyectos a partir de enero de 2027.",
    responseTime: "Respondo en menos de 48 horas.",
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/diego.vertice/" },
  ],
};

/** Textos del perfil que cambian con el idioma. */
type ProfileText = Pick<Profile, "title" | "location" | "manifesto" | "bio" | "approach" | "milestones"> & {
  availability: string;
  responseTime: string;
};

const en: ProfileText = {
  title: "Filmmaker · Director & editor",
  location: "Colombia · Available to travel",
  manifesto: "I cover the detail. From the shoot to the strategy, every piece built to tell a story and to reach people.",
  bio: [
    "I'm a filmmaker. I own my gear, so I can cover events or mount a high-end production, with lighting that ranges from cinema-grade fixtures to portable kits for content creation.",
    "I like to cover the detail: what happens between one action and the next. I edit the sound, cut the footage and plan the content so every piece has a clear purpose.",
    "I also study account traffic and analyze global content metrics to spot trends before they surface.",
    "In my workflow I rely on artificial intelligence to optimize pieces and speed up routine editing tasks and motion graphics work. That leaves more time for what matters: the story and the detail.",
  ],
  approach: [
    "I cover the detail. What happens between one action and the next is usually where the story is.",
    "I scale the gear to the project: from cinema-grade lighting to a portable content kit, without losing image quality.",
    "I think beyond the shoot: I edit the sound, cut, plan the content and read the metrics so each piece reaches the right audience.",
  ],
  milestones: [
    {
      period: "2025 — present",
      title: "Independent filmmaker · Vértice Visual",
      detail: "Event coverage, hospitality, brand pieces and making-of.",
    },
    {
      period: "2024",
      title: "Professional internship · Sancho BBDO",
      detail: "Research department, as video editor and researcher.",
    },
  ],
  availability: "Booking projects from January 2027.",
  responseTime: "I reply within 48 hours.",
};

/** Perfil en el idioma pedido (el español es la base). */
export function getProfile(locale: Locale): Profile {
  if (locale === "es") return profile;
  const { availability, responseTime, ...text } = en;
  return { ...profile, ...text, contact: { ...profile.contact, availability, responseTime } };
}
