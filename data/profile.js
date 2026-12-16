/**
 * Single source of truth for Chengtang Yao's personal academic homepage.
 *
 * Design principle:
 * - Zero placeholder scars: optional fields (portrait, internship
 *   dates/details, paper teasers) automatically appear when populated and omit
 *   cleanly when left empty.
 * - Pure JS object so index.html works identically via file://, local HTTP,
 *   or GitHub Pages with zero build step.
 */
window.SITE_DATA = {
  profile: {
    name: "Chengtang Yao",
    role: "Researcher · Microsoft Research Asia (MSRA)",
    authorMatchName: "Chengtang Yao",
    // Set to e.g. "assets/img/avatar.jpg" when ready; when empty, a subtle spatial-geometry motif renders cleanly.
    portrait: "",
    portraitCaption: "",
    thesis:
      "I work on <strong>3D vision</strong>, <strong>spatial intelligence</strong>, and <strong>embodied AI</strong> — connecting geometric scene perception with generalizable robotic manipulation.",
    bio: [
      "I am currently a Researcher at Microsoft Research Asia (MSRA). Prior to joining MSRA, I received my Ph.D. from the Beijing Institute of Technology (BIT) in 2025, advised by Prof. Yunde Jia, where I also earned my B.Eng. (2018) and M.Eng. (2021) degrees.",
      "During my Ph.D., I gained extensive industry research experience in 3D object detection and end-to-end autonomous driving through research internships at NIO, DeepRoute.ai, and Horizon Robotics."
    ],
    links: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=6qLtVZIAAAAJ"
      },
      {
        label: "GitHub",
        url: "https://github.com/YaoChengTang"
      },
      {
        label: "Hugging Face",
        url: "https://huggingface.co/AdamYao"
      },
      {
        label: "Email",
        url: "mailto:yao.c.t.adam@gmail.com"
      }
    ]
  },

  // 01 / Research & Industry Experience
  experience: [
    {
      period: "Present",
      location: "Beijing",
      organization: "Microsoft Research Asia (MSRA)",
      role: "Researcher",
      summary:
        "Conducting research on 3D vision, spatial intelligence, and embodied AI, spanning Vision-Language-Action (VLA) foundation models for robotic manipulation and fine-detail monocular 3D geometry estimation.",
      highlights: [
        "Embodied AI & VLA Pretraining: scaling generalizable robotic manipulation policies from robot trajectories and human activity videos (CogACT2, VITRA).",
        "3D Vision & Spatial Intelligence: advancing fine-detail monocular geometry and metric depth estimation (MoGe-3)."
      ]
    },
    {
      period: "During Ph.D.",
      location: "Industry Internships",
      organization: "Autonomous Driving Research Internships",
      role: "Research Intern",
      summary:
        "Gained extensive industry research experience across leading autonomous driving teams, focusing on 3D object detection, 3D lane & depth perception, and end-to-end autonomous driving.",
      // Optional per-company fields (`period`, `focus`, `note`) expand automatically when populated.
      internships: [
        {
          organization: "NIO",
          role: "Research Intern",
          period: "",
          note: "3D perception and stereo / depth modeling for autonomous driving."
        },
        {
          organization: "DeepRoute.ai",
          role: "Research Intern",
          period: "",
          note: "3D object detection and end-to-end autonomous driving research."
        },
        {
          organization: "Horizon Robotics",
          role: "Research Intern",
          period: "",
          note: "3D object detection and end-to-end autonomous driving research."
        }
      ]
    }
  ],

  // 02 / Selected Publications (Curated 8 representative works; full bibliography via Google Scholar)
  scholarUrl: "https://scholar.google.com/citations?user=6qLtVZIAAAAJ",
  scholarLinkLabel: "Full list on Google Scholar",

  publicationGroups: [
    {
      title: "Embodied AI & Vision-Language-Action",
      papers: [
        {
          id: "cogact2-2026",
          venue: "arXiv 2026",
          isPreprint: true,
          title:
            "CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation",
          authors: [
            "Yaobo Liang", "Lin Luo", "Chengtang Yao", "Zhenhua Liu", "Xi Chen",
            "Sicheng Xu", "Xingyuming Liu", "Qingwen Yang", "Huizhi Liang", "Lingyu Kong",
            "Zili Lin", "Huanshuo Dong", "Zhiyan Zhang", "Qixiu Li", "ZhiYuan Feng",
            "Yuchen Lin", "Yizhong Zhang", "Hao Chen", "Lijun Sun", "Chenren Xu",
            "Ziqing Gu", "Xin Jin", "Baining Guo", "Jiaolong Yang"
          ],
          takeaway:
            "Pretraining simple, scalable VLA architectures for strong generalization across robotic manipulation tasks.",
          teaser: "",
          links: {
            project: "https://microsoft.github.io/CogACT2",
            paper: "https://arxiv.org/abs/2611.37948"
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
          venue: "ICRA 2026",
          title:
            "Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos",
          authors: [
            "Qixiu Li", "Yu Deng", "Yaobo Liang", "Lin Luo", "Lei Zhou",
            "Chengtang Yao", "Lingqi Zeng", "Zhiyuan Feng", "Huizhi Liang", "Sicheng Xu",
            "Yizhong Zhang", "Xi Chen", "Hao Chen", "Lily Sun", "Dong Chen",
            "Jiaolong Yang", "Baining Guo"
          ],
          takeaway:
            "Leveraging large-scale real-life human activity videos to pretrain transferable VLA policies.",
          teaser: "",
          links: {
            project: "https://microsoft.github.io/VITRA/",
            paper: "https://arxiv.org/abs/2510.21571",
            doi: "https://doi.org/10.1109/ICRA57385.2026.11697552"
          },
          bibtex: `@inproceedings{li2026vitra,
  title     = {Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos},
  author    = {Li, Qixiu and Deng, Yu and Liang, Yaobo and Luo, Lin and Zhou, Lei and Yao, Chengtang and others},
  booktitle = {IEEE International Conference on Robotics and Automation (ICRA)},
  year      = {2026}
}`
        }
      ]
    },
    {
      title: "3D Vision, Geometry & Perception",
      papers: [
        {
          id: "moge3-2026",
          venue: "arXiv 2026",
          isPreprint: true,
          title:
            "MoGe-3: Fine-Detail Monocular Geometry Estimation with Self-Guided Sparse Volumetric Refinement",
          authors: [
            "Lingyu Kong", "Ruicheng Li", "Ruicheng Wang", "Sicheng Xu",
            "Chengtang Yao", "Jianfeng Xiang", "Jiaolong Yang"
          ],
          takeaway:
            "High-precision monocular 3D geometry estimation via self-guided sparse volumetric refinement.",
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
          id: "monocular-priors-stereo-2025",
          venue: "ICCV 2025",
          highlight: "Oral",
          title:
            "Diving into the Fusion of Monocular Priors for Generalized Stereo Matching",
          authors: [
            "Chengtang Yao", "Lidong Yu", "Zhidan Liu", "Jiaxi Zeng", "Yuwei Wu", "Yunde Jia"
          ],
          takeaway:
            "Systematic analysis and fusion of monocular depth priors for strong zero-shot stereo matching generalization.",
          teaser: "",
          links: {
            paper: "https://arxiv.org/abs/2505.14414",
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
          venue: "NeurIPS 2025",
          title: "3D Visual Illusion Depth Estimation",
          authors: [
            "Chengtang Yao", "Zhidan Liu", "Jiaxi Zeng", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
          ],
          takeaway:
            "Benchmarking and addressing depth estimation failures under 3D visual illusions such as painted murals and mirrors.",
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
          id: "sparse-3d-lane-2023",
          venue: "ICCV 2023",
          title: "Sparse Point Guided 3D Lane Detection",
          authors: [
            "Chengtang Yao", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
          ],
          takeaway:
            "Sparse 3D point representation for accurate monocular 3D lane detection in autonomous driving scenes.",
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
          id: "foggystereo-2022",
          venue: "CVPR 2022",
          title: "FoggyStereo: Stereo Matching with Fog Volume Representation",
          authors: [
            "Chengtang Yao", "Lidong Yu"
          ],
          takeaway:
            "Exploiting atmospheric scattering cues via a fog volume representation to improve stereo depth under adverse weather.",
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
          venue: "CVPR 2021",
          title: "A Decomposition Model for Stereo Matching",
          authors: [
            "Chengtang Yao", "Yunde Jia", "Huijun Di", "Pengxiang Li", "Yuwei Wu"
          ],
          takeaway:
            "Hierarchical cost decomposition enabling efficient high-resolution stereo matching.",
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
        }
      ]
    }
  ],

  // 03 / Education
  education: [
    {
      period: "2018 – 2025",
      location: "Beijing",
      institution: "Beijing Institute of Technology (BIT)",
      degrees: [
        { degree: "Ph.D.", year: "2025", detail: "Advised by Prof. Yunde Jia" },
        { degree: "M.Eng.", year: "2021", detail: "" },
        { degree: "B.Eng.", year: "2018", detail: "" }
      ]
    }
  ],

  footer: {
    owner: "Chengtang Yao",
    updated: "Dec 2026"
  }
};
