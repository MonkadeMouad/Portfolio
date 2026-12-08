# Validation du portfolio V2 · 8 décembre 2026

## Périmètre et méthode

Tests sur Windows, Node 20.20.2, npm 10.8.2, Vite 8.3.5. Le serveur de l’audit a d’abord verrouillé la bibliothèque native Rolldown. Après arrêt, npm ci a fonctionné. L’audit initial a signalé quatre vulnérabilités de développement (cross-spawn, minimatch et dépendants), aucune en production. Correctifs compatibles appliqués au verrou, sans migration ni nouvelle dépendance du site. Nouvelle installation propre, zéro alerte npm. Lint, build et git diff --check réussis.

Playwright Core 1.65.2 et Chrome local sur le build de production à l’adresse http://127.0.0.1:4173/. Chaque largeur de 320, 390, 768, 1024, 1440 et 1920 px a été contrôlée en anglais et en français sur l’accueil et les trois études. Aucun dépassement horizontal, échec de décodage, avertissement ou erreur console observé. Les contrôles incluent le titre unique, la langue, les canoniques, les ancres, le lien d’évitement, Échap et retour du focus du menu, la section active, les trois filtres, les deux choix de CV, la réduction des animations, le thème et la langue persistants, l’ouverture et le retour des études.

Axe Core 4.13.0 n’a relevé aucune violation sur les accueils EN sombre et FR clair à 390 et 1440 px, ni sur les trois études EN à 390 px. Cela ne vaut pas certification WCAG. Compléter par un essai au lecteur d’écran et sur appareils physiques. Les médias d’origine sont conservés. Les deux autres cartes utilisent des illustrations vectorielles, sans simulation de capture produit.

Les huit documents produits ont une URL canonique, les liens linguistiques, des métadonnées de partage et un JSON-LD Person lisible. Vérification du sitemap et du chargement direct de la page française ILiAR. Les résultats HTTP externes sont consignés dans l’audit. Aucune soumission, aucun e-mail et aucun téléchargement de document privé. Les demandes de CV ouvrent le logiciel de messagerie. Aucun PDF publiable pour tester un téléchargement.

### Reproduire les tests navigateur

Après démarrage de la prévisualisation (voir README), lancer depuis la racine dans un deuxième PowerShell avec Chrome installé. Le test régénère les captures V2.

```powershell
$qa = Join-Path $env:TEMP 'portfolio-tools'
npm install --prefix $qa playwright-core@1.65.2 axe-core@4.13.0 lighthouse@12.8.2
$env:NODE_PATH = Join-Path $qa 'node_modules'
node docs/check-portfolio.cjs
& "$qa/node_modules/.bin/lighthouse.cmd" http://127.0.0.1:4173/ --chrome-flags="--headless --disable-extensions --no-first-run" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="$qa/report.json"
```

Ajouter `--preset=desktop` pour l’ordinateur. L’outil de test reste hors des dépendances du portfolio.

## Mesures Lighthouse

Lighthouse 12.8.2, accueil anglais servi en local, profils simulés, build final. [Extraits des rapports](lighthouse.json) avec dates, métriques et tâches longues. Les essais ne prédisent pas les performances terrain.

| Profil | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | Blocage total | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile 1 | 98 | 100 | 100 | 100 | 2,2 s | 0 ms | 0 |
| Mobile 2 | 99 | 100 | 100 | 100 | 2,1 s | 0 ms | 0 |
| Mobile 3 | 75 | 100 | 100 | 100 | 2,1 s | 1 270 ms | 0 |
| Ordinateur | 100 | 100 | 100 | 100 | 0,7 s | 50 ms | 0 |

La médiane mobile de 98 atteint la cible, avec une baisse à 75 au troisième passage. Lighthouse relève une tâche longue de 1 967 ms sans attribution. Sa cause reste inconnue. Refaire les mesures sur une prévisualisation HTTPS et examiner une trace si elle réapparaît. Le préchargement adapté à la largeur ramène le visuel mobile de 274 à 95 ko. Avant cette optimisation, le premier essai mobile avait un LCP de 3,2 s. Un essai pendant une reconstruction interrompue par un verrou Windows n’a rendu aucune page et a été écarté. Les quatre mesures du tableau ont suivi une reconstruction réussie.

## Validations humaines avant mise en ligne

- Fournir deux versions publiques revues des CV. Vérifier l’adresse e-mail de contact et le lien LinkedIn (réponse 999 au contrôle automatisé), le calendrier de disponibilité et les modalités des missions. L’accueil exprime une ouverture aux propositions.
- Confirmer l’établissement et la période de prépa. Relire le classement des compétences et les objectifs JUnit, Kubernetes et Azure DevOps. Aucun niveau de maîtrise déduit du CV.
- Préciser les contributions individuelles et l’autorisation de diffuser les figures. Pour CodeGuard, recouper le corpus, le calcul du F1 et l’implémentation du flux de données. Le F1 litigieux reste absent du site. Pour ILiAR, vérifier les écarts entre entraînement et inférence avant toute revendication de reproductibilité.
- Fournir si possible les captures autorisées de Baccvs et les liens publics des projets sans dépôt vérifié. L’application existante et les tests locaux ne prouvent pas la persistance côté serveur.
- Le domaine sert la V1 au moment du contrôle. Aperçu social réel, cache et métriques terrain nécessitent un déploiement autorisé.

## Captures

| Largeur | Avant | Après |
|---|---|---|
| 1440 px | [V1](captures/v1-1440.png) | [V2](captures/v2-1440.png) · [FR clair](captures/fr-light-1440.png) |
| 768 px | [V1](captures/v1-768.png) | [V2](captures/v2-768.png) |
| 390 px | [V1](captures/v1-390.png) | [V2](captures/v2-390.png) · [FR clair](captures/fr-light-390.png) |

## Fichiers modifiés ou créés

- Accueil, style et comportement dans `src/App.jsx`, `src/App.css`, `src/index.css`, `src/main.jsx`.
- Composants dans `src/components/Icon.jsx`, `src/components/ProjectCaseStudy.jsx`. Textes dans `src/data/content.js` et `src/data/projects.js`.
- Identité dans `src/assets/knot.webp`, `src/assets/knot-small.webp`, `public/favicon.svg`, `public/manrope.woff2` et `public/manrope-LICENSE.txt`.
- Illustrations dans `public/codeguard.svg`, `public/baccvs.svg` et `public/projects/driving/preview.webp`. Aperçus dans `public/share-en.jpg` et `public/share-fr.jpg`.
- Génération et dépendances dans `index.html`, `metadata.mjs`, `package.json` et `package-lock.json`.
- Documentation dans `README.md`, `docs/portfolio-v2-audit.md`, `docs/project-roadmap.md`, `docs/validation-v2.md`. Tests et résultats dans `docs/check-portfolio.cjs`, `docs/lighthouse.json` et les huit captures ci-dessus.

Pour vérifier l’inventaire, exécuter `git diff --name-status 8811fdb HEAD`.
