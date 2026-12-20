# Nathan Tchinda — Portfolio

Portfolio bilingue FR/EN construit avec React, TypeScript, Vite et Tailwind CSS, prérendu en pages statiques et prévu pour un déploiement sur Cloudflare Pages.

## Fonctionnalités

- **6 projets** avec pages dédiées prérendues et **vraies captures d'écran** des sites en ligne (WebP optimisés, galerie de 3 captures par projet, image de couverture sur la home).
- **Pagination des projets** sur la home : 3 projets par page, contrôles accessibles (`aria-current`, libellés complets). Les 6 projets restent présents dans le HTML prérendu (les pages inactives sont masquées via `hidden`) pour le SEO.
- **Photo de profil dans le hero** (formats WebP 640/1000 px, préchargée avec `fetchpriority="high"`), ainsi que dans la section « À propos ».
- **CV en ligne** : bouton « Télécharger mon CV » dans le hero, la section « À propos », le contact, le footer et le menu mobile (`public/cv-nathan-tchinda.pdf`, 2 pages, généré à partir des données réelles du portfolio).
- **Services enrichis** (6 domaines : Web & applications, SaaS & MVP, IA appliquée & agents LLM, Automatisation & intégrations, Mobile & PWA, Cloud/DevOps & sécurité) et **section stack** par catégories avec icônes et tags.
- **FAQ** bilingue (intégrée aussi au JSON-LD `FAQPage`) et méthode de travail en 4 étapes.
- **Routes réelles FR/EN** :
  - `/` — accueil français
  - `/en/` — accueil anglais
  - `/projets/<id>/` — page projet en français
  - `/en/projects/<id>/` — page projet en anglais
  - `/404.html` — vraie page 404 servie avec le statut HTTP 404
- **Prérendu SEO (SSG)** : chaque route est rendue en HTML statique au build avec son propre `<title>`, sa description, sa canonical, ses liens `hreflang`, ses métadonnées Open Graph/Twitter et son JSON-LD (Person, WebSite, FAQPage, CreativeWork, BreadcrumbList, services).
- **Agentic Browsing** : `public/llms.txt` (résumé Markdown pour les LLM), manifeste ARD `public/.well-known/ai-catalog.json` et `public/.well-known/ard.json` (même contenu), lien `<link rel="ai-catalog">` et directive `Agentmap:` dans `robots.txt`.
- **Performance** : polices auto-hébergées (`public/fonts/*.woff2`, `font-display: optional`, préchargement de Manrope et DM Mono), suppression de framer-motion et des Google Fonts, images WebP responsives (dont `cover-md` 720 px), préchargement de la photo du hero sur `/` et `/en/`, CSS critique inline injecté au prérendu, sections sous la ligne de flottaison en `content-visibility: auto`, suppression des animations d'entrée et du ticker pour un premier rendu immédiat, `sourcemap: false` et `prefers-reduced-motion`.
- **Formulaire de contact avec Resend** : le navigateur appelle `/api/contact` et une Cloudflare Pages Function envoie l'e-mail côté serveur. La clé Resend reste dans les secrets Cloudflare ; un lien `mailto:` pré-rempli reste disponible en cas d'échec.
- **Statistiques simples** : Cloudflare Web Analytics peut être activé dans les métriques du projet Pages, sans ajouter de service ni de code au site. Les pages du blog ont chacune leur URL, dont les variantes françaises et anglaises.
- **Coordonnées visibles** dans le hero, la section contact (avec boutons copier), le menu mobile et le footer.
- **SEO technique** : `robots.txt`, `sitemap.xml` généré avec les routes du portfolio et les articles Markdown (alternates hreflang inclus), image sociale PNG 1200×630, manifest, en-têtes de sécurité/cache Cloudflare (`public/_headers`), accessibilité clavier (skip link, focus visible, labels explicites).

## Blog bilingue en Markdown

Le blog est genere en pages statiques au meme moment que le portfolio. Chaque article doit exister en francais et en anglais avec le meme nom de fichier (le build signale une traduction manquante).

1. Creez `src/content/blog/fr/mon-article.md` et `src/content/blog/en/mon-article.md`.
2. Ajoutez en tete de chaque fichier :

```yaml
---
title: "Titre de l'article"
description: "Resume unique pour les moteurs de recherche et les apercus sociaux."
publishedAt: "2026-12-20"
updatedAt: "2026-12-21"
tags: [SaaS, Produit]
image: "/blog/mon-image.jpg"
ogImage: "/blog/mon-article-fr.png"
---
```

