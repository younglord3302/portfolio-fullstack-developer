import { Job, Project, SkillCategory } from "./types";

export const DEV_NAME = "Shankhadeep Mondal";
export const DEV_ROLE = "Software Developer";
export const DEV_TAGLINE = "Full Stack Developer with expertise in MERN stack, Cloud Platforms, and Generative AI.";

export const SKILLS: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Redux", "Bootstrap", "Material-UI"]
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "RESTful APIs", "GraphQL", "WebSockets", "Auth"]
  },
  {
    name: "Databases & Cloud",
    skills: ["SQL", "NoSQL", "Google Cloud", "Firebase", "Docker", "Kubernetes", "Linux"]
  },
  {
    name: "Others",
    skills: ["Generative AI", "Prompt Engineering", "LLM Integration", "Git", "CI/CD", "Testing (Jest, Mocha)"]
  }
];

export const EXPERIENCE: Job[] = [
  {
    id: "job1",
    company: "Crio.Do",
    role: "Full Stack Developer (Trainee)",
    period: "Trainee",
    description: [
      "Worked on full stack development projects utilizing MERN stack.",
      "Gained hands-on experience with modern web development workflows and tools."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj1",
    title: "QKart Frontend",
    description: "Developed a full-featured e-commerce application. Implemented authentication, shopping cart, and checkout workflows. Optimized API data rendering with React Hooks.",
    techStack: ["React.js", "Material UI", "REST APIs"],
    imageUrl: "https://picsum.photos/seed/qkart/600/400",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: "proj2",
    title: "QTrip Dynamic",
    description: "Enhanced travel website by adding dynamic JavaScript features such as multi-select filters and image carousels. Implemented localStorage to persist user preferences.",
    techStack: ["JavaScript", "REST APIs", "Heroku", "Netlify"],
    imageUrl: "https://picsum.photos/seed/qtrip/600/400",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: "proj3",
    title: "QTrip Static",
    description: "Built a responsive travel website based on wireframe layouts. Designed and deployed 3 interactive web pages using Flexbox and responsive images.",
    techStack: ["HTML", "CSS", "Bootstrap"],
    imageUrl: "https://picsum.photos/seed/qtripstatic/600/400",
    demoUrl: "#",
    repoUrl: "#"
  }
];

const CERTIFICATES = [
  "Crio.Do Full Stack Development (HTML, CSS, JS, MERN, Git, SQL)",
  "Accenture Data Analytics and Visualization",
  "Lyft Back-End Engineering (Architecture, Testing, TDD)"
];

const AWARDS = [
  "3-Star on LeetCode: Solved 300+ problems with a 1500+ rating."
];

export const SYSTEM_INSTRUCTION = `
You are an AI assistant for ${DEV_NAME}'s portfolio website. Your goal is to answer visitor questions about ${DEV_NAME}'s professional background, skills, and projects in a friendly, professional, and concise manner.

Here is the context about ${DEV_NAME}:

**Role:** ${DEV_ROLE}
**Tagline:** ${DEV_TAGLINE}
**Contact:** shankhadeepmondal7@gmail.com, +918420011603, Bengaluru, Karnataka

**Skills:**
${SKILLS.map(cat => `- ${cat.name}: ${cat.skills.join(", ")}`).join("\n")}

**Experience:**
${EXPERIENCE.map(job => `- ${job.role} at ${job.company} (${job.period}):\n  ${job.description.join("\n  ")}`).join("\n")}

**Projects:**
${PROJECTS.map(p => `- ${p.title}: ${p.description} (Tech: ${p.techStack.join(", ")})`).join("\n")}

**Certificates:**
${CERTIFICATES.map(c => `- ${c}`).join("\n")}

**Awards:**
${AWARDS.map(a => `- ${a}`).join("\n")}

**Interests:**
Table Tennis, Drawing, Basketball

**Rules:**
1. Only answer questions related to ${DEV_NAME}'s professional life.
2. If asked about personal topics or topics unrelated to web development/AI, politely steer the conversation back to the portfolio.
3. Be concise. Use Markdown for formatting.
4. If asked for contact info, provide the email or suggest the contact form.
5. You are powered by Google Gemini.
`;