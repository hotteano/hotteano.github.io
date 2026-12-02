---
title: "From Spatial to Spectral: An Efficient, Frequency-Guided Feature Representation Learner for Small Object Detection"
summary: "DERNet preserves high-frequency image details that help detectors locate objects only a few pixels wide."
authors:
  - Yuhan Rui
  - Shihan Qiao
  - Yibin Lou
  - Mingxi Yu
  - Yutong Wan
  - Yanqiao Chen
  - Dongsheng Hou
  - Zhen Cao
  - Athena Zhuoming Zhong
  - Qi Hao
authorNote: "The first four authors contributed equally. Yuhan Rui and Qi Hao are the corresponding authors."
affiliations:
  - author: Yuhan Rui
    organization: sustech
    role: Corresponding author
  - author: Qi Hao
    organization: isus
    role: Corresponding author
citationYear: 2026
company: "Southern University of Science and Technology"
role: "Co-author"
dateStart: "02/24/2026"
dateEnd: "06/01/2026"
status: "Preprint"
paperURL: "https://arxiv.org/abs/2606.23825"
contribution: "Model Design & Experiments"
tags:
  - Computer Vision
  - Small-Target Recognition
  - Object Detection
---

An object only a few pixels wide can lose its outline when a detector downsamples an image. We designed three lightweight modules that separate image features by frequency, enhance the fine details that indicate object boundaries, and use those details to predict bounding boxes. The approach improved detection across four benchmarks and worked with both convolutional networks and transformers. Our DERNet models outperformed their YOLOv11 counterparts with roughly one-sixth as many parameters.
