window.siteData = {
  name: "Hongyang Zhang",
  nameZh: "\u7ae0\u5f18\u9633",
  role: "PhD student in Computer Information and Engineering",
  affiliation: "The Chinese University of Hong Kong, Shenzhen",
  previousAffiliation: "",
  location: "Shenzhen, China",
  email: "hongyangzhang1@link.cuhk.edu.cn",
  avatarText: "HZ",
  avatarImage: "images/hongyang-zhang.webp",
  lastUpdated: "December 17, 2026",
  interests: [
    "Visual-Language Navigation",
    "Multi-modal Perception & Reasoning",
    "Cross-View Visual Understanding"
  ],
  links: [
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=35tLJkoAAAAJ&hl=en" },
    { label: "GitHub", href: "https://github.com/HRT00" },
    { label: "X", text: "@hyzhang2000", href: "https://x.com/hyzhang2000" },
    { label: "Email", href: "mailto:hongyangzhang1@link.cuhk.edu.cn" }
  ],
  about: [
    "👋 Welcome to my academic homepage! I am a second-year PhD student at The Chinese University of Hong Kong, Shenzhen (CUHK-Shenzhen), studying in <a href=\"https://mypage.cuhk.edu.cn/academics/simonpun/index.html\"><strong>Laboratory of Sensing and Communication for Smart Cities</strong></a>, where I'm fortunate to be advised by <a href=\"https://scholar.google.com/citations?user=h82gvswAAAAJ&hl=en&oi=ao\"><strong>Prof. Man-On Pun</strong></a>. I used to visit <a href=\"https://mmlab.ie.cuhk.edu.hk/\"><strong>MMLab@CUHK</strong></a> with <a href=\"https://scholar.google.com/citations?user=BN2Ze-QAAAAJ&hl=en\"><strong>Prof. Hongsheng Li</strong></a> at the Shatin campus, Hong Kong (Summer 2026).",
    " Previously, I was a Master student at Xiamen University (XMU) with <a href=\"https://xmu-smartdsp.github.io/\"><strong>SmartDSP</strong></a>, supervised by <a href=\"https://scholar.google.com/citations?user=FN2F7ZYAAAAJ&hl=en\"><strong>Prof. Xinghao Ding</strong></a>. I also conducted a research internship about Smart City@Terminus in 2024, collaborating with <a href=\"https://scholar.google.com/citations?user=6G-l4o0AAAAJ&hl=en&oi=ao\"><strong>Prof. Xian-Sheng Hua</strong></a> (IEEE Fellow).",
  ],
  publications: [
    {
      image: "images/publications/geocore-motivation.png",
      imageLayout: "large-thumbnail",
      imageAlt: "GeoCore motivation and overview, illustrating how scene semantics and regional structure support cross-view retrieval",
      topics: ["Sufficient Invariant Learning", "Cross-View Geo-Localization"],
      title: "Beyond Invariance: Learning the Geographic Core for Generalizable Cross-View Geo-Localization",
      authors: "Hongyang Zhang, Maonan Wang, Hongrui Yin, Ziyi Wang, Man On Pun",
      venue: "ICLR 2027 (Accepted, CCF-A)",
      year: "2027",
      type: "Conference",
      selected: true,
      description: "GeoCore combines scene semantics with regional structure to distinguish visually similar places and improve generalization in cross-view geo-localization.",
      link: "https://openreview.net/pdf?id=2VbuAtyijM"
    },
    {
      image: "images/publications/gear-framework.png",
      imageLayout: "large-thumbnail",
      imageAlt: "GEAR framework: multi-modal reasoning, uncertainty-guided evidence aggregation, and agentic reranking",
      topics: ["Agentic Workflow", "Cross-View Geo-Localization"],
      title: "Uncertainty-Guided Geo-Evidence Agentic Reranking for Ground-to-Satellite Geo-Localization with Limited Field of View",
      authors: "Hongyang Zhang, Hongrui Yin, Maonan Wang, Ziyi Wang, Man On Pun",
      venue: "AAAI 2027 (Accepted, CCF-A)",
      year: "2027",
      type: "Conference",
      selected: true,
      description: "GEAR is a training-free Agentic Reranking framework that combines uncertainty-guided evidence fusion with vision-language agent reasoning for robust ground-to-satellite geo-localization under limited fields of view."
    },
    {
      image: "images/publications/geolink-poster.webp",
      imageAlt: "GeoLink poster",
      topics: ["3D Modeling", "Cross-View Geo-Localization"],
      title: "GeoLink: A 3D-aware Framework to Improve Generalization for Cross-view Geo-localization",
      authors: "Hongyang Zhang, Yinhao Liu, Haitao Zhang, Zhongyi Wen, Zhenyu Kuang, Shuxian Liang, Xian-sheng Hua",
      venue: "ACMMM 2026 (Accepted, CCF-A)",
      year: "2026",
      type: "Conference",
      selected: true,
      description: "Scene-level 3D structure guides cross-view representation learning while preserving a 2D-only inference pipeline.",
      link: "https://arxiv.org/abs/2604.13183",
      code: "https://github.com/HRT00/GeoLink",
      project: "https://hrt00.github.io/GeoLink/"
    },
    {
      image: "images/publications/infogeo-poster.webp",
      thumbnailImage: "images/publications/infogeo-poster-thumbnail.webp",
      imageAlt: "InfoGeo poster",
      topics: ["Object-Centric Learning", "Cross-View Geo-Localization"],
      title: "InfoGeo: Information-Theoretic Object-Centric Learning for Cross-View Generalizable UAV Geo-Localization",
      authors: "Hongyang Zhang, Maonan Wang, Ziyao Wang, Hongrui Yin, Man-On Pun",
      venue: "ICML 2026 (Accepted, CCF-A)",
      year: "2026",
      type: "Conference",
      link: "https://openreview.net/pdf?id=v6xrfEjNQv",
      code: "https://github.com/HRT00/Official_InfoGeo",
      project: "https://hrt00.github.io/Official_InfoGeo/",
      selected: true,
      description: "An information-theoretic object-centric framework for cross-view UAV geo-localization, designed to improve robustness and generalization across regions, viewpoints, and weather conditions."
    },
    // {
    //   title: "BEVGeo: Unified 3D-Aware UAV-based Unsupervised Geo-localization via BEV Semantic Consistency",
    //   authors: "Hongyang Zhang, Hongrui Yin, Maonan Wang, Ziyao Wang, Ziyi Wang, Xianpin Ma, Man-On Pun",
    //   venue: "Under Review",
    //   year: "2026",
    //   type: "Journal",
    //   selected: true,
    //   description: ""
    // },
    {
      image: "images/publications/mikecoco-framework.webp",
      imageAlt: "Mikecoco method framework",
      topic: "Generalizable Vehicle ReID",
      title: "Unity in Diversity: Multi-expert Knowledge Confrontation and Collaboration for Generalizable Vehicle Re-identification",
      authors: "Zhenyu Kuang, Hongyang Zhang, Xiaosong Li, Xiaoqi Cheng, Yinhao Liu, Haishu Tan",
      venue: "IEEE Transactions on Image Processing 2026 (Accepted, CCF-A)",
      year: "2026",
      type: "Journal",
      selected: true,
      description: "A multi-expert knowledge confrontation and collaboration framework for generalizable vehicle re-identification.",
      link: "https://arxiv.org/abs/2407.07351"
    },
    {
      topic: "Radar Signal Recognition",
      title: "Position-Aware Self-Supervised Representation Learning For Cross-Mode Radar Signal Recognition",
      authors: "Hongyang Zhang, Haitao Zhang, Yinhao Liu, Kunjie Lin, Yue Huang, Xinghao Ding",
      venue: "ICASSP 2026 (Accepted, CCF-B)",
      year: "2026",
      type: "Conference",
      selected: true,
      link: "https://arxiv.org/pdf/2602.11196"
    },
    {
      title: "RFLM: An RF Language Model for Instruction-Conditioned RF Processing",
      authors: "Zhongyi Wen, Changjian Yang, Hongyang Zhang, Yatong Wang, Huaizong Shao, Shafei Wang",
      venue: "IEEE Transactions on Mobile Computing 2026 (Accepted, CCF-A)",
      year: "2026",
      type: "Journal",
      selected: true,
      description: ""
    },
    // {
    //   title: "PRADA: Prompt-guided Representation Alignment and Dynamic Adaptation for Time Series Forecasting",
    //   authors: "Yinhao Liu, Zhenyu Kuang, Hongyang Zhang, Chen Li, Feifei Li, Xinghao Ding",
    //   venue: "Knowledge-Based Systems 2025 (Accepted, JCR-Q1)",
    //   year: "2025",
    //   type: "Journal",
    //   selected: true,
    //   description: "A prompt-guided representation alignment and dynamic adaption framework for time series forecasting."
    // },
    {
      title: "AIVR-Net: Attribute-based invariant visual representation learning for vehicle re-identification",
      authors: "Hongyang Zhang, Zhenyu Kuang, Lidong Cheng, Yinhao Liu, Xinghao Ding, Yue Huang",
      venue: "Knowledge-Based Systems 2024 (Accepted, JCR-Q1)",
      year: "2024",
      type: "Journal",
      selected: true
    }
  ],
  news: [
    { date: "2026-12", icon: "🎉", text: "[GeoCore](https://openreview.net/pdf?id=2VbuAtyijM) (Generalizable Cross-View Geo-Localization) was accepted by [ICLR 2027](https://iclr.cc/Conferences/2027)." },
    { date: "2026-12", icon: "🎉", text: "Four papers were accepted by [AAAI 2027](https://aaai.org/conference/aaai/aaai-27/), including two papers (RSGeo and GEAR) on Cross-View Geo-Localization." },
    {date: "2026-09", icon: "🚀", text: "We have released a [&nbsp;Repository](https://github.com/ISChenawei/Awesome-Cross-View-Geo-localization) about Awesome Cross-View Geo-Localization"},
    { date: "2026-08", icon: "🎊", text: "One paper about Generalizable Vehicle ReID was accepted by IEEE TIP journal." },
    { date: "2026-07", icon: "🎊", text: "Two papers about LLM4Radar were accepted by IEEE TMC and TAES journals." },
    { date: "2026-07", icon: "🎉", text: "GeoLink (UAV Cross-View Geo-Localization) was accepted by [ACMMM 2026](https://2026.acmmm.org/)." },
    { date: "2026-06", icon: "🎊", text: "One paper about Cloud Removal was accepted by [ECCV 2026](https://eccv.ecva.net/Conferences/2026)." },
    { date: "2026-05", icon: "🎉", text: "InfoGeo (UAV Cross-View Geo-Localization) was accepted by [ICML 2026](https://icml.cc/Conferences/2026)." },
    { date: "2026-03", icon: "🎊", text: "One paper about Satellite Segmentation was accepted by [CVPR Findings 2026](https://cvpr.thecvf.com/Conferences/2026)." },
    { date: "2026-01", icon: "🎉", text: "RadarPos (Machine Learning for Radar Signal) was accepted by [ICASSP 2026](https://2026.ieeeicassp.org/)." },
    { date: "2025-09", icon: "🏆", text: "Winning 3rd place in the 7th Large-Scale Video Object Segmentation Challenge, VOS Track ([ICCV 2025](https://iccv.thecvf.com/Conferences/2025))." },
    // { date: "2024-01", icon: "🔥", text: "AIVR-Net (Vehicle Re-identification) was accepted by Knowledge-Based Systems." }
  ],
  honors: [
    "<strong>Fellowship from Shenzhen Universiade International Scholarship Foundation, 2026</strong>",
    "<strong>Funding from CDMP Research and Innovation Scheme for CUHK and CUHK(SZ), 2026</strong>",
    "<strong>3rd Place in the 7th Large-Scale Video Object Segmentation Challenge, ICCV'2025 (Top 3 out of 20+ teams)</strong>",
    "<strong>Outstanding Postgraduate Student, Xiamen University, 2025</strong>",
    "<strong>Merit Student, Xiamen University, 2025</strong>",
    "<strong>National Scholarship for Postgraduate Student, 2024 (Top 2 out of 60+ students)</strong>",
    "<strong>Merit Student, Xiamen University, 2023</strong>"
  ],
  service: [
    "Conference Reviewer: AAAI, ACMMM, CVPR, ICLR",
    "Journal Reviewer: IEEE TNNLS, IEEE/CAA JAS, IEEE TII, IEEE TAES, IEEE J-STARS, Pattern Recognition, Pattern Recognition Letters."
  ],
  cv: [
    {
      label: "",
      text: "Python, MATLAB, PyTorch, LaTeX\nEnglish (IELTS 6.5; CET-4 587; CET-6 522), Mandarin (Native), Hakka (Native), Hokkien (Beginner)"
    }
  ],
  visitorMapHtml: '<a href="https://www.visitordots.com/details/vd_iQqdy-74W_tKhDWHSmEwPy7K" aria-label="View visitor locations and statistics"><img src="https://map.visitordots.com/vmap/174858890885468.png" referrerpolicy="origin" alt="World map of visitor locations" style="display:block;width:100%;max-width:280px;height:auto;border:0"></a>',
  visitorMapPlaceholder:
    "To enable a live global visitor map on GitHub Pages, paste your widget embed code here after creating one with a service such as <a href=\"https://clustrmaps.com/\" target=\"_blank\" rel=\"noreferrer\">ClustrMaps</a> or <a href=\"https://www.flagcounter.com/\" target=\"_blank\" rel=\"noreferrer\">Flag Counter</a> for https://hrt00.github.io/hyzhang.github.io/."
};
