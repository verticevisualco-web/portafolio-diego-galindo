import { colorMetadata, ColorView } from "@/views/ColorView";

export const metadata = colorMetadata("en");

export default function Page() {
  return <ColorView locale="en" />;
}
