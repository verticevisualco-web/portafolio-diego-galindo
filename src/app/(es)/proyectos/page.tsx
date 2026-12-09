import { projectsMetadata, ProjectsView } from "@/views/ProjectsView";

export const metadata = projectsMetadata("es");

export default function Page() {
  return <ProjectsView locale="es" />;
}
