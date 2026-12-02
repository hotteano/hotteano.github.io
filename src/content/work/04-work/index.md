---
title: "Generalization Bounds for Geometric Semantic Genetic Programming with Block Mutations on k-CNF Formulas"
summary: "We identify k-CNF formulas on which single-base certification fails, then prove that a rule that checks progress on each training example can learn them in polynomial time for fixed k."
authors:
  - Yanqiao Chen
  - Mingxuan Yin
  - Pietro S. Oliveto
authorNote: "Yanqiao Chen and Mingxuan Yin contributed equally. Pietro S. Oliveto is the corresponding author."
affiliations:
  - author: Yanqiao Chen
    organization: sustech
    role: Author
  - author: Pietro S. Oliveto
    organization: theory-of-ai
    role: Corresponding author
citationYear: 2027
featured: true
company: "SUSTech Theory of AI Lab"
role: "Co-First Author"
dateStart: "03/01/2026"
dateEnd: "Present"
status: "Accepted"
venue: "AAAI 2027 Main Technical Track"
contribution: "Runtime Analysis & Proofs"
tags:
  - Genetic Programming
  - Randomised Search Heuristics
  - Runtime Analysis
  - Theoretical Computer Science
---

Under the uniform distribution, earlier analyses showed that block-mutation geometric semantic genetic programming can learn functions of a constant number of variables and conjunctions or disjunctions of any size. We ask whether those guarantees extend to $k$-CNF formulas, where each clause contains at most $k$ literals.

We construct a family of formulas on which algorithms that certify their final behavior using a single active base fail to generalize. This includes the base-resetting and long-period independent-base interpretations underlying the earlier PVBM and LPVBM guarantees. We then introduce a strict point-to-point acceptance rule that keeps progress approximately monotonic on each training example. For fixed $k$ and mutation blocks of size $|B| = k$, we prove that this rule learns any $k$-CNF formula to any desired inverse-polynomial generalization error in polynomial time. Experiments at practical problem sizes support the analysis.
