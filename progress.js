/* FitTrack — état, localStorage, calculs (TDEE, 1RM, Navy BF%, streak) */

const FIT = {
  KEYS: {
    profile:   'fit_profile',
    program:   'fit_program',
    sessions:  'fit_sessions',
    nutrition: 'fit_nutrition',
    measures:  'fit_measurements',
    settings:  'fit_settings',
    current:   'fit_current_session',
    photos:    'fit_photos'
  },

  // ---------- Generic load/save ----------
  load(key, def){
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
    catch(e){ console.error('load', key, e); return def; }
  },
  save(key, val){
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch(e){ console.error('save', key, e); return false; }
  },

  // ---------- Profile ----------
  getProfile(){
    return this.load(this.KEYS.profile, {
      name: '',
      sex: 'male',
      age: 37,
      heightCm: 190,
      weightKg: 92.5,
      bodyFatPct: 23,
      musclePct: 73,
      activity: 'light',        // sedentary|light|moderate|active|very
      goalWeightKg: 84,
      goalBodyFatPct: 15,
      startDate: null,          // ISO date programme S1J1
      createdAt: null
    });
  },
  saveProfile(p){ return this.save(this.KEYS.profile, p); },

  // ---------- Settings ----------
  getSettings(){
    return this.load(this.KEYS.settings, {
      theme: 'dark',
      units: 'kg',
      defaultRestSec: 90,
      soundOn: true,
      vibrateOn: true,
      notifyReminder: false,
      lastSeen: null
    });
  },
  saveSettings(s){ return this.save(this.KEYS.settings, s); },

  // ---------- Sessions (historique) ----------
  getSessions(){ return this.load(this.KEYS.sessions, []); },
  saveSessions(list){ return this.save(this.KEYS.sessions, list); },
  addSession(s){
    const list = this.getSessions();
    list.unshift(s);
    this.saveSessions(list);
    return s;
  },

  // Current ongoing session (workout live)
  getCurrent(){ return this.load(this.KEYS.current, null); },
  saveCurrent(s){ return this.save(this.KEYS.current, s); },
  clearCurrent(){ localStorage.removeItem(this.KEYS.current); },

  // ---------- Nutrition ----------
  // nutrition = { 'YYYY-MM-DD': { entries: [{foodId,name,qty,unit,kcal,p,c,f,ts}] } }
  // + favorites: [foodId]
  getNutrition(){ return this.load(this.KEYS.nutrition, { days: {}, favorites: [] }); },
  saveNutrition(n){ return this.save(this.KEYS.nutrition, n); },
  addMealEntry(date, entry){
    const n = this.getNutrition();
    if (!n.days[date]) n.days[date] = { entries: [] };
    n.days[date].entries.push(entry);
    this.saveNutrition(n);
  },
  removeMealEntry(date, ts){
    const n = this.getNutrition();
    if (n.days[date]) {
      n.days[date].entries = n.days[date].entries.filter(e=>e.ts!==ts);
      this.saveNutrition(n);
    }
  },
  toggleFavorite(foodId){
    const n = this.getNutrition();
    if (n.favorites.includes(foodId)) n.favorites = n.favorites.filter(f=>f!==foodId);
    else n.favorites.push(foodId);
    this.saveNutrition(n);
    return n.favorites.includes(foodId);
  },

  // ---------- Mensurations ----------
  // measures = [{date, weightKg, waist, neck, arm, thigh, chest, hip, bodyFatPct, ts}]
  getMeasures(){ return this.load(this.KEYS.measures, []); },
  saveMeasures(list){ return this.save(this.KEYS.measures, list); },
  addMeasure(m){
    const list = this.getMeasures();
    list.push(m);
    list.sort((a,b)=>new Date(a.date)-new Date(b.date));
    this.saveMeasures(list);
  },

  // ---------- Photos ----------
  getPhotos(){ return this.load(this.KEYS.photos, []); },
  savePhotos(list){ return this.save(this.KEYS.photos, list); },
  addPhoto(p){
    const list = this.getPhotos();
    list.unshift(p);
    // limit 30 photos to stay under 5MB localStorage
    while (list.length > 30) list.pop();
    this.savePhotos(list);
  },
  removePhoto(ts){
    const list = this.getPhotos().filter(p=>p.ts!==ts);
    this.savePhotos(list);
  },

  // ======================================================
  // CALCULS
  // ======================================================

  /** TDEE via Mifflin-St Jeor + facteur d'activité */
  computeTDEE(profile){
    const p = profile || this.getProfile();
    // Mifflin-St Jeor BMR
    let bmr;
    if (p.sex === 'male') bmr = 10*p.weightKg + 6.25*p.heightCm - 5*p.age + 5;
    else                  bmr = 10*p.weightKg + 6.25*p.heightCm - 5*p.age - 161;
    const factors = { sedentary:1.2, light:1.375, moderate:1.55, active:1.725, very:1.9 };
    const f = factors[p.activity] || 1.375;
    return Math.round(bmr * f);
  },

  /** Calories cible = TDEE - déficit (default 400) */
  computeCalorieTarget(profile, deficit){
    const tdee = this.computeTDEE(profile);
    return Math.max(1500, tdee - (deficit!=null ? deficit : 400));
  },

  /** Macros cibles : P=2g/kg, L=0.8g/kg, C=reste */
  computeMacroTargets(profile){
    const p = profile || this.getProfile();
    const kcal = this.computeCalorieTarget(p);
    const protein = Math.round(2.0 * p.weightKg);
    const fat     = Math.round(0.8 * p.weightKg);
    const kcalFromPF = protein*4 + fat*9;
    const carbs = Math.max(0, Math.round((kcal - kcalFromPF)/4));
    return { kcal, protein, fat, carbs };
  },

  /** 1RM estimé Epley */
  epley1RM(weight, reps){
    if (!weight || !reps || reps<1) return 0;
    if (reps === 1) return weight;
    return Math.round(weight * (1 + reps/30));
  },

  /** 1RM estimé Brzycki (alternative) */
  brzycki1RM(weight, reps){
    if (!weight || !reps || reps<1 || reps>36) return 0;
    return Math.round(weight * 36 / (37 - reps));
  },

  /** Suggestion de poids pour la prochaine série basée sur RPE
   * RPE ≤ 7 → +2.5kg | RPE 8 → même | RPE ≥ 9 → -2.5kg
   */
  suggestNextWeight(lastWeight, lastRpe){
    if (!lastWeight) return 0;
    const rpe = Number(lastRpe) || 8;
    if (rpe <= 7) return lastWeight + 2.5;
    if (rpe >= 9) return Math.max(0, lastWeight - 2.5);
    return lastWeight;
  },

  /** % masse grasse Navy — homme : 495/(1.0324 - .19077*log10(waist-neck) + .15456*log10(height)) - 450 */
  navyBodyFat(sex, heightCm, waistCm, neckCm, hipCm){
    if (!heightCm || !waistCm || !neckCm) return null;
    const log10 = x => Math.log(x)/Math.LN10;
    let bf;
    if (sex === 'male') {
      const a = waistCm - neckCm;
      if (a <= 0) return null;
      bf = 495/(1.0324 - 0.19077*log10(a) + 0.15456*log10(heightCm)) - 450;
    } else {
      if (!hipCm) return null;
      const a = waistCm + hipCm - neckCm;
      if (a <= 0) return null;
      bf = 495/(1.29579 - 0.35004*log10(a) + 0.22100*log10(heightCm)) - 450;
    }
    if (!isFinite(bf) || bf < 2 || bf > 70) return null;
    return Math.round(bf * 10) / 10;
  },

  /** Tonnage = somme(poids × reps) sur toutes les séries */
  sessionVolume(session){
    let v = 0;
    for (const ex of (session.exercises||[])) {
      for (const s of (ex.sets||[])) {
        if (s.done && s.weight && s.reps) v += s.weight * s.reps;
      }
    }
    return Math.round(v);
  },

  /** Streak : nombre de semaines consécutives (jusqu'à aujourd'hui) avec ≥1 séance */
  computeStreak(){
    const sessions = this.getSessions();
    if (!sessions.length) return 0;
    const weeks = new Set();
    for (const s of sessions) {
      const d = new Date(s.finishedAt || s.startedAt);
      const iso = this._isoWeek(d);
      weeks.add(iso);
    }
    let streak = 0;
    let cur = new Date();
    while (weeks.has(this._isoWeek(cur))) {
      streak++;
      cur.setDate(cur.getDate()-7);
    }
    return streak;
  },
  _isoWeek(date){
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const day = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(),0,1));
    const wn = Math.ceil((((d - yearStart)/86400000)+1)/7);
    return d.getUTCFullYear()+'-W'+String(wn).padStart(2,'0');
  },

  /** Personal record par exercice : meilleur poids × meilleur 1RM */
  computePRs(){
    const prs = {};    // exerciseId -> {maxWeight, best1RM, bestVolume, date}
    const sessions = this.getSessions();
    for (const sess of sessions) {
      for (const ex of (sess.exercises||[])) {
        if (!ex.exerciseId) continue;
        const pr = prs[ex.exerciseId] || { maxWeight:0, best1RM:0, bestVolume:0, date:null };
        let vol = 0;
        for (const s of (ex.sets||[])) {
          if (!s.done) continue;
          if (s.weight > pr.maxWeight) { pr.maxWeight = s.weight; pr.date = sess.finishedAt || sess.startedAt; }
          const est = this.epley1RM(s.weight, s.reps);
          if (est > pr.best1RM) pr.best1RM = est;
          if (s.weight && s.reps) vol += s.weight * s.reps;
        }
        if (vol > pr.bestVolume) pr.bestVolume = vol;
        prs[ex.exerciseId] = pr;
      }
    }
    return prs;
  },

  /** Déterminer la prochaine séance du programme à faire */
  nextScheduledSession(){
    const profile = this.getProfile();
    if (!profile.startDate) return null;
    const completed = new Set(
      this.getSessions().filter(s=>s.programWeek && s.programDay).map(s=>s.programWeek+'-'+s.programDay)
    );
    for (let w=1; w<=26; w++) {
      for (let d=1; d<=3; d++) {
        if (!completed.has(w+'-'+d)) {
          const entry = (typeof PROGRAM_INDEX !== 'undefined') ? PROGRAM_INDEX[w+'-'+d] : null;
          if (entry) return { week:w, day:d, session:entry };
        }
      }
    }
    return null; // programme terminé
  },

  /** Agrégat journalier nutrition */
  dayMacros(date){
    const n = this.getNutrition();
    const d = n.days[date];
    if (!d) return { kcal:0, p:0, c:0, f:0 };
    let k=0,p=0,c=0,f=0;
    for (const e of d.entries) { k+=e.kcal; p+=e.p; c+=e.c; f+=e.f; }
    return { kcal:Math.round(k), p:Math.round(p*10)/10, c:Math.round(c*10)/10, f:Math.round(f*10)/10 };
  },

  /** Format date ISO (YYYY-MM-DD) */
  today(){ return new Date().toISOString().slice(0,10); },
  formatDate(d){ return (d instanceof Date ? d : new Date(d)).toISOString().slice(0,10); },

  /** Export complet */
  exportAll(){
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      profile:   this.getProfile(),
      settings:  this.getSettings(),
      sessions:  this.getSessions(),
      nutrition: this.getNutrition(),
      measures:  this.getMeasures(),
      photos:    this.getPhotos()
    };
  },
  importAll(data){
    if (!data || !data.version) throw new Error('Format invalide');
    if (data.profile)   this.saveProfile(data.profile);
    if (data.settings)  this.saveSettings(data.settings);
    if (data.sessions)  this.saveSessions(data.sessions);
    if (data.nutrition) this.saveNutrition(data.nutrition);
    if (data.measures)  this.saveMeasures(data.measures);
    if (data.photos)    this.savePhotos(data.photos);
    return true;
  },
  resetAll(){
    Object.values(this.KEYS).forEach(k=>localStorage.removeItem(k));
  }
};

if (typeof window !== 'undefined') window.FIT = FIT;
if (typeof module !== 'undefined') module.exports = FIT;
