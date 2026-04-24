// Base d'exercices Basic Fit — généré
const EXERCISES = [
  // ============ PECTORAUX (chest) ============
  {
    id: "bench-press-barbell",
    nameFr: "Développé couché à la barre",
    nameEn: "Barbell Bench Press",
    muscle: "chest",
    secondary: ["triceps", "shoulders"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Omoplates serrées et rétractées, pieds ancrés au sol",
      "Descendre la barre contrôlée au niveau des pectoraux",
      "Pas de rebond, pause brève en bas"
    ],
    alternatives: ["dumbbell-bench-press", "chest-press-machine", "push-up"]
  },
  {
    id: "incline-bench-press-barbell",
    nameFr: "Développé incliné à la barre",
    nameEn: "Incline Barbell Bench Press",
    muscle: "chest",
    secondary: ["shoulders", "triceps"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Inclinaison du banc entre 30 et 45 degrés",
      "Descendre la barre vers le haut des pectoraux",
      "Éviter de creuser excessivement le dos"
    ],
    alternatives: ["incline-dumbbell-press", "bench-press-barbell", "chest-press-machine"]
  },
  {
    id: "decline-bench-press-barbell",
    nameFr: "Développé décliné à la barre",
    nameEn: "Decline Barbell Bench Press",
    muscle: "chest",
    secondary: ["triceps"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Bloquer correctement les jambes sur le banc décliné",
      "Descendre la barre vers le bas des pectoraux",
      "Mouvement contrôlé, spotter recommandé en lourd"
    ],
    alternatives: ["dips-chest", "bench-press-barbell", "chest-press-machine"]
  },
  {
    id: "dumbbell-bench-press",
    nameFr: "Développé couché haltères",
    nameEn: "Dumbbell Bench Press",
    muscle: "chest",
    secondary: ["triceps", "shoulders"],
    equipment: "dumbbell",
    type: "compound",
    level: "beginner",
    category: "push",
    tips: [
      "Haltères au niveau des pectoraux en bas",
      "Ne pas entrechoquer en haut, garder de la tension",
      "Coudes à environ 45 degrés du torse"
    ],
    alternatives: ["bench-press-barbell", "chest-press-machine", "incline-dumbbell-press"]
  },
  {
    id: "incline-dumbbell-press",
    nameFr: "Développé incliné haltères",
    nameEn: "Incline Dumbbell Press",
    muscle: "chest",
    secondary: ["shoulders", "triceps"],
    equipment: "dumbbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Inclinaison 30 à 45 degrés maximum",
      "Poignets alignés avec les avant-bras",
      "Arrêter juste avant le verrouillage des coudes"
    ],
    alternatives: ["incline-bench-press-barbell", "dumbbell-bench-press", "chest-press-machine"]
  },
  {
    id: "chest-press-machine",
    nameFr: "Développé machine (chest press)",
    nameEn: "Chest Press Machine",
    muscle: "chest",
    secondary: ["triceps", "shoulders"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "push",
    tips: [
      "Régler la hauteur du siège : poignées au niveau des pectoraux",
      "Serrer les omoplates contre le dossier",
      "Mouvement fluide, pas de verrouillage des coudes"
    ],
    alternatives: ["dumbbell-bench-press", "bench-press-barbell", "pec-deck"]
  },
  {
    id: "pec-deck",
    nameFr: "Butterfly (pec deck)",
    nameEn: "Pec Deck",
    muscle: "chest",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "push",
    tips: [
      "Coudes légèrement fléchis et fixes",
      "Rapprocher les bras en contractant les pectoraux",
      "Contraction brève au centre, retour contrôlé"
    ],
    alternatives: ["cable-crossover", "dumbbell-fly", "chest-press-machine"]
  },
  {
    id: "cable-crossover",
    nameFr: "Écarté poulies hautes",
    nameEn: "Cable Crossover",
    muscle: "chest",
    secondary: [],
    equipment: "cable",
    type: "isolation",
    level: "intermediate",
    category: "push",
    tips: [
      "Léger buste penché en avant, un pied devant",
      "Croiser les câbles en bas pour contraction maximale",
      "Coudes fixes légèrement pliés tout le mouvement"
    ],
    alternatives: ["pec-deck", "dumbbell-fly", "chest-press-machine"]
  },
  {
    id: "dumbbell-fly",
    nameFr: "Écarté couché haltères",
    nameEn: "Dumbbell Fly",
    muscle: "chest",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "intermediate",
    category: "push",
    tips: [
      "Coudes légèrement fléchis, verrouillés à cet angle",
      "Descendre jusqu'à étirement sans douleur",
      "Remonter en arc de cercle sans pousser"
    ],
    alternatives: ["pec-deck", "cable-crossover", "chest-press-machine"]
  },
  {
    id: "push-up",
    nameFr: "Pompes",
    nameEn: "Push-Up",
    muscle: "chest",
    secondary: ["triceps", "shoulders", "core"],
    equipment: "bodyweight",
    type: "compound",
    level: "beginner",
    category: "push",
    tips: [
      "Corps gainé en ligne droite de la tête aux talons",
      "Descendre jusqu'à ce que la poitrine frôle le sol",
      "Coudes à 45 degrés, pas trop écartés"
    ],
    alternatives: ["bench-press-barbell", "chest-press-machine", "dumbbell-bench-press"]
  },
  {
    id: "dips-chest",
    nameFr: "Dips pectoraux",
    nameEn: "Chest Dips",
    muscle: "chest",
    secondary: ["triceps", "shoulders"],
    equipment: "bodyweight",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Buste penché en avant pour cibler les pectoraux",
      "Descendre jusqu'à 90 degrés au coude",
      "Remonter sans verrouiller complètement les coudes"
    ],
    alternatives: ["decline-bench-press-barbell", "chest-press-machine", "bench-press-barbell"]
  },

  // ============ DOS (back) ============
  {
    id: "pull-up-pronation",
    nameFr: "Tractions pronation",
    nameEn: "Pull-Up",
    muscle: "back",
    secondary: ["biceps", "forearms"],
    equipment: "bodyweight",
    type: "compound",
    level: "advanced",
    category: "pull",
    tips: [
      "Prise large, paumes vers l'avant",
      "Tirer la poitrine vers la barre en descendant les omoplates",
      "Descente contrôlée, bras presque tendus en bas"
    ],
    alternatives: ["lat-pulldown", "assisted-pull-up", "seated-cable-row"]
  },
  {
    id: "chin-up-supination",
    nameFr: "Tractions supination",
    nameEn: "Chin-Up",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "bodyweight",
    type: "compound",
    level: "intermediate",
    category: "pull",
    tips: [
      "Prise largeur d'épaules, paumes vers soi",
      "Serrer les coudes le long du corps",
      "Menton au-dessus de la barre en haut"
    ],
    alternatives: ["lat-pulldown-supination", "pull-up-pronation", "barbell-row"]
  },
  {
    id: "assisted-pull-up",
    nameFr: "Tractions assistées machine",
    nameEn: "Assisted Pull-Up Machine",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "pull",
    tips: [
      "Ajuster le contrepoids : plus lourd = plus d'aide",
      "Ne pas se laisser tomber sur les genoux",
      "Contrôler la descente sur 2 à 3 secondes"
    ],
    alternatives: ["lat-pulldown", "pull-up-pronation", "chin-up-supination"]
  },
  {
    id: "lat-pulldown",
    nameFr: "Tirage vertical poulie haute",
    nameEn: "Lat Pulldown",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "cable",
    type: "compound",
    level: "beginner",
    category: "pull",
    tips: [
      "Poitrine sortie, léger recul du buste",
      "Tirer la barre vers le haut des pectoraux",
      "Descendre les omoplates avant de plier les bras"
    ],
    alternatives: ["pull-up-pronation", "seated-cable-row", "assisted-pull-up"]
  },
  {
    id: "lat-pulldown-supination",
    nameFr: "Tirage vertical supination",
    nameEn: "Underhand Lat Pulldown",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "cable",
    type: "compound",
    level: "beginner",
    category: "pull",
    tips: [
      "Prise serrée paumes vers soi",
      "Coudes près du corps en tirant",
      "Contraction des dorsaux en bas du mouvement"
    ],
    alternatives: ["chin-up-supination", "lat-pulldown", "seated-cable-row"]
  },
  {
    id: "barbell-row",
    nameFr: "Rowing barre buste penché",
    nameEn: "Barbell Bent-Over Row",
    muscle: "back",
    secondary: ["biceps", "shoulders"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "pull",
    tips: [
      "Buste penché à environ 45 degrés, dos droit",
      "Tirer la barre vers le bas-ventre ou nombril",
      "Coudes proches du corps, contracter en haut"
    ],
    alternatives: ["t-bar-row", "dumbbell-row", "seated-cable-row"]
  },
  {
    id: "dumbbell-row",
    nameFr: "Rowing haltère un bras",
    nameEn: "One-Arm Dumbbell Row",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "dumbbell",
    type: "compound",
    level: "beginner",
    category: "pull",
    tips: [
      "Genou et main opposés appuyés sur le banc",
      "Tirer l'haltère vers la hanche",
      "Dos plat, pas de rotation du tronc"
    ],
    alternatives: ["barbell-row", "seated-cable-row", "t-bar-row"]
  },
  {
    id: "seated-cable-row",
    nameFr: "Tirage horizontal assis",
    nameEn: "Seated Cable Row",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "cable",
    type: "compound",
    level: "beginner",
    category: "pull",
    tips: [
      "Dos droit, légère inclinaison avant en étirement",
      "Tirer la poignée vers le bas-ventre",
      "Rapprocher les omoplates en fin de mouvement"
    ],
    alternatives: ["barbell-row", "dumbbell-row", "lat-pulldown"]
  },
  {
    id: "t-bar-row",
    nameFr: "Rowing T-bar",
    nameEn: "T-Bar Row",
    muscle: "back",
    secondary: ["biceps"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "pull",
    tips: [
      "Pieds bien ancrés, genoux légèrement fléchis",
      "Buste à 45 degrés, dos neutre",
      "Tirer les coudes vers l'arrière, pas vers le haut"
    ],
    alternatives: ["barbell-row", "seated-cable-row", "dumbbell-row"]
  },
  {
    id: "face-pull",
    nameFr: "Face pull à la corde",
    nameEn: "Face Pull",
    muscle: "back",
    secondary: ["shoulders"],
    equipment: "cable",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Poulie à hauteur du visage, corde tenue en pronation",
      "Tirer vers le visage en écartant les coudes",
      "Contraction des arrière-épaules et trapèzes"
    ],
    alternatives: ["rear-delt-fly", "bent-over-rear-delt-raise", "seated-cable-row"]
  },
  {
    id: "hyperextension",
    nameFr: "Extensions lombaires (hyperextension)",
    nameEn: "Hyperextension / Back Extension",
    muscle: "back",
    secondary: ["glutes", "hamstrings"],
    equipment: "bodyweight",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Fesses calées sur le support, hanches libres",
      "Descendre en pliant au niveau des hanches, pas du dos",
      "Remonter à l'alignement, ne pas hyper-extendre"
    ],
    alternatives: ["deadlift", "good-morning", "romanian-deadlift"]
  },
  {
    id: "barbell-shrug",
    nameFr: "Shrugs barre (trapèzes)",
    nameEn: "Barbell Shrug",
    muscle: "back",
    secondary: ["forearms"],
    equipment: "barbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Barre tenue bras tendus devant les cuisses",
      "Élever les épaules vers les oreilles",
      "Pas de rotation des épaules, mouvement vertical"
    ],
    alternatives: ["dumbbell-shrug", "face-pull", "seated-cable-row"]
  },
  {
    id: "dumbbell-shrug",
    nameFr: "Shrugs haltères",
    nameEn: "Dumbbell Shrug",
    muscle: "back",
    secondary: ["forearms"],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Haltères le long du corps, bras tendus",
      "Hausser les épaules sans les rouler",
      "Contraction brève en haut, descente lente"
    ],
    alternatives: ["barbell-shrug", "face-pull", "seated-cable-row"]
  },

  // ============ ÉPAULES (shoulders) ============
  {
    id: "overhead-press-barbell",
    nameFr: "Développé militaire barre",
    nameEn: "Overhead Press",
    muscle: "shoulders",
    secondary: ["triceps", "core"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Pieds largeur de bassin, gainage abdominal actif",
      "Barre devant le front en position basse",
      "Passer la tête vers l'avant en fin de montée"
    ],
    alternatives: ["dumbbell-shoulder-press", "shoulder-press-machine", "arnold-press"]
  },
  {
    id: "dumbbell-shoulder-press",
    nameFr: "Développé épaules haltères",
    nameEn: "Dumbbell Shoulder Press",
    muscle: "shoulders",
    secondary: ["triceps"],
    equipment: "dumbbell",
    type: "compound",
    level: "beginner",
    category: "push",
    tips: [
      "Assis avec dossier vertical pour la stabilité",
      "Haltères au niveau des oreilles en position basse",
      "Pas de verrouillage complet des coudes en haut"
    ],
    alternatives: ["overhead-press-barbell", "shoulder-press-machine", "arnold-press"]
  },
  {
    id: "shoulder-press-machine",
    nameFr: "Développé épaules machine",
    nameEn: "Shoulder Press Machine",
    muscle: "shoulders",
    secondary: ["triceps"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "push",
    tips: [
      "Régler le siège : poignées à hauteur d'épaules",
      "Dos plaqué contre le dossier",
      "Pousser sans verrouiller les coudes"
    ],
    alternatives: ["dumbbell-shoulder-press", "overhead-press-barbell", "arnold-press"]
  },
  {
    id: "lateral-raise-dumbbell",
    nameFr: "Élévations latérales haltères",
    nameEn: "Dumbbell Lateral Raise",
    muscle: "shoulders",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "push",
    tips: [
      "Légère flexion du coude, gardée tout le mouvement",
      "Monter jusqu'à la hauteur des épaules, pas plus haut",
      "Descente contrôlée, pas de balancier"
    ],
    alternatives: ["lateral-raise-cable", "lateral-raise-machine", "overhead-press-barbell"]
  },
  {
    id: "lateral-raise-cable",
    nameFr: "Élévations latérales poulie",
    nameEn: "Cable Lateral Raise",
    muscle: "shoulders",
    secondary: [],
    equipment: "cable",
    type: "isolation",
    level: "intermediate",
    category: "push",
    tips: [
      "Poulie basse, poignée dans la main opposée",
      "Tension constante tout le long du mouvement",
      "Élever sans monter les trapèzes"
    ],
    alternatives: ["lateral-raise-dumbbell", "lateral-raise-machine", "dumbbell-shoulder-press"]
  },
  {
    id: "lateral-raise-machine",
    nameFr: "Élévations latérales machine",
    nameEn: "Lateral Raise Machine",
    muscle: "shoulders",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "push",
    tips: [
      "Coudes calés contre les coussinets",
      "Élever les bras jusqu'à la parallèle au sol",
      "Contraction brève, retour contrôlé"
    ],
    alternatives: ["lateral-raise-dumbbell", "lateral-raise-cable", "dumbbell-shoulder-press"]
  },
  {
    id: "front-raise",
    nameFr: "Élévations frontales",
    nameEn: "Front Raise",
    muscle: "shoulders",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "push",
    tips: [
      "Bras légèrement pliés, pas de balancier",
      "Monter jusqu'à la hauteur des yeux",
      "Alterner les bras pour plus de contrôle"
    ],
    alternatives: ["lateral-raise-dumbbell", "overhead-press-barbell", "arnold-press"]
  },
  {
    id: "bent-over-rear-delt-raise",
    nameFr: "Oiseau buste penché",
    nameEn: "Bent-Over Reverse Fly",
    muscle: "shoulders",
    secondary: ["back"],
    equipment: "dumbbell",
    type: "isolation",
    level: "intermediate",
    category: "pull",
    tips: [
      "Buste penché à 45 degrés, dos plat",
      "Coudes légèrement fléchis et fixes",
      "Écarter les bras en pensant à serrer les omoplates"
    ],
    alternatives: ["rear-delt-fly", "face-pull", "lateral-raise-dumbbell"]
  },
  {
    id: "rear-delt-fly",
    nameFr: "Deltoïde arrière machine",
    nameEn: "Rear Delt Fly Machine",
    muscle: "shoulders",
    secondary: ["back"],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Régler le siège, poignées à hauteur des épaules",
      "Écarter les bras en arrière, paumes vers le sol",
      "Contraction brève, retour contrôlé"
    ],
    alternatives: ["bent-over-rear-delt-raise", "face-pull", "lateral-raise-machine"]
  },
  {
    id: "arnold-press",
    nameFr: "Arnold press",
    nameEn: "Arnold Press",
    muscle: "shoulders",
    secondary: ["triceps"],
    equipment: "dumbbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Commencer paumes vers soi devant le visage",
      "Effectuer une rotation en poussant vers le haut",
      "Paumes vers l'avant en position finale"
    ],
    alternatives: ["dumbbell-shoulder-press", "overhead-press-barbell", "shoulder-press-machine"]
  },

  // ============ QUADRICEPS / GLUTES / HAMSTRINGS (legs) ============
  {
    id: "squat-barbell",
    nameFr: "Squat barre",
    nameEn: "Barbell Back Squat",
    muscle: "quads",
    secondary: ["glutes", "hamstrings", "core"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "legs",
    tips: [
      "Barre sur les trapèzes, pieds largeur d'épaules",
      "Descendre jusqu'à la cuisse parallèle ou plus bas",
      "Dos neutre, genoux dans l'axe des pieds"
    ],
    alternatives: ["smith-squat", "leg-press", "hack-squat"]
  },
  {
    id: "smith-squat",
    nameFr: "Squat Smith machine",
    nameEn: "Smith Machine Squat",
    muscle: "quads",
    secondary: ["glutes", "hamstrings"],
    equipment: "smith",
    type: "compound",
    level: "beginner",
    category: "legs",
    tips: [
      "Pieds légèrement en avant pour cibler les quadriceps",
      "Descendre sous la parallèle si mobilité le permet",
      "Pousser par les talons à la remontée"
    ],
    alternatives: ["squat-barbell", "leg-press", "hack-squat"]
  },
  {
    id: "leg-press",
    nameFr: "Presse à cuisses 45°",
    nameEn: "Leg Press 45",
    muscle: "quads",
    secondary: ["glutes", "hamstrings"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "legs",
    tips: [
      "Pieds largeur d'épaules au milieu de la plateforme",
      "Descendre jusqu'à 90 degrés aux genoux",
      "Ne pas verrouiller les genoux en fin de poussée"
    ],
    alternatives: ["hack-squat", "squat-barbell", "smith-squat"]
  },
  {
    id: "hack-squat",
    nameFr: "Hack squat machine",
    nameEn: "Hack Squat",
    muscle: "quads",
    secondary: ["glutes"],
    equipment: "machine",
    type: "compound",
    level: "intermediate",
    category: "legs",
    tips: [
      "Dos plaqué contre le dossier tout le mouvement",
      "Pieds centrés, largeur d'épaules",
      "Descendre en contrôlant, cuisses parallèles"
    ],
    alternatives: ["leg-press", "squat-barbell", "smith-squat"]
  },
  {
    id: "leg-extension",
    nameFr: "Leg extension (quadriceps)",
    nameEn: "Leg Extension",
    muscle: "quads",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "legs",
    tips: [
      "Régler le coussinet au-dessus des chevilles",
      "Tendre les jambes complètement, contraction brève",
      "Descente contrôlée sans rebond"
    ],
    alternatives: ["leg-press", "hack-squat", "bulgarian-split-squat"]
  },
  {
    id: "seated-leg-curl",
    nameFr: "Leg curl assis",
    nameEn: "Seated Leg Curl",
    muscle: "hamstrings",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "legs",
    tips: [
      "Régler le dossier et le coussinet aux chevilles",
      "Fléchir les jambes en ramenant les talons sous le siège",
      "Contrôler la remontée sur 2 secondes"
    ],
    alternatives: ["lying-leg-curl", "romanian-deadlift", "good-morning"]
  },
  {
    id: "lying-leg-curl",
    nameFr: "Leg curl couché",
    nameEn: "Lying Leg Curl",
    muscle: "hamstrings",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "legs",
    tips: [
      "Genoux juste au bord du banc",
      "Fléchir les jambes, talons vers les fesses",
      "Ne pas décoller les hanches du banc"
    ],
    alternatives: ["seated-leg-curl", "romanian-deadlift", "good-morning"]
  },
  {
    id: "deadlift",
    nameFr: "Soulevé de terre classique",
    nameEn: "Conventional Deadlift",
    muscle: "hamstrings",
    secondary: ["glutes", "back", "core"],
    equipment: "barbell",
    type: "compound",
    level: "advanced",
    category: "pull",
    tips: [
      "Barre au-dessus du milieu du pied",
      "Dos neutre, poitrine sortie, épaules au-dessus de la barre",
      "Pousser le sol avec les jambes, hanches et épaules montent ensemble"
    ],
    alternatives: ["romanian-deadlift", "good-morning", "hyperextension"]
  },
  {
    id: "romanian-deadlift",
    nameFr: "Soulevé de terre jambes tendues (RDL)",
    nameEn: "Romanian Deadlift",
    muscle: "hamstrings",
    secondary: ["glutes", "back"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "pull",
    tips: [
      "Genoux légèrement fléchis et figés",
      "Descendre en poussant les hanches vers l'arrière",
      "Barre proche des jambes, dos plat"
    ],
    alternatives: ["deadlift", "good-morning", "lying-leg-curl"]
  },
  {
    id: "dumbbell-lunge",
    nameFr: "Fentes haltères",
    nameEn: "Dumbbell Lunge",
    muscle: "quads",
    secondary: ["glutes", "hamstrings"],
    equipment: "dumbbell",
    type: "compound",
    level: "beginner",
    category: "legs",
    tips: [
      "Grand pas en avant, buste droit",
      "Descendre jusqu'à ce que le genou arrière frôle le sol",
      "Pousser sur le talon avant pour remonter"
    ],
    alternatives: ["bulgarian-split-squat", "squat-barbell", "leg-press"]
  },
  {
    id: "hip-thrust",
    nameFr: "Hip thrust barre",
    nameEn: "Barbell Hip Thrust",
    muscle: "glutes",
    secondary: ["hamstrings"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "legs",
    tips: [
      "Haut du dos calé sur un banc, pieds à plat",
      "Monter les hanches jusqu'à l'alignement genoux-hanches-épaules",
      "Contraction brève des fessiers en haut"
    ],
    alternatives: ["glute-bridge", "romanian-deadlift", "bulgarian-split-squat"]
  },
  {
    id: "glute-bridge",
    nameFr: "Pont fessier",
    nameEn: "Glute Bridge",
    muscle: "glutes",
    secondary: ["hamstrings"],
    equipment: "bodyweight",
    type: "compound",
    level: "beginner",
    category: "legs",
    tips: [
      "Dos au sol, talons proches des fessiers",
      "Pousser par les talons pour monter les hanches",
      "Contraction en haut, pas de creux lombaire"
    ],
    alternatives: ["hip-thrust", "romanian-deadlift", "dumbbell-lunge"]
  },
  {
    id: "bulgarian-split-squat",
    nameFr: "Bulgarian split squat",
    nameEn: "Bulgarian Split Squat",
    muscle: "quads",
    secondary: ["glutes", "hamstrings"],
    equipment: "dumbbell",
    type: "compound",
    level: "intermediate",
    category: "legs",
    tips: [
      "Pied arrière surélevé sur un banc",
      "Descendre droit, genou avant au-dessus du pied",
      "Pied avant assez éloigné pour protéger le genou"
    ],
    alternatives: ["dumbbell-lunge", "squat-barbell", "leg-press"]
  },
  {
    id: "good-morning",
    nameFr: "Good morning",
    nameEn: "Good Morning",
    muscle: "hamstrings",
    secondary: ["back", "glutes"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "pull",
    tips: [
      "Barre sur les trapèzes comme pour un squat",
      "Pencher le buste en avant, hanches en arrière",
      "Dos neutre, genoux légèrement fléchis"
    ],
    alternatives: ["romanian-deadlift", "deadlift", "hyperextension"]
  },

  // ============ MOLLETS (calves) ============
  {
    id: "standing-calf-raise",
    nameFr: "Mollets debout machine",
    nameEn: "Standing Calf Raise",
    muscle: "calves",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "legs",
    tips: [
      "Pointes de pieds sur le support, talons libres",
      "Étirement complet en bas, contraction maximale en haut",
      "Pas de rebond, tempo contrôlé"
    ],
    alternatives: ["seated-calf-raise", "leg-press-calf-raise", "leg-press"]
  },
  {
    id: "seated-calf-raise",
    nameFr: "Mollets assis machine",
    nameEn: "Seated Calf Raise",
    muscle: "calves",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "legs",
    tips: [
      "Coussinet au-dessus des genoux",
      "Étirement en bas, pousser sur les orteils en haut",
      "Pause d'une seconde en contraction maximale"
    ],
    alternatives: ["standing-calf-raise", "leg-press-calf-raise", "leg-press"]
  },
  {
    id: "leg-press-calf-raise",
    nameFr: "Mollets à la presse",
    nameEn: "Leg Press Calf Raise",
    muscle: "calves",
    secondary: [],
    equipment: "machine",
    type: "isolation",
    level: "beginner",
    category: "legs",
    tips: [
      "Pointes de pieds en bas de la plateforme",
      "Tendre les jambes sans les verrouiller",
      "Étirement et contraction complète à chaque répétition"
    ],
    alternatives: ["standing-calf-raise", "seated-calf-raise", "leg-press"]
  },

  // ============ BICEPS ============
  {
    id: "barbell-curl",
    nameFr: "Curl barre",
    nameEn: "Barbell Curl",
    muscle: "biceps",
    secondary: ["forearms"],
    equipment: "barbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Coudes collés au corps, immobiles",
      "Monter jusqu'à mi-hauteur pour tension maximale",
      "Descente contrôlée, pas d'élan du buste"
    ],
    alternatives: ["ez-bar-curl", "dumbbell-curl", "cable-curl"]
  },
  {
    id: "ez-bar-curl",
    nameFr: "Curl barre EZ",
    nameEn: "EZ-Bar Curl",
    muscle: "biceps",
    secondary: ["forearms"],
    equipment: "ezbar",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Prise sur les courbes, confort des poignets",
      "Coudes fixes, pas de balancier",
      "Amplitude complète sans verrouillage"
    ],
    alternatives: ["barbell-curl", "dumbbell-curl", "cable-curl"]
  },
  {
    id: "dumbbell-curl",
    nameFr: "Curl haltères",
    nameEn: "Dumbbell Curl",
    muscle: "biceps",
    secondary: ["forearms"],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Alterné ou simultané, au choix",
      "Supination complète en haut du mouvement",
      "Coudes immobiles le long du corps"
    ],
    alternatives: ["barbell-curl", "hammer-curl", "cable-curl"]
  },
  {
    id: "hammer-curl",
    nameFr: "Curl marteau",
    nameEn: "Hammer Curl",
    muscle: "biceps",
    secondary: ["forearms"],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Prise neutre, paumes face à face",
      "Coudes fixes, montée jusqu'à l'épaule",
      "Mouvement strict, pas de balancement"
    ],
    alternatives: ["dumbbell-curl", "cable-curl", "ez-bar-curl"]
  },
  {
    id: "incline-dumbbell-curl",
    nameFr: "Curl incliné haltères",
    nameEn: "Incline Dumbbell Curl",
    muscle: "biceps",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "intermediate",
    category: "pull",
    tips: [
      "Banc incliné à 45 à 60 degrés",
      "Bras pendants pour étirement maximal",
      "Supination des poignets en haut"
    ],
    alternatives: ["dumbbell-curl", "concentration-curl", "cable-curl"]
  },
  {
    id: "cable-curl",
    nameFr: "Curl poulie basse",
    nameEn: "Cable Curl",
    muscle: "biceps",
    secondary: ["forearms"],
    equipment: "cable",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Tension constante grâce au câble",
      "Coudes immobiles, corps stable",
      "Contraction brève en haut du mouvement"
    ],
    alternatives: ["barbell-curl", "dumbbell-curl", "ez-bar-curl"]
  },
  {
    id: "concentration-curl",
    nameFr: "Curl concentration",
    nameEn: "Concentration Curl",
    muscle: "biceps",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Coude calé contre l'intérieur de la cuisse",
      "Isolation totale du biceps",
      "Contraction maximale en haut, descente lente"
    ],
    alternatives: ["dumbbell-curl", "incline-dumbbell-curl", "cable-curl"]
  },

  // ============ TRICEPS ============
  {
    id: "dips-triceps",
    nameFr: "Dips triceps (bars parallèles)",
    nameEn: "Triceps Dips",
    muscle: "triceps",
    secondary: ["chest", "shoulders"],
    equipment: "bodyweight",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Buste droit pour cibler les triceps",
      "Descendre à 90 degrés aux coudes",
      "Coudes serrés près du corps"
    ],
    alternatives: ["triceps-pushdown", "skull-crushers", "overhead-triceps-extension"]
  },
  {
    id: "triceps-pushdown",
    nameFr: "Extensions triceps poulie (corde)",
    nameEn: "Triceps Rope Pushdown",
    muscle: "triceps",
    secondary: [],
    equipment: "cable",
    type: "isolation",
    level: "beginner",
    category: "push",
    tips: [
      "Coudes collés au corps, immobiles",
      "Descendre en écartant la corde en bas",
      "Contraction brève en extension complète"
    ],
    alternatives: ["dips-triceps", "skull-crushers", "overhead-triceps-extension"]
  },
  {
    id: "overhead-triceps-extension",
    nameFr: "Extensions triceps haltère overhead",
    nameEn: "Overhead Dumbbell Triceps Extension",
    muscle: "triceps",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "push",
    tips: [
      "Haltère tenu à deux mains derrière la tête",
      "Coudes proches de la tête, fixes",
      "Étirement complet en bas, extension en haut"
    ],
    alternatives: ["skull-crushers", "triceps-pushdown", "dips-triceps"]
  },
  {
    id: "skull-crushers",
    nameFr: "Skull crushers barre EZ",
    nameEn: "Skull Crushers",
    muscle: "triceps",
    secondary: [],
    equipment: "ezbar",
    type: "isolation",
    level: "intermediate",
    category: "push",
    tips: [
      "Coudes fixes pointés vers le plafond",
      "Descendre la barre vers le front ou derrière",
      "Remonter uniquement par extension du coude"
    ],
    alternatives: ["overhead-triceps-extension", "triceps-pushdown", "dips-triceps"]
  },
  {
    id: "close-grip-bench-press",
    nameFr: "Développé couché prise serrée",
    nameEn: "Close-Grip Bench Press",
    muscle: "triceps",
    secondary: ["chest", "shoulders"],
    equipment: "barbell",
    type: "compound",
    level: "intermediate",
    category: "push",
    tips: [
      "Prise largeur d'épaules ou légèrement plus serrée",
      "Coudes près du corps à la descente",
      "Pousser droit vers le haut"
    ],
    alternatives: ["dips-triceps", "skull-crushers", "bench-press-barbell"]
  },

  // ============ ABDOS / CORE ============
  {
    id: "crunch",
    nameFr: "Crunch",
    nameEn: "Crunch",
    muscle: "core",
    secondary: [],
    equipment: "bodyweight",
    type: "isolation",
    level: "beginner",
    category: "core",
    tips: [
      "Bas du dos collé au sol tout le mouvement",
      "Monter les épaules sans tirer sur la nuque",
      "Expirer en contractant les abdominaux"
    ],
    alternatives: ["plate-crunch", "cable-crunch", "leg-raise"]
  },
  {
    id: "plate-crunch",
    nameFr: "Crunch avec disque (plate crunch)",
    nameEn: "Plate Crunch",
    muscle: "core",
    secondary: [],
    equipment: "bodyweight",
    type: "isolation",
    level: "beginner",
    category: "core",
    tips: [
      "Disque tenu sur la poitrine ou tendu au-dessus",
      "Contraction des abdos en enroulant la colonne",
      "Ne pas tirer avec les bras"
    ],
    alternatives: ["crunch", "cable-crunch", "leg-raise"]
  },
  {
    id: "cable-crunch",
    nameFr: "Crunch à la poulie",
    nameEn: "Cable Crunch",
    muscle: "core",
    secondary: [],
    equipment: "cable",
    type: "isolation",
    level: "intermediate",
    category: "core",
    tips: [
      "À genoux face à la poulie, corde derrière la tête",
      "Enrouler la colonne en contractant les abdos",
      "Pas de mouvement des hanches"
    ],
    alternatives: ["crunch", "plate-crunch", "leg-raise"]
  },
  {
    id: "leg-raise",
    nameFr: "Relevé de jambes suspendu",
    nameEn: "Hanging Leg Raise",
    muscle: "core",
    secondary: [],
    equipment: "bodyweight",
    type: "isolation",
    level: "intermediate",
    category: "core",
    tips: [
      "Suspension à la barre, gainage actif",
      "Monter les jambes tendues ou genoux à 90 degrés",
      "Contrôler la descente sans balancement"
    ],
    alternatives: ["crunch", "ab-wheel-rollout", "russian-twist"]
  },
  {
    id: "plank",
    nameFr: "Planche (gainage)",
    nameEn: "Plank",
    muscle: "core",
    secondary: ["shoulders", "glutes"],
    equipment: "bodyweight",
    type: "isolation",
    level: "beginner",
    category: "core",
    tips: [
      "Corps en ligne droite, coudes sous les épaules",
      "Contracter abdos et fessiers",
      "Pas de creux lombaire ni de fesses en l'air"
    ],
    alternatives: ["ab-wheel-rollout", "crunch", "leg-raise"]
  },
  {
    id: "ab-wheel-rollout",
    nameFr: "Roue abdominale",
    nameEn: "Ab Wheel Rollout",
    muscle: "core",
    secondary: ["shoulders"],
    equipment: "bodyweight",
    type: "compound",
    level: "advanced",
    category: "core",
    tips: [
      "Gainage actif, bas du dos neutre",
      "Avancer jusqu'à étirement sans cambrer",
      "Revenir en contractant les abdos"
    ],
    alternatives: ["plank", "leg-raise", "cable-crunch"]
  },
  {
    id: "russian-twist",
    nameFr: "Russian twist",
    nameEn: "Russian Twist",
    muscle: "core",
    secondary: [],
    equipment: "bodyweight",
    type: "isolation",
    level: "beginner",
    category: "core",
    tips: [
      "Assis, buste incliné à environ 45 degrés",
      "Rotation du tronc, pas seulement des bras",
      "Charger avec un disque ou haltère pour progresser"
    ],
    alternatives: ["plank", "crunch", "leg-raise"]
  },

  // ============ AVANT-BRAS (forearms) ============
  {
    id: "wrist-curl",
    nameFr: "Curl poignets haltères",
    nameEn: "Wrist Curl",
    muscle: "forearms",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Avant-bras posés sur les cuisses ou un banc",
      "Amplitude complète des poignets",
      "Mouvement lent et contrôlé"
    ],
    alternatives: ["reverse-wrist-curl", "hammer-curl", "barbell-curl"]
  },
  {
    id: "reverse-wrist-curl",
    nameFr: "Curl poignets inversé",
    nameEn: "Reverse Wrist Curl",
    muscle: "forearms",
    secondary: [],
    equipment: "dumbbell",
    type: "isolation",
    level: "beginner",
    category: "pull",
    tips: [
      "Paumes vers le sol, avant-bras posés",
      "Relever les poignets lentement",
      "Charge légère, focus sur la contraction"
    ],
    alternatives: ["wrist-curl", "hammer-curl", "barbell-curl"]
  },

  // ============ CARDIO ============
  {
    id: "treadmill-run",
    nameFr: "Tapis de course",
    nameEn: "Treadmill Run",
    muscle: "cardio",
    secondary: ["quads", "calves"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "cardio",
    tips: [
      "Échauffement progressif sur 3 à 5 minutes",
      "Foulée naturelle, pas de crispation des bras",
      "Inclinaison légère (1%) pour simuler la course extérieure"
    ],
    alternatives: ["stationary-bike", "elliptical", "rowing-machine"]
  },
  {
    id: "stationary-bike",
    nameFr: "Vélo d'appartement",
    nameEn: "Stationary Bike",
    muscle: "cardio",
    secondary: ["quads"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "cardio",
    tips: [
      "Hauteur de selle : légère flexion du genou en bas",
      "Cadence confortable entre 80 et 100 rpm",
      "Alterner intensités pour les séances HIIT"
    ],
    alternatives: ["treadmill-run", "elliptical", "rowing-machine"]
  },
  {
    id: "rowing-machine",
    nameFr: "Rameur",
    nameEn: "Rowing Machine",
    muscle: "cardio",
    secondary: ["back", "quads"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "cardio",
    tips: [
      "Pousser avec les jambes d'abord, puis tirer avec les bras",
      "Dos droit, léger gainage",
      "Retour : bras, puis flexion du buste, puis genoux"
    ],
    alternatives: ["treadmill-run", "stationary-bike", "elliptical"]
  },
  {
    id: "elliptical",
    nameFr: "Vélo elliptique",
    nameEn: "Elliptical Trainer",
    muscle: "cardio",
    secondary: ["quads", "back"],
    equipment: "machine",
    type: "compound",
    level: "beginner",
    category: "cardio",
    tips: [
      "Buste droit, appui léger sur les poignées",
      "Pousser et tirer en alternance avec les bras",
      "Réglage de la résistance selon l'intensité"
    ],
    alternatives: ["treadmill-run", "stationary-bike", "rowing-machine"]
  }
];

if (typeof module !== 'undefined') module.exports = EXERCISES;
