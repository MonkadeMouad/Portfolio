export const projects = [
  {
    id: 'codeguard',
    title: 'CodeGuard-Card',
    fields: [1, 2],
    tools: ['Python', 'JavaCard', 'Scikit-learn', 'Node2Vec'],
    en: {
      category: 'Code security',
      summary:
        'Detecting anomalies in JavaCard applets with static analysis and machine learning.',
      problem:
        'Can the structure of an applet reveal a missing or redundant security check before the code runs?',
      role: 'During my final-year internship, I prepared labelled examples, automated feature extraction in Python and compared three anomaly detectors.',
      steps: [
        'JavaCard source',
        'Static features',
        'Detector comparison',
        'Label review',
      ],
      implementation:
        'I counted branches, loops and method calls to produce one vector per applet. I compared Isolation Forest, DBSCAN and One-Class SVM on these features. A separate experiment explored Node2Vec embeddings of control-flow graphs alongside syntax tree (AST) analysis.',
      challenge:
        'An unusual structure can be legitimate. Injecting known anomalies gave me labels to check predictions against. Data-flow analysis was also proposed, but its implementation remains unverified.',
      result:
        'The internship report describes 40 applets, including 30 normal examples and 10 with injected anomalies. The reported precision and recall need reconciliation before comparing model scores.',
      lesson:
        'A detector can flag code for review. A small corpus of injected anomalies cannot establish how well it catches faults in unfamiliar applets.',
    },
    fr: {
      category: 'Sécurité du code',
      summary:
        'Détection d’anomalies dans des applets JavaCard par analyse statique et apprentissage automatique.',
      problem:
        'La structure d’une applet peut-elle révéler un contrôle de sécurité manquant ou superflu avant l’exécution du code ?',
      role: 'Pendant mon stage de fin d’études, j’ai préparé les exemples annotés, automatisé l’extraction des caractéristiques en Python et comparé trois détecteurs.',
      steps: [
        'Sources JavaCard',
        'Caractéristiques statiques',
        'Comparaison des détecteurs',
        'Vérification des étiquettes',
      ],
      implementation:
        'J’ai compté les branchements, les boucles et les appels de méthodes pour obtenir un vecteur par applet. J’ai comparé Isolation Forest, DBSCAN et One-Class SVM sur ces données. En parallèle de l’analyse des arbres syntaxiques (AST), une expérience distincte a exploré Node2Vec sur des graphes de flux de contrôle.',
      challenge:
        'Une structure atypique peut être légitime. L’injection d’anomalies connues a fourni des étiquettes pour vérifier les prédictions. L’analyse des flux de données a aussi été proposée, mais sa mise en œuvre reste à vérifier.',
      result:
        'Le rapport de stage décrit 40 applets, dont 30 normales et 10 avec des anomalies injectées. Les valeurs de précision et de rappel doivent être réconciliées avant de comparer les scores.',
      lesson:
        'Un détecteur peut orienter la revue de code. Un petit corpus d’anomalies injectées ne suffit pas pour évaluer la détection sur des applets inconnues.',
    },
  },
  {
    id: 'iliar',
    title: 'Autonomous Driving — ILiAR',
    fields: [2],
    tools: ['ROS2', 'PyTorch', 'ONNX Runtime', 'Gazebo'],
    github: 'https://github.com/MonkadeMouad/Projet-ILIAR',
    media: [
      ['gazebo', 1146, 756],
      ['steering-distribution', 1193, 623],
      ['gradcam', 960, 240],
    ],
    en: {
      category: 'Computer vision',
      summary:
        'Predicting steering angles from three camera views in a Gazebo driving simulation.',
      problem:
        'Can a model learn to steer from a human driver’s camera footage and commands?',
      role: 'I worked with Hamza Amrani on this academic project. I contributed to camera synchronization, training both networks and integrating ONNX inference into ROS2.',
      steps: [
        'Gazebo cameras',
        'Image alignment',
        'ONNX Runtime',
        'ROS2 steering',
      ],
      implementation:
        'We recorded about 25,000 observations for imitation learning. We combined three RGB views into nine channels and trained ResNet18 and MobileNetV2 in PyTorch to predict steering. The diagram shows inference after training.',
      challenge:
        'Most samples corresponded to straight roads. We inspected the steering histogram and augmented images to introduce more variation during training.',
      result:
        'Our report records a validation mean absolute error of 0.3157 for MobileNetV2 at epoch 4 on normalized targets. This value has no angular unit. Preprocessing and output scaling differ across scripts, so the result has yet to be reproduced.',
      lesson:
        'A validation average can hide mistakes on turns. Check steering by angle range and test the complete feedback loop in simulation.',
      captions: [
        'The simulated vehicle and its three camera feeds in Gazebo.',
        'Steering distribution concentrated around zero (team report, figure 4).',
        'Grad-CAM highlights regions influencing the prediction (figure 12).',
      ],
    },
    fr: {
      category: 'Vision par ordinateur',
      summary:
        'Prédiction de l’angle de braquage à partir de trois caméras dans le simulateur Gazebo.',
      problem:
        'Un modèle peut-il apprendre à diriger un véhicule à partir des images et des commandes d’un conducteur ?',
      role: 'J’ai travaillé en binôme avec Hamza Amrani. J’ai participé à la synchronisation des caméras, à l’entraînement des deux réseaux et à l’intégration de l’inférence ONNX dans ROS2.',
      steps: [
        'Caméras Gazebo',
        'Alignement des images',
        'ONNX Runtime',
        'Commande ROS2',
      ],
      implementation:
        'Nous avons enregistré environ 25 000 observations pour l’apprentissage par imitation. Nous avons regroupé trois vues RVB en neuf canaux, puis entraîné ResNet18 et MobileNetV2 avec PyTorch pour prédire le braquage. Le schéma présente l’inférence après entraînement.',
      challenge:
        'La majorité des observations correspondaient aux lignes droites. Nous avons étudié l’histogramme du braquage et augmenté les images pour diversifier les exemples d’entraînement.',
      result:
        'Notre rapport indique une erreur absolue moyenne de 0,3157 en validation pour MobileNetV2 à l’époque 4 sur des cibles normalisées. Cette valeur est sans unité angulaire. Les écarts de prétraitement et de mise à l’échelle entre les scripts restent à résoudre pour reproduire ce résultat.',
      lesson:
        'Une moyenne peut masquer les erreurs en virage. Il faut examiner les écarts par plage d’angles et tester la boucle de commande complète en simulation.',
      captions: [
        'Le véhicule et les images de ses trois caméras dans Gazebo.',
        'Distribution des angles concentrée autour de zéro (rapport, figure 4).',
        'Grad-CAM met en évidence les zones qui influencent la prédiction (figure 12).',
      ],
    },
  },
  {
    id: 'baccvs',
    title: 'Baccvs',
    fields: [1],
    tools: ['React Native', 'TypeScript', 'Redux Toolkit', 'Axios', 'Android'],
    en: {
      category: 'Mobile development',
      summary:
        'Getting an existing React Native app running on Android and testing its core user journeys.',
      problem:
        'Build and runtime failures blocked local checks of registration, navigation and location features.',
      role: 'I configured the Android emulator, resolved dependency issues and tested these journeys. The original interface and features were built by other contributors.',
      steps: [
        'Mobile screens',
        'Navigation & Redux',
        'Axios client',
        'External API',
      ],
      implementation:
        'I traced the existing screens through React Navigation and Redux Toolkit. I inspected how Axios reads the API address, attaches the stored token and handles errors.',
      challenge:
        'A screen could render even when a request failed. I separated local interface checks from the investigation of client configuration and API responses.',
      result:
        'The app ran in the local emulator. I exercised registration, navigation and location flows. End-to-end API connectivity and persistence remain unconfirmed.',
      lesson:
        'A repeatable Android setup makes it easier to isolate failures at the boundary between the interface and the API.',
    },
    fr: {
      category: 'Développement mobile',
      summary:
        'Mise en route d’une application React Native existante sur Android et test des parcours clés.',
      problem:
        'Des erreurs de compilation et d’exécution empêchaient de vérifier localement l’inscription, la navigation et la géolocalisation.',
      role: 'J’ai configuré l’émulateur Android, corrigé des problèmes de dépendances et testé ces parcours. D’autres contributeurs ont créé l’interface et les fonctionnalités initiales.',
      steps: [
        'Écrans mobiles',
        'Navigation et Redux',
        'Client Axios',
        'API externe',
      ],
      implementation:
        'J’ai suivi le parcours des écrans dans React Navigation et Redux Toolkit, puis examiné comment Axios lit l’adresse de l’API, ajoute le jeton enregistré et traite les erreurs.',
      challenge:
        'Un écran pouvait s’afficher malgré l’échec d’une requête. J’ai distingué les tests locaux de l’interface de l’analyse de la configuration du client et des réponses de l’API.',
      result:
        'L’application a démarré dans l’émulateur. J’ai testé les parcours d’inscription, de navigation et de géolocalisation. La connexion de bout en bout et la persistance côté serveur restent à confirmer.',
      lesson:
        'Un environnement Android reproductible facilite la localisation des pannes entre l’interface et l’API.',
    },
  },
]
