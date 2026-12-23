import type { Project } from "./types";

/** Source of truth: the CV (public/cv.pdf). `github: ""` means no public repository yet. */
export const projects: Project[] = [
  {
    id: "locus",
    title: "LOCUS",
    short: "OCR verification via counterfactual string graphs",
    tagline: "Verifying OCR by Local Optimality over Counterfactual String Graphs",
    featured: true,
    status: "accepted",
    paperId: "locus",
    problem:
      "OCR engines return a string with little evidence about whether it is right. Confidence scores are poorly calibrated, and plausible-looking errors pass unnoticed.",
    methodology: [
      "Render-normalised likelihood evidence that cancels a recogniser's string prior, from two frozen recognisers (TrOCR, PARSeq).",
      "A relation-aware GATv2 network (0.05M trainable parameters) over counterfactual string graphs, pretrained label-free from engine agreement and synthetic corruptions.",
    ],
    contributions: [
      "Built a benchmark of real OCR errors from two engines on five public datasets.",
      "With 25 labelled words per class, outperformed engine confidence, voting, Florence-2 re-recognition and a 7B vision-language judge on every dataset.",
      "Published in the Journal of Innovative Image Processing.",
    ],
    tech: ["Python", "PyTorch", "GATv2", "TrOCR", "PARSeq"],
    results: [{ label: "Average macro-F1", value: "0.954" }, { label: "Labelled words per class", value: "25" }, { label: "Datasets", value: "5" }],
    github: "https://github.com/Shikhar2004-prog/LOCUS-OCR-Verification",
    demo: {
      url: "/portfolio/demos/locus/index.html",
      video: "/portfolio/demos/locus/LOCUS_demo.mp4",
      title: "LOCUS live demo",
      description:
        "The real outputs of the CORD-trained LOCUS model (k = 25) on three synthetic pages: a degraded invoice, a faded receipt and an insurance claim form. Every word shows its P(correct), its repair and its counterfactual string graph; move the review-threshold slider and compare with Tesseract's own confidence.",
    },
  },
  {
    id: "udp-gat",
    title: "UDP-GAT",
    short: "Real-word error detection in low-resolution Hindi OCR",
    tagline: "Weak supervision, data programming and graph attention for Devanagari OCR",
    featured: true,
    status: "under-review",
    paperId: "udp-gat-hindi",
    problem:
      "In low-resolution Hindi (Devanagari) OCR, many mistakes are real words, so dictionary checks pass them, and labelled error data for supervised verification is scarce.",
    methodology: [
      "A shaping-aware verifier with akshara / character / uniform / random segmentation.",
      "A line graph over scan–rendering segment pairs.",
      "53 labelling functions and a jointly trained graphical model plus GATv2.",
    ],
    contributions: [
      "Without labels: F1 0.854 and 84% of real-word errors caught.",
      "With 688 labels: F1 0.907, above MFGCN trained on all labels.",
      "Fully supervised: F1 0.965 (87% caught at 2.5% false alarms).",
      "Short version accepted at VISAPP 2027; extended Hindi paper under review at IET Image Processing.",
    ],
    tech: ["Python", "PyTorch", "GATv2", "Data programming", "Weak supervision"],
    results: [{ label: "F1, no labels", value: "0.854" }, { label: "F1, 688 labels", value: "0.907" }, { label: "F1, fully supervised", value: "0.965" }],
    github: "",
    demo: {
      url: "/portfolio/demos/udpgat/index.html",
      video: "/portfolio/demos/udpgat/udpgat_explainer.mp4",
      title: "UDP-GAT live demo",
      description:
        "Real outputs of UDP-GAT on 180 Mozhi-Hindi test words: 60 real-word errors, 60 non-word errors and 60 correct words. Inspect any word akshara by akshara, switch between no labels, 10% labels and all labels, and compare with a dictionary, Snorkel, MFGCN, ByT5 and two vision-language models.",
    },
  },
  {
    id: "lbcp",
    title: "LBCP",
    short: "Levenshtein-ball conformal prediction for text recognition",
    tagline: "A guaranteed set of possible transcriptions, with a controlled edit-distance error",
    status: "submitted",
    paperId: "lbcp",
    problem:
      "An OCR model usually returns one transcription and gives no guarantee it is right. LBCP asks a different question: can we provide a mathematically guaranteed set of possible transcriptions, with a controlled edit-distance error?",
    methodology: [
      "Take the recogniser's output, for example \"The quik brown fox\", and instead of accepting it blindly, construct an uncertainty set of plausible strings around it using Levenshtein edit distance.",
      "Calibrate the size of the Levenshtein ball with conformal prediction so the true text falls inside it with a chosen probability.",
    ],
    contributions: [
      "Distribution-free coverage guarantees stated in edit distance.",
      "A recogniser-agnostic uncertainty set instead of a single unchecked string.",
      "Submitted to Pattern Recognition Letters.",
    ],
    tech: ["Python", "Conformal prediction", "Edit distance", "OCR"],
    results: [],
    github: "",
  },
  {
    id: "diffpure-reg",
    title: "DiffPure-Reg",
    short: "Robust medical regression via diffusion-based purification",
    tagline: "A plug-and-play diffusion purification pipeline for medical regression",
    featured: true,
    problem:
      "A standard ResNet50 achieves 4.90 yr MAE on clean NIH Chest X-rays (112,120 images; 30,805 patients) but degrades to 56.67 yr MAE under a PGD attack (ε=8/255), with 0% clinical acceptability — a critical, under-studied vulnerability.",
    methodology: [
      "Adversarially perturbed inputs get controlled forward noise injection, then UNet-based reverse denoising, before regression inference.",
      "Benchmarked against a CNN baseline, adversarial training (PGD-7) and RDC-Reg (domain-gap failure).",
    ],
    contributions: [
      "To our knowledge, the first plug-and-play diffusion purification pipeline for medical regression.",
      "Preserves clean-set accuracy within 0.28 yr of the undefended baseline, outperforming PGD-7 adversarial training, which costs 4.06 yr on clean data.",
      "Introduced a clinically grounded ±5 yr Acceptability metric aligned with radiology practice guidelines.",
    ],
    tech: ["Python", "PyTorch", "Diffusion models", "ResNet50", "Adversarial robustness"],
    results: [{ label: "Adversarial MAE", value: "56.67 → 20.05 yr" }, { label: "Reduction", value: "64%" }, { label: "Clean-set cost", value: "0.28 yr" }],
    github: "",
  },
  {
    id: "cervical-spine",
    title: "Cervical spine fracture detection",
    short: "ViT-based C1–C7 fracture detection from CT",
    tagline: "Interpretable fracture detection from CT slices with Vision Transformers",
    problem:
      "Automated C1–C7 cervical spine fracture detection from CT slices, with limited labelled data (466 train / 133 val / 66 test).",
    methodology: [
      "ViT-Base/16 pipeline on 224×224 RGB slices: 12 transformer layers, 12 attention heads, 768→2 MLP head.",
      "Targeted augmentation: horizontal flip, Gaussian blur, contrast/brightness jitter, random crop-rescale.",
      "Attention Rollout for fracture-region heatmaps.",
    ],
    contributions: [
      "Clinician-interpretable heatmaps for AI-driven second opinions, reducing manual diagnosis time.",
    ],
    tech: ["Python", "PyTorch", "Vision Transformer", "CT imaging", "Attention Rollout"],
    results: [{ label: "Test accuracy", value: "98.6%" }, { label: "Precision", value: "0.9832" }, { label: "Recall", value: "0.9889" }, { label: "F1", value: "0.9860" }],
    github: "",
  },
  {
    id: "renal-tumor",
    title: "Renal tumor detection",
    short: "ViT-based lesion localisation from CT",
    tagline: "Vision Transformers for renal tumor detection (independent research)",
    problem:
      "Small lesions and subtle abnormalities in renal CT are easy to miss; CNN baselines are limited in spatial sensitivity.",
    methodology: [
      "ViT-based classification pipeline exploiting self-attention spatial sensitivity.",
      "End-to-end preprocessing, augmentation and inference pipelines in Python, PyTorch and OpenCV.",
    ],
    contributions: [
      "Validated AI-assisted second-opinion utility for radiologist workflow integration.",
    ],
    tech: ["Python", "PyTorch", "OpenCV", "Vision Transformer", "CT imaging"],
    results: [],
    github: "",
  },
];
