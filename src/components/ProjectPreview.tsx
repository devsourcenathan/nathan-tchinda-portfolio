import { useState } from "react";
import { Loader2 } from "lucide-react";
import type { Language, Project } from "../data";
import type { Translation } from "../translations";
import { ProjectMock } from "./ProjectMock";

interface ProjectPreviewProps {
  project: Project;
  language: Language;
  t: Translation;
}

export function ProjectPreview({ project, language, t }: ProjectPreviewProps) {
  const [mode, setMode] = useState<"live" | "demo">(project.embeddable ? "live" : "demo");
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="modal-preview">
      {project.embeddable && (
        <div className="preview-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "live"}
            className={mode === "live" ? "active" : undefined}
            onClick={() => setMode("live")}
          >
            {t.preview.live}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "demo"}
            className={mode === "demo" ? "active" : undefined}
            onClick={() => setMode("demo")}
          >
            {t.preview.demo}
          </button>
        </div>
      )}

      <div className="modal-stage">
        {mode === "live" && project.embeddable ? (
          <div className="live-frame-wrap">
            {!loaded && (
              <div className="frame-loading">
                <Loader2 size={16} className="spin" />
                {t.preview.loading}
              </div>
            )}
            <iframe
              key={project.url}
              src={project.url}
              title={`${project.name} — ${t.preview.iframeTitle}`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : (
          <>
            <ProjectMock project={project} language={language} size="large" />
            <p className="mock-note">
              {project.embeddable ? t.preview.mockNote : t.preview.blockedNote}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
