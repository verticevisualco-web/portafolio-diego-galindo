import { contactMetadata, ContactView } from "@/views/ContactView";

export const metadata = contactMetadata("en");

export default function Page() {
  return <ContactView locale="en" />;
}
