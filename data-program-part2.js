// Programme PPL — Semaines 14-26 (Intensification fin + Force + Pic + Test)

const PROGRAM_PART2 = [
  // ============================================================
  // SEMAINE 14 — Phase 2 INTENSIFICATION fin (4×6-8 RPE 8-9)
  // ============================================================
  {
    week: 14,
    day: 1,
    type: "push",
    phase: "intensification",
    isDeload: false,
    title: "Push — Intensification (S14)",
    focus: "Force pecs/épaules/triceps, 4×6-8 RPE 8-9",
    estimatedMinutes: 75,
    restSeconds: 150,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Montée progressive du cardio." },
      { exerciseId: "bench-press-barbell", sets: 2, reps: "8", note: "Barre vide puis 50% charge de travail." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Lourd. Garde 1 rep en réserve." },
      { exerciseId: "incline-dumbbell-press", sets: 4, reps: "8", rpe: "8", restSeconds: 150, note: "Contrôle la descente 2s." },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 150, note: "Gainage maximal." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-dumbbell", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Tempo 2-0-1." },
      { exerciseId: "triceps-pushdown-rope", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Écarte les cordes en bas." },
      { exerciseId: "skull-crushers", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Coudes fixes." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", restSeconds: 45, note: "Fessiers contractés." }
    ]
  },
  {
    week: 14,
    day: 2,
    type: "pull",
    phase: "intensification",
    isDeload: false,
    title: "Pull — Intensification (S14)",
    focus: "Force dos/biceps, 4×6-8 RPE 8-9",
    estimatedMinutes: 75,
    restSeconds: 150,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Réveil postural." },
      { exerciseId: "lat-pulldown", sets: 2, reps: "10", note: "Charge légère." }
    ],
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "6-8", rpe: "9", restSeconds: 180, note: "Lesté si possible." },
      { exerciseId: "barbell-row", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Buste 45°, tire vers nombril." },
      { exerciseId: "seated-cable-row", sets: 3, reps: "8-10", rpe: "8", restSeconds: 120, note: "Poitrine haute." }
    ],
    accessories: [
      { exerciseId: "face-pull", sets: 3, reps: "12", rpe: "7", restSeconds: 75, note: "Coudes hauts." },
      { exerciseId: "barbell-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 90, note: "Pas de triche." },
      { exerciseId: "hammer-curl", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Brachial." }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", restSeconds: 60, note: "Jambes tendues si possible." }
    ]
  },
  {
    week: 14,
    day: 3,
    type: "legs",
    phase: "intensification",
    isDeload: false,
    title: "Legs — Intensification (S14)",
    focus: "Force quads/hams/fessiers, 4×6-8 RPE 8-9",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Mobilité hanches." },
      { exerciseId: "back-squat", sets: 2, reps: "8", note: "Barre vide puis 50%." }
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 4, reps: "6-8", rpe: "8-9", restSeconds: 180, note: "Descends parallèle ou en dessous." },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "8", rpe: "8", restSeconds: 150, note: "Charnière hanches, dos neutre." },
      { exerciseId: "leg-press", sets: 3, reps: "10", rpe: "8", restSeconds: 120, note: "Pieds hauts pour hams." }
    ],
    accessories: [
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "10 par jambe", rpe: "8", restSeconds: 90, note: "Équilibre + force." },
      { exerciseId: "calf-raise-standing", sets: 4, reps: "12", rpe: "8", restSeconds: 60, note: "Amplitude max." },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15", rpe: "8", restSeconds: 60, note: "Soléaire." }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "12", restSeconds: 60, note: "Arrondis le dos." }
    ]
  },

  // ============================================================
  // SEMAINE 15 — Intensification (dernière charge avant deload)
  // ============================================================
  {
    week: 15,
    day: 1,
    type: "push",
    phase: "intensification",
    isDeload: false,
    title: "Push — Intensification pic (S15)",
    focus: "Progression 4×6-8 RPE 9, push lourd",
    estimatedMinutes: 75,
    restSeconds: 150,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Corps chaud." },
      { exerciseId: "incline-bench-press-barbell", sets: 2, reps: "8", note: "Charges légères." }
    ],
    exercises: [
      { exerciseId: "incline-bench-press-barbell", sets: 4, reps: "6-8", rpe: "9", restSeconds: 180, note: "Top set proche de l'échec." },
      { exerciseId: "dumbbell-bench-press", sets: 4, reps: "8", rpe: "8", restSeconds: 150, note: "Meilleur stretch." },
      { exerciseId: "machine-shoulder-press", sets: 4, reps: "8", rpe: "8", restSeconds: 120, note: "Sécurisé pour accumuler." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-cable", sets: 3, reps: "12", rpe: "8", restSeconds: 60, note: "Constance du cable." },
      { exerciseId: "overhead-triceps-extension", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Stretch long head." },
      { exerciseId: "dips", sets: 3, reps: "AMRAP", rpe: "9", restSeconds: 90, note: "Lesté si >10." }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "8", restSeconds: 60, note: "Gainage anti-extension." }
    ]
  },
  {
    week: 15,
    day: 2,
    type: "pull",
    phase: "intensification",
    isDeload: false,
    title: "Pull — Intensification pic (S15)",
    focus: "Volume dos + biceps RPE 9",
    estimatedMinutes: 75,
    restSeconds: 150,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Cardio postural." },
      { exerciseId: "lat-pulldown", sets: 2, reps: "10", note: "Activation." }
    ],
    exercises: [
      { exerciseId: "chin-ups", sets: 4, reps: "6-8", rpe: "9", restSeconds: 180, note: "Sollicite biceps fort." },
      { exerciseId: "tbar-row", sets: 4, reps: "8", rpe: "8", restSeconds: 150, note: "Gainage solide." },
      { exerciseId: "lat-pulldown-close-grip", sets: 3, reps: "10", rpe: "8", restSeconds: 120, note: "Prise neutre serrée." }
    ],
    accessories: [
      { exerciseId: "rear-delt-fly", sets: 3, reps: "12", rpe: "8", restSeconds: 60, note: "Coudes à 90°." },
      { exerciseId: "ezbar-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Lourd mais propre." },
      { exerciseId: "incline-curl", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Étirement max." }
    ],
    finisher: [
      { exerciseId: "leg-raise", sets: 3, reps: "12", restSeconds: 60, note: "Rentre le bas du dos." }
    ]
  },
  {
    week: 15,
    day: 3,
    type: "legs",
    phase: "intensification",
    isDeload: false,
    title: "Legs — Intensification pic (S15)",
    focus: "Charge max avant deload, RPE 9",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Mobilité." },
      { exerciseId: "front-squat", sets: 2, reps: "5", note: "Activation quads." }
    ],
    exercises: [
      { exerciseId: "front-squat", sets: 4, reps: "6-8", rpe: "9", restSeconds: 180, note: "Torse droit. Coudes hauts." },
      { exerciseId: "deadlift", sets: 4, reps: "5", rpe: "8-9", restSeconds: 180, note: "Approche lourde. Dos neutre." },
      { exerciseId: "leg-extension", sets: 3, reps: "10", rpe: "8", restSeconds: 90, note: "Contraction 1s en haut." }
    ],
    accessories: [
      { exerciseId: "leg-curl-seated", sets: 3, reps: "10", rpe: "8", restSeconds: 90, note: "Hams ciblés." },
      { exerciseId: "lunges-dumbbell", sets: 3, reps: "10 par jambe", rpe: "8", restSeconds: 90, note: "Pas large quad." },
      { exerciseId: "calf-raise-standing", sets: 4, reps: "12", rpe: "8", restSeconds: 60, note: "Pause 1s en haut." }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", restSeconds: 60, note: "Contrôlé." }
    ]
  },

  // ============================================================
  // SEMAINE 16 — DELOAD
  // ============================================================
  {
    week: 16,
    day: 1,
    type: "push",
    phase: "deload",
    isDeload: true,
    title: "Push (Deload) — S16",
    focus: "Récupération. 2-3 séries RPE 6. 50-60% charges.",
    estimatedMinutes: 45,
    restSeconds: 90,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Cardio doux." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 3, reps: "8", rpe: "6", restSeconds: 90, note: "50% du max, focus technique." },
      { exerciseId: "machine-shoulder-press", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Mouvement fluide." },
      { exerciseId: "chest-press-machine", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Léger." }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump léger." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },
  {
    week: 16,
    day: 2,
    type: "pull",
    phase: "deload",
    isDeload: true,
    title: "Pull (Deload) — S16",
    focus: "Récupération, volume réduit, RPE 6-7.",
    estimatedMinutes: 45,
    restSeconds: 90,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Doux." }
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 3, reps: "10", rpe: "6", restSeconds: 90, note: "Charge modérée." },
      { exerciseId: "seated-cable-row", sets: 3, reps: "10", rpe: "6", restSeconds: 90, note: "Technique." },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 60, note: "Santé épaules." }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", restSeconds: 45, note: "Léger." }
    ]
  },
  {
    week: 16,
    day: 3,
    type: "legs",
    phase: "deload",
    isDeload: true,
    title: "Legs (Deload) — S16",
    focus: "Récupération, mobilité, RPE 6.",
    estimatedMinutes: 45,
    restSeconds: 90,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "8 min", note: "Chaleur articulaire." }
    ],
    exercises: [
      { exerciseId: "leg-press", sets: 3, reps: "10", rpe: "6", restSeconds: 90, note: "50% charge." },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "10", rpe: "6", restSeconds: 90, note: "Mouvement contrôlé." },
      { exerciseId: "leg-extension", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Léger." }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Amplitude." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },

  // ============================================================
  // SEMAINE 17 — Phase 3 FORCE (5×5 RPE 8)
  // ============================================================
  {
    week: 17,
    day: 1,
    type: "push",
    phase: "strength",
    isDeload: false,
    title: "Push — Force 5×5 (S17)",
    focus: "Force pure : 5×5 principal RPE 8, accessoires 3-4×8",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Échauffement cardio." },
      { exerciseId: "bench-press-barbell", sets: 3, reps: "5,3,1", note: "Progression vers charge de travail." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 5, reps: "5", rpe: "8", restSeconds: 180, note: "Charge de travail = 80% 1RM." },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Strict, gainage max." },
      { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Accessoire pecs haut." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-dumbbell", sets: 3, reps: "10", rpe: "8", restSeconds: 60, note: "Épaules larges." },
      { exerciseId: "triceps-pushdown-bar", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Barre droite." },
      { exerciseId: "skull-crushers", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "EZ-bar contrôlée." }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", restSeconds: 60, note: "Abdos serrés." }
    ]
  },
  {
    week: 17,
    day: 2,
    type: "pull",
    phase: "strength",
    isDeload: false,
    title: "Pull — Force 5×5 (S17)",
    focus: "Force dos + biceps, 5×5 tirage lourd",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Cardio dos." },
      { exerciseId: "pull-ups", sets: 2, reps: "5", note: "Activation." }
    ],
    exercises: [
      { exerciseId: "barbell-row", sets: 5, reps: "5", rpe: "8", restSeconds: 180, note: "Pendlay-style ou strict row." },
      { exerciseId: "pull-ups", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Lesté si possible." },
      { exerciseId: "lat-pulldown", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Prise large." }
    ],
    accessories: [
      { exerciseId: "face-pull", sets: 3, reps: "12", rpe: "7", restSeconds: 60, note: "Santé épaules." },
      { exerciseId: "barbell-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Lourd." },
      { exerciseId: "hammer-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Brachial." }
    ],
    finisher: [
      { exerciseId: "russian-twist", sets: 3, reps: "20", restSeconds: 45, note: "Obliques." }
    ]
  },
  {
    week: 17,
    day: 3,
    type: "legs",
    phase: "strength",
    isDeload: false,
    title: "Legs — Force 5×5 (S17)",
    focus: "Squat lourd, hams soutenu",
    estimatedMinutes: 85,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Mobilité." },
      { exerciseId: "back-squat", sets: 3, reps: "5,3,1", note: "Rampe." }
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 5, reps: "5", rpe: "8", restSeconds: 180, note: "80% 1RM. Tech propre." },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Charnière hanches." },
      { exerciseId: "leg-press", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Pieds moyens." }
    ],
    accessories: [
      { exerciseId: "leg-curl-seated", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Isolation hams." },
      { exerciseId: "calf-raise-standing", sets: 4, reps: "10", rpe: "8", restSeconds: 60, note: "Heavy." },
      { exerciseId: "calf-raise-seated", sets: 3, reps: "15", rpe: "8", restSeconds: 60, note: "Soléaire." }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "12", restSeconds: 60, note: "Abs lourd." }
    ]
  },

  // ============================================================
  // SEMAINE 18 — Force 5×5 (progression)
  // ============================================================
  {
    week: 18,
    day: 1,
    type: "push",
    phase: "strength",
    isDeload: false,
    title: "Push — Force 5×5 (S18)",
    focus: "Ajoute 2,5 kg sur bench vs S17. RPE 8.",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Cardio doux." },
      { exerciseId: "bench-press-barbell", sets: 3, reps: "5,3,1", note: "Rampe progressive." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 5, reps: "5", rpe: "8", restSeconds: 180, note: "+2,5 kg vs S17." },
      { exerciseId: "dumbbell-shoulder-press", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "DB plus stabilisant." },
      { exerciseId: "incline-bench-press-barbell", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Pecs haut focus." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-cable", sets: 3, reps: "10", rpe: "8", restSeconds: 60, note: "Tension continue." },
      { exerciseId: "overhead-triceps-extension", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Stretch long head." },
      { exerciseId: "dips", sets: 3, reps: "8", rpe: "8", restSeconds: 90, note: "Lesté si possible." }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "8", restSeconds: 60, note: "Anti-extension." }
    ]
  },
  {
    week: 18,
    day: 2,
    type: "pull",
    phase: "strength",
    isDeload: false,
    title: "Pull — Force 5×5 (S18)",
    focus: "Deadlift lourd cette semaine, 5×5 RPE 8",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Cardio dos." },
      { exerciseId: "deadlift", sets: 3, reps: "5,3,1", note: "Rampe." }
    ],
    exercises: [
      { exerciseId: "deadlift", sets: 5, reps: "5", rpe: "8", restSeconds: 210, note: "Dos neutre, départ scapulas sur barre." },
      { exerciseId: "pull-ups", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Corps lesté si possible." },
      { exerciseId: "seated-cable-row", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Poitrine haute." }
    ],
    accessories: [
      { exerciseId: "rear-delt-fly", sets: 3, reps: "12", rpe: "7", restSeconds: 60, note: "Santé postérieure." },
      { exerciseId: "ezbar-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Lourd." },
      { exerciseId: "cable-curl", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Tension constante." }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", restSeconds: 60, note: "Strict." }
    ]
  },
  {
    week: 18,
    day: 3,
    type: "legs",
    phase: "strength",
    isDeload: false,
    title: "Legs — Force 5×5 (S18)",
    focus: "Front squat 5×5 + volume quad-hams",
    estimatedMinutes: 85,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Hanches/genoux." },
      { exerciseId: "front-squat", sets: 3, reps: "5,3,1", note: "Rampe." }
    ],
    exercises: [
      { exerciseId: "front-squat", sets: 5, reps: "5", rpe: "8", restSeconds: 180, note: "Coudes hauts. Dos droit." },
      { exerciseId: "leg-press", sets: 4, reps: "8", rpe: "8", restSeconds: 150, note: "Pieds bas." },
      { exerciseId: "leg-curl-lying", sets: 3, reps: "8", rpe: "8", restSeconds: 90, note: "Pointe de pieds flex." }
    ],
    accessories: [
      { exerciseId: "bulgarian-split-squat", sets: 3, reps: "8 par jambe", rpe: "8", restSeconds: 90, note: "Unilatéral." },
      { exerciseId: "calf-raise-seated", sets: 4, reps: "12", rpe: "8", restSeconds: 60, note: "Soléaire." },
      { exerciseId: "calf-raise-standing", sets: 3, reps: "10", rpe: "8", restSeconds: 60, note: "Gastroc." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", restSeconds: 45, note: "Fessiers serrés." }
    ]
  },

  // ============================================================
  // SEMAINE 19 — Force 5×5 (dernière charge avant deload)
  // ============================================================
  {
    week: 19,
    day: 1,
    type: "push",
    phase: "strength",
    isDeload: false,
    title: "Push — Force 5×5 pic (S19)",
    focus: "Dernier push lourd avant deload. RPE 8-9.",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Cardio." },
      { exerciseId: "overhead-press-barbell", sets: 3, reps: "5,3,1", note: "Rampe OHP." }
    ],
    exercises: [
      { exerciseId: "overhead-press-barbell", sets: 5, reps: "5", rpe: "8-9", restSeconds: 180, note: "Technique stricte." },
      { exerciseId: "bench-press-barbell", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Secondaire ici." },
      { exerciseId: "chest-press-machine", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Volume pecs." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-dumbbell", sets: 3, reps: "10", rpe: "8", restSeconds: 60, note: "3 séries fluides." },
      { exerciseId: "triceps-pushdown-rope", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Écarte la corde." },
      { exerciseId: "skull-crushers", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Propre." }
    ],
    finisher: [
      { exerciseId: "leg-raise", sets: 3, reps: "12", restSeconds: 60, note: "Abs bas." }
    ]
  },
  {
    week: 19,
    day: 2,
    type: "pull",
    phase: "strength",
    isDeload: false,
    title: "Pull — Force 5×5 pic (S19)",
    focus: "Row lourd 5×5, tirage vertical + biceps",
    estimatedMinutes: 80,
    restSeconds: 180,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Dos chaud." },
      { exerciseId: "barbell-row", sets: 3, reps: "5,3,1", note: "Rampe row." }
    ],
    exercises: [
      { exerciseId: "barbell-row", sets: 5, reps: "5", rpe: "8-9", restSeconds: 180, note: "Charge max de la phase." },
      { exerciseId: "chin-ups", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Biceps sollicités." },
      { exerciseId: "lat-pulldown-close-grip", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Prise neutre." }
    ],
    accessories: [
      { exerciseId: "face-pull", sets: 3, reps: "12", rpe: "7", restSeconds: 60, note: "Maintien scapulas." },
      { exerciseId: "preacher-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Isolation bicep." },
      { exerciseId: "hammer-curl", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Brachial." }
    ],
    finisher: [
      { exerciseId: "russian-twist", sets: 3, reps: "20", restSeconds: 45, note: "Obliques." }
    ]
  },
  {
    week: 19,
    day: 3,
    type: "legs",
    phase: "strength",
    isDeload: false,
    title: "Legs — Force 5×5 pic (S19)",
    focus: "Squat 5×5 max charge + RDL",
    estimatedMinutes: 85,
    restSeconds: 180,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Hanches." },
      { exerciseId: "back-squat", sets: 3, reps: "5,3,1", note: "Rampe." }
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 5, reps: "5", rpe: "8-9", restSeconds: 180, note: "Charge max de phase." },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Hams étirés." },
      { exerciseId: "hack-squat", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Quads focus." }
    ],
    accessories: [
      { exerciseId: "leg-extension", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Isolation quad." },
      { exerciseId: "calf-raise-standing", sets: 4, reps: "10", rpe: "8", restSeconds: 60, note: "Heavy." },
      { exerciseId: "hip-thrust", sets: 3, reps: "10", rpe: "8", restSeconds: 90, note: "Pont fessier." }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "12", restSeconds: 60, note: "Abs lourds." }
    ]
  },

  // ============================================================
  // SEMAINE 20 — DELOAD
  // ============================================================
  {
    week: 20,
    day: 1,
    type: "push",
    phase: "deload",
    isDeload: true,
    title: "Push (Deload) — S20",
    focus: "Récupération. 2-3 séries RPE 6-7.",
    estimatedMinutes: 45,
    restSeconds: 90,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Cardio doux." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 3, reps: "5", rpe: "6", restSeconds: 90, note: "50% 1RM." },
      { exerciseId: "machine-shoulder-press", sets: 2, reps: "8", rpe: "6", restSeconds: 90, note: "Mouvement fluide." },
      { exerciseId: "incline-dumbbell-press", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Léger." }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },
  {
    week: 20,
    day: 2,
    type: "pull",
    phase: "deload",
    isDeload: true,
    title: "Pull (Deload) — S20",
    focus: "Récupération avant pic.",
    estimatedMinutes: 45,
    restSeconds: 90,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Dos chaud." }
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 3, reps: "8", rpe: "6", restSeconds: 90, note: "Léger." },
      { exerciseId: "dumbbell-row", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Par bras." },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Santé." }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", restSeconds: 45, note: "Léger." }
    ]
  },
  {
    week: 20,
    day: 3,
    type: "legs",
    phase: "deload",
    isDeload: true,
    title: "Legs (Deload) — S20",
    focus: "Récupération jambes, mobilité.",
    estimatedMinutes: 45,
    restSeconds: 90,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "8 min", note: "Mobilité." }
    ],
    exercises: [
      { exerciseId: "leg-press", sets: 3, reps: "8", rpe: "6", restSeconds: 90, note: "50% charge." },
      { exerciseId: "leg-curl-seated", sets: 2, reps: "10", rpe: "6", restSeconds: 75, note: "Contrôlé." },
      { exerciseId: "leg-extension", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Léger." }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },

  // ============================================================
  // SEMAINE 21 — Pic de force 5×3 RPE 9
  // ============================================================
  {
    week: 21,
    day: 1,
    type: "push",
    phase: "peak",
    isDeload: false,
    title: "Push — Pic 5×3 (S21)",
    focus: "Force maximale. 5×3 RPE 9 sur bench.",
    estimatedMinutes: 85,
    restSeconds: 210,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Cardio." },
      { exerciseId: "bench-press-barbell", sets: 4, reps: "5,3,2,1", note: "Rampe lente vers triple." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 5, reps: "3", rpe: "9", restSeconds: 210, note: "~87-90% 1RM. Garde 1 rep en réserve." },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "5", rpe: "8", restSeconds: 180, note: "Force OHP." },
      { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Accessoire." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-cable", sets: 3, reps: "10", rpe: "8", restSeconds: 60, note: "Tension cable." },
      { exerciseId: "triceps-pushdown-bar", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Lourd." }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 3, reps: "10", restSeconds: 60, note: "Strict." }
    ]
  },
  {
    week: 21,
    day: 2,
    type: "pull",
    phase: "peak",
    isDeload: false,
    title: "Pull — Pic 5×3 (S21)",
    focus: "Force dos max, 5×3 row + verticaux lourds",
    estimatedMinutes: 85,
    restSeconds: 210,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Cardio dos." },
      { exerciseId: "barbell-row", sets: 4, reps: "5,3,2,1", note: "Rampe lente." }
    ],
    exercises: [
      { exerciseId: "barbell-row", sets: 5, reps: "3", rpe: "9", restSeconds: 210, note: "~88% 1RM." },
      { exerciseId: "pull-ups", sets: 4, reps: "5", rpe: "9", restSeconds: 180, note: "Lesté." },
      { exerciseId: "tbar-row", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Volume dos." }
    ],
    accessories: [
      { exerciseId: "face-pull", sets: 3, reps: "12", rpe: "7", restSeconds: 60, note: "Scapulas." },
      { exerciseId: "barbell-curl", sets: 3, reps: "6", rpe: "8", restSeconds: 90, note: "Lourd 6 reps." }
    ],
    finisher: [
      { exerciseId: "ab-wheel", sets: 3, reps: "8", restSeconds: 60, note: "Roll-out." }
    ]
  },
  {
    week: 21,
    day: 3,
    type: "legs",
    phase: "peak",
    isDeload: false,
    title: "Legs — Pic 5×3 (S21)",
    focus: "Force jambes, squat 5×3 RPE 9",
    estimatedMinutes: 90,
    restSeconds: 210,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Mobilité complète." },
      { exerciseId: "back-squat", sets: 4, reps: "5,3,2,1", note: "Rampe lente triple." }
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 5, reps: "3", rpe: "9", restSeconds: 210, note: "~88% 1RM. 1 rep en réserve." },
      { exerciseId: "romanian-deadlift", sets: 4, reps: "5", rpe: "8", restSeconds: 180, note: "Hams lourds." },
      { exerciseId: "leg-press", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Volume quad." }
    ],
    accessories: [
      { exerciseId: "leg-curl-lying", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Isolation hams." },
      { exerciseId: "calf-raise-standing", sets: 4, reps: "8", rpe: "8", restSeconds: 60, note: "Heavy calves." }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 3, reps: "12", restSeconds: 60, note: "Abs lourd." }
    ]
  },

  // ============================================================
  // SEMAINE 22 — Pic de force 5×3 (dernier pic avant deload)
  // ============================================================
  {
    week: 22,
    day: 1,
    type: "push",
    phase: "peak",
    isDeload: false,
    title: "Push — Pic 5×3 top (S22)",
    focus: "Dernière charge pic avant deload. RPE 9.",
    estimatedMinutes: 85,
    restSeconds: 210,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Cardio." },
      { exerciseId: "overhead-press-barbell", sets: 4, reps: "5,3,2,1", note: "Rampe OHP." }
    ],
    exercises: [
      { exerciseId: "overhead-press-barbell", sets: 5, reps: "3", rpe: "9", restSeconds: 210, note: "~88% 1RM OHP." },
      { exerciseId: "bench-press-barbell", sets: 4, reps: "5", rpe: "8", restSeconds: 180, note: "Secondaire." },
      { exerciseId: "dips", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Lesté si possible." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-dumbbell", sets: 3, reps: "10", rpe: "8", restSeconds: 60, note: "Fluide." },
      { exerciseId: "overhead-triceps-extension", sets: 3, reps: "8", rpe: "8", restSeconds: 75, note: "Stretch long head." }
    ],
    finisher: [
      { exerciseId: "leg-raise", sets: 3, reps: "12", restSeconds: 60, note: "Bas abdos." }
    ]
  },
  {
    week: 22,
    day: 2,
    type: "pull",
    phase: "peak",
    isDeload: false,
    title: "Pull — Pic 5×3 top (S22)",
    focus: "Deadlift 5×3 RPE 9 - force max",
    estimatedMinutes: 85,
    restSeconds: 210,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Dos chaud." },
      { exerciseId: "deadlift", sets: 4, reps: "5,3,2,1", note: "Rampe prudente." }
    ],
    exercises: [
      { exerciseId: "deadlift", sets: 5, reps: "3", rpe: "9", restSeconds: 240, note: "~88% 1RM. Dos neutre impératif." },
      { exerciseId: "chin-ups", sets: 4, reps: "5", rpe: "9", restSeconds: 180, note: "Lesté." },
      { exerciseId: "seated-cable-row", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Volume." }
    ],
    accessories: [
      { exerciseId: "rear-delt-fly", sets: 3, reps: "12", rpe: "7", restSeconds: 60, note: "Postérieure." },
      { exerciseId: "ezbar-curl", sets: 3, reps: "6", rpe: "8", restSeconds: 90, note: "Lourd." }
    ],
    finisher: [
      { exerciseId: "russian-twist", sets: 3, reps: "20", restSeconds: 45, note: "Obliques." }
    ]
  },
  {
    week: 22,
    day: 3,
    type: "legs",
    phase: "peak",
    isDeload: false,
    title: "Legs — Pic 5×3 top (S22)",
    focus: "Front squat 5×3 RPE 9, force max phase",
    estimatedMinutes: 90,
    restSeconds: 210,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Hanches." },
      { exerciseId: "front-squat", sets: 4, reps: "5,3,2,1", note: "Rampe front squat." }
    ],
    exercises: [
      { exerciseId: "front-squat", sets: 5, reps: "3", rpe: "9", restSeconds: 210, note: "~88% 1RM FS." },
      { exerciseId: "hip-thrust", sets: 4, reps: "6", rpe: "8", restSeconds: 150, note: "Fessiers lourds." },
      { exerciseId: "hack-squat", sets: 3, reps: "8", rpe: "8", restSeconds: 120, note: "Volume quad." }
    ],
    accessories: [
      { exerciseId: "leg-extension", sets: 3, reps: "10", rpe: "8", restSeconds: 75, note: "Isolation." },
      { exerciseId: "calf-raise-seated", sets: 4, reps: "12", rpe: "8", restSeconds: 60, note: "Soléaire." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 3, reps: "45s", restSeconds: 45, note: "Fessiers serrés." }
    ]
  },

  // ============================================================
  // SEMAINE 23 — DELOAD avant test
  // ============================================================
  {
    week: 23,
    day: 1,
    type: "push",
    phase: "deload",
    isDeload: true,
    title: "Push (Deload) — S23",
    focus: "Récupération profonde avant test 1RM. RPE 6.",
    estimatedMinutes: 40,
    restSeconds: 90,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Cardio doux." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 3, reps: "3", rpe: "6", restSeconds: 120, note: "60-65% 1RM. Rapidité barre." },
      { exerciseId: "machine-shoulder-press", sets: 2, reps: "8", rpe: "6", restSeconds: 90, note: "Technique." },
      { exerciseId: "chest-press-machine", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Pump léger." }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Léger." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },
  {
    week: 23,
    day: 2,
    type: "pull",
    phase: "deload",
    isDeload: true,
    title: "Pull (Deload) — S23",
    focus: "Récupération dos, prépare test DL/row.",
    estimatedMinutes: 40,
    restSeconds: 90,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Doux." }
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 3, reps: "8", rpe: "6", restSeconds: 90, note: "Léger." },
      { exerciseId: "dumbbell-row", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Chaque bras." },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Santé." }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", restSeconds: 45, note: "Léger." }
    ]
  },
  {
    week: 23,
    day: 3,
    type: "legs",
    phase: "deload",
    isDeload: true,
    title: "Legs (Deload) — S23",
    focus: "Récupération jambes avant test squat.",
    estimatedMinutes: 40,
    restSeconds: 90,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "8 min", note: "Mobilité hanches/genoux." }
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 3, reps: "3", rpe: "6", restSeconds: 120, note: "60% 1RM, barre rapide." },
      { exerciseId: "leg-curl-seated", sets: 2, reps: "10", rpe: "6", restSeconds: 75, note: "Contrôlé." },
      { exerciseId: "leg-press", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Léger." }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },

  // ============================================================
  // SEMAINE 24 — Phase 4 TEST (3×3 vers 1RM estimé bench+squat)
  // ============================================================
  {
    week: 24,
    day: 1,
    type: "push",
    phase: "test",
    isDeload: false,
    title: "Push — Test 1RM bench (S24)",
    focus: "Test 3×3 puis 1×1 heavy bench. 1RM via Epley.",
    estimatedMinutes: 90,
    restSeconds: 240,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Corps chaud." },
      { exerciseId: "bench-press-barbell", sets: 5, reps: "5,3,2,1,1", note: "Rampe longue et progressive jusqu'au 3RM cible." }
    ],
    exercises: [
      { exerciseId: "bench-press-barbell", sets: 3, reps: "3", rpe: "9-10", restSeconds: 240, note: "Monte de série en série jusqu'à un 3RM solide, puis stoppe. 1RM estimé via Epley (1RM = charge × (1 + reps/30))." },
      { exerciseId: "bench-press-barbell", sets: 1, reps: "1", rpe: "10", restSeconds: 300, note: "Tentative single heavy si les 3RM ont bien passé. Arrête-toi si la vitesse chute." },
      { exerciseId: "overhead-press-barbell", sets: 3, reps: "5", rpe: "8", restSeconds: 150, note: "Secondaire après bench." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-dumbbell", sets: 2, reps: "12", rpe: "7", restSeconds: 60, note: "Léger." },
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "10", rpe: "7", restSeconds: 60, note: "Accessoire court." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ]
  },
  {
    week: 24,
    day: 2,
    type: "pull",
    phase: "test",
    isDeload: false,
    title: "Pull — Test 1RM deadlift (S24)",
    focus: "Test 3×3 puis 1×1 heavy deadlift.",
    estimatedMinutes: 90,
    restSeconds: 240,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Dos chaud." },
      { exerciseId: "deadlift", sets: 5, reps: "5,3,2,1,1", note: "Rampe très progressive." }
    ],
    exercises: [
      { exerciseId: "deadlift", sets: 3, reps: "3", rpe: "9-10", restSeconds: 240, note: "Monte de série en série jusqu'à un 3RM solide, puis stoppe. 1RM estimé via Epley." },
      { exerciseId: "deadlift", sets: 1, reps: "1", rpe: "10", restSeconds: 300, note: "Tentative single si tech reste propre. Stoppe si le dos s'arrondit." },
      { exerciseId: "pull-ups", sets: 3, reps: "5", rpe: "8", restSeconds: 150, note: "Accessoire dos." }
    ],
    accessories: [
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "7", restSeconds: 60, note: "Santé épaules." },
      { exerciseId: "barbell-curl", sets: 2, reps: "8", rpe: "7", restSeconds: 75, note: "Court." }
    ],
    finisher: [
      { exerciseId: "hanging-leg-raise", sets: 2, reps: "10", restSeconds: 60, note: "Court." }
    ]
  },
  {
    week: 24,
    day: 3,
    type: "legs",
    phase: "test",
    isDeload: false,
    title: "Legs — Test 1RM squat (S24)",
    focus: "Test 3×3 puis 1×1 heavy squat.",
    estimatedMinutes: 90,
    restSeconds: 240,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Hanches/genoux." },
      { exerciseId: "back-squat", sets: 5, reps: "5,3,2,1,1", note: "Rampe longue, prudente." }
    ],
    exercises: [
      { exerciseId: "back-squat", sets: 3, reps: "3", rpe: "9-10", restSeconds: 240, note: "Monte de série en série jusqu'à un 3RM solide, puis stoppe. 1RM estimé via Epley." },
      { exerciseId: "back-squat", sets: 1, reps: "1", rpe: "10", restSeconds: 300, note: "Tentative single si 3RM solide. Stoppe si profondeur ou dos partent." },
      { exerciseId: "romanian-deadlift", sets: 3, reps: "5", rpe: "7", restSeconds: 120, note: "Accessoire léger." }
    ],
    accessories: [
      { exerciseId: "leg-curl-seated", sets: 2, reps: "10", rpe: "7", restSeconds: 75, note: "Court." },
      { exerciseId: "calf-raise-standing", sets: 2, reps: "12", rpe: "7", restSeconds: 60, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "cable-crunch", sets: 2, reps: "12", restSeconds: 60, note: "Court." }
    ]
  },

  // ============================================================
  // SEMAINE 25 — Phase 4 TEST (consolidation 1RM)
  // ============================================================
  {
    week: 25,
    day: 1,
    type: "push",
    phase: "test",
    isDeload: false,
    title: "Push — Test consolidation (S25)",
    focus: "Confirmer 1RM bench/OHP, volume réduit.",
    estimatedMinutes: 85,
    restSeconds: 240,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Cardio." },
      { exerciseId: "bench-press-barbell", sets: 5, reps: "5,3,2,1,1", note: "Rampe complète." }
    ],
    exercises: [
      { exerciseId: "overhead-press-barbell", sets: 3, reps: "3", rpe: "9-10", restSeconds: 210, note: "Monte de série en série jusqu'à un 3RM/1RM solide, puis stoppe. 1RM estimé via Epley." },
      { exerciseId: "overhead-press-barbell", sets: 1, reps: "1", rpe: "10", restSeconds: 300, note: "Single OHP si 3RM passé proprement." },
      { exerciseId: "incline-bench-press-barbell", sets: 3, reps: "5", rpe: "8", restSeconds: 150, note: "Garde un peu de jus." }
    ],
    accessories: [
      { exerciseId: "lateral-raise-cable", sets: 2, reps: "12", rpe: "7", restSeconds: 60, note: "Léger." },
      { exerciseId: "skull-crushers", sets: 2, reps: "8", rpe: "7", restSeconds: 75, note: "Court." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Bref." }
    ]
  },
  {
    week: 25,
    day: 2,
    type: "pull",
    phase: "test",
    isDeload: false,
    title: "Pull — Test consolidation (S25)",
    focus: "Confirmer 3RM row/chin, volume réduit.",
    estimatedMinutes: 85,
    restSeconds: 240,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Cardio dos." },
      { exerciseId: "barbell-row", sets: 5, reps: "5,3,2,1,1", note: "Rampe row." }
    ],
    exercises: [
      { exerciseId: "barbell-row", sets: 3, reps: "3", rpe: "9-10", restSeconds: 210, note: "Monte de série en série jusqu'à un 3RM solide, puis stoppe. 1RM estimé via Epley." },
      { exerciseId: "chin-ups", sets: 1, reps: "1", rpe: "10", restSeconds: 240, note: "Single chin lesté si possible." },
      { exerciseId: "seated-cable-row", sets: 3, reps: "6", rpe: "8", restSeconds: 120, note: "Accessoire." }
    ],
    accessories: [
      { exerciseId: "rear-delt-fly", sets: 2, reps: "12", rpe: "7", restSeconds: 60, note: "Court." },
      { exerciseId: "hammer-curl", sets: 2, reps: "8", rpe: "7", restSeconds: 75, note: "Bref." }
    ],
    finisher: [
      { exerciseId: "leg-raise", sets: 2, reps: "12", restSeconds: 60, note: "Court." }
    ]
  },
  {
    week: 25,
    day: 3,
    type: "legs",
    phase: "test",
    isDeload: false,
    title: "Legs — Test consolidation (S25)",
    focus: "Confirmer 3RM front squat ou RDL, volume bas.",
    estimatedMinutes: 85,
    restSeconds: 240,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "5 min", note: "Chaud." },
      { exerciseId: "front-squat", sets: 5, reps: "5,3,2,1,1", note: "Rampe FS." }
    ],
    exercises: [
      { exerciseId: "front-squat", sets: 3, reps: "3", rpe: "9-10", restSeconds: 210, note: "Monte de série en série jusqu'à un 3RM solide, puis stoppe. 1RM estimé via Epley." },
      { exerciseId: "front-squat", sets: 1, reps: "1", rpe: "10", restSeconds: 300, note: "Single FS si 3RM propre." },
      { exerciseId: "romanian-deadlift", sets: 3, reps: "5", rpe: "8", restSeconds: 150, note: "Accessoire." }
    ],
    accessories: [
      { exerciseId: "leg-extension", sets: 2, reps: "10", rpe: "7", restSeconds: 75, note: "Léger." },
      { exerciseId: "calf-raise-seated", sets: 2, reps: "12", rpe: "7", restSeconds: 60, note: "Court." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Bref." }
    ]
  },

  // ============================================================
  // SEMAINE 26 — DELOAD FINAL + bilan/mesures
  // ============================================================
  {
    week: 26,
    day: 1,
    type: "push",
    phase: "deload",
    isDeload: true,
    title: "Push (Deload) — Bilan S26",
    focus: "Séance légère, focus bien-être et mobilité.",
    estimatedMinutes: 40,
    restSeconds: 90,
    warmup: [
      { exerciseId: "elliptical", sets: 1, reps: "5 min", note: "Doux." }
    ],
    exercises: [
      { exerciseId: "chest-press-machine", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Pump léger." },
      { exerciseId: "machine-shoulder-press", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Technique fluide." },
      { exerciseId: "cable-crossover", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump pecs." }
    ],
    accessories: [
      { exerciseId: "triceps-pushdown-rope", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Fin." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ],
    note: "Fin de programme. Mesure ton poids/tour de taille/bras et compare à la semaine 1."
  },
  {
    week: 26,
    day: 2,
    type: "pull",
    phase: "deload",
    isDeload: true,
    title: "Pull (Deload) — Bilan S26",
    focus: "Séance légère + photos/mesures à la fin.",
    estimatedMinutes: 40,
    restSeconds: 90,
    warmup: [
      { exerciseId: "rowing-machine", sets: 1, reps: "5 min", note: "Dos chaud." }
    ],
    exercises: [
      { exerciseId: "lat-pulldown", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Léger." },
      { exerciseId: "seated-cable-row", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Technique." },
      { exerciseId: "face-pull", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Santé." }
    ],
    accessories: [
      { exerciseId: "dumbbell-curl", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "crunch", sets: 2, reps: "15", restSeconds: 45, note: "Léger." }
    ],
    note: "Fin de programme. Mesure ton poids/tour de taille/bras et compare à la semaine 1."
  },
  {
    week: 26,
    day: 3,
    type: "legs",
    phase: "deload",
    isDeload: true,
    title: "Legs (Deload) — Bilan final S26",
    focus: "Séance légère, bilan programme : mesures + photos.",
    estimatedMinutes: 40,
    restSeconds: 90,
    warmup: [
      { exerciseId: "stationary-bike", sets: 1, reps: "8 min", note: "Mobilité globale." }
    ],
    exercises: [
      { exerciseId: "leg-press", sets: 2, reps: "10", rpe: "6", restSeconds: 90, note: "Léger." },
      { exerciseId: "leg-curl-lying", sets: 2, reps: "10", rpe: "6", restSeconds: 75, note: "Technique." },
      { exerciseId: "leg-extension", sets: 2, reps: "12", rpe: "6", restSeconds: 60, note: "Pump." }
    ],
    accessories: [
      { exerciseId: "calf-raise-standing", sets: 2, reps: "15", rpe: "6", restSeconds: 45, note: "Pump." }
    ],
    finisher: [
      { exerciseId: "plank", sets: 2, reps: "30s", restSeconds: 45, note: "Court." }
    ],
    note: "Fin de programme. Mesure ton poids/tour de taille/bras et compare à la semaine 1. Prends photos face/profil/dos mêmes conditions que S1. Compare charges de travail S1 vs S26."
  }
];

if (typeof module !== 'undefined') module.exports = PROGRAM_PART2;
