import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/workspaceData";

export default function ProjectsPage() {
  return (
    <div className="page">
      <SectionHeader
        title="Projects"
        subtitle="Browse current projects and open each one to see more details."
      />
      <div className="cards-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
