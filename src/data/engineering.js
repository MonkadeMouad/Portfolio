export const labEntries = []
export const technologies = [
  [
    ['Python', 'Python', 'codeguard', 'iliar'],
    ['TypeScript', 'Typescript', 'baccvs'],
  ],
  [
    ['React Native', 'React', 'baccvs'],
    ['Redux Toolkit', 'Redux', 'baccvs'],
    ['Axios', 'Axios', 'baccvs'],
  ],
  [
    ['PyTorch', 'Pytorch', 'iliar'],
    ['Scikit-learn', 'Scikitlearn', 'codeguard'],
    ['Node2Vec', null, 'codeguard'],
  ],
  [
    ['ROS2', 'Ros', 'iliar'],
    ['ONNX Runtime', 'Onnx', 'iliar'],
    ['Gazebo', null, 'iliar'],
    ['JavaCard', null, 'codeguard'],
  ],
  [
    ['Android', 'Android', 'baccvs'],
    ['Git', 'Git', 'baccvs'],
  ],
]
export const engineering = {
  en: {
    background:
      'After scientific preparatory classes, I earned an engineering degree in Digital Systems at ENSEM and a master’s in AI, Vision and Robotics at Université de Lorraine.',
    lines: [
      'Building intelligent software.',
      'Engineering reliable applications.',
      'Turning data into intelligent systems.',
    ],
    intro:
      'I’m trained in digital systems, AI, vision and robotics. I build applications and teach machines to interpret images and code.',
    talk: 'Let’s talk',
    work: 'View my work',
    pause: 'Pause headlines',
    play: 'Resume headlines',
    domains: [
      'Software Engineering',
      'Machine Learning & Computer Vision',
      'AI Integration & Automation',
    ],
    impact: 'Engineering impact',
    stack: 'Core technologies',
    groups: [
      'Languages',
      'Frontend & backend',
      'Machine learning',
      'Robotics & embedded systems',
      'DevOps & tools',
    ],
    contents: 'On this page',
    next: 'Next project',
    timeline: 'Project timeline',
    limits: 'Limitations',
    gallery: 'Project gallery',
    experiment: 'Separate experiments',
    normal: 'Normal applets',
    injected: 'Injected anomalies',
    corpus: 'Experimental corpus',
    models: 'Detection methods',
    zoom: 'Open full image',
    degrees: 'Engineering degree + master’s',
    lab: 'Engineering Lab',
    codeguard: {
      metrics: [
        ['40', 'JavaCard applets'],
        ['3', 'Detection methods'],
        ['10', 'Injected cases'],
      ],
      when: 'Apr – Sep 2025 · Digital House Academy',
      phases: ['Label the corpus', 'Extract features', 'Compare detectors'],
      action:
        'I built the Python feature extractor and compared three anomaly detectors.',
      outcome:
        '30 normal applets and 10 injected cases formed the evaluation corpus.',
      details: [
        'Each JavaCard source file has a reference label for evaluation.',
        'Count if branches, for and while loops, and method calls. Each applet becomes one numeric row.',
        'Three alternative methods process the vectors independently. Select a method below to explore its assumptions.',
        'Compare each predicted flag with the reference label to identify missed anomalies and false alarms.',
      ],
      limits:
        'Injected faults cover a narrow range of code patterns. A flag still needs a human review.',
      methods: [
        'Isolation Forest isolates unusual observations with fewer random splits.',
        'DBSCAN marks samples outside dense neighbourhoods as noise.',
        'One-Class SVM learns a boundary around typical feature vectors.',
      ],
      experiments: [
        'An abstract syntax tree represents the structure of a Java statement.',
        'Node2Vec encodes walks on a control-flow graph as vectors. This was a separate notebook experiment.',
        'Data-flow analysis was a proposed extension.',
      ],
    },
    iliar: {
      metrics: [
        ['≈25,000', 'Recorded observations'],
        ['3', 'Camera views'],
        ['2', 'CNN architectures'],
      ],
      when: 'ILiAR · Université de Lorraine',
      phases: [
        'Record and align',
        'Train and validate',
        'Export ONNX and integrate',
      ],
      action:
        'I helped synchronize camera data, train two networks and integrate inference with ROS2.',
      outcome:
        'We connected a three-camera model to the Gazebo steering workflow.',
      details: [
        'Left, centre and right RGB views capture the same driving scene.',
        'Synchronize timestamps, resize the frames and combine the three RGB views into nine channels.',
        'After imitation learning in PyTorch, the ROS2 node runs the exported ONNX model.',
        'The scalar prediction is scaled into a steering command for the simulated vehicle.',
      ],
      limits:
        'Straight roads dominate the data. Validation error alone cannot predict performance on tight turns in a closed loop.',
      media: ['Gazebo', 'Steering', 'Grad-CAM', 'ResNet18', 'MobileNetV2'],
      extra: [
        'Training and validation losses from the team report, figure 9.',
        'Validation and training losses and learning rate from the team report, figure 10.',
      ],
    },
    baccvs: {
      metrics: [
        ['3', 'Journeys tested locally'],
        ['Android', 'Emulator environment'],
      ],
      when: 'Mobile collaboration · Existing application',
      phases: [
        'Set up Android',
        'Resolve dependencies',
        'Exercise user journeys',
      ],
      action:
        'I restored the local Android build and tested registration, navigation and location flows.',
      outcome: 'The app ran in the emulator for local journey testing.',
      details: [
        'The existing React Native screens guide people through registration and local event discovery.',
        'React Navigation handles screen transitions. Redux Toolkit shares application state.',
        'Axios attaches the saved token and intercepts request errors.',
        'The client sends requests to a configured service. This investigation focused on the mobile side.',
      ],
      limits:
        'Local interface tests cover the Android client. Server-side persistence requires an end-to-end test.',
      media: ['Event discovery', 'Meeting people'],
      extra: [
        'Onboarding artwork from the app in an illustrative phone frame.',
        'Second onboarding illustration from the app in a phone mockup.',
      ],
    },
  },
  fr: {
    background:
      'Après une prépa scientifique, j’ai obtenu mon diplôme d’ingénieur en systèmes numériques à l’ENSEM et mon master en IA, vision et robotique à l’Université de Lorraine.',
    lines: [
      'Développer des logiciels intelligents.',
      'Concevoir des applications fiables.',
      'Transformer les données en systèmes intelligents.',
    ],
    intro:
      'Formé aux systèmes numériques, à l’IA, à la vision et à la robotique, je développe des applications et des modèles qui interprètent des images et du code.',
    talk: 'Échanger',
    work: 'Voir mes projets',
    pause: 'Suspendre les accroches',
    play: 'Reprendre les accroches',
    domains: [
      'Génie logiciel',
      'Apprentissage automatique et vision',
      'Intégration et automatisation IA',
    ],
    impact: 'Résultats en chiffres',
    stack: 'Technologies clés',
    groups: [
      'Langages',
      'Frontend et backend',
      'Apprentissage automatique',
      'Robotique et systèmes embarqués',
      'DevOps et outils',
    ],
    contents: 'Sommaire',
    next: 'Projet suivant',
    timeline: 'Étapes du projet',
    limits: 'Limites',
    gallery: 'Galerie du projet',
    experiment: 'Expériences distinctes',
    normal: 'Applets normales',
    injected: 'Anomalies injectées',
    corpus: 'Corpus expérimental',
    models: 'Méthodes de détection',
    zoom: 'Ouvrir en pleine taille',
    degrees: 'Diplôme d’ingénieur + master',
    lab: 'Laboratoire technique',
    codeguard: {
      metrics: [
        ['40', 'Applets JavaCard'],
        ['3', 'Méthodes de détection'],
        ['10', 'Cas injectés'],
      ],
      when: 'Avr. – sept. 2025 · Digital House Academy',
      phases: [
        'Annoter le corpus',
        'Extraire les caractéristiques',
        'Comparer les détecteurs',
      ],
      action:
        'J’ai développé l’extraction en Python et comparé trois détecteurs d’anomalies.',
      outcome:
        'Le corpus d’évaluation comprend 30 applets normales et 10 cas injectés.',
      details: [
        'Chaque fichier source JavaCard possède une étiquette de référence pour l’évaluation.',
        'Comptage des conditions if, boucles for et while et appels de méthodes. Une ligne numérique représente chaque applet.',
        'Trois méthodes alternatives analysent les vecteurs indépendamment. Sélectionnez une méthode ci-dessous pour explorer ses hypothèses.',
        'La comparaison avec les étiquettes permet de repérer les anomalies manquées et les fausses alertes.',
      ],
      limits:
        'Les défauts injectés couvrent peu de structures de code. Chaque alerte nécessite une revue humaine.',
      methods: [
        'Isolation Forest isole les observations atypiques en moins de partitions aléatoires.',
        'DBSCAN classe les points hors des zones denses comme du bruit.',
        'One-Class SVM apprend une frontière autour des vecteurs habituels.',
      ],
      experiments: [
        'Un arbre syntaxique représente la structure d’une instruction Java.',
        'Node2Vec encode des parcours sur un graphe de flux de contrôle en vecteurs dans une expérience distincte.',
        'L’analyse des flux de données a été proposée comme prolongement.',
      ],
    },
    iliar: {
      metrics: [
        ['≈25 000', 'Observations enregistrées'],
        ['3', 'Vues caméra'],
        ['2', 'Architectures CNN'],
      ],
      when: 'ILiAR · Université de Lorraine',
      phases: [
        'Enregistrer et aligner',
        'Entraîner et valider',
        'Exporter en ONNX et intégrer',
      ],
      action:
        'J’ai participé à la synchronisation des images, à l’entraînement de deux réseaux et à l’intégration sous ROS2.',
      outcome:
        'Nous avons relié le modèle à trois caméras à la commande de direction dans Gazebo.',
      details: [
        'Trois caméras RVB observent la scène à gauche, au centre et à droite.',
        'Alignement temporel, redimensionnement et assemblage des trois vues RVB en neuf canaux.',
        'Après apprentissage par imitation dans PyTorch, le nœud ROS2 exécute le modèle exporté en ONNX.',
        'La prédiction scalaire est mise à l’échelle et convertie en commande de direction dans le simulateur.',
      ],
      limits:
        'Les lignes droites dominent les données. L’erreur de validation seule ne prédit pas la tenue en virage serré en boucle fermée.',
      media: ['Gazebo', 'Braquage', 'Grad-CAM', 'ResNet18', 'MobileNetV2'],
      extra: [
        'Pertes de validation et d’entraînement du rapport collectif, figure 9.',
        'Pertes et taux d’apprentissage du rapport collectif, figure 10.',
      ],
    },
    baccvs: {
      metrics: [
        ['3', 'Parcours testés en local'],
        ['Android', 'Environnement émulé'],
      ],
      when: 'Collaboration mobile · Application existante',
      phases: [
        'Configurer Android',
        'Corriger les dépendances',
        'Tester les parcours',
      ],
      action:
        'J’ai rétabli la compilation Android et testé l’inscription, la navigation et la géolocalisation.',
      outcome:
        'L’application a démarré dans l’émulateur pour les tests locaux.',
      details: [
        'Les écrans React Native existants guident les utilisateurs de l’inscription à la découverte d’événements locaux.',
        'React Navigation gère les transitions et Redux Toolkit partage l’état entre écrans.',
        'Axios joint le jeton enregistré et intercepte les erreurs de requête.',
        'Le client contacte un service configuré. Mon investigation portait sur la partie mobile.',
      ],
      limits:
        'Les tests locaux couvrent le client Android. La persistance côté serveur nécessite un test de bout en bout.',
      media: ['Événements', 'Rencontres'],
      extra: [
        'Illustration d’accueil originale de l’application dans une maquette de téléphone.',
        'Seconde illustration d’accueil de l’application dans une maquette de téléphone.',
      ],
    },
  },
}
