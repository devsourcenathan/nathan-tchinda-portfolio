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
  /**
   * Add your real profile URLs here (GitHub, LinkedIn, etc.).
   * They are automatically added to the JSON-LD `sameAs` property and must be absolute URLs.
   */
  socials: [
    {
      label: "Github", url: "https://github.com/devsourcenathan"
    },
    {
      label: "LinkedIn", url: ""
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

export interface ProjectPreview {
  domain: string;
  accent: string;
  headline: Localized;
  badge: Localized;
  nav: Localized[];
  stats: { label: Localized; value: string }[];
  cards: { title: Localized; meta: Localized }[];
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
  /** Some sites block being embedded in an iframe (X-Frame-Options / CSP). */
  embeddable: boolean;
  accent: string;
  symbol: string;
  features: ProjectFeature[];
  preview: ProjectPreview;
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
    embeddable: false,
    accent: "from-violet-300/20 via-fuchsia-500/5 to-transparent",
    symbol: "E",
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
    ],
    preview: {
      domain: "events.sekuu.com",
      accent: "#c084fc",
      headline: { fr: "Mariage de Sarah & David", en: "Sarah & David's wedding" },
      badge: { fr: "Événement", en: "Event" },
      nav: [
        { fr: "Accueil", en: "Home" },
        { fr: "Programme", en: "Schedule" },
        { fr: "RSVP", en: "RSVP" },
        { fr: "Invités", en: "Guests" }
      ],
      stats: [
        { label: { fr: "Invités", en: "Guests" }, value: "120" },
        { label: { fr: "Confirmés", en: "Confirmed" }, value: "86" },
        { label: { fr: "Jours restants", en: "Days left" }, value: "24" }
      ],
      cards: [
        {
          title: { fr: "Cérémonie", en: "Ceremony" },
          meta: { fr: "15 juin · 16:00", en: "June 15 · 4:00 PM" }
        },
        {
          title: { fr: "Réception", en: "Reception" },
          meta: { fr: "Salle Horizon", en: "Horizon Hall" }
        },
        {
          title: { fr: "Réponses RSVP", en: "RSVP responses" },
          meta: { fr: "86 invités confirmés", en: "86 guests confirmed" }
        }
      ]
    }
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
    embeddable: true,
    accent: "from-lime-300/20 via-emerald-400/5 to-transparent",
    symbol: "N",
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
    ],
    preview: {
      domain: "neftya.sekuu.com",
      accent: "#c7f36b",
      headline: { fr: "Nouveau projet — Table basse", en: "New project — Coffee table" },
      badge: { fr: "Design 3D", en: "3D design" },
      nav: [
        { fr: "Projets", en: "Projects" },
        { fr: "Nouveau design", en: "New design" },
        { fr: "Bibliothèque", en: "Library" },
        { fr: "Exports", en: "Exports" }
      ],
      stats: [
        { label: { fr: "Vues 2D", en: "2D views" }, value: "4" },
        { label: { fr: "Vues 3D", en: "3D views" }, value: "2" },
        { label: { fr: "Plans prêts", en: "Plans ready" }, value: "Oui" }
      ],
      cards: [
        {
          title: { fr: "Table basse Oslo", en: "Oslo coffee table" },
          meta: { fr: "Structure chêne · Vue 3D prête", en: "Oak frame · 3D view ready" }
        },
        {
          title: { fr: "Étagère modulaire", en: "Modular shelf" },
          meta: { fr: "Plan de coupe · 4 pages", en: "Cut plan · 4 pages" }
        },
        {
          title: { fr: "Export atelier", en: "Workshop export" },
          meta: { fr: "PDF prêt à imprimer", en: "Print-ready PDF" }
        }
      ]
    }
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
    embeddable: true,
    accent: "from-green-300/20 via-emerald-500/5 to-transparent",
    symbol: "L",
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
    ],
    preview: {
      domain: "lakio.bessics.com",
      accent: "#a3e635",
      headline: { fr: "Tableau de bord — Boutique principale", en: "Dashboard — Main store" },
      badge: { fr: "Hors-ligne ✓", en: "Offline ✓" },
      nav: [
        { fr: "Tableau de bord", en: "Dashboard" },
        { fr: "Stock", en: "Inventory" },
        { fr: "Ventes", en: "Sales" },
        { fr: "Clients", en: "Customers" },
        { fr: "Rapports", en: "Reports" }
      ],
      stats: [
        { label: { fr: "Ventes du jour", en: "Today's sales" }, value: "1,2 M FCFA" },
        { label: { fr: "Produits", en: "Products" }, value: "184" },
        { label: { fr: "Alertes stock", en: "Stock alerts" }, value: "3" }
      ],
      cards: [
        {
          title: { fr: "Vente #1042 — Caisse", en: "Sale #1042 — Checkout" },
          meta: { fr: "Payée · Reçu envoyé", en: "Paid · Receipt sent" }
        },
        {
          title: { fr: "Stock faible", en: "Low stock" },
          meta: { fr: "12 produits à réapprovisionner", en: "12 products to restock" }
        },
        {
          title: { fr: "Meilleur produit", en: "Top product" },
          meta: { fr: "Chaise Oslo · 24 ventes", en: "Oslo chair · 24 sales" }
        }
      ]
    }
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
    tags: ["Next.js", "Lravel", "Fintech", "i18n", "SEO", "Paiements"],
    url: "https://transfergratis.com",
    embeddable: true,
    accent: "from-sky-300/20 via-blue-500/5 to-transparent",
    symbol: "T",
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
    ],
    preview: {
      domain: "transfergratis.com",
      accent: "#38bdf8",
      headline: { fr: "Envoyer de l'argent", en: "Send money" },
      badge: { fr: "Zéro frais", en: "Zero fees" },
      nav: [
        { fr: "Envoyer", en: "Send" },
        { fr: "Demander", en: "Request" },
        { fr: "Transferts", en: "Transfers" },
        { fr: "Taux de change", en: "Exchange rates" }
      ],
      stats: [
        { label: { fr: "Pays desservis", en: "Countries served" }, value: "12" },
        { label: { fr: "Frais de transfert", en: "Transfer fees" }, value: "0 $" },
        { label: { fr: "Délai moyen", en: "Average delivery" }, value: "2–3 min" }
      ],
      cards: [
        {
          title: { fr: "Canada → Cameroun", en: "Canada → Cameroon" },
          meta: { fr: "MTN MoMo · Orange Money", en: "MTN MoMo · Orange Money" }
        },
        {
          title: { fr: "Canada → Côte d'Ivoire", en: "Canada → Ivory Coast" },
          meta: { fr: "Mobile money · Banque", en: "Mobile money · Bank" }
        },
        {
          title: { fr: "Taux en direct", en: "Live exchange rate" },
          meta: { fr: "Mis à jour en temps réel", en: "Updated in real time" }
        }
      ]
    }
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
    embeddable: true,
    accent: "from-teal-300/20 via-teal-500/5 to-transparent",
    symbol: "C",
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
    ],
    preview: {
      domain: "chukchi.sekuu.com",
      accent: "#2dd4bf",
      headline: { fr: "Tontine des mamans — Yaoundé", en: "Community tontine — Yaoundé" },
      badge: { fr: "Sync hors-ligne", en: "Offline sync" },
      nav: [
        { fr: "Tontines", en: "Tontines" },
        { fr: "Cotisations", en: "Contributions" },
        { fr: "Versements", en: "Payouts" },
        { fr: "Membres", en: "Members" },
        { fr: "Profil", en: "Profile" }
      ],
      stats: [
        { label: { fr: "Membres", en: "Members" }, value: "12" },
        { label: { fr: "Cotisation", en: "Contribution" }, value: "25 000 FCFA" },
        { label: { fr: "Prochain tour", en: "Next payout" }, value: "Awa N." }
      ],
      cards: [
        {
          title: { fr: "Cotisations du mois", en: "This month's contributions" },
          meta: { fr: "10 / 12 membres à jour", en: "10 / 12 members up to date" }
        },
        {
          title: { fr: "Bénéficiaire du tour", en: "Current beneficiary" },
          meta: { fr: "Awa N. · Versement programmé", en: "Awa N. · Payout scheduled" }
        },
        {
          title: { fr: "Exporter le registre", en: "Export register" },
          meta: { fr: "PDF · Excel", en: "PDF · Excel" }
        }
      ]
    }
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
    embeddable: true,
    accent: "from-sky-300/20 via-blue-500/5 to-transparent",
    symbol: "S",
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
    ],
    preview: {
      domain: "sekuu.com",
      accent: "#60a5fa",
      headline: { fr: "Mon espace apprenant", en: "My learning space" },
      badge: { fr: "Apprentissage", en: "Learning" },
      nav: [
        { fr: "Catalogue", en: "Catalogue" },
        { fr: "Mes cours", en: "My courses" },
        { fr: "Progression", en: "Progress" },
        { fr: "Certificats", en: "Certificates" }
      ],
      stats: [
        { label: { fr: "Cours suivis", en: "Courses" }, value: "6" },
        { label: { fr: "Heures", en: "Hours" }, value: "18 h" },
        { label: { fr: "Progression", en: "Progress" }, value: "72 %" }
      ],
      cards: [
        {
          title: { fr: "Développement web", en: "Web development" },
          meta: { fr: "Module 4 / 8", en: "Module 4 / 8" }
        },
        {
          title: { fr: "Design d'interface", en: "Interface design" },
          meta: { fr: "Module 2 / 6", en: "Module 2 / 6" }
        },
        {
          title: { fr: "Projet final", en: "Final project" },
          meta: { fr: "En cours", en: "In progress" }
        }
      ]
    }
  },

];

