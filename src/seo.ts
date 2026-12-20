import { profile, projects, services, type Language } from "./data";
import { homePath, projectPath, type Route } from "./router";
import { translations } from "./translations";
import { blogPath, getBlogArticle } from "./blog";

export const SITE_URL = "https://nathantchinda.sekuu.com";

export interface SeoAlternate {
  hreflang: string;
  href: string;
}

export interface Seo {
  lang: Language;
  title: string;
  description: string;
  canonical: string | null;
  alternates: SeoAlternate[];
  ogType: "website" | "article";
  ogLocale: string;
  ogLocaleAlternate: string;
  ogImage: string;
  ogImageAlt: string;
  robots: string;
  jsonLd: Record<string, unknown> | null;
  articlePublishedAt?: string;
  articleModifiedAt?: string;
  articleAuthor?: string;
}

function personNode(lang: Language) {
  const socials = profile.socials.filter((social) => social.url).map((social) => social.url);
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/profil.jpg`,
    jobTitle: lang === "fr" ? "Développeur Fullstack" : "Fullstack Developer",
    description:
      lang === "fr"
        ? "Développeur fullstack indépendant basé au Cameroun, créateur de plateformes SaaS, applications fintech, web et mobiles, et d'outils IA."
        : "Independent fullstack developer based in Cameroon, building SaaS platforms, fintech products, web and mobile applications and AI-powered tools.",
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressCountry: "CM" },
    knowsLanguage: ["fr", "en"],
    knowsAbout:
      lang === "fr"
        ? ["Développement web", "SaaS", "React", "Next.js", "TypeScript", "Laravel", "Flutter", "IA appliquée", "Agents LLM", "Automatisation", "Cloud & DevOps"]
        : ["Web development", "SaaS", "React", "Next.js", "TypeScript", "Laravel", "Flutter", "Applied AI", "LLM agents", "Automation", "Cloud & DevOps"],
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title[lang],
        description: service.description[lang],
        provider: { "@id": `${SITE_URL}/#person` }
      }
    })),
    ...(socials.length > 0 ? { sameAs: socials } : {})
  };
}

function homeSeo(lang: Language): Seo {
  const meta = translations[lang].meta;
  const frAlt = `${SITE_URL}${homePath("fr")}`;
  const enAlt = `${SITE_URL}${homePath("en")}`;
  const faq = translations[lang].faq;
  return {
    lang,
    title: meta.title,
    description: meta.description,
    canonical: `${SITE_URL}${homePath(lang)}`,
    alternates: [
      { hreflang: "fr", href: frAlt },
      { hreflang: "en", href: enAlt },
      { hreflang: "x-default", href: frAlt }
    ],
    ogType: "website",
    ogLocale: lang === "fr" ? "fr_FR" : "en_US",
    ogLocaleAlternate: lang === "fr" ? "en_US" : "fr_FR",
    ogImage: `${SITE_URL}/og-image.png`,
    ogImageAlt: lang === "fr" ? "Nathan Tchinda — Développeur Fullstack" : "Nathan Tchinda — Fullstack Developer",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode(lang),
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "Nathan Tchinda — Portfolio",
          inLanguage: ["fr", "en"],
          publisher: { "@id": `${SITE_URL}/#person` }
        },
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}${homePath(lang)}#faq`,
          inLanguage: lang,
          mainEntity: faq.items.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
        }
      ]
    }
  };
}

function projectSeo(projectId: string, lang: Language): Seo {
  const project = projects.find((item) => item.id === projectId)!;
  const pathFr = projectPath("fr", project.id);
  const pathEn = projectPath("en", project.id);
  const path = lang === "fr" ? pathFr : pathEn;
  const typePart = project.type[lang].split("·")[1]?.trim() || project.type[lang];
  const home = homePath(lang);

  return {
    lang,
    title: `${project.name} — ${typePart} | Nathan Tchinda`,
    description: project.description[lang],
    canonical: `${SITE_URL}${path}`,
    alternates: [
      { hreflang: "fr", href: `${SITE_URL}${pathFr}` },
      { hreflang: "en", href: `${SITE_URL}${pathEn}` },
      { hreflang: "x-default", href: `${SITE_URL}${pathFr}` }
    ],
    ogType: "article",
    ogLocale: lang === "fr" ? "fr_FR" : "en_US",
    ogLocaleAlternate: lang === "fr" ? "en_US" : "fr_FR",
    ogImage: `${SITE_URL}${project.ogImage}`,
    ogImageAlt: `${project.name} — ${project.type[lang]}`,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode(lang),
        {
          "@type": "CreativeWork",
          "@id": `${SITE_URL}${path}#project`,
          name: project.name,
          description: project.description[lang],
          url: `${SITE_URL}${path}`,
          image: `${SITE_URL}${project.ogImage}`,
          inLanguage: lang,
          genre: project.type[lang],
          keywords: project.tags.join(", "),
          creator: { "@id": `${SITE_URL}/#person` },
          sameAs: project.url
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Nathan Tchinda",
              item: `${SITE_URL}${home}`
            },
            {
              "@type": "ListItem",
              position: 2,
              name: project.name,
              item: `${SITE_URL}${path}`
            }
          ]
        }
      ]
    }
  };
}

