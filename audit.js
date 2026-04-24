/* Audit automatique FitTrack — exécuter avec : node audit.js */
const EXERCISES = require('./data-exercises.js');
const FOODS = require('./data-foods.js');
global.PROGRAM_PART1 = require('./data-program-part1.js');
global.PROGRAM_PART2 = require('./data-program-part2.js');
const { PROGRAM, PROGRAM_INDEX, EXERCISE_ALIASES } = require('./data-program.js');
const FIT = require('./progress.js');

let pass = 0, fail = 0;
const errors = [];
function test(name, fn){
  try { const r = fn(); if (r === false) throw new Error('false'); pass++; console.log(`  ✓ ${name}`); }
  catch(e){ fail++; errors.push({name, err:e.message}); console.log(`  ✗ ${name} — ${e.message}`); }
}

console.log('\n========== CONTENU ==========');

test('≥65 exercices', () => EXERCISES.length >= 65);
test('IDs exercices uniques', () => {
  const s = new Set(EXERCISES.map(e=>e.id));
  if (s.size !== EXERCISES.length) throw new Error('dupes');
  return true;
});
test('Chaque exercice a nameFr/muscle/equipment/type/level/category/tips', () => {
  for (const e of EXERCISES) {
    for (const k of ['id','nameFr','muscle','equipment','type','level','category','tips']) {
      if (!e[k]) throw new Error('missing '+k+' on '+e.id);
    }
    if (!Array.isArray(e.tips)) throw new Error('tips not array: '+e.id);
  }
  return true;
});
test('alternatives référencent des IDs valides', () => {
  const ids = new Set(EXERCISES.map(e=>e.id));
  for (const e of EXERCISES) {
    for (const a of (e.alternatives||[])) {
      if (!ids.has(a)) throw new Error('alt manquant: '+e.id+' → '+a);
    }
  }
  return true;
});
test('≥ 8 chest', () => EXERCISES.filter(e=>e.muscle==='chest').length >= 8);
test('≥10 back', () => EXERCISES.filter(e=>e.muscle==='back').length >= 10);
test('≥ 7 shoulders', () => EXERCISES.filter(e=>e.muscle==='shoulders').length >= 7);
test('≥ 5 biceps', () => EXERCISES.filter(e=>e.muscle==='biceps').length >= 5);
test('≥ 5 triceps', () => EXERCISES.filter(e=>e.muscle==='triceps').length >= 5);

console.log('\n========== ALIMENTS ==========');
test('≥110 aliments', () => FOODS.length >= 110);
test('IDs aliments uniques', () => {
  const s = new Set(FOODS.map(f=>f.id));
  if (s.size !== FOODS.length) throw new Error('dupes');
  return true;
});
test('Chaque aliment a kcal/protein/carbs/fat/serving', () => {
  for (const f of FOODS) {
    for (const k of ['id','nameFr','kcal','protein','carbs','fat','serving','unit','category']) {
      if (f[k] === undefined) throw new Error('missing '+k+' on '+f.id);
    }
  }
  return true;
});
test('kcal ≈ 4P+4C+9F (±15% sur ≥95% des aliments)', () => {
  let ok = 0;
  const outliers = [];
  for (const f of FOODS) {
    const calc = 4*f.protein + 4*f.carbs + 9*f.fat;
    if (f.kcal === 0 && calc === 0) { ok++; continue; }
    if (calc === 0) continue;
    const diff = Math.abs(f.kcal - calc) / Math.max(1, f.kcal);
    if (diff <= 0.15) ok++;
    else outliers.push(`${f.id}: kcal=${f.kcal} vs calc=${calc}`);
  }
  const ratio = ok/FOODS.length;
  if (ratio < 0.95) { console.log('     outliers:', outliers.slice(0,5).join(', ')); throw new Error(`${(ratio*100).toFixed(1)}% ok`); }
  console.log('     (ratio:', (ratio*100).toFixed(1)+'%)');
  return true;
});

console.log('\n========== PROGRAMME ==========');
test('78 séances au total', () => PROGRAM.length === 78);
test('26 semaines × 3 jours', () => {
  for (let w=1; w<=26; w++)
    for (let d=1; d<=3; d++)
      if (!PROGRAM_INDEX[w+'-'+d]) throw new Error('manque S'+w+'J'+d);
  return true;
});
test('Chaque séance a exercices + sets/reps/rpe', () => {
  for (const s of PROGRAM) {
    if (!Array.isArray(s.exercises) || !s.exercises.length) throw new Error('aucun ex: S'+s.week+'J'+s.day);
    for (const ex of s.exercises) {
      if (!ex.exerciseId) throw new Error('missing exerciseId S'+s.week+'J'+s.day);
      if (ex.sets === undefined || !ex.reps || !ex.rpe) throw new Error('incomplete S'+s.week+'J'+s.day+' '+ex.exerciseId);
    }
  }
  return true;
});
test('Tous les exerciseId résolus existent dans EXERCISES', () => {
  const ids = new Set(EXERCISES.map(e=>e.id));
  const missing = new Set();
  for (const s of PROGRAM)
    for (const arr of [s.exercises, s.accessories, s.finisher])
      for (const e of (arr||[]))
        if (!ids.has(e.exerciseId)) missing.add(e.exerciseId);
  if (missing.size) throw new Error('missing: '+[...missing].join(','));
  return true;
});
test('Au moins 3 semaines de deload', () => PROGRAM.filter(s=>s.isDeload).length/3 >= 3);
test('Mix push/pull/legs — chaque type représenté ≥20 fois', () => {
  const counts = { push:0, pull:0, legs:0 };
  for (const s of PROGRAM) counts[s.type] = (counts[s.type]||0)+1;
  if (counts.push < 20 || counts.pull < 20 || counts.legs < 20) throw new Error(JSON.stringify(counts));
  return true;
});

