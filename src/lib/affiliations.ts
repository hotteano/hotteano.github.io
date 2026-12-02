export const affiliations = {
  sustech: {
    name: "Southern University of Science and Technology",
    matte: "none",
    website: "https://www.sustech.edu.cn/en/",
    logo: "/affiliations/sustech.png",
  },
  "theory-of-ai": {
    name: "Theory of AI Lab at SUSTech",
    matte: "white",
    website: "https://peteroliveto.github.io/",
    logo: "/affiliations/theory-of-ai.png",
  },
  sqlab: {
    name: "Software Quality Lab at SUSTech",
    matte: "white",
    website: "https://sqlab-sustech.github.io/",
    logo: "/affiliations/yepang-liu-lab.png",
  },
  isus: {
    name: "Lab for Intelligent Sensing and Unmanned Systems at SUSTech",
    matte: "black",
    website: "https://github.com/sustech-isus",
    logo: "/affiliations/qi-hao-lab.png",
  },
  vip: {
    name: "Visual Intelligence & Perception Lab at SUSTech",
    matte: "none",
    website: "https://huggingface.co/VIPLab",
    logo: "/affiliations/feng-zheng-lab.svg",
  },
  "uw-madison": {
    name: "University of Wisconsin–Madison",
    matte: "white",
    website: "https://www.wisc.edu/",
    logo: "/affiliations/uw-madison-seal.png",
  },
} as const;

export type AffiliationId = keyof typeof affiliations;
export const affiliationIds = Object.keys(affiliations) as [AffiliationId, ...AffiliationId[]];
