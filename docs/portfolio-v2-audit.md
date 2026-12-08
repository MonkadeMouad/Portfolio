# Audit V1 · 8 décembre 2026

Point de départ propre, origin/​codex/portfolio-dual-profile et HEAD à 8811fdb (études de cas), main et origin/main à 893fae9 (initialisation). Inventaire des 23 fichiers suivis, configuration, verrou npm, documentation, sources, styles et médias. React 19 / Vite 8, deux dépendances à l’exécution. Conserver cette pile, le portrait WebP (15 ko), les PNG scientifiques et l’attribution des résultats. L’ancien README.txt décrit une installation antérieure.

## Observation avant modification
Serveur Vite et Chrome Playwright à 1440 × 960, 768 × 960 et 390 × 844. Largeurs de document identiques aux fenêtres. Captures dans captures/v1-*.png. La navigation passe sur deux lignes sur téléphone. À 768 px le long paragraphe occupe six lignes, à 390 px la localisation disparaît sous la ligne de flottaison. À 1440 px le petit portrait isolé laisse beaucoup de vide. Le nom est secondaire, les intitulés et les descriptions se répètent. CV annoncé sans action. Les résultats sont séparés de leur contexte et les projets arrivent après le profil et les compétences.

Le lien d’évitement, le dialogue natif et la réduction du mouvement sont de bonnes bases. Contraste fragile du champagne sur ivoire, cibles petites, absence d’état actif et d’URL de projet. Le renderer ignore certains champs (objectifs, leçons) et répète les limitations. Textes anglais distribués. Pas de chronologie, de filtre, de services ni de thème. Typographie Inter non livrée. Photos de simulation lourdes (Gazebo 668 ko) déjà différées. Sprite générique inutilisé. Aperçu sans image ni URL canonique.

## Sources et risques
- GET 200 sur mouad-monkade.vercel.app (titre V1 de Mouad), profil GitHub et Projet-ILIAR. LinkedIn renvoie 999 au client automatisé. Adresse mail cohérente avec la V1, réception non testée.
- API GitHub publique consultée. web-ai-assistant (FastAPI/Ollama, documentation divergente), Projet-PACR (robotique) à retenir après attribution et démo. Ballbox-dropshiping sans preuve suffisante de contribution. Aucun nouveau projet présenté comme terminé.
- Rapport PFE p. 11 et 36, CV DS et code local. Digital House Academy appartient à Digital House Group. Les 40 applets (30 + 10) concernent le rapport seulement, X_static.csv racine a 135 lignes avec en-tête. extract_features.py compte des motifs, parser contient AstTest et CfgBuilder, notebooks/graph_clustering.ipynb expérimente Node2Vec sur CFG. Ne pas confondre flux de contrôle et flux de données. F1, fusion, protocole et périmètre individuel à éclaircir.
- Rapport ILiAR p. 5 et 12, voir content-evidence.md pour la normalisation, l’époque et les divergences de prétraitement. Pas de reproduction. Baccvs, client local disponible, aucune capture validée dans le dépôt ni identifiée dans src du client. Ne pas déduire le succès de l’API du démarrage Android.
- CV locaux privés, dates de stage et diplômes vérifiables. Établissement et dates de prépa à confirmer. Les listes de compétences du CV ne démontrent ni maîtrise ni apprentissage actuel.

## Priorités
1. Protéger les documents, contextualiser les preuves, donner accès aux projets dès l’accueil et au contact direct.
2. Centraliser textes EN/FR et données, proposer des études partageables, simplifier la navigation clavier/mobile. Ajouter parcours, expertise reliée aux réalisations et offre freelance.
3. Décliner l’identité dans les deux thèmes, optimiser les médias et générer les métadonnées statiques par page.
4. Contrôler six largeurs, liens, clavier et accessibilité, mesurer le build de production et conserver les résultats.
