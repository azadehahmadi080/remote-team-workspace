import SectionHeader from "@/components/SectionHeader";
import { meetings } from "@/data/workspaceData";

export default function MeetingsPage() {
  return (
    <div className="page">
      <SectionHeader
        title="Meetings"
        subtitle="Upcoming team calls, planning sessions, and review meetings."
      />
      <div className="table-card">
        <div className="table-row table-head">
          <span>Meeting</span>
          <span>Date</span>
          <span>Type</span>
          <span>Participants</span>
        </div>
        {meetings.map((meeting) => (
          <div className="table-row" key={meeting.title}>
            <strong>{meeting.title}</strong>
            <span>{meeting.date}</span>
            <span>{meeting.type}</span>
            <span>{meeting.participants.join(", ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
