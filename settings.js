/* FitTrack — Paramètres, profil, export/import, reset */

const SETTINGS = {

  renderMore(){
    const s = FIT.getSettings();
    const p = FIT.getProfile();
    const targets = FIT.computeMacroTargets(p);
    const tdee = FIT.computeTDEE(p);
    let html = '';

    html += `<div class="card">
      <h2>Profil</h2>
      <div class="row between"><span>Poids</span><b>${p.weightKg} kg</b></div>
      <div class="row between"><span>Taille</span><b>${p.heightCm} cm</b></div>
      <div class="row between"><span>Âge</span><b>${p.age} ans</b></div>
      <div class="row between"><span>Graisse estimée</span><b>${p.bodyFatPct}%</b></div>
      <div class="row between"><span>TDEE (Mifflin × activité)</span><b>${tdee} kcal</b></div>
      <div class="row between"><span>Cible quotidienne</span><b>${targets.kcal} kcal</b></div>
      <div class="row between"><span>Début programme</span><b>${p.startDate?UI.fmtDate(p.startDate):'Non défini'}</b></div>
      <button class="btn btn-block mt-2" onclick="app.go('#/profile')">Modifier le profil</button>
    </div>`;

    html += `<div class="card">
      <h2>Navigation rapide</h2>
      <div class="list-item" onclick="app.go('#/program')"><div class="li-main"><div class="li-title">📆 Programme</div><div class="li-sub">78 séances PPL</div></div></div>
      <div class="list-item" onclick="app.go('#/exercises')"><div class="li-main"><div class="li-title">💪 Catalogue exercices</div><div class="li-sub">${(typeof EXERCISES!=='undefined'?EXERCISES.length:0)} exercices</div></div></div>
      <div class="list-item" onclick="app.go('#/settings')"><div class="li-main"><div class="li-title">⚙️ Paramètres</div></div></div>
    </div>`;

    html += `<div class="card">
      <h3>Raccourcis</h3>
      <div class="row between"><span>Mode sombre</span>
        <label class="row" style="gap:6px"><input type="checkbox" ${s.theme==='dark'?'checked':''} onchange="SETTINGS._setTheme(this.checked?'dark':'light')"> <span>${s.theme==='dark'?'ON':'OFF'}</span></label>
      </div>
      <div class="row between mt-1"><span>Son du timer</span>
        <label><input type="checkbox" ${s.soundOn?'checked':''} onchange="SETTINGS._setSetting('soundOn',this.checked)"></label>
      </div>
      <div class="row between mt-1"><span>Vibration</span>
        <label><input type="checkbox" ${s.vibrateOn?'checked':''} onchange="SETTINGS._setSetting('vibrateOn',this.checked)"></label>
      </div>
    </div>`;

    return html;
  },

  renderSettings(){
    const s = FIT.getSettings();
    return `
      <div class="card">
        <h2>Paramètres</h2>
        <div class="field">
          <label>Thème</label>
          <select onchange="SETTINGS._setTheme(this.value)">
            <option value="dark" ${s.theme==='dark'?'selected':''}>Sombre</option>
            <option value="light" ${s.theme==='light'?'selected':''}>Clair</option>
          </select>
        </div>
        <div class="field">
          <label>Unités</label>
          <select onchange="SETTINGS._setSetting('units',this.value)">
            <option value="kg" ${s.units==='kg'?'selected':''}>Kilogrammes (kg)</option>
            <option value="lb" ${s.units==='lb'?'selected':''}>Livres (lb)</option>
          </select>
        </div>
        <div class="field">
          <label>Temps de repos par défaut</label>
          <select onchange="SETTINGS._setSetting('defaultRestSec',Number(this.value))">
            <option value="60" ${s.defaultRestSec===60?'selected':''}>60 s</option>
            <option value="90" ${s.defaultRestSec===90?'selected':''}>90 s</option>
            <option value="120" ${s.defaultRestSec===120?'selected':''}>120 s</option>
            <option value="180" ${s.defaultRestSec===180?'selected':''}>180 s</option>
          </select>
        </div>
        <div class="row between mt-2"><span>Son du timer</span>
          <label><input type="checkbox" ${s.soundOn?'checked':''} onchange="SETTINGS._setSetting('soundOn',this.checked)"></label>
        </div>
        <div class="row between mt-2"><span>Vibration (mobile)</span>
          <label><input type="checkbox" ${s.vibrateOn?'checked':''} onchange="SETTINGS._setSetting('vibrateOn',this.checked)"></label>
        </div>
      </div>

      <div class="card">
        <h2>Sauvegarde</h2>
        <button class="btn btn-blue" onclick="SETTINGS._exportData()">💾 Exporter JSON</button>
        <label class="btn btn-secondary mt-2" style="display:inline-flex;cursor:pointer">
          📥 Importer JSON
          <input type="file" accept=".json,application/json" style="display:none" onchange="SETTINGS._importData(event)">
        </label>
      </div>

      <div class="card" style="border-color:var(--red)">
        <h2>Zone dangereuse</h2>
        <button class="btn btn-red" onclick="SETTINGS._resetAll()">Tout effacer</button>
      </div>
    `;
  },

  renderProfile(){
    const p = FIT.getProfile();
    return `
      <div class="card">
        <h2>Mon profil</h2>
        <div class="field-row">
          <div class="field"><label>Sexe</label>
            <select id="pf-sex">
              <option value="male" ${p.sex==='male'?'selected':''}>Homme</option>
              <option value="female" ${p.sex==='female'?'selected':''}>Femme</option>
            </select>
          </div>
          <div class="field"><label>Âge</label><input type="number" id="pf-age" value="${p.age}" inputmode="numeric"></div>
        </div>
        <div class="field-row">
          <div class="field"><label>Taille (cm)</label><input type="number" id="pf-h" value="${p.heightCm}" inputmode="numeric"></div>
          <div class="field"><label>Poids (kg)</label><input type="number" id="pf-w" step="0.1" value="${p.weightKg}" inputmode="decimal"></div>
        </div>
        <div class="field-row">
          <div class="field"><label>% graisse</label><input type="number" id="pf-bf" step="0.1" value="${p.bodyFatPct}" inputmode="decimal"></div>
          <div class="field"><label>% muscle</label><input type="number" id="pf-mu" step="0.1" value="${p.musclePct||''}" inputmode="decimal"></div>
        </div>
        <div class="field"><label>Niveau d'activité hors salle</label>
          <select id="pf-act">
            <option value="sedentary" ${p.activity==='sedentary'?'selected':''}>Sédentaire (travail bureau)</option>
            <option value="light" ${p.activity==='light'?'selected':''}>Léger (commercial terrain)</option>
            <option value="moderate" ${p.activity==='moderate'?'selected':''}>Modéré</option>
            <option value="active" ${p.activity==='active'?'selected':''}>Actif</option>
            <option value="very" ${p.activity==='very'?'selected':''}>Très actif</option>
          </select>
        </div>
        <div class="field-row">
          <div class="field"><label>Poids cible (kg)</label><input type="number" id="pf-gw" step="0.1" value="${p.goalWeightKg}" inputmode="decimal"></div>
          <div class="field"><label>% graisse cible</label><input type="number" id="pf-gbf" step="0.1" value="${p.goalBodyFatPct}" inputmode="decimal"></div>
        </div>
        <div class="field">
          <label>Jour J1 du programme (S1J1)</label>
          <input type="date" id="pf-start" value="${p.startDate||''}">
          <p class="text-xs text-muted mt-1">Si vide, tu pourras démarrer depuis l'onglet Séance.</p>
        </div>
        <button class="btn btn-block" onclick="SETTINGS._saveProfile()">Enregistrer</button>
      </div>
    `;
  },

  _saveProfile(){
    const g = id => document.getElementById(id);
    const p = FIT.getProfile();
    p.sex = g('pf-sex').value;
    p.age = Number(g('pf-age').value)||p.age;
    p.heightCm = Number(g('pf-h').value)||p.heightCm;
    p.weightKg = Number(g('pf-w').value)||p.weightKg;
    p.bodyFatPct = Number(g('pf-bf').value)||p.bodyFatPct;
    p.musclePct = Number(g('pf-mu').value)||p.musclePct;
    p.activity = g('pf-act').value;
    p.goalWeightKg = Number(g('pf-gw').value)||p.goalWeightKg;
    p.goalBodyFatPct = Number(g('pf-gbf').value)||p.goalBodyFatPct;
    p.startDate = g('pf-start').value || null;
    if (!p.createdAt) p.createdAt = new Date().toISOString();
    FIT.saveProfile(p);
    UI.toast('Profil enregistré ✓','ok');
    app.go('#/dashboard');
  },

  _setSetting(key, val){
    const s = FIT.getSettings();
    s[key] = val;
    FIT.saveSettings(s);
    UI.toast('Préférence enregistrée','info');
  },
  _setTheme(t){
    const s = FIT.getSettings();
    s.theme = t;
    FIT.saveSettings(s);
    document.body.classList.toggle('light', t === 'light');
    app.rerender();
  },

  _exportData(){
    const data = FIT.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fittrack-backup-${FIT.today()}.json`;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
    UI.toast('Export téléchargé','ok');
  },
  _importData(ev){
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        UI.confirm('Importer cette sauvegarde ?', 'Les données actuelles seront écrasées.', ()=>{
          FIT.importAll(data);
          UI.toast('Import réussi ✓','ok');
          app.rerender();
        }, 'Importer');
      } catch(e) {
        UI.toast('Fichier invalide','err');
      }
    };
    r.readAsText(file);
  },
  _resetAll(){
    UI.confirm('Tout effacer ?', 'TOUTES les données (séances, nutrition, mesures, photos, profil) seront supprimées. Irréversible.', ()=>{
      FIT.resetAll();
      UI.toast('Données effacées','info');
      setTimeout(()=>location.reload(), 500);
    }, 'Tout effacer');
  }
};

if (typeof window !== 'undefined') window.SETTINGS = SETTINGS;
