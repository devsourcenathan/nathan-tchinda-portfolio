export type Language = "fr" | "en";

export interface Localized {
  fr: string;
  en: string;
}

export const profile = {
  name: "Nathan Tchinda",
  role: "Fullstack Developer",
  email: "tngislain@gmail.com",
  phone: "+237659497828",
  phoneDisplay: "+237 659 497 828",
  whatsapp: "https://wa.me/237659497828",
  location: "Cameroon · Working worldwide",
  availability: "Available for selected projects",
  cv: "/cv-nathan-tchinda.pdf",
  /**
   * Add your real profile URLs here (GitHub, LinkedIn, etc.).
   * They are automatically added to the JSON-LD `sameAs` property and must be absolute URLs.
   */
  socials: [
    {
      label: "Github", url: "https://github.com/devsourcenathan"
    },
    {
      label: "LinkedIn", url: "https://www.linkedin.com/in/nathantchinda"
    },
    {
      label: "Twitter (X)", url: ""
    }
  ] as { label: string; url: string }[]
};

export interface ProjectFeature {
  title: Localized;
  text: Localized;
}

export interface ProjectScreenshot {
  src: string;
  small: string;
  alt: Localized;
}

export interface Project {
  id: string;
  name: string;
  type: Localized;
  description: Localized;
  longDescription: Localized;
  role: Localized;
  year: string;
  tags: string[];
  url: string;
  accent: string;
  symbol: string;
  /** Real screenshot of the live landing page (WebP, 960×600). */
  cover: string;
  coverSmall: string;
  coverMedium: string;
  ogImage: string;
  /** Real screenshots shown on the project page. */
  screenshots: ProjectScreenshot[];
  features: ProjectFeature[];
}

