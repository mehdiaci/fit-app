/* FitTrack — Catalogue d'exercices : recherche, détail */

const EXERCISES_VIEW = {
  _q: '',
  _muscle: 'all',

  render(){
    const list = (typeof EXERCISES !== 'undefined') ? EXERCISES : [];
    const muscles = ['all','chest','back','shoulders','quads','hamstrings','glutes','calves','biceps','triceps','core','forearms','cardio'];
    const ml = {all:'Tous',chest:'Pecs',back:'Dos',shoulders:'Épaules',quads:'Quads',hamstrings:'Ischios',glutes:'Fessiers',calves:'Mollets',biceps:'Biceps',triceps:'Triceps',core:'Abdos',forearms:'Avant-bras',cardio:'Cardio'};
    let res = list;
    if (this._muscle !== 'all') res = res.filter(e=>e.muscle===this._muscle);
    if (this._q) {
      const q = this._q.toLowerCase();
      res = res.filter(e=>e.nameFr.toLowerCase().includes(q) || (e.nameEn||'').toLowerCase().includes(q));
    }

    let html = `<div class="search-box">
      <input type="search" placeholder="Rechercher un exercice..." value="${UI.esc(this._q)}" oninput="EXERCISES_VIEW._onSearch(this.value)">
    </div>`;
    html += `<div style="overflow-x:auto;white-space:nowrap;padding-bottom:6px" class="mb-2">`;
    for (const m of muscles){
      html += `<button class="chip ${this._muscle===m?'active':''}" onclick="EXERCISES_VIEW._setMuscle('${m}')">${ml[m]}</button>`;
    }
    html += `</div>`;
    html += `<p class="text-muted text-xs mb-1">${res.length} exercices</p>`;

    if (!res.length) html += `<div class="empty"><div class="big">🔍</div>Aucun résultat</div>`;
    else for (const e of res){
      html += `<div class="list-item" onclick="EXERCISES_VIEW._open('${e.id}')">
        <div class="li-main">
          <div class="li-title">${UI.esc(e.nameFr)}</div>
          <div class="li-sub">${UI.esc(e.muscle)} · ${UI.esc(e.equipment)} · ${UI.esc(e.type)} · ${UI.esc(e.level)}</div>
        </div>
        <div class="li-aside"><span class="badge outline">${UI.esc(e.category||'')}</span></div>
      </div>`;
    }
    return html;
  },

  _onSearch(v){ this._q = v; this._renderListOnly(); },
  _setMuscle(m){ this._muscle = m; app.rerender(); },
  _renderListOnly(){ app.rerender(); const sb = document.querySelector('.search-box input'); if (sb){ sb.focus(); sb.setSelectionRange(this._q.length, this._q.length);} },

  _open(id){
    const e = (typeof EXERCISES !== 'undefined') ? EXERCISES.find(x=>x.id===id) : null;
    if (!e) return;
    const alts = (e.alternatives||[]).map(aid=>{
      const a = EXERCISES.find(x=>x.id===aid);
      return a ? `<div class="list-item" onclick="UI.closeModal();EXERCISES_VIEW._open('${a.id}')"><div class="li-main"><div class="li-title">${UI.esc(a.nameFr)}</div><div class="li-sub">${UI.esc(a.muscle)}</div></div></div>` : '';
    }).join('');
    const last = SESSIONS.lastForExercise(id);
    const prs = FIT.computePRs()[id];
    const html = `
      <div class="text-muted text-sm">${UI.esc(e.nameEn||'')}</div>
      <div class="row mt-1" style="flex-wrap:wrap;gap:4px">
        <span class="badge orange">${UI.esc(e.muscle)}</span>
        ${(e.secondary||[]).map(s=>`<span class="badge">${UI.esc(s)}</span>`).join('')}
        <span class="badge outline">${UI.esc(e.equipment)}</span>
        <span class="badge outline">${UI.esc(e.type)}</span>
        <span class="badge outline">${UI.esc(e.level)}</span>
      </div>
      ${e.tips && e.tips.length ? `<h3 class="mt-2">Conseils de forme</h3><ul>${e.tips.map(t=>`<li>${UI.esc(t)}</li>`).join('')}</ul>` : ''}
      ${prs ? `<h3 class="mt-2">Tes records</h3>
        <div class="row" style="gap:10px;flex-wrap:wrap">
          <span class="badge green">1RM ~${prs.best1RM} kg</span>
          <span class="badge blue">Max ${prs.maxWeight} kg</span>
          <span class="badge">Vol max ${prs.bestVolume} kg</span>
        </div>` : ''}
      ${last ? `<h3 class="mt-2">Dernière séance</h3>
        <p class="text-sm text-muted">${UI.fmtDateFull(last.session.startedAt)}</p>
        ${last.ex.sets.filter(s=>s.done).map((s,i)=>`<div class="text-sm">S${i+1} : ${s.weight}kg × ${s.reps} · RPE ${s.rpe}</div>`).join('')}` : ''}
      ${alts ? `<h3 class="mt-2">Alternatives</h3>${alts}` : ''}
    `;
    UI.modal(e.nameFr, html);
  }
};

if (typeof window !== 'undefined') window.EXERCISES_VIEW = EXERCISES_VIEW;
