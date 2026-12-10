    /* =======================================================================
    PAINEL DIGITAL · CONSOLA DE CONTROLO (CB360)
    ======================================================================= */
    /* página de apresentação do módulo (igual às dos outros módulos) */
    (function () {
      const pg = document.getElementById('page-panel');
      if (!pg || typeof cb360Welcome !== 'function') return;
      pg.innerHTML = cb360Welcome({title: "BEM-VINDO AO PAINEL DIGITAL",
        intro: "O <strong>PAINEL DIGITAL</strong> mostra a informação operacional num ecrã ou TV da corporação: força mínima, disponibilidades, veículos, ocorrências ativas, avisos e tarefas do dia, em <strong>rotação automática</strong> e sempre atualizados.",
        items: [
          ["fa-display", "Lançar Painel Digital", "Abre o painel numa janela própria, pronta a arrastar para o ecrã/TV (F11 para ecrã inteiro).", "page-panel-launch", "Painel Digital"],
          ["fa-sliders", "Controlo do Painel Digital", "Fixa um painel no ecrã ou mantém a rotação automática, à distância.", "page-panel-control", "Controlo Painel Digital"]
        ]});
    })();
    (function () {
      const page = document.getElementById('page-panel-control');
      if (!page || page.dataset.panelControlInitialized === 'true') return;
      page.dataset.panelControlInitialized = 'true';
      const $ = id => page.querySelector('#' + id);
      const PANELS = ['Força Mínima de Intervenção', 'Disponibilidade de Elementos', 'Grupos de Reforço Especializado', 'Situação Operacional de Veículos', 'Informações Relevantes',
                      'Interrompimento de Arruamentos/Vias', 'Constrangimentos Hospitalares', 'Centros de Meios Aéreos', 'Análise de Risco Nacional', 'Análise de Risco Concelho',
                      'Ocorrências Ativas', 'Informações de Utilidade Pública', 'Tarefas do Dia'];
      const COLS = 7;
      const THUMB = n => `${SUPABASE_URL}/storage/v1/object/public/cb_logos/${encodeURIComponent(corp())}/Painel/painel_${String(n).padStart(2, '0')}.png`;
      const TABLE = 'panel_control';
      const corp = () => (sessionStorage.getItem('currentCorpOperNr') || '').trim();
      const pad = n => String(n).padStart(2, '0');
      const LIGHTS = [0, 10, 20, 30, 40, 50, 60];
      const lightColor = v => '#' + [[0x0f, 70], [0x1a, 110], [0x31, 170]]
        .map(([b, c]) => Math.round(255 - (255 - b) * (255 - c * v / 100) / 255).toString(16).padStart(2, '0')).join('');
      const ICON_ROT = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18.5 2v3.8h-3.8M5.5 22v-3.8h3.8"/></svg>';
      const ICON_LOCK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
      let selectedPanel = null, mode = 'rotation', light = 0, busy = false, loaded = false;
      let panelsOff = new Set();
      if (!document.getElementById('panel-control-css')) {
        const st = document.createElement('style');
        st.id = 'panel-control-css';
        st.textContent = `
          #page-panel-control .options-panel-container {background: #efefef; padding: 12px; gap: 12px; align-items: stretch; min-height: 0;}
          #page-panel-control .pc-content {flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px;}
          #page-panel-control .pc-head {display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px 11px; background: #fff; border: 1px solid #e9ecef; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
          #page-panel-control .pc-head h3 {display: flex; align-items: center; gap: 9px; margin: 0; font-size: 13px; font-weight: 800; color: #2c3e50; letter-spacing: .4px;}
          #page-panel-control .pc-head p {margin: 2px 0 0 13px; font-size: 12px; color: #6c757d; line-height: 1.4;}
          #page-panel-control .pc-head h3::before, #page-panel-control .pc-label::before {content: ''; width: 4px; height: 16px; border-radius: 3px; background: #c62828; flex-shrink: 0;}
          #page-panel-control .pc-card {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); padding: 12px 14px;}
          #page-panel-control .pc-label {display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; color: #2c3e50; text-transform: uppercase; letter-spacing: .4px; border-bottom: 1px solid #eef0f2; padding-bottom: 8px; margin-bottom: 10px;}
          #page-panel-control .pc-label::before {height: 14px;}
          #page-panel-control .pc-state {display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 12px; border-radius: 999px; background: #f8f9fa; border: 1px solid #dfe3e7; font-size: 10.5px; font-weight: 800; letter-spacing: .3px; color: #5b6670; white-space: nowrap;}
          #page-panel-control .pc-state::before {content: ''; width: 7px; height: 7px; border-radius: 50%; background: #c8cdd2;}
          #page-panel-control .pc-state.rotation {background: #e8f5e9; border-color: #c8e6c9; color: #1e7e34;}
          #page-panel-control .pc-state.fixed {background: #fdecea; border-color: #f5c6c2; color: #b71c1c;}
          #page-panel-control .pc-state.rotation::before, #page-panel-control .pc-state.fixed::before {background: lime; box-shadow: 0 0 6px 2px lime;}
          #page-panel-control .pc-state.loading::before {background: #fbbf24; animation: pcPulse 1s infinite;}
          #page-panel-control .pc-state.error {background: #fff8e1; border-color: #ffe08a; color: #8a6100;}
          #page-panel-control .pc-state.error::before {background: #fbbf24;}
          @keyframes pcPulse {50% {opacity: .35;}}
          #page-panel-control .pc-grid {display: grid; grid-template-columns: repeat(${COLS}, minmax(0, 1fr)); gap: 6px;}
          #page-panel-control .pc-mode {display: flex; align-items: center; gap: 14px;}
          #page-panel-control .pc-info {flex: 1; min-width: 0; font-size: 12px; color: #6c757d; line-height: 1.4;}
          #page-panel-control .pc-info b {color: #2c3e50;}
          #page-panel-control .pc-seg {display: flex; flex: none; width: 520px; border: 1px solid #dfe3e7; border-radius: 12px; overflow: hidden;}
          #page-panel-control .pc-seg .pc-btn {flex: 1; display: flex; align-items: center; justify-content: center; gap: 9px; padding: 14px 0; border: 0; background: #f8f9fa; color: #5b6670; font-family: inherit; font-size: 11.5px; font-weight: 800; letter-spacing: .4px; cursor: pointer; transition: background .15s, color .15s;}
          #page-panel-control .pc-seg .pc-btn + .pc-btn {border-left: 1px solid #e3e7eb;}
          #page-panel-control .pc-seg .pc-btn:hover:not(:disabled):not(.on) {background: #eef1f4; color: #2c3e50;}
          #page-panel-control .pc-seg .pc-btn.on {background: #4CAF50; color: #fff;}
          #page-panel-control .pc-seg #pc-fixed {pointer-events: none;}
          #page-panel-control .pc-seg #pc-fixed.on {background: #b71c1c;}
          #page-panel-control #pc-fixed-txt {display: flex; flex-direction: column; align-items: flex-start; min-width: 0; line-height: 1.25;}
          #page-panel-control #pc-fixed-txt small {max-width: 190px; font-size: 10.5px; font-weight: 600; letter-spacing: 0; opacity: .9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
          #page-panel-control .pc-seg .pc-btn:disabled {cursor: default;}
          #page-panel-control .pc-seg .pc-btn.saving svg {animation: pcSpin .8s linear infinite;}
          #page-panel-control .pc-light {display: grid; grid-template-columns: repeat(${LIGHTS.length}, minmax(0, 1fr)); gap: 8px;}
          #page-panel-control .pc-lt {position: relative; height: 70px; border: 1px solid rgba(0,0,0,.12); border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; color: #fff; font-family: inherit; font-size: 11px; font-weight: 800; letter-spacing: .5px; cursor: pointer; transition: transform .15s;}
          #page-panel-control .pc-lt:hover:not(:disabled) {transform: translateY(-2px);}
          #page-panel-control .pc-lt:disabled {cursor: default;}
          #page-panel-control .pc-lt .bars {display: flex; align-items: flex-end; gap: 3px; height: 22px;}
          #page-panel-control .pc-lt .bars i {width: 5px; border-radius: 2px; background: rgba(255,255,255,.22);}
          #page-panel-control .pc-lt .bars i.f {background: #f5b800; box-shadow: 0 0 6px rgba(245,184,0,.55);}
          #page-panel-control .pc-lt.on {outline: 3px solid #4CAF50; outline-offset: 2px;}
          #page-panel-control .pc-lt.on::after {content: '✓'; position: absolute; top: 6px; right: 7px; width: 18px; height: 18px; border-radius: 50%; background: #4CAF50; font-size: 11px; display: flex; align-items: center; justify-content: center;}
          #page-panel-control .pc-lt.saving::after {content: ''; position: absolute; top: 6px; right: 7px; width: 14px; height: 14px; border: 2px solid rgba(255,255,255,.3); border-top-color: #fff; border-radius: 50%; background: none; animation: pcSpin .8s linear infinite;}
          #page-panel-control .nr {opacity: .65;}
          #page-panel-control .pc-grid {gap: 10px;}
          #page-panel-control .pc-thumb {display: flex; flex-direction: column; min-width: 0; padding: 0; border: 1px solid #dfe3e7; border-radius: 10px; background: #f8f9fa; overflow: hidden; cursor: pointer; font-family: inherit; text-align: left; transition: border-color .15s, box-shadow .15s;}
          #page-panel-control .pc-thumb:hover:not(:disabled) {border-color: #e6b3ad; box-shadow: 0 2px 6px rgba(0,0,0,.08);}
          #page-panel-control .pc-thumb:disabled {cursor: default;}
          #page-panel-control .pc-img {position: relative; aspect-ratio: 16 / 9; background: #1d2228; display: flex; align-items: center; justify-content: center; color: #5b6670;}
          #page-panel-control .pc-img img {position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;}
          #page-panel-control .pc-img.noimg img {display: none;}
          #page-panel-control .pc-img .big {font-size: 22px; font-weight: 800; letter-spacing: 1px;}
          #page-panel-control .pc-img:not(.noimg) .big {display: none;}
          #page-panel-control .pc-cap {display: flex; align-items: center; gap: 7px; min-height: 38px; padding: 6px 10px; border-top: 1px solid #e3e7eb; color: #5b6670; font-size: 10px; font-weight: 800; letter-spacing: .3px; line-height: 1.25; text-transform: uppercase;}
          #page-panel-control .pc-cap::before {content: ''; width: 6px; height: 6px; border-radius: 50%; background: #c8cdd2; flex-shrink: 0;}
          #page-panel-control .pc-thumb.inactive .pc-cap::before {background: #E24B4A; box-shadow: 0 0 6px 2px #E24B4A;}
          #page-panel-control .pc-thumb:hover:not(:disabled) .pc-cap {color: #b71c1c;}
          #page-panel-control .pc-thumb.on {border: 2px solid #4CAF50; box-shadow: 0 2px 8px rgba(76,175,80,.35);}
          #page-panel-control .pc-thumb.on .pc-cap {background: #4CAF50; color: #fff; border-top-color: #4CAF50;}
          #page-panel-control .pc-thumb.on .pc-cap::before {background: lime; box-shadow: 0 0 6px 2px lime;}
          #page-panel-control .pc-thumb.empty {background: #fafbfc; border: 1px dashed #e3e7eb; pointer-events: none;}
          #page-panel-control .pc-thumb:not(.empty) .pc-cap {background: linear-gradient(#1f3d6e, #152b52); color: #fff; border-top-color: #0f1f3d;}
          #page-panel-control .pc-thumb:not(.empty) .pc-cap .nr {opacity: .7;}
          #page-panel-control .pc-thumb:hover:not(:disabled) .pc-cap {color: #fff; filter: brightness(1.15);}
          #page-panel-control .pc-thumb.on .pc-cap {background: linear-gradient(#4CAF50, #3d9441); border-top-color: #3d9441;}
          @keyframes pcSpin {to {transform: rotate(360deg);}}
          #page-panel-control .pc-thumb.saving .pc-img::after {content: ''; position: absolute; inset: 0; background: rgba(15,17,23,.55);}
          #page-panel-control .pc-thumb.saving .pc-img::before {content: ''; position: absolute; z-index: 2; left: 50%; top: 50%; width: 26px; height: 26px; margin: -13px 0 0 -13px; border: 3px solid rgba(255,255,255,.25); border-top-color: #fff; border-radius: 50%; animation: pcSpin .8s linear infinite;}
        `;
        document.head.appendChild(st);
      }
      const empties = (COLS - PANELS.length % COLS) % COLS;
      page.innerHTML = `
        <div class="major-card">
          <div class="major-card-header">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            <span>PAINEL DIGITAL · CONSOLA DE CONTROLO</span>
          </div>
          <div class="options-panel-container">
            <div class="pc-content">
              <div class="pc-head">
                <div>
                  <h3>CONTROLO DO PAINEL DIGITAL</h3>
                  <p>Escolha o painel a apresentar no ecrã ou mantenha a rotação automática.</p>
                </div>
                <span class="pc-state" id="pc-state" style="visibility: hidden;"></span>
              </div>
              <div class="pc-card">
                <div class="pc-label">MODO DE APRESENTAÇÃO</div>
                <div class="pc-mode">
                  <div class="pc-seg">
                    <button type="button" class="pc-btn" id="pc-rotation" disabled>${ICON_ROT} ROTAÇÃO AUTOMÁTICA</button>
                    <button type="button" class="pc-btn" id="pc-fixed" disabled tabindex="-1">${ICON_LOCK} <span id="pc-fixed-txt">PAINEL FIXO</span></button>
                  </div>
                  <div class="pc-info" id="pc-info">A consultar o estado do Painel Digital…</div>
                </div>
              </div>
              <div class="pc-card">
                <div class="pc-label">LUZ DO ECRÃ</div>
                <div class="pc-light" id="pc-light">
                  ${LIGHTS.map(v => `<button type="button" class="pc-lt" data-light="${v}" style="background: ${lightColor(v)};" disabled>
                    <span class="bars">${[1, 2, 3, 4, 5, 6].map(k => `<i class="${k * 10 <= v ? 'f' : ''}" style="height: ${Math.round(6 + (k - 1) * 2.7)}px;"></i>`).join('')}</span>${v ? v + '%' : 'NORMAL'}</button>`).join('')}
                </div>
              </div>
              <div class="pc-card">
                <div class="pc-label">PAINEL A APRESENTAR</div>
                <div class="pc-grid" id="pc-grid">
                  ${PANELS.map((name, i) => `<button type="button" class="pc-thumb" data-panel="${i + 1}" disabled>
                    <span class="pc-img noimg"><img src="${THUMB(i + 1)}" alt="" onload="this.parentNode.classList.remove('noimg')"><span class="big">${pad(i + 1)}</span></span>
                    <span class="pc-cap"><span><span class="nr">${pad(i + 1)} ·</span> ${name}</span></span></button>`).join('')}
                  ${'<span class="pc-thumb empty"></span>'.repeat(empties)}
                </div>
              </div>
            </div>
          </div>
          <div class="major-card-footer"></div>
        </div>
      `;
      const grid = $('pc-grid'), state = $('pc-state'), info = $('pc-info'), rotationBtn = $('pc-rotation'), fixedBtn = $('pc-fixed'), lightGrid = $('pc-light');
      function headers() {
        if (typeof getSupabaseHeaders !== 'function') throw new Error('getSupabaseHeaders() indisponível.');
        if (!sessionStorage.getItem('authToken')) throw new Error('Sessão não encontrada. Volte a iniciar sessão no CB360.');
        if (!corp()) throw new Error('Não foi possível identificar a corporação.');
        return {...getSupabaseHeaders({returnRepresentation: true}), 'Content-Type': 'application/json', 'Accept': 'application/json'};
      }
      async function request(query, options = {}) {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}${query}`, {...options, headers: {...headers(), ...(options.headers || {})}});
        const text = await resp.text();
        let data = null;
        if (text) { try { data = JSON.parse(text); } catch { data = text; } }
        if (!resp.ok) throw new Error(data?.message || data?.hint || data?.details || text || `Erro HTTP ${resp.status}`);
        return data;
      }
      async function loadPanelsOff() {
        try {
          const resp = await fetch(`${SUPABASE_URL}/rest/v1/corporation_data?select=painel_off&corp_oper_nr=eq.${encodeURIComponent(corp())}&limit=1`, {headers: headers()});
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const rows = await resp.json();
          const txt = Array.isArray(rows) && rows[0] ? String(rows[0].painel_off || '') : '';
          panelsOff = new Set(txt.split(',').map(x => Number(x.trim())).filter(n => Number.isInteger(n) && n >= 1 && n <= PANELS.length));
          if (panelsOff.size >= PANELS.length) panelsOff.clear();
        } catch (e) {
          console.warn('[CB360 Painel Digital] Não foi possível ler os painéis desligados:', e);
          panelsOff = new Set();
        }
      }
      async function loadState() {
        await loadPanelsOff();
        const data = await request(`?select=mode,panel_nr,light_level&corp_oper_nr=eq.${encodeURIComponent(corp())}&limit=1`, {method: 'GET'});
        if (!Array.isArray(data) || !data.length) return saveState('rotation', null);
        const nr = Number(data[0].panel_nr);
        const fixed = data[0].mode === 'fixed' && Number.isInteger(nr) && nr >= 1 && nr <= PANELS.length;
        mode = fixed ? 'fixed' : 'rotation';
        selectedPanel = fixed ? nr : null;
        if (fixed && panelsOff.has(nr)) await saveState('rotation', null);
        light = LIGHTS.includes(Number(data[0].light_level)) ? Number(data[0].light_level) : 0;
      }
      async function saveLight(v) {
        await request('?on_conflict=corp_oper_nr', {
          method: 'POST', headers: {'Prefer': 'resolution=merge-duplicates,return=representation'},
          body: JSON.stringify({corp_oper_nr: corp(), light_level: v})});
        light = v;
      }
      async function saveState(newMode, newPanel) {
        await request('?on_conflict=corp_oper_nr', {
          method: 'POST', headers: {'Prefer': 'resolution=merge-duplicates,return=representation'},
          body: JSON.stringify({corp_oper_nr: corp(), mode: newMode, panel_nr: newPanel})});
        mode = newMode;
        selectedPanel = newPanel;
      }
      function popup(id, msg) {
        if (typeof showPopup === 'function') showPopup(id, msg);
      }
      function setState(cls, text) {
        state.className = 'pc-state ' + cls; state.textContent = text; state.style.visibility = '';
      }
      function render() {
        const fixed = mode === 'fixed';
        const fixedName = fixed ? PANELS[selectedPanel - 1] : '';
        setState(fixed ? 'fixed' : 'rotation', fixed ? `PAINEL FIXO · ${fixedName.toUpperCase()}` : 'ROTAÇÃO AUTOMÁTICA');
        info.innerHTML = fixed
          ? `O ecrã mantém <b>${pad(selectedPanel)} · ${PANELS[selectedPanel - 1]}</b> até nova instrução. Clique em <b>Rotação Automática</b> ou novamente no painel para libertar o ecrã.`
          : 'O ecrã percorre automaticamente todos os painéis ligados. Selecione um painel abaixo para o fixar no ecrã (clique outra vez no mesmo para voltar à rotação).';
        rotationBtn.classList.toggle('on', !fixed);
        fixedBtn.classList.toggle('on', fixed);
        $('pc-fixed-txt').innerHTML = fixed ? `PAINEL FIXO<small title="${fixedName}">${fixedName}</small>` : 'PAINEL FIXO';
        lightGrid.querySelectorAll('.pc-lt[data-light]').forEach(b => b.classList.toggle('on', Number(b.dataset.light) === light));
        let visible = 0;
        grid.querySelectorAll('.pc-thumb[data-panel]').forEach(b => {
          const off = panelsOff.has(Number(b.dataset.panel));
          b.style.display = off ? 'none' : '';
          if (!off) visible++;
        });
        grid.querySelectorAll('.pc-thumb.empty').forEach(e => e.remove());
        grid.insertAdjacentHTML('beforeend', '<span class="pc-thumb empty"></span>'.repeat((COLS - visible % COLS) % COLS));
        grid.querySelectorAll('.pc-thumb[data-panel]').forEach(b => {
          const on = fixed && Number(b.dataset.panel) === selectedPanel;
          b.classList.toggle('on', on);
          b.classList.toggle('inactive', !on);
          b.setAttribute('aria-pressed', String(on));
        });
      }
      function setBusy(v) {
        busy = v;
        page.querySelectorAll('.pc-btn, .pc-lt, .pc-thumb:not(.empty)').forEach(b => { b.disabled = v || !loaded; });
      }
      function fail(msg, err) {
        setState('error', 'ERRO DE COMUNICAÇÃO');
        console.error('[CB360 Painel Digital]', msg, err);
        popup('popup-danger', `${msg}<br><small>${err?.message || ''}</small>`);
      }
      async function apply(newMode, nr, el) {
        if (busy || !loaded) return;
        if (newMode === mode && nr === selectedPanel) return;
        el?.classList.add('saving');
        setBusy(true);
        try {
          await saveState(newMode, nr);
          render();
          popup('popup-success', newMode === 'fixed'
            ? `Painel Digital fixo em <b>${pad(nr)} · ${PANELS[nr - 1]}</b>.`
            : 'Painel Digital em <b>rotação automática</b>.');
        } catch (e) {
          fail(newMode === 'fixed' ? `Não foi possível selecionar o painel ${pad(nr)}.` : 'Não foi possível retomar a rotação.', e);
        } finally {
          el?.classList.remove('saving');
          setBusy(false);
        }
      }
      grid.addEventListener('click', e => {
        const b = e.target.closest('.pc-thumb[data-panel]');
        if (!b) return;
        const nr = Number(b.dataset.panel);
        if (mode === 'fixed' && nr === selectedPanel) apply('rotation', null, b);
        else apply('fixed', nr, b);
      });
      rotationBtn.addEventListener('click', () => apply('rotation', null, rotationBtn));
      lightGrid.addEventListener('click', async e => {
        const b = e.target.closest('.pc-lt[data-light]');
        const v = b ? Number(b.dataset.light) : NaN;
        if (!b || busy || !loaded || v === light) return;
        b.classList.add('saving');
        setBusy(true);
        try {
          await saveLight(v);
          render();
        } catch (err) {
          fail('Não foi possível alterar a luz do ecrã.', err);
        } finally {
          b.classList.remove('saving');
          setBusy(false);
        }
      });
      async function refresh() {
        if (busy) return;
        setBusy(true);
        try {
          await loadState();
          loaded = true;
          render();
        } catch (e) {
          fail('Não foi possível carregar o estado do Painel Digital.', e);
        } finally {
          setBusy(false);
        }
      }
      let wasActive = false;
      const check = () => {
        const active = page.classList.contains('active');
        if (active && !wasActive) refresh();
        wasActive = active;
      };
      new MutationObserver(check).observe(page, {attributes: true, attributeFilter: ['class']});
      check();
    })();
