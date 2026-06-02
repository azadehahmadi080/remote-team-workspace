import SectionHeader from "@/components/SectionHeader";
import { teamMembers } from "@/data/workspaceData";

export default function TeamPage() {
  return (
    <div className="page">
      <SectionHeader
        title="Team Members"
        subtitle="People working together across design, development, and planning."
      />
      <div className="cards-grid">
        {teamMembers.map((member) => (
          <article className="member-card" key={member.name}>
            <div className="avatar">{member.name.split(" ").map((word) => word[0]).join("")}</div>
            <h2>{member.name}</h2>
            <p className="role">{member.role}</p>
            <p>{member.bio}</p>
            <div className="tag-list">
              {member.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
