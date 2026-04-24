/* FitTrack — Router + boot */

const app = {
  _currentRoute: null,

  routes: {
    '#/dashboard':  { title: 'Dashboard',   tab: 'dashboard', render: ()=>DASHBOARD.render() },
    '#/session':    { title: 'Séance',      tab: 'session',   render: ()=>SESSIONS.render() },
    '#/nutrition':  { title: 'Nutrition',   tab: 'nutrition', render: ()=>NUTRITION.render() },
    '#/body':       { title: 'Corps',       tab: 'body',      render: ()=>BODY.render() },
    '#/more':       { title: 'Plus',        tab: 'more',      render: ()=>SETTINGS.renderMore() },
    '#/program':    { title: 'Programme',   tab: 'more',      render: ()=>PROGRAM_VIEW.render() },
    '#/exercises':  { title: 'Exercices',   tab: 'more',      render: ()=>EXERCISES_VIEW.render() },
    '#/settings':   { title: 'Paramètres',  tab: 'more',      render: ()=>SETTINGS.renderSettings() },
    '#/profile':    { title: 'Mon profil',  tab: 'more',      render: ()=>SETTINGS.renderProfile() }
  },

  go(route){
    if (location.hash === route) this.render();
    else location.hash = route;
  },

  rerender(){ this.render(); },

  render(){
    const hash = location.hash || '#/dashboard';
    const def = this.routes[hash] || this.routes['#/dashboard'];
    UI.setTitle(def.title);
    UI.setActiveTab(def.tab);
    const view = document.getElementById('view');
    try {
      view.innerHTML = def.render();
    } catch(e){
      console.error('Render error', e);
      view.innerHTML = `<div class="card" style="border-color:var(--red)"><h3>Erreur</h3><pre style="white-space:pre-wrap;font-size:12px">${UI.esc(e.message || String(e))}</pre></div>`;
    }
    window.scrollTo(0, 0);
    this._currentRoute = hash;
  },

  boot(){
    UI.initTheme();

    // Session timer live display
    setInterval(()=>{
      const cur = FIT.getCurrent();
      const el = document.getElementById('sess-timer');
      if (el && cur) el.textContent = UI.fmtDuration((Date.now() - new Date(cur.startedAt))/1000);
    }, 1000);

    window.addEventListener('hashchange', ()=>this.render());
    if (!location.hash) location.hash = '#/dashboard';
    else this.render();

    // Service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', ()=>{
        navigator.serviceWorker.register('sw.js').catch(()=>{});
      });
    }

    console.log('FitTrack booted. Program:', (typeof PROGRAM !== 'undefined' ? PROGRAM.length : 0), 'sessions,',
                'Exercises:', (typeof EXERCISES !== 'undefined' ? EXERCISES.length : 0),
                'Foods:', (typeof FOODS !== 'undefined' ? FOODS.length : 0));
  }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ()=>app.boot());
else app.boot();

if (typeof window !== 'undefined') window.app = app;
