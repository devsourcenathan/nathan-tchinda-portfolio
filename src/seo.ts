import { profile, projects, type Language } from "./data";
import { homePath, projectPath, type Route } from "./router";
import { translations } from "./translations";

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
  robots: string;
  jsonLd: Record<string, unknown> | null;
}

function personNode(lang: Language) {
  const socials = profile.socials.map((social) => social.url);
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/profil.jpg`,
    jobTitle: lang === "fr" ? "Développeur Fullstack" : "Fullstack Developer",
    description:
      lang === "fr"
        ? "Développeur fullstack indépendant basé au Cameroun, créateur de plateformes SaaS, applications fintech, web et mobiles."
        : "Independent fullstack developer based in Cameroon, building SaaS platforms, fintech products, web and mobile applications.",
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressCountry: "CM" },
    knowsLanguage: ["fr", "en"],
    knowsAbout:
      lang === "fr"
        ? ["Développement web", "SaaS", "React", "Next.js", "TypeScript", "Laravel", "Flutter", "Automatisation"]
        : ["Web development", "SaaS", "React", "Next.js", "TypeScript", "Laravel", "Flutter", "Automation"],
    ...(socials.length > 0 ? { sameAs: socials } : {})
  };
}

function homeSeo(lang: Language): Seo {
  const meta = translations[lang].meta;
  const frAlt = `${SITE_URL}${homePath("fr")}`;
  const enAlt = `${SITE_URL}${homePath("en")}`;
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
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode(lang),
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: lang === "fr" ? "Nathan Tchinda — Portfolio" : "Nathan Tchinda — Portfolio",
          inLanguage: ["fr", "en"],
          publisher: { "@id": `${SITE_URL}/#person` }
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
    ogImage: `${SITE_URL}/og-image.png`,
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

export function getSeo(route: Route): Seo {
  if (route.kind === "home") return homeSeo(route.lang);
  if (route.kind === "project") return projectSeo(route.projectId, route.lang);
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
    robots: "noindex, follow",
    jsonLd: null
  };
}
