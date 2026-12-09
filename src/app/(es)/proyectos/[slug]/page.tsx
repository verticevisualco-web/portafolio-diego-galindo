import type { Metadata } from "next";
import { projectMetadata, projectStaticParams, ProjectView } from "@/views/ProjectView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = projectStaticParams;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return projectMetadata(slug, "es");
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <ProjectView slug={slug} locale="es" />;
}