console.log('\n========== CALCULS ==========');

// TDEE : Mifflin pour homme 92.5kg, 1m90, 37 ans, activity light (1.375)
// BMR = 10*92.5 + 6.25*190 - 5*37 + 5 = 925 + 1187.5 - 185 + 5 = 1932.5
// TDEE light = 1932.5 * 1.375 = 2657.2 → round 2657
test('TDEE homme 37 ans 1m90 92.5kg light = 2657', () => {
  const t = FIT.computeTDEE({ sex:'male', age:37, heightCm:190, weightKg:92.5, activity:'light' });
  if (t !== 2657) throw new Error('got '+t);
  return true;
});
test('TDEE femme 30 ans 1m65 60kg moderate', () => {
  // BMR = 600 + 1031.25 - 150 - 161 = 1320.25. * 1.55 = 2046.4
  const t = FIT.computeTDEE({ sex:'female', age:30, heightCm:165, weightKg:60, activity:'moderate' });
  if (t !== 2046) throw new Error('got '+t);
  return true;
});
test('Cible calories = TDEE - 400', () => {
  const p = { sex:'male', age:37, heightCm:190, weightKg:92.5, activity:'light' };
  const t = FIT.computeCalorieTarget(p);
  if (t !== 2257) throw new Error('got '+t);
  return true;
});
test('Macros : P 2g/kg=185, L 0.8g/kg=74, G=reste', () => {
  const p = { sex:'male', age:37, heightCm:190, weightKg:92.5, activity:'light' };
  const m = FIT.computeMacroTargets(p);
  if (m.protein !== 185) throw new Error('P='+m.protein);
  if (m.fat !== 74) throw new Error('L='+m.fat);
  // kcal = 2257, P*4=740, L*9=666, reste = 851 / 4 = 212.75 → 213
  if (m.carbs !== 213) throw new Error('G='+m.carbs+' expected 213');
  return true;
});
test('1RM Epley : 100kg × 10 reps = 133', () => {
  const r = FIT.epley1RM(100, 10);
  if (r !== 133) throw new Error('got '+r);
  return true;
});
test('1RM Epley : 80kg × 5 reps = 93', () => {
  const r = FIT.epley1RM(80, 5);
  if (r !== 93) throw new Error('got '+r);
  return true;
});
test('1RM Epley : poids × 1 rep = poids', () => {
  if (FIT.epley1RM(150,1) !== 150) throw new Error('fail');
  return true;
});
test('suggestNextWeight : RPE 7 → +2.5', () => {
  if (FIT.suggestNextWeight(100, 7) !== 102.5) throw new Error('fail');
  return true;
});
test('suggestNextWeight : RPE 8 → même', () => {
  if (FIT.suggestNextWeight(100, 8) !== 100) throw new Error('fail');
  return true;
});
test('suggestNextWeight : RPE 9.5 → -2.5', () => {
  if (FIT.suggestNextWeight(100, 9.5) !== 97.5) throw new Error('fail');
  return true;
});
test('Navy BF% homme 190cm / waist 95 / neck 40', () => {
  // 495 / (1.0324 - 0.19077*log10(55) + 0.15456*log10(190)) - 450
  // log10(55)=1.7404, log10(190)=2.2788
  // denom = 1.0324 - 0.33199 + 0.35220 = 1.05261
  // 495/1.05261 = 470.26 → - 450 = 20.26 → round 20.3
  const r = FIT.navyBodyFat('male', 190, 95, 40);
  if (Math.abs(r - 20.3) > 0.3) throw new Error('got '+r);
  return true;
});
test('Navy BF% invalide (cou > taille) = null', () => {
  if (FIT.navyBodyFat('male', 190, 35, 40) !== null) throw new Error('should be null');
  return true;
});

console.log('\n========== ESLINT-LIKE SYNTAX JS ==========');
// Charger tous les JS principaux en best-effort pour détecter les erreurs de syntaxe
const fs = require('fs');
const files = ['progress.js','ui.js','sessions.js','nutrition.js','body.js','dashboard.js','program.js','exercises.js','settings.js','app.js'];
for (const f of files) {
  test('Syntaxe OK '+f, () => {
    const src = fs.readFileSync('./'+f, 'utf8');
    try { new Function(src); } catch(e) { throw new Error(e.message); }
    return true;
  });
}

console.log('\n========== RÉSUMÉ ==========');
console.log(`${pass} tests OK · ${fail} échecs`);
if (fail) {
  console.log('\nErreurs :');
  for (const e of errors) console.log('  - '+e.name+': '+e.err);
  process.exit(1);
}
console.log('\n✓ AUDIT RÉUSSI — app prête pour déploiement');
