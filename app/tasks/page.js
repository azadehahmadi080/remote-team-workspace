import SectionHeader from "@/components/SectionHeader";
import { tasks } from "@/data/workspaceData";

export default function TasksPage() {
  return (
    <div className="page">
      <SectionHeader
        title="Tasks"
        subtitle="A simple task list for work that needs attention this week."
      />
      <div className="task-list">
        {tasks.map((task) => (
          <article className="task-item" key={task.title}>
            <div>
              <h2>{task.title}</h2>
              <p>Owner: {task.owner}</p>
            </div>
            <div>
              <span className="priority">{task.priority}</span>
              <p>Due {task.due}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
