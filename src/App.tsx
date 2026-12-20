import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { projects } from "./data";
import { getBlogArticle } from "./blog";
import { translations } from "./translations";
import { homePath, type Route } from "./router";
import { getSeo } from "./seo";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";
import { BlogIndexPage, BlogPostPage } from "./pages/BlogPages";

function App({ route }: { route: Route }) {
  const language = route.lang;
  const t = translations[language];
  const seo = getSeo(route);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
  }, [language, seo.title, seo.description]);

  const projectIndex = route.kind === "project"
    ? projects.findIndex((project) => project.id === route.projectId)
    : -1;
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const article = route.kind === "article" ? getBlogArticle(route.slug, route.lang) : undefined;

  return (
    <div id="top" className="min-h-screen bg-ink text-white">
      <a href="#main-content" className="skip-link">{t.skip}</a>
      <SiteHeader route={route} t={t} />
      <main id="main-content" className="relative z-10" tabIndex={-1}>
        {route.kind === "home" && <HomePage language={language} t={t} />}

        {route.kind === "project" && project && (
          <ProjectPage
            project={project}
            number={String(projectIndex + 1).padStart(2, "0")}
            language={language}
            t={t}
          />
        )}

        {route.kind === "blog" && <BlogIndexPage language={language} />}
        {route.kind === "article" && article && <BlogPostPage article={article} language={language} />}

        {route.kind === "notFound" && (
          <section className="not-found container-shell" aria-labelledby="not-found-title">
            <div className="eyebrow">{t.notFound.eyebrow}</div>
            <h1 id="not-found-title" className="section-title">
              {t.notFound.title}<br />
              <span className="text-acid">{t.notFound.accent}</span>
            </h1>
            <p className="not-found-text">{t.notFound.text}</p>
            <a href={homePath(language)} className="button-primary">
              {t.notFound.cta}<ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </section>
        )}
      </main>
      <SiteFooter language={language} t={t} />
      <Analytics />
    </div>
  );
}

export default App;
