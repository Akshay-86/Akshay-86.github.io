import PortfolioRenderer from "@/components/PortfolioRenderer";
import { getPortfolioProjects } from "@/lib/portfolioServer";

export default async function Home() {
  const { publicProjects, privateProjects } = await getPortfolioProjects();

  return (
    <PortfolioRenderer
      publicProjects={publicProjects}
      privateProjects={privateProjects}
    />
  );
}
