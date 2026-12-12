import type { Publication, PubStatus } from "./types";

/**
 * ADD A NEW PAPER: copy one object below, give it a unique `id`, fill the fields, save.
 * It appears in the list, the filters, the stats and the sort order automatically.
 *
 * Rules used here: nothing is invented. Empty strings are placeholders.
 * Abstracts are short descriptions drafted from titles / your notes — replace them with
 * your real abstracts when you can.
 */
export const publications: Publication[] = [
  {
    id: "locus",
    title:
      "LOCUS: Verifying OCR by Local Optimality over Counterfactual String Graphs",
    authors: ["Shikhar*", "Sanhita Saxena*"],
    authorsIncomplete: true,
    venue: "Journal of Innovative Image Processing",
    year: 2026,
    status: "accepted",
    note: "Co-first author · Corresponding author",
    areas: ["OCR", "Document Intelligence", "Graph Neural Networks"],
    abstract:
      "An approach to OCR verification that asks whether a recognised string is locally optimal within a graph of counterfactual alternatives, rather than trusting recogniser confidence alone. (Summary drafted from the title — replace with the paper abstract.)",
    pdf: "",
    doi: "",
    code: "",
    featured: true,
    projectId: "locus",
  },
  {
    id: "udp-gat-hindi",
    title:
      "Looks Right, Reads Wrong: Catching Real-Word Errors in Low-Resolution Hindi Optical Character Recognition with Graph Attention and Data Programming",
    authors: ["Shikhar"],
    authorsIncomplete: true,
    venue: "", // TODO: confirm journal (IET Image Processing vs Applied Intelligence)
    year: 2026,
    status: "submitted",
    areas: ["OCR", "Graph Neural Networks", "Machine Learning", "Document Intelligence"],
    abstract:
      "Targets real-word errors in low-resolution Devanagari OCR — outputs that are valid words but wrong — by combining graph attention networks over character-level graphs with unsupervised data programming for supervision. (Summary drafted from the title and notes — replace with the paper abstract.)",
    pdf: "",
    doi: "",
    code: "",
    featured: true,
    projectId: "udp-gat",
  },
  {
    id: "udp-gat-visapp",
    title:
      "UDP-GAT: Unsupervised OCR Verification via Data Programming and Graph Attention",
    // TODO: confirm exact title as in the camera-ready version
    authors: ["Shikhar"],
    authorsIncomplete: true,
    venue: "VISAPP 2027",
    year: 2027,
    status: "accepted",
    areas: ["Computer Vision", "OCR", "Graph Neural Networks", "Machine Learning"],
    abstract:
      "Combines unsupervised data programming with a GATv2 classifier over character-level graphs to verify OCR output without word-level labels; evaluated on CORD, FUNSD and a custom low-resolution word-image dataset. (Summary drafted from your notes — replace with the paper abstract.)",
    pdf: "",
    doi: "",
    code: "",
    projectId: "udp-gat",
  },
  {
    id: "lucid",
    title:
      "LUCID: Certified Grading of Low-Legibility Handwritten Answers with Claim-Conditioned Evidence and Levenshtein Lenses",
    authors: ["Shikhar"],
    authorsIncomplete: true,
    venue: "Journal of Innovative Image Processing",
    year: 2026,
    status: "major-revision",
    areas: ["Document Intelligence", "OCR", "Machine Learning"],
    abstract:
      "Grades handwritten answers that are hard to read by tying each grading decision to claim-conditioned evidence and Levenshtein-based lenses, with certified guarantees on the outcome. (Summary drafted from the title — replace with the paper abstract.)",
    pdf: "",
    doi: "",
    code: "",
    projectId: "lucid",
  },
  {
    id: "lbcp",
    title:
      "Levenshtein-Ball Conformal Prediction: Distribution-Free Edit-Distance Guarantees for Text Recognition",
    // TODO: confirm exact title
    authors: ["Shikhar"],
    authorsIncomplete: true,
    venue: "", // TODO: confirm (Pattern Recognition Letters vs IEEE TIP)
    year: 2026,
    status: "submitted",
    areas: ["OCR", "Machine Learning"],
    abstract:
      "Applies conformal prediction to text recognition by constructing prediction sets as Levenshtein balls, giving distribution-free coverage guarantees stated in edit distance. (Summary drafted from the title — replace with the paper abstract.)",
    pdf: "",
    doi: "",
    code: "",
    projectId: "lbcp",
  },
  {
    id: "radiology-metric",
    title:
      "Radiology Report Metric Evaluation using Label-Free Anchored Aggregation",
    // TODO: confirm exact title
    authors: ["Shikhar"],
    authorsIncomplete: true,
    venue: "HEALTHINF 2027",
    year: 2027,
    status: "submitted",
    areas: ["Machine Learning", "Document Intelligence"],
    abstract:
      "Evaluates radiology report generation metrics without ground-truth labels by aggregating metric signals around anchors. (Summary drafted from the title — replace with the paper abstract.)",
    pdf: "",
    doi: "",
    code: "",
    projectId: "radiology-metric",
  },
  {
    id: "ongoing-ocr-gnn",
    title:
      "Additional research in OCR verification, graph-based learning and document intelligence",
    authors: ["Shikhar"],
    venue: "",
    year: null,
    status: "ongoing",
    areas: ["OCR", "Graph Neural Networks", "Document Intelligence"],
    abstract:
      "Ongoing manuscripts and experiments. Details will be listed here once there is a citable version.",
    pdf: "",
    doi: "",
    code: "",
  },
];

export const statusMeta: Record<
  PubStatus,
  { label: string; description: string; tone: string }
> = {
  accepted: { label: "Accepted", description: "Accepted for publication", tone: "emerald" },
  "major-revision": { label: "Major revision", description: "Revision requested by reviewers", tone: "amber" },
  "under-review": { label: "Under review", description: "Currently under peer review", tone: "sky" },
  submitted: { label: "Submitted", description: "Submitted, awaiting decision", tone: "violet" },
  ongoing: { label: "Ongoing", description: "Work in progress", tone: "zinc" },
};

export const pubFilters = [
  "All Publications",
  "Computer Vision",
  "OCR",
  "Graph Neural Networks",
  "Machine Learning",
  "Document Intelligence",
] as const;
