import { contactMetadata, ContactView } from "@/views/ContactView";

export const metadata = contactMetadata("es");

export default function Page() {
  return <ContactView locale="es" />;
}
