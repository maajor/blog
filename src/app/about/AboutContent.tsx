"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

interface Post {
  slug: string;
  title: string;
  abstract?: string;
}

interface AboutContentProps {
  posts: Post[];
}

export default function AboutContent({ posts }: AboutContentProps) {
  const { lang, t } = useI18n();
  const isEn = lang === "en";

  return (
    <div className="max-w-[640px] mx-auto px-4 py-12">
      {/* Hero thesis */}
      <h1
        className="text-2xl md:text-3xl font-normal text-[var(--text)] mb-12 leading-snug"
        style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
      >
        {isEn
          ? "Calm precision against AI sprawl"
          : "在蔓延的时代，建造精确的结构"}
      </h1>

      <p className="-mt-6 mb-8">
        <Link href="/resume" className="text-sm text-[var(--accent)] hover:underline">
          {t("about.resume")} →
        </Link>
      </p>

      {/* Narrative bio */}
      <div className="space-y-6 text-[var(--text-secondary)] leading-relaxed">
        {isEn ? (
          <>
            <p>
              AI has made &ldquo;prompt, click approve, move on&rdquo; the
              default. Left unchecked, generated code and content only sprawl
              and rot — and brain-rot begins the moment we stop questioning
              what we approve. I use AI, but I refuse to outsource judgment:
              only human experience and taste can find beauty in the noise, and
              decide what belongs and what should be cut.
            </p>
            <p>
              I trained as an architect before moving into AAA game pipelines,
              cloud 3D tooling, and now independent real-time simulation and
              game systems. Across all of it, the work has been pushing back
              against the same disorder: building structures that hold up with
              precision and restraint under real physical and hardware limits.
            </p>
          </>
        ) : (
          <>
            <p>
              AI 正在让“问一下、点同意”成为常态。没有人类节制的生成，只会不断蔓延、腐烂——脑腐，正是从默认同意的那一刻开始的。我用 AI，但拒绝把判断力外包：只有人的经验与审视，才能在噪声和平庸中辨认出美，并决定什么该留下、什么该删掉。
            </p>
            <p>
              我学建筑出身，后来做过 3A 游戏管线与云端 3D 编辑器，如今独立构建实时模拟与底层游戏系统。一路做下来，对抗的其实一直是同一种无序：在真实的物理规律与硬件预算里，用精确和极简，搭出经得起推敲的结构。
            </p>
          </>
        )}
      </div>

      {/* What I do */}
      <div className="mt-12 border-t border-[var(--border-light)] pt-8">
        <h2
          className="text-xl font-semibold text-[var(--text)] mb-4"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          {t("about.services")}
        </h2>
        <div className="text-[var(--text-secondary)] leading-relaxed">
          {isEn ? (
            <p>
              Everything I build is real-time simulation and game systems —
              physics, rendering, synchronization, and extensible architecture
              are their internals. Plus one transformation: turning papers and
              algorithms into real-time, interactive versions.
            </p>
          ) : (
            <p>
              我做的都是实时模拟与底层系统——物理、渲染、同步与可扩展架构是它的内部构造；外加一种转化：把论文和算法变成实时、可交互的版本。
            </p>
          )}
        </div>
      </div>

      {/* Work */}
      <div className="mt-12 border-t border-[var(--border-light)] pt-8">
        <h2
          className="text-xl font-semibold text-[var(--text)] mb-4"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          {t("about.work")}
        </h2>
        <div>
          {[
              {
                name: "Voxel Playground",
                desc: t("project.voxel"),
                href: "https://www.meta.com/experiences/voxel-playground/9926748747373800/",
              },
              {
                name: "Game Credits",
                desc: t("project.credits"),
                href: "https://www.mobygames.com/person/980549/ma-yi-dong/",
              },
              {
                name: "Wind Tunnel Simulator Demo",
                desc: t("project.windtunnel"),
                href: "https://store.steampowered.com/app/3846000/Wind_Tunnel_Simulator_Demo",
              },
            ].map((project, i) => (
            <div key={project.name} className={i > 0 ? "mt-3" : ""}>
              <span className="font-semibold text-[var(--text)]">
                {project.name}
              </span>
              <span className="text-[var(--text-secondary)]">
                {" "}
                — {project.desc}
              </span>
              <a
                href={project.href}
                className="text-[var(--accent)] hover:underline ml-1"
              >
                →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Writing */}
      {posts.length > 0 && (
        <div className="mt-12 border-t border-[var(--border-light)] pt-8">
          <h2
            className="text-xl font-semibold text-[var(--text)] mb-4"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            {t("about.writing")}
          </h2>
          <div>
            {posts.map((post, i) => (
              <div key={post.slug} className={i > 0 ? "mt-3" : ""}>
                <a
                  href={`/blog/${post.slug}`}
                  className="text-[var(--accent)] hover:underline"
                >
                  {post.title}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="mt-12 border-t border-[var(--border-light)] pt-8">
        <h2
          className="text-xl font-semibold text-[var(--text)] mb-4"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          {t("about.contact")}
        </h2>
        <div className="space-y-3 text-[var(--text-secondary)]">
          <p>{t("about.contact.wechat")}</p>
          <p>
            Email{" "}
            <a
              href="mailto:info@ma-yidong.com"
              className="text-[var(--accent)] hover:underline"
            >
              info@ma-yidong.com
            </a>
          </p>
          <p>
            <a
              href="https://www.linkedin.com/in/mayidong/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:underline"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>

      {/* Footer links */}
      <div className="mt-12 border-t border-[var(--border-light)] pt-6">
        <p className="text-sm text-[var(--text-tertiary)]">
          <a
            href="https://github.com/maajor"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline py-1"
          >
            GitHub
          </a>
          <span className="mx-2">·</span>
          <a
            href="/rss.xml"
            className="text-[var(--accent)] hover:underline py-1"
          >
            RSS
          </a>
        </p>
      </div>
    </div>
  );
}
