# Portfolio V3 · 8 décembre 2026

## Analyse de la référence

Consultation dans Chrome à 1440 × 900 et 390 × 900. Sur [l’accueil de Hamza Boughanim](https://hamzaboughanim.com/), la proposition de valeur apparaît par saisie progressive. Le portrait, l’indication de disponibilité et les boutons vers les réalisations, le contact et le CV donnent des repères immédiats. La barre supérieure regroupe six destinations et un accès au contact. Sur mobile, le menu se replie et les appels à l’action s’empilent avant le portrait. La densité des liens sociaux repousse les résultats vers le bas.

Quatre compteurs contextualisent l’expérience et les volumes traités. Une sélection éditoriale précède la liste des technologies. La [page projets](https://hamzaboughanim.com/projects) expose des catégories, des statuts et une pagination. La [page compétences](https://hamzaboughanim.com/skills) regroupe les outils autour d’usages. Le [blog](https://hamzaboughanim.com/blog) propose des filtres thématiques, des résumés et des temps de lecture. La V3 privilégie les liens directs entre chaque chiffre, technologie et étude. Les accroches complètes alternent avec une commande de pause.

## Audit de la V2

Point de restauration 7404a9c sur codex/portfolio-v2. Huit captures V2 réalisées avant modification. La V2 offrait deux langues, deux thèmes, des URL partageables, des médias légers et des filtres. Le portrait apparaissait tard, les indicateurs restaient enfouis dans le texte et les trois cartes présentaient peu de résultats. Les pages imposaient une lecture linéaire et des remarques de contrôle interne interrompaient le récit. Le tableau des compétences reliait des groupes entiers à des projets.

## Ce qui change

- Accueil avec le véritable portrait de Mouad, l’illustration mathématique V2, trois accroches en pause automatique si la réduction du mouvement est activée, deux demandes de CV par e-mail et contact direct.
- Présentation alternée des projets, corpus interactif, visuels de simulation, liens depuis le parcours et sélecteur de technologies. Les logos proviennent de Simple Icons, stockés localement dans public/tech. Les marques appartiennent à leurs titulaires.
- Headline, Metrics, Choices, Corpus, Phone, ProjectFeature, Expertise et Lab dans src/components/Engineering.jsx. Architecture et Gallery dans ProjectCaseStudy.jsx. Données et textes bilingues dans src/data/engineering.js, projects.js et content.js. La navigation interne devient une liste déroulante sur petit écran.
- Les études affichent une progression de lecture, des étapes sélectionnables, les limites scientifiques, un contact et le projet suivant. Les étapes sont ordonnées sans durées inventées.
- Les entrées du Lab sont vides en attendant une validation. Voir [la feuille de route](engineering-lab-roadmap.md).

## Sources et limites

Le rapport de stage p. 36 documente 40 applets dont 10 avec anomalie injectée. Les trois détecteurs sont présentés séparément. AST et Node2Vec ont leurs propres schémas explicatifs. Les scores comparatifs restent hors de la page. Le rapport ILiAR p. 5 décrit environ 25 000 observations. Les figures 9 et 10 des pages PDF 11 et 12 ont été extraites pour la galerie, avec consultation en pleine taille. La MAE de 0,3157 concerne les cibles normalisées de MobileNetV2 à l’époque 4. Les courbes sont les images du rapport, sans reconstruction de séries. La galerie montre les caméras de Gazebo et la distribution du braquage. [Dépôt ILiAR](https://github.com/MonkadeMouad/Projet-ILIAR).

Les deux visuels Baccvs proviennent de src/Assets/Images/slide1.png et slide2.png, référencés par les données d’accueil du client React Native. Le cadre de téléphone est une maquette. Les captures complètes et les CV publics approuvés restent à fournir. Les points de vérification détaillés sont dans docs/review.local, ignoré par Git. Vérifier les autorisations de diffusion des médias avant publication.

## Comparaisons

| Page | Ordinateur | Mobile |
|---|---|---|
| Accueil | [V2](v3/before-home-1440.png) · [V3](v3/after-home-1440.png) | [V2](v3/before-home-390.png) · [V3](v3/after-home-390.png) |
| CodeGuard-Card | [V2](v3/before-codeguard-1440.png) · [V3](v3/after-codeguard-1440.png) | [V2](v3/before-codeguard-390.png) · [V3](v3/after-codeguard-390.png) |
| ILiAR | [V2](v3/before-iliar-1440.png) · [V3](v3/after-iliar-1440.png) | [V2](v3/before-iliar-390.png) · [V3](v3/after-iliar-390.png) |
| Baccvs | [V2](v3/before-baccvs-1440.png) · [V3](v3/after-baccvs-1440.png) | [V2](v3/before-baccvs-390.png) · [V3](v3/after-baccvs-390.png) |

## Prévisualisation et contrôle

Depuis la racine, lancer npm ci si les dépendances sont absentes, puis npm run dev. Pour reproduire le build, arrêter d’abord le serveur de prévisualisation sous Windows, exécuter npm run build puis npm run preview -- --host 127.0.0.1 --port 4173. Ouvrir http://127.0.0.1:4173/fr/.

Le script docs/check-portfolio.cjs utilise Playwright Core et axe-core installés dans le dossier temporaire décrit dans [la procédure de test](validation-v2.md). Il régénère les captures V3. Contrôles effectués sous Chrome aux largeurs 320, 390, 768, 1024, 1440 et 1920 px, avec les deux langues, bascule de thème, filtres, accès par clavier, demandes mailto, liens internes, rechargement, galeries, diagrammes et sommaire. Aucun débordement horizontal ou échec console détecté. Axe n’a signalé aucune violation sur l’échantillon testé. Les liens mailto sont contrôlés sans envoi.

### Lighthouse 12.8.2

Accueil anglais sur le serveur de production local, une mesure par profil le 8 décembre 2026 après correction du nom accessible du graphique CodeGuard. Les mesures terrain restent à effectuer après une éventuelle publication.

| Profil | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Mobile | 96 | 100 | 100 | 100 | 2,7 s | 0 |
| Ordinateur | 100 | 100 | 100 | 100 | 0,7 s | 0 |

ESLint, build Vite et git diff --check réussis. Les changements de page ont aussi été testés sur les trois études françaises.
