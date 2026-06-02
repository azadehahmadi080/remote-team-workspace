import Link from "next/link";
import StatCard from "@/components/StatCard";
import SectionHeader from "@/components/SectionHeader";
import { meetings, projects, stats } from "@/data/workspaceData";

export default function DashboardPage() {
  const recentProjects = projects.slice(0, 3);
  const upcomingMeetings = meetings.slice(0, 3);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Remote Team Workspace</p>
          <h1>Manage teamwork from one clean workspace.</h1>
          <p>
            Track projects, assign tasks, plan meetings, and keep everyone aligned while your
            team works from different places.
          </p>
          <div className="hero-actions">
            <Link href="/projects" className="button primary">View Projects</Link>
            <Link href="/tasks" className="button secondary">Check Tasks</Link>
          </div>
        </div>
        <div className="hero-panel">
          <p className="panel-label">Today&apos;s Focus</p>
          <h2>Website Redesign</h2>
          <div className="progress">
            <span style={{ width: "72%" }} />
          </div>
          <p>72% completed</p>
          <ul>
            <li>Design review at 10:00 AM</li>
            <li>3 tasks waiting for approval</li>
            <li>Client feedback due Friday</li>
          </ul>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="dashboard-grid">
        <div>
          <SectionHeader title="Project Overview" subtitle="Current work across active teams" />
          <div className="list-panel">
            {recentProjects.map((project) => (
              <Link href={`/projects/${project.id}`} className="project-row" key={project.id}>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.shortDescription}</p>
                </div>
                <span className={`status ${project.statusClass}`}>{project.status}</span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader title="Upcoming Meetings" subtitle="Team conversations this week" />
          <div className="list-panel">
            {upcomingMeetings.map((meeting) => (
              <div className="meeting-row" key={meeting.title}>
                <div>
                  <h3>{meeting.title}</h3>
                  <p>{meeting.date} • {meeting.type}</p>
                </div>
                <span>{meeting.participants.length} people</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionHeader title="Recent Activity" subtitle="Latest updates from your workspace" />
        <div className="activity-grid">
          <div className="activity-card">Aisha completed the wireframe review for the mobile app.</div>
          <div className="activity-card">Daniel added new API tasks to the product launch board.</div>
          <div className="activity-card">Marketing team scheduled a weekly planning meeting.</div>
        </div>
      </section>
    </div>
  );
}
