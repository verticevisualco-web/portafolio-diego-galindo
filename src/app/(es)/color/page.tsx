import { colorMetadata, ColorView } from "@/views/ColorView";

export const metadata = colorMetadata("es");

export default function Page() {
  return <ColorView locale="es" />;
}
