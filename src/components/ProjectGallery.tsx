import { useState } from "react";
import { Camera } from "lucide-react";
import type { Language, Project } from "../data";
import type { Translation } from "../translations";

interface ProjectGalleryProps {
  project: Project;
  language: Language;
  t: Translation;
}

export function ProjectGallery({ project, language, t }: ProjectGalleryProps) {
  const shots = project.screenshots;
  const [active, setActive] = useState(0);
  const current = shots[active] ?? shots[0];
  const total = String(shots.length).padStart(2, "0");

  return (
    <section className="project-gallery" aria-label={t.preview.screenshots}>
      <figure className="gallery-stage">
        <img
          key={current.src}
          className="gallery-main"
          src={current.src}
          srcSet={`${current.small} 720w, ${current.src} 1440w`}
          sizes="(max-width: 800px) 100vw, 760px"
          width={1440}
          height={900}
          alt={current.alt[language]}
          loading="lazy"
          decoding="async"
        />
        <span className="gallery-badge"><Camera size={13} />{t.preview.liveBadge}</span>
      </figure>

      {shots.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label={t.preview.screenshots}>
          {shots.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              className={index === active ? "gallery-thumb active" : "gallery-thumb"}
              onClick={() => setActive(index)}
              aria-label={`${t.preview.showCapture} ${index + 1} : ${shot.alt[language]}`}
              aria-pressed={index === active}
            >
              <img src={shot.small} width={720} height={450} alt="" loading="lazy" decoding="async" />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      )}

      <p className="gallery-caption">
        <span className="mono-label">{String(active + 1).padStart(2, "0")} / {total}</span>
        {t.preview.screenshotsHint}
      </p>
    </section>
  );
}
