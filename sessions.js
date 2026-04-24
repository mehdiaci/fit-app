/* FitTrack — Séance en cours : démarrer, saisir séries, suggestion poids, timer */

const SESSIONS = {

  exerciseById(id){
    return (typeof EXERCISES !== 'undefined') ? EXERCISES.find(e=>e.id===id) : null;
  },

  /** Renvoie la dernière séance qui contient cet exercice (toutes confondues) */
  lastForExercise(exerciseId){
    const hist = FIT.getSessions();
    for (const s of hist) {
      const ex = (s.exercises||[]).find(e=>e.exerciseId === exerciseId);
      if (ex) return { session: s, ex };
    }
    return null;
  },

  /** Démarrer une nouvelle séance depuis un template du programme (ou ad-hoc) */
  startFromProgram(week, day){
    const key = week+'-'+day;
    const tmpl = (typeof PROGRAM_INDEX !== 'undefined') ? PROGRAM_INDEX[key] : null;
    if (!tmpl) return null;
    const ex = [...(tmpl.exercises||[]), ...(tmpl.accessories||[]), ...(tmpl.finisher||[])];
    const session = this._buildCurrentFromTemplate(tmpl, ex);
    FIT.saveCurrent(session);
    return session;
  },
  startBlank(){
    const s = {
      id: 'sess_' + Date.now(),
      programWeek: null, programDay: null,
      title: 'Séance libre',
      startedAt: new Date().toISOString(),
      finishedAt: null,
      phase: null,
      isDeload: false,
      restSeconds: FIT.getSettings().defaultRestSec,
      exercises: []
    };
    FIT.saveCurrent(s);
    return s;
  },
  _buildCurrentFromTemplate(tmpl, exList){
    const settings = FIT.getSettings();
    const exArr = exList.map(e => {
      const last = this.lastForExercise(e.exerciseId);
      const sets = [];
      const setsCount = Number(e.sets) || 3;
      // Target reps : take lower bound of "8-10"
      const repsTarget = this._parseRepsLow(e.reps);
      let suggestW = 0;
      if (last){
        const lastSet = (last.ex.sets||[]).filter(s=>s.done).slice(-1)[0];
        if (lastSet) suggestW = FIT.suggestNextWeight(lastSet.weight, lastSet.rpe);
      }
      for (let i=0; i<setsCount; i++){
        sets.push({ weight: suggestW, reps: repsTarget, rpe: this._parseRpeLow(e.rpe), done:false });
      }
      return {
        exerciseId: e.exerciseId,
        targetSets: setsCount,
        targetReps: e.reps || '',
        targetRpe: e.rpe || '',
        restSeconds: e.restSeconds || tmpl.restSeconds || settings.defaultRestSec,
        note: e.note || '',
        sets
      };
    });
    return {
      id: 'sess_' + Date.now(),
      programWeek: tmpl.week, programDay: tmpl.day,
      title: tmpl.title,
      phase: tmpl.phase,
      focus: tmpl.focus,
      isDeload: !!tmpl.isDeload,
      warmup: tmpl.warmup || [],
      restSeconds: tmpl.restSeconds || settings.defaultRestSec,
      startedAt: new Date().toISOString(),
      finishedAt: null,
      exercises: exArr
    };
  },
  _parseRepsLow(reps){
    if (!reps) return 10;
    const s = String(reps);
    const m = s.match(/(\d+)/);
    return m ? Number(m[1]) : 10;
  },
  _parseRpeLow(rpe){
    if (!rpe) return 8;
    const m = String(rpe).match(/(\d+)/);
    return m ? Number(m[1]) : 8;
  },

  /** Marquer une série comme faite + démarrer timer repos */
  completeSet(sessionIdx, setIdx, weight, reps, rpe){
    const cur = FIT.getCurrent();
    if (!cur) return null;
    const ex = cur.exercises[sessionIdx];
    if (!ex) return null;
    const s = ex.sets[setIdx];
    if (!s) return null;
    s.weight = Number(weight) || 0;
    s.reps = Number(reps) || 0;
    s.rpe = Number(rpe) || 8;
    s.done = true;
    s.doneAt = new Date().toISOString();
    FIT.saveCurrent(cur);
    // timer repos
    UI.startRestTimer(ex.restSeconds || cur.restSeconds || 90);
    return cur;
  },

  addSet(sessionIdx){
    const cur = FIT.getCurrent();
    if (!cur) return;
    const ex = cur.exercises[sessionIdx];
    if (!ex) return;
    const last = ex.sets[ex.sets.length-1] || {};
    ex.sets.push({ weight:last.weight||0, reps:last.reps||0, rpe:last.rpe||8, done:false });
    FIT.saveCurrent(cur);
  },
  removeSet(sessionIdx, setIdx){
    const cur = FIT.getCurrent();
    if (!cur) return;
    const ex = cur.exercises[sessionIdx];
    if (!ex || ex.sets.length <= 1) return;
    ex.sets.splice(setIdx, 1);
    FIT.saveCurrent(cur);
  },

  addExercise(exerciseId){
    const cur = FIT.getCurrent();
    if (!cur) return;
    const last = this.lastForExercise(exerciseId);
    let w=0;
    if (last){
      const lastSet = (last.ex.sets||[]).filter(s=>s.done).slice(-1)[0];
      if (lastSet) w = FIT.suggestNextWeight(lastSet.weight, lastSet.rpe);
    }
    cur.exercises.push({
      exerciseId, targetSets:3, targetReps:'10-12', targetRpe:'8',
      restSeconds: cur.restSeconds || 90,
      sets: [ {weight:w,reps:10,rpe:8,done:false}, {weight:w,reps:10,rpe:8,done:false}, {weight:w,reps:10,rpe:8,done:false} ]
    });
    FIT.saveCurrent(cur);
  },
  replaceExercise(sessionIdx, newExerciseId){
    const cur = FIT.getCurrent();
    if (!cur) return;
    const ex = cur.exercises[sessionIdx];
    if (!ex) return;
    ex.exerciseId = newExerciseId;
    FIT.saveCurrent(cur);
  },
  removeExercise(sessionIdx){
    const cur = FIT.getCurrent();
    if (!cur) return;
    cur.exercises.splice(sessionIdx, 1);
    FIT.saveCurrent(cur);
  },

  /** Clôturer la séance : tonnage, historique, nettoyage */
  finish(){
    const cur = FIT.getCurrent();
    if (!cur) return null;
    cur.finishedAt = new Date().toISOString();
    cur.volumeKg = FIT.sessionVolume(cur);
    cur.durationSec = Math.round((new Date(cur.finishedAt) - new Date(cur.startedAt))/1000);
    FIT.addSession(cur);
    FIT.clearCurrent();
    UI.stopRestTimer();
    return cur;
  },
  cancel(){
    FIT.clearCurrent();
    UI.stopRestTimer();
  },

  // ================== RENDER ==================

  render(){
    const cur = FIT.getCurrent();
    if (cur) return this._renderLive(cur);
    return this._renderPicker();
  },

  _renderPicker(){
    const profile = FIT.getProfile();
    const next = FIT.nextScheduledSession();
    const hist = FIT.getSessions().slice(0, 5);
    let html = '';

    if (!profile.startDate) {
      html += `<div class="card accent">
        <h2>Programme pas démarré</h2>
        <p class="text-muted">Configure ton profil et définis le jour J1 pour démarrer le programme PPL 6 mois.</p>
        <a href="#/profile" class="btn btn-block">Configurer mon profil</a>
      </div>`;
    }

    if (next) {
      const s = next.session;
      html += `<div class="card accent">
        <span class="badge orange">Prochaine séance</span>
        <h2 class="mt-2">${UI.esc(s.title)}</h2>
        <p class="text-muted text-sm">Semaine ${s.week} · Jour ${s.day} · ${UI.esc(s.phase||'')}${s.isDeload?' · DELOAD':''}</p>
        <p class="text-sm mt-2">${UI.esc(s.focus||'')}</p>
        <p class="text-muted text-xs">~${s.estimatedMinutes||60} min · Repos ${s.restSeconds||90}s</p>
        <button class="btn btn-block mt-2" onclick="SESSIONS._start(${s.week},${s.day})">Démarrer cette séance</button>
      </div>`;
    } else if (profile.startDate) {
      html += `<div class="card accent"><h2>Programme terminé 🏆</h2>
        <p>Bravo, 26 semaines complétées. Pense à mesurer ta progression.</p></div>`;
    }

    html += `<div class="card">
      <h3>Séance libre</h3>
      <p class="text-muted text-sm">Pas dans le programme ? Démarre une séance vide.</p>
      <button class="btn btn-secondary btn-sm mt-1" onclick="SESSIONS._startBlank()">Démarrer libre</button>
    </div>`;

    if (hist.length) {
      html += `<div class="card"><h3>Dernières séances</h3>`;
      for (const s of hist) {
        html += `<div class="list-item" onclick="SESSIONS._viewHistory('${s.id}')">
          <div class="li-main">
            <div class="li-title">${UI.esc(s.title||'Séance')}</div>
            <div class="li-sub">${UI.fmtDateFull(s.startedAt)} · ${UI.fmtDuration(s.durationSec||0)}</div>
          </div>
          <div class="li-aside">${(s.volumeKg||0).toLocaleString('fr-FR')} kg<br><span class="text-xs">tonnage</span></div>
        </div>`;
      }
      html += `</div>`;
    }
    return html;
  },

  _renderLive(cur){
    let html = `<div class="workout-live">
      <h2>${UI.esc(cur.title||'Séance')}</h2>
      <div class="wl-sub">${UI.esc(cur.phase||'')}${cur.isDeload?' · DELOAD':''} · <span id="sess-timer">${UI.fmtDuration((Date.now()-new Date(cur.startedAt))/1000)}</span></div>
    </div>`;

    if (cur.warmup && cur.warmup.length){
      html += `<details class="card"><summary><b>🔥 Échauffement</b></summary>
        <ul class="mt-2">${cur.warmup.map(w=>`<li>${UI.esc(w)}</li>`).join('')}</ul></details>`;
    }

    cur.exercises.forEach((ex, i)=>{
      const info = this.exerciseById(ex.exerciseId);
      const name = info ? info.nameFr : ex.exerciseId;
      html += `<div class="card">
        <div class="row between">
          <div class="grow">
            <b style="font-size:16px">${UI.esc(name)}</b>
            <div class="text-muted text-xs">${UI.esc(ex.targetSets||'?')}× ${UI.esc(ex.targetReps||'')} · RPE ${UI.esc(ex.targetRpe||'')}${info?' · '+UI.esc(info.muscle):''}</div>
          </div>
          <button class="icon-btn" onclick="SESSIONS._exerciseMenu(${i})">⋮</button>
        </div>
        ${ex.note?`<p class="text-xs text-muted mt-1">${UI.esc(ex.note)}</p>`:''}
        <div class="mt-2">`;
      ex.sets.forEach((s, si)=>{
        const done = s.done ? 'done' : '';
        html += `<div class="set-row ${done}">
          <div class="set-idx">${si+1}</div>
          <input type="number" step="0.5" inputmode="decimal" value="${s.weight||''}" placeholder="kg" data-ex="${i}" data-set="${si}" data-field="weight" ${s.done?'readonly':''}>
          <input type="number" inputmode="numeric" value="${s.reps||''}" placeholder="reps" data-ex="${i}" data-set="${si}" data-field="reps" ${s.done?'readonly':''}>
          <select class="rpe-select" data-ex="${i}" data-set="${si}" data-field="rpe" ${s.done?'disabled':''}>
            ${[6,7,7.5,8,8.5,9,9.5,10].map(r=>`<option value="${r}" ${Number(s.rpe)===r?'selected':''}>${r}</option>`).join('')}
          </select>
          ${s.done
            ? `<button class="set-done" disabled>✓</button>`
            : `<button class="set-done" onclick="SESSIONS._completeSet(${i},${si})">✓</button>`}
        </div>`;
      });
      html += `<div class="btn-row mt-1">
          <button class="btn btn-sm btn-secondary" onclick="SESSIONS._addSet(${i})">+ Série</button>
          <button class="btn btn-sm btn-ghost" onclick="SESSIONS._replaceExercise(${i})">Remplacer</button>
        </div>
      </div></div>`;
    });

    html += `<button class="btn btn-secondary mt-2" onclick="SESSIONS._addExercisePrompt()">+ Ajouter un exercice</button>`;
    html += `<button class="btn btn-green mt-2" onclick="SESSIONS._finish()">Terminer la séance</button>`;
    html += `<button class="btn btn-secondary mt-2" onclick="SESSIONS._cancelPrompt()" style="background:var(--bg-3)">Annuler la séance</button>`;
    return html;
  },

  // ======== Interactions ========

  _start(week, day){
    this.startFromProgram(week, day);
    app.go('#/session');
  },
  _startBlank(){
    this.startBlank();
    app.go('#/session');
  },
  _completeSet(i, si){
    const inputs = document.querySelectorAll(`[data-ex="${i}"][data-set="${si}"]`);
    let w=0, r=0, rpe=8;
    inputs.forEach(inp=>{
      if (inp.dataset.field==='weight') w=inp.value;
      if (inp.dataset.field==='reps') r=inp.value;
      if (inp.dataset.field==='rpe') rpe=inp.value;
    });
    if (!r) { UI.toast('Reps manquantes', 'err'); return; }
    this.completeSet(i, si, w, r, rpe);
    app.rerender();
  },
  _addSet(i){ this.addSet(i); app.rerender(); },
  _replaceExercise(i){
    const cur = FIT.getCurrent(); if (!cur) return;
    const curId = cur.exercises[i].exerciseId;
    const info = this.exerciseById(curId);
    const alt = (info && info.alternatives) ? info.alternatives : [];
    const exList = (typeof EXERCISES !== 'undefined') ? EXERCISES : [];
    const sameMuscle = info ? exList.filter(e=>e.muscle===info.muscle && e.id!==curId).slice(0,10) : exList.slice(0,10);
    const pool = [...alt.map(id=>exList.find(e=>e.id===id)).filter(Boolean), ...sameMuscle].filter((e,idx,arr)=>arr.findIndex(x=>x.id===e.id)===idx);
    const html = pool.map(e=>`<div class="list-item" onclick="SESSIONS._doReplace(${i},'${e.id}')"><div class="li-main"><div class="li-title">${UI.esc(e.nameFr)}</div><div class="li-sub">${UI.esc(e.muscle)} · ${UI.esc(e.equipment)}</div></div></div>`).join('');
    UI.modal('Remplacer l\'exercice', html || '<p class="empty">Aucune alternative</p>');
  },
  _doReplace(i, newId){
    this.replaceExercise(i, newId);
    UI.closeModal();
    app.rerender();
  },
  _addExercisePrompt(){
    const exList = (typeof EXERCISES !== 'undefined') ? EXERCISES : [];
    const html = `
      <input type="search" id="add-ex-search" placeholder="Rechercher un exercice..." autofocus>
      <div id="add-ex-list" class="mt-2" style="max-height:60vh;overflow:auto"></div>`;
    UI.modal('Ajouter un exercice', html);
    const list = document.getElementById('add-ex-list');
    const paint = (q) => {
      q = (q||'').toLowerCase().trim();
      const res = exList.filter(e => !q || e.nameFr.toLowerCase().includes(q) || (e.nameEn||'').toLowerCase().includes(q) || e.muscle.includes(q)).slice(0, 40);
      list.innerHTML = res.map(e=>`<div class="list-item" onclick="SESSIONS._doAddExercise('${e.id}')"><div class="li-main"><div class="li-title">${UI.esc(e.nameFr)}</div><div class="li-sub">${UI.esc(e.muscle)} · ${UI.esc(e.equipment)}</div></div></div>`).join('') || '<p class="empty">Aucun résultat</p>';
    };
    paint('');
    document.getElementById('add-ex-search').oninput = (e)=>paint(e.target.value);
  },
  _doAddExercise(id){
    this.addExercise(id);
    UI.closeModal();
    app.rerender();
  },
  _exerciseMenu(i){
    const html = `
      <div class="btn-row" style="flex-direction:column;gap:8px">
        <button class="btn btn-secondary" onclick="SESSIONS._replaceExercise(${i});UI.closeModal()">Remplacer</button>
        <button class="btn btn-red" onclick="SESSIONS._removeExercise(${i})">Supprimer cet exercice</button>
      </div>`;
    UI.modal('Actions', html);
  },
  _removeExercise(i){
    UI.closeModal();
    UI.confirm('Supprimer ?', 'Retirer cet exercice de la séance en cours ?', ()=>{
      this.removeExercise(i);
      app.rerender();
    }, 'Supprimer');
  },
  _finish(){
    const cur = FIT.getCurrent();
    if (!cur) return;
    const doneSets = cur.exercises.reduce((n,ex)=>n+ex.sets.filter(s=>s.done).length, 0);
    if (doneSets === 0) {
      UI.toast('Aucune série enregistrée', 'err');
      return;
    }
    UI.confirm('Terminer la séance ?', `${doneSets} séries enregistrées. Tonnage : ${FIT.sessionVolume(cur).toLocaleString('fr-FR')} kg.`, ()=>{
      const s = this.finish();
      UI.toast('Séance enregistrée ✓', 'ok');
      app.go('#/dashboard');
    }, 'Terminer');
  },
  _cancelPrompt(){
    UI.confirm('Annuler la séance ?', 'Toutes les données seront perdues.', ()=>{
      this.cancel();
      app.go('#/session');
    }, 'Annuler');
  },
  _viewHistory(id){
    const s = FIT.getSessions().find(x=>x.id===id);
    if (!s) return;
    let h = `<p class="text-muted">${UI.fmtDateFull(s.startedAt)}</p>
      <p><b>Durée :</b> ${UI.fmtDuration(s.durationSec||0)} · <b>Tonnage :</b> ${(s.volumeKg||0).toLocaleString('fr-FR')} kg</p>`;
    s.exercises.forEach(ex=>{
      const info = this.exerciseById(ex.exerciseId);
      h += `<div class="card" style="margin-top:8px"><b>${UI.esc(info?info.nameFr:ex.exerciseId)}</b>`;
      ex.sets.filter(x=>x.done).forEach((x,i)=>{
        h += `<div class="text-sm text-muted">S${i+1}: ${x.weight}kg × ${x.reps} · RPE ${x.rpe}</div>`;
      });
      h += `</div>`;
    });
    UI.modal(s.title||'Séance', h);
  }
};

if (typeof window !== 'undefined') window.SESSIONS = SESSIONS;
