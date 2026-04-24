// Programme PPL — Semaines 1-13 (Accumulation + Intensification début)
// Homme 37 ans, 1m90, 92.5kg, 23% BF -> objectif 15% BF en 6 mois
// Basic Fit, 2-5 séances/sem (typique 3-4), PPL sur 3 jours

const PROGRAM_PART1 = [

  // =======================================================================
  // SEMAINE 1 - ACCUMULATION (apprentissage, volume léger-modéré, RPE 7)
  // =======================================================================
  {
    week: 1, day: 1, type: "push", phase: "accumulation", isDeload: false,
    title: "Push — Volume (S1)",
    focus: "Hypertrophie pectoraux + épaules + triceps",
    estimatedMinutes: 70, restSeconds: 90,
    warmup: [
      "5 min vélo ou marche rapide",
      "Rotations d'épaules + cercles de bras, 30s chacun",
      "Développé barre à vide 2x10"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 3, reps: "10-12", rpe: "7", restSeconds: 120, note: "Exercice principal, poids confortable, focus technique" },
      { exerciseId: "incline-dumbbell-press", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "overhead-press-barbell", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "lateral-raise-dumbbell", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 },
      { exerciseId: "overhead-triceps-extension", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "30s", rpe: "7" },
      { exerciseId: "crunch", sets: 3, reps: "15", rpe: "7" }
    ]
  },
  {
    week: 1, day: 2, type: "pull", phase: "accumulation", isDeload: false,
    title: "Pull — Volume (S1)",
    focus: "Hypertrophie dos + biceps + arrière d'épaule",
    estimatedMinutes: 70, restSeconds: 90,
    warmup: [
      "5 min rameur ou vélo",
      "Dead hang 2x20s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90, note: "Focus étirement + contraction" },
      { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "dumbbell-row", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "barbell-curl", sets: 3, reps: "10-12", rpe: "7", restSeconds: 60 },
      { exerciseId: "hammer-curl", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 },
      { exerciseId: "hyperextension", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", rpe: "7" }
    ]
  },
  {
    week: 1, day: 3, type: "legs", phase: "accumulation", isDeload: false,
    title: "Legs — Volume (S1)",
    focus: "Quads + ischios + fessiers + mollets",
    estimatedMinutes: 75, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Squat au poids du corps 2x15",
      "Fentes alternées 2x10"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 3, reps: "10-12", rpe: "7", restSeconds: 150, note: "Profond, technique d'abord" },
      { exerciseId: "romanian-deadlift", sets: 3, reps: "10-12", rpe: "7", restSeconds: 120 },
      { exerciseId: "leg-press", sets: 3, reps: "10-12", rpe: "7", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "12-15", rpe: "7", restSeconds: 75 },
      { exerciseId: "lunges-dumbbell", sets: 3, reps: "10/jambe", rpe: "7", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 3, reps: "15-20", rpe: "7", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15-20", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "30s", rpe: "7" }
    ]
  },

  // =======================================================================
  // SEMAINE 2 - ACCUMULATION (consolidation, même volume, variations)
  // =======================================================================
  {
    week: 2, day: 1, type: "push", phase: "accumulation", isDeload: false,
    title: "Push — Volume (S2)",
    focus: "Hypertrophie pectoraux haut + épaules + triceps",
    estimatedMinutes: 70, restSeconds: 90,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules + cercles de bras",
      "Push-ups 2x10"
    ],
    exercises: [
      { exerciseId: "dumbbell-bench-press", sets: 3, reps: "10-12", rpe: "7", restSeconds: 120, note: "Variation haltères, focus amplitude" },
      { exerciseId: "incline-bench-press-barbell", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "dumbbell-shoulder-press", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "lateral-raise-cable", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "skull-crushers", sets: 3, reps: "10-12", rpe: "7", restSeconds: 60 },
      { exerciseId: "triceps-pushdown-bar", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "35s", rpe: "7" },
      { exerciseId: "leg-raise", sets: 3, reps: "12", rpe: "7" }
    ]
  },
  {
    week: 2, day: 2, type: "pull", phase: "accumulation", isDeload: false,
    title: "Pull — Volume (S2)",
    focus: "Dos épaisseur + biceps",
    estimatedMinutes: 70, restSeconds: 90,
    warmup: [
      "5 min rameur",
      "Dead hang 2x20s",
      "Face pull à vide 2x15"
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 3, reps: "6-10", rpe: "7", restSeconds: 120, note: "Assistance si besoin" },
      { exerciseId: "barbell-row", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "tbar-row", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "rear-delt-fly", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "ezbar-curl", sets: 3, reps: "10-12", rpe: "7", restSeconds: 60 },
      { exerciseId: "incline-curl", sets: 3, reps: "10-12", rpe: "7", restSeconds: 60 },
      { exerciseId: "shrugs-dumbbell", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 3, reps: "15-20", rpe: "7" }
    ]
  },
  {
    week: 2, day: 3, type: "legs", phase: "accumulation", isDeload: false,
    title: "Legs — Volume (S2)",
    focus: "Quads dominants + mollets",
    estimatedMinutes: 75, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Goblet squat 2x12",
      "Leg swings 2x10/jambe"
    ],
    exercises: [
      { exerciseId: "leg-press", sets: 3, reps: "10-12", rpe: "7", restSeconds: 120, note: "Variation principal cette semaine" },
      { exerciseId: "hip-thrust", sets: 3, reps: "10-12", rpe: "7", restSeconds: 90 },
      { exerciseId: "leg-extension", sets: 3, reps: "12-15", rpe: "7", restSeconds: 75 },
      { exerciseId: "leg-curl-seated", sets: 3, reps: "12-15", rpe: "7", restSeconds: 75 },
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "10/jambe", rpe: "7", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15-20", rpe: "7", restSeconds: 60 },
      { exerciseId: "calf-raise-standing", sets: 3, reps: "15-20", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "8-10", rpe: "7" }
    ]
  },

  // =======================================================================
  // SEMAINE 3 - ACCUMULATION (volume moyen, RPE 7-8, 3-4 séries)
  // =======================================================================
  {
    week: 3, day: 1, type: "push", phase: "accumulation", isDeload: false,
    title: "Push — Volume+ (S3)",
    focus: "Pectoraux + épaules, montée en volume",
    estimatedMinutes: 75, restSeconds: 90,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "10-12", rpe: "7-8", restSeconds: 120, note: "Monte légèrement vs S1" },
      { exerciseId: "incline-dumbbell-press", sets: 3, reps: "10-12", rpe: "7-8", restSeconds: 90 },
      { exerciseId: "overhead-press-barbell", sets: 3, reps: "10-12", rpe: "7-8", restSeconds: 90 },
      { exerciseId: "lateral-raise-dumbbell", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "dips", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 },
      { exerciseId: "triceps-pushdown-rope", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "40s", rpe: "8" },
      { exerciseId: "russian-twist", sets: 3, reps: "20", rpe: "7" }
    ]
  },
  {
    week: 3, day: 2, type: "pull", phase: "accumulation", isDeload: false,
    title: "Pull — Volume+ (S3)",
    focus: "Dos largeur + épaisseur",
    estimatedMinutes: 75, restSeconds: 90,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 4, reps: "10-12", rpe: "7-8", restSeconds: 90 },
      { exerciseId: "seated-cable-row", sets: 4, reps: "10-12", rpe: "7-8", restSeconds: 90 },
      { exerciseId: "dumbbell-row", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 },
      { exerciseId: "face-pull", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "barbell-curl", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "dumbbell-curl", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "hyperextension", sets: 3, reps: "12-15", rpe: "7", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10-12", rpe: "8" }
    ]
  },
  {
    week: 3, day: 3, type: "legs", phase: "accumulation", isDeload: false,
    title: "Legs — Volume+ (S3)",
    focus: "Squat lourd + posterior chain",
    estimatedMinutes: 80, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Squat au poids du corps 2x15",
      "Hip circles + leg swings"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "10-12", rpe: "7-8", restSeconds: 150 },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "10-12", rpe: "7-8", restSeconds: 120 },
      { exerciseId: "hack-squat", sets: 3, reps: "10-12", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "12-15", rpe: "8", restSeconds: 75 },
      { exerciseId: "lunges-dumbbell", sets: 3, reps: "10/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15-20", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "40s", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 4 - DELOAD (2 séries légères, RPE 6, -40% volume)
  // =======================================================================
  {
    week: 4, day: 1, type: "push", phase: "deload", isDeload: true,
    title: "Push — DELOAD (S4)",
    focus: "Récupération active, réduction charges",
    estimatedMinutes: 45, restSeconds: 90,
    warmup: [
      "5 min vélo tranquille",
      "Rotations d'épaules",
      "Mobilité thoracique 2 min"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 2, reps: "8-10", rpe: "6", restSeconds: 90, note: "DELOAD — 60% du poids habituel" },
      { exerciseId: "dumbbell-shoulder-press", sets: 2, reps: "10-12", rpe: "6", restSeconds: 90 },
      { exerciseId: "lateral-raise-dumbbell", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", rpe: "6" }
    ]
  },
  {
    week: 4, day: 2, type: "pull", phase: "deload", isDeload: true,
    title: "Pull — DELOAD (S4)",
    focus: "Récupération, tirage léger",
    estimatedMinutes: 45, restSeconds: 90,
    warmup: [
      "5 min rameur tranquille",
      "Dead hang 2x20s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 2, reps: "10-12", rpe: "6", restSeconds: 90, note: "DELOAD — charge légère" },
      { exerciseId: "seated-cable-row", sets: 2, reps: "10-12", rpe: "6", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", rpe: "6" }
    ]
  },
  {
    week: 4, day: 3, type: "legs", phase: "deload", isDeload: true,
    title: "Legs — DELOAD (S4)",
    focus: "Mobilité, charges légères",
    estimatedMinutes: 50, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Squat au poids du corps 2x12",
      "Mobilité hanches 3 min"
    ],
    exercises: [
      { exerciseId: "leg-press", sets: 2, reps: "12-15", rpe: "6", restSeconds: 90, note: "DELOAD — 60%" },
      { exerciseId: "leg-curl-seated", sets: 2, reps: "12-15", rpe: "6", restSeconds: 75 },
      { exerciseId: "leg-extension", sets: 2, reps: "12-15", rpe: "6", restSeconds: 75 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 2, reps: "15", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", rpe: "6" }
    ]
  },

  // =======================================================================
  // SEMAINE 5 - ACCUMULATION (volume élevé, RPE 8, 4 séries)
  // =======================================================================
  {
    week: 5, day: 1, type: "push", phase: "accumulation", isDeload: false,
    title: "Push — Volume élevé (S5)",
    focus: "Hypertrophie pectoraux + épaules + triceps",
    estimatedMinutes: 80, restSeconds: 90,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10, bench 50% 1x8"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120, note: "Retour full volume après deload, pousse" },
      { exerciseId: "incline-dumbbell-press", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "machine-shoulder-press", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "lateral-raise-cable", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "overhead-triceps-extension", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", rpe: "8" },
      { exerciseId: "crunch", sets: 3, reps: "15-20", rpe: "8" }
    ]
  },
  {
    week: 5, day: 2, type: "pull", phase: "accumulation", isDeload: false,
    title: "Pull — Volume élevé (S5)",
    focus: "Dos épais + large + biceps",
    estimatedMinutes: 80, restSeconds: 90,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "6-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "seated-cable-row", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "dumbbell-row", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "barbell-curl", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "hammer-curl", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "shrugs-barbell", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "12", rpe: "8" }
    ]
  },
  {
    week: 5, day: 3, type: "legs", phase: "accumulation", isDeload: false,
    title: "Legs — Volume élevé (S5)",
    focus: "Quads + ischios + mollets lourd",
    estimatedMinutes: 85, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Squat poids du corps 2x15",
      "Back squat 50% 1x8"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "10-12", rpe: "8", restSeconds: 150 },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-press", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 4, reps: "12-15", rpe: "8", restSeconds: 75 },
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "10/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15-20", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "10", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 6 - ACCUMULATION (volume élevé, variations)
  // =======================================================================
  {
    week: 6, day: 1, type: "push", phase: "accumulation", isDeload: false,
    title: "Push — Volume élevé (S6)",
    focus: "Pectoraux inclinés + épaules + triceps",
    estimatedMinutes: 80, restSeconds: 90,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Incline bench à vide 2x10"
    ],
    exercises: [
      { exerciseId: "incline-bench-press-barbell", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120, note: "Focus haut des pectoraux" },
      { exerciseId: "dumbbell-bench-press", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "dumbbell-shoulder-press", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "lateral-raise-dumbbell", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "skull-crushers", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "triceps-pushdown-bar", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "leg-raise", sets: 3, reps: "15", rpe: "8" },
      { exerciseId: "plank", sets: 3, reps: "45s", rpe: "8" }
    ]
  },
  {
    week: 6, day: 2, type: "pull", phase: "accumulation", isDeload: false,
    title: "Pull — Volume élevé (S6)",
    focus: "Dos épaisseur + biceps long",
    estimatedMinutes: 80, restSeconds: 90,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Barbell row à vide 2x10"
    ],
    exercises: [
      { exerciseId: "barbell-row", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120 },
      { exerciseId: "lat-pulldown-close-grip", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "tbar-row", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "rear-delt-fly", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "incline-curl", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "cable-curl", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "hyperextension", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "15", rpe: "8" }
    ]
  },
  {
    week: 6, day: 3, type: "legs", phase: "accumulation", isDeload: false,
    title: "Legs — Volume élevé (S6)",
    focus: "Hack squat + unilatéral + mollets",
    estimatedMinutes: 85, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Leg swings + hip circles",
      "Hack squat 50% 1x10"
    ],
    exercises: [
      { exerciseId: "hack-squat", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120, note: "Variation cette semaine" },
      { exerciseId: "hip-thrust", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "leg-extension", sets: 4, reps: "12-15", rpe: "8", restSeconds: 75 },
      { exerciseId: "leg-curl-seated", sets: 4, reps: "12-15", rpe: "8", restSeconds: 75 },
      { exerciseId: "lunges-dumbbell", sets: 3, reps: "10/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-seated", sets: 4, reps: "15-20", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-standing", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 7 - ACCUMULATION (pic de volume, RPE 8)
  // =======================================================================
  {
    week: 7, day: 1, type: "push", phase: "accumulation", isDeload: false,
    title: "Push — Pic volume (S7)",
    focus: "Pectoraux + épaules, dernière semaine volume",
    estimatedMinutes: 85, restSeconds: 90,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10, bench 60% 1x6"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120 },
      { exerciseId: "incline-dumbbell-press", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "pec-deck", sets: 3, reps: "12-15", rpe: "8", restSeconds: 75 },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "lateral-raise-cable", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "dips", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 },
      { exerciseId: "triceps-pushdown-rope", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "50s", rpe: "8" },
      { exerciseId: "russian-twist", sets: 3, reps: "20", rpe: "8" }
    ]
  },
  {
    week: 7, day: 2, type: "pull", phase: "accumulation", isDeload: false,
    title: "Pull — Pic volume (S7)",
    focus: "Dos complet + biceps, dernière semaine volume",
    estimatedMinutes: 85, restSeconds: 90,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "6-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "barbell-row", sets: 4, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rpe: "8", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "ezbar-curl", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "preacher-curl", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "shrugs-dumbbell", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "12", rpe: "8" }
    ]
  },
  {
    week: 7, day: 3, type: "legs", phase: "accumulation", isDeload: false,
    title: "Legs — Pic volume (S7)",
    focus: "Squat + posterior chain, pic",
    estimatedMinutes: 90, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Squat poids du corps 2x15",
      "Back squat 50% 1x8, 70% 1x5"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "10-12", rpe: "8", restSeconds: 150 },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "10-12", rpe: "8", restSeconds: 120 },
      { exerciseId: "front-squat", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 4, reps: "12-15", rpe: "8", restSeconds: 75 },
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "10/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15-20", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "10-12", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 8 - DELOAD (récupération avant phase intensification)
  // =======================================================================
  {
    week: 8, day: 1, type: "push", phase: "deload", isDeload: true,
    title: "Push — DELOAD (S8)",
    focus: "Récupération avant intensification",
    estimatedMinutes: 45, restSeconds: 90,
    warmup: [
      "5 min vélo tranquille",
      "Rotations d'épaules 2 min",
      "Mobilité thoracique"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 2, reps: "8-10", rpe: "6", restSeconds: 90, note: "DELOAD — 60% poids habituel" },
      { exerciseId: "machine-shoulder-press", sets: 2, reps: "10-12", rpe: "6", restSeconds: 90 },
      { exerciseId: "lateral-raise-dumbbell", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", rpe: "6" }
    ]
  },
  {
    week: 8, day: 2, type: "pull", phase: "deload", isDeload: true,
    title: "Pull — DELOAD (S8)",
    focus: "Récupération dos + biceps",
    estimatedMinutes: 45, restSeconds: 90,
    warmup: [
      "5 min rameur tranquille",
      "Dead hang 2x20s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 2, reps: "10-12", rpe: "6", restSeconds: 90 },
      { exerciseId: "seated-cable-row", sets: 2, reps: "10-12", rpe: "6", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "12", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", rpe: "6" }
    ]
  },
  {
    week: 8, day: 3, type: "legs", phase: "deload", isDeload: true,
    title: "Legs — DELOAD (S8)",
    focus: "Récupération avant phase 2",
    estimatedMinutes: 50, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Mobilité hanches 3 min",
      "Squat poids du corps 2x12"
    ],
    exercises: [
      { exerciseId: "leg-press", sets: 2, reps: "12-15", rpe: "6", restSeconds: 90, note: "DELOAD — 60%" },
      { exerciseId: "leg-curl-seated", sets: 2, reps: "12-15", rpe: "6", restSeconds: 75 },
      { exerciseId: "leg-extension", sets: 2, reps: "12-15", rpe: "6", restSeconds: 75 }
    ],
    accessories: [
      { exerciseId: "calf-raise-seated", sets: 2, reps: "15", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", rpe: "6" }
    ]
  },

  // =======================================================================
  // SEMAINE 9 - INTENSIFICATION (4 séries × 6-8 reps, RPE 8-9)
  // =======================================================================
  {
    week: 9, day: 1, type: "push", phase: "intensification", isDeload: false,
    title: "Push — Intensification (S9)",
    focus: "Force + hypertrophie, reps plus lourdes",
    estimatedMinutes: 80, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10, bench 50% 1x5, 70% 1x3"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Charge lourde, rest long" },
      { exerciseId: "incline-bench-press-barbell", sets: 4, reps: "6-8", rpe: "8", restSeconds: 150 },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "6-8", rpe: "8", restSeconds: 120 },
      { exerciseId: "lateral-raise-dumbbell", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 }
    ],
    accessories: [
      { exerciseId: "skull-crushers", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 },
      { exerciseId: "triceps-pushdown-rope", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", rpe: "8" },
      { exerciseId: "leg-raise", sets: 3, reps: "12", rpe: "8" }
    ]
  },
  {
    week: 9, day: 2, type: "pull", phase: "intensification", isDeload: false,
    title: "Pull — Intensification (S9)",
    focus: "Force dos + biceps compound",
    estimatedMinutes: 80, restSeconds: 120,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Row à vide 2x10"
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "5-8", rpe: "8-9", restSeconds: 180, note: "Lourd, lesté si possible" },
      { exerciseId: "barbell-row", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "seated-cable-row", sets: 3, reps: "8-10", rpe: "8", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "barbell-curl", sets: 3, reps: "6-8", rpe: "8-9", restSeconds: 75 },
      { exerciseId: "hammer-curl", sets: 3, reps: "8-10", rpe: "8", restSeconds: 60 },
      { exerciseId: "shrugs-barbell", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", rpe: "8" }
    ]
  },
  {
    week: 9, day: 3, type: "legs", phase: "intensification", isDeload: false,
    title: "Legs — Intensification (S9)",
    focus: "Force squat + deadlift",
    estimatedMinutes: 90, restSeconds: 150,
    warmup: [
      "5 min vélo",
      "Squat poids du corps 2x12",
      "Back squat 40% 1x8, 60% 1x5, 75% 1x3"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Charge lourde, technique irréprochable" },
      { exerciseId: "deadlift", sets: 4, reps: "6-8", rpe: "8", restSeconds: 180 },
      { exerciseId: "leg-press", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 },
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "8/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 10 - INTENSIFICATION (6-8 reps, RPE 8-9)
  // =======================================================================
  {
    week: 10, day: 1, type: "push", phase: "intensification", isDeload: false,
    title: "Push — Intensification (S10)",
    focus: "Force, DB bench + OHP",
    estimatedMinutes: 80, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10"
    ],
    exercises: [
      { exerciseId: "dumbbell-bench-press", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150, note: "Focus stabilité + force" },
      { exerciseId: "incline-dumbbell-press", sets: 4, reps: "6-8", rpe: "8", restSeconds: 120 },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "lateral-raise-cable", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 }
    ],
    accessories: [
      { exerciseId: "dips", sets: 3, reps: "6-8", rpe: "8-9", restSeconds: 90, note: "Lesté si possible" },
      { exerciseId: "overhead-triceps-extension", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 3, reps: "15-20", rpe: "8" },
      { exerciseId: "plank", sets: 3, reps: "50s", rpe: "8" }
    ]
  },
  {
    week: 10, day: 2, type: "pull", phase: "intensification", isDeload: false,
    title: "Pull — Intensification (S10)",
    focus: "Force tirages + biceps lourd",
    estimatedMinutes: 80, restSeconds: 120,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "chin-ups", sets: 4, reps: "5-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "tbar-row", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "lat-pulldown-close-grip", sets: 3, reps: "8-10", rpe: "8", restSeconds: 90 },
      { exerciseId: "rear-delt-fly", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "ezbar-curl", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 90 },
      { exerciseId: "preacher-curl", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 },
      { exerciseId: "hyperextension", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "15", rpe: "8" }
    ]
  },
  {
    week: 10, day: 3, type: "legs", phase: "intensification", isDeload: false,
    title: "Legs — Intensification (S10)",
    focus: "Front squat + RDL lourds",
    estimatedMinutes: 90, restSeconds: 150,
    warmup: [
      "5 min vélo",
      "Mobilité hanches + chevilles",
      "Front squat 40% 1x8, 60% 1x5"
    ],
    exercises: [
      { exerciseId: "front-squat", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Variation cette semaine, focus coeur" },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "hack-squat", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-seated", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 },
      { exerciseId: "lunges-dumbbell", sets: 3, reps: "8/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-seated", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-standing", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "10", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 11 - INTENSIFICATION (progression lourde, RPE 8-9)
  // =======================================================================
  {
    week: 11, day: 1, type: "push", phase: "intensification", isDeload: false,
    title: "Push — Intensification+ (S11)",
    focus: "Pic force accumulée",
    estimatedMinutes: 85, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10, bench 50/70/85% progressif"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Pousse charges, technique stricte" },
      { exerciseId: "incline-bench-press-barbell", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "machine-shoulder-press", sets: 4, reps: "6-8", rpe: "8", restSeconds: 120 },
      { exerciseId: "lateral-raise-dumbbell", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "skull-crushers", sets: 3, reps: "8-10", rpe: "8-9", restSeconds: 75 },
      { exerciseId: "triceps-pushdown-bar", sets: 3, reps: "10-12", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "50s", rpe: "8" },
      { exerciseId: "leg-raise", sets: 3, reps: "12-15", rpe: "8" }
    ]
  },
  {
    week: 11, day: 2, type: "pull", phase: "intensification", isDeload: false,
    title: "Pull — Intensification+ (S11)",
    focus: "Pic tirage + biceps",
    estimatedMinutes: 85, restSeconds: 120,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "5-8", rpe: "8-9", restSeconds: 180, note: "Lesté si possible" },
      { exerciseId: "barbell-row", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150 },
      { exerciseId: "dumbbell-row", sets: 3, reps: "8-10", rpe: "8", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 4, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "barbell-curl", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 90 },
      { exerciseId: "incline-curl", sets: 3, reps: "8-10", rpe: "8", restSeconds: 60 },
      { exerciseId: "shrugs-barbell", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "12", rpe: "8" }
    ]
  },
  {
    week: 11, day: 3, type: "legs", phase: "intensification", isDeload: false,
    title: "Legs — Intensification+ (S11)",
    focus: "Pic squat + deadlift",
    estimatedMinutes: 95, restSeconds: 150,
    warmup: [
      "5 min vélo",
      "Mobilité + squat poids du corps 2x12",
      "Back squat 40/60/75% progressif"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 210, note: "Poussée max accumulation" },
      { exerciseId: "deadlift", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180 },
      { exerciseId: "leg-press", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 },
      { exerciseId: "hip-thrust", sets: 3, reps: "8-10", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "50s", rpe: "8" }
    ]
  },

  // =======================================================================
  // SEMAINE 12 - DELOAD (avant phase strength)
  // =======================================================================
  {
    week: 12, day: 1, type: "push", phase: "deload", isDeload: true,
    title: "Push — DELOAD (S12)",
    focus: "Récupération avant phase strength",
    estimatedMinutes: 45, restSeconds: 90,
    warmup: [
      "5 min vélo tranquille",
      "Rotations d'épaules 2 min",
      "Mobilité thoracique"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 2, reps: "6-8", rpe: "6", restSeconds: 120, note: "DELOAD — 60-65% du poids habituel" },
      { exerciseId: "dumbbell-shoulder-press", sets: 2, reps: "8-10", rpe: "6", restSeconds: 90 },
      { exerciseId: "lateral-raise-dumbbell", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", rpe: "6" }
    ]
  },
  {
    week: 12, day: 2, type: "pull", phase: "deload", isDeload: true,
    title: "Pull — DELOAD (S12)",
    focus: "Récupération tirages",
    estimatedMinutes: 45, restSeconds: 90,
    warmup: [
      "5 min rameur tranquille",
      "Dead hang 2x20s",
      "Band pull-apart 2x15"
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 2, reps: "8-10", rpe: "6", restSeconds: 90, note: "DELOAD" },
      { exerciseId: "seated-cable-row", sets: 2, reps: "8-10", rpe: "6", restSeconds: 90 },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "10-12", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", rpe: "6" }
    ]
  },
  {
    week: 12, day: 3, type: "legs", phase: "deload", isDeload: true,
    title: "Legs — DELOAD (S12)",
    focus: "Récupération avant strength",
    estimatedMinutes: 50, restSeconds: 120,
    warmup: [
      "5 min vélo",
      "Mobilité hanches 3 min",
      "Squat poids du corps 2x12"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 2, reps: "6-8", rpe: "6", restSeconds: 120, note: "DELOAD — charge réduite" },
      { exerciseId: "romanian-deadlift", sets: 2, reps: "8-10", rpe: "6", restSeconds: 90 },
      { exerciseId: "leg-extension", sets: 2, reps: "12-15", rpe: "6", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 2, reps: "15", rpe: "6", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", rpe: "6" }
    ]
  },

  // =======================================================================
  // SEMAINE 13 - AMORCE STRENGTH (4 séries × 6 reps, RPE 8)
  // =======================================================================
  {
    week: 13, day: 1, type: "push", phase: "strength", isDeload: false,
    title: "Push — Strength start (S13)",
    focus: "Transition vers strength, lourd 6 reps",
    estimatedMinutes: 80, restSeconds: 180,
    warmup: [
      "5 min vélo",
      "Rotations d'épaules",
      "Bench à vide 2x10, échauffement pyramide 40/60/75/85%"
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "6", rpe: "8", restSeconds: 210, note: "Amorce strength — lourd 6 reps" },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "6", rpe: "8", restSeconds: 180 },
      { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "lateral-raise-cable", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 }
    ],
    accessories: [
      { exerciseId: "dips", sets: 3, reps: "6-8", rpe: "8", restSeconds: 90 },
      { exerciseId: "skull-crushers", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", rpe: "8" },
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", rpe: "8" }
    ]
  },
  {
    week: 13, day: 2, type: "pull", phase: "strength", isDeload: false,
    title: "Pull — Strength start (S13)",
    focus: "Tirages lourds 6 reps, amorce strength",
    estimatedMinutes: 80, restSeconds: 180,
    warmup: [
      "5 min rameur",
      "Dead hang 2x25s",
      "Row pyramide d'échauffement"
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "5-6", rpe: "8", restSeconds: 180, note: "Lesté si possible" },
      { exerciseId: "barbell-row", sets: 4, reps: "6", rpe: "8", restSeconds: 180 },
      { exerciseId: "seated-cable-row", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "face-pull", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    accessories: [
      { exerciseId: "barbell-curl", sets: 4, reps: "6", rpe: "8", restSeconds: 90 },
      { exerciseId: "hammer-curl", sets: 3, reps: "8-10", rpe: "8", restSeconds: 60 },
      { exerciseId: "shrugs-barbell", sets: 3, reps: "8-10", rpe: "8", restSeconds: 75 }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "15", rpe: "8" }
    ]
  },
  {
    week: 13, day: 3, type: "legs", phase: "strength", isDeload: false,
    title: "Legs — Strength start (S13)",
    focus: "Squat + deadlift lourds 6 reps",
    estimatedMinutes: 95, restSeconds: 210,
    warmup: [
      "5 min vélo",
      "Mobilité hanches + chevilles 3 min",
      "Back squat pyramide 40/60/75/85%"
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "6", rpe: "8", restSeconds: 240, note: "Amorce strength — squat lourd" },
      { exerciseId: "deadlift", sets: 4, reps: "6", rpe: "8", restSeconds: 240 },
      { exerciseId: "leg-press", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120 },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "10-12", rpe: "8", restSeconds: 75 },
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "8/jambe", rpe: "8", restSeconds: 90 }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 4, reps: "10-12", rpe: "8", restSeconds: 60 },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "12-15", rpe: "8", restSeconds: 60 }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "10", rpe: "8" }
    ]
  }

];

if (typeof window !== 'undefined') window.PROGRAM_PART1 = PROGRAM_PART1;
if (typeof module !== 'undefined') module.exports = PROGRAM_PART1;
