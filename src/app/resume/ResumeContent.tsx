"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import { resume, type Experience, type Resume, type Segment } from "./resumeData";

const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const mono = { fontFamily: "'JetBrains Mono', monospace" };
const link = "text-[var(--accent)] hover:underline";

function Rich({ segments }: { segments: Segment[] }) {
  return segments.map((seg, i) => {
    if (typeof seg === "string") return seg;
    return seg.href.startsWith("/") ? (
      <Link key={i} href={seg.href} className={link}>
        {seg.text}
      </Link>
    ) : (
      <a
        key={i}
        href={seg.href}
        target="_blank"
        rel="noopener noreferrer"
        className={link}
      >
        {seg.text}
      </a>
    );
  });
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 border-t border-[var(--border-light)] pt-8">
      <h2
        className="text-xl md:text-2xl font-semibold text-[var(--text)] mb-6"
        style={serif}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-5 text-sm font-semibold text-[var(--text-secondary)]">
      {children}
    </h4>
  );
}

function BulletList({ label, items }: { label: string; items: string[] }) {
  return (
    <>
      <Label>{label}</Label>
      <ul className="mt-2 space-y-1.5 list-disc pl-5 text-[var(--text-secondary)] leading-relaxed marker:text-[var(--text-tertiary)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function ExperienceItem({ item, labels }: { item: Experience; labels: Resume["labels"] }) {
  return (
    <article>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold text-[var(--text)]" style={serif}>
          {item.company}
        </h3>
        <span className="text-xs text-[var(--text-tertiary)] tabular-nums" style={mono}>
          {item.period}
        </span>
      </div>
      <p className="text-[var(--text)]">{item.role}</p>
      {item.summary && (
        <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
          <Rich segments={item.summary} />
        </p>
      )}
      {item.responsibilities && (
        <BulletList label={labels.responsibilities} items={item.responsibilities} />
      )}
      {item.achievements && (
        <BulletList label={labels.achievements} items={item.achievements} />
      )}
      {item.projects && (
        <>
          <Label>{labels.projects}</Label>
          <ul className="mt-2 space-y-1.5 leading-relaxed">
            {item.projects.map((project) => (
              <li key={project.name}>
                <span className="font-semibold text-[var(--text)]">{project.name}</span>
                <span className="text-[var(--text-secondary)]"> — {project.desc}{"\u00A0"}</span>
                {project.href.startsWith("/") ? (
                  <Link href={project.href} className={link} aria-label={project.name}>
                    →
                  </Link>
                ) : (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                    aria-label={project.name}
                  >
                    →
                  </a>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {item.skills && (
        <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          <span className="font-semibold">{labels.skills}</span>{" "}
          {item.skills.join(" · ")}
        </p>
      )}
    </article>
  );
}

/** Definition row: a mono date or a short label on the left, content on the right. */
function Row({ term, date, children }: { term: string; date?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6 items-baseline py-3 border-b border-[var(--border-light)] last:border-b-0">
      <dt
        className={
          date
            ? "text-xs text-[var(--text-tertiary)] tabular-nums"
            : "text-sm font-semibold text-[var(--text-secondary)]"
        }
        style={date ? mono : undefined}
      >
        {term}
      </dt>
      <dd className="leading-relaxed text-[var(--text-secondary)]">{children}</dd>
    </div>
  );
}

export default function ResumeContent() {
  const { lang } = useI18n();
  const data = resume[lang];
  const { sections, labels } = data;

  return (
    <div className="max-w-[640px] mx-auto px-4 py-12">
      {/* Identity */}
      <header>
        <h1
          className="text-3xl md:text-4xl font-normal text-[var(--text)] leading-tight"
          style={serif}
        >
          {data.name}
        </h1>
        <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
          {data.tagline}
        </p>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-[var(--text-tertiary)]">
          {data.contact.map((c, i) => (
            // Each "· label" is one flex item, so wrapped lines never start with a stray dot.
            <span key={c.label} className="inline-flex items-baseline gap-2">
              {i > 0 && <span>·</span>}
              {c.href ? (
                <a href={c.href} className={link}>
                  {c.label}
                </a>
              ) : (
                <span className="text-[var(--text-secondary)]">{c.label}</span>
              )}
            </span>
          ))}
        </p>
      </header>

      {/* Experience */}
      <Section title={sections.experience}>
        <div className="space-y-10">
          {data.experience.map((item) => (
            <ExperienceItem key={item.company} item={item} labels={labels} />
          ))}
        </div>
      </Section>

      {/* Open source */}
      <Section title={sections.openSource}>
        <dl>
          {data.openSource.map((project) => (
            <Row key={project.name} term={project.date} date>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link} font-medium`}
              >
                {project.name}
              </a>
              <span> — {project.desc}</span>
              <span className="block text-xs text-[var(--text-tertiary)] tabular-nums" style={mono}>
                {project.stat}
              </span>
            </Row>
          ))}
        </dl>
      </Section>

      {/* Education */}
      <Section title={sections.education}>
        <dl>
          {data.education.map((edu) => (
            <Row key={edu.period} term={edu.period} date>
              <span className="font-semibold text-[var(--text)]">{edu.school}</span>
              <span> — {edu.degree}</span>
            </Row>
          ))}
        </dl>
      </Section>

      {/* Skills */}
      <Section title={sections.skills}>
        <dl>
          {data.skills.map((group) => (
            <Row key={group.category} term={group.category}>
              {group.items.join(", ")}
            </Row>
          ))}
        </dl>
      </Section>
    </div>
  );
}
