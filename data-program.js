/* Programme PPL 26 semaines — combine PART1 + PART2 + normalise les IDs d'exercices */

// Alias vers les IDs réels présents dans data-exercises.js
const EXERCISE_ALIASES = {
  'triceps-pushdown-rope':'triceps-pushdown',
  'triceps-pushdown-bar':'triceps-pushdown',
  'hanging-leg-raise':'leg-raise',
  'back-squat':'squat-barbell',
  'front-squat':'squat-barbell',
  'leg-curl-lying':'lying-leg-curl',
  'leg-curl-seated':'seated-leg-curl',
  'lunges-dumbbell':'dumbbell-lunge',
  'calf-raise-standing':'standing-calf-raise',
  'calf-raise-seated':'seated-calf-raise',
  'pull-ups':'pull-up-pronation',
  'chin-ups':'chin-up-supination',
  'tbar-row':'t-bar-row',
  'ezbar-curl':'ez-bar-curl',
  'incline-curl':'incline-dumbbell-curl',
  'shrugs-dumbbell':'dumbbell-shrug',
  'shrugs-barbell':'barbell-shrug',
  'ab-wheel':'ab-wheel-rollout',
  'dips':'dips-chest',
  'machine-shoulder-press':'shoulder-press-machine',
  'lat-pulldown-close-grip':'lat-pulldown-supination',
  'preacher-curl':'concentration-curl'
};

function resolveId(id){ return EXERCISE_ALIASES[id] || id; }

function _normSession(s){
  const norm = arr => (arr||[]).map(e=>({...e, exerciseId: resolveId(e.exerciseId)}));
  return {
    ...s,
    exercises: norm(s.exercises),
    accessories: norm(s.accessories),
    finisher: norm(s.finisher)
  };
}

const _p1 = (typeof PROGRAM_PART1 !== 'undefined') ? PROGRAM_PART1 : [];
const _p2 = (typeof PROGRAM_PART2 !== 'undefined') ? PROGRAM_PART2 : [];

const PROGRAM = [..._p1, ..._p2].map(_normSession).sort((a,b)=>a.week-b.week || a.day-b.day);

// Sanity : index par (week, day)
const PROGRAM_INDEX = {};
for (const s of PROGRAM) PROGRAM_INDEX[s.week+'-'+s.day] = s;

if (typeof window !== 'undefined') { window.PROGRAM = PROGRAM; window.PROGRAM_INDEX = PROGRAM_INDEX; }
if (typeof module !== 'undefined') module.exports = { PROGRAM, PROGRAM_INDEX, EXERCISE_ALIASES };
