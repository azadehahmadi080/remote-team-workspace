import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="card-top">
        <h2>{project.title}</h2>
        <span className={`status ${project.statusClass}`}>{project.status}</span>
      </div>
      <p>{project.shortDescription}</p>
      <div className="tag-list">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <Link href={`/projects/${project.id}`} className="text-link">
        View details
      </Link>
    </article>
  );
}
