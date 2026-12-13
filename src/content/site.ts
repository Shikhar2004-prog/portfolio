/**
 * SITE-WIDE CONFIG — edit this file first.
 * Every value that is an empty string "" is a placeholder: the UI shows it as
 * "to be added" (or disables the link) until you fill it in.
 */
export const site = {
  name: "Shikhar",
  fullName: "Shikhar Dubey",
  title: "AI/ML Researcher",
  affiliation: "PhD, Computer Science and Engineering — IIT Mandi · Advisor: Dr. Parimala Kancharla",
  location: "India",
  // TODO: set once deployed, e.g. "https://shikhar.dev"
  url: "https://shikhar2004-prog.github.io/portfolio",
  tagline: "Building Intelligent Systems. Advancing AI Research.",
  subtitle:
    "AI/ML Researcher | OCR & Document Intelligence | Graph Neural Networks | Multimodal & Medical AI",
  description:
    "AI/ML researcher at IIT Mandi working on OCR verification, document intelligence, graph neural networks, multimodal AI and medical imaging.",
  intro:
    "I am a PhD student in Computer Science and Engineering at IIT Mandi, working under Dr. Parimala Kancharla, where I am exploring computational optimization and the medical domain. My work centres on making document recognition systems verifiable and reliable, using graph neural networks, weak supervision and statistical guarantees, and on trustworthy multimodal and medical AI. My research has earned a Best Paper Award at the BHASHA Workshop (AACL-IJCNLP 2025).",

  // ----- Contact & social (fill these in) -----
  email: "s24130@students.iitmandi.ac.in",
  links: {
    googleScholar: "https://scholar.google.com/citations?user=hbCLNJEAAAAJ",
    github: "https://github.com/Shikhar2004-prog",
    linkedin: "https://linkedin.com/in/shikhar-dubey-94204b222",
  },

  // CV served from /public. Replace public/cv.pdf with your real CV (keep the file name).
  cvPath: "/portfolio/cv.pdf",
  cvFileName: "Shikhar_Dubey_CV.pdf",

  // Set to false to hide every "to be added" placeholder once content is complete.
  showPlaceholders: false,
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
