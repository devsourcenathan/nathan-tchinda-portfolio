import type { CSSProperties } from "react";
import type { Language, Project } from "../data";

interface ProjectMockProps {
  project: Project;
  language: Language;
  size?: "card" | "large";
}

export function ProjectMock({ project, language, size = "card" }: ProjectMockProps) {
  const preview = project.preview;
  const tr = (value: { fr: string; en: string }) => value[language];

  return (
    <div
      className={`mock ${size === "large" ? "mock-large" : ""}`}
      style={{ "--mock-accent": preview.accent } as CSSProperties}
      aria-hidden="true"
    >
      <div className="mock-chrome">
        <span className="mock-dots"><i /><i /><i /></span>
        <span className="mock-url">{preview.domain}</span>
        <span className="mock-live-dot" />
      </div>
      <div className="mock-app">
        <aside className="mock-side">
          <div className="mock-brand">
            <span className="mock-logo">{project.symbol}</span>
            {project.name}
          </div>
          <nav>
            {preview.nav.map((item, index) => (
              <span key={item.en} className={index === 0 ? "active" : undefined}>{tr(item)}</span>
            ))}
          </nav>
        </aside>
        <div className="mock-main">
          <div className="mock-head">
            <span className="mock-headline">{tr(preview.headline)}</span>
            <span className="mock-badge">{tr(preview.badge)}</span>
          </div>
          <div className="mock-stats">
            {preview.stats.map((stat) => (
              <div className="mock-stat" key={stat.label.en}>
                <small>{tr(stat.label)}</small>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
          <div className="mock-cards">
            {preview.cards.map((card) => (
              <div className="mock-card" key={card.title.en}>
                <span className="mock-card-dot" />
                <div>
                  <strong>{tr(card.title)}</strong>
                  <small>{tr(card.meta)}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
