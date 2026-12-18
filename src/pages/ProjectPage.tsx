import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { projects, type Language, type Project } from "../data";
import type { Translation } from "../translations";
import { homePath, projectPath } from "../router";
import { ProjectGallery } from "../components/ProjectGallery";

interface ProjectPageProps {
  project: Project;
  number: string;
  language: Language;
  t: Translation;
}

export function ProjectPage({ project, number, language, t }: ProjectPageProps) {
  const home = homePath(language);
  const otherProjects = projects.filter((item) => item.id !== project.id);

  return (
    <article className="project-page container-shell">
      <a href={`${home}#work`} className="text-link project-back">
        <ArrowLeft size={15} />
        {t.preview.back}
      </a>

      <header className="project-hero">
        <div>
          <div className="eyebrow">{number} — {t.preview.eyebrow}</div>
          <h1>{project.name}</h1>
        </div>
        <div>
          <span className="modal-type">{project.type[language]}</span>
          <p className="project-hero-desc">{project.description[language]}</p>
          <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
      </header>

      <div className="project-page-body">
        <ProjectGallery project={project} language={language} t={t} />

        <aside className="modal-info">
          <p className="modal-long">{project.longDescription[language]}</p>

          <div className="modal-meta">
            <div>
              <small>{t.preview.role}</small>
              <span>{project.role[language]}</span>
            </div>
            <div>
              <small>{t.preview.year}</small>
              <span>{project.year}</span>
            </div>
          </div>

          <div className="modal-section">
            <span className="mono-label">{t.preview.highlights}</span>
            <ul className="modal-features">
              {project.features.map((feature) => (
                <li key={feature.title.en}>
                  <Check size={15} />
                  <div>
                    <strong>{feature.title[language]}</strong>
                    <p>{feature.text[language]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <a href={project.url} target="_blank" rel="noopener noreferrer" className="modal-external">
            {t.preview.external}
            <ArrowUpRight size={15} />
          </a>
        </aside>
      </div>

      <section className="other-projects" aria-label={t.preview.otherProjects}>
        <span className="mono-label">{t.preview.otherProjects}</span>
        <div className="other-projects-grid">
          {otherProjects.map((item) => (
            <a key={item.id} href={projectPath(language, item.id)} className="other-project-link">
              <img
                src={item.coverSmall}
                alt=""
                width={480}
                height={300}
                loading="lazy"
                decoding="async"
              />
              <span>
                <strong>{item.name}</strong>
                <small>{item.type[language]}</small>
              </span>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
