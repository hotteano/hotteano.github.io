---
title: "When Rerankers Work Together: Better and Faster Reranking without Joint Training"
summary: "Shortlisting passages with a lightweight scorer can speed up reranking and improve question-answering accuracy."
authors:
  - Yanqiao Chen
  - Dongsheng Hou
  - Yuhan Rui
authorNote: "All three authors contributed equally. Yanqiao Chen is the corresponding author."
affiliations:
  - author: Yanqiao Chen
    organization: sustech
    role: Corresponding author
citationYear: 2026
company: "Individual Researcher"
role: "Co-First Author"
dateStart: "01/08/2026"
dateEnd: "05/15/2026"
status: "Preprint"
paperURL: "https://arxiv.org/abs/2611.33844"
tags:
  - Context Engineering
  - Large Language Models
  - Retrieval, Reranking and Pruning
  - Empirical Study
---

We test how independently trained rerankers work together in retrieval-augmented question answering. Two lightweight scorers use cached passage representations to shortlist evidence for a more expensive reranker. On NoLiMa 32K with Gemma as the reader, adding this first pass raised answer accuracy by 4.02–9.43 percentage points and sped up pruning by a factor of 1.57–1.88. Removing each stage in turn revealed that a cascade can beat its final reranker while still trailing its first stage alone.
