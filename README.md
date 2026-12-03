# Nathan Tchinda — Portfolio

Portfolio bilingue FR/EN construit avec React, TypeScript, Vite et Tailwind CSS. Le projet est prévu pour Cloudflare Pages, avec une fonction Cloudflare Pages Functions pour le formulaire de contact et Resend pour l'envoi des e-mails.

## Prérequis

- Node.js 20+
- npm
- Un compte Cloudflare
- Une clé API Resend pour activer le formulaire de contact

## Installation locale

```bash
npm install
npm run dev
```

## Vérification et build

```bash
npm run typecheck
npm run build
npm run preview
```

Le build statique est généré dans `dist/`.

## Déploiement Cloudflare Pages

1. Poussez ce projet dans un dépôt GitHub.
2. Dans Cloudflare, ouvrez **Workers & Pages** puis créez une application **Pages** connectée au dépôt.
3. Configurez :
   - Framework preset : `Vite`
   - Build command : `npm run build`
   - Build output directory : `dist`
   - Node.js compatibility : `20` ou version supérieure
4. Déployez le projet.
5. Dans **Settings → Variables and Secrets**, ajoutez les variables suivantes pour l'environnement Production et Preview si nécessaire :
   - `RESEND_API_KEY` : clé API Resend
   - `CONTACT_TO` : `contact@nathantchinda.com`
   - `CONTACT_FROM` : adresse expéditrice vérifiée dans Resend, par exemple `Portfolio <hello@votredomaine.com>`

Le fichier `functions/api/contact.ts` expose `POST /api/contact`. Cloudflare Pages Functions détecte automatiquement ce fichier lors du déploiement.

### Configuration Resend

- Créez un compte Resend.
- Ajoutez et vérifiez un domaine d'envoi que vous contrôlez.
- Créez une API Key.
- Ajoutez la clé dans les secrets Cloudflare Pages.
- Utilisez une adresse expéditrice appartenant au domaine vérifié dans `CONTACT_FROM`.

Le formulaire affiche une erreur claire si le service d'envoi n'est pas configuré. Les liens e-mail et WhatsApp restent utilisables indépendamment du formulaire.

## Personnalisation

### Coordonnées

Modifiez `src/data.ts` :

- `profile.email`
- `profile.phone`
- `profile.whatsapp`

### Projets

Les projets sont déclarés dans `src/data.ts`. Vérifiez les descriptions, technologies et liens avant publication. Les visuels actuels sont des compositions graphiques intégrées au site et non des captures d'écran des applications.

### Réseaux sociaux

Les liens GitHub et LinkedIn ne sont pas affichés car aucune URL n'a été fournie. Ils pourront être ajoutés dans `src/data.ts` et dans le footer lorsque les profils seront disponibles.

### Traductions

Les contenus français et anglais sont centralisés dans `src/translations.ts`.

### Domaine personnalisé

Dans Cloudflare Pages, ouvrez **Custom domains** et ajoutez `nathantchinda.com` après avoir enregistré le domaine et configuré les DNS demandés par Cloudflare.

## Structure

```text
.
├── functions/
│   └── api/
│       └── contact.ts
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── _redirects
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── main.tsx
│   ├── styles.css
│   └── translations.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
