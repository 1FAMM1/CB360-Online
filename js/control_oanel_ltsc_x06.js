/* =======================================================================
    PAINEL DIGITAL · CONSOLA DE CONTROLO (CB360)
    ======================================================================= */
    (function () {
      const page = document.getElementById('page-panel-control');
      if (!page) return;
      if (page.dataset.panelControlInitialized === 'true') return;
      page.dataset.panelControlInitialized = 'true';
      const $ = id => page.querySelector('#' + id);
      const PANELS = ['Força Mínima de Intervenção', 'Disponibilidade de Elementos', 'Grupos de Reforço Especializado', 'Situação Operacional de Veículos', 'Informações Relevantes',
                      'Interrompimento de Arruamentos/Vias', 'Constrangimentos Hospitalares', 'Centros de Meios Aéreos', 'Análise de Risco Nacional', 'Análise de Risco Concelho de Faro',
                      'Ocorrências Ativas', 'Informações de Utilidade Pública', 'Tarefas do Dia'
                     ];
      const TABLE = 'panel_control';
      const corp = (
        sessionStorage.getItem('currentCorpOperNr') || ''
      ).trim();
      let selectedPanel = null;
      let mode = 'rotation';
      let busy = false;
      let initialized = false;
      /* ============================================================
      ESTILOS
      ============================================================ */
      const style = document.createElement('style');
      style.id = 'panel-control-css';
      style.textContent = `
        #page-panel-control {--pc-red: #7b0000; --pc-red-dark: #5a0000; --pc-red-light: #9a0f0f; --pc-bg: #fff; --pc-border: #e3e7eb; --pc-text: #252525; --pc-muted: #888; font-family: 'Segoe UI', sans-serif; color: var(--pc-text);}
        #page-panel-control .pc-wrapper {width: 100%; max-width: 1100px; margin: 0 auto; padding: 18px; box-sizing: border-box;}
        #page-panel-control .pc-header {display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding: 13px 16px; margin-bottom: 18px; border-radius: 9px; background: linear-gradient(135deg, #5a0000 0%, #7b0000 45%, #9a0f0f 100%); color: #fff; box-shadow: 0 3px 8px rgba(0,0,0,.13); position: relative; overflow: hidden;}
        #page-panel-control .pc-header::before {content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,.07), transparent); pointer-events: none;}
        #page-panel-control .pc-header > div {position: relative; z-index: 1;}
        #page-panel-control .pc-title {font-family: 'Segoe UI', sans-serif; font-size: 15px; font-weight: 700; letter-spacing: .2px; margin: 0; color: #fff;}
        #page-panel-control .pc-title i {margin-right: 7px; opacity: .9;}
        #page-panel-control .pc-subtitle {color: rgba(255,255,255,.55); font-size: 10.5px; margin-top: 3px;}
        #page-panel-control .pc-status {display: inline-flex; align-items: center; gap: 8px; padding: 7px 11px; border: 1px solid rgba(255,255,255,.18); border-radius: 6px; background: rgba(255,255,255,.1); color: rgba(255,255,255,.9); font-size: 11px; font-weight: 700; white-space: nowrap; position: relative; z-index: 1;}
        #page-panel-control .pc-status-dot {width: 8px; height: 8px; flex-shrink: 0; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,.15);}
        #page-panel-control .pc-status.fixed .pc-status-dot {background: #f87171; box-shadow: 0 0 0 3px rgba(248,113,113,.15);}
        #page-panel-control .pc-status.error .pc-status-dot {background: #fbbf24;}
        #page-panel-control .pc-status.loading .pc-status-dot {background: #fbbf24; animation: pcPulse 1s infinite;}
        @keyframes pcPulse {50% {opacity: .35;}}
        #page-panel-control .pc-current {padding: 15px 17px; border: 1px solid #e3e7eb; border-left: 4px solid #7b0000; border-radius: 8px; background: #fff; margin-bottom: 16px; box-shadow: 0 1px 3px rgba(0,0,0,.045);}
        #page-panel-control .pc-current-label {color: #888; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: .7px; margin-bottom: 6px;}
        #page-panel-control .pc-current-name {font-size: 15px; font-weight: 800; color: #333;}
        #page-panel-control .pc-current-info {color: #888; font-size: 11px; margin-top: 5px; line-height: 1.5;}
        #page-panel-control .pc-error {display: none; padding: 11px 14px; margin-bottom: 16px; border: 1px solid #f5c6c2; border-radius: 7px; background: #fff5f5; color: #b71c1c; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere;}
        #page-panel-control .pc-error.visible {display: block; animation: pcFade .2s ease;}
        @keyframes pcFade {from {opacity: 0; transform: translateY(-4px);} to {opacity: 1; transform: translateY(0);}}
        #page-panel-control .pc-actions {display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px;}
        #page-panel-control .pc-btn {border: 0; border-radius: 6px; padding: 9px 16px; font-family: 'Segoe UI', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; transition: background .15s, transform .15s, opacity .15s;}
        #page-panel-control .pc-btn:active {transform: scale(.97);}
        #page-panel-control .pc-btn:disabled, #page-panel-control .pc-card:disabled {opacity: .4; cursor: not-allowed; transform: none;}
        #page-panel-control .pc-btn-rotation {background: linear-gradient(135deg, #166534, #15803d); color: #fff; box-shadow: 0 2px 4px rgba(22,101,52,.15);}
        #page-panel-control .pc-btn-rotation:hover:not(:disabled) {background: #14532d;}
        #page-panel-control .pc-btn-secondary {background: #fff; color: #555; border: 1px solid #dfe3e8;}
        #page-panel-control .pc-btn-secondary:hover:not(:disabled) {background: #f5f6f8; border-color: #bbb;}
        #page-panel-control .pc-section-title {font-family: 'Segoe UI', sans-serif; font-size: 12px; font-weight: 800; color: #5b6670; text-transform: uppercase; letter-spacing: .5px; margin: 0 0 11px; padding-bottom: 8px; border-bottom: 1px solid #e3e7eb;}
        #page-panel-control .pc-grid {display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px;}
        #page-panel-control .pc-card {position: relative; min-height: 98px; padding: 13px; border: 1px solid #e3e7eb; border-radius: 8px; background: #fff; color: #333; cursor: pointer; text-align: left; font-family: 'Segoe UI', sans-serif; box-shadow: 0 1px 3px rgba(0,0,0,.035); transition: border-color .15s, background .15s, box-shadow .15s, transform .15s;}
        #page-panel-control .pc-card:hover:not(:disabled) {border-color: #c58b8b; background: #fffafa; box-shadow: 0 3px 8px rgba(90,0,0,.08); transform: translateY(-2px);}
        #page-panel-control .pc-card.active {border: 1px solid #9a0f0f; background: #fff5f5; box-shadow: 0 2px 7px rgba(123,0,0,.1);}
        #page-panel-control .pc-card-number {display: inline-flex; align-items: center; justify-content: center; width: 27px; height: 27px; border-radius: 6px; background: #f1f3f5; color: #5b6670; font-size: 11px; font-weight: 900; margin-bottom: 9px;}
        #page-panel-control .pc-card.active .pc-card-number {background: #7b0000; color: #fff;}
        #page-panel-control .pc-card-name {display: block; font-size: 12px; font-weight: 700; line-height: 1.4; padding-right: 5px; color: #333;}
        #page-panel-control .pc-card-tag {display: none; position: absolute; top: 13px; right: 12px; color: #8b0000; font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: .4px;}
        #page-panel-control .pc-card.active .pc-card-tag {display: block;}
        #page-panel-control .pc-footer {margin-top: 20px; padding: 10px 12px; border-top: 1px solid #e3e7eb; color: #999; font-size: 10px; text-align: center; letter-spacing: .2px;}
        @media(max-width:600px) {#page-panel-control .pc-wrapper {padding: 12px;}
        #page-panel-control .pc-header {align-items: flex-start; padding: 12px;}
        #page-panel-control .pc-title {font-size: 14px;}
        #page-panel-control .pc-status {font-size: 10px; padding: 6px 9px;}
        #page-panel-control .pc-grid {grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;}
        #page-panel-control .pc-card {min-height: 100px; padding: 10px;}
        #page-panel-control .pc-card.active {padding: 10px;}
        #page-panel-control .pc-card-name {font-size: 11px;}
        #page-panel-control .pc-card-tag {top: 10px; right: 8px;  font-size: 8px;}
        #page-panel-control .pc-actions {display: grid; grid-template-columns: 1fr;}
        #page-panel-control .pc-btn {width: 100%;}
        #page-panel-control .pc-current-name {font-size: 14px;}}
      `;
      document.head.appendChild(style);
      /* ============================================================
      HTML
      ============================================================ */
      page.innerHTML = `
        <div class="pc-wrapper">  
          <div class="pc-header">
            <div>
              <h2 class="pc-title">
                <i class="fa fa-desktop"></i> Painel Digital
              </h2>
              <div class="pc-subtitle">
                Consola de controlo e gestão da apresentação
              </div>
            </div>  
            <div class="pc-status loading" id="pc-status">
              <span class="pc-status-dot"></span>
              <span id="pc-status-text">A ligar ao Supabase...</span>
            </div>
          </div>  
          <div class="pc-current">
            <div class="pc-current-label">Estado da apresentação</div>
            <div class="pc-current-name" id="pc-current-name">
              A consultar estado...
            </div>
            <div class="pc-current-info" id="pc-current-info">
              A obter informação do Painel Digital.
            </div>
          </div>  
          <div class="pc-error" id="pc-error"></div>  
          <div class="pc-actions">
            <button type="button" class="pc-btn pc-btn-rotation" id="pc-rotation" disabled><i class="fa fa-refresh"></i> Retomar Rotação</button>  
            <button type="button" class="pc-btn pc-btn-secondary" id="pc-clear" disabled><i class="fa fa-unlock"></i> Libertar Painel</button>
          </div>  
          <h3 class="pc-section-title">
            Selecionar painel a apresentar
          </h3>  
          <div class="pc-grid" id="pc-grid">
            ${PANELS.map((name, i) => `
              <button type="button" class="pc-card" data-panel="${i + 1}" disabled>
                <span class="pc-card-number">${String(i + 1).padStart(2, '0')}</span>
                <span class="pc-card-tag">Selecionado</span>
                <span class="pc-card-name">${name}</span>
              </button>
            `).join('')}
          </div>  
          <div class="pc-footer">
            CB360 · Painel Digital · Consola de Controlo
          </div>  
        </div>
      `;
      const grid = $('pc-grid');
      const status = $('pc-status');
      const statusText = $('pc-status-text');
      const currentName = $('pc-current-name');
      const currentInfo = $('pc-current-info');
      const errorBox = $('pc-error');
      const rotationBtn = $('pc-rotation');
      const clearBtn = $('pc-clear');
      /* ============================================================
      AUTENTICAÇÃO E HEADERS
      ============================================================ */
      function getHeaders() {
        if (typeof getSupabaseHeaders !== 'function') {
          throw new Error(
            'A função getSupabaseHeaders() não está disponível.'
          );
        }
        const token = sessionStorage.getItem('authToken');
        if (!token) {
          throw new Error('Sessão não encontrada. Volta a iniciar sessão no CB360.');
        }
        if (!corp) {
          throw new Error('Não foi possível identificar a corporação.');
        }
        const headers = getSupabaseHeaders({
          returnRepresentation: true
        });
        headers['Content-Type'] = 'application/json';
        headers['Accept'] = 'application/json';
        headers['Prefer'] = 'return=representation';
        return headers;
      }
      /* ============================================================
      SUPABASE REST
      ============================================================ */
      function getTableUrl() {
        if (typeof SUPABASE_URL === 'undefined') {
          throw new Error('SUPABASE_URL não está definida.');
        }
        return `${SUPABASE_URL}/rest/v1/${TABLE}`;
      }
      async function supabaseRequest(url, options = {}) {
        const response = await fetch(url, {
          ...options,
          headers: {...getHeaders(), ...(options.headers || {})}
        });
        const responseText = await response.text();
        let result = null;
        if (responseText) {
          try {
            result = JSON.parse(responseText);
          } catch {
            result = responseText;
          }
        }
        if (!response.ok) {
          const message = result?.message || result?.hint || result?.details || responseText || `Erro HTTP ${response.status}`;
          throw new Error(message);
        }
        return result;
      }
      /* ============================================================
      LEITURA DO ESTADO
      ============================================================ */
      async function loadState() {
        const url = `${getTableUrl()}` + `?select=corp_oper_nr,mode,panel_nr,updated_at` + `&corp_oper_nr=eq.${encodeURIComponent(corp)}` + `&limit=1`;
        const data = await supabaseRequest(url, {
          method: 'GET'
        });
        if (Array.isArray(data) && data.length > 0) {
          const record = data[0];
          if (
            record.mode === 'fixed' && Number.isInteger(Number(record.panel_nr)) && Number(record.panel_nr) >= 1 && Number(record.panel_nr) <= PANELS.length) {
            mode = 'fixed';
            selectedPanel = Number(record.panel_nr);
          } else {
            mode = 'rotation';
            selectedPanel = null;
          }
          return;
        }
        await saveState('rotation', null);
      }
      /* ============================================================
      GRAVAR ESTADO
      ============================================================ */
      async function saveState(newMode, newPanel) {
        const payload = {corp_oper_nr: corp, mode: newMode, panel_nr: newPanel};
        const url = `${getTableUrl()}?on_conflict=corp_oper_nr`;
        await supabaseRequest(url, {
          method: 'POST',
          headers: {'Prefer': 'resolution=merge-duplicates,return=representation'},
          body: JSON.stringify(payload)
        });
        mode = newMode;
        selectedPanel = newPanel;
        render();
      }
      /* ============================================================
      INTERFACE
      ============================================================ */
      function render() {
        const fixed = mode === 'fixed';
        status.classList.remove('loading', 'error');
        status.classList.toggle('fixed', fixed); 
        statusText.textContent = fixed
          ? 'Painel fixo'
          : 'Rotação automática';
        currentName.textContent = fixed
          ? `Painel ${String(selectedPanel).padStart(2, '0')} · ${PANELS[selectedPanel - 1]}`
          : 'Rotação automática ativa';
        currentInfo.textContent = fixed
          ? 'O ecrã mantém este painel até receber nova instrução.'
          : 'O ecrã percorre automaticamente os painéis disponíveis.';
        grid.querySelectorAll('.pc-card').forEach(card => {
        const active = fixed && Number(card.dataset.panel) === selectedPanel;
          card.classList.toggle('active', active);
          card.setAttribute('aria-pressed', String(active));
        });
      }
      /* ============================================================
      ESTADO DE CARREGAMENTO
      ============================================================ */
      function setBusy(value) {
        busy = value;
        grid.querySelectorAll('.pc-card').forEach(card => {
          card.disabled = value || !initialized;
        });
        rotationBtn.disabled = value || !initialized;
        clearBtn.disabled = value || !initialized;
        if (value) {
          status.classList.remove('fixed', 'error');
          status.classList.add('loading');
          statusText.textContent = 'A guardar alteração...';
        }
      }
      function showError(message) {
        errorBox.textContent = message;
        errorBox.classList.add('visible');
        status.classList.remove('fixed', 'loading');
        status.classList.add('error');
        statusText.textContent = 'Erro de comunicação';
        console.error('[CB360 Painel Digital]', message);
      }
      function clearError() {
        errorBox.textContent = '';
        errorBox.classList.remove('visible');
      }
      /* ============================================================
      AÇÕES
      ============================================================ */
      async function changePanel(panelNumber) {
        if (busy || !initialized) return;
        if (!Number.isInteger(panelNumber) || panelNumber < 1 || panelNumber > PANELS.length) return;
        clearError();
        setBusy(true);
        try {
          await saveState('fixed', panelNumber);
          console.info('[CB360 Painel Digital] Painel selecionado:', panelNumber);
        } catch (error) {
          showError(`Não foi possível selecionar o painel ${panelNumber}: ${error.message}`);
        } finally {
          setBusy(false);
        }
      }
      async function resumeRotation() {
        if (busy || !initialized) return;
        clearError();
        setBusy(true);
        try {
          await saveState('rotation', null);
          console.info('[CB360 Painel Digital] Rotação automática retomada.');
        } catch (error) {
          showError(`Não foi possível retomar a rotação: ${error.message}`);
        } finally {
          setBusy(false);
        }
      }
      /* ============================================================
      EVENTOS
      ============================================================ */
      grid.addEventListener('click', event => {
        const card = event.target.closest('.pc-card');
        if (!card || busy || !initialized) return;
        changePanel(Number(card.dataset.panel));
      });
      rotationBtn.addEventListener('click', resumeRotation);
      clearBtn.addEventListener('click', resumeRotation);
      /* ============================================================
      ARRANQUE
      ============================================================ */
      async function init() {
        try {
          clearError();
          await loadState();
          initialized = true;
          render();
          console.info('[CB360 Painel Digital] Estado carregado:', {corp, mode, panel_nr: selectedPanel});
        } catch (error) {
          showError(`Não foi possível carregar o estado do Painel Digital: ${error.message}`);
          console.error('[CB360 Painel Digital] Erro no arranque:', error);
        } finally {
          setBusy(false);
        }
      }
      init();
    })();
  
