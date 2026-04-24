# FitTrack — Programme PPL 6 mois + Nutrition

Application web mobile-first pour suivre un programme Push/Pull/Legs de 26 semaines et le tracking nutritionnel quotidien.

## Fonctionnalités

- **Programme PPL 6 mois** : 78 séances détaillées (4 phases : accumulation → intensification → force → test), deloads toutes les 4 semaines.
- **Séance live** : minuteur global, saisie poids/reps/RPE, suggestion de poids intelligente (basée RPE dernier set), minuteur repos auto avec son + vibration, remplacement d'exercice.
- **Nutrition** : 135 aliments français (dont 13 snacks terrain), 100+ entrées possibles, TDEE Mifflin–St Jeor, macros cibles (2g/kg prot · 0,8g/kg lip · reste glucides), déficit par défaut 400 kcal, favoris, quick add.
- **Corps** : mensurations (poids, taille, cou, bras, cuisse, poitrine), % masse grasse via formule Navy, graphiques d'évolution, photos de progression (stockage local, redimensionnement auto).
- **Dashboard** : streak hebdomadaire, tonnage 8 dernières séances, calories 7 jours, records personnels (1RM Epley), objectifs.
- **Catalogue** : 76 exercices Basic Fit (FR+EN), tips de forme, alternatives.
- **PWA** : ajout à l'écran d'accueil, fonctionne offline (service worker cache-first).
- **Thème sombre/clair**, export/import JSON complet.
- **Aucune dépendance** : vanilla JS, 0 framework, 0 CDN.

## Stack

- HTML + CSS + JavaScript vanilla
- localStorage (6 clés : `fit_profile`, `fit_sessions`, `fit_nutrition`, `fit_measurements`, `fit_settings`, `fit_photos`, `fit_current_session`)
- Service Worker PWA
- Hébergé sur GitHub Pages

## Lancer en local

```
python3 -m http.server 8766
# puis ouvrir http://localhost:8766
```

## Audit

```
node audit.js
```

41 tests automatisés : contenu (exercices, aliments, programme), calculs (TDEE, 1RM, Navy BF%, macros), syntaxe JS.

## Déploiement GitHub Pages

Tous les fichiers sont à la racine. Drag&drop dans un repo GitHub → Settings → Pages → source : `main` / root.

## Structure

```
index.html              shell HTML
main.css                design system (dark-first, mobile-first)
manifest.json           PWA manifest
icon.png                icône app
sw.js                   service worker

data-exercises.js       76 exercices Basic Fit
data-foods.js           135 aliments FR
data-program-part1.js   semaines 1-13
data-program-part2.js   semaines 14-26
data-program.js         normalisation IDs + fusion

progress.js             modèle + calculs (localStorage, TDEE, 1RM, Navy BF%)
ui.js                   toasts, modals, thème, timer repos, charts SVG
sessions.js             séance live (démarrer, saisir, terminer)
nutrition.js            saisie repas, macros, progression
body.js                 mensurations, photos, graphiques
dashboard.js            overview + graphiques
program.js              vue des 26 semaines
exercises.js            catalogue + recherche
settings.js             profil, export/import, reset
app.js                  router hash + boot

audit.js                validation automatique (dev)
```

## Profil par défaut (adapte dans `Plus → Profil`)

- Homme 37 ans · 1m90 · 92,5 kg · 23% BF · activité légère
- Objectif : 84 kg / 15% BF en 6 mois
- TDEE calculé : 2657 kcal · Cible : 2257 kcal (déficit 400)
- Macros cibles : P 185g · L 74g · G 213g
