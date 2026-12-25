/**
 * Professional experiences rendered by the interactive Timeline on /about.
 * They appear in this order: current roles first, then past ones.
 *
 * To add a new experience: put an object where it belongs in the
 * `experiences` array. Fields marked optional can be omitted.
 */

export type Experience = {
  /** Short, stable id used as the React key and anchor hash. */
  id: string;
  role: string;
  company: string;
  /** Free-form date range, e.g. "Jun 2024 – Present" or "Summer 2023". */
  period: string;
  location?: string;
  /** 1-2 sentence summary, the first thing shown when the role is opened. */
  summary: string;
  /** Bullet list under the summary. */
  highlights: string[];
  /** Tools used, shown as a list of keywords. */
  stack?: string[];
  /** Optional external link (company page, project showcase, etc). */
  link?: { label: string; href: string };
  /** Optional images shown when the role is opened. */
  images?: string[];
};

export const experiences: Experience[] = [
  {
    id: "ia-dsa",
    role: "Instructional Assistant",
    company: "UC San Diego, Computer Science and Engineering",
    period: "Jan 2026 – Present",
    location: "La Jolla, CA",
    summary:
      "Helps students in data structures, algorithms, and object-oriented design in Java as an Instructional Assistant for Prof. Paul Cao.",
    highlights: [
      "Debugged code for 100 students and gave written feedback on complexity and OOP design.",
      "Graded 150 exams and ran 50 code-comprehension interviews over four terms.",
    ],
    stack: ["Java"],
    link: {
      label: "UC San Diego CSE",
      href: "https://cse.ucsd.edu",
    },
  },
  // Waiting for its highlights: fill in two or three, finish the summary, then uncomment.
  // {
  //   id: "ia-large-codebases",
  //   role: "Instructional Assistant, Working with Large Codebases: Traditional and Agentic Software Engineering",
  //   company: "UC San Diego, Computer Science and Engineering",
  //   period: "Sep 2026 – Dec 2026",
  //   location: "La Jolla, CA",
  //   summary:
  //     "Instructional Assistant for a fall 2026 course on navigating, debugging, and changing large codebases.",
  //   highlights: [],
  //   link: {
  //     label: "UC San Diego CSE",
  //     href: "https://cse.ucsd.edu",
  //   },
  // },
  {
    id: "it-technician",
    role: "IT Technician",
    company: "UC San Diego IT Services, Service Desk",
    period: "Aug 2025 – Present",
    location: "San Diego, CA",
    summary:
      "Resolves IT support tickets for campus users in ServiceNow, using Splunk and Cisco ISE.",
    highlights: [
      "Investigates with Splunk and Cisco ISE logs, and tells users what was ruled out when a fix takes time.",
    ],
    stack: ["ServiceNow", "Splunk", "Cisco ISE", "Jira", "Confluence"],
    link: {
      label: "UC San Diego IT Service Desk",
      href: "https://blink.ucsd.edu/technology/help-desk/index.html",
    },
    images: ["/images/experiences/its-group.jpg"],
  },
  {
    id: "more-therapy-contractor",
    role: "Applied AI Contractor",
    company: "More Therapy",
    period: "Jun 2026 – Present",
    location: "La Jolla, CA",
    summary:
      "Built a pipeline that finds and checks email contacts for treatment organizations.",
    highlights: [
      "Built a nine-stage Python pipeline that checks organizations against federal registries before any email is trusted.",
      "Built an accuracy harness against hand-verified ground truth. A stratified 2026-09-29 pilot measured 97% precision on confirmable contacts (121 of 125, 95% CI 92–99%).",
    ],
    stack: ["Python", "pytest", "ZeroBounce API", "NPPES API", "USAspending API"],
  },
  {
    id: "cogsci-research-assistant",
    role: "Undergraduate Research Assistant, Software and Data Pipelines",
    company: "UC San Diego, Cognitive Science, Chiba Lab",
    period: "Jun 2026 – Dec 2026",
    location: "La Jolla, CA",
    summary:
      "Built Python data pipelines and computer vision tools for a cognitive science research lab.",
    highlights: [
      "Ran a six-camera 3D pose pipeline.",
      "Wrote Python pipelines that clean and align time-series sensor data.",
    ],
    stack: ["Python", "YOLOv8-pose", "OSNet", "sleap-anipose"],
    link: {
      label: "UC San Diego Cognitive Science",
      href: "https://cogsci.ucsd.edu",
    },
  },
  {
    id: "sdsc-swe-intern",
    role: "Software Developer Intern",
    company: "San Diego Supercomputer Center, Research Data Services",
    period: "Jun 2026 – Aug 2026",
    location: "San Diego, CA",
    summary:
      "Software developer intern on a six-person team that deployed an app to SDSC cloud infrastructure.",
    highlights: [
      "Set up the OpenStack infrastructure and GitLab CI deploys for the team's app, and worked on face-photo consent.",
    ],
    stack: ["OpenStack", "PostgreSQL", "Node.js", "Express.js"],
    link: {
      label: "San Diego Supercomputer Center",
      href: "https://www.sdsc.edu",
    },
  },
  {
    id: "swe-intern-aimia",
    role: "Software Development Intern",
    company: "Aimia",
    period: "Jun 2025 – Sep 2025",
    location: "San Diego, CA",
    summary:
      "Built features and login flows for a production Next.js and React app on an AI career platform.",
    highlights: [
      "Built features and authentication flows from design through deployment.",
      "Designed REST endpoints with Express.js and MongoDB, secured with JWT.",
    ],
    stack: ["Next.js", "React", "Express.js", "MongoDB", "JWT"],
  },
  {
    id: "undergrad-researcher",
    role: "Undergraduate Research Assistant, Human Activity Recognition (ERSP)",
    company: "UC San Diego, Computer Science and Engineering, Pannuto Lab",
    period: "Sep 2024 – May 2025",
    location: "La Jolla, CA",
    summary:
      "Built Python pipelines and an audio-based labeling system for human activity recognition research.",
    highlights: [
      "Cut data annotation time by over 70% with an audio-based labeling system.",
      "Reached 81% accuracy, against 62% for the WISDM benchmark.",
      "Co-authored HAR-Hero, a paper currently under review at IMWUT.",
    ],
    stack: ["Python", "LSTM"],
    link: {
      label: "UC San Diego Early Research Scholars Program",
      href: "https://ersp.ucsd.edu/",
    },
  },
  {
    id: "casp-peer-leader",
    role: "CASP Peer Leader",
    company: "Chancellor's Associates Scholars Program, UC San Diego",
    period: "Sep 2024 – Jun 2025",
    location: "La Jolla, CA",
    summary: "Mentored a cohort of 17 CASP scholars in computer science.",
    highlights: ["Reached 82% engagement on the bi-quarterly requirement."],
    link: {
      label: "UC San Diego Chancellor's Associates Scholars Program",
      href: "https://casp.ucsd.edu/",
    },
  },
  {
    id: "cosmos-ta",
    role: "Undergraduate Teacher Assistant (COSMOS)",
    company: "UC San Diego Jacobs School of Engineering",
    period: "Jun 2024 – Aug 2024",
    location: "La Jolla, CA",
    summary:
      "Developed and delivered collegiate-level course content for a 30-student high school STEM cohort at UC San Diego.",
    highlights: [
      "Collaborated with a 7-person instructional team to develop collegiate-level course content for high school students.",
      "Assisted in overseeing laboratory experiments and supported lead faculty for a 30-student class.",
      "Led a team of 5 on a final project component on science communication involving Dye-Sensitized Solar Cells (DSSCs) research.",
    ],
    stack: ["Science Communication", "Curriculum Development"],
    link: {
      label: "COSMOS UCSD",
      href: "https://jacobsschool.ucsd.edu/cosmos",
    },
  },
  {
    id: "marketing-specialist",
    role: "Marketing Specialist",
    company: "UC San Diego",
    period: "Jun 2024 – Jun 2025",
    location: "La Jolla, CA",
    summary:
      "Designed marketing materials and digital assets for the Student Involvement leadership program, contributing to measurable engagement growth.",
    highlights: [
      "Designed marketing materials, newsletters, and digital assets for the Student Involvement leadership program.",
      "Collaborated with a 4-person student team to facilitate program registration, event scheduling, mailing lists, workshop support, and database management.",
      "Contributed to a 15.2% participant rate increase and 38.9% newsletter readership rate increase in Fall Quarter year-over-year.",
    ],
    stack: ["Canva", "Email Marketing", "Database Management"],
  },
];
