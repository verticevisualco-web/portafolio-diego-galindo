import type { Locale } from "@/i18n/config";

export interface GearGroup {
  label: string;
  items: string[];
}

/* Capacidades según la descripción de Diego. Para listar modelos concretos, añadirlos a cada grupo. */
export const gear: GearGroup[] = [
  {
    label: "Producción",
    items: ["Cobertura de eventos", "Producciones de alto nivel", "Equipo propio"],
  },
  {
    label: "Iluminación",
    items: ["Línea cine para producción", "Kits portátiles para creación de contenido"],
  },
  {
    label: "Postproducción",
    items: ["Montaje", "Edición de audio", "Motion graphics"],
  },
  {
    label: "Contenido y estrategia",
    items: [
      "Planificación de contenidos",
      "Estudio de tráfico de cuentas",
      "Análisis de métricas globales y tendencias",
      "Flujo apoyado en IA: optimización de piezas, tareas rutinarias de edición y motion graphics",
    ],
  },
];

const gearEn: GearGroup[] = [
  { label: "Production", items: ["Event coverage", "High-end productions", "Own equipment"] },
  { label: "Lighting", items: ["Cinema-grade lighting for production", "Portable kits for content creation"] },
  { label: "Post-production", items: ["Editing", "Sound editing", "Motion graphics"] },
  {
    label: "Content & strategy",
    items: [
      "Content planning",
      "Account traffic analysis",
      "Global metrics and trend analysis",
      "AI-assisted workflow: piece optimization, routine editing tasks and motion graphics",
    ],
  },
];

export function getGear(locale: Locale): GearGroup[] {
  return locale === "en" ? gearEn : gear;
}
