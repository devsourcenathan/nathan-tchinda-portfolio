import { projects, type Language } from "./data";
import { blogArticles, blogPath } from "./blog";

export type Route =
  | { kind: "home"; lang: Language }
  | { kind: "project"; lang: Language; projectId: string }
  | { kind: "blog"; lang: Language }
  | { kind: "article"; lang: Language; slug: string }
  | { kind: "notFound"; lang: Language };

const projectIds = new Set(projects.map((project) => project.id));
const articleSlugs = new Set(blogArticles.map((article) => article.slug));

export function parseRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/" || clean === "/fr") return { kind: "home", lang: "fr" };
  if (clean === "/en") return { kind: "home", lang: "en" };
  if (clean === "/blog") return { kind: "blog", lang: "fr" };
  if (clean === "/en/blog") return { kind: "blog", lang: "en" };

  const frArticleMatch = clean.match(/^\/blog\/([a-z0-9-]+)$/i);
  if (frArticleMatch && articleSlugs.has(frArticleMatch[1])) {
    return { kind: "article", lang: "fr", slug: frArticleMatch[1] };
  }

  const enArticleMatch = clean.match(/^\/en\/blog\/([a-z0-9-]+)$/i);
  if (enArticleMatch && articleSlugs.has(enArticleMatch[1])) {
    return { kind: "article", lang: "en", slug: enArticleMatch[1] };
  }

  const frMatch = clean.match(/^\/projets\/([a-z0-9-]+)$/i);
  if (frMatch && projectIds.has(frMatch[1])) {
    return { kind: "project", lang: "fr", projectId: frMatch[1] };
  }

  const enMatch = clean.match(/^\/en\/projects\/([a-z0-9-]+)$/i);
  if (enMatch && projectIds.has(enMatch[1])) {
    return { kind: "project", lang: "en", projectId: enMatch[1] };
  }

  return { kind: "notFound", lang: "fr" };
}

export function homePath(lang: Language): string {
  return lang === "en" ? "/en/" : "/";
}

export function projectPath(lang: Language, projectId: string): string {
  return lang === "en" ? `/en/projects/${projectId}/` : `/projets/${projectId}/`;
}

export function alternatePath(route: Route): string {
  const target: Language = route.lang === "fr" ? "en" : "fr";
  if (route.kind === "project") return projectPath(target, route.projectId);
  if (route.kind === "blog") return blogPath(target);
  if (route.kind === "article") return blogPath(target, route.slug);
  return homePath(target);
}

export function routePaths(): string[] {
  const paths: string[] = [homePath("fr"), homePath("en")];
  paths.push(blogPath("fr"), blogPath("en"));
  blogArticles.forEach((article) => paths.push(blogPath(article.lang, article.slug)));
  projects.forEach((project) => {
    paths.push(projectPath("fr", project.id));
    paths.push(projectPath("en", project.id));
  });
  return paths;
}
