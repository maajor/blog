"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Lang = "en" | "zh";

type Translations = Record<string, string>;

const translations: Record<Lang, Translations> = {
  en: {
    "nav.home": "Home",
    "nav.blog": "Blog",
    "nav.about": "About",
    "blog.title": "Blog",
    "blog.all": "All",
    "blog.noPosts": "No posts found.",
    "blog.previous": "Previous",
    "blog.next": "Next",
    "toc.title": "Table of Contents",
    "loading.title": "Loading...",
    "loading.subtitle": "Preparing the track",
    "about.services": "What I do",
    "about.work": "Work",
    "about.writing": "Writing",
    "about.contact": "Contact",
    "about.contact.wechat": "WeChat @major0120 for consulting",
    "about.resume": "Full résumé",
    "project.voxel":
      "Voxel physics sandbox on Meta Quest & Steam — voxel physics engine, rendering, mod framework, and network sync",
    "project.credits": "Far Cry 6, Assassin's Creed Valhalla and more",
    "project.windtunnel": "Real-time fluid dynamics playground",
    "game.speed": "Speed",
    "game.kmh": "km/h",
    "game.lap": "Lap",
    "game.best": "Best",
    "game.totalTime": "Total Time",
    "game.offTrack": "OFF TRACK",
    "game.wrongDirection": "WRONG WAY",
    "game.raceComplete": "Race Complete!",
    "game.total": "Total",
    "game.raceAgain": "Race Again",
    "game.enterBlog": "Enter Blog",
    "game.title": "Racing Game",
    "game.controls": "WASD / Arrows to drive · R respawn · Enter restart",
  },
  zh: {
    "nav.home": "首页",
    "nav.blog": "博客",
    "nav.about": "关于",
    "blog.title": "博客",
    "blog.all": "全部",
    "blog.noPosts": "没有找到文章。",
    "blog.previous": "上一页",
    "blog.next": "下一页",
    "toc.title": "目录",
    "loading.title": "加载中...",
    "loading.subtitle": "赛道准备中",
    "about.services": "我能做什么",
    "about.work": "作品",
    "about.writing": "文章",
    "about.contact": "联系方式",
    "about.contact.wechat": "技术咨询可加微信 @major0120",
    "about.resume": "完整简历",
    "project.voxel":
      "Meta Quest / Steam 上的体素物理沙盒——负责体素物理引擎、渲染、Mod 框架与网络同步",
    "project.credits": "《孤岛惊魂6》《刺客信条：英灵殿》等",
    "project.windtunnel": "实时流体力学模拟",
    "game.speed": "速度",
    "game.kmh": "km/h",
    "game.lap": "圈",
    "game.best": "最快",
    "game.totalTime": "总用时",
    "game.offTrack": "偏离赛道",
    "game.wrongDirection": "逆行警告",
    "game.raceComplete": "比赛完成！",
    "game.total": "总计",
    "game.raceAgain": "再来一局",
    "game.enterBlog": "进入博客",
    "game.title": "赛车游戏",
    "game.controls": "WASD / 方向键驾驶 · R 回到赛道 · Enter 重新开始",
  },
};

const tagTranslations: Record<Lang, Record<string, string>> = {
  en: {},
  zh: {
    Graphics: "图形学",
    Rendering: "渲染",
    Houdini: "Houdini",
    Technical: "技术",
    "Machine Learning": "机器学习",
    "Year Review": "年度总结",
    Personal: "个人",
    Physics: "物理",
    "Tech Review": "技术评论",
    Optimization: "优化",
    Performance: "性能",
    "Game Development": "游戏开发",
    Unity: "Unity",
    Animation: "动画",
    "Procedural Generation": "程序化生成",
    Terrain: "地形",
    Pipeline: "管线",
    AI: "AI",
    "Virtual Reality": "虚拟现实",
    Modelling: "建模",
    Research: "研究",
  },
};

export function translateTag(tag: string, lang: Lang): string {
  return tagTranslations[lang]?.[tag] ?? tag;
}

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  tTag: (tag: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function detectLanguage(): Lang {
  if (typeof navigator === "undefined") return "en";
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

// External store for language preference
let langStore: Lang = "en";
const langListeners = new Set<() => void>();

function subscribeLang(callback: () => void) {
  langListeners.add(callback);
  return () => {
    langListeners.delete(callback);
  };
}

function getLangSnapshot(): Lang {
  return langStore;
}

function getLangServerSnapshot(): Lang {
  return "en";
}

// Initialize from localStorage on client
if (typeof window !== "undefined") {
  const saved = localStorage.getItem("lang") as Lang | null;
  if (saved === "en" || saved === "zh") {
    langStore = saved;
  } else {
    langStore = detectLanguage();
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot,
  );

  const setLang = useCallback((newLang: Lang) => {
    langStore = newLang;
    localStorage.setItem("lang", newLang);
    langListeners.forEach((l) => l());
  }, []);

  const t = (key: string): string => translations[lang][key] ?? key;
  const tTag = (tag: string): string => translateTag(tag, lang);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, tTag }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
