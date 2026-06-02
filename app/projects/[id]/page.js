import Link from "next/link";
import { notFound } from "next/navigation";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/workspaceData";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default function ProjectDetailsPage({ params }) {
  const project = projects.find((item) => item.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="page">
      <Link href="/projects" className="text-link">Back to projects</Link>
      <section className="details-card">
        <div className="card-top">
          <SectionHeader title={project.title} subtitle={project.fullDescription} />
          <span className={`status ${project.statusClass}`}>{project.status}</span>
        </div>

        <div className="details-grid">
          <div>
            <h3>Assigned Team</h3>
            <ul className="clean-list">
              {project.assignedTeam.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Deadline</h3>
            <p>{project.deadline}</p>
          </div>
          <div>
            <h3>Technologies Used</h3>
            <div className="tag-list">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
