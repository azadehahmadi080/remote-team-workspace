export const stats = [
  { label: "Active Projects", value: "8", helper: "3 close to deadline" },
  { label: "Pending Tasks", value: "24", helper: "12 due this week" },
  { label: "Team Members", value: "16", helper: "Across 5 roles" },
  { label: "Upcoming Meetings", value: "6", helper: "Next one at 10:00" }
];

export const projects = [
  {
    id: "website-redesign",
    title: "Website Redesign",
    shortDescription: "Refreshing the company website with a modern responsive layout.",
    fullDescription: "This project focuses on redesigning the public company website, improving navigation, updating visual style, and making every page responsive for mobile and desktop users.",
    status: "In Progress",
    statusClass: "blue",
    assignedTeam: ["Aisha Khan", "Daniel Reed", "Maya Lopez"],
    deadline: "June 25, 2026",
    technologies: ["Next.js", "CSS", "Figma"]
  },
  {
    id: "mobile-app",
    title: "Mobile App Prototype",
    shortDescription: "Creating screens and flows for the first mobile product prototype.",
    fullDescription: "The team is preparing a clickable prototype for a mobile app that helps customers manage their account, receive updates, and contact support quickly.",
    status: "Planning",
    statusClass: "purple",
    assignedTeam: ["Noah Brown", "Maya Lopez"],
    deadline: "July 8, 2026",
    technologies: ["React Native", "Figma", "Notion"]
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    shortDescription: "Building charts and reports for product performance tracking.",
    fullDescription: "This dashboard gives managers a quick view of important product metrics, including user growth, task completion, and team productivity across departments.",
    status: "Review",
    statusClass: "green",
    assignedTeam: ["Sara Chen", "Omar Ali", "Daniel Reed"],
    deadline: "June 18, 2026",
    technologies: ["Next.js", "Charts", "API"]
  },
  {
    id: "support-portal",
    title: "Support Portal",
    shortDescription: "Improving the support experience with better forms and FAQs.",
    fullDescription: "The support portal will collect customer requests, organize help articles, and give the support team a clear way to manage incoming messages.",
    status: "In Progress",
    statusClass: "blue",
    assignedTeam: ["Elena Petrova", "Aisha Khan"],
    deadline: "July 1, 2026",
    technologies: ["Next.js", "Forms", "CSS"]
  }
];

export const teamMembers = [
  {
    name: "Aisha Khan",
    role: "Frontend Developer",
    bio: "Builds clean user interfaces and responsive layouts for product pages.",
    skills: ["React", "Next.js", "CSS"]
  },
  {
    name: "Daniel Reed",
    role: "Project Manager",
    bio: "Keeps projects organized, tracks deadlines, and helps the team communicate clearly.",
    skills: ["Planning", "Agile", "Reporting"]
  },
  {
    name: "Maya Lopez",
    role: "UI/UX Designer",
    bio: "Designs user flows, wireframes, and visual systems for remote collaboration tools.",
    skills: ["Figma", "Research", "Prototyping"]
  },
  {
    name: "Omar Ali",
    role: "Backend Developer",
    bio: "Works on APIs, databases, and secure data connections for the platform.",
    skills: ["Node.js", "API", "Databases"]
  }
];

export const tasks = [
  { title: "Finish dashboard statistics section", owner: "Aisha Khan", priority: "High", due: "June 5, 2026" },
  { title: "Prepare meeting notes template", owner: "Daniel Reed", priority: "Medium", due: "June 7, 2026" },
  { title: "Review project detail layout", owner: "Maya Lopez", priority: "High", due: "June 9, 2026" },
  { title: "Connect support form validation", owner: "Omar Ali", priority: "Low", due: "June 14, 2026" }
];

export const meetings = [
  {
    title: "Weekly Team Sync",
    date: "June 4, 2026",
    type: "Video Call",
    participants: ["Aisha", "Daniel", "Maya", "Omar"]
  },
  {
    title: "Website Design Review",
    date: "June 6, 2026",
    type: "Design Meeting",
    participants: ["Aisha", "Maya", "Sara"]
  },
  {
    title: "Product Roadmap Planning",
    date: "June 10, 2026",
    type: "Strategy",
    participants: ["Daniel", "Omar", "Elena"]
  },
  {
    title: "Client Feedback Session",
    date: "June 12, 2026",
    type: "Client Call",
    participants: ["Daniel", "Aisha", "Maya"]
  }
];
