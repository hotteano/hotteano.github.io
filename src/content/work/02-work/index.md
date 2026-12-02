---
title: "BCPPO: Bachelier-Inspired Constrained Proximal Policy Optimization for Tail-Risk-Aware Safe Reinforcement Learning"
summary: "BCPPO penalizes policy updates when several predictors disagree about the cost of an action."
authors:
  - Dongsheng Hou
  - Yanqiao Chen
  - Yuhan Rui
authorNote: "All three authors contributed equally."
affiliations:
  - author: Yanqiao Chen
    organization: sustech
    role: Author
citationYear: 2026
featured: true
company: "Individual Researcher"
role: "Co-First Author"
dateStart: "01/08/2026"
dateEnd: "09/01/2026"
status: "Preprint"
paperURL: "https://arxiv.org/abs/2608.30283"
contribution: "Algorithm Design & Analysis"
tags:
  - Reinforcement Learning
  - Safety RL
  - Tail Risk Estimation
  - Risk-Sensitive RL
  - Empirical Study
---

An agent can meet an average cost budget and still incur large costs on rare occasions. BCPPO trains several networks to predict costs and uses a Bachelier formula to turn disagreement among them into a penalty during policy updates. Only the policy network is needed at deployment. Across 175 runs, none of the comparison methods achieved both a higher mean return and a lower mean conditional value at risk on any of the tasks.