export const services: {
  number: string;
  title: Localized;
  description: Localized;
  items: Localized[];
}[] = [
  {
    number: "01",
    title: { fr: "Développement web", en: "Web development" },
    description: {
      fr: "Des sites et applications web modernes et responsives, pensés autour de vos objectifs business.",
      en: "Modern, responsive websites and web applications designed around your business goals."
    },
    items: [
      { fr: "Sites vitrines", en: "Business websites" },
      { fr: "Applications web", en: "Web applications" },
      { fr: "Ingénierie frontend", en: "Frontend engineering" }
    ]
  },
  {
    number: "02",
    title: { fr: "Produits SaaS", en: "SaaS & product development" },
    description: {
      fr: "De l'idée produit à une application fiable que vos utilisateurs peuvent réellement utiliser au quotidien.",
      en: "From a clear product idea to a reliable application your users can actually work with."
    },
    items: [
      { fr: "Développement de MVP", en: "MVP development" },
      { fr: "Dashboards & plateformes", en: "Dashboards & platforms" },
      { fr: "Intégrations API", en: "API integrations" }
    ]
  },
  {
    number: "03",
    title: { fr: "Automatisation & intégrations", en: "Automation & integrations" },
    description: {
      fr: "Connectez vos outils, éliminez les tâches répétitives et fluidifiez vos opérations quotidiennes.",
      en: "Connect your tools, remove repetitive tasks and make everyday operations smoother."
    },
    items: [
      { fr: "Automatisation des workflows", en: "Workflow automation" },
      { fr: "Intégrations tierces", en: "Third-party integrations" },
      { fr: "Notifications & reporting", en: "Notifications & reporting" }
    ]
  },
  {
    number: "04",
    title: { fr: "Support technique", en: "Technical support" },
    description: {
      fr: "Un accompagnement technique concret pour améliorer, maintenir et faire évoluer votre produit existant.",
      en: "Practical engineering support to improve, maintain and ship your existing product."
    },
    items: [
      { fr: "Correction de bugs", en: "Bug fixing" },
      { fr: "Optimisation des performances", en: "Performance improvements" },
      { fr: "Déploiement & maintenance", en: "Deployment & maintenance" }
    ]
  }
];

export const skills = [
  { label: "Frontend", values: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", values: ["Laravel", "NestJS", "Node.js", "REST APIs"] },
  { label: "Mobile", values: ["Flutter", "Dart", "React Native"] },
  { label: "Infrastructure", values: ["Cloudflare", "Docker", "PostgreSQL", "CI/CD"] }
];
