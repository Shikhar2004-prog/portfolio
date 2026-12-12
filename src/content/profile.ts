/** Research interests, skills, experience, awards, academic timeline. */
import type { PubStatus } from "./types";

export const interests = [
  { id: "cv-ocr", icon: "ScanText", title: "Computer Vision & OCR", body: "Recognising text in degraded, low-resolution and handwritten documents — and knowing when the recogniser is wrong." },
  { id: "gnn", icon: "Network", title: "Graph Neural Networks", body: "Structuring words, characters and documents as graphs so attention and message passing can reason about errors." },
  { id: "trust", icon: "ShieldCheck", title: "Reliable & Trustworthy AI", body: "Verification, calibration and distribution-free guarantees so a model's output comes with evidence." },
  { id: "mls", icon: "Boxes", title: "Machine Learning Systems", body: "Data pipelines, evaluation and the engineering that turns a research idea into a dependable system." },
  { id: "gpu", icon: "Cpu", title: "GPU Optimization & CUDA", body: "Understanding where time goes on the GPU and writing kernels that use memory and compute well.", developing: true },
  { id: "quant", icon: "Minimize2", title: "Model Compression & Quantization", body: "Shrinking models while tracking what accuracy is traded for size and speed.", developing: true },
  { id: "infer", icon: "Gauge", title: "Efficient AI Inference", body: "Latency and throughput optimisation for serving models cheaply and predictably.", developing: true },
  { id: "doc", icon: "FileSearch", title: "Document Intelligence & Multimodal AI", body: "Systems that read forms, scans and reports by combining visual layout with language." },
] as const;

export type SkillLevel = "core" | "developing";
export const skills: { category: string; icon: string; items: { name: string; level: SkillLevel }[] }[] = [
  { category: "Programming", icon: "Code2", items: [{ name: "Python", level: "core" }, { name: "SQL", level: "core" }] },
  { category: "Machine Learning", icon: "BrainCircuit", items: [
    { name: "PyTorch", level: "core" }, { name: "Deep Learning", level: "core" },
    { name: "Graph Neural Networks", level: "core" }, { name: "Computer Vision", level: "core" } ] },
  { category: "Research", icon: "FlaskConical", items: [
    { name: "Experimental Design", level: "core" }, { name: "Scientific Writing", level: "core" },
    { name: "Data Programming", level: "core" }, { name: "Model Evaluation", level: "core" } ] },
  { category: "Systems", icon: "Cpu", items: [
    { name: "CUDA", level: "developing" }, { name: "GPU Computing", level: "developing" },
    { name: "Model Quantization", level: "developing" }, { name: "Inference Optimization", level: "developing" } ] },
];

export const experience = [
  {
    org: "BharatGen AI",
    role: "Data Engineer / Data Associate",
    period: "~1.5 years", // TODO: add exact dates, e.g. "Jun 2022 – Dec 2023"
    exactDates: "",
    summary: "Data engineering and data processing in support of machine learning model development.",
    responsibilities: [
      "Worked with Python and SQL on data engineering and data-processing pipelines for machine learning.",
    ],
    todo: [
      "Add 2–3 specific responsibilities (datasets, languages, pipeline stages).",
      "Add measurable contributions you can verify (e.g. volume processed, quality improvements).",
    ],
    tech: ["Python", "SQL", "Data engineering", "Data processing", "Machine learning"],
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
  { year: "2027", title: "VISAPP 2027 — paper acceptance", venue: "VISAPP 2027", status: "accepted", detail: "UDP-GAT, unsupervised OCR verification with data programming and graph attention." },
  { year: "2027", title: "HEALTHINF 2027 — research submission", venue: "HEALTHINF 2027", status: "submitted", detail: "Submitted; decision pending. Not an acceptance." },
  { year: "2026", title: "PRICAI 2026 — paper acceptance", venue: "PRICAI 2026", status: "accepted", detail: "" /* TODO: paper title */ },
  { year: "2025", title: "Best Research Paper Award", venue: "AACL-IJCNLP 2025 · Bhasha Workshop", status: "awarded", detail: "" /* TODO: paper title */ },
  { year: "2025", title: "Paper Award", venue: "MBCC, IIT Mandi 2025", status: "awarded", detail: "" /* TODO: paper title */ },
];

export const journey = [
  { id: "btech", period: "", title: "B.Tech — Computer Science / Information Technology", place: "MJPRU, Bareilly", detail: "Foundations in computer science and information technology." },
  { id: "gate", period: "2024", title: "GATE Computer Science", place: "National examination", detail: "Score: 574." },
  { id: "mtech", period: "", title: "M.Tech (Research) — Intelligent Systems", place: "IIT Mandi", detail: "Research on OCR verification, graph neural networks and reliable ML. CGPA 7.72." },
  { id: "now", period: "Now", title: "Ongoing research", place: "IIT Mandi", detail: "Extending verification and guarantees for text recognition; exploring GPU optimisation, quantisation and efficient inference." },
];
