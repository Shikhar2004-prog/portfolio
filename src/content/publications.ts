import type { Publication, PubStatus } from "./types";

/** Source of truth: the CV (public/cv.pdf). To add a paper, copy an object, give it a unique `id`, save. */
export const publications: Publication[] = [
  {
    id: "locus",
    title: "LOCUS: Verifying OCR by Local Optimality over Counterfactual String Graphs",
    authors: ["Shikhar Dubey*", "Sanhita Saxena*"],
    venue: "Journal of Innovative Image Processing (JIIP)",
    year: 2026,
    status: "accepted",
    note: "Equal contribution · Accepted & published",
    areas: ["OCR", "Document Intelligence", "Graph Neural Networks"],
    abstract:
      "Formulates OCR verification as testing whether a claim is the locally optimal explanation of its image among OCR-plausible counterfactual strings, using render-normalised evidence from frozen TrOCR and PARSeq and a label-free pretrained relation-aware GNN. Best average macro-F1 (0.954) across FUNSD, CORD, SROIE, IAM and IIIT5K with 25 labelled words per class.",
    pdf: "https://github.com/Shikhar2004-prog/LOCUS-OCR-Verification/blob/main/accepted_paper/LOCUS_accepted_paper.pdf",
    doi: "",
    code: "https://github.com/Shikhar2004-prog/LOCUS-OCR-Verification",
    featured: true,
    projectId: "locus",
  },
  {
    id: "bhasha-mfgcn",
    title: "Multi-Feature Graph Convolutional Network for Hindi OCR Verification",
    authors: ["Shikhar Dubey", "S. Behera", "S. Mittal", "M. Ravikiran", "Nitin Kumar", "Saurabh Shigwan", "Rohit Saluja"],
    venue: "BHASHA Workshop, AACL-IJCNLP 2025",
    year: 2025,
    status: "accepted",
    note: "Best Paper Award",
    areas: ["OCR", "Graph Neural Networks", "Document Intelligence"],
    abstract:
      "A multi-feature GCN architecture for Hindi OCR post-correction verification, extended with an unsupervised approach to English document datasets.",
    pdf: "https://aclanthology.org/2025.bhasha-1.1.pdf", doi: "https://doi.org/10.18653/v1/2025.bhasha-1.1", code: "",
    featured: true,
  },
  {
    id: "focus",
    title: "FOCUS: Facilitating Low-Resolution OCR Confirmation with Unsupervised Systems",
    authors: ["Shikhar Dubey", "Praveen Tiwari", "Manikandan Ravikiran", "Rohit Saluja"],
    venue: "MBCC 2025 (Mind, Brain and Consciousness Conference), IIT Mandi",
    year: 2025,
    status: "accepted",
    note: "Research Paper Award",
    areas: ["OCR", "Document Intelligence", "Multimodal AI"],
    abstract:
      "An unsupervised ensemble OCR verification framework combining Tesseract, ResNet50 visual features, frontier LLMs (ChatGPT, Gemini, Claude) and human-in-the-loop evaluation for robust low-resolution text-image confirmation.",
    pdf: "https://link.springer.com/chapter/10.1007/978-3-032-19966-9_10", doi: "https://doi.org/10.1007/978-3-032-19966-9_10", code: "",
  },
  {
    id: "udp-gat-visapp",
    title: "UDP-GAT: Unsupervised OCR Verification via Data Programming and Graph Attention Networks",
    authors: ["Shikhar Dubey", "Nitin Kumar", "Saurabh Shigwan", "Rohit Saluja"],
    venue: "VISAPP 2027",
    year: 2027,
    status: "accepted",
    areas: ["Computer Vision", "OCR", "Graph Neural Networks", "Machine Learning"],
    abstract:
      "Initial unsupervised graph-based OCR verification on CORD, FUNSD and a custom 10K low-resolution (75 DPI) word set; F1 0.80–0.84 versus 0.60–0.74 for the best baseline.",
    pdf: "https://zenodo.org/records/25424994/files/udp-gat-visapp2027.pdf?download=1", doi: "https://doi.org/10.5281/zenodo.25424994", code: "",
    projectId: "udp-gat",
  },
  {
    id: "lucid",
    title: "Certified Grading of Low-Legibility Handwritten Answers with Claim-Conditioned Evidence and Levenshtein Lenses (LUCID)",
    authors: ["Shikhar Dubey"],
    venue: "International Journal on Document Analysis and Recognition (IJDAR)",
    year: 2026,
    status: "submitted",
    areas: ["Document Intelligence", "OCR", "Machine Learning"],
    abstract:
      "A certified accept / reject / defer grader for handwritten answers that keeps the probability of a wrong mark below a pre-chosen risk level. Combines a claim-conditioned evidence transformer with an ordinal edit-distance output, a verifier bounding false accepts and rejects separately, and a Levenshtein lens needing no incorrect answers for calibration. Graded 91.7% of answers automatically at 1% risk versus 73.4% for the strongest baseline.",
    pdf: "", doi: "", code: "",
  },
  {
    id: "lbcp",
    title: "Levenshtein-Ball Conformal Prediction: Distribution-Free Edit-Distance Guarantees for Text Recognition (LBCP)",
    authors: ["Shikhar Dubey"],
    venue: "Pattern Recognition Letters",
    year: 2026,
    status: "submitted",
    areas: ["OCR", "Machine Learning", "Document Intelligence"],
    abstract:
      "Instead of asking an OCR model for a single transcription, LBCP returns a set of plausible strings with a mathematical guarantee on edit-distance error. Around a prediction such as \"The quik brown fox\", it builds an uncertainty set of strings within a calibrated Levenshtein ball, giving distribution-free coverage with a controlled edit-distance error.",
    pdf: "", doi: "", code: "",
    projectId: "lbcp",
  },
  {
    id: "spectral-dilution",
    title: "Spectral Dilution and Sparse-Evidence Readout on Relational Line Graphs: A Mathematical Analysis of Label-Efficient OCR Verification",
    authors: ["Sanhita Saxena", "Shikhar Dubey", "Vikash Tripathi", "Syed Abbas"],
    venue: "Annals of Mathematics and Computer Science (AMCS)",
    year: 2026,
    status: "accepted",
    note: "Accepted at AMCS",
    areas: ["OCR", "Graph Neural Networks", "Machine Learning"],
    abstract:
      "A mathematical analysis of label-efficient OCR verification on relational line graphs, studying spectral dilution of graph message passing and sparse-evidence readout.",
    pdf: "", doi: "", code: "",
  },
  {
    id: "udp-gat-hindi",
    title: "Looks Right, Reads Wrong: Catching Real-Word Errors in Low-Resolution Hindi Optical Character Recognition with Graph Attention and Data Programming (UDP-GAT, Hindi)",
    authors: ["Shikhar Dubey"],
    venue: "IET Image Processing",
    year: 2026,
    status: "under-review",
    areas: ["OCR", "Graph Neural Networks", "Machine Learning", "Document Intelligence"],
    abstract:
      "A Devanagari-specific, shaping-aware verifier combining 53 labelling functions, a probabilistic graphical model and GATv2 under one objective. Catches 84% of real-word errors without labels; F1 0.965 fully supervised on Mozhi-Hindi.",
    pdf: "", doi: "", code: "",
    featured: true,
    projectId: "udp-gat",
  },
  {
    id: "pop",
    title: "Pixels over Priors: Debiasing Vision-Language Readers of Degraded Devanagari Words (PoP)",
    authors: ["Shikhar Dubey"],
    venue: "VISAPP 2027",
    year: 2027,
    status: "accepted",
    note: "Accepted at VISAPP 2027",
    areas: ["Computer Vision", "OCR", "Multimodal AI"],
    abstract:
      "A candidate rescorer combining four experts (image evidence, VLM prior, document word prior, confusion-channel likelihood) in a small log-linear model fitted on 600 labelled words, with no reader fine-tuning. Lowers word error from 39.2% to 24.4% across five degradation levels.",
    pdf: "/portfolio/papers/pixels-over-priors-visapp2027.pdf", doi: "https://doi.org/10.5281/zenodo.25422719", code: "https://github.com/Shikhar2004-prog/PoP-VISAPP2027",
  },
  {
    id: "match",
    title: "Right Answer, Wrong Pixels? Matched-Twin Counterfactuals for Measuring and Training Evidence Use in Vision-Language Models",
    authors: ["Shikhar Dubey"],
    venue: "VISAPP 2027",
    year: 2027,
    status: "accepted",
    note: "Accepted at VISAPP 2027",
    areas: ["Computer Vision", "Multimodal AI", "Machine Learning"],
    abstract:
      "Matched-twin masks and a difference-in-differences estimator separate evidence use from mask artifacts. Introduces evidence-contingent accuracy (ECA) and the MATCH training objective; across 11 open VLMs on GQA and POPE, fewer than half of correct answers depend on the evidence.",
    pdf: "/portfolio/papers/right-answer-wrong-pixels-visapp2027.pdf", doi: "https://doi.org/10.5281/zenodo.25422712", code: "https://github.com/Shikhar2004-prog/VISAPP2027-MATCH-Twins",
  },
  {
    id: "radiology-metric",
    title: "Learning Whom to Trust: Label-Free Anchored Aggregation of Radiology Report Metrics",
    authors: ["Shikhar Dubey", "Vinay Rishiwal"],
    venue: "HEALTHINF 2027",
    year: 2027,
    status: "accepted",
    note: "Accepted at HEALTHINF 2027",
    areas: ["Machine Learning", "Medical AI"],
    abstract:
      "A label-free anchored three-factor Gaussian-copula model combining 31 report scorers. Reaches Kendall's τ 0.534 on RadEvalExpert with zero labels (standard label models: −0.007), matching supervised regression, and 0.495 / 0.419 on RaTE-Eval.",
    pdf: "https://zenodo.org/records/25469860/files/learning-whom-to-trust-healthinf2027.pdf?download=1", doi: "https://doi.org/10.5281/zenodo.25469860", code: "",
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
  "Multimodal AI",
  "Medical AI",
] as const;
