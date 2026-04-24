/* FitTrack — Nutrition : saisie repas, macros, progression journalière, quick add */

const NUTRITION = {
  _viewDate: null,
  _catFilter: 'all',
  _search: '',

  foodById(id){ return (typeof FOODS !== 'undefined') ? FOODS.find(f=>f.id===id) : null; },

  computeEntry(food, qty, unit){
    // Scale based on serving
    const ratio = qty / (food.serving || 100);
    return {
      foodId: food.id,
      name: food.nameFr,
      qty,
      unit: unit || food.unit,
      kcal: Math.round(food.kcal * ratio),
      p: Math.round(food.protein * ratio * 10)/10,
      c: Math.round(food.carbs * ratio * 10)/10,
      f: Math.round(food.fat * ratio * 10)/10,
      ts: Date.now()
    };
  },

  render(){
    this._viewDate = this._viewDate || FIT.today();
    const profile = FIT.getProfile();
    const targets = FIT.computeMacroTargets(profile);
    const day = FIT.getNutrition().days[this._viewDate] || { entries: [] };
    const totals = FIT.dayMacros(this._viewDate);

    let html = `<div class="card">
      <div class="row between">
        <button class="icon-btn" onclick="NUTRITION._shiftDay(-1)">‹</button>
        <div class="text-center grow">
          <b>${UI.fmtDateFull(this._viewDate)}</b>
          <div class="text-muted text-xs">Cible : ${targets.kcal} kcal · P ${targets.protein}g · L ${targets.fat}g · G ${targets.carbs}g</div>
        </div>
        <button class="icon-btn" onclick="NUTRITION._shiftDay(1)" ${this._viewDate>=FIT.today()?'disabled':''}>›</button>
      </div>
    </div>`;

    // Progress bars
    const pct = (v,t)=>Math.min(100, Math.round((v/Math.max(1,t))*100));
    const over = (v,t)=>v>t;
    html += `<div class="card">
      <div class="row between"><b>Calories</b><span>${totals.kcal} / ${targets.kcal} kcal</span></div>
      <div class="progress thick mt-1"><div class="bar ${over(totals.kcal,targets.kcal)?'over':''}" style="width:${pct(totals.kcal,targets.kcal)}%"></div><div class="txt">${pct(totals.kcal,targets.kcal)}%</div></div>
      <div class="text-xs text-muted mt-1">Reste : ${Math.max(0,targets.kcal-totals.kcal)} kcal</div>

      <div class="stats-grid mt-2">
        <div class="stat">
          <div class="v">${totals.p}g</div><div class="l">Protéines / ${targets.protein}g</div>
          <div class="progress mt-1"><div class="bar ${over(totals.p,targets.protein)?'over':'blue'}" style="width:${pct(totals.p,targets.protein)}%;background:var(--blue)"></div></div>
        </div>
        <div class="stat">
          <div class="v">${totals.c}g</div><div class="l">Glucides / ${targets.carbs}g</div>
          <div class="progress mt-1"><div class="bar ${over(totals.c,targets.carbs)?'over':''}" style="width:${pct(totals.c,targets.carbs)}%"></div></div>
        </div>
        <div class="stat">
          <div class="v">${totals.f}g</div><div class="l">Lipides / ${targets.fat}g</div>
          <div class="progress mt-1"><div class="bar ${over(totals.f,targets.fat)?'over':'green'}" style="width:${pct(totals.f,targets.fat)}%;background:var(--green)"></div></div>
        </div>
        <div class="stat">
          <div class="v">${day.entries.length}</div><div class="l">entrées</div>
        </div>
      </div>
    </div>`;

    html += `<div class="btn-row">
      <button class="btn btn-sm" onclick="NUTRITION._openAdd()">+ Ajouter aliment</button>
      <button class="btn btn-sm btn-secondary" onclick="NUTRITION._openQuick()">Quick add (kcal)</button>
    </div>`;

    // Favorites
    const favs = FIT.getNutrition().favorites || [];
    if (favs.length){
      html += `<div class="card"><h3>★ Favoris</h3>`;
      favs.slice(0,8).forEach(id=>{
        const f = this.foodById(id);
        if (!f) return;
        html += `<div class="list-item" onclick="NUTRITION._quickAddFav('${f.id}')">
          <div class="li-main"><div class="li-title">${UI.esc(f.nameFr)}</div>
          <div class="li-sub">${f.kcal} kcal / ${f.serving}${f.unit}</div></div>
          <div class="li-aside">+ ${f.serving}${f.unit}</div>
        </div>`;
      });
      html += `</div>`;
    }

    // Today entries
    html += `<div class="card"><h3>Entrées du jour</h3>`;
    if (!day.entries.length) {
      html += `<div class="empty text-muted"><div class="big">🍽️</div>Aucune entrée</div>`;
    } else {
      day.entries.slice().reverse().forEach(e=>{
        html += `<div class="list-item">
          <div class="li-main"><div class="li-title">${UI.esc(e.name)}</div>
            <div class="li-sub">${e.qty}${e.unit||'g'} · ${e.kcal} kcal · P${e.p}·G${e.c}·L${e.f}</div></div>
          <button class="icon-btn" onclick="NUTRITION._deleteEntry(${e.ts})">✕</button>
        </div>`;
      });
    }
    html += `</div>`;
    return html;
  },

  _shiftDay(d){
    const dt = new Date(this._viewDate);
    dt.setDate(dt.getDate()+d);
    this._viewDate = FIT.formatDate(dt);
    app.rerender();
  },

  _openAdd(){
    this._search='';
    this._catFilter='all';
    this._renderAddModal();
  },
  _renderAddModal(){
    const foods = (typeof FOODS !== 'undefined') ? FOODS : [];
    const cats = ['all','protein','carb','fat','veggie','fruit','dairy','drink','snack','meal','supplement'];
    const catLabels = {all:'Tous',protein:'Prot',carb:'Gluc',fat:'Lip',veggie:'Lég',fruit:'Fruits',dairy:'Lait',drink:'Boiss',snack:'Snack',meal:'Repas',supplement:'Suppl'};
    const favs = new Set(FIT.getNutrition().favorites||[]);
    let list = foods.filter(f=>this._catFilter==='all' || f.category===this._catFilter);
    if (this._search) {
      const q = this._search.toLowerCase();
      list = list.filter(f=>f.nameFr.toLowerCase().includes(q));
    }
    list = list.slice(0, 50);

    const chips = cats.map(c=>`<button class="chip ${this._catFilter===c?'active':''}" onclick="NUTRITION._filterCat('${c}')">${catLabels[c]}</button>`).join('');
    const items = list.map(f=>`<div class="list-item" onclick="NUTRITION._pickFood('${f.id}')">
      <div class="li-main"><div class="li-title">${UI.esc(f.nameFr)} ${favs.has(f.id)?'<span class="badge orange">★</span>':''}</div>
      <div class="li-sub">${f.kcal} kcal · P${f.protein}·G${f.carbs}·L${f.fat} / ${f.serving}${f.unit}</div></div>
    </div>`).join('') || '<p class="empty">Aucun résultat</p>';

    const html = `
      <input type="search" id="nut-search" placeholder="Rechercher un aliment..." value="${UI.esc(this._search)}" autofocus>
      <div class="mt-1" style="overflow-x:auto;white-space:nowrap;padding-bottom:4px">${chips}</div>
      <div class="mt-2" style="max-height:55vh;overflow-y:auto">${items}</div>`;
    UI.modal('Ajouter un aliment', html);
    const sr = document.getElementById('nut-search');
    if (sr) sr.oninput = e => { this._search = e.target.value; this._renderAddModal(); setTimeout(()=>{const n=document.getElementById('nut-search'); if(n){n.focus();n.setSelectionRange(this._search.length,this._search.length);}},10); };
  },
  _filterCat(c){ this._catFilter = c; this._renderAddModal(); },
  _pickFood(id){
    const f = this.foodById(id);
    if (!f) return;
    const favs = FIT.getNutrition().favorites||[];
    const isFav = favs.includes(id);
    const html = `
      <p><b>${UI.esc(f.nameFr)}</b><br><span class="text-muted text-sm">${f.kcal} kcal · P${f.protein}·G${f.carbs}·L${f.fat} / ${f.serving}${f.unit}</span></p>
      <div class="field">
        <label>Quantité (${f.unit})</label>
        <input type="number" step="any" id="nut-qty" value="${f.serving}" inputmode="decimal">
      </div>
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" onclick="NUTRITION._toggleFav('${id}')">${isFav?'★ Favori':'☆ Favori'}</button>
      </div>
      <button class="btn btn-block mt-2" onclick="NUTRITION._confirmAdd('${id}')">Ajouter</button>`;
    UI.modal(f.nameFr, html);
    setTimeout(()=>{ const q=document.getElementById('nut-qty'); if(q){q.focus();q.select();} },50);
  },
  _toggleFav(id){
    FIT.toggleFavorite(id);
    UI.toast('Favori mis à jour', 'info');
    this._pickFood(id); // refresh modal
  },
  _confirmAdd(id){
    const f = this.foodById(id);
    const qty = Number(document.getElementById('nut-qty').value);
    if (!qty || qty <= 0) { UI.toast('Quantité invalide','err'); return; }
    const entry = this.computeEntry(f, qty);
    FIT.addMealEntry(this._viewDate, entry);
    UI.closeModal();
    UI.toast(`+${entry.kcal} kcal ✓`, 'ok');
    app.rerender();
  },
  _quickAddFav(id){
    const f = this.foodById(id); if (!f) return;
    const entry = this.computeEntry(f, f.serving);
    FIT.addMealEntry(this._viewDate, entry);
    UI.toast(`+${entry.kcal} kcal ✓`, 'ok');
    app.rerender();
  },

  _openQuick(){
    const html = `
      <p class="text-muted text-sm">Ajoute vite des calories sans détailler (ex. repas estimé).</p>
      <div class="field"><label>Nom</label><input id="qk-name" placeholder="Ex : déjeuner au resto"></div>
      <div class="field-row">
        <div class="field"><label>Kcal</label><input type="number" id="qk-kcal" value="500" inputmode="numeric"></div>
        <div class="field"><label>Prot (g)</label><input type="number" id="qk-p" value="25" inputmode="numeric"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Gluc (g)</label><input type="number" id="qk-c" value="50" inputmode="numeric"></div>
        <div class="field"><label>Lip (g)</label><input type="number" id="qk-f" value="20" inputmode="numeric"></div>
      </div>
      <button class="btn btn-block" onclick="NUTRITION._confirmQuick()">Ajouter</button>`;
    UI.modal('Quick add', html);
  },
  _confirmQuick(){
    const name = document.getElementById('qk-name').value || 'Repas libre';
    const kcal = Number(document.getElementById('qk-kcal').value)||0;
    const p = Number(document.getElementById('qk-p').value)||0;
    const c = Number(document.getElementById('qk-c').value)||0;
    const f = Number(document.getElementById('qk-f').value)||0;
    if (!kcal) { UI.toast('Kcal requis','err'); return; }
    FIT.addMealEntry(this._viewDate, { foodId:null, name, qty:1, unit:'portion', kcal, p, c, f, ts:Date.now() });
    UI.closeModal();
    UI.toast('Ajouté ✓','ok');
    app.rerender();
  },

  _deleteEntry(ts){
    FIT.removeMealEntry(this._viewDate, ts);
    app.rerender();
  }
};

if (typeof window !== 'undefined') window.NUTRITION = NUTRITION;
