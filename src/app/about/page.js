import { getPortfolioProjects } from "@/lib/portfolioServer";
import AboutPageClient from "@/components/pages/AboutPageClient";

export const metadata = {
  title: "About & Systems Manifesto | Akshay",
  description:
    "Biographical background, native Android engineering craft, systems manifesto toward Linux kernel open source, skills matrix, experience timeline, and live GitHub telemetry.",
};

export default async function AboutPage() {
  const { allProjects } = await getPortfolioProjects();

  return <AboutPageClient allProjects={allProjects} />;
}
