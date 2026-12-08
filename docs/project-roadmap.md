# Prochains projets · propositions à réaliser

Les études actuelles montrent de l’analyse de code, de la vision en simulation et du diagnostic mobile. Pour une candidature Java, il reste à montrer une API maintenue et testée. Pour le full-stack, il manque une fonctionnalité livrée du stockage à l’écran. Pour la GenAI, une démo doit rendre vérifiables les sources, les erreurs et le coût. Aucun des projets ci-dessous ne figure parmi les réalisations.

## 1. Java Spring Boot Enterprise API

Construire un service de tickets pour plusieurs équipes. Commencer par un flux de création, assignation et clôture. Définir les droits du demandeur, du technicien et de l’administrateur.

- Décrire le contrat OpenAPI et les erreurs métier. Modéliser tickets, équipes, historique et conflits de version dans PostgreSQL avec migrations.
- Implémenter l’authentification avec Spring Security et OIDC. Vérifier les droits sur chaque ressource, la pagination et les mises à jour concurrentes.
- Couvrir les règles avec JUnit et les intégrations avec Testcontainers. Faire échouer les tests si une équipe peut lire les tickets d’une autre.
- Fournir Docker Compose, des données fictives et une CI/CD avec tests, analyse des dépendances et image versionnée. Ajouter un écran React de triage pour démontrer la chaîne complète.

**Critère de publication** — Un tiers démarre le projet depuis un clone vierge, crée un ticket et reproduit le refus d’accès depuis un deuxième compte. Publier schéma, requêtes, tests et mesures de latence avec protocole.

## 2. Enterprise RAG Assistant

Répondre à des questions sur un corpus public de documentation technique. Comparer recherche lexicale et recherche par embeddings avant de choisir une approche.

- En Python, segmenter les documents en conservant titre, version, ancre et droits. Indexer les embeddings, dédupliquer et tester la réindexation.
- Servir via FastAPI une réponse du LLM avec passages cités et une option d’abstention. Afficher les extraits dans React. Traiter les documents comme des données non fiables.
- Constituer un jeu figé de questions avec passages attendus, ambiguïtés et questions sans réponse. Réserver un jeu de test distinct.
- Mesurer rappel à k, exactitude des citations, abstentions, latence et coût. Comparer plusieurs segmentations à modèle constant.

**Critère de publication** — Montrer réponse étayée, absence de preuve et refus d’accès. Livrer le script d’évaluation, des exemples d’échecs et les versions utilisées. Examiner les possibilités de réemploi du dépôt web-ai-assistant.

## 3. AI Business Automation

Prototyper le traitement de factures fictives, de la réception à l’envoi vers une API de démonstration.

- Définir un workflow explicite de réception, extraction documentaire, contrôle des champs, revue humaine et transmission.
- Valider les montants, devises et dates. Conserver la provenance de chaque champ. Afficher le document et les corrections côte à côte.
- Exiger une approbation humaine avant transmission. Journaliser les décisions, limiter les données conservées et rendre les reprises idempotentes.
- Simuler document illisible, doublon, indisponibilité de l’API et rejet humain. Mesurer exactitude par champ, taux de correction et durée de traitement sur un lot figé.

**Critère de publication** — Démontrer qu’aucune transmission n’a lieu sans validation et qu’une reprise après panne ne crée pas de doublon. Publier le diagramme des états et une vidéo sur données synthétiques.
