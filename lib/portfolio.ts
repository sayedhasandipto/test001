// All editable portfolio content for Sayed Hasan Dipto lives here. Replace placeholders with your real details.

export type Tone = "cyan" | "violet" | "lime" | "coral" | "silver";

export const profile = {
  name: "Sayed Hasan Dipto",
  initials: "SD",
  brand: "SAYED DIPTO",
  brandLine: "Where Human Creativity Meets Digital Engineering.",
  role: "Full-Stack Developer | Frontend Engineer | AI Engineering Enthusiast",
  heroRole: "Full-Stack Developer / Creative Engineer",
  heroSupport:
    "I build digital experiences at the intersection of code & creativity.",
  email: "sayedhasandipto@gmail.com",
  availability: "Available for select projects and full-time roles",
} as const;

export const heroTitle: string[] = ["THINK", "BEYOND", "THE", "INTERFACE."];

// Set `src` to a file in /public (for example '/images/portrait.jpg') to replace the placeholder.
export const portrait: { src: string | null; alt: string } = {
  src: "/hero.jpeg",
  alt: "Portrait of Sayed Hasan Dipto",
};

export const about = {
  title: ["BEYOND THE", "LINES OF CODE."],
  paragraphs: [
    "My path into software started outside computer science. I came from the Humanities, where the habits that matter most are close reading, clear argument, and asking who a piece of work is really for.",
    "I learned to build through self-study and practical development, one small project at a time. That is where I found frontend engineering: the moment an idea becomes something a person can touch.",
    "Today I work across the stack, from interface and API to data and AI-powered features, always asking whether the result is useful, precise, and worth the attention it asks for.",
  ],
  interests: [
    "Useful digital products",
    "Frontend engineering",
    "Full-stack development",
    "Creative interfaces",
    "AI-powered applications",
  ],
  philosophy: {
    opening: "Curiosity starts the process.",
    closing: "Engineering makes it real.",
  },
};

export type SocialId = "email" | "github" | "linkedin" | "facebook";

export type SocialLink = {
  id: SocialId;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { id: "email", label: "Email", href: `mailto:${profile.email}` },
  { id: "github", label: "GitHub", href: "https://github.com/sayedhasandipto" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sayedhasandipto",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/SayedHasanDipto25",
  },
];

export const navigationItems = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
] as const;

export type ProjectSize = "feature" | "standard" | "archive";

export type Project = {
  title: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  size: ProjectSize;
  kicker: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Project Title One",
    description:
      "Replace with a short description of the problem this project solves, the part you built, and the result you can honestly claim.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/sayedhasandipto/project-one",
    size: "feature",
    kicker: "Featured case study",
  },
  {
    title: "Project Title Two",
    description:
      "A one or two sentence summary of this project and its main technical decision.",
    stack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/project-two",
    size: "standard",
    kicker: "Full-stack app",
  },
  {
    title: "Project Title Three",
    description:
      "Describe an AI-powered feature here: what the model does and how users interact with it.",
    stack: ["AI APIs", "Next.js", "Streaming UI"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/project-three",
    size: "standard",
    kicker: "AI engineering",
  },
  {
    title: "Project Title Four",
    description:
      "A frontend-focused archive entry. Mention the interaction, design, or performance challenge you solved.",
    stack: ["Firebase", "React", "Motion"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/project-four",
    size: "archive",
    kicker: "Frontend experiment",
  },
  {
    title: "Project Title Five",
    description:
      "A creative-coding or visual study. Explain what it explores and how it was built.",
    stack: ["SVG", "Canvas", "TypeScript"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/project-five",
    size: "archive",
    kicker: "Creative coding",
  },
];

export type TechCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "ai";

export type TechCategory = {
  id: TechCategoryId;
  label: string;
  summary: string;
  items: string[];
  tone: Tone;
  position: { x: number; y: number };
};

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    summary:
      "Interfaces that are fast, accessible, and considered down to the spacing.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    tone: "cyan",
    position: { x: 50, y: 13 },
  },
  {
    id: "backend",
    label: "Backend",
    summary: "APIs and server logic that keep data moving predictably.",
    items: ["Node.js", "Express.js"],
    tone: "violet",
    position: { x: 80, y: 40 },
  },
  {
    id: "database",
    label: "Database",
    summary: "Document and realtime stores for flexible application data.",
    items: ["MongoDB", "Firebase"],
    tone: "lime",
    position: { x: 72, y: 82 },
  },
  {
    id: "ai",
    label: "AI Engineering",
    summary:
      "Product features built on top of AI APIs and intelligent interfaces.",
    items: ["AI APIs", "AI-powered application development"],
    tone: "coral",
    position: { x: 28, y: 82 },
  },
  {
    id: "tools",
    label: "Tools",
    summary: "The everyday workflow for shipping and collaborating.",
    items: ["Git", "GitHub", "VS Code"],
    tone: "silver",
    position: { x: 20, y: 40 },
  },
];

