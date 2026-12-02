---
title: "Shapley Context Pruning: Coalition-Aware Training for Lightweight Semantic Reranking"
summary: "We rank sentences by how much evidence each adds when read alongside other sentences."
authors:
  - Yanqiao Chen
  - Dongsheng Hou
  - Yuhan Rui
  - Zhen Cao
  - Yepang Liu
authorNote: "In the arXiv version, the first three authors contributed equally and Yepang Liu is the corresponding author."
affiliations:
  - author: Yanqiao Chen
    organization: sustech
    role: Author
  - author: Yepang Liu
    organization: sqlab
    role: Corresponding author
citationYear: 2026
featured: true
company: "Individual Researcher"
role: "Co-First Author"
contribution: "Problem Formulation & Empirical Design"
dateStart: "01/08/2026"
dateEnd: "05/15/2026"
status: "Preprint"
paperURL: "https://arxiv.org/abs/2607.16209"
tags:
  - Context Engineering
  - Large Language Models
  - Retrieval, Reranking and Pruning
  - Empirical Study
---

For retrieval-augmented question answering, we treat sentences as players in a cooperative game. A lightweight Deep Sets model scores groups of sentences regardless of their order. By sampling groups, we estimate how much each sentence adds to the evidence and use that estimate to prune the context. We derive sampling bounds for preserving the highest-ranked candidates. In experiments, the model ranked evidence more accurately than the comparison methods on MuSiQue, 2WikiMultiHopQA, and FEVER, as measured by ranking AUC.

The linked arXiv version is titled *Shapley Context Pruning: A Cooperative Game Perspective for Context Reranking and Pruning*.