export const projects: Project[] = [
  {
    id: "events",
    name: "Sekuu Events",
    type: {
      fr: "Événementiel · Plateforme de sites d'événements",
      en: "Events · Event website platform"
    },
    description: {
      fr: "Un produit pour créer des espaces numériques dédiés où les hôtes partagent les détails d'un événement et offrent une expérience mémorable à leurs invités.",
      en: "A product for creating dedicated digital spaces where hosts can share event details and give guests a clear, memorable experience."
    },
    longDescription: {
      fr: "Sekuu Events permet aux organisateurs de lancer rapidement une page événement complète : programme, informations pratiques et réponses des invités, le tout déployé sur une infrastructure Cloudflare rapide et fiable.",
      en: "Sekuu Events lets organisers launch a complete event page in minutes: schedule, practical information and guest responses, all deployed on fast, reliable Cloudflare infrastructure."
    },
    role: {
      fr: "Conception produit & développement fullstack",
      en: "Product design & fullstack development"
    },
    year: "2024",
    tags: ["React", "Hono", "Cloudflare", "SaaS"],
    url: "https://events.sekuu.com/",
    accent: "from-violet-300/20 via-fuchsia-500/5 to-transparent",
    symbol: "E",
    cover: "/projects/events/cover.webp",
    coverSmall: "/projects/events/cover-sm.webp",
    coverMedium: "/projects/events/cover-md.webp",
    ogImage: "/projects/events/og.jpg",
    screenshots: [
      {
        src: "/projects/events/01.webp",
        small: "/projects/events/01-sm.webp",
        alt: {
          fr: "Capture de la page d'accueil de Sekuu Events : « Votre mariage ou anniversaire, de l'invitation à l'entrée en salle »",
          en: "Screenshot of the Sekuu Events landing page: event websites for weddings and celebrations"
        }
      },
      {
        src: "/projects/events/02.webp",
        small: "/projects/events/02-sm.webp",
        alt: {
          fr: "Capture de la section réponses de Sekuu Events : plusieurs moments, une seule invitation",
          en: "Screenshot of Sekuu Events' RSVP section: multiple moments, a single invitation"
        }
      },
      {
        src: "/projects/events/03.webp",
        small: "/projects/events/03-sm.webp",
        alt: {
          fr: "Capture de la section invitations WhatsApp de Sekuu Events avec aperçu mobile",
          en: "Screenshot of Sekuu Events' WhatsApp invitations section with a mobile preview"
        }
      }
    ],
    features: [
      {
        title: { fr: "Pages événement dédiées", en: "Dedicated event pages" },
        text: {
          fr: "Chaque événement dispose de son propre espace en ligne, prêt à partager.",
          en: "Every event gets its own ready-to-share online space."
        }
      },
      {
        title: { fr: "Programme & informations", en: "Schedule & details" },
        text: {
          fr: "Les hôtes centralisent le déroulé, le lieu et les consignes pour les invités.",
          en: "Hosts centralise the schedule, venue and guest instructions in one place."
        }
      },
      {
        title: { fr: "Expérience invités", en: "Guest experience" },
        text: {
          fr: "Une interface claire et élégante, accessible sur mobile et desktop.",
          en: "A clear, elegant interface accessible on mobile and desktop."
        }
      }
    ]
  },
  {
    id: "neftya",
    name: "Neftya",
    type: {
      fr: "SaaS · Conception de mobilier",
      en: "SaaS · Furniture design"
    },
    description: {
      fr: "Un espace de travail numérique qui transforme des idées de mobilier en designs pratiques, vues 2D/3D et plans prêts pour la production.",
      en: "A digital workspace for turning furniture ideas into practical designs, 2D and 3D views, and production-ready plans."
    },
    longDescription: {
      fr: "Neftya accompagne les créateurs et ateliers de mobilier de l'idée initiale jusqu'au plan de fabrication. L'interface rassemble la conception assistée par IA, les vues 2D et 3D et l'export de plans utilisables en atelier.",
      en: "Neftya guides furniture makers and workshops from the first idea to the manufacturing plan. The interface combines AI-assisted design, 2D and 3D views and workshop-ready plan exports."
    },
    role: {
      fr: "Conception produit & développement fullstack",
      en: "Product design & fullstack development"
    },
    year: "2025",
    tags: ["React", "ThreeJs", "3D", "AI", "SaaS"],
    url: "https://neftya.sekuu.com/",
    accent: "from-lime-300/20 via-emerald-400/5 to-transparent",
    symbol: "N",
    cover: "/projects/neftya/cover.webp",
    coverSmall: "/projects/neftya/cover-sm.webp",
    coverMedium: "/projects/neftya/cover-md.webp",
    ogImage: "/projects/neftya/og.jpg",
    screenshots: [
      {
        src: "/projects/neftya/01.webp",
        small: "/projects/neftya/01-sm.webp",
        alt: {
          fr: "Capture de la page d'accueil de Neftya : « De l'inspiration au plan de fabrication, sans modélisation 3D »",
          en: "Screenshot of the Neftya landing page: from inspiration to a manufacturing plan without 3D modelling"
        }
      },
      {
        src: "/projects/neftya/02.webp",
        small: "/projects/neftya/02-sm.webp",
        alt: {
          fr: "Capture des 4 étapes Neftya : inspiration, conception 2D/3D, optimisation et débit, devis et exports",
          en: "Screenshot of Neftya's 4 steps: inspiration, 2D/3D design, optimisation and cutting, quotes and exports"
        }
      },
      {
        src: "/projects/neftya/03.webp",
        small: "/projects/neftya/03-sm.webp",
        alt: {
          fr: "Capture des publics cibles de Neftya : menuisiers et artisans, particuliers et ateliers de fabrication",
          en: "Screenshot of Neftya's target audiences: carpenters and craftsmen, DIY users and manufacturing workshops"
        }
      }
    ],
    features: [
      {
        title: { fr: "Conception 2D & 3D", en: "2D & 3D design" },
        text: {
          fr: "Visualisez chaque meuble sous plusieurs angles avant de lancer la fabrication.",
          en: "Preview every piece from multiple angles before manufacturing starts."
        }
      },
      {
        title: { fr: "Plans de production", en: "Production plans" },
        text: {
          fr: "Générez des plans clairs et exploitables directement en atelier.",
          en: "Generate clear, workshop-ready plans directly from the design."
        }
      },
      {
        title: { fr: "Assistant IA", en: "AI assistant" },
        text: {
          fr: "Passez d'une idée décrite en quelques mots à une première proposition structurée.",
          en: "Turn a short idea description into a structured first draft."
        }
      }
    ]
  },
  {
    id: "lakio",
    name: "Lakio",
    type: {
      fr: "SaaS · Gestion de stock, ventes & boutiques",
      en: "SaaS · Inventory, sales & store management"
    },
    description: {
      fr: "Une plateforme tout-en-un pour gérer stock, ventes, clients et abonnements — multi-boutiques, avec rôles d'équipe et fonctionnement hors-ligne.",
      en: "An all-in-one platform to manage inventory, sales, customers and subscriptions — multi-store, with team roles and offline-first operation."
    },
    longDescription: {
      fr: "Lakio réunit la gestion de stock, la caisse, les ventes et les abonnements dans une application PWA pensée pour les commerces qui travaillent parfois sans connexion fiable. Chaque organisation peut gérer plusieurs boutiques avec des accès distincts pour le propriétaire, le gérant et les vendeurs. Les données restent disponibles hors-ligne et se synchronisent automatiquement dès le retour du réseau.",
      en: "Lakio brings inventory management, point of sale, sales and subscriptions together in a PWA built for businesses that sometimes operate without a reliable connection. Each organisation can manage multiple stores with distinct access for owners, managers and sellers. Data stays available offline and syncs automatically as soon as the network returns."
    },
    role: {
      fr: "Conception produit & développement fullstack",
      en: "Product design & fullstack development"
    },
    year: "2025",
    tags: ["React", "Nest", "TypeScript", "PWA", "Offline-first", "SaaS"],
    url: "https://lakio.bessics.com",
    accent: "from-green-300/20 via-emerald-500/5 to-transparent",
    symbol: "L",
    cover: "/projects/lakio/cover.webp",
    coverSmall: "/projects/lakio/cover-sm.webp",
    coverMedium: "/projects/lakio/cover-md.webp",
    ogImage: "/projects/lakio/og.jpg",
    screenshots: [
      {
        src: "/projects/lakio/01.webp",
        small: "/projects/lakio/01-sm.webp",
        alt: {
          fr: "Capture de la page d'accueil de Lakio : « Gérez votre commerce simplement »",
          en: "Screenshot of the Lakio landing page: manage your business simply"
        }
      },
      {
        src: "/projects/lakio/02.webp",
        small: "/projects/lakio/02-sm.webp",
        alt: {
          fr: "Capture de la section fonctionnalités de Lakio : rôles, multi-boutiques, stock, ventes, abonnements et fournisseurs",
          en: "Screenshot of Lakio's features section: roles, multi-store, inventory, sales, subscriptions and suppliers"
        }
      },
      {
        src: "/projects/lakio/03.webp",
        small: "/projects/lakio/03-sm.webp",
        alt: {
          fr: "Capture de la section rôles et permissions de Lakio : propriétaire, gérant et vendeur",
          en: "Screenshot of Lakio's roles and permissions section: owner, manager and seller"
        }
      }
    ],
    features: [
      {
        title: { fr: "Stock & catalogue", en: "Inventory & catalogue" },
        text: {
          fr: "Catalogue produits, mouvements traçables et alertes automatiques de seuil.",
          en: "Product catalogue, traceable stock movements and automatic low-stock alerts."
        }
      },
      {
        title: { fr: "Ventes & caisse", en: "Sales & point of sale" },
        text: {
          fr: "Panier client, paiements multiples et reçus générés automatiquement.",
          en: "Customer cart, multiple payment methods and automatically generated receipts."
        }
      },
      {
        title: { fr: "Multi-boutiques", en: "Multi-store" },
        text: {
          fr: "Plusieurs points de vente depuis un seul compte, chacun avec son stock et ses statistiques.",
          en: "Multiple points of sale from a single account, each with its own stock and statistics."
        }
      },
      {
        title: { fr: "Hors-ligne & rôles", en: "Offline & roles" },
        text: {
          fr: "Continuez à encaisser sans internet et attribuez des permissions par rôle (propriétaire, gérant, vendeur).",
          en: "Keep selling without internet and assign role-based permissions (owner, manager, seller)."
        }
      }
    ]
  },
  {
    id: "transfergratis",
    name: "Transfergratis",
    type: {
      fr: "Fintech · Transfert d'argent Canada → Afrique",
      en: "Fintech · Money transfers Canada → Africa"
    },
    description: {
      fr: "Une application fintech agréée qui permet à la diaspora canadienne d'envoyer de l'argent vers 12 pays africains, sans frais et en quelques minutes.",
      en: "A regulated fintech platform helping the Canadian diaspora send money to 12 African countries with zero fees, in just a few minutes."
    },
    longDescription: {
      fr: "Transfergratis est un produit de OneTransfer Money Transfer Systems Inc., société canadienne enregistrée et agréée comme entreprise de services monétaires par CANAFE et l'AMF. Depuis son lancement en 2022, la plateforme facilite les transferts gratuits du Canada vers l'Afrique via virement bancaire ou carte, avec réception par mobile money (MTN MoMo, Orange Money) ou dépôt bancaire. Le site est bilingue français/anglais et intègre suivi des transactions, demandes de paiement, alertes de taux, vérification d'identité, programme de parrainage et contenus SEO (blog, pages pays, FAQ).",
      en: "Transfergratis is a product of OneTransfer Money Transfer Systems Inc., a Canadian company registered and licensed as a money services business by FINTRAC and the AMF. Since launching in 2022, the platform has enabled free transfers from Canada to Africa via bank transfer or card, with delivery through mobile money (MTN MoMo, Orange Money) or bank deposit. The website is bilingual French/English and includes transaction tracking, payment requests, rate alerts, identity verification, a referral programme and SEO content (blog, country pages, FAQ)."
    },
    role: {
      fr: "Développement web & plateforme fintech",
      en: "Web development & fintech platform"
    },
    year: "2024 — 2026",
    tags: ["Next.js", "Laravel", "Fintech", "i18n", "SEO", "Paiements"],
    url: "https://transfergratis.com",
    accent: "from-sky-300/20 via-blue-500/5 to-transparent",
    symbol: "T",
    cover: "/projects/transfergratis/cover.webp",
    coverSmall: "/projects/transfergratis/cover-sm.webp",
    coverMedium: "/projects/transfergratis/cover-md.webp",
    ogImage: "/projects/transfergratis/og.jpg",
    screenshots: [
      {
        src: "/projects/transfergratis/01.webp",
        small: "/projects/transfergratis/01-sm.webp",
        alt: {
          fr: "Capture de la page d'accueil de Transfergratis : transfert d'argent instantané vers l'Afrique sans frais, avec simulateur CAD vers XAF",
          en: "Screenshot of the Transfergratis landing page: instant zero-fee money transfers to Africa with a CAD to XAF calculator"
        }
      }
    ],
    features: [
      {
        title: { fr: "Transferts sans frais", en: "Zero-fee transfers" },
        text: {
          fr: "Envoi d'argent du Canada vers 12 pays africains, avec un taux de change transparent.",
          en: "Send money from Canada to 12 African countries with transparent exchange rates."
        }
      },
      {
        title: { fr: "Mobile money & banque", en: "Mobile money & banking" },
        text: {
          fr: "Réception en 2 à 3 minutes via MTN MoMo, Orange Money ou dépôt bancaire, financée par carte ou virement.",
          en: "Receive funds in 2–3 minutes via MTN MoMo, Orange Money or bank deposit, funded by card or bank transfer."
        }
      },
      {
        title: { fr: "Demandes & alertes de taux", en: "Payment requests & rate alerts" },
        text: {
          fr: "Demandez un paiement en quelques secondes et recevez une alerte dès que le taux s'améliore.",
          en: "Request a payment in seconds and get notified as soon as the exchange rate improves."
        }
      },
      {
        title: { fr: "Bilingue & SEO", en: "Bilingual & SEO" },
        text: {
          fr: "Architecture internationalisée FR/EN, pages pays, blog et métadonnées structurées pour le référencement.",
          en: "FR/EN internationalised architecture, country pages, blog and structured metadata for search engines."
        }
      }
    ]
  },
  {
    id: "chukkchi",
    name: "Chukkchi",
    type: {
      fr: "SaaS · Gestion de tontines",
      en: "SaaS · Tontine & savings groups"
    },
    description: {
      fr: "Une application PWA qui digitalise les tontines : membres, cotisations, tours de versement, sanctions et exports, même hors-ligne.",
      en: "A PWA that digitises tontines: members, contributions, payout schedules, penalties and exports, even offline."
    },
    longDescription: {
      fr: "Chukkchi remplace les carnets et les appels incessants par une application moderne de gestion de tontines, pensée pour l'Afrique. Les gestionnaires créent leurs groupes, ajoutent des membres, suivent les cotisations en temps réel, programment les versements aux bénéficiaires et choisissent le mode de collecte (centralisé ou direct). L'application gère aussi les sanctions et leurs contestations, l'export PDF/Excel, les notifications et un mode hors-ligne installable sur mobile.",
      en: "Chukkchi replaces paper notebooks and endless phone calls with a modern tontine management app built for Africa. Organisers create groups, add members, track contributions in real time, schedule payouts to beneficiaries and choose how contributions are collected (centralised or direct). It also handles penalties and disputes, PDF/Excel exports, notifications and an installable offline mode."
    },
    role: {
      fr: "Conception produit & développement fullstack",
      en: "Product design & fullstack development"
    },
    year: "2025",
    tags: ["React", "PWA", "Offline-first", "SaaS"],
    url: "https://chukchi.sekuu.com",
    accent: "from-teal-300/20 via-teal-500/5 to-transparent",
    symbol: "C",
    cover: "/projects/chukkchi/cover.webp",
    coverSmall: "/projects/chukkchi/cover-sm.webp",
    coverMedium: "/projects/chukkchi/cover-md.webp",
    ogImage: "/projects/chukkchi/og.jpg",
    screenshots: [
      {
        src: "/projects/chukkchi/01.webp",
        small: "/projects/chukkchi/01-sm.webp",
        alt: {
          fr: "Capture de la page d'accueil de Chukkchi : « La tontine réinventée », avec aperçu des cotisations en temps réel",
          en: "Screenshot of the Chukkchi landing page: reinventing tontine savings groups, with a real-time contributions preview"
        }
      },
      {
        src: "/projects/chukkchi/02.webp",
        small: "/projects/chukkchi/02-sm.webp",
        alt: {
          fr: "Capture de la section fonctionnalités de Chukkchi : gestion simplifiée, suivi en temps réel et sécurité renforcée",
          en: "Screenshot of Chukkchi's features section: simplified management, real-time tracking and enhanced security"
        }
      },
      {
        src: "/projects/chukkchi/03.webp",
        small: "/projects/chukkchi/03-sm.webp",
        alt: {
          fr: "Capture du parcours en 4 étapes de Chukkchi : créer, suivre les contributions, gérer les versements, contrôler",
          en: "Screenshot of Chukkchi's 4-step workflow: create, track contributions, manage payouts, stay in control"
        }
      }
    ],
    features: [
      {
        title: { fr: "Tontines & membres", en: "Tontines & members" },
        text: {
          fr: "Créez des tontines rotatives ou à objectif commun et gérez les participants et leurs rôles.",
          en: "Create rotating or shared-goal tontines and manage participants and their roles."
        }
      },
      {
        title: { fr: "Cotisations & versements", en: "Contributions & payouts" },
        text: {
          fr: "Suivez les paiements en temps réel et le programme des versements aux bénéficiaires.",
          en: "Track payments in real time and follow the payout schedule for each beneficiary."
        }
      },
      {
        title: { fr: "Sanctions & contestations", en: "Penalties & disputes" },
        text: {
          fr: "Sanctions automatiques en cas de retard, contestations et validation par l'administrateur.",
          en: "Automatic late-payment penalties, member disputes and administrator resolution."
        }
      },
      {
        title: { fr: "Hors-ligne & exports", en: "Offline & exports" },
        text: {
          fr: "PWA installable, synchronisation hors-ligne et export des cotisations en PDF ou Excel.",
          en: "Installable PWA, offline sync and contribution exports to PDF or Excel."
        }
      }
    ]
  },
  {
    id: "sekuu",
    name: "Sekuu",
    type: {
      fr: "EdTech · Plateforme d'apprentissage en ligne",
      en: "EdTech · Online learning platform"
    },
    description: {
      fr: "Une plateforme d'apprentissage qui connecte étudiants, formateurs et administrateurs à travers des parcours numériques structurés.",
      en: "A learning platform connecting students, instructors and administrators through structured digital learning experiences."
    },
    longDescription: {
      fr: "Sekuu centralise les cours, la progression des apprenants et la gestion des formateurs sur une plateforme unique. L'architecture modulaire facilite la publication de contenus, le suivi des inscriptions et les paiements en ligne.",
      en: "Sekuu centralises courses, learner progress and instructor management in a single platform. Its modular architecture makes content publishing, enrolment tracking and online payments straightforward."
    },
    role: {
      fr: "Conception produit & développement fullstack",
      en: "Product design & fullstack development"
    },
    year: "2024",
    tags: ["React", "Laravel", "EdTech", "Paiements"],
    url: "https://sekuu.com/",
    accent: "from-sky-300/20 via-blue-500/5 to-transparent",
    symbol: "S",
    cover: "/projects/sekuu/cover.webp",
    coverSmall: "/projects/sekuu/cover-sm.webp",
    coverMedium: "/projects/sekuu/cover-md.webp",
    ogImage: "/projects/sekuu/og.jpg",
    screenshots: [
      {
        src: "/projects/sekuu/01.webp",
        small: "/projects/sekuu/01-sm.webp",
        alt: {
          fr: "Capture de la page d'accueil de Sekuu : « Partagez votre savoir au monde », avec aperçu du tableau de bord formateur",
          en: "Screenshot of the Sekuu landing page: share your knowledge with the world, with an instructor dashboard preview"
        }
      },
      {
        src: "/projects/sekuu/02.webp",
        small: "/projects/sekuu/02-sm.webp",
        alt: {
          fr: "Capture de la section formateurs Sekuu : studio de création, monétisation flexible et audience africaine",
          en: "Screenshot of Sekuu's instructors section: creation studio, flexible monetisation and African audience"
        }
      },
      {
        src: "/projects/sekuu/03.webp",
        small: "/projects/sekuu/03-sm.webp",
        alt: {
          fr: "Capture du détail des fonctionnalités Sekuu : création de formations et live, monétisation et gestion des étudiants",
          en: "Screenshot of Sekuu's feature detail: course and live creation, monetisation and student management"
        }
      }
    ],
    features: [
      {
        title: { fr: "Parcours structurés", en: "Structured courses" },
        text: {
          fr: "Des modules progressifs pour guider les apprenants de la découverte à la maîtrise.",
          en: "Progressive modules guiding learners from discovery to mastery."
        }
      },
      {
        title: { fr: "Espaces formateurs", en: "Instructor spaces" },
        text: {
          fr: "Publiez et organisez vos contenus depuis un tableau de bord dédié.",
          en: "Publish and organise content from a dedicated dashboard."
        }
      },
      {
        title: { fr: "Administration & paiements", en: "Administration & payments" },
        text: {
          fr: "Gestion des utilisateurs, des inscriptions et des paiements en ligne.",
          en: "User management, enrolments and online payments in one place."
        }
      }
    ]
  }
];

