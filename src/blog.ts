import type { Language } from "./data";

export interface BlogArticle {
  slug: string;
  lang: Language;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  image?: string;
  ogImage?: string;
  content: string;
  readingMinutes: number;
}

const markdownFiles = import.meta.glob("./content/blog/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default"
}) as Record<string, string>;

function parseValue(value: string): string | string[] {
  const trimmed = value.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed.slice(1, -1).split(",").map((part) => part.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean);
  }
  return trimmed.replace(/^['"]|['"]$/g, "");
}

function parseMarkdownFile(path: string, raw: string): BlogArticle {
  const match = raw.replace(/^\uFEFF/, "").match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter in ${path}`);

  const metadata: Record<string, string | string[]> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator < 1) continue;
    metadata[line.slice(0, separator).trim()] = parseValue(line.slice(separator + 1));
  }

  const lang: Language = path.includes("/en/") ? "en" : "fr";
  const slug = path.split("/").pop()!.replace(/\.md$/i, "");
  const required = ["title", "description", "publishedAt"] as const;
  for (const key of required) {
    if (typeof metadata[key] !== "string" || !metadata[key]) {
      throw new Error(`Missing ${key} in ${path}`);
    }
  }

  const content = match[2].trim();
  const words = content.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  const tags = metadata.tags;
  const image = metadata.image;
  const ogImage = metadata.ogImage;

  return {
    slug,
    lang,
    title: metadata.title as string,
    description: metadata.description as string,
    publishedAt: metadata.publishedAt as string,
    updatedAt: typeof metadata.updatedAt === "string" ? metadata.updatedAt : undefined,
    tags: Array.isArray(tags) ? tags : [],
    image: typeof image === "string" ? image : undefined,
    ogImage: typeof ogImage === "string" ? ogImage : undefined,
    content,
    readingMinutes: Math.max(1, Math.ceil(words / 220))
  };
}

export const blogArticles = Object.entries(markdownFiles)
  .map(([path, raw]) => parseMarkdownFile(path, raw))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const articleKeys = new Set(blogArticles.map((article) => `${article.lang}:${article.slug}`));
for (const article of blogArticles) {
  const otherLanguage: Language = article.lang === "fr" ? "en" : "fr";
  if (!articleKeys.has(`${otherLanguage}:${article.slug}`)) {
    throw new Error(`Blog article "${article.slug}" must have both French and English versions.`);
  }
}

export function getBlogArticle(slug: string, lang: Language): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug && article.lang === lang);
}

export function blogPath(lang: Language, slug?: string): string {
  const prefix = lang === "en" ? "/en/blog/" : "/blog/";
  return slug ? `${prefix}${slug}/` : prefix;
}
