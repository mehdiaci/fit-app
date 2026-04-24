/* FitTrack — UI helpers : toasts, modals, thème, timer repos, escape/format */

const UI = {

  // ------- Toast -------
  toast(msg, type){
    const host = document.getElementById('toast-host');
    if (!host) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>t.remove(),200); }, 2400);
  },

  // ------- Modal -------
  modal(title, html, actions){
    const host = document.getElementById('modal-host');
    if (!host) return;
    host.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true">
        <div class="modal-title"><span>${this.esc(title)}</span><button class="close" aria-label="Fermer">×</button></div>
        <div class="modal-body">${html}</div>
        ${actions ? '<div class="modal-actions mt-3">'+actions+'</div>' : ''}
      </div>`;
    host.classList.add('open');
    const close = () => this.closeModal();
    host.querySelector('.close').onclick = close;
    host.onclick = (e) => { if (e.target === host) close(); };
    return host;
  },
  closeModal(){
    const host = document.getElementById('modal-host');
    if (host){ host.classList.remove('open'); host.innerHTML=''; host.onclick=null; }
  },

  confirm(title, msg, onYes, yesLabel){
    const html = `<p>${this.esc(msg)}</p>`;
    const actions = `
      <div class="btn-row">
        <button class="btn btn-secondary" data-act="no">Annuler</button>
        <button class="btn btn-red" data-act="yes">${this.esc(yesLabel||'Confirmer')}</button>
      </div>`;
    this.modal(title, html, actions);
    const host = document.getElementById('modal-host');
    host.querySelector('[data-act=no]').onclick = ()=>this.closeModal();
    host.querySelector('[data-act=yes]').onclick = ()=>{ this.closeModal(); onYes && onYes(); };
  },

  // ------- Theme -------
  initTheme(){
    const apply = () => {
      const s = FIT.getSettings();
      document.body.classList.toggle('light', s.theme === 'light');
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', apply);
    } else apply();
    const btn = document.getElementById('btn-theme');
    if (btn) btn.onclick = () => this.toggleTheme();
  },
  toggleTheme(){
    const s = FIT.getSettings();
    s.theme = (s.theme === 'dark') ? 'light' : 'dark';
    FIT.saveSettings(s);
    document.body.classList.toggle('light', s.theme === 'light');
    this.toast('Thème : ' + (s.theme === 'dark' ? 'sombre' : 'clair'), 'info');
  },

  // ------- Rest Timer -------
  _restInterval: null,
  _restEndAt: 0,
  startRestTimer(sec){
    this.stopRestTimer();
    this._restEndAt = Date.now() + sec*1000;
    const host = document.body;
    let el = document.getElementById('rest-timer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'rest-timer';
      el.className = 'rest-timer';
      host.appendChild(el);
    }
    const paint = () => {
      const remain = Math.round((this._restEndAt - Date.now())/1000);
      if (remain <= 0) {
        el.classList.add('over');
        el.innerHTML = `<span>✔ Repos écoulé — GO</span><button class="btn btn-sm btn-secondary" id="rt-close">×</button>`;
        el.querySelector('#rt-close').onclick = ()=>this.stopRestTimer();
        this._notifyRestDone();
        clearInterval(this._restInterval);
        setTimeout(()=>this.stopRestTimer(), 8000);
        return;
      }
      const m = Math.floor(remain/60), s = String(remain%60).padStart(2,'0');
      el.innerHTML = `
        <span>⏱ Repos</span>
        <span class="rt-time">${m}:${s}</span>
        <span class="row" style="gap:6px">
          <button class="btn btn-sm btn-secondary" id="rt-add">+30s</button>
          <button class="btn btn-sm btn-secondary" id="rt-skip">Skip</button>
        </span>`;
      el.querySelector('#rt-add').onclick = ()=>{ this._restEndAt += 30000; };
      el.querySelector('#rt-skip').onclick = ()=>this.stopRestTimer();
    };
    paint();
    this._restInterval = setInterval(paint, 500);
  },
  stopRestTimer(){
    if (this._restInterval){ clearInterval(this._restInterval); this._restInterval=null; }
    const el = document.getElementById('rest-timer');
    if (el) el.remove();
  },
  _notifyRestDone(){
    const s = FIT.getSettings();
    if (s.soundOn) {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(.0001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(.2, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + 0.5);
        o.start(); o.stop(ctx.currentTime + 0.5);
      } catch(e){}
    }
    if (s.vibrateOn && navigator.vibrate) navigator.vibrate([150,80,150]);
  },

  // ------- Helpers -------
  esc(s){
    if (s == null) return '';
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },
  fmtDuration(sec){
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec/3600), m = Math.floor((sec%3600)/60), s = sec%60;
    if (h) return `${h}h${String(m).padStart(2,'0')}`;
    return `${m}:${String(s).padStart(2,'0')}`;
  },
  fmtDate(iso){
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('fr-FR', { day:'2-digit', month:'short' });
  },
  fmtDateFull(iso){
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('fr-FR', { weekday:'short', day:'2-digit', month:'long', year:'numeric' });
  },

  // Mini chart SVG (line). points = [{x,y}], w/h viewport
  lineChart(data, opts){
    opts = opts || {};
    if (!data || !data.length) return '<div class="chart empty text-muted">Pas de données</div>';
    const w=320, h=160, pad=20;
    const xs = data.map((d,i)=>d.x!=null?d.x:i);
    const ys = data.map(d=>d.y);
    const xmin=Math.min(...xs), xmax=Math.max(...xs);
    let ymin=Math.min(...ys), ymax=Math.max(...ys);
    if (ymin===ymax){ ymin-=1; ymax+=1; }
    const rx = xmax===xmin ? (()=>pad) : (v=>pad + (v-xmin)/(xmax-xmin) * (w-2*pad));
    const ry = v => h-pad - (v-ymin)/(ymax-ymin) * (h-2*pad);
    const pts = data.map((d,i)=>`${rx(xs[i])},${ry(ys[i])}`).join(' ');
    const area = `${rx(xs[0])},${h-pad} ${pts} ${rx(xs[xs.length-1])},${h-pad}`;
    return `<div class="chart"><svg viewBox="0 0 ${w} ${h}">
      <line x1="${pad}" y1="${h-pad}" x2="${w-pad}" y2="${h-pad}" class="chart-axis"/>
      <polygon points="${area}" class="chart-fill"/>
      <polyline points="${pts}" class="chart-line"/>
      <text x="${pad}" y="${pad-4}" class="chart-text">${opts.label||''}</text>
      <text x="${pad}" y="${h-4}" class="chart-text">${ymin.toFixed(1)}</text>
      <text x="${pad}" y="${pad+8}" class="chart-text">${ymax.toFixed(1)}</text>
    </svg></div>`;
  },

  barChart(data, opts){
    opts = opts || {};
    if (!data || !data.length) return '<div class="chart empty text-muted">Pas de données</div>';
    const w=320, h=160, pad=20, n=data.length;
    const ymax = Math.max(1, ...data.map(d=>d.y));
    const bw = (w-2*pad)/n - 4;
    const bars = data.map((d,i)=>{
      const x = pad + i*((w-2*pad)/n);
      const bh = (d.y/ymax) * (h-2*pad);
      const y = h-pad-bh;
      return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" class="chart-bar"/>
              <text x="${x+bw/2}" y="${h-6}" class="chart-text" text-anchor="middle">${d.label||''}</text>`;
    }).join('');
    return `<div class="chart"><svg viewBox="0 0 ${w} ${h}">
      ${bars}
      <text x="${pad}" y="${pad-4}" class="chart-text">${opts.label||''} (max ${ymax.toFixed(0)})</text>
    </svg></div>`;
  },

  // Set view title
  setTitle(t){ const h = document.getElementById('view-title'); if (h) h.textContent = t; },
  // Mark active tab
  setActiveTab(tab){
    document.querySelectorAll('#tabbar a').forEach(a=>{
      a.classList.toggle('active', a.dataset.tab === tab);
    });
  }
};

if (typeof window !== 'undefined') window.UI = UI;