`updatedAt`, `image` et `ogImage` sont facultatifs. `image` sert à illustrer l'article ; `ogImage` sert d'aperçu distinct au partage. `npm run og:generate` crée une image 1200×630 par version linguistique à partir du titre, des tags, de la description et de la photo de profil. Ajoutez le chemin produit dans le champ `ogImage` correspondant. Le slug vient du nom de fichier : les routes sont `/blog/mon-article/` et `/en/blog/mon-article/`.

Le rendu prend en charge les titres, paragraphes, liens, images, emphase, listes, citations, lignes horizontales et blocs de code Markdown. Les pages d'articles sont prerendered avec une URL canonique, les alternates `hreflang`, les metadonnees de partage et les donnees structurees `BlogPosting`. La liste et les deux versions de chaque article sont ajoutees au sitemap lors du build.

Relancez `npm run build`, puis deployez le contenu de `dist/` comme d'habitude. La publication se fait en ajoutant les fichiers au depot et ne necessite ni CMS ni base de donnees.

## Installation locale

```bash
npm install
npm run dev
```

En développement, le serveur Vite sert l'application sur toutes les routes (fallback SPA).

## Vérification et build

```bash
npm run typecheck
npm run build
npm run preview
```

Le build exécute :

1. `tsc -b` — vérification TypeScript
2. `vite build` — build client dans `dist/`
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — bundle serveur pour le prérendu
4. `node scripts/prerender.mjs` — génère les pages HTML statiques du portfolio et du blog, `404.html`, le `sitemap.xml` et injecte le préchargement de la photo du hero sur les pages d'accueil

## CV (PDF)

Le CV est servi depuis `public/cv-nathan-tchinda.pdf` et référencé par `profile.cv` dans `src/data.ts` (utilisé par tous les boutons de téléchargement).

Le PDF conserve les deux pages portfolio existantes et ajoute une troisième page assortie avec les quatre expériences, les formations, les technologies complémentaires, les coordonnées et les centres d'intérêt. Les données de base sont dans `scripts/cv-base.pdf` et la page ajoutée dans `scripts/cv-appendix.html`.

Pour régénérer le PDF après une modification, lancez `npm run cv:generate`. La commande utilise Chrome ou Edge en mode headless et assemble les pages dans `public/cv-nathan-tchinda.pdf`. Les liens de téléchargement existants continuent d'utiliser ce même chemin.

## Captures d'écran des projets

Chaque projet dispose dans `public/projects/<id>/` de :

- `cover.webp` (960×600), `cover-md.webp` (720×450) et `cover-sm.webp` (480×300) pour la carte de la home ;
- `01.webp`, `02.webp`, `03.webp` (1440×900) et leurs variantes `-sm.webp` (720×450) pour la galerie de la page projet ;
- `og.jpg` (1200×630) pour l'image sociale.

Les chemins, tailles et textes alternatifs bilingues sont déclarés dans `src/data.ts` (`cover`, `coverMedium`, `coverSmall`, `screenshots`, `ogImage`). Pour remplacer une capture, déposez les nouveaux fichiers WebP aux mêmes dimensions et chemins, puis mettez à jour les `alt` dans `src/data.ts`.

## Formulaire de contact avec Resend

Le formulaire appelle la Cloudflare Pages Function `functions/api/contact.ts`, qui transmet les messages à l'API Resend. La clé API n'est jamais envoyée au navigateur. Le formulaire vérifie les champs, limite leur taille et utilise un champ honeypot pour filtrer les soumissions automatisées. En cas d'indisponibilité, le lien `mailto:` pré-rempli permet toujours d'écrire directement.

Pour activer l'envoi en production :

