/**
 * Structured data for Chengtang Yao's personal academic homepage.
 *
 * Edit this file to update bio, news, experience, internships, publications,
 * portrait photo, or paper thumbnails/videos. No build step required.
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
      html: "Released <strong>CogACT2</strong>: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation (<a href=\"https://arxiv.org/abs/2611.37948\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv</a>, <a href=\"https://microsoft.github.io/CogACT2\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>, <a href=\"https://github.com/microsoft/cogact2\" target=\"_blank\" rel=\"noopener noreferrer\">Code</a>)."
    },
    {
      date: "[2026.09]",
      html: "<strong>MoGe-3</strong> was accepted to <strong>NeurIPS 2026</strong> (<a href=\"https://qft-333.github.io/moge3page/\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>, <a href=\"https://github.com/microsoft/MoGe\" target=\"_blank\" rel=\"noopener noreferrer\">Code</a>)."
    },
    {
      date: "[2026.08]",
      html: "Released <strong>BCP</strong> (<a href=\"https://fleetfootwork.github.io/BCP/\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>) and <strong>Dense Metric Depth Completion from Sparse dToF</strong> (<strong>CVPR 2026</strong>, <a href=\"https://vclab.kaist.ac.kr/cvpr2026p3/\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>)."
    },
    {
      date: "[2026.05]",
      html: "<strong>VITRA</strong> appeared at <strong>ICRA 2026</strong> (<a href=\"https://microsoft.github.io/VITRA/\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>, <a href=\"https://github.com/microsoft/VITRA\" target=\"_blank\" rel=\"noopener noreferrer\">Code</a>)."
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
        "Embodied AI & Vision-Language-Action (VLA) models for generalizable robotic manipulation (CogACT2, VITRA, BCP).",
        "3D geometry and metric depth estimation (MoGe-3, dToF Depth Completion)."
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
          video: "assets/img/pubs/cogact2.mp4",
          teaser: "assets/img/pubs/cogact2.jpg",
          links: {
            paper: "https://arxiv.org/abs/2611.37948",
            project: "https://microsoft.github.io/CogACT2",
            code: "https://github.com/microsoft/cogact2"
          },
          bibtex: `@article{liang2026cogact2,
  title   = {CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation},
  author  = {Liang, Yaobo and Luo, Lin and Yao, Chengtang and Liu, Zhenhua and Chen, Xi and Xu, Sicheng and others},
  journal = {arXiv preprint arXiv:2611.37948},
  year    = {2026}
}`
        },
        {
          id: "dtof-depth-2026",
          title: "Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors",
          authors: [
            "Hakyeong Kim", "Ruicheng Wang", "Chengtang Yao", "Jiaolong Yang", "Min H. Kim"
          ],
          venue: "CVPR 2026",
          teaser: "assets/img/pubs/dtof_depth.jpg",
          links: {
            paper: "https://arxiv.org/abs/2608.04737",
            project: "https://vclab.kaist.ac.kr/cvpr2026p3/",
            code: "https://github.com/KAIST-VCLAB/dense_dtof_depth"
          },
          bibtex: `@inproceedings{kim2026dense,
  title     = {Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors},
  author    = {Kim, Hakyeong and Wang, Ruicheng and Yao, Chengtang and Yang, Jiaolong and Kim, Min H.},
  booktitle = {IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2026}
}`
        },
        {
          id: "bcp-2026",
          title:
            "Continue or Replan? Bernoulli-Continuation Policy Learning for Adaptive Horizon Execution",
          authors: [
            "Weichen Xu", "Zhenhua Liu", "Lin Luo", "Yaobo Liang", "Chengtang Yao",
            "Qingyu Mei", "Jian Cao", "Xixin Cao", "Xing Zhang", "Jiaolong Yang", "Baining Guo"
          ],
          venue: "arXiv 2026",
          isPreprint: true,
          video: "assets/img/pubs/bcp.mp4",
          teaser: "assets/img/pubs/bcp.jpg",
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
          title:
            "MoGe-3: Fine-Detail Monocular Geometry Estimation with Self-Guided Sparse Volumetric Refinement",
          authors: [
            "Lingyu Kong", "Ruicheng Li", "Ruicheng Wang", "Sicheng Xu",
            "Chengtang Yao", "Jianfeng Xiang", "Jiaolong Yang"
          ],
          venue: "NeurIPS 2026",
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
          video: "assets/img/pubs/vitra.mp4",
          teaser: "assets/img/pubs/vitra.jpg",
          links: {
            paper: "https://arxiv.org/abs/2510.21571",
            project: "https://microsoft.github.io/VITRA/",
            code: "https://github.com/microsoft/VITRA",
            dataset: "https://huggingface.co/datasets/VITRA-VLA/VITRA-1M"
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
          teaser: "assets/img/pubs/visual_illusion.jpg",
          links: {
            paper: "https://arxiv.org/abs/2505.13061",
            code: "https://github.com/YaoChengTang/3D-Visual-Illusion-Depth-Estimation",
            dataset: "https://huggingface.co/datasets/AdamYao/3D_Visual_Illusion_Depth_Estimation"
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
          isPreprint: true,
          teaser: "assets/img/pubs/transparent_stereo.jpg",
          links: {
            paper: "https://arxiv.org/abs/2505.14008",
            code: "https://github.com/BFZD233/TranScene"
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
          video: "assets/img/pubs/temporal_stereo.mp4",
          teaser: "assets/img/pubs/temporal_stereo.jpg",
          links: {
            paper: "https://arxiv.org/abs/2407.11950",
            code: "https://github.com/jiaxiZeng/Temporally-Consistent-Stereo-Matching"
          },
          bibtex: `@inproceedings{zeng2024temporally,
  title     = {Temporally Consistent Stereo Matching},
  author    = {Zeng, Jiaxi and Yao, Chengtang and Wu, Yuwei and Jia, Yunde},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2024}
}`
        },
        {
          id: "sparse-3d-lane-2023",
          title: "Sparse Point Guided 3D Lane Detection",
          authors: [
            "Chengtang Yao", "Lidong Yu", "Yuwei Wu", "Yunde Jia"
          ],
          venue: "ICCV 2023",
          teaser: "assets/img/pubs/sparse_3d_lane.jpg",
          links: {
            paper: "https://openaccess.thecvf.com/content/ICCV2023/papers/Yao_Sparse_Point_Guided_3D_Lane_Detection_ICCV_2023_paper.pdf",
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
          teaser: "assets/img/pubs/pcv_stereo.jpg",
          links: {
            paper: "https://openaccess.thecvf.com/content/ICCV2023/papers/Zeng_Parameterized_Cost_Volume_for_Stereo_Matching_ICCV_2023_paper.pdf",
            code: "https://github.com/jiaxiZeng/Parameterized-Cost-Volume-for-Stereo-Matching"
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
