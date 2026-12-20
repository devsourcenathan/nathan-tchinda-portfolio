import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const TEMPLATE_PATH = path.join(DIST, "index.html");
const SITE_URL = "https://nathantchinda.sekuu.com";

const serverModule = await import(
  pathToFileURL(path.join(ROOT, "dist-ssr", "entry-server.js")).href
);
const render = serverModule.render;
const paths = serverModule.routePaths();
const entries = serverModule.sitemapEntries();

function inlineStylesheet(html) {
  return html.replace(
    /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/,
    (match, href) => {
      const cssPath = path.join(DIST, href.replace(/^\//, ""));
      if (!fs.existsSync(cssPath)) return match;
      const css = fs.readFileSync(cssPath, "utf8").replace(/<\/style/gi, "<\\/style");
      return `<style>${css}</style>`;
    }
  );
}

const template = inlineStylesheet(fs.readFileSync(TEMPLATE_PATH, "utf8"));

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function setMeta(html, attr, key, content) {
  const re = new RegExp(`<meta\\s+${attr}="${escapeRegExp(key)}"[^>]*>`);
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
  if (re.test(html)) return html.replace(re, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function renderHead(templateHtml, seo) {
  let html = templateHtml;

  html = html.replace(/<html\s+lang="[^"]*">/, `<html lang="${seo.lang}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(seo.title)}</title>`);

  html = setMeta(html, "name", "description", seo.description);
  html = setMeta(html, "name", "robots", seo.robots);
  html = setMeta(html, "property", "og:type", seo.ogType);
  html = setMeta(html, "property", "og:title", seo.title);
  html = setMeta(html, "property", "og:description", seo.description);
  html = setMeta(html, "property", "og:locale", seo.ogLocale);
  html = setMeta(html, "property", "og:locale:alternate", seo.ogLocaleAlternate);
  html = setMeta(html, "property", "og:image", seo.ogImage);
  html = setMeta(html, "property", "og:image:width", "1200");
  html = setMeta(html, "property", "og:image:height", "630");
  html = setMeta(html, "property", "og:image:alt", seo.ogImageAlt);
  html = setMeta(html, "name", "twitter:title", seo.title);
  html = setMeta(html, "name", "twitter:description", seo.description);
  html = setMeta(html, "name", "twitter:image", seo.ogImage);
  html = setMeta(html, "name", "twitter:image:alt", seo.ogImageAlt);

  if (seo.articlePublishedAt) {
    html = setMeta(html, "property", "article:published_time", seo.articlePublishedAt);
    html = setMeta(html, "property", "article:modified_time", seo.articleModifiedAt || seo.articlePublishedAt);
    html = setMeta(html, "property", "article:author", seo.articleAuthor || "Nathan Tchinda");
  }

  if (seo.canonical) {
    html = setMeta(html, "property", "og:url", seo.canonical);
    const canonicalTag = `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`;
    if (/<link\s+rel="canonical"[^>]*>/.test(html)) {
      html = html.replace(/<link\s+rel="canonical"[^>]*>/, canonicalTag);
    } else {
      html = html.replace("</head>", `    ${canonicalTag}\n  </head>`);
    }
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/, "");
  }

  html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>/g, "");
  if (seo.alternates.length > 0) {
    const alternateTags = seo.alternates
      .map((alt) => `<link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" />`)
      .join("\n    ");
    html = html.replace("</head>", `    ${alternateTags}\n  </head>`);
  }

  if (seo.jsonLd) {
    const jsonLd = JSON.stringify(seo.jsonLd, null, 2).replace(/</g, "\\u003c");
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      () => `<script type="application/ld+json">\n${jsonLd}\n    </script>`
    );
  } else {
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  }

  return html;
}

function pageHtml(templateHtml, routePath) {
  const { html, seo } = render(routePath);
  let output = renderHead(templateHtml, seo);
  if ((routePath === "/" || routePath === "/en/") && !output.includes('rel="preload" as="image"')) {
    output = output.replace(
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <link rel="preload" as="image" type="image/webp" href="/profil-640.webp" imagesrcset="/profil-640.webp 640w, /profil-1000.webp 1000w" imagesizes="(max-width: 480px) 82vw, (max-width: 980px) 74vw, 340px" fetchpriority="high" />'
    );
  }
  output = output.replace(
    '<div id="root"></div>',
    () => `<div id="root">${html}</div>`
  );
  return output;
}

function outputFile(routePath) {
  if (routePath === "/") return TEMPLATE_PATH;
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  return path.join(DIST, clean, "index.html");
}

let renderedCount = 0;
for (const routePath of paths) {
  const file = outputFile(routePath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, pageHtml(template, routePath), "utf8");
  renderedCount += 1;
}

// Real 404 page: Cloudflare Pages serves dist/404.html with HTTP 404 status.
fs.writeFileSync(path.join(DIST, "404.html"), pageHtml(template, "/404"), "utf8");
renderedCount += 1;

// Sitemap with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = entries
  .flatMap((entry) => [
    { loc: `${SITE_URL}${entry.fr}`, alternates: entry },
    { loc: `${SITE_URL}${entry.en}`, alternates: entry }
  ])
  .map(({ loc, alternates }) => {
    const links = [
      `<xhtml:link rel="alternate" hreflang="fr" href="${SITE_URL}${alternates.fr}" />`,
      `<xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${alternates.en}" />`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${alternates.xDefault}" />`
    ].join("\n    ");
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${loc === `${SITE_URL}/` || loc === `${SITE_URL}/en/` ? "1.0" : "0.8"}</priority>\n    ${links}\n  </url>`;
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapUrls}\n</urlset>\n`;

fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap, "utf8");
fs.writeFileSync(path.join(ROOT, "public", "sitemap.xml"), sitemap, "utf8");

console.log(`Prerendered ${renderedCount} pages + sitemap (${entries.length * 2} URLs).`);