1. Ajoutez et vérifiez dans Resend un domaine que vous contrôlez, puis ajoutez les enregistrements DNS affichés par Resend.
2. Créez une clé API avec l'accès **Sending**.
3. Dans Cloudflare Pages → **Settings → Variables and Secrets**, ajoutez `RESEND_API_KEY` comme **secret**, puis `RESEND_FROM_EMAIL` (une adresse sur le domaine vérifié, par exemple `Nathan Tchinda <contact@votre-domaine.com>`) et `CONTACT_TO_EMAIL` (l'adresse qui reçoit les messages, actuellement `tngislain@gmail.com`).
4. Redéployez le projet pour publier la Pages Function et les variables.

Pour le développement local avec Wrangler, copiez `.dev.vars.example` vers `.dev.vars` et renseignez les mêmes valeurs. Le fichier `.dev.vars` est ignoré par Git. Lancez ensuite le site buildé avec `npx wrangler pages dev dist` pour que la route `/api/contact` soit servie localement ; `npm run dev` seul ne lance pas les Pages Functions.

## Statistiques du site et du blog

Cloudflare Web Analytics est l'option la plus simple ici : dans Cloudflare, ouvrez **Workers & Pages → votre projet → Metrics → Web Analytics → Enable**, puis redéployez le site. Cloudflare ajoute alors le beacon et affiche les visites, les pages vues et les performances dans **Web Analytics**.

Pour les articles, consultez la dimension **Path** et filtrez `/blog/` ou `/en/blog/`. Chaque article a sa propre route, donc les deux langues et les articles peuvent être comparés par URL. Les premières données apparaissent après l'activation et de nouvelles visites.

## Déploiement Cloudflare Pages

1. Poussez le projet dans un dépôt GitHub.
2. Dans Cloudflare, ouvrez **Workers & Pages** puis créez une application **Pages** connectée au dépôt.
3. Configurez :
   - Framework preset : `Vite`
   - Build command : `npm run build`
   - Build output directory : `dist`
   - Node.js compatibility : `20` ou version supérieure
4. Configurez les variables Resend décrites plus haut dans **Settings → Variables and Secrets**.
5. Activez Web Analytics depuis **Metrics** si vous souhaitez consulter les statistiques.
6. Ajoutez le domaine personnalisé `nathantchinda.sekuu.com` dans **Custom domains**.

Aucun fichier `_redirects` n'est nécessaire : les routes correspondent à de vrais fichiers `index.html` prérendus et Cloudflare Pages sert automatiquement `dist/404.html` avec un statut 404 pour les URL inconnues.

## Personnalisation

- **Coordonnées et réseaux sociaux** : `src/data.ts` (`profile.email`, `profile.phone`, `profile.phoneDisplay`, `profile.whatsapp`, `profile.cv`, `profile.socials`). Les URLs ajoutées dans `profile.socials` sont automatiquement injectées dans le JSON-LD `sameAs`.
- **Projets** : `src/data.ts` (descriptions bilingues, fonctionnalités, tags, captures, URL du site en ligne).
- **Services et compétences** : `src/data.ts` (`services`, `skills`).
- **Traductions** : `src/translations.ts` (interface, pagination, FAQ, CV, galerie).
- **Photo** : remplacez `public/profil.jpg` (format carré recommandé, 1000×1000) puis régénérez `public/profil-640.webp` et `public/profil-1000.webp` (par exemple avec `sharp`).
- **Image sociale** : remplacez `public/og-image.png` (1200×630 PNG).
- **SEO par défaut** : `src/seo.ts` et `index.html`.
- **Polices** : les fichiers de `public/fonts/` sont déclarés dans `src/styles.css` via `@font-face` et préchargés dans `index.html`.
- **Ressources pour agents/LLM** : `public/llms.txt`, `public/.well-known/ai-catalog.json` et `public/.well-known/ard.json` (gardez ces deux JSON identiques), `public/robots.txt` et `public/_headers`.

## Auditer les performances

Lancez Lighthouse sur le **build de production** (`npm run build && npm run preview`), jamais sur `npm run dev` (serveur de développement non minifié avec HMR : scores non représentatifs). Sur le build prérendu, les attributs `hreflang`, `canonical`, le JSON-LD et les ressources `llms.txt` / ARD sont bien servis, et les polices/images sont optimisées.

## Structure

```text
public/
  .well-known/
    ai-catalog.json
    ard.json
  fonts/
    dm-mono-400-latin.woff2
    dm-mono-500-latin.woff2
    manrope-400-800-latin.woff2
  projects/
    <id>/ (cover.webp, cover-md.webp, cover-sm.webp, 01..03.webp, *-sm.webp, og.jpg)
  _headers
  cv-nathan-tchinda.pdf
  favicon.svg
  llms.txt
  manifest.webmanifest
  og-image.png
  profil-640.webp
  profil-1000.webp
  profil.jpg
  robots.txt
  sitemap.xml
scripts/
  prerender.mjs
src/
  components/
    ProjectGallery.tsx
    SiteFooter.tsx
    SiteHeader.tsx
  lib/
    contact.ts
  pages/
    HomePage.tsx
    ProjectPage.tsx
  App.tsx
  data.ts
  entry-server.tsx
  main.tsx
  router.ts
  seo.ts
  styles.css
  translations.ts
  vite-env.d.ts
index.html
package.json
vite.config.ts
```
