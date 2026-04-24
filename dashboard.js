/* FitTrack — Dashboard : vue d'ensemble, streak, graphiques, PR */

const DASHBOARD = {

  render(){
    const profile = FIT.getProfile();
    const settings = FIT.getSettings();
    const sessions = FIT.getSessions();
    const measures = FIT.getMeasures();
    const streak = FIT.computeStreak();
    const targets = FIT.computeMacroTargets(profile);
    const today = FIT.today();
    const todayMacros = FIT.dayMacros(today);
    const cur = FIT.getCurrent();
    let html = '';

    // Séance live
    if (cur) {
      const mins = Math.round((Date.now() - new Date(cur.startedAt))/60000);
      html += `<div class="workout-live" onclick="app.go('#/session')" style="cursor:pointer">
        <h2>⚡ Séance en cours</h2>
        <div class="wl-sub">${UI.esc(cur.title)} · ${mins} min</div>
      </div>`;
    }

    // Setup profile si pas fait
    if (!profile.startDate) {
      html += `<div class="card accent">
        <h2>🚀 Bienvenue sur FitTrack</h2>
        <p>Configure ton profil pour démarrer le programme PPL 6 mois personnalisé.</p>
        <button class="btn btn-block" onclick="app.go('#/profile')">Démarrer</button>
      </div>`;
    }

    // Stats principaux
    const last = measures[measures.length-1];
    html += `<div class="stats-grid">
      <div class="stat"><div class="v">${streak}</div><div class="l">🔥 streak (sem)</div></div>
      <div class="stat blue"><div class="v">${sessions.length}</div><div class="l">séances</div></div>
      <div class="stat green"><div class="v">${last?last.weightKg:profile.weightKg}</div><div class="l">kg actuels</div></div>
      <div class="stat"><div class="v">${profile.goalWeightKg}</div><div class="l">kg cible</div></div>
    </div>`;

    // Prochaine séance
    const next = FIT.nextScheduledSession();
    if (profile.startDate && !cur && next) {
      html += `<div class="card">
        <span class="badge orange">Prochaine séance</span>
        <h3 class="mt-1">${UI.esc(next.session.title)}</h3>
        <p class="text-sm text-muted">S${next.week} · J${next.day} · ~${next.session.estimatedMinutes||60} min</p>
        <button class="btn btn-block mt-2" onclick="SESSIONS._start(${next.week},${next.day})">Démarrer</button>
      </div>`;
    }

    // Aujourd'hui nutrition
    const pctK = Math.min(100, Math.round((todayMacros.kcal/Math.max(1,targets.kcal))*100));
    html += `<div class="card" onclick="app.go('#/nutrition')" style="cursor:pointer">
      <div class="row between"><h3>🍽️ Nutrition du jour</h3><span class="text-sm text-muted">→</span></div>
      <div class="row between"><span>${todayMacros.kcal} kcal</span><span class="text-muted">/ ${targets.kcal}</span></div>
      <div class="progress mt-1"><div class="bar ${todayMacros.kcal>targets.kcal?'over':''}" style="width:${pctK}%"></div></div>
      <div class="row between text-xs mt-1">
        <span>P ${todayMacros.p}/${targets.protein}g</span>
        <span>G ${todayMacros.c}/${targets.carbs}g</span>
        <span>L ${todayMacros.f}/${targets.fat}g</span>
      </div>
    </div>`;

    // Graphique tonnage dernières séances
    if (sessions.length >= 2){
      const recent = sessions.slice(0, 8).reverse();
      const bars = recent.map((s,i)=>({ y:s.volumeKg||0, label:'S'+(i+1) }));
      html += `<div class="card">
        <h3>Tonnage 8 dernières séances</h3>
        ${UI.barChart(bars, {label:'Tonnage (kg)'})}
      </div>`;
    }

    // Graphique calories 7 derniers jours
    const nut = FIT.getNutrition();
    const days7 = [];
    for (let i=6; i>=0; i--) {
      const d = new Date();
      d.setDate(d.getDate()-i);
      const iso = FIT.formatDate(d);
      days7.push({ y: FIT.dayMacros(iso).kcal, label: String(d.getDate()) });
    }
    if (days7.some(d=>d.y>0)){
      html += `<div class="card"><h3>Calories — 7 jours</h3>${UI.barChart(days7, {label:'kcal'})}</div>`;
    }

    // PRs
    const prs = FIT.computePRs();
    const prList = Object.entries(prs).sort((a,b)=>(b[1].best1RM||0)-(a[1].best1RM||0)).slice(0,5);
    if (prList.length) {
      html += `<div class="card"><h3>🏆 Records personnels</h3>`;
      for (const [id, pr] of prList){
        const ex = (typeof EXERCISES !== 'undefined') ? EXERCISES.find(e=>e.id===id) : null;
        html += `<div class="list-item">
          <div class="li-main"><div class="li-title">${UI.esc(ex?ex.nameFr:id)}</div>
          <div class="li-sub">1RM ~${pr.best1RM} kg · max ${pr.maxWeight} kg</div></div>
        </div>`;
      }
      html += `</div>`;
    }

    // Goals
    html += `<div class="card">
      <h3>🎯 Objectifs</h3>
      <p class="text-sm">Perdre <b>${((last?last.weightKg:profile.weightKg)-profile.goalWeightKg).toFixed(1)} kg</b> pour atteindre ${profile.goalWeightKg} kg.</p>
      <p class="text-sm">Descendre sous <b>${profile.goalBodyFatPct}%</b> de graisse corporelle.</p>
      <p class="text-xs text-muted">Rythme réaliste : 0,3-0,5 kg/semaine en déficit de ${targets.kcal < FIT.computeTDEE(profile) ? FIT.computeTDEE(profile)-targets.kcal : 0} kcal.</p>
    </div>`;

    return html;
  }
};

if (typeof window !== 'undefined') window.DASHBOARD = DASHBOARD;
