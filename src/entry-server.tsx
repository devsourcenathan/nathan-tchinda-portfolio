import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { projects } from "./data";
import { parseRoute, routePaths } from "./router";
import { getSeo } from "./seo";
import { blogArticles, blogPath } from "./blog";

export { routePaths };

export function sitemapEntries() {
  return [
    { fr: "/", en: "/en/", xDefault: "/" },
    ...projects.map((project) => ({
      fr: `/projets/${project.id}/`,
      en: `/en/projects/${project.id}/`,
      xDefault: `/projets/${project.id}/`
    })),
    { fr: blogPath("fr"), en: blogPath("en"), xDefault: blogPath("fr") },
    ...blogArticles.filter((article) => article.lang === "fr").map((article) => ({
      fr: blogPath("fr", article.slug),
      en: blogPath("en", article.slug),
      xDefault: blogPath("fr", article.slug)
    }))
  ];
}

export function render(path: string) {
  const route = parseRoute(path);
  return {
    html: renderToStaticMarkup(<App route={route} />),
    seo: getSeo(route)
  };
}
