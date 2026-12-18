# Nathan Tchinda — Portfolio

Portfolio bilingue FR/EN construit avec React, TypeScript, Vite et Tailwind CSS, prérendu en pages statiques et prévu pour un déploiement sur Cloudflare Pages.

## Fonctionnalités

- **6 projets** avec pages dédiées prérendues et aperçu intégré directement sur le site (iframe en direct quand le site l'autorise, sinon aperçu illustratif de l'interface).
- **Routes réelles FR/EN** :
  - `/` — accueil français
  - `/en/` — accueil anglais
  - `/projets/<id>/` — page projet en français
  - `/en/projects/<id>/` — page projet en anglais
  - `/404.html` — vraie page 404 servie avec le statut HTTP 404
- **Prérendu SEO (SSG)** : chaque route est rendue en HTML statique au build avec son propre `<title>`, sa description, sa canonical, ses liens `hreflang`, ses métadonnées Open Graph/Twitter et son JSON-LD (Person, WebSite, CreativeWork, BreadcrumbList).
- **Formulaire de contact 100% frontend** : envoi direct depuis `src/lib/contact.ts`, sans dossier `functions/api`. Par défaut via FormSubmit AJAX pour `contact@nathantchinda.com`, avec repli `mailto:` pré-rempli en cas d'échec.
- **Coordonnées visibles** dans le hero, la section contact (avec boutons copier), le menu mobile et le footer.
- **Photo de profil** dans la section « À propos » (`public/profil.jpg`, optimisée en 1000×1000).
- **SEO technique** : `robots.txt`, `sitemap.xml` généré avec les 14 URLs et les alternates hreflang, image sociale PNG 1200×630, manifest, en-têtes de sécurité/cache Cloudflare (`public/_headers`).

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
4. `node scripts/prerender.mjs` — génère les 15 pages HTML statiques (`index.html`, `/en/`, pages projets FR/EN, `404.html`) et le `sitemap.xml`

## Formulaire de contact (envoi direct)

Le formulaire envoie une requête `POST` directement depuis le navigateur vers :

```text
https://formsubmit.co/ajax/contact@nathantchinda.com
```

Aucune clé API ni fonction serveur n'est nécessaire. **Important** : la première soumission déclenche un e-mail d'activation dans la boîte `contact@nathantchinda.com` ; cliquez sur le lien de confirmation pour activer les envois.

Pour utiliser un autre service (Formspree, Web3Forms, etc.), définissez `VITE_CONTACT_ENDPOINT` dans un fichier `.env` (voir `.env.example`). Le payload envoyé contient `name`, `email`, `subject` et `message`.

## Déploiement Cloudflare Pages

1. Poussez le projet dans un dépôt GitHub.
2. Dans Cloudflare, ouvrez **Workers & Pages** puis créez une application **Pages** connectée au dépôt.
3. Configurez :
   - Framework preset : `Vite`
   - Build command : `npm run build`
   - Build output directory : `dist`
   - Node.js compatibility : `20` ou version supérieure
4. Ajoutez éventuellement la variable `VITE_CONTACT_ENDPOINT` dans **Settings → Variables and Secrets**.
5. Ajoutez le domaine personnalisé `nathantchinda.com` dans **Custom domains**.

Aucun fichier `_redirects` n'est nécessaire : les routes correspondent à de vrais fichiers `index.html` prérendus et Cloudflare Pages sert automatiquement `dist/404.html` avec un statut 404 pour les URL inconnues.

## Personnalisation

- **Coordonnées et réseaux sociaux** : `src/data.ts` (`profile.email`, `profile.phone`, `profile.phoneDisplay`, `profile.whatsapp`, `profile.socials`). Les URLs ajoutées dans `profile.socials` sont automatiquement injectées dans le JSON-LD `sameAs`.
- **Projets** : `src/data.ts` (descriptions bilingues, fonctionnalités, tags, aperçu, `embeddable` pour autoriser ou non l'iframe en direct).
- **Traductions** : `src/translations.ts`.
- **Photo** : remplacez `public/profil.jpg` (format carré recommandé, 1000×1000).
- **Image sociale** : remplacez `public/og-image.png` (1200×630 PNG).
- **SEO par défaut** : `src/seo.ts` et `index.html`.

## Structure

```text
public/
  _headers
  favicon.svg
  manifest.webmanifest
  og-image.png
  profil.jpg
  robots.txt
  sitemap.xml
scripts/
  prerender.mjs
src/
  components/
    ProjectMock.tsx
    ProjectPreview.tsx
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
