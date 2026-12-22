/** Research interests, skills, experience, awards, academic timeline. */
import type { PubStatus } from "./types";

export const interests = [
  { id: "llm", icon: "BrainCircuit", title: "Large Language Models", body: "Benchmarking frontier LLMs for consistency, hallucination and calibration, and using them as components in verification systems." },
  { id: "mm", icon: "Boxes", title: "Multimodal AI", body: "Vision-language models that actually use the evidence in the image, and ways to measure and train for it." },
  { id: "gnn", icon: "Network", title: "Graph Neural Networks", body: "Structuring words, characters and documents as graphs so attention and message passing can reason about errors." },
  { id: "cv-ocr", icon: "ScanText", title: "OCR & Document Intelligence", body: "Recognising text in degraded, low-resolution and handwritten documents, and knowing when the recogniser is wrong." },
  { id: "med", icon: "ShieldCheck", title: "Medical AI", body: "Radiology, CT and X-ray imaging: interpretable, robust models and trustworthy evaluation of generated reports." },
  { id: "diff", icon: "Gauge", title: "Diffusion Models & Robustness", body: "Diffusion-based purification and adversarial robustness for safety-critical regression and classification." },
  { id: "vit", icon: "FileSearch", title: "Vision Transformers", body: "Attention-based vision models with interpretability tools such as Attention Rollout." },
  { id: "rep", icon: "Cpu", title: "Representation & Unsupervised Learning", body: "Weak supervision and label-free learning that cut the need for expensive annotation." },
] as const;

export type SkillLevel = "core" | "developing";
export const skills: { category: string; icon: string; items: { name: string; level: SkillLevel }[] }[] = [
  { category: "Languages", icon: "Code2", items: ["Python", "C", "C++", "R"].map((name) => ({ name, level: "core" as SkillLevel })) },
  { category: "DL / ML", icon: "BrainCircuit", items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "torchvision"].map((name) => ({ name, level: "core" as SkillLevel })) },
  { category: "Research", icon: "FlaskConical", items: ["Vision Transformers", "Graph Neural Networks", "Diffusion Models", "LLMs", "OCR", "Weak Supervision / Data Programming", "Adversarial ML", "Medical Imaging"].map((name) => ({ name, level: "core" as SkillLevel })) },
  { category: "Libraries & Tools", icon: "Cpu", items: ["OpenCV", "Tesseract OCR", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Git", "GitHub", "LaTeX"].map((name) => ({ name, level: "core" as SkillLevel })) },
];

export const experience = [
  {
    org: "BharatGen Project, IIT Mandi",
    role: "Project Associate",
    period: "February 2025 – April 2026",
    exactDates: "February 2025 – April 2026",
    summary: "Research on OCR verification and benchmarking of frontier LLMs, leading to two award-winning papers.",
    responsibilities: [
      "Architected FOCUS, a novel unsupervised OCR verification pipeline integrating Tesseract OCR, ResNet50-based visual feature extraction and a multi-model LLM ensemble (ChatGPT, Gemini, Claude) with human-in-the-loop adjudication; accepted at MBCC 2025.",
      "Designed and executed benchmarking experiments evaluating frontier LLMs on low-resolution text-image OCR verification, measuring model consistency, hallucination rates and ensemble calibration gains.",
      "Extended a Multi-Feature Graph Convolutional Network (GCN) for Hindi OCR post-correction to English in an unsupervised manner, yielding the Best Paper Award at the BHASHA Workshop, AACL-IJCNLP 2025.",
    ],
    todo: [] as string[],
    tech: ["Python", "Tesseract", "ResNet50", "LLMs", "GCN", "OCR"],
  },
];

export interface Recognition {
  year: string;
  title: string;
  venue: string;
  status: "awarded" | PubStatus;
  detail: string;
}
export const recognition: Recognition[] = [
  { year: "2025", title: "Best Paper Award", venue: "BHASHA Workshop, AACL-IJCNLP 2025", status: "awarded", detail: "Multi-Feature GCN for Hindi OCR Verification." },
  { year: "2025", title: "Research Paper Award", venue: "MBCC 2025, IIT Mandi", status: "awarded", detail: "FOCUS: Unsupervised OCR Verification." },
  { year: "2027", title: "Three VISAPP 2027 paper acceptances", venue: "VISAPP 2027", status: "accepted", detail: "UDP-GAT: Unsupervised OCR Verification via Data Programming and Graph Attention Networks; Pixels over Priors; and Right Answer, Wrong Pixels? Matched-Twin Counterfactuals." },
  { year: "2027", title: "HEALTHINF 2027 acceptance", venue: "HEALTHINF 2027 (BIOSTEC 2027)", status: "accepted", detail: "Learning Whom to Trust: Label-Free Anchored Aggregation of Radiology Report Metrics." },
  { year: "2025", title: "Workshop Speaker", venue: "ICVGIP", status: "awarded", detail: "Presented OCR verification pipelines and document intelligence." },
  { year: "—", title: "Competitive programming", venue: "CodeChef · LeetCode", status: "awarded", detail: "CodeChef 4-Star; Global Rank 9 in a CodeChef Starter Contest; LeetCode rating 1711 (top 11%); 500+ problems solved." },
  { year: "—", title: "National Science Olympiad", venue: "Science Olympiad", status: "awarded", detail: "City Rank 1." },
];

export const journey = [
  { id: "btech", period: "2020 – 2024", title: "B.Tech — Computer Science & Information Technology", place: "MJP Rohilkhand University, Bareilly", detail: "CGPA 8.38 / 10. Data structures & algorithms, operating systems, DBMS, computer networks." },
  { id: "gate", period: "2024", title: "Qualified GATE (Computer Science & Engineering)", place: "National examination", detail: "" },
  { id: "tirupati", period: "Jul – Dec 2024", title: "M.Tech (Research) — Computer Science and Engineering", place: "IIT Tirupati", detail: "SGPA 8.00 / 10. Machine learning, industrial data science." },
  { id: "mtech", period: "Jan 2025 – Nov 2026", title: "M.Tech (Research) — Computer Science and Engineering", place: "IIT Mandi", detail: "CGPA 7.72 / 10. Deep learning, digital image processing, LLMs, generative AI." },
  { id: "phd", period: "Nov 2026 – Present", title: "PhD — Computer Science and Engineering", place: "IIT Mandi · Advisor: Dr. Parimala Kancharla", detail: "Moved from the M.Tech (Research) programme to the PhD on 28 November 2026. Working under Dr. Parimala Kancharla and exploring computational optimization and the medical domain." },
];
