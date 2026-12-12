import type { Project } from "./types";

/**
 * Methodology / contribution text below is written conservatively from paper titles
 * and your notes. `results` is intentionally empty until you supply verified numbers.
 * `github: ""` means "no public repository yet" — the UI shows it disabled.
 */
export const projects: Project[] = [
  {
    id: "locus",
    title: "LOCUS",
    short: "Verifying OCR by Local Optimality",
    tagline: "Verifying OCR by Local Optimality over Counterfactual String Graphs",
    featured: true,
    status: "accepted",
    paperId: "locus",
    problem:
      "OCR engines return a string with little evidence about whether it is actually right. Confidence scores are poorly calibrated, and plausible-looking errors pass unnoticed — a problem for any downstream system that consumes OCR text.",
    methodology: [
      "Build a graph of counterfactual strings around the recognised output.",
      "Test whether the recognised string is locally optimal in that graph.",
      "Use the local-optimality check as the verification signal.",
    ],
    contributions: [
      "A verification formulation for OCR based on local optimality over counterfactual string graphs.",
      "A recogniser-agnostic check that does not rely on raw confidence scores.",
      "Co-first-authored with Sanhita Saxena; accepted at the Journal of Innovative Image Processing.",
    ],
    tech: ["Python", "PyTorch", "Graph methods", "OCR"],
    results: [],
    github: "",
  },
  {
    id: "udp-gat",
    title: "UDP-GAT",
    short: "Looks Right, Reads Wrong",
    tagline:
      "Catching real-word errors in low-resolution Hindi OCR with graph attention and data programming",
    featured: true,
    status: "accepted",
    paperId: "udp-gat-visapp",
    problem:
      "In low-resolution Hindi (Devanagari) OCR, many mistakes are real words — spelling-valid, so dictionary checks pass them — and labelled error data for supervised verification is scarce.",
    methodology: [
      "Compare real and synthetic renderings of a word at the character level and represent each word as a line graph of character comparisons.",
      "Extract node features from shape moments, pixel differences, pretrained ResNet-50 features and a stability signal.",
      "Replace manual labels with unsupervised data programming, removing label-dependent terms from SPEAR-style objectives.",
      "Classify words with a GATv2 graph attention network.",
    ],
    contributions: [
      "Unsupervised data programming + GATv2 for OCR verification without word-level labels.",
      "Evaluation on CORD, FUNSD and a custom 10K low-resolution (75 DPI) word-image dataset built from 50 books.",
      "Short-paper version accepted at VISAPP 2027; extended Hindi study submitted to a journal.",
    ],
    tech: ["Python", "PyTorch", "GATv2", "Data programming", "ResNet-50"],
    results: [],
    github: "",
  },
  {
    id: "lucid",
    title: "LUCID",
    short: "Certified grading of handwritten answers",
    tagline:
      "Certified grading of low-legibility handwritten answers with claim-conditioned evidence and Levenshtein lenses",
    status: "major-revision",
    paperId: "lucid",
    problem:
      "Automatic grading of handwritten answers breaks down when handwriting is hard to read: recognition errors silently become grading errors with no guarantee attached.",
    methodology: [
      "Condition evidence on the claims an answer makes.",
      "View recognised text through Levenshtein lenses to account for recognition uncertainty.",
      "Attach certification to the grading outcome.",
    ],
    contributions: [
      "A grading pipeline that exposes its evidence and uncertainty rather than a bare score.",
      "Under major revision at the Journal of Innovative Image Processing.",
    ],
    tech: ["Python", "OCR", "Edit distance", "Certified inference"],
    results: [],
    github: "",
  },
  {
    id: "lbcp",
    title: "Levenshtein-ball conformal prediction",
    short: "Edit-distance guarantees for text recognition",
    tagline: "Distribution-free edit-distance guarantees for text recognition",
    status: "submitted",
    paperId: "lbcp",
    problem:
      "Text recognisers output a single string; practitioners need a set of candidates with a statistical guarantee on how far the truth can be, measured in edit distance.",
    methodology: [
      "Use Levenshtein balls as the shape of the prediction set.",
      "Calibrate the radius with split conformal prediction.",
    ],
    contributions: [
      "Distribution-free coverage guarantees expressed in edit distance.",
      "Submitted; venue to be confirmed.",
    ],
    tech: ["Python", "Conformal prediction", "Edit distance"],
    results: [],
    github: "",
  },
  {
    id: "radiology-metric",
    title: "Radiology report metric evaluation",
    short: "Label-free anchored aggregation",
    tagline: "Evaluating report-generation metrics without ground-truth labels",
    status: "submitted",
    paperId: "radiology-metric",
    problem:
      "Choosing a metric for generated radiology reports normally needs expert labels, which are expensive and scarce.",
    methodology: ["Aggregate metric signals around anchors without labels."],
    contributions: ["Submitted to HEALTHINF 2027."],
    tech: ["Python", "Evaluation methodology"],
    results: [],
    github: "",
  },
];
