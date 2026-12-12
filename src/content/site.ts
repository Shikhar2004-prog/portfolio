/**
 * SITE-WIDE CONFIG — edit this file first.
 * Every value that is an empty string "" is a placeholder: the UI shows it as
 * "to be added" (or disables the link) until you fill it in.
 */
export const site = {
  name: "Shikhar",
  // TODO: add your full name, e.g. "Shikhar Surname"
  fullName: "Shikhar",
  title: "AI/ML Researcher",
  affiliation: "M.Tech (Research), Intelligent Systems — IIT Mandi",
  location: "India",
  // TODO: set once deployed, e.g. "https://shikhar.dev"
  url: "https://shikhar2004-prog.github.io/portfolio",
  tagline: "Building Intelligent Systems. Advancing AI Research.",
  subtitle:
    "AI/ML Researcher | Computer Vision | Graph Neural Networks | Efficient Machine Learning",
  description:
    "AI/ML researcher at IIT Mandi working on OCR verification, graph neural networks and reliable, efficient machine learning systems.",
  intro:
    "I am an M.Tech (Research) student in Intelligent Systems at IIT Mandi. My work centres on making document recognition systems verifiable and reliable, using graph neural networks, weak supervision and statistical guarantees — and, increasingly, on making models efficient enough to deploy.",

  // ----- Contact & social (fill these in) -----
  email: "", // TODO e.g. "name@students.iitmandi.ac.in"
  links: {
    googleScholar: "", // TODO https://scholar.google.com/citations?user=...
    github: "", // TODO https://github.com/...
    linkedin: "", // TODO https://www.linkedin.com/in/...
  },

  // CV served from /public. Replace public/cv.pdf with your real CV (keep the file name).
  cvPath: "/portfolio/cv.pdf",
  cvFileName: "Shikhar_CV.pdf",

  // Set to false to hide every "to be added" placeholder once content is complete.
  showPlaceholders: true,
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "recognition", label: "Recognition" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;
