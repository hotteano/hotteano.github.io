---
title: "PermVLA: Factorization Order as a Regularizer for VLA Learning"
summary: "Varying the order in which a robot policy learns to predict actions lets it learn more from each expert demonstration."
authors:
  - Yanqiao Chen
  - Yuhan Rui
  - Dongsheng Hou
  - Zijie Nie
  - Yutong Wan
  - Qi Hao
authorNote: "Yanqiao Chen, Yuhan Rui, and Dongsheng Hou contributed equally."
citationYear: 2026
featured: true
company: "Southern University of Science and Technology"
role: "Co-first Author"
dateStart: "07/01/2026"
dateEnd: "09/24/2026"
status: "Preprint"
paperURL: "https://arxiv.org/abs/2610.04659"
contribution: "Method Design & Analysis"
tags:
  - Vision-Language-Action Models
  - Robot Learning
  - Regularization
  - Imitation Learning
---

Vision-language-action policies usually learn to predict each action from the actions that precede it. In PermVLA, we keep the opening steps of an expert action sequence in order and vary which later actions the policy sees first. Each demonstration then supplies several prediction tasks for the same policy. At deployment, it predicts and executes actions chronologically. The approach improved task success on LIBERO, LIBERO-Plus, and CALVIN, and made the estimated likelihood of an action sequence more consistent across training orders.
