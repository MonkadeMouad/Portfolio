# Mouad Monkade · Software & AI Engineer

Portfolio React 19 et Vite 8. La branche locale `codex/portfolio-v2` part de la V1 `8811fdb`. Le fichier README.txt et les notes content-evidence.md correspondent à la V1. Pour les vérifications récentes, lire [l’audit](docs/portfolio-v2-audit.md), [les contrôles V2](docs/validation-v2.md) et [les projets proposés](docs/project-roadmap.md).

## Prévisualisation

Avec Node 20.20.2 et npm 10.8.2, depuis la racine du dépôt, exécuter les commandes suivantes. Fermer au préalable les serveurs Vite du projet si Windows verrouille Rolldown.

```sh
npm ci
npm run lint
npm run build
git diff --check
npm run preview -- --host 127.0.0.1 --port 4173
```

Ouvrir http://127.0.0.1:4173/ ou le port annoncé. L’anglais est la langue initiale. La préférence française est conservée à la prochaine visite. Pour modifier le code avec rechargement immédiat, lancer `npm run dev`. Les métadonnées par URL sont générées uniquement lors du build.

## Maintenance

- `src/data/content.js` contient les traductions, le domaine, les liens et les parcours. `src/data/projects.js` contient les études et les références aux médias.
- `src/App.jsx` assemble les sections. `src/components/` contient les icônes et la présentation des études. Les variables de thème sont dans `src/index.css`.
- `metadata.mjs` décline la page générée par Vite en huit documents HTML avec métadonnées statiques. Le contenu interactif est rendu par React. Les chemins des études sont `/work/{codeguard,iliar,baccvs}/` et leurs équivalents sous `/fr/`.
- Garder les CV privés hors de public. Après approbation explicite de versions expurgées, remplacer les deux demandes mailto du composant Hero par les liens de téléchargement et tester les PDF. Régénérer les visuels de partage si le titre ou le nom change.

## Déploiement après accord

1. Vérifier les validations éditoriales et la branche de production du projet Vercel. Le domaine actuel sert la V1. Ne pas envoyer de commit sur une branche connectée avant accord, un envoi peut déclencher une mise en ligne.
2. Après autorisation, créer une prévisualisation Vercel depuis la branche V2. Choisir la racine du dépôt, le preset Vite, `npm ci`, `npm run build` et la sortie `dist`. Aucun secret requis. Conserver les répertoires d’index statiques, sans réécriture globale vers l’accueil.
3. Vérifier les huit URL en accès direct et après rechargement, les images de partage, robots.txt et sitemap.xml. Vérifier les liens et les langues sur un téléphone réel.
4. Promouvoir uniquement la prévisualisation approuvée vers mouad-monkade.vercel.app. Vérifier l’aperçu LinkedIn et relancer Lighthouse en HTTPS. En cas de régression, restaurer le déploiement V1 précédent dans Vercel.
