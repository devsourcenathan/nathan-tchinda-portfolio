import { projects, type Language } from "./data";

export type Route =
  | { kind: "home"; lang: Language }
  | { kind: "project"; lang: Language; projectId: string }
  | { kind: "notFound"; lang: Language };

const projectIds = new Set(projects.map((project) => project.id));

export function parseRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/" || clean === "/fr") return { kind: "home", lang: "fr" };
  if (clean === "/en") return { kind: "home", lang: "en" };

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
  return homePath(target);
}

export function routePaths(): string[] {
  const paths: string[] = [homePath("fr"), homePath("en")];
  projects.forEach((project) => {
    paths.push(projectPath("fr", project.id));
    paths.push(projectPath("en", project.id));
  });
  return paths;
}
