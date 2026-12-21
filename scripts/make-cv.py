"""Builds public/cv.pdf from the research résumé facts on the site.

Run from the repo root:  python3 scripts/make-cv.py
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle

INK = colors.HexColor("#111111")
GREY = colors.HexColor("#555555")
BLUE = colors.HexColor("#1f3a93")

base = ParagraphStyle("b", fontName="Helvetica", fontSize=9.2, leading=12.4, textColor=INK)
name = ParagraphStyle("name", parent=base, fontName="Helvetica-Bold", fontSize=20, leading=24, alignment=1)
contact = ParagraphStyle("contact", parent=base, fontSize=8.8, leading=12, alignment=1, textColor=GREY)
h = ParagraphStyle("h", parent=base, fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=BLUE, spaceBefore=8, spaceAfter=1)
sub = ParagraphStyle("sub", parent=base, fontName="Helvetica-Bold", fontSize=9.4, leading=12.6, spaceBefore=4, spaceAfter=1)
item = ParagraphStyle("item", parent=base, leftIndent=15, firstLineIndent=-15, spaceBefore=2.5)
bullet = ParagraphStyle("bul", parent=base, leftIndent=26, bulletIndent=15, spaceBefore=0.5)
detail = ParagraphStyle("det", parent=base, leftIndent=0, textColor=GREY, fontSize=8.8, leading=11.8)
date = ParagraphStyle("date", parent=base, fontName="Helvetica-Bold", fontSize=9.2, alignment=2)

def A(url, text):
    return f'<a href="{url}" color="#1f3a93">{text}</a>'

def sec(t):
    return [Paragraph(t.upper(), h), HRFlowable(width="100%", thickness=0.6, color=BLUE, spaceBefore=0, spaceAfter=3)]

def row(left, right):
    t = Table([[Paragraph(left, base), Paragraph(right, date)]], colWidths=[400, 110])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
                           ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    return t

def pub(text, *bullets):
    out = [Paragraph(text, item)]
    for b in bullets:
        out.append(Paragraph(b, bullet, bulletText="•"))
    return out

s = [Paragraph("Shikhar Dubey", name), Spacer(1, 2),
     Paragraph("+91-9897269039 &nbsp;·&nbsp; S24130@students.iitmandi.ac.in &nbsp;·&nbsp; "
               + A("https://linkedin.com/in/shikhar-dubey-94204b222", "LinkedIn") + " &nbsp;·&nbsp; "
               + A("https://github.com/Shikhar2004-prog", "GitHub") + " &nbsp;·&nbsp; "
               + A("https://scholar.google.com/citations?user=hbCLNJEAAAAJ", "Google Scholar"), contact),
     Spacer(1, 2)]

s += sec("Research Summary")
s += [Paragraph(
    "Ph.D. scholar at IIT Mandi working on <b>trustworthy, label-efficient verification of machine perception</b>: deciding "
    "when an OCR engine, a vision-language model or a medical-imaging model can be believed, with little or no labelled data. "
    "My work combines weak supervision, graph neural networks and counterfactual evidence, and adds statistical guarantees "
    "where possible. <b>7 papers accepted/published</b> (one <b>Best Paper Award</b>, BHASHA @ AACL-IJCNLP 2025) and "
    "<b>2 under review</b>. <b>Interests:</b> Reliable Multimodal &amp; Vision-Language Models &nbsp;·&nbsp; Document "
    "Intelligence &amp; OCR &nbsp;·&nbsp; Weak/Unsupervised Learning &nbsp;·&nbsp; Graph Neural Networks &nbsp;·&nbsp; "
    "Medical AI &nbsp;·&nbsp; Adversarial Robustness &nbsp;·&nbsp; Diffusion Models", base)]

s += sec("Education")
s += [row("IIT Mandi &nbsp;–&nbsp; <b>Ph.D., Computer Science &amp; Engineering</b> (upgraded from M.Tech (Research))", "2024 – Present"),
      Paragraph("M.Tech CGPA 7.72/10 &nbsp;·&nbsp; Coursework: Deep Learning, Adv. Deep Learning, LLMs, Generative AI, Image Processing", detail),
      Spacer(1, 3),
      row("IIT Tirupati &nbsp;–&nbsp; <b>M.Tech (Research), Computer Science &amp; Engineering</b>", "July – Dec 2024"),
      Paragraph("SGPA 8.00/10 &nbsp;·&nbsp; Coursework: Machine Learning, Industrial Data Science", detail),
      Spacer(1, 3),
      row("MJP Rohilkhand University, Bareilly &nbsp;–&nbsp; <b>B.Tech, Computer Science &amp; Information Technology</b>", "2020 – 2024"),
      Paragraph("CGPA 8.38/10 &nbsp;·&nbsp; Coursework: Data Structures &amp; Algorithms, Operating Systems, DBMS, Computer Networks", detail)]

s += sec("Publications")
s += [Paragraph("Published / Accepted", sub)]
s += pub(
    "[1] Shikhar Dubey*, S. Saxena*. “LOCUS: Verifying OCR by Local Optimality over Counterfactual String Graphs.” "
    "<i>Journal of Innovative Image Processing (JIIP)</i>, 2026. (*equal contribution) "
    + A("https://github.com/Shikhar2004-prog/LOCUS-OCR-Verification/blob/main/accepted_paper/LOCUS_accepted_paper.pdf", "Paper"),
    "Recast OCR verification as testing whether a claim is the locally optimal explanation of its image among OCR-plausible "
    "counterfactual strings, using frozen TrOCR/PARSeq evidence and a label-free pretrained relation-aware GATv2 (0.05M trainable parameters).",
    "<b>Best average macro-F1 of 0.954</b> across FUNSD, CORD, SROIE, IAM and IIIT5K with only 25 labelled words per class; beats "
    "engine confidence, voting, Florence-2 re-recognition and a 7B VLM judge on every dataset.")
s += pub(
    "[2] Shikhar Dubey et al. “Multi-Feature Graph Convolutional Network for Hindi OCR Verification.” "
    "<i>BHASHA Workshop, AACL-IJCNLP 2025</i>. <b>Best Paper Award</b> "
    + A("https://aclanthology.org/2025.bhasha-1.1/", "Paper"),
    "Multi-feature GCN for Hindi OCR post-correction verification; extended the unsupervised approach to English document datasets.")
s += pub(
    "[3] Shikhar Dubey et al. “FOCUS: Facilitating Low-Resolution OCR Confirmation with Unsupervised Systems.” "
    "<i>Mind, Brain and Consciousness Conf. (MBCC) 2025, IIT Mandi</i>. Accepted. "
    + A("https://doi.org/10.1007/978-3-032-19966-9_10", "Paper"),
    "Unsupervised ensemble verifier combining Tesseract, ResNet50 features, frontier LLMs (ChatGPT, Gemini, Claude) and "
    "human-in-the-loop adjudication for low-resolution text images.")
s += pub(
    "[4] Shikhar Dubey, N. Kumar, S. Shigwan, R. Saluja. “UDP-GAT: Unsupervised OCR Verification via Data Programming and "
    "Graph Attention Networks.” <i>VISAPP 2027</i>. Accepted. "
    + A("https://doi.org/10.5281/zenodo.25424994", "DOI") + " &nbsp;·&nbsp; "
    + A("https://zenodo.org/records/25424994/files/udp-gat-visapp2027.pdf?download=1", "PDF"),
    "Label-free graph-based verification on CORD, FUNSD and a custom 10K low-resolution (75 DPI) word set: "
    "<b>F1 0.80–0.84 vs. 0.60–0.74</b> for the best baseline.")
s += pub(
    "[5] Shikhar Dubey. “Pixels over Priors: Debiasing Vision-Language Readers of Degraded Devanagari Words” (PoP). "
    "<i>VISAPP 2027</i>. Accepted. "
    + A("https://doi.org/10.5281/zenodo.25422719", "DOI") + " &nbsp;·&nbsp; "
    + A("https://shikhar2004-prog.github.io/portfolio/papers/pixels-over-priors-visapp2027.pdf", "PDF"),
    "Four-expert log-linear rescorer fitted on just 600 labelled words, with no reader fine-tuning: word error "
    "<b>39.2% to 24.4%</b> across five degradation levels.")
s += pub(
    "[6] Shikhar Dubey. “Right Answer, Wrong Pixels? Matched-Twin Counterfactuals for Measuring and Training Evidence Use in "
    "Vision-Language Models.” <i>VISAPP 2027</i>. Accepted. "
    + A("https://doi.org/10.5281/zenodo.25422712", "DOI") + " &nbsp;·&nbsp; "
    + A("https://shikhar2004-prog.github.io/portfolio/papers/right-answer-wrong-pixels-visapp2027.pdf", "PDF"),
    "Matched-twin masks with a difference-in-differences estimator; new metric (ECA) and MATCH training objective. Across 11 "
    "open VLMs on GQA and POPE, <b>fewer than half of correct answers actually depend on the visual evidence</b>.")
s += pub(
    "[7] Shikhar Dubey, V. Rishiwal. “Learning Whom to Trust: Label-Free Anchored Aggregation of Radiology Report Metrics.” "
    "<i>HEALTHINF 2027</i>. Accepted. "
    + A("https://doi.org/10.5281/zenodo.25469860", "DOI") + " &nbsp;·&nbsp; "
    + A("https://zenodo.org/records/25469860/files/learning-whom-to-trust-healthinf2027.pdf?download=1", "PDF"),
    "Anchored three-factor Gaussian-copula label model over 31 report scorers separates clinical quality, error counts "
    "and surface similarity: <b>Kendall’s tau 0.534 on RadEvalExpert with zero labels</b> "
    "(standard label models: -0.007), matching supervised regression.")

s += [Paragraph("Under Review / Submitted", sub)]
s += pub(
    "[S1] Shikhar Dubey. “Certified Grading of Low-Legibility Handwritten Answers with Claim-Conditioned Evidence and "
    "Levenshtein Lenses” (LUCID). <i>Int. J. Document Analysis and Recognition (IJDAR)</i>, 2026.",
    "Accept/reject/defer grader that <b>certifies the probability of a wrong mark stays below a chosen risk level</b>; grades "
    "91.7% of answers automatically at 1% risk vs. 73.4% for the strongest baseline, with no incorrect answers needed for calibration.")
s += pub(
    "[S2] Shikhar Dubey. “Looks Right, Reads Wrong: Catching Real-Word Errors in Low-Resolution Hindi OCR with Graph "
    "Attention and Data Programming.” <i>IET Image Processing</i>, 2026.",
    "Shaping-aware Devanagari verifier (53 labelling functions + probabilistic graphical model + GATv2, trained jointly): "
    "catches <b>84% of real-word errors with zero labels</b>; F1 0.965 fully supervised on Mozhi-Hindi.")

s += sec("Research Experience")
s += [row("<b>BharatGen Project, IIT Mandi</b> – Project Associate", "Feb 2025 – Apr 2026"),
      Paragraph("Led design of the FOCUS pipeline (unsupervised OCR verification with a multi-LLM ensemble) and benchmarked frontier "
                "LLMs on low-resolution text-image verification, measuring consistency, hallucination rate and ensemble calibration gains.",
                bullet, bulletText="•"),
      Paragraph("Extended a multi-feature GCN from Hindi to English OCR post-correction without supervision, yielding the BHASHA "
                "Best Paper Award.", bullet, bulletText="•")]

s += sec("Selected Projects")
s += [row("<b>DiffPure-Reg: Robust Medical Regression via Diffusion-Based Purification</b>", "IIT Mandi"),
      Paragraph("Exposed a vulnerability: a ResNet50 age regressor on NIH Chest X-rays (112,120 images) goes from 4.90 yr MAE "
                "clean to 56.67 yr under PGD (eps = 8/255).", bullet, bulletText="•"),
      Paragraph("Proposed, to our knowledge, the first plug-and-play diffusion purification pipeline for medical regression: "
                "<b>64% lower adversarial MAE</b> (56.67 to 20.05 yr) within 0.28 yr of clean accuracy, beating PGD-7 adversarial "
                "training (4.06 yr clean cost). Introduced a clinically grounded <b>± 5 yr</b> acceptability metric.",
                bullet, bulletText="•"),
      Spacer(1, 2),
      row("<b>Interpretable Cervical Spine Fracture Detection (ViT, CT)</b>", "IIT Mandi"),
      Paragraph("ViT-Base/16 pipeline on a small dataset (466/133/66 split) reaching 98.6% test accuracy and 0.986 F1; Attention "
                "Rollout heatmaps for clinician-interpretable second opinions.", bullet, bulletText="•"),
      Spacer(1, 2),
      row("<b>Renal Tumor Detection with Vision Transformers</b>", "Independent Research"),
      Paragraph("End-to-end ViT pipeline (PyTorch, OpenCV) targeting small-lesion detection from CT versus CNN baselines.",
                bullet, bulletText="•")]

s += sec("Honors, Talks & Skills")
for t in [
    "<b>Best Paper Award</b>, BHASHA Workshop, AACL-IJCNLP 2025 (presented to an international NLP audience); "
    "<b>Research Paper Award</b>, MBCC 2025, IIT Mandi (presented); <b>Workshop Speaker</b>, ICVGIP (OCR verification and document intelligence).",
    "Competitive programming: <b>CodeChef 4-Star</b>, Global Rank 9 in a Starter Contest; LeetCode 1711 (Top 11%); 500+ problems "
    "solved. National Science Olympiad City Rank 1.",
    "<b>Languages:</b> Python, C, C++, R &nbsp;&nbsp;<b>ML:</b> PyTorch, Hugging Face Transformers, scikit-learn, torchvision",
    "<b>Methods:</b> Vision Transformers, GNNs, Diffusion Models, LLMs/VLMs, Weak Supervision, Adversarial ML, Statistical Calibration",
    "<b>Tools:</b> OpenCV, Tesseract, NumPy, Pandas, Git, LaTeX",
]:
    s.append(Paragraph(t, bullet, bulletText="•"))

doc = SimpleDocTemplate("public/cv.pdf", pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm,
                        topMargin=13 * mm, bottomMargin=12 * mm,
                        title="Shikhar Dubey — Research Resume", author="Shikhar Dubey", pageCompression=1)
doc.build(s)
