import type { ReactNode } from "react";
import { rootMetadata, rootViewport, SiteShell } from "@/views/SiteShell";
import "../globals.css";

export const metadata = rootMetadata("es");
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
