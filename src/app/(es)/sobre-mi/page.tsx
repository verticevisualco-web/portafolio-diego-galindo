import { aboutMetadata, AboutView } from "@/views/AboutView";

export const metadata = aboutMetadata("es");

export default function Page() {
  return <AboutView locale="es" />;
}
