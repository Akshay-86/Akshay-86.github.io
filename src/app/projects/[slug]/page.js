import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/portfolioServer";
import ProjectCaseStudyClient from "@/components/pages/ProjectCaseStudyClient";

export async function generateStaticParams() {
  return await getAllProjectSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { project } = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Akshay",
      description: "The requested project case study could not be found.",
    };
  }

  const title = project.customTitle || project.name;
  const description =
    project.summary ||
    project.description ||
    `Engineering case study, architecture details, and release artifacts for ${title}.`;

  return {
    title: `${title} | Akshay`,
    description,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const { project, prevProject, nextProject, allProjects } =
    await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <ProjectCaseStudyClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      allProjects={allProjects}
    />
  );
}