export type JourneyKind =
  | "learning"
  | "frontend"
  | "fullstack"
  | "internship"
  | "ai"
  | "future";

export type JourneyEntry = {
  period: string;
  title: string;
  kind: JourneyKind;
  description: string;
};

export const journeyEntries: JourneyEntry[] = [
  {
    period: "YYYY",
    title: "Humanities Foundation",
    kind: "learning",
    description:
      "Replace with what the humanities taught you that still shapes your work: close reading, clear argument, and asking who a thing is for.",
  },
  {
    period: "YYYY",
    title: "Beginning the Programming Journey",
    kind: "learning",
    description:
      "Replace with how you started: courses, self-study, and the first things you built to test your curiosity.",
  },
  {
    period: "YYYY",
    title: "Frontend Development",
    kind: "frontend",
    description:
      "Replace with the interfaces you built and the moment frontend work became your focus.",
  },
  {
    period: "YYYY",
    title: "Full-Stack Engineering",
    kind: "fullstack",
    description:
      "Replace with the projects where you owned the API, the data layer, and the interface together.",
  },
  {
    period: "YYYY",
    title: "Internship Experience",
    kind: "internship",
    description:
      "Replace with the company, your role, and one outcome you are comfortable sharing publicly.",
  },
  {
    period: "YYYY",
    title: "AI Engineering Exploration",
    kind: "ai",
    description:
      "Replace with the AI-powered features you prototyped and what you learned about building them responsibly.",
  },
  {
    period: "NEXT",
    title: "Future Direction",
    kind: "future",
    description:
      "Replace with where you want to take your work next: the problems, tools, and kinds of products you are drawn to.",
  },
];

export type ExperimentId =
  | "pointer-field"
  | "orbit-study"
  | "wave-study"
  | "future-concept";

export type Experiment = {
  id: ExperimentId;
  title: string;
  status: "Experiment" | "Concept";
  tone: Tone;
  description: string;
};

export const experiments: Experiment[] = [
  {
    id: "pointer-field",
    title: "Pointer Field",
    status: "Experiment",
    tone: "cyan",
    description:
      "A grid of nodes that responds to the cursor. It tests how light interaction can feel physical without heavy rendering.",
  },
  {
    id: "orbit-study",
    title: "Orbit Study",
    status: "Experiment",
    tone: "violet",
    description:
      "Layered orbital rings driven by CSS transforms only, exploring rhythm and depth without a WebGL context.",
  },
  {
    id: "wave-study",
    title: "Wave Study",
    status: "Experiment",
    tone: "lime",
    description:
      "Generative sine-wave lines computed in code. A study in how simple math produces dense visual texture.",
  },
  {
    id: "future-concept",
    title: "Future Concept",
    status: "Concept",
    tone: "coral",
    description:
      "A wireframe sketch of an AI-assisted interface. It is not built yet and is shown only as a direction I want to explore.",
  },
];