function blogSeo(lang: Language): Seo {
  const pathFr = blogPath("fr");
  const pathEn = blogPath("en");
  const path = blogPath(lang);
  const title = lang === "fr" ? "Blog — Nathan Tchinda, développeur fullstack" : "Blog — Nathan Tchinda, Fullstack Developer";
  const description = lang === "fr"
    ? "Articles et conseils pratiques sur la création de produits numériques, de SaaS et de logiciels utiles."
    : "Articles and practical notes on building digital products, SaaS and useful software.";
  return {
    lang, title, description, canonical: `${SITE_URL}${path}`,
    alternates: [
      { hreflang: "fr", href: `${SITE_URL}${pathFr}` },
      { hreflang: "en", href: `${SITE_URL}${pathEn}` },
      { hreflang: "x-default", href: `${SITE_URL}${pathFr}` }
    ],
    ogType: "website", ogLocale: lang === "fr" ? "fr_FR" : "en_US",
    ogLocaleAlternate: lang === "fr" ? "en_US" : "fr_FR",
    ogImage: `${SITE_URL}/og-image.png`,
    ogImageAlt: lang === "fr" ? "Blog de Nathan Tchinda" : "Nathan Tchinda's blog",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${SITE_URL}${path}#blog`,
      name: title,
      description,
      url: `${SITE_URL}${path}`,
      inLanguage: lang,
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` }
    }
  };
}

function articleSeo(slug: string, lang: Language): Seo {
  const article = getBlogArticle(slug, lang)!;
  const path = blogPath(lang, slug);
  const pathFr = blogPath("fr", slug);
  const pathEn = blogPath("en", slug);
  const home = homePath(lang);
  const blog = blogPath(lang);
  const articleImage = article.ogImage || article.image;
  const ogImage = articleImage && /^https?:\/\//i.test(articleImage)
    ? articleImage
    : `${SITE_URL}${articleImage?.startsWith("/") ? articleImage : "/og-image.png"}`;

  return {
    lang,
    title: `${article.title} | Nathan Tchinda`,
    description: article.description,
    canonical: `${SITE_URL}${path}`,
    alternates: [
      { hreflang: "fr", href: `${SITE_URL}${pathFr}` },
      { hreflang: "en", href: `${SITE_URL}${pathEn}` },
      { hreflang: "x-default", href: `${SITE_URL}${pathFr}` }
    ],
    ogType: "article",
    ogLocale: lang === "fr" ? "fr_FR" : "en_US",
    ogLocaleAlternate: lang === "fr" ? "en_US" : "fr_FR",
    ogImage,
    ogImageAlt: article.title,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    articlePublishedAt: article.publishedAt,
    articleModifiedAt: article.updatedAt || article.publishedAt,
    articleAuthor: profile.name,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode(lang),
        {
          "@type": "BlogPosting",
          "@id": `${SITE_URL}${path}#article`,
          headline: article.title,
          description: article.description,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt || article.publishedAt,
          author: { "@id": `${SITE_URL}/#person` },
          publisher: { "@id": `${SITE_URL}/#person` },
          mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
          image: ogImage,
          inLanguage: lang,
          keywords: article.tags.join(", ")
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: profile.name, item: `${SITE_URL}${home}` },
            { "@type": "ListItem", position: 2, name: lang === "fr" ? "Blog" : "Blog", item: `${SITE_URL}${blog}` },
            { "@type": "ListItem", position: 3, name: article.title, item: `${SITE_URL}${path}` }
          ]
        }
      ]
    }
  };
}

export function getSeo(route: Route): Seo {
  if (route.kind === "home") return homeSeo(route.lang);
  if (route.kind === "project") return projectSeo(route.projectId, route.lang);
  if (route.kind === "blog") return blogSeo(route.lang);
  if (route.kind === "article" && getBlogArticle(route.slug, route.lang)) return articleSeo(route.slug, route.lang);
  return {
    lang: "fr",
    title: "Page introuvable — Nathan Tchinda",
    description: "La page demandée n'existe pas ou a été déplacée.",
    canonical: null,
    alternates: [],
    ogType: "website",
    ogLocale: "fr_FR",
    ogLocaleAlternate: "en_US",
    ogImage: `${SITE_URL}/og-image.png`,
    ogImageAlt: "Nathan Tchinda — Développeur Fullstack",
    robots: "noindex, follow",
    jsonLd: null
  };
}
