/**
 * Structured data for Chengtang Yao's personal academic homepage.
 *
 * Edit this file to update bio, news, experience, internships, publications,
 * portrait photo, or paper thumbnails. No build step required.
 */
window.SITE_DATA = {
  profile: {
    name: "Chengtang Yao",
    authorMatchName: "Chengtang Yao",
    // Optional: set to e.g. "assets/img/avatar.jpg" once you add a portrait photo.
    photo: "",
    links: [
      { label: "Email: yao.c.t.adam [at] gmail.com", url: "mailto:yao.c.t.adam@gmail.com" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=6qLtVZIAAAAJ" },
      { label: "GitHub", url: "https://github.com/YaoChengTang" },
      { label: "Hugging Face", url: "https://huggingface.co/AdamYao" }
    ],
    bio: [
      "I am currently a Researcher at <strong>Microsoft Research Asia (MSRA)</strong>, focusing on <strong>3D vision</strong>, <strong>spatial intelligence</strong>, and <strong>embodied AI</strong>.",
      "Prior to joining MSRA, I received my Ph.D. from the <strong>Beijing Institute of Technology (BIT)</strong> in 2025, advised by Prof. Yunde Jia. I also earned my B.Eng. and M.Eng. degrees from BIT in 2018 and 2021, respectively.",
      "During my Ph.D., I gained extensive industry research experience in 3D object detection and end-to-end autonomous driving through research internships at <strong>NIO</strong>, <strong>DeepRoute.ai</strong>, and <strong>Horizon Robotics</strong>."
    ]
  },

  news: [
    {
      date: "[2026.11]",
      html: "Released <strong>CogACT2</strong>: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation (<a href=\"https://arxiv.org/abs/2611.37948\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv</a>, <a href=\"https://microsoft.github.io/CogACT2\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>)."
    },
    {
      date: "[2026.09]",
      html: "<strong>MoGe-3</strong> was accepted to <strong>NeurIPS 2026</strong> (<a href=\"https://qft-333.github.io/moge3page/\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>, <a href=\"https://github.com/microsoft/MoGe\" target=\"_blank\" rel=\"noopener noreferrer\">Code</a>)."
    },
    {
      date: "[2026.05]",
      html: "<strong>VITRA</strong> (Scalable VLA Model Pretraining with Real-Life Human Activity Videos) appeared at <strong>ICRA 2026</strong> (<a href=\"https://microsoft.github.io/VITRA/\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>)."
    },
    {
      date: "[2025.10]",
      html: "One paper presented as an <strong>ICCV 2025 Oral</strong> (Top 0.57%) and one paper accepted to <strong>NeurIPS 2025</strong>."
    }
  ],

  experience: [
    {
      period: "Present",
      organization: "Microsoft Research Asia (MSRA)",
      role: "Researcher",
      description:
        "Research on 3D vision, spatial intelligence, and embodied AI.",
      bullets: [
        "Embodied AI & Vision-Language-Action (VLA) models for generalizable robotic manipulation (CogACT2, VITRA).",
        "3D geometry and metric depth estimation (MoGe-3)."
      ]
    },
    {
      period: "During Ph.D.",
      organization: "Industry Research Internships",
      role: "Research Intern",
      description:
        "Industry research experience in 3D object detection, 3D lane/depth perception, and end-to-end autonomous driving.",
      internships: [
        {
          organization: "NIO",
          period: "",
          note: "3D perception and stereo/depth estimation for autonomous driving."
        },
        {
          organization: "DeepRoute.ai",
          period: "",
          note: "3D object detection and end-to-end autonomous driving."
        },
        {
          organization: "Horizon Robotics",
          period: "",
          note: "3D object detection and end-to-end autonomous driving."
        }
      ]
    }
  ],

  scholarUrl: "https://scholar.google.com/citations?user=6qLtVZIAAAAJ",
  scholarLinkLabel: "Full list on Google Scholar",

  // Grouped chronologically by research stage: MSRA -> Ph.D.
  publicationGroups: [
    {
      title: "Work at Microsoft Research Asia (MSRA)",
      papers: [
        {
          id: "cogact2-2026",
          title:
            "CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation",
          authors: [
            "Yaobo Liang*", "Lin Luo*", "Chengtang Yao*", "Zhenhua Liu*", "Xi Chen*", "Sicheng Xu*",
            "Xingyuming Liu", "Qingwen Yang", "Huizhi Liang", "Lingyu Kong",
            "Zili Lin", "Huanshuo Dong", "Zhiyan Zhang", "Qixiu Li", "ZhiYuan Feng",
            "Yuchen Lin", "Yizhong Zhang", "Hao Chen", "Lijun Sun", "Chenren Xu",
            "Ziqing Gu", "Xin Jin", "Baining Guo", "Jiaolong Yang"
          ],
          note: "* Core Contributor",
          venue: "arXiv 2026",
          isPreprint: true,
          summary:
            "Pretraining simple, scalable VLA architectures for strong and generalizable robotic manipulation.",
          teaser: "assets/img/pubs/cogact2.jpg",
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
          id: "moge3-2026",
          title:
            "MoGe-3: Fine-Detail Monocular Geometry Estimation with Self-Guided Sparse Volumetric Refinement",
          authors: [
            "Lingyu Kong", "Ruicheng Li", "Ruicheng Wang", "Sicheng Xu",
            "Chengtang Yao", "Jianfeng Xiang", "Jiaolong Yang"
          ],
          venue: "NeurIPS 2026",
          summary:
            "Fine-detail monocular geometry estimation via self-guided sparse volumetric refinement.",
          teaser: "assets/img/pubs/moge3.jpg",
          links: {
            paper: "https://arxiv.org/abs/2607.17967",
            project: "https://qft-333.github.io/moge3page/",
            code: "https://github.com/microsoft/MoGe"
          },
          bibtex: `@inproceedings{kong2026moge3,
  title     = {MoGe-3: Fine-Detail Monocular Geometry Estimation with Self-Guided Sparse Volumetric Refinement},
  author    = {Kong, Lingyu and Li, Ruicheng and Wang, Ruicheng and Xu, Sicheng and Yao, Chengtang and Xiang, Jianfeng and Yang, Jiaolong},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026}
}`
        },
        {
          id: "vitra-2026",
          title:
            "Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos",
          authors: [
            "Qixiu Li", "Yu Deng", "Yaobo Liang", "Lin Luo", "Lei Zhou",
            "Chengtang Yao", "Lingqi Zeng", "Zhiyuan Feng", "Huizhi Liang", "Sicheng Xu",
            "Yizhong Zhang", "Xi Chen", "Hao Chen", "Lily Sun", "Dong Chen",
            "Jiaolong Yang", "Baining Guo"
          ],
          venue: "ICRA 2026",
          summary:
            "Scalable VLA pretraining leveraging large-scale real-life human activity videos for robotic manipulation.",
          teaser: "assets/img/pubs/vitra.jpg",
          links: {
            paper: "https://arxiv.org/abs/2510.21571",
            project: "https://microsoft.github.io/VITRA/"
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
      title: "Work during Ph.D. at BIT",
      papers: [
        {
          id: "monocular-priors-stereo-2025",
          title:
            "Diving into the Fusion of Monocular Priors for Generalized Stereo Matching",
          authors: [
            "Chengtang Yao", "Lidong Yu", "Zhidan Liu", "Jiaxi Zeng", "Yuwei Wu", "Yunde Jia"
          ],
          venue: "ICCV 2025",
          highlight: "Oral, Top 0.57%",
          summary:
            "Systematic study and fusion of monocular depth priors for generalized stereo matching.",
          teaser: "assets/img/pubs/monocular_priors_stereo.jpg",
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
          title: "3D Visual Illusion Depth Estimation",
          authors: [
            "Chengtang Yao", "Zhidan Liu", "Jiaxi Zeng", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
          ],
          venue: "NeurIPS 2025",
          summary:
            "Benchmarking and resolving depth estimation failures on 3D visual illusions.",
          teaser: "assets/img/pubs/visual_illusion.jpg",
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
          title: "Sparse Point Guided 3D Lane Detection",
          authors: [
            "Chengtang Yao", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
          ],
          venue: "ICCV 2023",
          summary:
            "Sparse 3D point representation for accurate monocular 3D lane detection.",
          teaser: "assets/img/pubs/sparse_3d_lane.jpg",
          links: {
            paper: "https://doi.org/10.1109/ICCV51070.2023.00768",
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
          title: "FoggyStereo: Stereo Matching with Fog Volume Representation",
          authors: [
            "Chengtang Yao", "Lidong Yu"
          ],
          venue: "CVPR 2022",
          summary:
            "Fog volume representation exploiting atmospheric scattering cues for stereo matching in foggy scenes.",
          teaser: "assets/img/pubs/foggystereo.jpg",
          links: {
            paper: "https://doi.org/10.1109/CVPR52688.2022.01270",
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
          summary:
            "Hierarchical cost decomposition model for efficient high-resolution stereo matching.",
          teaser: "assets/img/pubs/decnet.jpg",
          links: {
            paper: "https://arxiv.org/abs/2104.07516",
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

  footer: {
    owner: "Chengtang Yao",
    updated: "Dec 2026"
  }
};