export type ServiceIconKey = "code" | "layers" | "bot" | "workflow" | "smartphone" | "cloud";

export interface Service {
  number: string;
  icon: ServiceIconKey;
  title: Localized;
  description: Localized;
  items: Localized[];
}

export const services: Service[] = [
  {
    number: "01",
    icon: "code",
    title: { fr: "Développement web & applications", en: "Web development & applications" },
    description: {
      fr: "Sites vitrines, applications web et portails sur mesure : rapides, accessibles et pensés pour convertir.",
      en: "Business websites, web applications and custom portals that are fast, accessible and built to convert."
    },
    items: [
      { fr: "Sites & landing pages", en: "Websites & landing pages" },
      { fr: "Applications React / Next.js", en: "React / Next.js applications" },
      { fr: "API & backends Node, NestJS, Laravel", en: "Node, NestJS & Laravel APIs" },
      { fr: "Refonte & migration", en: "Redesign & migration" }
    ]
  },
  {
    number: "02",
    icon: "layers",
    title: { fr: "Produits SaaS & MVP", en: "SaaS & MVP products" },
    description: {
      fr: "De l'idée au produit lancé : architecture multi-tenant, authentification, facturation et tableaux de bord.",
      en: "From idea to launched product: multi-tenant architecture, authentication, billing and dashboards."
    },
    items: [
      { fr: "MVP en 4 à 8 semaines", en: "MVP in 4 to 8 weeks" },
      { fr: "Espaces clients & dashboards", en: "Customer portals & dashboards" },
      { fr: "Authentification & rôles", en: "Authentication & roles" },
      { fr: "Abonnements & facturation", en: "Subscriptions & billing" }
    ]
  },
  {
    number: "03",
    icon: "bot",
    title: { fr: "IA appliquée & agents LLM", en: "Applied AI & LLM agents" },
    description: {
      fr: "Intégrez l'IA là où elle crée vraiment de la valeur : assistants métiers, recherche augmentée (RAG), extraction et génération de contenu.",
      en: "Bring AI where it creates real value: business assistants, retrieval-augmented generation (RAG), data extraction and content generation."
    },
    items: [
      { fr: "Chatbots & assistants métiers", en: "Chatbots & business assistants" },
      { fr: "RAG sur vos documents", en: "RAG on your documents" },
      { fr: "Intégration OpenAI / Claude", en: "OpenAI / Claude integration" },
      { fr: "Garde-fous & évaluation", en: "Guardrails & evaluation" }
    ]
  },
  {
    number: "04",
    icon: "workflow",
    title: { fr: "Automatisation & intégrations", en: "Automation & integrations" },
    description: {
      fr: "Connectez vos outils et supprimez les tâches répétitives : devis, factures, CRM, e-mails, notifications et rapports.",
      en: "Connect your tools and remove repetitive work: quotes, invoices, CRM, emails, notifications and reports."
    },
    items: [
      { fr: "Workflows n8n, Make & webhooks", en: "n8n, Make & webhook workflows" },
      { fr: "Intégrations API & paiements", en: "API & payment integrations" },
      { fr: "Notifications & reporting", en: "Notifications & reporting" },
      { fr: "Synchronisation de données", en: "Data synchronisation" }
    ]
  },
  {
    number: "05",
    icon: "smartphone",
    title: { fr: "Applications mobiles & PWA", en: "Mobile apps & PWA" },
    description: {
      fr: "Des applications installables, rapides et utilisables hors-ligne, pour iOS, Android et le web.",
      en: "Installable, fast and offline-capable applications for iOS, Android and the web."
    },
    items: [
      { fr: "Flutter & React Native", en: "Flutter & React Native" },
      { fr: "PWA offline-first", en: "Offline-first PWA" },
      { fr: "Notifications push", en: "Push notifications" },
      { fr: "Mise en ligne App Store / Play Store", en: "App Store / Play Store release" }
    ]
  },
  {
    number: "06",
    icon: "cloud",
    title: { fr: "Cloud, DevOps & sécurité", en: "Cloud, DevOps & security" },
    description: {
      fr: "Déploiement fiable, supervision et sécurisation de votre plateforme, avec des coûts maîtrisés.",
      en: "Reliable deployment, monitoring and security for your platform, with controlled infrastructure costs."
    },
    items: [
      { fr: "Cloudflare, AWS & Docker", en: "Cloudflare, AWS & Docker" },
      { fr: "CI/CD & tests automatisés", en: "CI/CD & automated tests" },
      { fr: "Sécurité, sauvegardes & conformité", en: "Security, backups & compliance" },
      { fr: "Monitoring & performances", en: "Monitoring & performance" }
    ]
  }
];

