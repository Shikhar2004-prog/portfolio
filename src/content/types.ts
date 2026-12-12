export type PubStatus =
  | "accepted"
  | "major-revision"
  | "under-review"
  | "submitted"
  | "ongoing";

export type PubArea =
  | "Computer Vision"
  | "OCR"
  | "Graph Neural Networks"
  | "Machine Learning"
  | "Document Intelligence"
  | "Multimodal AI"
  | "Medical AI";

export interface Publication {
  id: string;
  title: string;
  /** Known authors, in order. Use "*" suffix for equal contribution. */
  authors: string[];
  /** true → UI shows "+ co-authors to be added" until you complete the list */
  authorsIncomplete?: boolean;
  venue: string; // "" → shown as "Venue to be added"
  year: number | null;
  status: PubStatus;
  areas: PubArea[];
  abstract: string;
  /** Short note shown under the status (e.g. "Co-first author") */
  note?: string;
  pdf: string;
  doi: string;
  code: string;
  featured?: boolean;
  /** project id on the Research Projects section, if any */
  projectId?: string;
}

export interface Project {
  id: string;
  title: string;
  short: string;
  tagline: string;
  featured?: boolean;
  status?: PubStatus;
  problem: string;
  methodology: string[];
  contributions: string[];
  tech: string[];
  /** Verified results only. Leave empty until you have numbers you want public. */
  results: { label: string; value: string }[];
  github: string;
  paperId?: string;
  /** Interactive demo bundled in /public (iframe + link) and optional video */
  demo?: { url: string; video?: string; title: string; description: string };
}
