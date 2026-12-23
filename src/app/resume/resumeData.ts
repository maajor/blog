import type { Lang } from "@/lib/i18n";

/** Plain text with optional inline links. Internal hrefs use client-side navigation. */
export type Segment = string | { text: string; href: string };

interface Project {
  name: string;
  desc: string;
  href: string;
}

export interface Experience {
  company: string;
  period: string;
  role: string;
  summary?: Segment[];
  responsibilities?: string[];
  achievements?: string[];
  projects?: Project[];
  skills?: string[];
}

interface OpenSourceProject {
  date: string;
  name: string;
  href: string;
  desc: string;
  stat: string;
}

interface Education {
  period: string;
  school: string;
  degree: string;
}

interface SkillGroup {
  category: string;
  items: string[];
}

interface Contact {
  label: string;
  href?: string;
}

export interface Resume {
  name: string;
  tagline: string;
  contact: Contact[];
  sections: {
    experience: string;
    openSource: string;
    education: string;
    skills: string;
  };
  labels: {
    responsibilities: string;
    achievements: string;
    projects: string;
    skills: string;
  };
  experience: Experience[];
  openSource: OpenSourceProject[];
  education: Education[];
  skills: SkillGroup[];
}

export const resume: Record<Lang, Resume> = {
  en: {
    name: "Yidong Ma",
    tagline:
      "Graphics & game engineer building real-time simulation and game systems — physics, rendering, networking, and optimization — and turning papers and algorithms into interactive versions.",
    contact: [
      { label: "info@ma-yidong.com", href: "mailto:info@ma-yidong.com" },
      { label: "github.com/maajor", href: "https://github.com/maajor" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mayidong/" },
      { label: "WeChat @major0120" },
    ],
    sections: {
      experience: "Professional Experience",
      openSource: "Open-Source Projects",
      education: "Education",
      skills: "Relevant Skills",
    },
    labels: {
      responsibilities: "Key responsibilities",
      achievements: "Achievements",
      projects: "Selected work",
      skills: "Skills",
    },
    experience: [
      {
        company: "Voxel Playground",
        period: "2024 – Present",
        role: "Lead Programmer (Contract)",
        summary: [
          {
            text: "Voxel Playground",
            href: "https://www.meta.com/experiences/voxel-playground/9926748747373800/",
          },
          " is a micro-voxel destruction physics sandbox for Meta Quest and PC (VR & flatscreen), built on Unity 6 / URP. As Lead Programmer, I architected and delivered its voxel physics engine, cross-platform rendering pipeline, multiplayer synchronization, and modding framework.",
        ],
        responsibilities: [
          "Customized PhysX 5 in C++ for voxel collision and material-penetration physics, integrated seamlessly into the Unity runtime; designed high-performance voxel data structures and a Job/Burst destruction pipeline supporting real-time remeshing and structural splitting at scale.",
          "Built a custom URP rendering pipeline under mobile VR power budgets, delivering real-time LPV global illumination, dynamic time-of-day, Hi-Z occlusion culling, and tiered rendering and shading optimizations across Meta Quest 2/3 and PCVR.",
          "Architected co-op multiplayer on FishNet and EOS unifying solo and online gameplay paths, introducing distributed simulation authority and deterministic voxel replay to balance responsive local VR interaction with consistent shared destruction.",
          "Designed a TypeScript mod runtime on PuerTS replacing unsafe C# scripting; built the end-to-end modding toolchain (asset import, packaging, and API documentation) and integrated mod.io for cross-platform and multiplayer mod distribution.",
        ],
        achievements: [
          "Shipped on Meta Quest and Steam, achieving a 4.8 / 5 rating on the Meta Quest Store (7,200+ ratings) and \"Very Positive\" reviews on Steam.",
          "Delivered real-time voxel-level destruction and dynamic GI within standalone Meta Quest 2/3 budgets, alongside multiplayer co-op and a community modding ecosystem.",
        ],
        skills: [
          "C++ / PhysX 5",
          "Unity (C# / Job System / Burst)",
          "Voxel Engine & Destruction",
          "VR Rendering (URP / LPV / Hi-Z)",
          "Multiplayer Sync (FishNet / EOS)",
          "Modding (TypeScript / PuerTS)",
        ],
      },
      {
        company: "Independent",
        period: "2024 – Present",
        role: "Independent Projects & Consulting",
        projects: [
          {
            name: "Wind Tunnel Simulator",
            desc: "real-time fluid dynamics playground (Compute Shader / LBM)",
            href: "https://store.steampowered.com/app/3846000/Wind_Tunnel_Simulator_Demo",
          },
          {
            name: "This blog",
            desc: "articles on rendering, physics, tooling and game tech",
            href: "/blog",
          },
        ],
      },
      {
        company: "Taichi Graphics",
        period: "Jul 2021 – Apr 2024",
        role: "Staff Software Engineer",
        summary: [
          "I joined Taichi Graphics, a Series A startup, as an early employee and contributed to the development of the product from inception to launch. Our product, ",
          { text: "Taitopia", href: "https://taitopia.design/" },
          ", is a cloud-based 3D creative design tool that runs in a browser. I led a team of four, managing and developing the front-end editor and art tools. Unfortunately, the product was discontinued due to market misalignment, leading to layoffs.",
        ],
        responsibilities: [
          "Coordinated with product and UX teams to plan project timelines, monitor development processes, and ensure quality control.",
          "Led the development and refactoring of new features for the front-end editor, including the design and implementation of a Redo/Undo system and a custom Gizmo system. Designed and oversaw the development of HDRI, material node graph, and keyframe animation systems. Implemented an interactive component library to match UI designs.",
          "Spearheaded the development of Blender art pipeline tools: created CI workflows and tools for art assets, developed a Launcher for art plugins, and built a plugin to export Blender assets to proprietary formats. Promoted automated testing for pipeline tools and plugins.",
          "During the Alpha phase, when our proprietary engine was highly unstable, I led the initiative to replace it with Unity for prototype development. Independently completed a local prototype within two weeks and achieved the planned feature development and integration within four months, subsequently deploying it to the cloud for beta testing.",
        ],
        achievements: [
          "Successfully led a team to develop and launch a complex 3D design tool.",
          "Enhanced user experience through the implementation of advanced front-end features and custom systems.",
        ],
        skills: [
          "Project Management",
          "Front-End Development",
          "UX/UI Design",
          "3D Design Tools",
          "Blender Plugin Development",
          "Unity Development",
          "Continuous Integration",
          "Automated Testing",
        ],
      },
      {
        company: "Ubisoft Shanghai",
        period: "Oct 2018 – Jun 2021",
        role: "Associate Art Technical Director",
        summary: [
          "Ubisoft Entertainment is a French video game developer and publisher. The Shanghai studio is part of its global network. I primarily contributed to the development of major titles such as Far Cry New Dawn, Far Cry 6 and its DLCs, Assassin's Creed Valhalla, Riders Republic, and several unannounced projects, focusing on Co-Development (CoDev) and character art for the Shanghai studio.",
        ],
        responsibilities: [
          "Managed resource budgeting, resource inspection, and optimization. Provided tools and engine training and resolved art-related issues for a team of over 20 artists.",
          "Developed pipeline tools, including placeholder asset generation, engine configuration, and engine resource inspection and organization.",
          "Optimized art production tools, developed hair tools in Houdini and 3ds Max, and created materials in Substance Designer.",
          "Researched and enhanced shader effects and created visual effects (VFX).",
          "Mentored two junior technical artists and three interns.",
        ],
        achievements: [
          "Successfully supported the art team in delivering high-quality assets for multiple AAA titles.",
          "Improved efficiency and quality of art production through tool development and optimization.",
          "Contributed to the successful launch of several high-profile games by enhancing visual fidelity and performance.",
        ],
        skills: [
          "Resource Management",
          "Pipeline Development",
          "Tool Optimization",
          "Shader Development",
          "Visual Effects (VFX)",
          "Mentorship and Training",
        ],
      },
      {
        company: "NetEase Thunderfire Studio",
        period: "Jul 2017 – Oct 2018",
        role: "Technical Artist",
        summary: [
          "NetEase Games is a prominent Chinese game developer, with Thunderfire being one of its main studios. I worked as a technical artist for the multiplayer survival action mobile game Project: Battle Island, which features a 2.4 km map.",
        ],
        responsibilities: [
          "Developed collaborative scene editor tools in Unity, including scene chunk loading functionality.",
          "Created and optimized baking and build processes, developed vegetation generation tools, and enhanced rendering effects.",
          "Developed tools for artists and designers using Houdini, created scene and VFX shaders.",
          "Conducted performance measurements, managed scene resources, and resolved tool-related issues for the art team.",
          "Led a research project to develop procedural scene generation workflows in Unity using Houdini Engine.",
        ],
        achievements: [
          "Successfully developed and implemented collaborative tools and optimized workflows, significantly enhancing the efficiency of the art team.",
          "Led the integration of procedural generation techniques, improving the quality and variety of game environments.",
        ],
        skills: [
          "Unity Development",
          "Tool Development",
          "Shader Creation",
          "Performance Optimization",
          "Procedural Generation",
          "Technical Art Support",
        ],
      },
    ],
    openSource: [
      {
        date: "2020.04",
        name: "pyhapi",
        href: "https://github.com/maajor/pyhapi",
        desc: "Object-oriented Python wrapper for the Houdini Engine C API",
        stat: "PyPI 26k+ downloads",
      },
      {
        date: "2019.02",
        name: "NeuralNetworkPostProcessing",
        href: "https://github.com/maajor/NeuralNetworkPostProcessing",
        desc: "Fast neural style transfer and pix2pix forward pass in Unity",
        stat: "GitHub 100+ stars",
      },
      {
        date: "2018.10",
        name: "OSMTrafficSim",
        href: "https://github.com/maajor/OSMTrafficSim",
        desc: "Traffic simulation with Unity ECS and JobSystem",
        stat: "GitHub 300+ stars",
      },
    ],
    education: [
      {
        period: "2015–2017",
        school: "Tsinghua University",
        degree: "School of Architecture, M. Arch",
      },
      {
        period: "2011–2015",
        school: "Tsinghua University",
        degree: "School of Architecture, B. Arch, minor in Computer Technology",
      },
    ],
    skills: [
      {
        category: "Programming",
        items: ["C#", "C++", "Python", "TypeScript/React", "PyMel/MEL", "MaxScript", "Cg/HLSL", "Vex"],
      },
      {
        category: "Game Engine",
        items: ["Unity", "Unreal Engine 4", "Dunia", "Anvil", "Snowdrop"],
      },
      {
        category: "Modeling",
        items: ["Maya", "3ds Max", "Houdini", "World Machine", "Blender"],
      },
      {
        category: "Texturing",
        items: ["Photoshop", "Illustrator", "Substance Designer", "Substance Painter"],
      },
      {
        category: "Pipeline / Tool",
        items: ["PyQt/QML", "GitHub Actions", "Jenkins", "Docker"],
      },
      {
        category: "Rigging / Anim",
        items: ["Houdini", "3ds Max", "Maya", "MotionBuilder"],
      },
    ],
  },
  zh: {
    name: "Yidong Ma",
    tagline:
      "图形与游戏工程师，做实时模拟与底层系统——物理、渲染、同步与优化——以及把论文和算法变成可交互的实时版本。",
    contact: [
      { label: "info@ma-yidong.com", href: "mailto:info@ma-yidong.com" },
      { label: "github.com/maajor", href: "https://github.com/maajor" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mayidong/" },
      { label: "微信 @major0120" },
    ],
    sections: {
      experience: "职业经历",
      openSource: "开源项目",
      education: "教育背景",
      skills: "相关技能",
    },
    labels: {
      responsibilities: "主要职责",
      achievements: "成果",
      projects: "主要项目",
      skills: "技能",
    },
    experience: [
      {
        company: "Voxel Playground",
        period: "2024 – 至今",
        role: "主程序（Lead Programmer, Contract）",
        summary: [
          {
            text: "Voxel Playground",
            href: "https://www.meta.com/experiences/voxel-playground/9926748747373800/",
          },
          " 是一款面向 Meta Quest 与 PC（VR / 平屏）的微体素物理破坏沙盒游戏（Unity 6 / URP）。作为主程序，主导底层体素物理、跨平台渲染、多人联机同步与 Mod 框架的架构设计与落地。",
        ],
        responsibilities: [
          "基于 PhysX 5 定制 C++ 体素物理碰撞与材质穿透模拟，并将其无缝接入 Unity 运行时；设计高性能体素数据结构与基于 Job/Burst 的并行破坏管线，支撑大规模可破坏场景的实时网格重构与连通性分裂。",
          "面向 Meta Quest 2/3 严苛的移动功耗预算定制 URP 渲染管线，实现基于 LPV 的实时动态全局光照、昼夜循环与 Hi-Z 遮挡剔除，并针对移动 VR 与 PCVR 平台建立分级画质与着色优化方案。",
          "基于 FishNet 与 EOS 设计并落地合作联机框架（统一单人与联机玩法路径），针对非确定性物理沙盒实现了分布式模拟权与确定性体素重放，兼顾 VR 本地交互响应与多人场景一致性。",
          "基于 PuerTS 打造安全可控的 TypeScript Mod 运行时，替代传统 C# 脚本方案；搭建覆盖资产导入、打包导出与 API 文档的 Mod 工具链，并集成 mod.io 支撑跨平台与联机 Mod 分发。",
        ],
        achievements: [
          "产品先后登陆 Meta Quest 与 Steam 平台，在 Meta Quest 商店获得 4.8 / 5 评分（7,200+ 评价），在 Steam 获得“特别好评”。",
          "在 Meta Quest 2/3 移动端硬件预算内跑通全场景体素级实时破坏与动态全局光照，并顺利上线多人合作联机与社区 Mod 生态。",
        ],
        skills: [
          "C++ / PhysX 5",
          "Unity (C# / Job System / Burst)",
          "体素引擎与实时破坏",
          "VR 渲染 (URP / LPV / Hi-Z)",
          "多人网络同步 (FishNet / EOS)",
          "Mod 框架 (TypeScript / PuerTS)",
        ],
      },
      {
        company: "独立工作",
        period: "2024 – 至今",
        role: "独立项目与技术咨询",
        projects: [
          {
            name: "Wind Tunnel Simulator",
            desc: "实时流体力学模拟（Compute Shader / LBM）",
            href: "https://store.steampowered.com/app/3846000/Wind_Tunnel_Simulator_Demo",
          },
          {
            name: "本站博客",
            desc: "图形渲染、物理模拟、工具链与 AI 时代游戏技术文章",
            href: "/blog",
          },
        ],
      },
      {
        company: "太极图形",
        period: "2021.07 – 2024.04",
        role: "主管软件工程师（Staff Software Engineer）",
        summary: [
          "太极图形（Taichi Graphics）是一家 A 轮创业公司。我作为早期员工加入，亲历产品从 0 到 1。产品 ",
          { text: "Taitopia", href: "https://taitopia.design/" },
          " 是一个基于浏览器的云端 3D 创意设计工具。我带领四人小组，负责前端编辑器与美术工具的开发和管理。遗憾的是，产品因市场错配而停运，公司随之裁员。",
        ],
        responsibilities: [
          "对接产品与交互团队，规划项目排期，监督开发过程并把控质量。",
          "主导前端编辑器新功能开发与重构：设计并实现 Redo/Undo 系统与自定义 Gizmo 系统；主导 HDRI 编辑、材质节点图与关键帧动画系统的设计并推进开发；实现交互组件库以还原 UI 设计。",
          "主导 Blender 美术管线工具的开发：搭建美术资产的 CI 流程与工具，开发美术插件启动器（Launcher），编写将 Blender 资产导出为自有格式的插件；推动管线工具与插件的自动化测试。",
          "Alpha 阶段，在自研引擎极不稳定的情况下，主导改用 Unity 开发功能原型：两周内独立完成本地原型，四个月完成预定功能的开发与联调，并部署上云进入 Beta 测试。",
        ],
        achievements: [
          "带领团队开发并上线了一款复杂的 3D 设计工具。",
          "通过先进的前端功能与自定义系统提升了用户体验。",
        ],
        skills: [
          "项目管理",
          "前端开发",
          "UX/UI 设计",
          "3D 设计工具",
          "Blender 插件开发",
          "Unity 开发",
          "持续集成",
          "自动化测试",
        ],
      },
      {
        company: "育碧上海工作室",
        period: "2018.10 – 2021.06",
        role: "副美术技术指导（Associate Art Technical Director）",
        summary: [
          "育碧娱乐软件公司（Ubisoft Entertainment）是一家法国游戏开发商与发行商，上海工作室是其全球网络的一部分。主要参与了《孤岛惊魂：新曙光》《孤岛惊魂 6》及其 DLC、《刺客信条：英灵殿》《极限国度》以及一些未公布项目，以支持上海工作室的协同开发（CoDev）与角色美术为主。",
        ],
        responsibilities: [
          "管理资源预算、资源检查与优化；为二十余人的美术团队提供工具与引擎培训，解决美术相关的技术问题。",
          "开发管线工具，包括占位资产生成、引擎配置、引擎资源检查与整理等。",
          "优化美术制作工具，在 Houdini 与 3ds Max 中开发毛发工具，使用 Substance Designer 制作材质。",
          "研究并提升 Shader 效果，制作视觉特效（VFX）。",
          "指导两名初级技术美术与三名实习生。",
        ],
        achievements: [
          "支持美术团队为多款 3A 项目交付高质量资产。",
          "通过工具开发与优化，提升了美术生产的效率与质量。",
          "通过提升画面表现与性能，助力多款大型游戏成功上线。",
        ],
        skills: [
          "资源管理",
          "管线开发",
          "工具优化",
          "Shader 开发",
          "视觉特效（VFX）",
          "指导与培训",
        ],
      },
      {
        company: "网易雷火工作室",
        period: "2017.07 – 2018.10",
        role: "技术美术师（Technical Artist）",
        summary: [
          "网易游戏是一家游戏开发商，雷火是其主要工作室之一。在多人生存竞技动作手游《风云岛行动》中担任场景方向的技术美术，地图大小 2.4 km。",
        ],
        responsibilities: [
          "在 Unity 中开发多人协作场景编辑器工具，实现场景分块加载，让大场景可以较流畅地加载运行。",
          "开发并优化烘焙与构建流程，开发植被生成工具与渲染效果，支持隐身草玩法。",
          "使用 Houdini 为美术与策划开发工具，制作场景与特效 Shader。",
          "性能测量、场景资源检查与管理，解决美术团队的工具问题。",
          "主导预研项目：在 Unity 中结合 Houdini Engine 开发程序化场景生成流程。",
        ],
        achievements: [
          "开发并落地协作工具、优化工作流程，显著提升了美术团队的工作效率。",
          "推动程序化生成技术的落地，提升了游戏环境的质量与多样性。",
        ],
        skills: [
          "Unity 开发",
          "工具开发",
          "Shader 制作",
          "性能优化",
          "程序化生成",
          "技术美术支持",
        ],
      },
    ],
    openSource: [
      {
        date: "2020.04",
        name: "pyhapi",
        href: "https://github.com/maajor/pyhapi",
        desc: "Houdini Engine C API 的面向对象 Python 封装",
        stat: "PyPI 下载量 26k+",
      },
      {
        date: "2019.02",
        name: "NeuralNetworkPostProcessing",
        href: "https://github.com/maajor/NeuralNetworkPostProcessing",
        desc: "Unity 中的快速神经风格迁移与 pix2pix 前向推理",
        stat: "GitHub 100+ Star",
      },
      {
        date: "2018.10",
        name: "OSMTrafficSim",
        href: "https://github.com/maajor/OSMTrafficSim",
        desc: "基于 Unity ECS 与 JobSystem 的交通模拟",
        stat: "GitHub 300+ Star",
      },
    ],
    education: [
      {
        period: "2015–2017",
        school: "清华大学建筑学院",
        degree: "建筑学硕士",
      },
      {
        period: "2011–2015",
        school: "清华大学建筑学院",
        degree: "建筑学学士，辅修计算机技术",
      },
    ],
    skills: [
      {
        category: "编程",
        items: ["C#", "C++", "Python", "TypeScript/React", "PyMel/MEL", "MaxScript", "Cg/HLSL", "Vex"],
      },
      {
        category: "游戏引擎",
        items: ["Unity", "Unreal Engine 4", "Dunia", "Anvil", "Snowdrop"],
      },
      {
        category: "建模",
        items: ["Maya", "3ds Max", "Houdini", "World Machine", "Blender"],
      },
      {
        category: "材质与贴图",
        items: ["Photoshop", "Illustrator", "Substance Designer", "Substance Painter"],
      },
      {
        category: "管线与工具",
        items: ["PyQt/QML", "GitHub Actions", "Jenkins", "Docker"],
      },
      {
        category: "绑定与动画",
        items: ["Houdini", "3ds Max", "Maya", "MotionBuilder"],
      },
    ],
  },
};