export type SkillIconKey = "layout" | "server" | "smartphone" | "cloud" | "bot" | "compass";

export interface SkillGroup {
  icon: SkillIconKey;
  label: Localized;
  summary: Localized;
  values: string[];
}

export const skills: SkillGroup[] = [
  {
    icon: "layout",
    label: { fr: "Frontend", en: "Frontend" },
    summary: { fr: "Interfaces rapides, accessibles et maintenables.", en: "Fast, accessible and maintainable interfaces." },
    values: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"]
  },
  {
    icon: "server",
    label: { fr: "Backend & données", en: "Backend & data" },
    summary: { fr: "API robustes, modèles de données clairs et logique métier fiable.", en: "Robust APIs, clear data models and reliable business logic." },
    values: ["Node.js", "NestJS", "Laravel", "PostgreSQL", "REST & GraphQL", "Redis"]
  },
  {
    icon: "smartphone",
    label: { fr: "Mobile & PWA", en: "Mobile & PWA" },
    summary: { fr: "Des apps installables qui fonctionnent même hors-ligne.", en: "Installable apps that keep working offline." },
    values: ["Flutter", "Dart", "React Native", "PWA offline-first", "Firebase"]
  },
  {
    icon: "cloud",
    label: { fr: "Cloud & DevOps", en: "Cloud & DevOps" },
    summary: { fr: "Déploiements rapides, supervisés et sécurisés.", en: "Fast, monitored and secure deployments." },
    values: ["Cloudflare", "AWS", "Docker", "GitHub Actions", "CI/CD", "Linux"]
  },
  {
    icon: "bot",
    label: { fr: "IA & automatisation", en: "AI & automation" },
    summary: { fr: "Des workflows intelligents branchés sur vos outils.", en: "Smart workflows connected to your tools." },
    values: ["OpenAI", "Claude", "RAG", "n8n", "Make", "Webhooks"]
  },
  {
    icon: "compass",
    label: { fr: "Produit & architecture", en: "Product & architecture" },
    summary: { fr: "Du cadrage au lancement, des choix techniques qui durent.", en: "From scoping to launch, technical choices that last." },
    values: ["Figma", "UX/UI", "Architecture logicielle", "SEO technique", "Revue de code"]
  }
];
