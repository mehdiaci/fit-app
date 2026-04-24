/* FitTrack — Vue du programme : lister les 78 séances par semaine, détail */

const PROGRAM_VIEW = {
  _openWeek: null,

  render(){
    const profile = FIT.getProfile();
    const program = (typeof PROGRAM !== 'undefined') ? PROGRAM : [];
    const completed = new Set(FIT.getSessions().filter(s=>s.programWeek).map(s=>s.programWeek+'-'+s.programDay));
    let html = '';

    html += `<div class="card">
      <h2>Programme PPL — 26 semaines</h2>
      <p class="text-muted text-sm">${program.length} séances · 4 phases · deloads toutes les 4 sem.</p>
      <div class="row" style="flex-wrap:wrap;gap:4px;margin-top:8px">
        <span class="badge">Accumulation S1-8</span>
        <span class="badge blue">Intensification S9-16</span>
        <span class="badge green">Force S17-22</span>
        <span class="badge orange">Test S23-26</span>
      </div>
    </div>`;

    // Group par semaine
    const byWeek = {};
    for (const s of program) {
      if (!byWeek[s.week]) byWeek[s.week]=[];
      byWeek[s.week].push(s);
    }
    const weeks = Object.keys(byWeek).map(Number).sort((a,b)=>a-b);

    for (const w of weeks) {
      const ws = byWeek[w];
      const isDeload = ws.some(s=>s.isDeload);
      const done = ws.filter(s=>completed.has(s.week+'-'+s.day)).length;
      const open = this._openWeek === w;
      html += `<div class="card" style="padding:12px">
        <div class="row between" style="cursor:pointer" onclick="PROGRAM_VIEW._toggleWeek(${w})">
          <div>
            <b>Semaine ${w}</b>
            ${isDeload?'<span class="badge green" style="margin-left:6px">DELOAD</span>':''}
            <div class="text-muted text-xs">${UI.esc(ws[0].phase||'')}</div>
          </div>
          <div class="text-right">
            <div class="badge ${done===3?'green':done?'orange':''}">${done}/3</div>
            <div class="text-xs text-muted mt-1">${open?'▲':'▼'}</div>
          </div>
        </div>`;
      if (open) {
        html += `<div class="mt-2">`;
        for (const s of ws){
          const isDone = completed.has(s.week+'-'+s.day);
          html += `<div class="list-item" onclick="PROGRAM_VIEW._openSession(${s.week},${s.day})">
            <div class="li-main">
              <div class="li-title">${isDone?'✓ ':''}${UI.esc(s.title)}</div>
              <div class="li-sub">${s.exercises.length} ex · ~${s.estimatedMinutes||60} min</div>
            </div>
            <div class="li-aside">
              ${profile.startDate && !isDone ? `<button class="btn btn-sm" onclick="event.stopPropagation();SESSIONS._start(${s.week},${s.day})">Go</button>` : ''}
            </div>
          </div>`;
        }
        html += `</div>`;
      }
      html += `</div>`;
    }
    return html;
  },

  _toggleWeek(w){
    this._openWeek = (this._openWeek === w) ? null : w;
    app.rerender();
  },

  _openSession(week, day){
    const s = (typeof PROGRAM_INDEX !== 'undefined') ? PROGRAM_INDEX[week+'-'+day] : null;
    if (!s) return;
    const fmtEx = arr => (arr||[]).map(e=>{
      const info = (typeof EXERCISES !== 'undefined') ? EXERCISES.find(x=>x.id===e.exerciseId) : null;
      const name = info?info.nameFr:e.exerciseId;
      return `<div class="list-item"><div class="li-main">
        <div class="li-title">${UI.esc(name)}</div>
        <div class="li-sub">${UI.esc(e.sets||'?')}× ${UI.esc(e.reps||'')} · RPE ${UI.esc(e.rpe||'')}</div>
        ${e.note?`<div class="text-xs text-muted mt-1">${UI.esc(e.note)}</div>`:''}
      </div></div>`;
    }).join('');
    const html = `
      <p class="text-muted text-sm">S${s.week} · J${s.day} · ${UI.esc(s.phase||'')}${s.isDeload?' · DELOAD':''}</p>
      <p class="text-sm">${UI.esc(s.focus||'')}</p>
      <p class="text-xs text-muted">Durée ~${s.estimatedMinutes||60} min · Repos ${s.restSeconds||90}s</p>
      ${s.warmup?`<p class="text-xs mt-2"><b>Échauffement :</b> ${s.warmup.map(UI.esc).join(' · ')}</p>`:''}
      <h3 class="mt-2">Exercices principaux</h3>${fmtEx(s.exercises)}
      ${s.accessories&&s.accessories.length?`<h3 class="mt-2">Accessoires</h3>${fmtEx(s.accessories)}`:''}
      ${s.finisher&&s.finisher.length?`<h3 class="mt-2">Finisher</h3>${fmtEx(s.finisher)}`:''}
      <button class="btn btn-block mt-3" onclick="UI.closeModal();SESSIONS._start(${s.week},${s.day})">Démarrer cette séance</button>`;
    UI.modal(s.title, html);
  }
};

if (typeof window !== 'undefined') window.PROGRAM_VIEW = PROGRAM_VIEW;
