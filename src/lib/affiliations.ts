export const affiliations = {
  sustech: {
    name: "Southern University of Science and Technology",
    label: "SUSTech",
    website: "https://www.sustech.edu.cn/en/",
    logo: "/affiliations/sustech.png",
  },
  "theory-of-ai": {
    name: "Theory of AI Lab at SUSTech",
    label: "Theory of AI Lab",
    website: "https://peteroliveto.github.io/",
    logo: "/affiliations/theory-of-ai.png",
  },
  sqlab: {
    name: "Software Quality Lab at SUSTech",
    label: "SQLab",
    website: "https://sqlab-sustech.github.io/",
    logo: "/affiliations/yepang-liu-lab.png",
  },
  isus: {
    name: "Lab for Intelligent Sensing and Unmanned Systems at SUSTech",
    label: "ISUS Lab",
    website: "https://github.com/sustech-isus",
    logo: "/affiliations/qi-hao-lab.png",
  },
  vip: {
    name: "Visual Intelligence & Perception Lab at SUSTech",
    label: "",
    website: "https://huggingface.co/VIPLab",
    logo: "/affiliations/feng-zheng-lab.svg",
  },
  "uw-madison": {
    name: "University of Wisconsin–Madison",
    label: "UW–Madison",
    website: "https://www.wisc.edu/",
    logo: "/affiliations/uw-madison-seal.png",
  },
};

export type AffiliationId = keyof typeof affiliations;
export const affiliationIds = Object.keys(affiliations) as [AffiliationId, ...AffiliationId[]];
