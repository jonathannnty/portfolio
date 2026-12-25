import type { Metadata } from "next";
import Section from "../components/section";
import ProjectsGrid from "../components/projects-grid";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of things I've designed, built, and shipped.",
  openGraph: {
    title: "Projects",
    description: "A selection of things I've designed, built, and shipped.",
    url: "/projects",
  },
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ persona?: string }>;
}) {
  const { persona } = await searchParams;

  return (
    <Section title="Projects" titleAs="h1">
      <ProjectsGrid projects={projects} initialPersona={persona ?? null} />
    </Section>
  );
}
