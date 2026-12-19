"""Generates a DRAFT public/cv.pdf from the facts on the site. Replace public/cv.pdf with your real CV."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable

base = ParagraphStyle("b", fontName="Helvetica", fontSize=9.6, leading=13.5, textColor=colors.HexColor("#222"))
h1 = ParagraphStyle("h1", parent=base, fontName="Helvetica-Bold", fontSize=22, leading=26)
sub = ParagraphStyle("sub", parent=base, textColor=colors.HexColor("#555"))
h2 = ParagraphStyle("h2", parent=base, fontName="Helvetica-Bold", fontSize=10.5, textColor=colors.HexColor("#3a3fc4"), spaceBefore=12, spaceAfter=3)
b = ParagraphStyle("bl", parent=base, leftIndent=10, bulletIndent=0)

def sec(t): return [Paragraph(t.upper(), h2), HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#ccc")), Spacer(1, 4)]

s = [Paragraph("Shikhar", h1), Paragraph("AI/ML Researcher &mdash; M.Tech (Research), Intelligent Systems, IIT Mandi", sub),
     Paragraph("DRAFT generated from website content &mdash; replace public/cv.pdf with your final CV.", ParagraphStyle("d", parent=sub, textColor=colors.HexColor("#b45309"), fontSize=8.5))]
s += sec("Education")
s += [Paragraph("<b>M.Tech (Research), Intelligent Systems</b> &mdash; IIT Mandi (CGPA 7.72)", base),
      Paragraph("<b>B.Tech, Computer Science / Information Technology</b> &mdash; MJPRU, Bareilly", base),
      Paragraph("<b>GATE Computer Science 2024</b> &mdash; score 574", base)]
s += sec("Publications & manuscripts")
for t, st in [
  ("LOCUS: Verifying OCR by Local Optimality over Counterfactual String Graphs. <i>Journal of Innovative Image Processing</i>. Co-first author.", "Accepted"),
  ("UDP-GAT: Unsupervised OCR Verification via Data Programming and Graph Attention Networks. <i>VISAPP 2027</i>.", "Accepted"),
  ("Pixels over Priors: Debiasing Vision-Language Readers of Degraded Devanagari Words. <i>VISAPP 2027</i>. <link href=\"https://doi.org/10.5281/zenodo.25422719\">DOI</link> &middot; <link href=\"https://shikhar2004-prog.github.io/portfolio/papers/pixels-over-priors-visapp2027.pdf\">PDF</link>", "Accepted"),
  ("Right Answer, Wrong Pixels? Matched-Twin Counterfactuals for Measuring and Training Evidence Use in Vision-Language Models. <i>VISAPP 2027</i>. <link href=\"https://doi.org/10.5281/zenodo.25422712\">DOI</link> &middot; <link href=\"https://shikhar2004-prog.github.io/portfolio/papers/right-answer-wrong-pixels-visapp2027.pdf\">PDF</link>", "Accepted"),
  ("LUCID: Certified Grading of Low-Legibility Handwritten Answers with Claim-Conditioned Evidence and Levenshtein Lenses. <i>Journal of Innovative Image Processing</i>.", "Major revision"),
  ("Looks Right, Reads Wrong: Catching Real-Word Errors in Low-Resolution Hindi OCR with Graph Attention and Data Programming.", "Submitted"),
  ("Levenshtein-ball conformal prediction: distribution-free edit-distance guarantees for text recognition.", "Submitted"),
  ("Radiology report metric evaluation using label-free anchored aggregation. <i>HEALTHINF 2027</i>.", "Submitted"),
]:
    s.append(Paragraph(f"{t} <b>[{st}]</b>", b, bulletText="•"))
s += sec("Awards & recognition")
for t in ["Best Research Paper Award &mdash; AACL-IJCNLP 2025, Bhasha Workshop", "Paper Award &mdash; MBCC, IIT Mandi 2025", "PRICAI 2026 &mdash; paper acceptance", "VISAPP 2027 &mdash; three paper acceptances"]:
    s.append(Paragraph(t, b, bulletText="•"))
s += sec("Experience")
s += [Paragraph("<b>BharatGen AI</b> &mdash; Data Engineer / Data Associate (~1.5 years)", base),
      Paragraph("Python and SQL for data engineering and data processing in support of machine learning.", b, bulletText="•")]
s += sec("Skills")
s += [Paragraph("<b>Programming:</b> Python, SQL", base), Paragraph("<b>Machine learning:</b> PyTorch, deep learning, graph neural networks, computer vision", base),
      Paragraph("<b>Research:</b> experimental design, scientific writing, data programming, model evaluation", base),
      Paragraph("<b>Developing:</b> CUDA, GPU computing, quantisation, inference optimisation", base)]
SimpleDocTemplate("public/cv.pdf", pagesize=A4, leftMargin=20*mm, rightMargin=20*mm, topMargin=18*mm, bottomMargin=16*mm, title="Shikhar — CV (draft)", author="Shikhar").build(s)
