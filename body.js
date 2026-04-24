/* FitTrack — Mensurations & photos */

const BODY = {

  render(){
    const profile = FIT.getProfile();
    const list = FIT.getMeasures();
    const last = list[list.length-1];
    const first = list[0];
    const goalW = profile.goalWeightKg || 84;
    let html = '';

    html += `<div class="card accent">
      <h2>Ton état corporel</h2>
      ${last ? `
        <div class="stats-grid">
          <div class="stat"><div class="v">${last.weightKg||'—'}</div><div class="l">kg</div></div>
          <div class="stat blue"><div class="v">${last.bodyFatPct!=null?last.bodyFatPct+'%':'—'}</div><div class="l">graisse</div></div>
          <div class="stat"><div class="v">${last.waist||'—'}</div><div class="l">cm taille</div></div>
          <div class="stat"><div class="v">${last.arm||'—'}</div><div class="l">cm bras</div></div>
        </div>
        <p class="text-xs text-muted mt-1">Dernière mesure : ${UI.fmtDateFull(last.date)}</p>
      ` : `<p class="text-muted">Aucune mesure. Enregistre la première !</p>`}
      <button class="btn btn-block mt-2" onclick="BODY._openAdd()">+ Nouvelle mesure</button>
    </div>`;

    if (first && last && first !== last){
      const dw = (last.weightKg - first.weightKg).toFixed(1);
      const dbf = (last.bodyFatPct!=null && first.bodyFatPct!=null) ? (last.bodyFatPct - first.bodyFatPct).toFixed(1) : null;
      html += `<div class="card">
        <h3>Progression depuis le début</h3>
        <div class="stats-grid">
          <div class="stat ${dw<=0?'green':'red'}"><div class="v">${dw>0?'+':''}${dw}</div><div class="l">kg</div></div>
          ${dbf!=null?`<div class="stat ${dbf<=0?'green':'red'}"><div class="v">${dbf>0?'+':''}${dbf}%</div><div class="l">graisse</div></div>`:''}
          <div class="stat"><div class="v">${(profile.weightKg - goalW).toFixed(1)}</div><div class="l">kg à perdre</div></div>
        </div>
      </div>`;
    }

    // Graphique poids
    if (list.length >= 2) {
      const pts = list.map((m,i)=>({x:i, y:m.weightKg, label:UI.fmtDate(m.date)}));
      html += `<div class="card">
        <h3>Évolution du poids</h3>
        ${UI.lineChart(pts, {label:'Poids (kg)'})}
      </div>`;
      if (list.filter(m=>m.bodyFatPct!=null).length >= 2) {
        const pts2 = list.filter(m=>m.bodyFatPct!=null).map((m,i)=>({x:i, y:m.bodyFatPct}));
        html += `<div class="card"><h3>Évolution % graisse</h3>${UI.lineChart(pts2, {label:'% graisse'})}</div>`;
      }
    }

    // Historique
    if (list.length){
      html += `<div class="card"><h3>Historique</h3>`;
      list.slice().reverse().forEach(m=>{
        html += `<div class="list-item" onclick="BODY._viewDetail(${m.ts})">
          <div class="li-main"><div class="li-title">${UI.fmtDateFull(m.date)}</div>
          <div class="li-sub">${m.weightKg}kg${m.bodyFatPct!=null?' · '+m.bodyFatPct+'%':''}${m.waist?' · t:'+m.waist+'cm':''}</div></div>
          <button class="icon-btn" onclick="event.stopPropagation();BODY._delete(${m.ts})">✕</button>
        </div>`;
      });
      html += `</div>`;
    }

    // Photos
    const photos = FIT.getPhotos();
    html += `<div class="card">
      <h3>Photos de progression</h3>
      <p class="text-muted text-xs mb-2">Stockées localement uniquement</p>
      <label class="btn btn-secondary btn-sm" style="display:inline-block;cursor:pointer">
        📷 Ajouter une photo
        <input type="file" accept="image/*" style="display:none" onchange="BODY._onPhoto(event)">
      </label>`;
    if (photos.length){
      html += `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px">`;
      photos.slice(0, 12).forEach(p=>{
        html += `<div style="position:relative;aspect-ratio:1/1;border-radius:8px;overflow:hidden;background:var(--bg-3)">
          <img src="${p.data}" style="width:100%;height:100%;object-fit:cover" alt="progress" onclick="BODY._viewPhoto(${p.ts})">
          <div style="position:absolute;top:0;right:0"><button class="icon-btn" style="width:26px;height:26px;font-size:12px" onclick="BODY._deletePhoto(${p.ts})">×</button></div>
          <div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 4px">${UI.fmtDate(p.date)}</div>
        </div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;

    // Alerte pas de saisie depuis 7j
    if (last) {
      const age = (Date.now() - new Date(last.date))/86400000;
      if (age > 7) {
        html = `<div class="card" style="border-color:var(--yellow);border-width:1px 1px 3px 1px">
          <b>⚠ Pas de mesure depuis ${Math.floor(age)} jours</b>
          <p class="text-muted text-sm">Ajoute-en une pour suivre ta progression.</p>
        </div>` + html;
      }
    }
    return html;
  },

  _openAdd(){
    const profile = FIT.getProfile();
    const last = FIT.getMeasures().slice(-1)[0] || {};
    const html = `
      <div class="field"><label>Date</label>
        <input type="date" id="m-date" value="${FIT.today()}"></div>
      <div class="field-row">
        <div class="field"><label>Poids (kg)</label><input type="number" id="m-w" step="0.1" value="${last.weightKg||profile.weightKg||''}" inputmode="decimal"></div>
        <div class="field"><label>Tour de taille (cm)</label><input type="number" id="m-waist" step="0.5" value="${last.waist||''}" inputmode="decimal"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Tour de cou (cm)</label><input type="number" id="m-neck" step="0.5" value="${last.neck||''}" inputmode="decimal"></div>
        <div class="field"><label>Tour de bras (cm)</label><input type="number" id="m-arm" step="0.5" value="${last.arm||''}" inputmode="decimal"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Tour de cuisse (cm)</label><input type="number" id="m-thigh" step="0.5" value="${last.thigh||''}" inputmode="decimal"></div>
        <div class="field"><label>Tour de poitrine (cm)</label><input type="number" id="m-chest" step="0.5" value="${last.chest||''}" inputmode="decimal"></div>
      </div>
      <p class="text-xs text-muted">Astuce : le % masse grasse sera calculé via formule Navy si taille + cou sont fournis.</p>
      <button class="btn btn-block mt-2" onclick="BODY._saveMeasure()">Enregistrer</button>`;
    UI.modal('Nouvelle mesure', html);
  },

  _saveMeasure(){
    const profile = FIT.getProfile();
    const d = document.getElementById('m-date').value;
    const w = Number(document.getElementById('m-w').value)||null;
    const waist = Number(document.getElementById('m-waist').value)||null;
    const neck = Number(document.getElementById('m-neck').value)||null;
    const arm = Number(document.getElementById('m-arm').value)||null;
    const thigh = Number(document.getElementById('m-thigh').value)||null;
    const chest = Number(document.getElementById('m-chest').value)||null;
    if (!w) { UI.toast('Poids requis','err'); return; }
    let bf = null;
    if (waist && neck && profile.heightCm) {
      bf = FIT.navyBodyFat(profile.sex, profile.heightCm, waist, neck);
    }
    FIT.addMeasure({ date:d, weightKg:w, waist, neck, arm, thigh, chest, bodyFatPct:bf, ts:Date.now() });
    // update profile weight
    profile.weightKg = w;
    if (bf!=null) profile.bodyFatPct = bf;
    FIT.saveProfile(profile);
    UI.closeModal();
    UI.toast('Mesure enregistrée ✓','ok');
    app.rerender();
  },

  _delete(ts){
    UI.confirm('Supprimer ?','Cette mesure sera perdue.',()=>{
      const list = FIT.getMeasures().filter(m=>m.ts!==ts);
      FIT.saveMeasures(list);
      app.rerender();
    },'Supprimer');
  },

  _viewDetail(ts){
    const m = FIT.getMeasures().find(x=>x.ts===ts);
    if (!m) return;
    const h = `
      <p><b>${UI.fmtDateFull(m.date)}</b></p>
      <table style="width:100%;font-size:14px"><tbody>
        <tr><td>Poids</td><td style="text-align:right"><b>${m.weightKg} kg</b></td></tr>
        ${m.bodyFatPct!=null?`<tr><td>% graisse (Navy)</td><td style="text-align:right"><b>${m.bodyFatPct}%</b></td></tr>`:''}
        ${m.waist?`<tr><td>Taille</td><td style="text-align:right">${m.waist} cm</td></tr>`:''}
        ${m.neck?`<tr><td>Cou</td><td style="text-align:right">${m.neck} cm</td></tr>`:''}
        ${m.arm?`<tr><td>Bras</td><td style="text-align:right">${m.arm} cm</td></tr>`:''}
        ${m.thigh?`<tr><td>Cuisse</td><td style="text-align:right">${m.thigh} cm</td></tr>`:''}
        ${m.chest?`<tr><td>Poitrine</td><td style="text-align:right">${m.chest} cm</td></tr>`:''}
      </tbody></table>`;
    UI.modal('Mesure', h);
  },

  _onPhoto(ev){
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      // Redimensionner via canvas pour économiser localStorage
      const img = new Image();
      img.onload = () => {
        const max = 600;
        const ratio = Math.min(max/img.width, max/img.height, 1);
        const cv = document.createElement('canvas');
        cv.width = img.width * ratio;
        cv.height = img.height * ratio;
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        const data = cv.toDataURL('image/jpeg', 0.7);
        try {
          FIT.addPhoto({ ts: Date.now(), date: FIT.today(), data });
          UI.toast('Photo ajoutée ✓','ok');
          app.rerender();
        } catch(e){
          UI.toast('Stockage plein','err');
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  },
  _viewPhoto(ts){
    const p = FIT.getPhotos().find(x=>x.ts===ts);
    if (!p) return;
    UI.modal('Photo — '+UI.fmtDateFull(p.date), `<img src="${p.data}" style="width:100%;border-radius:10px">`);
  },
  _deletePhoto(ts){
    UI.confirm('Supprimer la photo ?','Cette action est définitive.',()=>{
      FIT.removePhoto(ts);
      app.rerender();
    },'Supprimer');
  }
};

if (typeof window !== 'undefined') window.BODY = BODY;
