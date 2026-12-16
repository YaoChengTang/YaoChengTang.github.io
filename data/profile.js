/**
 * Structured site data for Chengtang Yao's academic homepage.
 *
 * Edit this single file to update your bio, links, news, publications,
 * experience, honors, and service. No build step is required.
 */
window.SITE_DATA = {
  profile: {
    name: "Chengtang Yao",
    // Optional: add your Chinese name if you want it displayed beside your English name.
    nativeName: "",
    subtitle: "Computer Vision & Embodied AI Researcher · [TODO: Add Current Title / Affiliation]",
    avatar: "assets/img/avatar-placeholder.svg",
    // Replace with e.g. "Beijing, China" or remove if not needed.
    avatarCaption: "[TODO: Replace avatar with assets/img/avatar.jpg]",
    authorMatchName: "Chengtang Yao",
    bio: [
      "Welcome to my academic homepage. My research focuses on <strong>3D Computer Vision</strong> (stereo matching, depth estimation, monocular geometry, and 3D perception) and <strong>Embodied AI / Vision-Language-Action (VLA) models</strong> for generalizable robotic manipulation.",
      "[TODO: Edit this paragraph with your current position, Ph.D. / institution details, advisor links, and contact note. Public publication metadata below was initialized from your arXiv, Crossref, OpenAlex, and GitHub records.]"
    ],
    researchTags: [
      "3D Computer Vision",
      "Stereo Matching & Depth Estimation",
      "Vision-Language-Action (VLA)",
      "Embodied AI & Robotics"
    ],
    socials: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=6qLtVZIAAAAJ",
        icon: "scholar"
      },
      {
        label: "GitHub",
        url: "https://github.com/YaoChengTang",
        icon: "github"
      },
      {
        label: "Hugging Face",
        url: "https://huggingface.co/AdamYao",
        icon: "hf"
      },
      {
        label: "Email",
        url: "mailto:yao.c.t.adam@gmail.com",
        icon: "email"
      },
      {
        label: "CV (PDF)",
        url: "",
        placeholder: true,
        icon: "cv"
      }
    ]
  },

  news: [
    {
      date: "2026-11",
      html: "Released <strong>CogACT2</strong>, pretraining simple Vision-Language-Action models for strong and generalizable robotic manipulation (<a href=\"https://arxiv.org/abs/2611.37948\" target=\"_blank\" rel=\"noopener\">arXiv</a>, <a href=\"https://microsoft.github.io/CogACT2\" target=\"_blank\" rel=\"noopener\">Project Page</a>)."
    },
    {
      date: "2026-08",
      html: "Released preprints on <strong>BCP</strong> (adaptive horizon policy learning), <strong>MoGe-3</strong> (monocular geometry), and <strong>Dense Metric Depth Completion</strong>."
    },
    {
      date: "2026-05",
      html: "<strong>VITRA</strong> (Scalable VLA Model Pretraining with Real-Life Human Activity Videos) appeared at <strong>ICRA 2026</strong>."
    },
    {
      date: "2025-10",
      html: "<em>Diving into the Fusion of Monocular Priors for Generalized Stereo Matching</em> was presented as an <strong>ICCV 2025 Oral</strong>, and <em>3D Visual Illusion Depth Estimation</em> was accepted to <strong>NeurIPS 2025</strong>."
    },
    {
      date: "2024-09",
      html: "<em>Temporally Consistent Stereo Matching</em> was published at <strong>ECCV 2024</strong>, and <em>Inter-Scale Similarity Guided Cost Aggregation</em> was published in <strong>IEEE TCSVT</strong>."
    }
  ],

  publicationFilters: [
    { id: "selected", label: "Selected" },
    { id: "all", label: "All" },
    { id: "vla", label: "VLA & Robotics" },
    { id: "3d", label: "3D Vision & Stereo" },
    { id: "other", label: "Other" }
  ],

  publications: [
    {
      id: "cogact2-2026",
      title: "CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation",
      authors: [
        "Yaobo Liang", "Lin Luo", "Chengtang Yao", "Zhenhua Liu", "Xi Chen",
        "Sicheng Xu", "Xingyuming Liu", "Qingwen Yang", "Huizhi Liang", "Lingyu Kong",
        "Zili Lin", "Huanshuo Dong", "Zhiyan Zhang", "Qixiu Li", "ZhiYuan Feng",
        "Yuchen Lin", "Yizhong Zhang", "Hao Chen", "Lijun Sun", "Chenren Xu",
        "Ziqing Gu", "Xin Jin", "Baining Guo", "Jiaolong Yang"
      ],
      venue: "arXiv 2026",
      shortVenue: "arXiv 2026",
      year: 2026,
      isPreprint: true,
      selected: true,
      categories: ["vla"],
      topicLabel: "VLA Pretraining",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2611.37948",
        project: "https://microsoft.github.io/CogACT2"
      },
      bibtex: `@article{liang2026cogact2,
  title   = {CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation},
  author  = {Liang, Yaobo and Luo, Lin and Yao, Chengtang and Liu, Zhenhua and Chen, Xi and Xu, Sicheng and others},
  journal = {arXiv preprint arXiv:2611.37948},
  year    = {2026}
}`
    },
    {
      id: "vitra-2026",
      title: "Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos",
      authors: [
        "Qixiu Li", "Yu Deng", "Yaobo Liang", "Lin Luo", "Lei Zhou",
        "Chengtang Yao", "Lingqi Zeng", "Zhiyuan Feng", "Huizhi Liang", "Sicheng Xu",
        "Yizhong Zhang", "Xi Chen", "Hao Chen", "Lily Sun", "Dong Chen",
        "Jiaolong Yang", "Baining Guo"
      ],
      venue: "ICRA 2026",
      shortVenue: "ICRA 2026",
      year: 2026,
      selected: true,
      categories: ["vla"],
      topicLabel: "VLA & Human Videos",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2510.21571",
        doi: "https://doi.org/10.1109/ICRA57385.2026.11697552",
        project: "https://microsoft.github.io/VITRA/"
      },
      bibtex: `@inproceedings{li2026vitra,
  title     = {Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos},
  author    = {Li, Qixiu and Deng, Yu and Liang, Yaobo and Luo, Lin and Zhou, Lei and Yao, Chengtang and others},
  booktitle = {IEEE International Conference on Robotics and Automation (ICRA)},
  year      = {2026}
}`
    },
    {
      id: "bcp-2026",
      title: "Continue or Replan? Bernoulli-Continuation Policy Learning for Adaptive Horizon Execution",
      authors: [
        "Weichen Xu", "Zhenhua Liu", "Lin Luo", "Yaobo Liang", "Chengtang Yao",
        "Qingyu Mei", "Jian Cao", "Xixin Cao", "Xing Zhang", "Jiaolong Yang", "Baining Guo"
      ],
      venue: "arXiv 2026",
      shortVenue: "arXiv 2026",
      year: 2026,
      isPreprint: true,
      selected: false,
      categories: ["vla"],
      topicLabel: "Policy Learning",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2608.03483",
        project: "https://fleetfootwork.github.io/BCP/"
      },
      bibtex: `@article{xu2026continue,
  title   = {Continue or Replan? Bernoulli-Continuation Policy Learning for Adaptive Horizon Execution},
  author  = {Xu, Weichen and Liu, Zhenhua and Luo, Lin and Liang, Yaobo and Yao, Chengtang and Mei, Qingyu and Cao, Jian and Cao, Xixin and Zhang, Xing and Yang, Jiaolong and Guo, Baining},
  journal = {arXiv preprint arXiv:2608.03483},
  year    = {2026}
}`
    },
    {
      id: "moge3-2026",
      title: "MoGe-3: Fine-Detail Monocular Geometry Estimation with Self-Guided Sparse Volumetric Refinement",
      authors: [
        "Lingyu Kong", "Ruicheng Li", "Ruicheng Wang", "Sicheng Xu",
        "Chengtang Yao", "Jianfeng Xiang", "Jiaolong Yang"
      ],
      venue: "arXiv 2026",
      shortVenue: "arXiv 2026",
      year: 2026,
      isPreprint: true,
      selected: true,
      categories: ["3d"],
      topicLabel: "Monocular Geometry",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2607.17967"
      },
      bibtex: `@article{kong2026moge3,
  title   = {MoGe-3: Fine-Detail Monocular Geometry Estimation with Self-Guided Sparse Volumetric Refinement},
  author  = {Kong, Lingyu and Li, Ruicheng and Wang, Ruicheng and Xu, Sicheng and Yao, Chengtang and Xiang, Jianfeng and Yang, Jiaolong},
  journal = {arXiv preprint arXiv:2607.17967},
  year    = {2026}
}`
    },
    {
      id: "dtof-depth-2026",
      title: "Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors",
      authors: [
        "Hakyeong Kim", "Ruicheng Wang", "Chengtang Yao", "Jiaolong Yang", "Min H. Kim"
      ],
      venue: "arXiv 2026",
      shortVenue: "arXiv 2026",
      year: 2026,
      isPreprint: true,
      selected: false,
      categories: ["3d"],
      topicLabel: "Depth Completion",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2608.04737"
      },
      bibtex: `@article{kim2026dense,
  title   = {Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors},
  author  = {Kim, Hakyeong and Wang, Ruicheng and Yao, Chengtang and Yang, Jiaolong and Kim, Min H.},
  journal = {arXiv preprint arXiv:2608.04737},
  year    = {2026}
}`
    },
    {
      id: "monocular-priors-stereo-2025",
      title: "Diving into the Fusion of Monocular Priors for Generalized Stereo Matching",
      authors: [
        "Chengtang Yao", "Lidong Yu", "Zhidan Liu", "Jiaxi Zeng", "Yuwei Wu", "Yunde Jia"
      ],
      venue: "ICCV 2025",
      shortVenue: "ICCV 2025",
      highlight: "Oral",
      year: 2025,
      selected: true,
      categories: ["3d"],
      topicLabel: "Generalized Stereo",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2505.14414",
        doi: "https://doi.org/10.1109/ICCV51701.2025.01381",
        code: "https://github.com/YaoChengTang/Diving-into-the-Fusion-of-Monocular-Priors-for-Generalized-Stereo-Matching",
        demo: "https://huggingface.co/spaces/AdamYao/Diving-into-the-Fusion-of-Monocular-Priors-for-Generalized-Stereo-Matching"
      },
      bibtex: `@inproceedings{yao2025diving,
  title     = {Diving into the Fusion of Monocular Priors for Generalized Stereo Matching},
  author    = {Yao, Chengtang and Yu, Lidong and Liu, Zhidan and Zeng, Jiaxi and Wu, Yuwei and Jia, Yunde},
  booktitle = {IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2025}
}`
    },
    {
      id: "3d-visual-illusion-2025",
      title: "3D Visual Illusion Depth Estimation",
      authors: [
        "Chengtang Yao", "Zhidan Liu", "Jiaxi Zeng", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
      ],
      venue: "NeurIPS 2025",
      shortVenue: "NeurIPS 2025",
      year: 2025,
      selected: true,
      categories: ["3d"],
      topicLabel: "3D Visual Illusion",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2505.13061",
        code: "https://github.com/YaoChengTang/3D-Visual-Illusion-Depth-Estimation",
        dataset: "https://huggingface.co/datasets/AdamYao/3D_Visual_Illusion_Depth_Estimation",
        model: "https://huggingface.co/AdamYao/3D_Visual_Illusion_Depth_Estimation"
      },
      bibtex: `@inproceedings{yao2025illusion,
  title     = {3D Visual Illusion Depth Estimation},
  author    = {Yao, Chengtang and Liu, Zhidan and Zeng, Jiaxi and Yu, Lidong and Wu, Yuwei and Jia, Yunde},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2025}
}`
    },
    {
      id: "transparent-stereo-2025",
      title: "Multi-Label Stereo Matching for Transparent Scene Depth Estimation",
      authors: [
        "Zhidan Liu", "Chengtang Yao", "Jiaxi Zeng", "Yuwei Wu", "Yunde Jia"
      ],
      venue: "arXiv 2025",
      shortVenue: "arXiv 2025",
      year: 2025,
      isPreprint: true,
      selected: false,
      categories: ["3d"],
      topicLabel: "Transparent Stereo",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2505.14008"
      },
      bibtex: `@article{liu2025multilabel,
  title   = {Multi-Label Stereo Matching for Transparent Scene Depth Estimation},
  author  = {Liu, Zhidan and Yao, Chengtang and Zeng, Jiaxi and Wu, Yuwei and Jia, Yunde},
  journal = {arXiv preprint arXiv:2505.14008},
  year    = {2025}
}`
    },
    {
      id: "temporal-stereo-2024",
      title: "Temporally Consistent Stereo Matching",
      authors: [
        "Jiaxi Zeng", "Chengtang Yao", "Yuwei Wu", "Yunde Jia"
      ],
      venue: "ECCV 2024",
      shortVenue: "ECCV 2024",
      year: 2024,
      selected: false,
      categories: ["3d"],
      topicLabel: "Video Stereo",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2407.11950",
        doi: "https://doi.org/10.1007/978-3-031-72751-1_20"
      },
      bibtex: `@inproceedings{zeng2024temporally,
  title     = {Temporally Consistent Stereo Matching},
  author    = {Zeng, Jiaxi and Yao, Chengtang and Wu, Yuwei and Jia, Yunde},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2024}
}`
    },
    {
      id: "inter-scale-tcsvt-2024",
      title: "Inter-Scale Similarity Guided Cost Aggregation for Stereo Matching",
      authors: [
        "Pengxiang Li", "Chengtang Yao", "Yunde Jia", "Yuwei Wu"
      ],
      venue: "IEEE TCSVT 2024",
      shortVenue: "TCSVT 2024",
      year: 2024,
      selected: false,
      categories: ["3d"],
      topicLabel: "Stereo Matching",
      teaser: "",
      links: {
        doi: "https://doi.org/10.1109/TCSVT.2024.3453965"
      },
      bibtex: `@article{li2024interscale,
  title   = {Inter-Scale Similarity Guided Cost Aggregation for Stereo Matching},
  author  = {Li, Pengxiang and Yao, Chengtang and Jia, Yunde and Wu, Yuwei},
  journal = {IEEE Transactions on Circuits and Systems for Video Technology},
  year    = {2024}
}`
    },
    {
      id: "sparse-3d-lane-2023",
      title: "Sparse Point Guided 3D Lane Detection",
      authors: [
        "Chengtang Yao", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
      ],
      venue: "ICCV 2023",
      shortVenue: "ICCV 2023",
      year: 2023,
      selected: true,
      categories: ["3d"],
      topicLabel: "3D Lane Detection",
      teaser: "",
      links: {
        doi: "https://doi.org/10.1109/ICCV51070.2023.00768",
        code: "https://github.com/YaoChengTang/Sparse-Point-Guided-3D-Lane-Detection"
      },
      bibtex: `@inproceedings{yao2023sparse,
  title     = {Sparse Point Guided 3D Lane Detection},
  author    = {Yao, Chengtang and Yu, Lidong and Wu, Yuwei and Jia, Yunde},
  booktitle = {IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2023}
}`
    },
    {
      id: "pcv-stereo-2023",
      title: "Parameterized Cost Volume for Stereo Matching",
      authors: [
        "Jiaxi Zeng", "Chengtang Yao", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
      ],
      venue: "ICCV 2023",
      shortVenue: "ICCV 2023",
      year: 2023,
      selected: false,
      categories: ["3d"],
      topicLabel: "Stereo Matching",
      teaser: "",
      links: {
        doi: "https://doi.org/10.1109/ICCV51070.2023.01682"
      },
      bibtex: `@inproceedings{zeng2023parameterized,
  title     = {Parameterized Cost Volume for Stereo Matching},
  author    = {Zeng, Jiaxi and Yao, Chengtang and Yu, Lidong and Wu, Yuwei and Jia, Yunde},
  booktitle = {IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2023}
}`
    },
    {
      id: "foggystereo-2022",
      title: "FoggyStereo: Stereo Matching with Fog Volume Representation",
      authors: [
        "Chengtang Yao", "Lidong Yu"
      ],
      venue: "CVPR 2022",
      shortVenue: "CVPR 2022",
      year: 2022,
      selected: true,
      categories: ["3d"],
      topicLabel: "Foggy Stereo",
      teaser: "",
      links: {
        doi: "https://doi.org/10.1109/CVPR52688.2022.01270",
        project: "https://yaochengtang.github.io/FoggyStereo-Stereo-Matching-with-Fog-Volume-Representation/",
        code: "https://github.com/YaoChengTang/FoggyStereo-Stereo-Matching-with-Fog-Volume-Representation"
      },
      bibtex: `@inproceedings{yao2022foggystereo,
  title     = {FoggyStereo: Stereo Matching with Fog Volume Representation},
  author    = {Yao, Chengtang and Yu, Lidong},
  booktitle = {IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2022}
}`
    },
    {
      id: "decnet-2021",
      title: "A Decomposition Model for Stereo Matching",
      authors: [
        "Chengtang Yao", "Yunde Jia", "Huijun Di", "Pengxiang Li", "Yuwei Wu"
      ],
      venue: "CVPR 2021",
      shortVenue: "CVPR 2021",
      year: 2021,
      selected: true,
      categories: ["3d"],
      topicLabel: "Stereo Matching",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2104.07516",
        doi: "https://doi.org/10.1109/CVPR46437.2021.00603",
        code: "https://github.com/YaoChengTang/DecNet"
      },
      bibtex: `@inproceedings{yao2021decomposition,
  title     = {A Decomposition Model for Stereo Matching},
  author    = {Yao, Chengtang and Jia, Yunde and Di, Huijun and Li, Pengxiang and Wu, Yuwei},
  booktitle = {IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2021}
}`
    },
    {
      id: "face-spoofing-tifs-2020",
      title: "Face Spoofing Detection Using Relativity Representation on Riemannian Manifold",
      authors: [
        "Chengtang Yao", "Yunde Jia", "Huijun Di", "Yuwei Wu"
      ],
      venue: "IEEE TIFS 2020",
      shortVenue: "TIFS 2020",
      year: 2020,
      selected: false,
      categories: ["other"],
      topicLabel: "Face Anti-Spoofing",
      teaser: "",
      links: {
        doi: "https://doi.org/10.1109/TIFS.2020.2998956"
      },
      bibtex: `@article{yao2020face,
  title   = {Face Spoofing Detection Using Relativity Representation on Riemannian Manifold},
  author  = {Yao, Chengtang and Jia, Yunde and Di, Huijun and Wu, Yuwei},
  journal = {IEEE Transactions on Information Forensics and Security},
  year    = {2020}
}`
    },
    {
      id: "content-aware-stereo-2020",
      title: "Content-Aware Inter-Scale Cost Aggregation for Stereo Matching",
      authors: [
        "Chengtang Yao", "Yunde Jia", "Huijun Di", "Yuwei Wu", "Lidong Yu"
      ],
      venue: "arXiv 2020",
      shortVenue: "arXiv 2020",
      year: 2020,
      isPreprint: true,
      selected: false,
      categories: ["3d"],
      topicLabel: "Stereo Matching",
      teaser: "",
      links: {
        paper: "https://arxiv.org/abs/2006.03209"
      },
      bibtex: `@article{yao2020content,
  title   = {Content-Aware Inter-Scale Cost Aggregation for Stereo Matching},
  author  = {Yao, Chengtang and Jia, Yunde and Di, Huijun and Wu, Yuwei and Yu, Lidong},
  journal = {arXiv preprint arXiv:2006.03209},
  year    = {2020}
}`
    },
    {
      id: "dkmm-imavis-2019",
      title: "Diffusion-based Kernel Matrix Model for Face Liveness Detection",
      authors: [
        "Changyong Yu", "Chengtang Yao", "Mingtao Pei", "Yunde Jia"
      ],
      venue: "IVC 2019",
      shortVenue: "IVC 2019",
      year: 2019,
      selected: false,
      categories: ["other"],
      topicLabel: "Face Liveness",
      teaser: "",
      links: {
        doi: "https://doi.org/10.1016/j.imavis.2019.06.009",
        code: "https://github.com/YaoChengTang/Diffusion-based-Kernel-Matrix-Model-DKMM-for-face-liveness-detection"
      },
      bibtex: `@article{yu2019diffusion,
  title   = {Diffusion-based Kernel Matrix Model for Face Liveness Detection},
  author  = {Yu, Changyong and Yao, Chengtang and Pei, Mingtao and Jia, Yunde},
  journal = {Image and Vision Computing},
  year    = {2019}
}`
    }
  ],

  experience: {
    education: [
      {
        org: "Beijing Institute of Technology (BIT)",
        role: "[TODO: Add Degree, Department, and Advisor]",
        period: "[TODO: Start – End]",
        placeholder: true
      }
    ],
    work: [
      {
        org: "Microsoft Research Asia (MSRA)",
        role: "[TODO: Add Role & Research Group]",
        period: "[TODO: Start – Present]",
        placeholder: true
      },
      {
        org: "NIO",
        role: "[TODO: Add Prior Role / Internship if applicable]",
        period: "[TODO: Start – End]",
        placeholder: true
      }
    ]
  },

  honorsAndService: {
    honors: [
      {
        text: "ICCV 2025 Oral Presentation — Diving into the Fusion of Monocular Priors for Generalized Stereo Matching",
        placeholder: false
      },
      {
        text: "[TODO: Add scholarships, fellowships, or competition awards]",
        placeholder: true
      }
    ],
    service: [
      {
        text: "[TODO: Add conference reviewing (e.g., CVPR, ICCV, ECCV, NeurIPS, ICRA)]",
        placeholder: true
      },
      {
        text: "[TODO: Add journal reviewing (e.g., TPAMI, IJCV, TCSVT, TIFS)]",
        placeholder: true
      }
    ]
  },

  footer: {
    owner: "Chengtang Yao",
    lastUpdated: "December 2026"
  }
};
