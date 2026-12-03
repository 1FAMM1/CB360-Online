        /* =======================================
    DECIR PROGRAMATICS (CB360)
    ======================================= */
    (() => {
    /* ----------------------------- estilos ----------------------------- */
    if (!document.getElementById('decir-css')) {
      const css = document.createElement('style');
      css.id = 'decir-css';
      css.textContent = `
        /* regras vindas dos ficheiros CSS gerais (só usadas neste módulo) */
        /* - de modals_ltsc_x04.css */
        .decir-modal-custom {display: none; position: fixed; inset: 0; z-index: 1000; background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(6px); animation: fadeIn 0.2s ease;}
        .decir-modal-custom.show {display: block;}
        .decir-modal-content {position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 400px; max-width: 92%; background: #ffffff; border-radius: 14px;
                              box-shadow: 0 30px 70px rgba(0,0,0,0.45); overflow: hidden; font-family: 'Segoe UI', sans-serif; animation: modalPop 0.28s cubic-bezier(.22,.68,0,1.2);}
        .decir-modal-header {background: linear-gradient(135deg, #991b1b, #dc2626); padding: 14px 18px; display: flex; align-items: center; justify-content: space-between;}
        .decir-modal-header h3 {margin: 0; font-size: 13.5px; font-weight: 700; color: #fff; display: flex; align-items: center; gap: 8px;}
        .decir-close-btn {background: rgba(255,255,255,0.15); border: none; color: #fff; width: 28px; height: 28px; border-radius: 6px; cursor: pointer; font-size: 14px; transition: 0.15s;}
        .decir-close-btn:hover {background: rgba(255,255,255,0.3);}
        .decir-modal-body {padding: 20px 22px;}
        .decir-form-group {margin-bottom: 16px;}
        .decir-form-group label {display: block; font-size: 11px; font-weight: 700; color: #64748b; margin-bottom: 6px; text-transform: uppercase; letter-spacing: .5px;}
        .decir-input-wrapper {position: relative;}
        .decir-input-wrapper input {width: 100%; padding: 11px 36px 11px 12px; border: 1.5px solid #d1d1dc; border-radius: 8px; font-size: 14px; font-weight: 500; color: #1e293b; transition: all 0.15s ease;}
        .decir-input-wrapper input:focus {border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15); outline: none;}
        .decir-input-wrapper::after {content: "€"; position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: #94a3b8; font-weight: 600; font-size: 13px;}
        .decir-modal-footer {padding: 14px 18px; border-top: 1px solid #f1f5f9; background: #f8fafc; display: flex; justify-content: flex-end; gap: 10px;}
        .decir-btn {padding: 9px 16px; border-radius: 7px; font-size: 12.5px; font-weight: 600; cursor: pointer; border: none; transition: all 0.15s ease;}
        .decir-btn-secondary {background: #e2e8f0; color: #334155;}
        .decir-btn-secondary:hover {background: #cbd5f5;}
        .decir-btn-primary {background: linear-gradient(135deg, #dc2626, #b91c1c); color: #fff;}
        .decir-btn-primary:hover {transform: translateY(-1px); box-shadow: 0 6px 14px rgba(37, 99, 235, 0.35);}
        /* - regras próprias do módulo */
        :is(#page-decir, #decir-main-options, #decir-sca-view, #decir-reg-ecins, #decir-pag-ecins, #decir-anepc-ecins, #decir-audit, #decir-reg-sbaopat, #decir-pag-sbaopat,
            #decir-anepc-sbaopat, #decir-desp-demage, #decir-desp-meals, #decir-reg-ocorr, #decir-reg-signa, #decir-reg-ref, #decir-reg-lepp, #decir-reg-leveliv,
            #decir-dashboard) > .major-card > .major-card-body {font-family: 'Segoe UI', sans-serif;}
        .major-card-header > svg.dec-ico {opacity: .9; vertical-align: middle;}
        .dec-months {display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin: 0;}
        .dec-months.g8 {gap: 8px;}
        .dec-mt16 {margin-top: 16px;}
        .global-field-horizontal > .dec-hl {font-size: 12px; font-weight: bold; color: #444;}
        .global-field-horizontal > .dec-hi {width: 75px;}
        #decir-main-options #optionName {width: 500px;}
        #decir-main-options .dec-w200 {width: 200px;}
        #decir-main-options .wsms-section + .wsms-section {margin-top: 20px;}
        .decir-modal-body > .decir-row {display: flex; gap: 15px;}
        .decir-modal-body > .decir-row + .decir-row {margin-top: 15px;}
        .decir-modal-body > .decir-row > .decir-form-group {flex: 1;}
        .decir-input-clean {width: 100%; padding: 11px 12px; border: 1.5px solid #d1d1dc; border-radius: 8px; font-size: 14px; font-weight: 500; color: #1e293b; transition: all 0.15s ease; background-color: #fff;}
        .decir-input-clean:focus {border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15); outline: none;}
        /* ===== Gestão DECIR (layout novo, só estilo; cabeçalho escuro do módulo mantido) ===== */
        .page[id^="decir-"] > .major-card > .major-card-body {background: #efefef;}
        /* ano + meses: container branco centrado, meses em pills */
        .page[id^="decir-"] [id^="months-container-"] > div {background: #fff; border: 1px solid #e3e7eb; border-radius: 14px; box-shadow: 0 1px 3px rgba(0,0,0,.05); padding: 12px 16px !important; width: fit-content; margin: 0 auto; gap: 10px !important;}
        .page[id^="decir-"] [id^="months-container-"] label {font-size: 11px; font-weight: 800 !important; color: #6c757d; text-transform: uppercase; letter-spacing: .4px;}
        .page[id^="decir-"] [id^="months-container-"] select {height: 30px; padding: 0 10px !important; border: 1px solid #c8c8c8 !important; border-radius: 8px !important; font-weight: 700; color: #2c3e50;}
        .page[id^="decir-"] [id^="months-container-"] > div > div:last-child {gap: 6px !important;}
        .page[id^="decir-"] [id^="months-container-"] .btn {width: 104px !important; height: 34px !important; margin: 0 !important; border-radius: 999px !important; background: #f4f6f8 !important; color: #2c3e50 !important;
                     border: 1px solid #dfe3e7 !important; box-shadow: none !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .3px; transform: none !important;
                     transition: background .15s, border-color .15s, color .15s;}
        .page[id^="decir-"] [id^="months-container-"] .btn:hover {background: #fdf0ee !important; border-color: #e6b3ad !important; color: #b71c1c !important;}
        .page[id^="decir-"] [id^="months-container-"] .btn.active {background: #2c3e50 !important; border-color: #2c3e50 !important; color: #fff !important;}
        /* cabeçalhos de tabela azul-escuros → claros (o DashBoard DECIR fica como está) */
        .page[id^="decir-"]:not(#decir-dashboard) th[style*="rgb(19, 26, 105)"], .page[id^="decir-"]:not(#decir-dashboard) .main-options-table th, .page[id^="decir-"] .signa-inner-table thead th, #decir-lepp-wrapper table thead th, #decir-reg-ocorr th.ocorr-sub-header {
                     background: #f1f3f5 !important; color: #5b6670 !important; border-color: #e3e7eb !important; font-weight: 800 !important; text-transform: uppercase; letter-spacing: .3px;
                     box-shadow: inset 0 -1px 0 #e3e7eb !important;}
        .page[id^="decir-"]:not(#decir-dashboard) th[style*="rgb(19, 26, 105)"] *, .page[id^="decir-"]:not(#decir-dashboard) .main-options-table th * {color: inherit !important;}
        .page[id^="decir-"] .main-options-table {border-radius: 10px; overflow: hidden; border: 1px solid #e3e7eb;}
        .page[id^="decir-"] h2[style*="rgb(255, 204, 204)"], .page[id^="decir-"] h2[style*="#ffcccc"] {background: #fff !important; border: 1px solid #e9ecef; border-radius: 12px; color: #2c3e50;
                     font-size: 14px !important; letter-spacing: .8px; padding: 10px !important; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
        #decir-reg-ocorr th.ocorr-sub-header {background: #f8f9fa !important; font-weight: 700 !important; text-transform: none !important;}
        .page[id^="decir-"] [id^="table-container-"] {scrollbar-width: thin; scrollbar-color: #e57373 #fbe9e7;}
        /* botões do rodapé: Guardar vermelho; Excel/PDF brancos com ícone de cor */
        .page[id^="decir-"] .major-card-footer .btn {height: 34px; border-radius: 8px !important; font-weight: 800 !important; box-shadow: none !important; transform: none !important;}
      .btn:has(> i.fa-solid) {gap: 6px;}   /* ícone + texto nos botões */
        .page[id^="decir-"] .major-card-footer .btn.btn-add {background: #3354a1 !important; color: #fff !important; border: 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important;}
        .page[id^="decir-"] .major-card-footer .btn.btn-success {background: #28a745 !important; color: #fff !important; border: 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important;}
        .page[id^="decir-"] .major-card-footer .btn.btn-danger {background: #dc3545 !important; color: #fff !important; border: 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important;}
        .page[id^="decir-"] .major-card-footer .btn.btn-success:hover, .page[id^="decir-"] .major-card-footer .btn.btn-danger:hover {background: #f4f6f8 !important;}
      `;
      document.head.appendChild(css);
    }
    /* ----------------------------- helpers ----------------------------- */
    const ICONS = {
      fire: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>',
      screen: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line><path d="M6 12l2-2 3 3 4-4 3 3"></path>',
      clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 14h6"></path><path d="M9 18h6"></path><path d="M12 10h3"></path>',
      doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line>',
      clock: '<path d="M12 8v4l3 3"></path><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"></path>',
      truck: '<path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1L2 11v5h2"></path><circle cx="6.5" cy="16.5" r="2.5"></circle><circle cx="16.5" cy="16.5" r="2.5"></circle><line x1="18" y1="4" x2="22" y2="8"></line><line x1="22" y1="4" x2="18" y2="8"></line>',
      mealsEur: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><line x1="7" y1="2" x2="7" y2="22"></line><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"></path><circle cx="17" cy="17" r="5" fill="white" stroke="currentColor" stroke-width="2"></circle><path d="M19 15.5a2.5 2.5 0 1 0 0 3" stroke-width="1.8"></path><line x1="15.5" y1="17" x2="18.5" y2="17" stroke-width="1.8"></line>',
      pen: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>',
      meals: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>',
      pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',
      bars: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>'
    };
    const ico = (name, round) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"${round ? ' stroke-linecap="round" stroke-linejoin="round"' : ''} class="dec-ico">${ICONS[name]}</svg>`;
    /* cartão de página: cabeçalho preto com ícone, corpo e rodapé */
    const card = ({icon, round, title, body = '', footer = '', cls = 'major-card major-last-card', id}) =>
      `<div class="${cls}"${id ? ` id="${id}"` : ''}>
        <div class="major-card-header header-black">${ico(icon, round)} ${title}</div>
        <div class="major-card-body">${body}</div>
        <div class="major-card-footer">${footer}</div>
      </div>`;
    /* campos de valores escondidos (usados nos cálculos) */
    const hidden = (l1, id1, l2, id2) => `<div class="global-field-horizontal" style="display:none;">
        <label class="dec-hl">${l1}</label> <input type="text" id="${id1}" class="dec-hi"> <label class="dec-hl">${l2}</label> <input type="text" id="${id2}" class="dec-hi"></div>`;
    const months = (id, cls = '') => `<div id="${id}" class="dec-months${cls}"></div>`;
    const box = (id, cls) => `<div id="${id}"${cls ? ` class="${cls}"` : ''}></div>`;
    /* botões de rodapé: [classe, id, texto] */
    const BTN = {clean: ['btn-clean', '<i class="fa-solid fa-broom"></i> Limpar'], save: ['btn-add', '<i class="fa-solid fa-floppy-disk"></i> Guardar'], xlsx: ['btn-success', '<i class="fa-solid fa-file-excel"></i> Excel'], pdf: ['btn-danger', '<i class="fa-solid fa-file-pdf"></i> PDF']};
    const actions = (id, list, hide) => `<div class="action-buttons" id="${id}"${hide ? ' style="display:none;"' : ''}>${
      list.map(([k, bid]) => `<button class="btn ${BTN[k][0]}" id="${bid}">${BTN[k][1]}</button>`).join(' ')}</div>`;
    const fill = (id, html) => { const p = document.getElementById(id); if (p) p.innerHTML = html; return p; };

    /* ----------------------------- páginas ----------------------------- */
    fill('page-decir', cb360Welcome({title: "BEM-VINDO À GESTÃO DECIR",
      intro: "A <strong>GESTÃO DECIR</strong> é o módulo responsável pela inserção e validação dos elementos afetos ao <strong>Dispositivo Especial de Combate a Incêndios Rurais</strong>: escalas, registos de turnos, pagamentos e ficheiros oficiais da ANEPC.",
      items: [
        ["fa-gear", "Configurações", "Valores de pagamento (AMAL, ANEPC, OPAT e SBA), equipas, restaurantes e LEPPs.", "page-decir", "Configurações DECIR", [["fa-euro-sign", "Atualização de Valores", "Valores AMAL, ANEPC, OPAT e SBA.", "page-decir", "Atualização de Valores"], ["fa-users-gear", "Configuração de Equipas", "Número de equipas ECIN, ELAC, OPAT e SBA.", "page-decir", "Configuração de Equipas"], ["fa-utensils", "Restaurantes e LEPPs", "Restaurantes e locais de pré-posicionamento.", "decir-main-options", "Restaurantes e LEPPs"]]],
        ["fa-calendar-days", "Consulta de Escalas", "Escalas DECIR de cada mês, só de leitura.", "decir-sca-view", "Ver Escalas"],
        ["fa-sack-dollar", "Controlo Financeiro ECINs", "Registo de turnos por elemento, núcleo financeiro (com o Cod. A33) e relatórios ANEPC.", "page-decir", "Gestão Financeira ECINs", [["fa-user-clock", "Registo por Elemento", "Turnos de cada elemento no mês.", "decir-reg-ecins", "Registo por Elemento ECINs"], ["fa-sack-dollar", "Núcleo Financeiro", "Pagamentos do mês e Cod. A33.", "decir-pag-ecins", "Núcleo Financeiro ECINs"], ["fa-file-lines", "Relatórios ANEPC", "Relatórios mensais para a ANEPC.", "decir-anepc-ecins", "Relatórios ANEPC ECINs"]]],
        ["fa-people-group", "Controlo Financeiro OPATs e SBAs", "Registo por elemento, núcleo financeiro e relatórios ANEPC das OPAT e SBA.", "page-decir", "Gestão Financeira SBAs e OPATs", [["fa-user-clock", "Registo por Elemento", "Turnos de cada elemento no mês.", "decir-reg-sbaopat", "Registo por Elemento SBAs e OPATs"], ["fa-sack-dollar", "Núcleo Financeiro", "Pagamentos do mês e Cod. A33.", "decir-pag-sbaopat", "Núcleo Financeiro SBAs e OPATs"], ["fa-file-lines", "Relatórios ANEPC", "Relatórios mensais para a ANEPC.", "decir-anepc-sbaopat", "Relatórios ANEPC SBAs e OPATs"]]],
        ["fa-receipt", "Gestão de Despesas", "Despesas com danos e com refeições.", "page-decir", "Gestão Despesas", [["fa-car-burst", "Despesas Danos", "Despesas com danos em equipamentos e viaturas.", "decir-desp-demage", "Despesas Danos"], ["fa-utensils", "Despesas Refeições", "Despesas com as refeições do dispositivo.", "decir-desp-meals", "Despesas Refeições"]]],
        ["fa-folder-plus", "Registos Complementares", "Ocorrências, assinaturas e refeições diárias, pré-posicionamentos e EPE níveis III e IV.", "page-decir", "Registos Complementares", [["fa-fire", "Controlo de Ocorrências", "Ocorrências do DECIR.", "decir-reg-ocorr", "Controlo de Ocorrências"], ["fa-signature", "Assinaturas Diárias", "Folhas de assinaturas diárias dos elementos.", "decir-reg-signa", "Assinaturas Diárias"], ["fa-bowl-food", "Refeições Diárias", "Refeições servidas por dia.", "decir-reg-ref", "Refeições Diárias"], ["fa-location-dot", "Pré-Posicionamentos", "Pré-posicionamentos (LEPP) dos meios.", "decir-reg-lepp", "Pré Posicionamentos"], ["fa-triangle-exclamation", "EPE DECIR Níveis III e IV", "Estado de prontidão especial, níveis III e IV.", "decir-reg-leveliv", "EPE DECIR IV"]]],
        ["fa-clock-rotate-left", "Auditoria de Logs", "Histórico de alterações: quem mudou o quê e quando.", "decir-audit", "Auditoria de Logs"],
        ["fa-chart-column", "Dados Estatísticos", "Dashboard com turnos, ocorrências e alertas do dispositivo.", "decir-dashboard", "DashBoard DECIR"]
      ]}));

    /* modais de configuração (Atualização de Valores / Configuração de Equipas) */
    const modal = (id, title, rows, saveId, input) => {
      const m = document.createElement('div');
      m.id = id;
      m.className = 'decir-modal-custom';
      m.innerHTML = `<div class="decir-modal-content">
          <div class="decir-modal-header"><h3><i class="fas fa-cog"></i> ${title}</h3><button class="decir-close-btn" data-act="close"><i class="fa-solid fa-xmark"></i></button></div>
          <div class="decir-modal-body">${rows.map(r => `<div class="decir-row">${r.map(([l, fid]) => `<div class="decir-form-group">
              <label for="${fid}">${l}</label>${input(fid)}</div>`).join('')}</div>`).join('')}</div>
          <div class="decir-modal-footer">
            <button type="button" class="decir-btn decir-btn-secondary" data-act="close">Cancelar</button>
            <button type="button" id="${saveId}" class="decir-btn decir-btn-primary" data-act="save"><i class="fa-solid fa-floppy-disk"></i> Gravar Alterações</button>
          </div>
        </div>`;
      return m;
    };
    const mValues = modal('modalConfigDecirValues', 'Configuração de Valores DECIR',
      [[['Valor Diário AMAL (12H)', 'amal_value'], ['Valor Diário ANEPC (12H)', 'anepc_value']], [['Valor Diário OPAT (24H)', 'opat_value'], ['Valor Diário SBAS (24H)', 'sbas_value']]],
      'btnSaveConfig', fid => `<div class="decir-input-wrapper"><input type="number" id="${fid}" step="0.01" placeholder="0.00"></div>`);
    const mTeams = modal('modalConfigDecirTeams', 'Configuração de Equipas',
      [[['Equipas ECIN', 'ecin_value'], ['Equipas ELAC', 'elac_value']], [['OPATS', 'opat_equipas_value'], ['SBAS', 'sbas_equipas_value']]],
      'btnSaveConfigEquipas', fid => `<input type="number" id="${fid}" step="1" min="0" placeholder="0" class="decir-input-clean">`);
    mValues.addEventListener('click', e => {
      const a = e.target.closest('[data-act]')?.dataset.act;
      if (a === 'close') closeConfigModal();
      else if (a === 'save') updateDecirValues();
    });
    mTeams.addEventListener('click', e => {
      const a = e.target.closest('[data-act]')?.dataset.act;
      if (a === 'close') closeConfigDecirTeamsModal();
      else if (a === 'save') updateDecirTeamsValues();
    });
    document.getElementById('decir-main-options')?.before(mValues, mTeams);

    fill('decir-main-options', card({icon: 'fire', title: 'CONFIGURAÇÕES DECIR',
      body: `<div class="wsms-section">
          <div class="major-row"><div class="major-field"><label for="optionType">Tipo</label>
            <select id="optionType"><option value="">Selecione...</option><option value="restaurant">RESTAURANTE</option>
              <option value="lepp">LOCAL ESTRATÉGICO DE PRÉ-POSICIONAMENTO</option><option value="other">OUTRO</option></select></div></div>
          <div class="major-row">
            <div class="major-field"><label for="optionName">Nome</label><input type="text" id="optionName" placeholder="Cidade ou Recinto"></div>
            <div class="major-field dec-w200"><label for="optionStatus">Estado</label>
              <select id="optionStatus"><option value="">Selecione...</option><option value="true">ATIVO</option><option value="false">INATIVO</option></select></div>
            <div class="major-field dec-w200" id="optionDiscountWrapper" style="display: none;"><label for="optionDiscount">Desconto Refeições</label>
              <select id="optionDiscount"><option value="">Selecione...</option><option value="false">NÃO</option><option value="true">SIM</option></select></div>
          </div>
        </div>
        <div class="wsms-section"><div id="decir-main-options-table-container"></div></div>`,
      footer: `<div class="action-buttons"><button class="btn btn-add" id="save-main-option-btn"><i class="fa-solid fa-floppy-disk"></i> Guardar</button></div>`}));

    fill('decir-sca-view', card({id: 'decir-sca-card', icon: 'screen', title: 'VISUALIZAÇÃO DE ESCALAS DECIR',
      body: months('months-container-dec-view', ' g8') + box('table-container-dec-view')}));

    /* ECINs */
    fill('decir-reg-ecins', card({icon: 'clip', title: 'REGISTO DE TURNOS DE ECIN POR ELEMENTO',
      body: hidden('Valor Amal', 'amal-value-reg', 'Valor Anepc', 'anepc-value-reg') + months('months-container-dec-reg') + box('table-container-dec-reg'),
      footer: actions('decir-reg-options', [['clean', 'delete-dec-btn'], ['save', 'save-dec-btn'], ['xlsx', 'emit-reg-dec-btn'], ['pdf', 'emit-reg-pdf-btn']])}));
    fill('decir-pag-ecins', card({cls: 'major-card', icon: 'doc', title: 'RELATÓRIOS PARA PAGAMENTOS MENSAIS ECINs',
      body: hidden('Valor Amal', 'amal-value-pag', 'Valor Anepc', 'anepc-value-pag') + months('months-container-dec-pag') + box('table-container-dec-pag') + box('table-container-dec-coda33'),
      footer: actions('decir-pag-options', [['xlsx', 'emit-pag-dec-btn'], ['pdf', 'emit-pag-pdf-btn']]) + actions('decir-coda33-options', [['xlsx', 'emit-coda33-dec-btn'], ['pdf', 'emit-coda33-pdf-btn']])}));
    fill('decir-anepc-ecins', card({icon: 'doc', title: 'RELATÓRIOS MENSAIS ANEPC ECINs',
      body: hidden('Valor Amal', 'amal-value-anepc', 'Valor Anepc', 'anepc-value-anepc') + months('months-container-dec-anepc') + box('table-container-dec-anepc'),
      footer: actions('decir-anepc-options', [['xlsx', 'emit-anepc-dec-btn'], ['pdf', 'emit-anepc-pdf-btn']])}));

    fill('decir-audit', card({icon: 'clock', title: 'AUDITORIA DE LOGS', body: box('table-container-audit-logs'),
      footer: actions('decir-audit-options', [['xlsx', 'emit-audit-dec-btn'], ['pdf', 'emit-audit-pdf-btn']])}));

    /* SBAs e OPATs */
    fill('decir-reg-sbaopat', card({icon: 'clip', title: 'REGISTO DE TURNOS DE SBA E OPAT POR ELEMENTO',
      body: hidden('Valor Amal', 'amal-value-reg', 'Valor Anepc', 'anepc-value-reg') + months('months-container-sbaopat-reg') + box('table-container-sbaopat-reg'),
      footer: actions('decir-reg-sbaopat-options', [['clean', 'delete-sbaopat-btn'], ['save', 'save-sbaopat-btn'], ['xlsx', 'emit-reg-sbaopat-btn'], ['pdf', 'emit-reg-sbaopat-pdf-btn']])}));
    fill('decir-pag-sbaopat', card({icon: 'doc', title: 'RELATÓRIOS PARA PAGAMENTOS MENSAIS OPATs e SBAs',
      body: hidden('Valor SBAS', 'sbas-value-pag', 'Valor OPAT', 'opat-value-pag') + months('months-container-sbaopat-pag') + box('table-container-sbaopat-pag') + box('table-container-sbaopat-coda33'),
      footer: actions('sbaopat-pag-options', [['xlsx', 'emit-pag-sbaopat-btn'], ['pdf', 'emit-pag-sbaopat-pdf-btn']]) + actions('sbaopat-coda33-options', [['xlsx', 'emit-coda33-sbaopat-btn'], ['pdf', 'emit-coda33-sbaopat-pdf-btn']])}));
    fill('decir-anepc-sbaopat', card({icon: 'doc', title: 'RELATÓRIOS MENSAIS ANEPC - SBAs E OPATs',
      body: hidden('Valor Amal', 'amal-value-anepc', 'Valor Anepc', 'anepc-value-anepc') + months('months-container-sbaopat-anepc') + box('table-container-sbaopat-anepc'),
      footer: actions('decir-anepc-sbaopat-options', [['xlsx', 'emit-anepc-sbaopat-btn'], ['pdf', 'emit-anepc-sbaopat-pdf-btn']])}));

    /* Despesas */
    fill('decir-desp-demage', card({icon: 'truck', title: 'REGISTO MENSAL DE DESPESAS COM DANOS DECIR',
      body: months('months-container-dec-desp-demage') + box('table-container-dec-desp-demage', 'dec-mt16'),
      footer: actions('decir-desp-demage-options', [['xlsx', 'emit-dec-desp-demage-btn'], ['pdf', 'emit-pdf-desp-demage-btn']], true)}));
    fill('decir-desp-meals', card({icon: 'mealsEur', title: 'REGISTO MENSAL DE DESPESAS COM REFEIÇÕES DECIR',
      body: months('months-container-dec-desp-meals') + box('table-container-dec-desp-meals', 'dec-mt16'),
      footer: actions('decir-desp-meals-options', [['xlsx', 'emit-dec-desp-meals-btn'], ['pdf', 'emit-pdf-desp-meals-btn']], true)}));

    /* Registos complementares */
    fill('decir-reg-ocorr', card({icon: 'fire', title: 'REGISTO MENSAL DE OCORRÊNCIAS DECIR', body: months('months-container-dec-reg-ocorr'),
      footer: actions('decir-ocorr-options', [['save', 'save-ocorr-btn'], ['xlsx', 'emit-ocorr-dec-btn'], ['pdf', 'emit-ocorr-pdf-btn']])}));
    fill('decir-reg-signa', card({icon: 'pen', title: 'EMISSÃO FORMULÁRIOS DE ASSINATURAS ANEPC',
      footer: actions('decir-signa-options', [['xlsx', 'emit-signa-xlsx-btn'], ['pdf', 'emit-signa-pdf-btn']])}));
    fill('decir-reg-ref', card({icon: 'meals', title: 'REGISTO MENSAL DE REFEIÇÕES DECIR', body: months('months-container-dec-ref') + box('table-container-dec-ref'),
      footer: actions('decir-ref-options', [['save', 'save-ref-btn'], ['xlsx', 'emit-ref-dec-btn'], ['pdf', 'emit-ref-pdf-btn']])}));
    fill('decir-reg-lepp', card({icon: 'pin', round: 1, title: 'REGISTO MENSAL DE PRÉ-POSICIONAMENTO EM LOCAIS ESTRATÉGICOS DE PRÉ-POSICIONAMENTO',
      body: months('months-container-dec-lepp') + box('table-container-dec-lepp'),
      footer: actions('decir-lepp-options', [['save', 'save-lepp-btn'], ['xlsx', 'emit-lepp-dec-btn'], ['pdf', 'emit-lepp-pdf-btn']], true)}));
    /* Nível IV: o botão Guardar tem o mesmo id do de cima (save-lepp-btn), como antes; grava com saveLeppLevelIV */
    fill('decir-reg-leveliv', card({icon: 'pin', round: 1, title: 'DISTRIBUIÇÃO LOCAIS ESTRATÉGICOS DE PRÉ-POSICIONAMENTO DECIR NÍVEL IV',
      body: box('table-container-dec-leveliv', 'dec-mt16'),
      footer: actions('decir-leveliv-options', [['save', 'save-lepp-btn'], ['xlsx', 'emit-leveliv-dec-btn'], ['pdf', 'emit-leveliv-pdf-btn']], true)}));
    document.querySelector('#decir-leveliv-options .btn-add')?.addEventListener('click', () => saveLeppLevelIV());

    fill('decir-dashboard', card({icon: 'bars', title: 'ANÁLISES ESTATÍSTICAS'}));
    /* ------------------------- fim da construção ------------------------- */
    const DECIR_PDF_MODAL_STYLES = `
      @keyframes decirModalFadeIn {from {opacity: 0;} to {opacity: 1;}}
      @keyframes decirModalSlideUp {from {opacity: 0; transform: translateY(28px) scale(0.97);} to {opacity: 1; transform: translateY(0) scale(1);}}
      .decir-pdf-overlay {position: fixed; inset: 0; background: rgba(8, 10, 20, 0.72); z-index: 10010; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(5px);
                          animation: decirModalFadeIn 0.2s ease;}
      .decir-pdf-box {background: #f0f2f8; border-radius: 16px; width: 82vw; height: 90vh; display: flex; flex-direction: column; box-shadow: 0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08);
                      overflow: hidden; animation: decirModalSlideUp 0.28s cubic-bezier(0.22,1,0.36,1); transition: width 0.25s ease, height 0.25s ease, border-radius 0.25s ease;}
      .decir-pdf-header {background: linear-gradient(135deg, #0d1254 0%, #131a69 55%, #1a237e 100%); padding: 10px 16px; display: flex; align-items: center; justify-content: space-between;
                         border-bottom: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;}
      .decir-pdf-header-left {display: flex; align-items: center; gap: 10px;}
      .decir-pdf-icon {width: 32px; height: 32px; background: rgba(255,255,255,0.12); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;}
      .decir-pdf-title {color: #fff; font-size: 13px; font-weight: 700; font-family: 'Segoe UI', sans-serif; letter-spacing: 0.3px;}
      .decir-pdf-subtitle {color: rgba(255,255,255,0.6); font-size: 11px; font-family: 'Segoe UI', sans-serif; margin-top: 1px;}
      .decir-pdf-header-btns {display: flex; gap: 6px; align-items: center;}
      .decir-pdf-btn {background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15); color: #fff; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 600; cursor: pointer;
                      transition: background 0.15s, transform 0.1s; font-family: 'Segoe UI', sans-serif; display: flex; align-items: center; gap: 5px;}
      .decir-pdf-btn:hover {background: rgba(255,255,255,0.2); transform: translateY(-1px);}
      .decir-pdf-btn:active {transform: translateY(0);}
      .decir-pdf-btn-close {background: rgba(220, 38, 38, 0.25); border-color: rgba(220, 38, 38, 0.4);}
      .decir-pdf-btn-close:hover {background: rgba(220, 38, 38, 0.55);}
      .decir-pdf-btn-download {background: rgba(34, 197, 94, 0.2); border-color: rgba(34, 197, 94, 0.35);}
      .decir-pdf-btn-download:hover {background: rgba(34, 197, 94, 0.4);}
      .decir-pdf-content {flex: 1; position: relative; overflow: hidden; background: #e8eaf0;}
      .decir-pdf-content iframe {position: absolute; inset: 0; width: 100%; height: 100%; border: none;}
      .decir-pdf-footer {background: #1a1f3a; padding: 8px 16px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; border-top: 1px solid rgba(255,255,255,0.06);}
      .decir-pdf-footer-info {color: rgba(255,255,255,0.45); font-size: 11px; font-family: 'Segoe UI', sans-serif; display: flex; align-items: center; gap: 6px;}
      .decir-pdf-footer-info::before {content: ''; width: 6px; height: 6px; border-radius: 50%; background: #22c55e; display: inline-block; animation: decirPulse 2s ease-in-out infinite;}
      @keyframes decirPulse {0%, 100% {opacity: 1;} 50% {opacity: 0.3;}}
      .decir-pdf-print-btn {background: linear-gradient(135deg, #131a69, #1e2a80); border: 1px solid rgba(255,255,255,0.15); color: #fff; border-radius: 6px; padding: 6px 14px; font-size: 12px; font-weight: 600;
                            cursor: pointer; font-family: 'Segoe UI', sans-serif; display: flex; align-items: center; gap: 6px; transition: background 0.15s, transform 0.1s;}
      .decir-pdf-print-btn:hover {background: linear-gradient(135deg, #1e2a80, #2a3ab0); transform: translateY(-1px);}
    `;
    function _decirInjectPdfModalStyles() {
      if (document.getElementById('decir-pdf-modal-styles')) return;
      const style = document.createElement('style');
      style.id = 'decir-pdf-modal-styles';
      style.textContent = DECIR_PDF_MODAL_STYLES;
      document.head.appendChild(style);
    }
    function openDecirPdfModal(blobUrl, fileName) {
      _decirInjectPdfModalStyles();
      document.getElementById('decir-pdf-modal-overlay')?.remove();
      const overlay = document.createElement('div');
      overlay.id = 'decir-pdf-modal-overlay';
      overlay.className = 'decir-pdf-overlay';
      const box = document.createElement('div');
      box.className = 'decir-pdf-box';
      /* ── Header ── */
      const header = document.createElement('div');
      header.className = 'decir-pdf-header';
      header.innerHTML = `
        <div class="decir-pdf-header-left">
          <div class="decir-pdf-icon"><i class="fa-solid fa-file-lines"></i></div>
          <div>
            <div class="decir-pdf-title">DECIR — Visualização de Documento</div>
            <div class="decir-pdf-subtitle">${fileName}.pdf</div>
          </div>
        </div>
        <div class="decir-pdf-header-btns">
          <button class="decir-pdf-btn" id="decir-pdf-fullscreen" title="Ecrã inteiro"><i class="fa-solid fa-expand"></i> Expandir</button>
          <button class="decir-pdf-btn decir-pdf-btn-download" id="decir-pdf-download" title="Descarregar"><i class="fa-solid fa-download"></i> Descarregar</button>
          <button class="decir-pdf-btn decir-pdf-btn-close" id="decir-pdf-close" title="Fechar"><i class="fa-solid fa-xmark"></i> Fechar</button>
        </div>
      `;
      /* ── Content ── */
      const content = document.createElement('div');
      content.className = 'decir-pdf-content';
      const iframe = document.createElement('iframe');
      iframe.src = blobUrl;
      content.appendChild(iframe);
      /* ── Footer ── */
      const footer = document.createElement('div');
      footer.className = 'decir-pdf-footer';
      footer.innerHTML = `
        <div class="decir-pdf-footer-info">Documento gerado com sucesso</div>
        <button class="decir-pdf-print-btn" id="decir-pdf-print"><i class="fa-solid fa-print"></i> Imprimir</button>
      `; 
      box.append(header, content, footer);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      /* ── Fullscreen toggle ── */
      let isFs = false;
      document.getElementById('decir-pdf-fullscreen').onclick = () => {
        isFs = !isFs;
        Object.assign(box.style, {width: isFs ? '100vw' : '82vw', height: isFs ? '100vh' : '90vh', borderRadius: isFs ? '0' : '16px'});
        document.getElementById('decir-pdf-fullscreen').innerHTML = isFs ? '<i class="fa-solid fa-compress"></i> Reduzir' : '<i class="fa-solid fa-expand"></i> Expandir';
      };
      /* ── Download ── */
      document.getElementById('decir-pdf-download').onclick = () => {
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = `${fileName}.pdf`;
        a.click();
      };
      /* ── Close ── */
      const closeModal = () => {
        URL.revokeObjectURL(blobUrl);
        overlay.remove();
      };
      document.getElementById('decir-pdf-close').onclick = closeModal;
      /* ── Print ── */
      document.getElementById('decir-pdf-print').onclick = () => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      };
    }
    /* ─── BOTÕES GENÉRICOS DE MÊS (DECIR) ───────────────────── */
    function createDecirButtonsGeneric({
      containerId, tableContainerId, yearSelectId, optionsContainerId, blockedMonths = BLOCKED_MONTHS_DEFAULT, monthNames = MONTH_NAMES_PT, loadDataFunc, createTableFunc, loadByMonthFunc = null,
      includeExtraButton = false, extraButtonFunc = null, totalContainerId = null, codA33TableId = "table-container-dec-coda33", codA33OptionsId = "decir-coda33-options"
    }) {
      const container = $(containerId);
      if (!container) return;
      container.innerHTML = "";
      const mainWrapper = document.createElement("div");
      Object.assign(mainWrapper.style, {display:"flex",flexDirection:"column",alignItems:"center",gap:"10px"});
      const yearContainer = document.createElement("div");
      Object.assign(yearContainer.style, {display:"flex",alignItems:"center",gap:"8px"});
      const yearLabel = document.createElement("label");
      yearLabel.textContent = "Ano:";
      yearLabel.style.fontWeight = "bold";
      const yearSelect = document.createElement("select");
      yearSelect.id = yearSelectId;
      Object.assign(yearSelect.style, {padding:"6px 10px",borderRadius:"4px",border:"1px solid #ccc",cursor:"pointer"});
      const targetYear = new Date().getFullYear();
      for (let y = 2026; y <= 2036; y++) {
        const opt = document.createElement("option");
        opt.value = y; opt.textContent = y;
        if (y === targetYear) opt.selected = true;
        yearSelect.appendChild(opt);
      }
      setTimeout(() => {yearSelect.value = targetYear;}, 0);
      yearContainer.append(yearLabel, yearSelect);
      const monthsWrapper = document.createElement("div");
      Object.assign(monthsWrapper.style, {display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"4px",maxWidth:"800px"});
      monthNames.forEach((month, idx) => {
        const btn = document.createElement("button");
        btn.textContent = month;
        btn.className = "btn btn-add";
        Object.assign(btn.style, {fontSize:"14px",fontWeight:"bold",width:"110px",height:"40px",borderRadius:"4px",margin:"2px"});
        btn.addEventListener("click", async () => {
          const tableContainer = $(tableContainerId);
          const tableCodA33 = $(codA33TableId);
          const optionsContainer = $(optionsContainerId);
          const optionsCodA33 = $(codA33OptionsId);
          const totalContainer = totalContainerId ? $(totalContainerId) : null;
          const isExtra = includeExtraButton && idx === monthNames.length - 1;
          const isActive = btn.classList.contains("active");
          if (isActive) {
            if (tableCodA33) tableCodA33.innerHTML = "";
            if (optionsCodA33) optionsCodA33.style.display = "none";
            if (tableContainer) tableContainer.innerHTML = "";
            if (optionsContainer) optionsContainer.style.display = "none";
            if (totalContainer) totalContainer.style.display = "none";
            btn.classList.remove("active");
            return;
          }
          monthsWrapper.querySelectorAll(".btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          if (isExtra) {
            if (extraButtonFunc) await extraButtonFunc();
            if (tableContainer) tableContainer.style.display = "none";
            if (optionsContainer) optionsContainer.style.display = "none";
            if (optionsCodA33) optionsCodA33.style.display = "flex";
            if (totalContainer) totalContainer.style.display = "none";
            return;
          }
          if (blockedMonths.includes(idx)) {
            if (tableCodA33) tableCodA33.innerHTML = "";
            if (optionsCodA33) optionsCodA33.style.display = "none";
            if (tableContainer) tableContainer.innerHTML = "";
            if (optionsContainer) optionsContainer.style.display = "none";
            if (totalContainer) totalContainer.style.display = "none";
            setTimeout(() => showPopup('popup-danger', `Durante o mês de ${month}, não existe DECIR. Salvo prolongamento ou antecipação declarados pela ANEPC.`), 10);
            return;
          }
          const yearVal = parseInt(yearSelect.value, 10);
          const data = await loadDataFunc(yearVal, idx + 1);
          await createTableFunc(tableContainerId, yearVal, idx + 1, data);
          if (tableCodA33) tableCodA33.innerHTML = "";
          if (optionsCodA33) optionsCodA33.style.display = "none";
          if (tableContainer) tableContainer.style.display = "";
          if (optionsContainer) optionsContainer.style.display = "flex";
          if (totalContainer) totalContainer.style.display = "flex";
          if (loadByMonthFunc) await loadByMonthFunc(yearVal, idx + 1);
        });
        monthsWrapper.appendChild(btn);
      });
      mainWrapper.append(yearContainer, monthsWrapper);
      container.appendChild(mainWrapper);
    }
    /* ─── SIDEBAR BUTTON — MODAL VALUES CONFIG ─────────────────────── */
    async function openConfigDecirValuesModal() {
      $('modalConfigDecirValues').classList.add('show');
      try {
        const data = await supabaseFetch(`decir_values_config?corp_oper_nr=eq.${getCorpId()}`);
        if (data?.length) {
          $('amal_value').value = data[0].amal_value ?? '';
          $('anepc_value').value = data[0].anepc_value ?? '';
          $('opat_value').value = data[0].opat_value ?? '';
          $('sbas_value').value = data[0].sbas_value ?? '';
        }
      } catch (err) {
        console.error("Erro ao carregar dados:", err);
      }
    }
    function closeConfigModal() { 
      $('modalConfigDecirValues').classList.remove('show');
    }
    async function updateDecirValues() {
      const btn = $('btnSaveConfig');
      const amal = $('amal_value').value.replace(',','.');
      const anepc = $('anepc_value').value.replace(',','.');
      const opat = $('opat_value').value.replace(',','.');
      const sbas = $('sbas_value').value.replace(',','.');
      const corpOperNr = getCorpId();
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> A guardar...';
      try {
        const payload = {corp_oper_nr: corpOperNr, amal_value: amal ? parseFloat(amal) : 0, anepc_value: anepc ? parseFloat(anepc) : 0, opat_value: opat ? parseFloat(opat) : 0, sbas_value: sbas ? parseFloat(sbas) : 0, updated_at: new Date().toISOString()};
        const res = await fetch(`${SUPABASE_URL}/rest/v1/decir_values_config?on_conflict=corp_oper_nr`, {
          method: 'POST',
          headers: {...getSupabaseHeaders(), 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal'},
          body: JSON.stringify(payload)
        });
        if (res.ok) { 
          showPopup('popup-success', "Valores atualizados com sucesso!"); 
          closeConfigModal();
        } else {
          throw new Error(`Erro ao gravar (${res.status})`);
        }
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', "Erro ao ligar ao servidor.");
      } finally {
        btn.disabled = false;
        btn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> Gravar Alterações";
      }
    }
    /* ─── SIDEBAR BUTTON — MODAL TEANS CONFIG ─────────────────────── */
    async function openConfigDecirTeamsModal() {
      const modal = document.getElementById('modalConfigDecirTeams');
      if (!modal) return;
      modal.classList.add('show');
      document.getElementById('ecin_value').value = '';
      document.getElementById('elac_value').value = '';
      document.getElementById('opat_equipas_value').value = '';
      document.getElementById('sbas_equipas_value').value = '';
      const corp = getCorpId();
      try {
        const data = await supabaseFetch(`decir_mode?corp_oper_nr=eq.${corp}&select=mode,opat_qtd,sbas_qtd`);
        if (data?.length) {
          const row = data[0];
          if (row.mode) {
            const ecinMatch = row.mode.match(/(\d+)_ecin/);
            const elacMatch = row.mode.match(/(\d+)_elac/);
            if (ecinMatch) document.getElementById('ecin_value').value = ecinMatch[1];
            if (elacMatch) document.getElementById('elac_value').value = elacMatch[1];
          }
          if (row.opat_qtd != null) document.getElementById('opat_equipas_value').value = row.opat_qtd;
          if (row.sbas_qtd != null) document.getElementById('sbas_equipas_value').value = row.sbas_qtd;
        }
      } catch (err) {
        console.error("Erro ao carregar configuração de equipas DECIR:", err);
      }
    }
    function closeConfigDecirTeamsModal() {
      const modal = document.getElementById('modalConfigDecirTeams');
      if (modal) {
        modal.classList.remove('show');
      }
    }
    async function updateDecirTeamsValues() {
      const ecinQty = parseInt(document.getElementById('ecin_value').value, 10) || 0;
      const elacQty = parseInt(document.getElementById('elac_value').value, 10) || 0;
      const opatRaw = document.getElementById('opat_equipas_value').value;
      const sbasRaw = document.getElementById('sbas_equipas_value').value;
      const opatQty = opatRaw !== '' && parseInt(opatRaw, 10) > 0 ? parseInt(opatRaw, 10) : null;
      const sbasQty = sbasRaw !== '' && parseInt(sbasRaw, 10) > 0 ? parseInt(sbasRaw, 10) : null;      
      if (ecinQty === 0 && elacQty === 0 && opatQty === null && sbasQty === null) {
        showPopup('popup-danger', "Indica pelo menos uma quantidade para uma das equipas.");
        return;
      }
      let mode = null;
      if (ecinQty > 0 && elacQty > 0) {
        mode = `${ecinQty}_ecin_${elacQty}_elac`;
      } else if (ecinQty > 0) {
        mode = `${ecinQty}_ecin`;
      } else if (elacQty > 0) {
        mode = `${elacQty}_elac`;
      }
      const corp = getCorpId();
      const btn = document.getElementById('btnSaveConfigEquipas');
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.innerHTML = "<i class='fa-solid fa-hourglass-half'></i> A gravar...";
      try {
        const payload = {corp_oper_nr: corp, mode: mode, opat_qtd: opatQty, sbas_qtd: sbasQty};
        
        await fetch(`${SUPABASE_URL}/rest/v1/decir_mode?corp_oper_nr=eq.${corp}`, {
          method: "DELETE",
          headers: getSupabaseHeaders()
        });
        const res = await fetch(`${SUPABASE_URL}/rest/v1/decir_mode`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          showPopup('popup-success', "Configuração de equipas atualizada com sucesso!");
          closeConfigDecirTeamsModal();
        } else {
          throw new Error(`Erro ao gravar (${res.status})`);
        }
      } catch (err) {
        console.error("Erro ao guardar configuração de equipas DECIR:", err);
        showPopup('popup-danger', "Erro ao ligar ao servidor.");
      } finally {
        btn.disabled = false;
        btn.textContent = originalText;
      }
    }
    /* ─── SIDEBAR SUB-SUBMENU HANDLER (DECIR) ───────────────── */
    const PAGE_CONFIGS = {
      "decir-main-options": {init: loadDecirMainOptions},
      "decir-desp-demage": {tableId: "table-container-dec-desp-demage", optionsId: "decir-desp-demage-options", monthsId: "months-container-dec-desp-demage",
                            generic: {containerId: "months-container-dec-desp-demage", tableContainerId: "table-container-dec-desp-demage", yearSelectId: "year-dec-desp-demage", optionsContainerId: "decir-desp-demage-options",
                            monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => m, createTableFunc: (cId, y, m, d) => createDecirDespDemageTable(cId, y, m + 4)}},
      "decir-desp-meals": {tableId: "table-container-dec-desp-meals", optionsId: "decir-desp-meals-options", monthsId: "months-container-dec-desp-meals",
                           generic: {containerId: "months-container-dec-desp-meals", tableContainerId: "table-container-dec-desp-meals", yearSelectId: "year-dec-desp-meals", optionsContainerId: "decir-desp-meals-options",
                           monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => m, createTableFunc: (cId, y, m, d) => createDecirDespMealsTable(cId, y, m + 4)}},
      "decir-reg-ecins": {tableId: "table-container-dec-reg", optionsId: "decir-reg-options", monthsId: "months-container-dec-reg",
                          generic: {containerId: "months-container-dec-reg", tableContainerId: "table-container-dec-reg", yearSelectId: "year-dec-reg", optionsContainerId: "decir-reg-options",
                          monthNames: DECIR_MONTH_NAMES, blockedMonths:[], loadDataFunc: async (y, m) => (await Promise.all([loadDecirRegData(y, m + 4), decirPrefetchRows("decir_reg_pag_ecin", y, m + 4).catch(() => null)]))[0],
                          createTableFunc: (cId, y, m, d) => createDecirRegTable(cId, y, m + 4, d), 
                          loadByMonthFunc: async (y, m) => window.loadDecirByMonth?.(y, m + 4)}},
      "decir-pag-ecins": {tableId: "table-container-dec-pag", optionsId: "decir-pag-options", monthsId: "months-container-dec-pag",
                          extra: ["table-container-dec-coda33","decir-coda33-options","decir-payment-totals"],
                          generic: {containerId: "months-container-dec-pag", tableContainerId: "table-container-dec-pag", yearSelectId: "year-dec-pag", optionsContainerId: "decir-pag-options",
                          monthNames: [...DECIR_MONTH_NAMES, "Cod.A33"], includeExtraButton: true, extraButtonFunc: handleDecirCodA33Button, loadDataFunc: async (y, m) => ({elems: await loadDecirPayElements(y, m + 4), 
                          turnos: await loadDecirShiftsByNI(y, m + 4)}),
                          createTableFunc: (cId, y, m, d) => createDecirPayTable(cId, y, m + 4, d.elems, d.turnos), totalContainerId: "decir-payment-totals", blockedMonths: []}},
      "decir-anepc-ecins": {tableId: "table-container-dec-anepc", optionsId: "decir-anepc-options", monthsId: "months-container-dec-anepc",
                            generic: {containerId: "months-container-dec-anepc", tableContainerId: "table-container-dec-anepc", yearSelectId: "year-dec-anepc", optionsContainerId: "decir-anepc-options",
                            monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => ({elems: await loadDecirANEPCElements(y, m + 4), turnos: await loadDecirShiftsByNI(y, m + 4)}),
                            createTableFunc: (cId, y, m, d) => createDecirAnepcTable(cId, y, m + 4, d.elems, d.turnos)}},
      "decir-reg-sbaopat": {tableId: "table-container-sbaopat-reg", optionsId: "decir-reg-sbaopat-options", monthsId: "months-container-sbaopat-reg",
                            generic: {containerId: "months-container-sbaopat-reg", tableContainerId: "table-container-sbaopat-reg", yearSelectId: "year-sbaopat-reg", optionsContainerId: "decir-reg-sbaopat-options",
                            monthNames: DECIR_MONTH_NAMES, blockedMonths:[], loadDataFunc: async (y, m) => (await Promise.all([loadDecirRegData(y, m + 4), decirPrefetchRows("decir_reg_pag_opatsba", y, m + 4).catch(() => null)]))[0],
                            createTableFunc: (cId, y, m, d) => createSbaOpatRegTable(cId, y, m + 4, d), 
                            loadByMonthFunc: async (y, m) => window.loadSbaOpatByMonth?.(y, m + 4)}},
      "decir-pag-sbaopat": {tableId: "table-container-sbaopat-pag", optionsId: "sbaopat-pag-options", monthsId: "months-container-sbaopat-pag",
                            extra: ["table-container-sbaopat-coda33", "sbaopat-coda33-options", "sbaopat-payment-totals"],
                            generic: {containerId: "months-container-sbaopat-pag", tableContainerId: "table-container-sbaopat-pag", yearSelectId: "year-sbaopat-pag", optionsContainerId: "sbaopat-pag-options",
                            monthNames: [...DECIR_MONTH_NAMES, "Cod.A33"], includeExtraButton: true, extraButtonFunc: handleSbaOpatCodA33Button, codA33TableId: "table-container-sbaopat-coda33", codA33OptionsId: "sbaopat-coda33-options",  
                            loadDataFunc: async (y, m) => ({elems: await loadSbaOpatPayElements(y, m + 4), turnosSbas: await loadSbaOpatShiftsByNI(y, m + 4, "sba"), turnosOpat: await loadSbaOpatShiftsByNI(y, m + 4, "opat")}),
                            createTableFunc: (cId, y, m, d) => createSbaOpatPayTable(cId, y, m + 4, d.elems, d.turnosSbas, d.turnosOpat), totalContainerId: "sbaopat-payment-totals", blockedMonths: []}},
      "decir-anepc-sbaopat": {tableId: "table-container-sbaopat-anepc", optionsId: "decir-anepc-sbaopat-options", monthsId: "months-container-sbaopat-anepc",
                              generic: {containerId: "months-container-sbaopat-anepc", tableContainerId: "table-container-sbaopat-anepc", yearSelectId: "year-sbaopat-anepc", optionsContainerId: "decir-anepc-sbaopat-options",
                              monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => ({elems: await loadSbaOpatANEPCElements(y, m + 4), turnosSbas: await loadSbaOpatShiftsByNI(y, m + 4, "sba"), turnosOpat: await loadSbaOpatShiftsByNI(y, m + 4, "opat")}),
                              createTableFunc: (cId, y, m, d) => createSbaOpatAnepcTable(cId, y, m + 4, d.elems, d.turnosSbas, d.turnosOpat)}},
      "decir-audit": {init: loadAuditLogs},
      "decir-reg-ocorr": {init: createDecirOccurrencesTable},                
      "decir-reg-ref": {tableId: "table-container-dec-ref", optionsId: "decir-ref-options", monthsId: "months-container-dec-ref",
                        generic: {containerId: "months-container-dec-ref", tableContainerId: "table-container-dec-ref", yearSelectId: "year-dec-ref", optionsContainerId: "decir-ref-options",
                        monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => m, createTableFunc: (cId, y, m, d) => createDecirMealTable(cId, y, m + 4, d)}},
      "decir-reg-lepp": {tableId: "table-container-dec-lepp", optionsId: "decir-lepp-options", monthsId: "months-container-dec-lepp",
                         generic: {containerId: "months-container-dec-lepp", tableContainerId: "table-container-dec-lepp", yearSelectId: "year-dec-lepp", optionsContainerId: "decir-lepp-options",
                         monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => m, createTableFunc: (cId, y, m, d) => createLeppTable(cId, y, m + 4, d)}},
      "decir-reg-leveliv": {init: () => loadDecirLevelIVEntry("table-container-dec-leveliv")},
      "decir-reg-signa": {init: openDecirSignaWithMode},
      "decir-dashboard": {init: createDecirDashboard}
    };
    /* ─── LOADERS (DECIR) ────────────────────────────────────── */
    let SBAS_RATE = 0;
    let OPAT_RATE = 0;
    async function loadDecirSbaOpatConfigValues() {
      try {
        const data = await supabaseFetch(`decir_values_config?select=amal_value,anepc_value,sbas_value,opat_value&corp_oper_nr=eq.${getCorpId()}&limit=1`);
        if (!data.length) return;
        const fmt = v => (Number(v) || 0).toLocaleString('pt-PT',{minimumFractionDigits:2,maximumFractionDigits:2});
        const [fA, fN] = [fmt(data[0].amal_value), fmt(data[0].anepc_value)];
        ["amal-value-reg","anepc-value-reg","amal-value-pag","anepc-value-pag","amal-value-anepc","anepc-value-anepc"]
          .forEach((id,i) => {const el=$(id); if(el) el.value = i%2===0 ? fA : fN;});
        SBAS_RATE = parseFloat(data[0].sbas_value) || 0;
        OPAT_RATE = parseFloat(data[0].opat_value) || 0;
        const [fS, fO] = [fmt(SBAS_RATE), fmt(OPAT_RATE)];
        ["sbas-value-reg","opat-value-reg","sbas-value-pag","opat-value-pag"]
          .forEach((id,i) => {const el=$(id); if(el) el.value = i%2===0 ? fS : fO;});
        updateAllDecirValues();
        const tbodySO = document.querySelector("#table-container-sbaopat-reg table tbody");
        if (tbodySO && typeof updateAllValuesSbaOpat === "function") {
          updateAllValuesSbaOpat(tbodySO);
        }
      } catch {
        showPopup('popup-danger', "Erro ao carregar valores de configuração.");
      }
    }
    async function loadDecirRegData(year, month) {
      try {
        const firstOfMonth = new Date(year, month - 1, 1);
        const data = await supabaseFetch(`reg_elems?select=n_int,abv_name,patent_abv,MP,elem_state,inactive_from,type_quad&corp_oper_nr=eq.${getCorpId()}`);
        return data
        .filter(item => {
          const excludedTypes = ["QHR", "QRES", "QEA", "QEST"];
          if (!item.type_quad || excludedTypes.includes(item.type_quad)) return false;
          if (!item.inactive_from && item.elem_state) return true;
          if (!item.inactive_from) return false;
          return new Date(item.inactive_from) > firstOfMonth;
        })
        .sort((a, b) => parseInt(a.n_int, 10) - parseInt(b.n_int, 10));
      } catch {
        showPopup('popup-danger', "Erro ao carregar dados dos elementos.");
        return [];
      }
    }
        async function loadDecirElements(select, year, month) {
      try {
        const firstOfMonth = new Date(year, month - 1, 1);
        const privCols = ["nif", "nib", "niss"];
        const cols = select.split(",").map(c => c.trim()).filter(Boolean);
        const wantedPriv = cols.filter(c => privCols.includes(c));
        const baseCols = cols.filter(c => !privCols.includes(c));
        if (!baseCols.includes("id")) baseCols.push("id");
        const data = await supabaseFetch(`reg_elems?select=${baseCols.join(",")},elem_state,inactive_from,type_quad&corp_oper_nr=eq.${getCorpId()}`);
        if (wantedPriv.length) {
          let privMap = new Map();
          try {
            const priv = await supabaseFetch(`reg_elems_private?corp_oper_nr=eq.${getCorpId()}&select=elem_id,${wantedPriv.join(",")}`);
            privMap = new Map((priv || []).map(p => [p.elem_id, p]));
          } catch (e) {
            console.warn("Sem acesso a NIF/NIB:", e);
          }
          data.forEach(d => {
            const p = privMap.get(d.id) || {};
            wantedPriv.forEach(c => { d[c] = p[c] ?? ""; });
          });
        }
        return data
        .filter(item => {
          const excludedTypes = ["QHR", "QRES", "QEA", "QEST"];
          if (!item.type_quad || excludedTypes.includes(item.type_quad)) return false;
          if (!item.inactive_from && item.elem_state) return true;
          if (!item.inactive_from) return false;
          return new Date(item.inactive_from) > firstOfMonth;
        })
        .sort((a, b) => parseInt(a.n_int, 10) - parseInt(b.n_int, 10));
      } catch {
        showPopup('popup-danger', "Erro ao carregar lista de elementos.");
        return [];
      }
    }
    const loadDecirPayElements = (y, m) => loadDecirElements("n_int,full_name,nif,nib", y, m);
    const loadDecirCodA33Elements = (y, m) => loadDecirElements("n_int,full_name,nif", y, m);
    const loadDecirANEPCElements = (y, m) => loadDecirElements("n_int,n_file,patent,full_name", y, m);
    const loadSbaOpatPayElements = (y, m) => loadDecirElements("n_int,full_name,nif,nib", y, m);
    const loadSbaOpatCodA33Elements = (y, m) => loadDecirElements("n_int,full_name,nif", y, m);
    const loadSbaOpatANEPCElements = (y, m) => loadDecirElements("n_int,n_file,patent,full_name", y, m);
    async function loadDecirShiftsByNI(year, month) {
      try {
        const corp = getCorpId();
        const data = await fetchAllRows(
          `decir_reg_pag_ecin?select=n_int,month,day,shift&corp_oper_nr=eq.${corp}&year=eq.${year}&month=eq.${month}`
        );
        return data.reduce((map, item) => {
          const ni = parseInt(item.n_int, 10);
          map[ni] = (map[ni] || 0) + 1;
          return map;
        }, {});
      } catch {
        return {};
      }
    }
    async function loadSbaOpatShiftsByNI(year, month, type) {
      try {
        const corp = getCorpId();
        const data = await fetchAllRows(
          `decir_reg_pag_opatsba?select=n_int,month,day,shift,type&year=eq.${year}&month=eq.${month}&type=eq.${type}&corp_oper_nr=eq.${corp}`
        );
        return data.reduce((map, item) => {
          const ni = parseInt(item.n_int, 10);
          map[ni] = (map[ni] || 0) + 1;
          return map;
        }, {});
      } catch {
        return {};
      }
    }
    async function loadDecirViewSavedData(year, month) {
      try {
        const corp = getCorpId();
        const data = await fetchAllRows(
          `reg_serv?select=n_int,day,value&corp_oper_nr=eq.${corp}&year=eq.${year}&month=eq.${month}&section=eq.DECIR`,
          "n_int,day,value"
        );
        return data.reduce((map, item) => {
          map[`${String(item.n_int).padStart(3,'0')}_${item.day}`] = item.value;
          return map;
        }, {});
      } catch (err) {
        console.error(err);
        return {};
      }
    }
    /* ═══════════════════════════════════════════════════════════════
    MOTOR GENÉRICO DE CARREGAMENTO DE DADOS (DECIR / SBA / OPAT)
    ═══════════════════════════════════════════════════════════════ */
    /* Registos por Elemento: os turnos do mês são pedidos ao mesmo tempo que a lista de elementos e a tabela só é
       desenhada quando os dois chegaram (antes: um a seguir ao outro, e a tabela aparecia vazia e só depois enchia) */
    const decirRowsPrefetch = new Map();
    function decirPrefetchRows(tableName, year, month) {
      const corpId = typeof getCorpId === "function" ? getCorpId() : "";
      const p = fetchAllRows(`${tableName}?select=*&year=eq.${year}&month=eq.${month}&corp_oper_nr=eq.${corpId}`);
      p.catch(() => {});
      decirRowsPrefetch.set(`${tableName}|${year}|${month}`, p);
      return p;
    }
    async function genericDataLoader({
      tableName, containerSelector, buildCharMap, updateTotalsFn, year, month
    }) {
      try {
        const corpId = typeof getCorpId === "function" ? getCorpId() : "";
        const pk = `${tableName}|${year}|${month}`;
        const pre = decirRowsPrefetch.get(pk);
        decirRowsPrefetch.delete(pk);
        const data = await (pre || fetchAllRows(
          `${tableName}?select=*&year=eq.${year}&month=eq.${month}&corp_oper_nr=eq.${corpId}`
        ));
        if (!data.length) return;
        const map = buildCharMap(data);
        const container = document.querySelector(containerSelector);
        if (!container) return;
        const tbody = container.querySelector("table tbody");
        if (!tbody) return;
        const rows = Array.from(tbody.querySelectorAll("tr:not(.total-elements-row)"));
        let current_n_int = null;
        rows.forEach(row => {
          const cells = Array.from(row.querySelectorAll("td"));
          if (!cells.length) return;
          const parsedNint = parseInt(cells[0].textContent.trim(), 10);
          if (!isNaN(parsedNint) && parsedNint > 0) current_n_int = parsedNint;
          if (!current_n_int) return;
          const turnoCell = cells.find(td => ["D", "N"].includes(td.textContent.trim().toUpperCase()));
          if (!turnoCell) return;
          const turno = turnoCell.textContent.trim().toUpperCase();
          const turnoIndex = cells.indexOf(turnoCell);
          const dayCells = cells.slice(turnoIndex + 1).filter(td => td.getAttribute("contenteditable") === "true" || td.classList.contains("day-cell"));
          dayCells.forEach((cell, idx) => {
            const dayNumber = idx + 1;
            const char = map[`${current_n_int}_${turno}_${dayNumber}`];
            if (char) {
              cell.textContent = char;
              cell.refreshMark?.();
            }
          });
          const tc = row.querySelector("td.total-cell");
          if (tc) tc.textContent = String(dayCells.filter(td => td.textContent.trim() !== "").length);
        });
        if (typeof window[updateTotalsFn] === "function") {
          window[updateTotalsFn](tbody);
        }
        if (typeof window.updateDailyTotals === "function") {
          window.updateDailyTotals();
        }
      } catch (err) {
        console.error(err);
      }
    }
    /* ─── IMPLEMENTAÇÃO DE CARREGAMENTO PARA DECIR E SBA/OPAT ─── */
    window.loadDecirByMonth = function(year, month) {
      genericDataLoader({
        tableName: "decir_reg_pag_ecin",
        containerSelector: "#table-container-dec-reg",
        updateTotalsFn: "updateAllDecirValues",
        year, month,
        buildCharMap: (data) => data.reduce((map, item) => {
          map[`${item.n_int}_${item.shift}_${item.day}`] = "X";
          return map;
        }, {})
      });
    };
    window.loadSbaOpatByMonth = function(year, month) {
      genericDataLoader({
        tableName: "decir_reg_pag_opatsba",
        containerSelector: "#table-container-sbaopat-reg",
        updateTotalsFn: "updateAllValuesSbaOpat",
        year, month,
        buildCharMap: (data) => data.reduce((map, item) => {
          const typeVal = (item.type || "").toLowerCase();
          const char = (typeVal === "sba" || typeVal === "sbas" || typeVal === "s") ? "S" : "O";
          map[`${item.n_int}_${item.shift}_${item.day}`] = char;
          return map;
        }, {})
      });
    };
    /* ─── TABELA: DESPESAS DANOS (DECIR) - PROVISÓRIA ────────── */
    function createDecirDespDemageTable(containerId, year, month) {
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      container.innerHTML = "";
      const wrapper = document.createElement("div");
      Object.assign(wrapper.style, {display: "flex", alignItems: "center", justifyContent: "center", minHeight: "200px", borderRadius: "8px", border: "1px dashed #131a69",
                                    background: "#f5f6fa", margin: "16px 0"});
      const msg = document.createElement("div");
      Object.assign(msg.style, {textAlign: "center", color: "#131a69", fontFamily: "Segoe UI, sans-serif"});
      msg.innerHTML = `
        <div style="font-size: 40px; margin-bottom: 12px;"><i class="fa-solid fa-person-digging"></i></div>
        <div style="font-size: 16px; font-weight: 700; letter-spacing: 0.5px;">ESTA FUNCIONALIDADE ESTARÁ DISPONÍVEL BREVEMENTE</div>
        <div style="font-size: 12px; margin-top: 8px; color: #555;">REGISTO DE DESPESAS COM DANOS DECIR - ${MONTH_NAMES_UPPER[month-1]} ${year}</div>
      `;
      wrapper.appendChild(msg);
      container.appendChild(wrapper);
      const options = document.getElementById("decir-desp-demage-options");
      if (options) options.style.display = "none";
    }
    /* ─── LOAD DESPESAS REFEIÇÕES (DECIR) ───────────────────── */
    async function loadDecirDespMeals() {
      const month_btn = document.querySelector("#months-container-dec-desp-meals .btn.active");
      if (!month_btn) return;
      const monthIdx = Array.from(document.querySelectorAll("#months-container-dec-desp-meals .btn")).indexOf(month_btn) + 1;
      const month = String(monthIdx + 4).padStart(2, "0");
      const year = document.getElementById("year-dec-desp-meals")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      const isDayLocked = (day) => {
        const m = parseInt(month, 10);
        const d = parseInt(day, 10);
        if (m === 5  && d >= 1  && d <= 14) return true;
        if (m === 10 && d >= 16 && d <= 31) return true;
        return false;
      };
      try {
        const CI_TYPES = ["VFCI", "VRCI", "VUCI", "VECI", "VLCI"];
        const [mealsData, leppDataN, leppDataD, leppDiscountData] = await Promise.all([
          supabaseFetch(`decir_reg_meals?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}`),
          supabaseFetch(`decir_reg_lepp?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}&shift=eq.N`),
          supabaseFetch(`decir_reg_lepp?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}&shift=eq.D`),
          supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&type=eq.lepp&active=eq.true`)
        ]);
        const leppDiscountMap = {};
        (leppDiscountData || []).forEach(l => { leppDiscountMap[l.name] = l.discount_meals; });
        const hasDDiscountByDay = {};
        (leppDataD || []).forEach(item => {
          const d = String(parseInt(item.day, 10));
          if (isDayLocked(d)) return;
          const vehicles = [
            {type: item.vehicle_01, lepp: item.vehicle_01_lepp},
            {type: item.vehicle_02, lepp: item.vehicle_02_lepp},
            {type: item.vehicle_03, lepp: item.vehicle_03_lepp},
          ];
          vehicles.forEach(v => {
            if (!v.type || !v.lepp) return;
            const isCI = CI_TYPES.some(t => v.type.startsWith(t));
            const isDiscountTrue = leppDiscountMap[v.lepp] === true;
            if (isCI && isDiscountTrue) hasDDiscountByDay[d] = true;
          });
        });
        const extrasByDay = {};
        (leppDataN || []).forEach(item => {
          const d = String(parseInt(item.day, 10));
          if (isDayLocked(d)) return;
          const vehicles = [
            {type: item.vehicle_01, lepp: item.vehicle_01_lepp},
            {type: item.vehicle_02, lepp: item.vehicle_02_lepp},
            {type: item.vehicle_03, lepp: item.vehicle_03_lepp},
          ];
          vehicles.forEach(v => {
            if (!v.type || !v.lepp) return;
            const isCI = CI_TYPES.some(t => v.type.startsWith(t));
            const isDiscountFalse = leppDiscountMap[v.lepp] === false;
            if (isCI && isDiscountFalse) {
              extrasByDay[d] = (extrasByDay[d] || 0) + 5;
            }
          });
        });
        const tbody = document.querySelector("#table-container-dec-desp-meals table tbody");
        if (!tbody) return;
        const rows = Array.from(tbody.querySelectorAll("tr:not(:last-child)"));
        const ALERT_COLORS = {"Monitorização": {bg: "#a5d6a7", color: "#1b5e20"}, "Nível I - Moderado": {bg: "#90caf9", color: "#0d47a1"}, "Nível II - Elevado": {bg: "#fff176", color: "#f57f17"},
                              "Nível III - Muito Elevado": {bg: "#ffb74d", color: "#bf360c"}, "Nível IV - Extremo": {bg: "#ef9a9a", color: "#b71c1c"},};
        const totals = {peq_almoco: 0, almoco: 0, lanche: 0, jantar: 0, reforco: 0};
        rows.forEach((tr, idx) => {
          if (isDayLocked(idx + 1)) return;
          const tds = Array.from(tr.querySelectorAll("td"));
          if (tds[3]) tds[3].textContent = "0";
          if (tds[4]) tds[4].textContent = "0";
          if (tds[5]) tds[5].textContent = "0";
          if (tds[6]) tds[6].textContent = "0";
          if (tds[7]) tds[7].textContent = "0";
          if (tds[8]) { tds[8].textContent = "0"; tds[8].style.color = "#333"; }
        });
        (mealsData || []).forEach(item => {
          const day = parseInt(item.day, 10);
          if (isDayLocked(day)) return;
          const tr = rows[day - 1];
          if (!tr) return;
          const tds = Array.from(tr.querySelectorAll("td"));
          const efet = parseInt(item.meal_efet) || 0;
          const alert = item.alert_state || "";
          const d = String(day);
          const hasDiscount = hasDDiscountByDay[d] === true;
          const extras = hasDiscount ? (extrasByDay[d] || 0) : 0;
          if (tds[2] && alert) {
            tds[2].textContent = alert;
            const c = ALERT_COLORS[alert];
            if (c) { tds[2].style.background = c.bg; tds[2].style.color = c.color; tds[2].style.fontWeight = "bold"; }
          }
          let peq = 0, alm = 0, lan = 0, jan = 0, ref = 0;
          if (alert === "Nível I - Moderado") {
            peq = efet;
            alm = efet;
            lan = efet;
            jan = efet;
            ref = efet * 2;
          } else if (alert === "Nível II - Elevado") {
            if (hasDiscount) {
              peq = efet + extras;
              alm = efet;
              lan = efet;
              jan = efet + extras;
              ref = (efet * 2) + (extras * 2);
            } else {
              peq = efet;
              alm = efet;
              lan = efet;
              jan = efet;
              ref = efet * 2;
            }
          }
          const total = peq + alm + lan + jan + ref;
          if (tds[3]) tds[3].textContent = peq;
          if (tds[4]) tds[4].textContent = alm;
          if (tds[5]) tds[5].textContent = lan;
          if (tds[6]) tds[6].textContent = jan;
          if (tds[7]) tds[7].textContent = ref;
          if (tds[8]) { tds[8].textContent = total; tds[8].style.color = total > 0 ? "#131a69" : "#333"; }
          totals.peq_almoco += peq;
          totals.almoco += alm;
          totals.lanche += lan;
          totals.jantar += jan;
          totals.reforco += ref;
        });
        const trTotals = tbody.querySelector("tr:last-child");
        if (trTotals) {
          const tds = Array.from(trTotals.querySelectorAll("td"));
          const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
          if (tds[1]) tds[1].textContent = totals.peq_almoco;
          if (tds[2]) tds[2].textContent = totals.almoco;
          if (tds[3]) tds[3].textContent = totals.lanche;
          if (tds[4]) tds[4].textContent = totals.jantar;
          if (tds[5]) tds[5].textContent = totals.reforco;
          if (tds[6]) tds[6].textContent = grandTotal;
        }
      } catch(err) {
        console.error("Erro ao carregar despesas refeições:", err);
        showPopup('popup-danger', "Erro ao carregar despesas de refeições.");
      }
    }
    /* ─── TABELA: REFEIÇÕES (DECIR) ──────────────────────────── */
    async function createDecirMealTable(containerId, year, month, data) {
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      container.innerHTML = "";
      const ALERT_OPTIONS = ["","Monitorização","Nível I - Moderado","Nível II - Elevado","Nível III - Muito Elevado","Nível IV - Extremo"];
      const corpOperNr = getCorpId();
      const restData = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&type=eq.restaurant&active=eq.true&order=sort_order`);
      const RESTAURANT_OPTIONS = ["", ...((restData || []).map(r => r.name))];
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getPortugalHolidays(year);
      const title = document.createElement("div");
      title.textContent = `REGISTO DE REFEIÇÕES DECIR - ${MONTH_NAMES_UPPER[month-1]} ${year}`;
      Object.assign(title.style, {textAlign: "center", fontWeight: "bold", fontSize: "15px", fontFamily: "Segoe UI, sans-serif", color: "#131a69", marginBottom: "10px", marginTop: "10px", letterSpacing: "0.5px"});
      container.appendChild(title);
      const wrapper = document.createElement("div");
      wrapper.id = "decir-ref-wrapper";
      Object.assign(wrapper.style, {overflowX: "auto", overflowY: "auto", width: "100%", maxHeight: "500px", marginTop: "0px", borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"});
      if (!document.getElementById("ref-meals-style")) {
        const style = document.createElement("style");
        style.id = "ref-meals-style";
        style.textContent = `
          #decir-ref-wrapper::-webkit-scrollbar {height: 6px; width: 0px;}
          #decir-ref-wrapper::-webkit-scrollbar:vertical {display: none;}
          #decir-ref-wrapper::-webkit-scrollbar-thumb:horizontal {background: #131a69; border-radius: 10px;}
          #decir-ref-wrapper::-webkit-scrollbar-track:horizontal {background: #f0f0f0; border-radius: 10px;}
          .ref-select {width: 100%; border: none; background: transparent; cursor: pointer; font-size: 11px; text-align: center; outline: none; appearance: none; -webkit-appearance: none; color: #333; padding: 0;}
          .ref-select:focus {background: #eef0ff;}
          .ref-select option {background: #fff; color: #333;}
        `;
        document.head.appendChild(style);
      }
      const table = document.createElement("table");
      Object.assign(table.style, {width: "100%", minWidth: "900px", borderCollapse: "separate", borderSpacing: "0", fontFamily: "Segoe UI, sans-serif", fontSize: "13px"});
      const thead = document.createElement("thead");
      const trh = document.createElement("tr");
      const headers = [{label: "Dia", width: "45px", colSpan: 2}, {label: "Estado de Alerta", width: "190px", colSpan: 1}, {label: "Restaurante", width: "190px", colSpan: 1},
                       {label: "Ref. Previstas", width: "120px", colSpan: 1}, {label: "Ref. Efetivas", width: "120px", colSpan: 1}, {label: "Desvio", width: "120px", colSpan: 1},
                       {label: "Responsável", width: "220px", colSpan: 2}];
      headers.forEach((h, i) => {
        const th = document.createElement("th");
        th.textContent = h.label;
        if (h.colSpan > 1) th.colSpan = h.colSpan;
        Object.assign(th.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", background: "#131a69", color: "#fff", textAlign: "center", padding: "8px 4px", fontWeight: "bold", 
                                 position: "sticky", top: "0", zIndex: "2", width: h.width, whiteSpace: "nowrap"});
        if (i === 0) th.style.borderTopLeftRadius = "8px";
        if (i === headers.length - 1) th.style.borderTopRightRadius = "8px";
        trh.appendChild(th);
      });
      thead.appendChild(trh);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      const getDayBg = (d) => {
        const date = new Date(year, month - 1, d);
        const holiday = holidays.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        if (holiday) return {bg: holiday.optional ? "#2ecc71" : "#ffcccc", color:"#000", title:holiday.name};
        if (isWeekend) return {bg: WEEKEND_COLOR, color:"#000", title:""};
        return {bg:"", color:"", title:""};
      };
      const WEEKDAYS_PT = ["DOM","SEG","TER","QUA","QUI","SEX","SÁB"];
      const allEditableCells = [];
      const navigateCell = (currentTd, dir) => {
        const idx = allEditableCells.indexOf(currentTd);
        if (idx === -1) return;
        if (dir === "right" || dir === "down") {
          const next = allEditableCells[idx + 1];
          if (next) next.focus();
        } else if (dir === "left" || dir === "up") {
          const prev = allEditableCells[idx - 1];
          if (prev) prev.focus();
        }
      };
      for (let d = 1; d <= daysInMonth; d++) {
        const tr = document.createElement("tr");
        const isLast = d === daysInMonth;
        const dayStyle = getDayBg(d);
        const date = new Date(year, month - 1, d);
        const weekday = WEEKDAYS_PT[date.getDay()];
        tr.style.background = dayStyle.bg || (d % 2 === 0 ? "#f5f6fa" : "#fff");
        const makeTdBase = (isFirst, isLast_col) => {
          const td = document.createElement("td");
          Object.assign(td.style, {borderBottom:"1px solid #ddd", borderLeft:"1px solid #ddd", padding:"3px 4px", height:"28px", verticalAlign:"middle", textAlign:"center", fontSize:"11px", 
                                   background:dayStyle.bg || "", color:dayStyle.color || "", borderBottomLeftRadius: isLast && isFirst ? "8px" : "", borderBottomRightRadius: isLast && isLast_col ? "8px" : ""});
          if (dayStyle.title) td.title = dayStyle.title;
          return td;
        };
        const tdDay = makeTdBase(true, false);
        tdDay.textContent = String(d).padStart(2,"0");
        tdDay.style.fontWeight = "bold";
        tdDay.style.width = "80px";
        tr.appendChild(tdDay);
        const tdWek = makeTdBase(false, false);
        tdWek.textContent = weekday;
        tdWek.style.fontWeight = "bold";
        tdWek.style.width = "100px";
        tr.appendChild(tdWek);
        const tdAlert = makeTdBase(false, false);
        const selAlert = document.createElement("select");
        selAlert.className = "ref-select";
        ALERT_OPTIONS.forEach(opt => {
          const o = document.createElement("option");
          o.value = opt; o.textContent = opt || "—";
          selAlert.appendChild(o);
        });
        selAlert.addEventListener("change", () => {
          const colors = {"Monitorização": {bg: "#a5d6a7", color: "#1b5e20"}, "Nível I - Moderado": {bg: "#90caf9", color: "#0d47a1"}, "Nível II - Elevado": {bg: "#fff176", color: "#f57f17"},
                          "Nível III - Muito Elevado": {bg: "#ffb74d", color: "#bf360c"}, "Nível IV - Extremo": {bg: "#ef9a9a", color: "#b71c1c"}};
          const c = colors[selAlert.value];
          tdAlert.style.background = c ? c.bg : (dayStyle.bg || "");
          selAlert.style.color = c ? c.color : "#333";
          selAlert.style.fontWeight = selAlert.value ? "bold" : "normal";
        });
        tdAlert.appendChild(selAlert);
        tr.appendChild(tdAlert);
        const tdRest = makeTdBase(false, false);
        const selRest = document.createElement("select");
        selRest.className = "ref-select";
        RESTAURANT_OPTIONS.forEach(opt => {
          const o = document.createElement("option");
          o.value = opt; o.textContent = opt || "—";
          selRest.appendChild(o);
        });
        tdRest.appendChild(selRest);
        tr.appendChild(tdRest);
        const tdPrev = makeTdBase(false, false);
        tr.appendChild(tdPrev);
        const tdEfet = makeTdBase(false, false);
        tdEfet.contentEditable = true;
        tdEfet.style.outline = "none";
        tdEfet.style.cursor = "text";
        tdEfet.addEventListener("focus", () => tdEfet.style.background = "#eef0ff");
        tdEfet.addEventListener("blur", () => {tdEfet.style.background = dayStyle.bg || ""; updateDeviation();});
        tdEfet.addEventListener("keydown", e => {
          if (["ArrowRight","ArrowDown","Enter"].includes(e.key)) {e.preventDefault(); navigateCell(tdEfet, "right");}
          else if (["ArrowLeft","ArrowUp"].includes(e.key)) {e.preventDefault(); navigateCell(tdEfet, "left");}
          else if (!/^\d$/.test(e.key) && !["Backspace","Delete","Tab"].includes(e.key)) e.preventDefault();
        });
        tdEfet.addEventListener("input", updateDeviation);
        tr.appendChild(tdEfet);
        allEditableCells.push(tdEfet);
        const tdDeviation = makeTdBase(false, false);
        tdDeviation.style.fontWeight = "bold";
        function updateDeviation() {
          const prev = parseInt(tdPrev.textContent.trim()) || 0;
          const efet = parseInt(tdEfet.textContent.trim()) || 0;
          const desvio = efet - prev;
          const hasPrev = tdPrev.textContent.trim() !== "";
          const hasEfet = tdEfet.textContent.trim() !== "";
          if (!hasPrev && !hasEfet) {
            tdDeviation.textContent = "";
            tdDeviation.style.color = "#333";
          } else {
            tdDeviation.textContent = desvio > 0 ? `+${desvio}` : String(desvio);
            tdDeviation.style.color = desvio < 0 ? "#c62828" : desvio > 0 ? "#006400" : "#333";
          }
        }
        tr.appendChild(tdDeviation);
        const tdResp = makeTdBase(false, true);
        tdResp.style.textAlign = "left";
        tdResp.style.paddingLeft = "6px";
        const tdNI = makeTdBase(false, false);
        tdNI.contentEditable = true;
        tdNI.style.outline = "none";
        tdNI.style.cursor = "text";
        tdNI.style.width = "80px";
        tdNI.style.minWidth = "80px";
        tdNI.style.maxWidth = "80px";
        tdNI.addEventListener("focus", () => tdNI.style.background = "#eef0ff");
        tdNI.addEventListener("blur", () => tdNI.style.background = dayStyle.bg || "");
        tdNI.addEventListener("keydown", e => {
          if (["ArrowRight","ArrowDown","Enter"].includes(e.key)) {e.preventDefault(); navigateCell(tdNI, "right");}
          else if (["ArrowLeft","ArrowUp"].includes(e.key)) {e.preventDefault(); navigateCell(tdNI, "left");}
          else if (/^\d$/.test(e.key) && tdNI.textContent.replace(/\D/g,"").length >= 3) e.preventDefault();
          else if (!/^\d$/.test(e.key) && !["Backspace","Delete","Tab"].includes(e.key)) e.preventDefault();
        });
        tdNI.addEventListener("input", async () => {
          const ni = tdNI.textContent.trim();
          if (ni.length === 3) {
            try {
              const result = await supabaseFetch(`reg_elems?select=patent_abv,abv_name&n_int=eq.${ni}&corp_oper_nr=eq.${getCorpId()}&limit=1`);
              tdResp.textContent = result?.length ? `${result[0].patent_abv || ""} ${result[0].abv_name || ""}`.trim() : "";
            } catch {
              tdResp.textContent = "";
            }
          } else {
            tdResp.textContent = "";
          }
        });
        tr.appendChild(tdNI);
        allEditableCells.push(tdNI);
        tr.appendChild(tdResp);
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      wrapper.appendChild(table);
      container.appendChild(wrapper);
      const options = document.getElementById("decir-ref-options");
      if (options) options.style.display = "flex";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          loadDecirMeals();
        });
      });
    }
    /* ─── CONFIGURAÇÕES OPCIONAIS DECIR (decir_main_options) ─── */
    let editingOptionId = null;
    document.getElementById("optionType")?.addEventListener("change", () => {
      const type = document.getElementById("optionType").value;
      const discountWrapper = document.getElementById("optionDiscountWrapper");
      if (discountWrapper) discountWrapper.style.display = type === "lepp" ? "flex" : "none";
    });
    /* ─── LOAD: lista de opções ──────────────────────────────── */
    async function loadDecirMainOptions() {
      const corpOperNr = getCorpId();
      const tableContainer = document.getElementById("decir-main-options-table-container");
      if (!tableContainer) return;
      const styleId = "dash-main-options-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;
        s.textContent = `
          #decir-main-options-wrapper {overflow-x: auto; overflow-y: auto; width: 100%; max-height: 500px; border-radius: 8px; border: 1px solid #ddd; box-shadow: 0 2px 8px rgba(0,0,0,0.08);}
          #decir-main-options-wrapper::-webkit-scrollbar {height: 6px; width: 0px;}
          #decir-main-options-wrapper::-webkit-scrollbar-thumb:horizontal {background: #131a69; border-radius: 10px;}
          #decir-main-options-wrapper::-webkit-scrollbar-track:horizontal {background: #f0f0f0; border-radius: 10px;}
          .main-options-table {width: 100%; min-width: 600px; border-collapse: separate; border-spacing: 0; font-family: 'Segoe UI', sans-serif; font-size: 13px;}
          .main-options-table th {border-bottom: 1px solid #ddd; border-left: 1px solid #ddd; background: #131a69; color: #fff; text-align: center; padding: 8px 4px; font-weight: bold; position: sticky; top: 0; z-index: 2; white-space: nowrap;}
          .main-options-table th:first-child {border-top-left-radius: 8px;}
          .main-options-table th:last-child {border-top-right-radius: 8px;}
          .main-options-table td {border-bottom: 1px solid #ddd; border-left: 1px solid #ddd; padding: 6px 8px; height: 28px; vertical-align: middle; text-align: center; font-size: 12px; color: #333;}
          .main-options-table tr:nth-child(even) td {background: #f5f6fa;}
          .main-options-table tr:hover td {background: #eef0ff;}
          .main-options-table tr:last-child td:first-child {border-bottom-left-radius: 8px;}
          .main-options-table tr:last-child td:last-child {border-bottom-right-radius: 8px;}
          .main-options-action-btn {border: none; background: transparent; cursor: pointer; font-size: 14px; padding: 2px 6px;}
        `;
        document.head.appendChild(s);
      }
      try {
        const data = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&order=type,sort_order`);
        tableContainer.innerHTML = "";
        const wrapper = document.createElement("div");
        wrapper.id = "decir-main-options-wrapper";
        const table = document.createElement("table");
        table.className = "main-options-table";
        const thead = document.createElement("thead");
        const trh = document.createElement("tr");
        ["Tipo", "Nome", "Estado", "Desconto Refeições", "Ações"].forEach(label => {
          const th = document.createElement("th"); th.textContent = label; trh.appendChild(th);
        });
        thead.appendChild(trh); table.appendChild(thead);
        const tbody = document.createElement("tbody");
        const TYPE_LABELS = {restaurant: "Restaurante", lepp: "LEPP", other: "Outro"};
        (data || []).forEach(item => {
          const tr = document.createElement("tr");
          const tdType = document.createElement("td"); tdType.textContent = TYPE_LABELS[item.type] || item.type; tr.appendChild(tdType);
          const tdName = document.createElement("td"); tdName.textContent = item.name; tdName.style.textAlign = "left"; tdName.style.paddingLeft = "10px"; tdName.style.fontWeight = "600"; tr.appendChild(tdName);
          const tdStatus = document.createElement("td");
          tdStatus.innerHTML = item.active ? '<span style="color:#1b5e20; font-weight:bold;">ATIVO</span>' : '<span style="color:#b71c1c; font-weight:bold;">INATIVO</span>';
          tr.appendChild(tdStatus);
          const tdDiscount = document.createElement("td"); tdDiscount.textContent = item.type === "lepp" ? (item.discount_meals ? "SIM" : "NÃO") : "—"; tr.appendChild(tdDiscount);
          const tdActions = document.createElement("td");
          const editBtn = document.createElement("button"); editBtn.innerHTML = "<i class='fa-solid fa-pen'></i>"; editBtn.title = "Editar"; editBtn.className = "main-options-action-btn";
          editBtn.addEventListener("click", () => editDecirMainOption(item));
          const deleteBtn = document.createElement("button"); deleteBtn.innerHTML = "<i class='fa-solid fa-trash-can'></i>"; deleteBtn.title = "Eliminar"; deleteBtn.className = "main-options-action-btn";
          deleteBtn.addEventListener("click", () => deleteDecirMainOption(item.id));
          tdActions.appendChild(editBtn); tdActions.appendChild(deleteBtn); tr.appendChild(tdActions);
          tbody.appendChild(tr);
        });
        table.appendChild(tbody); wrapper.appendChild(table); tableContainer.appendChild(wrapper);
      } catch (err) {
        console.error("Erro ao carregar opções:", err);
        showPopup('popup-danger', "Erro ao carregar configurações.");
      }
    }
    /* ─── EDITAR: preenche o formulário ──────────────────────── */
    function editDecirMainOption(item) {
      editingOptionId = item.id;
      document.getElementById("optionType").value = item.type;
      document.getElementById("optionName").value = item.name;
      document.getElementById("optionStatus").value = String(item.active);
      const discountWrapper = document.getElementById("optionDiscountWrapper");
      if (item.type === "lepp") {
        discountWrapper.style.display = "flex";
        document.getElementById("optionDiscount").value = String(!!item.discount_meals);
      } else {
        discountWrapper.style.display = "none";
      }
      const saveBtn = document.getElementById("save-main-option-btn");
      if (saveBtn) saveBtn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> Atualizar";
    }
    /* ─── GUARDAR (criar ou atualizar) ───────────────────────── */
    async function saveDecirMainOption() {
      const corpOperNr = getCorpId();
      const type = document.getElementById("optionType")?.value;
      const name = document.getElementById("optionName")?.value.trim();
      const active = document.getElementById("optionStatus")?.value;
      const discount = document.getElementById("optionDiscount")?.value;
      if (!type || !name || !active) return showPopup('popup-danger', "Preenche Tipo, Nome e Estado.");
      const btn = document.getElementById("save-main-option-btn");
      if (btn) { btn.disabled = true; btn.textContent = "A gravar..."; }
      try {
        let nextSortOrder = 1;
        if (!editingOptionId) {
          const existing = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&type=eq.${type}&order=sort_order.desc&limit=1&select=sort_order`);
          const maxOrder = existing?.[0]?.sort_order || 0;
          nextSortOrder = maxOrder + 1;
        }
        const payload = {
          corp_oper_nr: corpOperNr,
          type,
          name,
          active: active === "true",
          discount_meals: type === "lepp" ? (discount === "true") : false,
          ...(editingOptionId ? {} : {sort_order: nextSortOrder})
        };
        let r;
        if (editingOptionId) {
          r = await fetch(`${SUPABASE_URL}/rest/v1/decir_main_options?id=eq.${editingOptionId}`, {
            method: "PATCH",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
            body: JSON.stringify(payload)
          });
        } else {
          r = await fetch(`${SUPABASE_URL}/rest/v1/decir_main_options`, {
            method: "POST",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
            body: JSON.stringify(payload)
          });
        }
        if (!r.ok) throw new Error(await r.text() || "Erro desconhecido ao gravar");
        showPopup('popup-success', editingOptionId ? "Atualizado com sucesso!" : "Adicionado com sucesso!");
        resetDecirMainOptionForm();
        await loadDecirMainOptions();
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao gravar: " + err.message);
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = editingOptionId ? "<i class='fa-solid fa-floppy-disk'></i> Atualizar" : "<i class='fa-solid fa-floppy-disk'></i> Guardar"; }
      }
    }
    /* ─── ELIMINAR ────────────────────────────────────────────── */
    async function deleteDecirMainOption(id) {
      if (!confirm("Tens a certeza que queres eliminar esta opção?")) return;
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/decir_main_options?id=eq.${id}`, {
          method: "DELETE", headers: getSupabaseHeaders()
        });
        if (!r.ok) throw new Error("Erro ao eliminar");
        showPopup('popup-success', "Eliminado com sucesso!");
        await loadDecirMainOptions();
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao eliminar: " + err.message);
      }
    }
    /* ─── RESET: limpa o formulário ──────────────────────────── */
    function resetDecirMainOptionForm() {
      editingOptionId = null;
      document.getElementById("optionType").value = "";
      document.getElementById("optionName").value = "";
      document.getElementById("optionStatus").value = "";
      document.getElementById("optionDiscount").value = "";
      document.getElementById("optionDiscountWrapper").style.display = "none";
      const saveBtn = document.getElementById("save-main-option-btn");
      if (saveBtn) saveBtn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> Guardar";
    }
    document.getElementById("save-main-option-btn")?.addEventListener("click", saveDecirMainOption);
    /* ─── TABELA: VISUALIZAÇÃO ESCALAS DECIR ─────────────────── */
    /* ─── HEADERS DE DIA (DECIR) ─────────────────────────────── */   
    function createDecirTableStructure(wrapper) {
      const table = document.createElement("table");
      table.className = "decir-month-table";
      table.style.width = "100%";
      table.style.borderCollapse = "separate";
      const thead = document.createElement("thead");
      const trWeekdays = document.createElement("tr");
      ["NI","Nome","Catg."].forEach((h,i) => {
        const th = document.createElement("th");
        th.textContent = h; th.rowSpan = 2; th.style.cssText = COMMON_TH_STYLE;
        th.style.width = i===0?"50px":i===1?"150px":"50px";
        trWeekdays.appendChild(th);
      });
      for (let d=1; d<=31; d++) {
        const th = document.createElement("th");
        th.className = `day-header-${d}`; th.style.cssText = COMMON_TH_STYLE;
        trWeekdays.appendChild(th);
      }
      const thTotal = document.createElement("th");
      thTotal.textContent = "TOTAL"; thTotal.rowSpan = 2; thTotal.style.cssText = COMMON_THTOTAL_STYLE;
      trWeekdays.appendChild(thTotal);
      thead.appendChild(trWeekdays);
      const trNumbers = document.createElement("tr");
      for (let d=1; d<=31; d++) {
        const th = document.createElement("th");
        th.className = `day-number-${d}`; th.textContent = d; th.style.cssText = COMMON_TH_STYLE;
        trNumbers.appendChild(th);
      }
      thead.appendChild(trNumbers);
      table.appendChild(thead);
      table.appendChild(document.createElement("tbody"));
      wrapper.appendChild(table);
      return table;
    }
    function createDecirViewHeaders(container, year, month) {
      const h2 = document.createElement("h2");
      h2.textContent = "ESCALA DE SERVIÇO";
      h2.style.cssText = SCALES_TITLE_MAIN_STYLE;
      container.appendChild(h2);
      const h3 = document.createElement("h3");
      h3.textContent = "DECIR";
      h3.style.cssText = SCALES_TITLE_SUB_STYLE;
      container.appendChild(h3);
      const h3m = document.createElement("h3");
      h3m.textContent = `${MONTH_NAMES_UPPER[month - 1]} ${year}`;
      h3m.style.cssText = TITLE_MONTHYEAR_STYLE;
      container.appendChild(h3m);
    }
    /* ─── CONSULTA ESCALAS DECIR ─────────────────────────────── */    
    async function createDecirViewTable(containerId, year, month, data) {
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      /* lê a escala ANTES de limpar a tabela: o mês anterior fica à vista até o novo estar pronto (sem piscar) */
      const savedMap = await loadDecirViewSavedData(year, month);
      container.innerHTML = "";
      createDecirViewHeaders(container, year, month, "DECIR");
      const wrapper = decirMakeWrapper(container);
      const table = createDecirTableStructure(wrapper);
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getPortugalHolidays(year);
      updateDECIRDayHeaders(table, year, month, daysInMonth, holidays);
      const tbody = table.querySelector("tbody");
      data.forEach(item => {
        const nIntStr = String(item.n_int).padStart(3,"0");
        const tr = document.createElement("tr");
        tr.setAttribute("data-nint", nIntStr);
        ["NI","Nome","Catg."].forEach(f => {
          const td = document.createElement("td");
          td.style.cssText = COMMON_TD_STYLE;
          td.textContent = f==="NI" ? nIntStr : f==="Nome" ? item.abv_name : item.patent_abv||"";
          tr.appendChild(td);
        });
        for (let d = 1; d <= 31; d++) {
          const td = document.createElement("td");
          td.className = `day-cell-${d}`;
          td.style.cssText = COMMON_TD_STYLE;
          td.style.fontWeight = "bold";
          td.style.display = d <= daysInMonth ? "" : "none";
          td._year = year;
          if (d <= daysInMonth) {
            const cellValue = (savedMap[`${nIntStr}_${d}`] || "").toUpperCase();
            td.textContent = cellValue;
            const date = new Date(year, month - 1, d);
            if (cellValue) {
              updateCellColor(td, cellValue, date);
            } else {
              const holiday = holidays?.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
              const isWeekend = date.getDay() === 0 || date.getDay() === 6;
              if (holiday) {
                td.style.background = holiday.optional ? "#2ecc71" : "#ffcccc";
                td.style.color = holiday.optional ? "#fff" : "#000";
              } else if (isWeekend) {
                td.style.background = WEEKEND_COLOR;
                td.style.color = "#000";
              } else {
                td.style.background = "transparent";
                td.style.color = "#000";
              }
            }
          }
          tr.appendChild(td);
        }
        const tdTotal = document.createElement("td");
        tdTotal.className = "total-cell";
        tdTotal.style.cssText = COMMON_TDTOTAL_STYLE;
        tr.appendChild(tdTotal);
        calculateVolunteersRowTotal(tr, "DECIR", daysInMonth);
        tbody.appendChild(tr);
      });
      createMPRows(tbody, daysInMonth, "DECIR");
      calculateMPTotals(tbody, daysInMonth, data, "DECIR");
      createTotalsRow(tbody, daysInMonth);
      calculateColumnTotals(tbody, "DECIR", daysInMonth);
      createLegendScale(containerId, DECIR_LEGEND);
    }
    function updateDECIRDayHeaders(table, year, month, daysInMonth, holidays) {
      const thMonth = table.querySelector(".month-header");
      if (thMonth) thMonth.textContent = `${MONTH_NAMES_UPPER[month-1]} ${year}`;
      const hList = holidays || getPortugalHolidays(year);
      const mesIdx = month - 1;
      for (let d=1; d<=31; d++) {
        const h = table.querySelector(`.day-header-${d}`);
        const n = table.querySelector(`.day-number-${d}`);
        if (!h || !n) continue;
        if (d <= daysInMonth) {
          const date = new Date(year, mesIdx, d);
          h.textContent = date.toLocaleDateString("pt-PT",{weekday:"short"}).toUpperCase().slice(0,3);
          h.style.display = ""; n.style.display = "";
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;
          const holiday = hList.find(hol => hol.date.getDate() === d && hol.date.getMonth() === mesIdx);
          if (holiday) {
            const bg = holiday.optional ? "#2ecc71" : "#ffcccc", fg = holiday.optional ? "#fff" : "#000";
            [h, n].forEach(el => { el.style.background=bg; el.style.color=fg; el.title=holiday.name; el.classList.add(holiday.optional?"holiday-optional":"holiday"); });
          } else {
            const bg = isWeekend ? WEEKEND_COLOR : "#f0f0f0";
            [h, n].forEach(el => { el.style.background=bg; el.style.color="#000"; el.classList.remove("holiday","holiday-optional"); });
          }
        } else { h.style.display="none"; n.style.display="none"; }
      }
    } 
    /* ─── FUNÇÃO BASE GENÉRICA PARA TABELAS DE REGISTO DE TURNOS ──────────────── */
    async function createShiftRegTable(options) {
      const {containerId, year, month, data, titleText, allowedChars, onUpdateValues, valueHeaders = ["Valor<br>AMAL", "Valor<br>ANEPC", "Valor<br>GLOBAL"], tableClass = "dec-reg-month-table", styleId = "dec-reg-hover-style"} = options;
      const container = $(containerId);
      if (!container) return;
      if (!document.getElementById(styleId)) {
        const hoverStyle = document.createElement("style");
        hoverStyle.id = styleId;
        hoverStyle.textContent = `
          .${tableClass} tbody tr.dec-reg-active-elem td {
            filter: brightness(0.75);
          }
          .${tableClass} td[contenteditable="true"]:focus {
            outline: 2px solid #5b8def;
            outline-offset: -2px;
          }
        `;
        document.head.appendChild(hoverStyle);
      }
      container.innerHTML = "";
      const daysInMonth = new Date(year, month, 0).getDate();
      container.appendChild(makeTitle(titleText));
      const wrapper = decirMakeWrapper(container);
      const table = document.createElement("table");
      table.className = tableClass;
      Object.assign(table.style, { width: "100%", borderCollapse: "separate" });
      /* ─── Cabeçalho (thead) ─── */
      const thead = document.createElement("thead");
      const trTop = document.createElement("tr");
      ["NI", "Nome", "Catg.", "Turno"].forEach((h, i) => {
        const th = makeTh(h, "border-bottom:2px solid #ccc;");
        th.rowSpan = 2;
        th.style.width = i === 0 ? "40px" : i === 1 ? "140px" : "40px";
        trTop.appendChild(th);
      });
      for (let d = 1; d <= 31; d++) {
        const th = document.createElement("th");
        th.className = `day-header-${d}`;
        th.style.cssText = COMMON_TH_STYLE;
        trTop.appendChild(th);
      }
      [["TOTAL<br>Turnos", "60px", "#131a69"], [valueHeaders[0], "120px", null], [valueHeaders[1], "120px", null], [valueHeaders[2], "120px", null]].forEach(([txt, w, bg]) => {
        const th = makeTh(txt, `width:${w}; text-align: center; vertical-align: middle; border-bottom: 2px solid #ccc; ${bg ? `background: ${bg}; color: #fff` : ""}`, {});
        th.style.cssText = COMMON_THTOTAL_STYLE + `width: ${w}; text-align: center; vertical-align: middle; border-bottom: 2px solid #ccc; ${bg ? `background: ${bg}; color: #fff` : ""}`;
        th.rowSpan = 2;
        trTop.appendChild(th);
      });
      thead.appendChild(trTop);
      const trNums = document.createElement("tr");
      for (let d = 1; d <= 31; d++) {
        const th = document.createElement("th");
        th.className = `day-number-${d}`;
        th.textContent = d;
        th.style.cssText = COMMON_TH_STYLE + "border-bottom: 2px solid #ccc;";
        trNums.appendChild(th);
      }
      thead.appendChild(trNums);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      table.appendChild(tbody);
      wrapper.appendChild(table);
      const highlightElementRows = nInt => {
        tbody.querySelectorAll("tr.dec-reg-active-elem").forEach(tr => tr.classList.remove("dec-reg-active-elem"));
        tbody.querySelectorAll(`tr[data-nint="${nInt}"]`).forEach(tr => tr.classList.add("dec-reg-active-elem"));
      };
      const holidays = getPortugalHolidays(year);
      updateDECIRDayHeaders(table, year, month, daysInMonth, holidays);
      const getRows = () => Array.from(tbody.querySelectorAll("tr:not(.total-elements-row)"));
      const getEditable = row => Array.from(row.querySelectorAll("td[contenteditable='true']"));
      const focusCell = td => {
        if (!td) return;
        td.focus();
        const range = document.createRange();
        range.selectNodeContents(td);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      };
      const isValidChar = val => allowedChars.map(c => c.toUpperCase()).includes(val.trim().toUpperCase());
      const updateRowTotal = tr => {
        const count = getEditable(tr).filter(td => isValidChar(td.textContent)).length;
        const tc = tr.querySelector("td.total-cell");
        if (tc) tc.textContent = String(count);
        if (typeof onUpdateValues === "function") {
          onUpdateValues(tbody);
        }
        updateDailyTotals();
      };
      const navigate = (td, dir) => {
        const rows = getRows();
        const tr = td.parentElement;
        const rowIdx = rows.indexOf(tr);
        const cells = getEditable(tr);
        const idx = cells.indexOf(td);
        if (dir === "right") return idx < cells.length - 1 ? cells[idx + 1] : (rows[rowIdx + 1] ? getEditable(rows[rowIdx + 1])[0] : null);
        if (dir === "left") return idx > 0 ? cells[idx - 1] : null;
        if (dir === "down") { const nr = rows[rowIdx + 1]; return nr ? getEditable(nr)[Math.min(idx, getEditable(nr).length - 1)] : null; }
        if (dir === "up") { const pr = rows[rowIdx - 1]; return pr ? getEditable(pr)[Math.min(idx, getEditable(pr).length - 1)] : null; }
        return null;
      };
      const createDayCell = (dayNum, trRef) => {
        const td = document.createElement("td");
        td.className = `day-cell-${dayNum}`;
        if (dayNum > daysInMonth) {
          td.contentEditable = false;
          td.style.cssText = COMMON_TD_STYLE + "background: #e0e0e0; cursor: not-allowed;";
          if (trRef.querySelector("td")?.textContent.trim() === "N") td.style.borderBottom = "2px solid #aaa;";
          return td;
        }
        td.contentEditable = true;
        td.style.cssText = COMMON_TD_STYLE;
        if (trRef.querySelector("td")?.textContent.trim() === "N") td.style.borderBottom = "2px solid #aaa";
        const date = new Date(year, month - 1, dayNum);
        const holiday = holidays.find(h => h.date.getDate() === dayNum && h.date.getMonth() === month - 1);
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const setDayCellBg = () => {
          const isMarked = isValidChar(td.textContent);
          td.style.fontWeight = isMarked ? "bold" : "normal";
          if (isMarked) {
            td.style.background = holiday ? (holiday.optional ? "#1e7d34" : "#c94040") : isWeekend ? "#8a9aa8" : "#c8c8c8";
            td.style.color = "#000";
          } else if (holiday) {
            td.style.background = holiday.optional ? "#2ecc71" : "#ffcccc";
            td.style.color = holiday.optional ? "#fff" : "#000";
          } else if (isWeekend) {
            td.style.background = WEEKEND_COLOR;
            td.style.color = "#000";
          } else {
            td.style.background = "#ddd";
            td.style.color = "";
          }
        };
        setDayCellBg();
        td.refreshMark = setDayCellBg;
        td.addEventListener("input", () => {
          let raw = td.textContent.trim().toUpperCase();
          let char = raw.length > 0 ? raw[0] : "";
          td.textContent = isValidChar(char) ? char : "";
          setDayCellBg();
          updateRowTotal(trRef);
          if (isValidChar(td.textContent)) {
            const next = navigate(td, "right");
            if (next) setTimeout(() => focusCell(next), 0);
          }
        });
        td.addEventListener("paste", ev => {
          ev.preventDefault();
          const rawText = (ev.clipboardData || window.clipboardData).getData("text").toUpperCase().trim();
          const firstChar = rawText[0] || "";
          const char = isValidChar(firstChar) ? firstChar : "";
          document.execCommand("insertText", false, char);
        });
        td.addEventListener("keydown", ev => {
          if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Enter"].includes(ev.key)) {
            ev.preventDefault();
            const dir = (ev.key === "ArrowRight" || ev.key === "Enter") ? "right" : ev.key === "ArrowLeft" ? "left" : ev.key === "ArrowUp" ? "up" : "down";
            const next = navigate(td, dir);
            if (next) focusCell(next);
          }
        });
        td.addEventListener("focus", () => {
          focusCell(td);
          highlightElementRows(trRef.dataset.nint);
        });
        return td;
      };
      /* ─── Linhas da Tabela ─── */
      data.forEach(item => {
        const nInt = parseInt(item.n_int, 10);
        ["D", "N"].forEach((turno, tIdx) => {
          const tr = document.createElement("tr");
          tr.setAttribute("data-nint", nInt);
          if (tIdx === 0) {
            [String(nInt).padStart(3, "0"), item.abv_name || "", item.patent_abv || ""].forEach(txt => {
              const td = document.createElement("td");
              td.textContent = txt;
              td.style.cssText = COMMON_TD_STYLE + "border-bottom:2px solid #aaa; background:#fff;";
              td.rowSpan = 2;
              tr.appendChild(td);
            });
          }
          const tdTurno = document.createElement("td");
          tdTurno.textContent = turno;
          tdTurno.style.cssText = COMMON_TD_STYLE + `font-weight: bold; text-align: center; background:#fff; ${turno === "N" ? "border-bottom: 2px solid #aaa;" : ""}`;
          tr.appendChild(tdTurno);
          for (let d = 1; d <= daysInMonth; d++) tr.appendChild(createDayCell(d, tr));
          const tdTotal = document.createElement("td");
          tdTotal.className = "total-cell";
          tdTotal.textContent = "0";
          tdTotal.style.cssText = COMMON_TDTOTAL_STYLE + "background:#fff;" + (turno === "N" ? "border-bottom:2px solid #aaa;" : "");
          tdTotal.style.setProperty("font-weight", "bold", "important");
          if (turno === "N") tdTotal.style.setProperty("border-bottom", "2px solid #aaa", "important");
          tr.appendChild(tdTotal);
          if (tIdx === 0) {
            ["val-col-1", "val-col-2", "val-col-global"].forEach(cls => {
              const td = document.createElement("td");
              td.className = cls;
              td.rowSpan = 2;
              td.textContent = "0.00 €";
              td.style.cssText = COMMON_TDTOTAL_STYLE + "text-align:center;border-bottom:2px solid #aaa; background:#fff;";
              tr.appendChild(td);
            });
          }
          tbody.appendChild(tr);
        });
      });
      /* ─── Linha de Totais Diários ─── */
      const updateDailyTotals = () => {
        let totalRow = tbody.querySelector("tr.total-elements-row");
        if (!totalRow) {
          totalRow = document.createElement("tr");
          totalRow.className = "total-elements-row";
          totalRow.style.cssText = "height: 25px; line-height: 16px;";
          const tdTitle = document.createElement("td");
          tdTitle.colSpan = 4;
          tdTitle.style.cssText = "font-weight: bold; text-align: center; padding: 2px 4px; border: 1px solid #ccc; border-top: 0; border-left: 0; background: #f7c277;";
          tdTitle.textContent = "Total diário de elementos:";
          totalRow.appendChild(tdTitle);
          for (let d = 1; d <= daysInMonth; d++) {
            const td = document.createElement("td");
            td.className = `total-day-${d}`;
            td.style.cssText = "font-weight: bold; text-align: center; padding: 2px 4px; border: 1px solid #ccc; border-top: 0; border-left: 0; height: 18px; line-height: 16px;";
            if (d > daysInMonth) td.style.background = "#e0e0e0";
            totalRow.appendChild(td);
          }
          const tdGeral = document.createElement("td");
          tdGeral.className = "total-general";
          tdGeral.style.cssText = "font-weight:bold;text-align:center;padding:2px 4px;border:1px solid #ccc;border-top:0;border-left:0;background:#f7c277;";
          totalRow.appendChild(tdGeral);
          tbody.appendChild(totalRow);
        }
        let totalGeral = 0;
        for (let d = 1; d <= daysInMonth; d++) {
          if (d <= daysInMonth) {
            const count = Array.from(tbody.querySelectorAll(`.day-cell-${d}`)).filter(td => isValidChar(td.textContent)).length;
            totalRow.querySelector(`.total-day-${d}`).textContent = count;
          } else {
            totalRow.querySelector(`.total-day-${d}`).textContent = "-";
          }
        }
        tbody.querySelectorAll("tr:not(.total-elements-row) .total-cell").forEach(tc => {
          totalGeral += parseInt(tc.textContent, 10) || 0;
        });
        totalRow.querySelector(".total-general").textContent = totalGeral;
      };
      updateDailyTotals();
      window.updateDailyTotals = updateDailyTotals;
      if (typeof onUpdateValues === "function") {
        onUpdateValues(tbody);
      }
      const firstEditable = tbody.querySelector("td[contenteditable='true']");
      if (firstEditable) firstEditable.focus();
    }
    /* ─── INICIALIZADORES DAS TABELAS ──────────────────────────── */
    async function createDecirRegTable(containerId, year, month, data) {
      return createShiftRegTable({containerId, year, month, data, titleText: `REGISTO TURNOS DE ECIN POR ELEMENTO - ${MONTH_NAMES_UPPER[month - 1]} ${year}`, allowedChars: ["X"], 
                                  onUpdateValues: updateAllDecirValues, valueHeaders: ["Valor<br>AMAL", "Valor<br>ANEPC", "Valor<br>GLOBAL"]});
                                }
    async function createSbaOpatRegTable (containerId, year, month, data) {
      return createShiftRegTable({containerId, year, month, data, titleText: `REGISTO DE TURNOS DE SBA E OPAT - ${MONTH_NAMES_UPPER[month - 1]} ${year}`, allowedChars: ["S", "O"],
                                  onUpdateValues: updateAllValuesSbaOpat, valueHeaders: ["Valor<br>SBAS", "Valor<br>OPAT", "Valor<br>GLOBAL"]});
                                }
    /* ═══════════════════════════════════════════════════════════════
       MOTOR GENÉRICO DE CRIAÇÃO DE TABELA DE PAGAMENTOS
    ═══════════════════════════════════════════════════════════════ */
    function genericCreatePayTable({
      containerId, year, month, titlePrefix, elements, columns, calculateRowTotal, inputIdsToWatch, optionsContainerId, totalContainerId = "decir-payment-totals", cardBodySelector = "#decir-pag-ecins .major-card-body", tableHeight = null
    }) {
      const container = $(containerId);
      if (!container) return;
      container.innerHTML = "";
      container.appendChild(makeTitle(`${titlePrefix} - ${MONTH_NAMES_UPPER[month - 1]} ${year}`));
      const wrapper = decirMakeWrapper(container);
      if (tableHeight) {
        wrapper.style.maxHeight = tableHeight;
        wrapper.style.overflowY = "auto";
      }
      const table = document.createElement("table");
      table.className = "pag-table";
      Object.assign(table.style, { width: "100%", borderCollapse: "separate", fontFamily: "Segoe UI, sans-serif" });
      const thead = document.createElement("thead");
      const trh = document.createElement("tr");
      const baseHeaders = ["NI", "Nome", "NIF", "NIB"];
      const baseWidths = ["40px", "175px", "120px", "175px"];
      const allHeaders = [...baseHeaders, ...columns.map(c => c.header), "Valor a Receber (€)"];
      const allWidths = [...baseWidths, ...columns.map(c => c.width), "120px"];
      allHeaders.forEach((h, i) => {
        const th = makeTh(h, "height:40px;line-height:40px;");
        th.style.width = allWidths[i];
        trh.appendChild(th);
      });
      thead.appendChild(trh);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      const rowsCount = elements.length > 0 ? elements.length : 10;
      const rowUpdaters = [];
      for (let i = 0; i < rowsCount; i++) {
        const elem = elements[i] || {};
        const tr = document.createElement("tr");
        const niKey = parseInt(elem.n_int, 10);
        tr.appendChild(makeTd(elem.n_int ? String(elem.n_int).padStart(3, '0') : ""));
        tr.appendChild(makeTd(elem.full_name || "", "text-align:center;padding:6px 8px;"));
        tr.appendChild(makeTd(elem.nif || "", "text-align:center;padding:6px 8px;"));
        tr.appendChild(makeTd(elem.nib || "", "text-align:center;padding:6px 8px;"));
        const columnValues = columns.map(col => {
          const qty = col.getQty(niKey);
          tr.appendChild(makeTd(String(qty), "text-align:center;font-weight:bold;padding:6px 8px;"));
          return qty;
        });
        const tdValor = document.createElement("td");
        tdValor.style.cssText = COMMON_TDTOTAL_STYLE + "text-align:right;font-weight:bold;padding:6px 8px;";
        const updateValor = () => {
          const total = calculateRowTotal(...columnValues);
          tdValor.textContent = formatCurrency(total);
          tr.style.display = total > 0 ? "" : "none";
        };
        updateValor();
        rowUpdaters.push(updateValor);
        tr.appendChild(tdValor);
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      wrapper.appendChild(table);
      inputIdsToWatch.forEach(id => {
        const el = $(id);
        if (el) el.addEventListener("input", () => rowUpdaters.forEach(fn => fn()));
      });
      if (optionsContainerId && $(optionsContainerId)) {
        $(optionsContainerId).style.display = "flex";
      }
      if (typeof updateDECIRTotalPaymentsByMonth === "function") {
        updateDECIRTotalPaymentsByMonth(containerId, totalContainerId, cardBodySelector);
      }
    }
    /* ─── IMPLEMENTAÇÃO: PAGAMENTOS DECIR ───────────────────────── */
    function createDecirPayTable(containerId, year, month, elements, turnosPorNI) {
      genericCreatePayTable({
        containerId, year, month, titlePrefix: "RELATÓRIO PARA PAGAMENTOS DE ECINS", elements,
        columns: [{header: "Qtd. Turnos", width: "100px", getQty: (ni) => turnosPorNI?.[ni] || 0}],
        calculateRowTotal: (qtdTurnos) => {
          return (parseVal("amal-value-pag") + parseVal("anepc-value-pag")) * qtdTurnos;
        },
        inputIdsToWatch: ["amal-value-pag", "anepc-value-pag"],
        optionsContainerId: "decir-pag-options",
        totalContainerId: "decir-payment-totals",
        cardBodySelector: "#decir-pag-ecins .major-card-body",
        tableHeight: "420px"
      });
    }
    /* ─── IMPLEMENTAÇÃO: PAGAMENTOS SBAS / OPAT ─────────────────── */
    function createSbaOpatPayTable(containerId, year, month, elements, turnosSbasPorNI, turnosOpatPorNI) {
      genericCreatePayTable({
        containerId, year, month, titlePrefix: "RELATÓRIO PARA PAGAMENTOS DE SBAs E OPATs", elements,
        columns: [{header: "Qtd. SBAS", width: "90px", getQty: (ni) => turnosSbasPorNI?.[ni] || 0}, {header: "Qtd. OPAT", width: "90px", getQty: (ni) => turnosOpatPorNI?.[ni] || 0}],
        calculateRowTotal: (qtdSbas, qtdOpat) => {
          return (parseVal("sbas-value-pag") * qtdSbas) + (parseVal("opat-value-pag") * qtdOpat);
        },
        inputIdsToWatch: ["sbas-value-pag", "opat-value-pag"],
        optionsContainerId: "sbaopat-pag-options",
        totalContainerId: "sbaopat-payment-totals",
        cardBodySelector: "#decir-pag-sbaopat .major-card-body",
        tableHeight: "420px"
      });
    }
    /* ─── CÁLCULOS REGISTOS (DECIR) ──────────────────────────── */
    function updateAllDecirValues(tbodyParam) {
      const amalCents  = Math.round(parseVal("amal-value-reg") * 100);
      const anepcCents = Math.round(parseVal("anepc-value-reg") * 100);
      const tbody = tbodyParam || document.querySelector("#table-container-dec-reg table tbody");
      if (!tbody) return;
      const rows = Array.from(tbody.querySelectorAll("tr:not(.total-elements-row)"));
      for (let i = 0; i < rows.length; i += 2) {
        const [trD, trN] = [rows[i], rows[i + 1]];
        if (!trN) continue;
        const sum = (Number(trD.querySelector("td.total-cell")?.textContent) || 0) + (Number(trN.querySelector("td.total-cell")?.textContent) || 0);
        const tds = Array.from(trD.querySelectorAll("td"));
        const [amalCell, anepcCell, globalCell] = tds.slice(-3);
        const fmt = val => typeof formatCurrency === "function" ? formatCurrency(val) : val.toFixed(2) + " €";
        if (amalCell) amalCell.textContent = fmt((sum * amalCents) / 100);
        if (anepcCell) anepcCell.textContent = fmt((sum * anepcCents) / 100);
        if (globalCell) globalCell.textContent = fmt((sum * (amalCents + anepcCents)) / 100);
      }
      if (typeof updateGeneralTotals === "function") {
        setTimeout(() => updateGeneralTotals(tbody), 0);
      }
    }
    /* ─── CÁLCULOS REGISTOS (SBAS / OPAT) ──────────────────────────── */
    function updateAllValuesSbaOpat(tbodyParam) {
      const tbody = tbodyParam;
      if (!tbody) return;
      const sbasCents = Math.round((SBAS_RATE || 0) * 100);
      const opatCents = Math.round((OPAT_RATE || 0) * 100);
      const rows = Array.from(tbody.querySelectorAll("tr:not(.total-elements-row)"));
      for (let i = 0; i < rows.length; i += 2) {
        const trD = rows[i];
        const trN = rows[i + 1];
        if (!trN) continue;
        const editablesD = Array.from(trD.querySelectorAll("td[contenteditable='true']"));
        const editablesN = Array.from(trN.querySelectorAll("td[contenteditable='true']"));
        const allEditables = [...editablesD, ...editablesN];
        let countS = 0;
        let countO = 0;
        allEditables.forEach(td => {
          const char = td.textContent.trim().toUpperCase();
          if (char === "S") countS++;
          if (char === "O") countO++;
        });
        const valorSBAS = (countS * sbasCents) / 100;
        const valorOPAT = (countO * opatCents) / 100;
        const valorGlobal = valorSBAS + valorOPAT;
        const c1 = trD.querySelector(".val-col-1");
        const c2 = trD.querySelector(".val-col-2");
        const cG = trD.querySelector(".val-col-global");
        const fmt = val => typeof formatCurrency === "function" ? formatCurrency(val) : val.toFixed(2) + " €";
        if (c1) c1.textContent = fmt(valorSBAS);
        if (c2) c2.textContent = fmt(valorOPAT);
        if (cG) cG.textContent = fmt(valorGlobal);
      }
    }
    function updateGeneralTotals(tbodyParam) {
      const tbody = tbodyParam || document.querySelector("#table-container-dec-reg table tbody");
      if (!tbody) return;
      let [amal, anepc, global] = [0,0,0];
      const toCents = cell => {
        if (!cell) return 0;
        return Math.round((parseFloat(cell.textContent.replace(/[€\s]/g,"").replace(/\./g,"").replace(",",".")) || 0) * 100);
      };
      const isMoney = cell => (cell?.textContent||"").includes("€") || (cell?.textContent||"").includes(",");
      Array.from(tbody.querySelectorAll("tr")).forEach((_,i,arr) => {
        if (i%2!==0) return;
        const tds = Array.from(arr[i].querySelectorAll("td"));
        if (tds.length < 3) return;
        const [aC, nC, gC] = tds.slice(-3);
        if (!isMoney(aC)||!isMoney(nC)||!isMoney(gC)) return;
        amal += toCents(aC); anepc += toCents(nC); global += toCents(gC);
      });
      let totalContainer = $("decir-general-totals");
      if (!totalContainer) {
        totalContainer = document.createElement("div");
        totalContainer.id = "decir-general-totals";
        totalContainer.style.marginTop = "8px";
        (tbody.closest("div") || document.body).appendChild(totalContainer);
      }
      const colSpan = tbody.querySelector("tr").children.length - 2;
      totalContainer.innerHTML = `
        <table style="width:100%;border-collapse:collapse;border:none;margin:0 0 10px 0;">
        ${[["Total AMAL:",amal/100,""],["Total ANEPC:",anepc/100,""],["Total GLOBAL:",global/100,"font-size:14px;color:#8B0000;"]]
        .map(([lbl,val,style]) => `
          <tr>
            <td colspan="${colSpan}" style="border:none;background:#fff;"></td>
            <td style="text-align:left;width:100px;border:1px solid #ccc;"><strong>${lbl}</strong></td>
            <td style="text-align:right;font-weight:bold;${style}width:116px;border:1px solid #ccc;">${formatCurrency(val)}</td>
          </tr>`).join('')}
        </table>
      `;
    }
    /* ─── TOTAL A PAGAR (rodapé do card) ────────────────────────── */
    function updateDECIRTotalPaymentsByMonth(tableContainerId, totalContainerId = "decir-payment-totals", cardBodySelector = "#decir-pag-ecins .major-card-body") {
      const table = tableContainerId
        ? document.querySelector(`#${tableContainerId} table.pag-table`)
        : document.querySelector("table.pag-table");
      if (!table) return;
      const grandTotalCents = Array.from(table.querySelectorAll("tbody tr")).reduce((acc, tr) => {
        const tds = Array.from(tr.querySelectorAll("td"));
        const last = tds[tds.length - 1];
        if (!last) return acc;
        return acc + Math.round((parseCurrency(last.textContent)) * 100);
      }, 0);
      let tc = $(totalContainerId);
      const cardBody = document.querySelector(cardBodySelector);
      if (!cardBody) return;
      if (!tc) {
        tc = document.createElement("div");
        tc.id = totalContainerId;
        Object.assign(tc.style, { margin: "5px 0 0 0", width: "100%", display: "none" });
        cardBody.appendChild(tc);
      }
      tc.innerHTML = `
        <div style="display: flex; justify-content: flex-end; font-size: 16px; font-weight: bold;">
          <div style="padding: 8px 10px; border: 1px solid #ccc; border-right: 0; background: #f7f7f7; width: 163px; text-align: right; border-top-left-radius: 5px; border-bottom-left-radius:5px;">TOTAL A PAGAR:</div>
          <div style="padding: 8px 10px; border: 1px solid #ccc; background: #e0f7e0; color: #006400; width: 203px; text-align: right; border-top-right-radius: 5px; border-bottom-right-radius: 5px;">${formatCurrency(grandTotalCents / 100)}</div>
        </div>
      `;
      tc.style.display = "flex";
      tc.style.justifyContent = "flex-end";
    }
    /* ─── MODAL DE CONFIRMAÇÃO (UTILITÁRIO COMPARTILHADO) ──────────── */
    function showPopupConfirm(message) {
      return new Promise(resolve => {
        const modal = $("popup-confirm-modal");
        if (!modal) return resolve(false);
        $("popup-confirm-message").textContent = message;
        modal.classList.add("show");
        const okBtn = $("popup-confirm-ok-btn");
        const cancelBtn = $("popup-confirm-cancel-btn");
        const cleanup = (result) => {
          modal.classList.remove("show");
          okBtn?.removeEventListener("click", onOk);
          cancelBtn?.removeEventListener("click", onCancel);
          resolve(result);
        };
        const onOk = () => cleanup(true);
        const onCancel = () => cleanup(false);
        okBtn?.addEventListener("click", onOk);
        cancelBtn?.addEventListener("click", onCancel);
      });
    }
    /* ═══════════════════════════════════════════════════════════════
    MOTOR GENÉRICO DE LIMPEZA DE TABELA (DECIR / SBA / OPAT)
    ═══════════════════════════════════════════════════════════════ */
    async function genericClearTable({
      tableContainerId, monthsContainerSelector, yearInputId, tableName, reloadDataFn
    }) {
      if (!$(tableContainerId)) return;
      const monthBtn = document.querySelector(`${monthsContainerSelector} .btn.active`);
      if (!monthBtn) return showPopup('popup-danger', "Nenhum mês selecionado.");
      const month = Array.from(document.querySelectorAll(`${monthsContainerSelector} .btn`)).indexOf(monthBtn) + 1 + 4;
      const yearInput = $(yearInputId);
      const year = yearInput ? parseInt(yearInput.value, 10) : new Date().getFullYear();
      const monthName = monthBtn.textContent.trim();
      const confirmed = await showPopupConfirm(`Tem certeza que quer limpar os dados de ${monthName} de ${year}?`);
      if (!confirmed) return;
      try {
        const corpId = typeof getCorpId === "function" ? getCorpId() : "";
        const corpParam = corpId ? `&corp_oper_nr=eq.${corpId}` : "";
        const supabaseUrl = window.SUPABASE_URL || SUPABASE_URL;
        const headers = window.getSupabaseHeaders ? window.getSupabaseHeaders() : getSupabaseHeaders();
        const res = await fetch(`${supabaseUrl}/rest/v1/${tableName}?year=eq.${year}&month=eq.${month}${corpParam}`, {
          method: "DELETE",
          headers: headers
        });
        if (!res.ok) throw new Error(await res.text() || "Erro ao apagar dados");
        showPopup('popup-success', `Dados de ${monthName} de ${year} apagados com sucesso!`);
        if (typeof reloadDataFn === "function") {
          await reloadDataFn(year, month);
        }
      } catch (err) {
        console.error(`Erro ao apagar tabela ${tableName}:`, err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao apagar: " + err.message);
      }
    }
    /* ─── IMPLEMENTAÇÕES ESPECÍFICAS DE LIMPEZA ────────────────────── */
    window.clearDecirTable = async function() {
      await genericClearTable({
        tableContainerId: "table-container-dec-reg",
        monthsContainerSelector: "#months-container-dec-reg",
        yearInputId: "year-dec-reg",
        tableName: "decir_reg_pag_ecin",
        reloadDataFn: async (year, month) => {
          const container = document.querySelector("#table-container-dec-reg");
          if (!container) return;
          container.querySelectorAll("td[contenteditable='true'], td.day-cell").forEach(cell => {
            cell.textContent = "";
            cell.refreshMark?.();
          });
          container.querySelectorAll("td.total-cell").forEach(tc => tc.textContent = "0");
          window.updateDailyTotals?.();
          const tbody = container.querySelector("table tbody");
          if (tbody && typeof window.updateAllDecirValues === "function") {
            window.updateAllDecirValues(tbody);
          }
        }
      });
    };
    window.clearSbaOpatTable = async function() {
      await genericClearTable({
        tableContainerId: "table-container-sbaopat-reg",
        monthsContainerSelector: "#months-container-sbaopat-reg",
        yearInputId: "year-sbaopat-reg",
        tableName: "decir_reg_pag_opatsba",
        reloadDataFn: async (year, month) => {
          const container = document.querySelector("#table-container-sbaopat-reg");
          if (!container) return;
          container.querySelectorAll("td[contenteditable='true'], td.day-cell").forEach(cell => {
            cell.textContent = "";
            cell.refreshMark?.();
          });
          container.querySelectorAll("td.total-cell").forEach(tc => tc.textContent = "0");
          window.updateDailyTotals?.();
          const tbody = container.querySelector("table tbody");
          if (tbody && typeof window.updateAllValuesSbaOpat === "function") {
            window.updateAllValuesSbaOpat(tbody);
          }
        }
      });
    }; 
    /* ═══════════════════════════════════════════════════════════════
    MOTOR GENÉRICO DE GRAVAÇÃO (DECIR / SBA / OPAT)
    ═══════════════════════════════════════════════════════════════ */
    async function genericSaveData({
      tableContainerSelector, yearInputId, monthsContainerSelector, saveBtnId, tableName, logDescription, successMessage, parseCellData
    }) {
      const table = document.querySelector(`${tableContainerSelector} table tbody`);
      if (!table) return showPopup('popup-danger', "Nenhuma tabela aberta.");
      const corpOperNr = typeof getCorpId === "function" && getCorpId() ? String(getCorpId()).trim().padStart(4, "0") : null;
      const year = parseInt($(yearInputId)?.value, 10);
      const monthBtn = document.querySelector(`${monthsContainerSelector} .btn.active`);
      if (!monthBtn) return showPopup('popup-danger', "Nenhum mês selecionado.");
      const month = Array.from(document.querySelectorAll(`${monthsContainerSelector} .btn`)).indexOf(monthBtn) + 1 + 4;
      const btn = $(saveBtnId);
      if (btn) { btn.disabled = true; btn.textContent = "A gravar..."; }
      try {
        let last_n_int = null, last_abv_name = null;
        const payload = [];
        Array.from(table.querySelectorAll("tr:not(.total-elements-row)")).forEach(row => {
          const cells = Array.from(row.querySelectorAll("td"));
          let n_int = parseInt((cells[0]?.textContent || "").trim(), 10);
          if (isNaN(n_int)) n_int = last_n_int;
          let nameRaw = (cells[1]?.textContent || "").trim();
          if (["X", "S", "O"].includes(nameRaw.toUpperCase())) nameRaw = "";
          const abv_name = nameRaw || last_abv_name;
          if (!n_int || !abv_name) return;
          last_n_int = n_int; 
          if (nameRaw) last_abv_name = nameRaw;
          const turnoCell = cells.find(td => ["D", "N"].includes((td.textContent || "").trim().toUpperCase()));
          if (!turnoCell) return;
          const shift = turnoCell.textContent.trim().toUpperCase();
          cells.filter(td => td.isContentEditable).forEach((cell, idx) => {
            const val = cell.textContent.trim().toUpperCase();
            const parsed = parseCellData(val);
            if (parsed) {
              payload.push({n_int, abv_name, year, month, day: idx + 1, shift, corp_oper_nr: corpOperNr, ...parsed});
            }
          });
        });
        const supabaseUrl = window.SUPABASE_URL || SUPABASE_URL;
        const headers = window.getSupabaseHeaders ? window.getSupabaseHeaders() : getSupabaseHeaders();
        const rpcRes = await fetch(`${supabaseUrl}/rest/v1/rpc/decir_replace_month`, {
          method: "POST",
          headers: { ...headers, "Content-Type": "application/json" },
          body: JSON.stringify({p_table: tableName, p_corp: corpOperNr, p_year: String(year), p_month: String(month), p_rows: payload})
        });
        if (!rpcRes.ok) throw new Error(await rpcRes.text() || "Erro ao gravar");
        try {
          const loggedNIntRaw = sessionStorage.getItem("currentNInt");
          const loggedNIntPadded = String(loggedNIntRaw).trim().padStart(3, "0");
          const loggedNIntNumeric = parseInt(loggedNIntRaw, 10);
          if (loggedNIntRaw) {
            let userAbvName = "";
            const userResponse = await fetch(`${supabaseUrl}/rest/v1/reg_elems?n_int=eq.${loggedNIntPadded}&corp_oper_nr=eq.${corpOperNr}&select=abv_name`, {
              method: "GET",
              headers: headers
            });
            if (userResponse.ok) {
              const userData = await userResponse.json();
              if (userData && userData.length > 0) userAbvName = userData[0].abv_name;
            }
            const logRes = await fetch(`${supabaseUrl}/rest/v1/reg_logs`, {
              method: "POST",
              headers: { ...headers, "Content-Type": "application/json", "Prefer": "return=representation" },
              body: JSON.stringify({n_int: loggedNIntNumeric, abv_name: userAbvName || null, efect: `${logDescription} do Mês ${month}/${year}`, corp_oper_nr: corpOperNr})
            });
            if (!logRes.ok) console.error("Falha ao gravar log:", logRes.status, await logRes.text());
          }
        } catch (logErr) {
          console.error("Falha ao processar bloco de log:", logErr);
        }
        showPopup('popup-success', successMessage);
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', "Erro ao gravar: " + err.message);
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = "Guardar"; }
      }
    }
    /* ─── IMPLEMENTAÇÕES ESPECÍFICAS (DECIR E SBA/OPAT) ──────────── */
    window.saveDecirFull = function() {
      return genericSaveData({tableContainerSelector: "#table-container-dec-reg", yearInputId: "year-dec-reg", monthsContainerSelector: "#months-container-dec-reg", saveBtnId: "save-dec-btn",
                          tableName: "decir_reg_pag_ecin",
        logDescription: "Alterou os Registos para Pagamentos DECIR",
        successMessage: "Registo DECIR gravado com sucesso!",
        parseCellData: (val) => val === "X" ? {} : null
      });
    };
    window.saveSbaOpatFull = function() {
      return genericSaveData({
        tableContainerSelector: "#table-container-sbaopat-reg",
        yearInputId: "year-sbaopat-reg",
        monthsContainerSelector: "#months-container-sbaopat-reg",
        saveBtnId: "save-sbaopat-btn",
        tableName: "decir_reg_pag_opatsba",
        logDescription: "Alterou os Registos para Pagamentos SBA/OPAT",
        successMessage: "Registo SBA/OPAT gravado com sucesso!",
        parseCellData: (val) => {
          if (val === "S") return { type: "sba" };
          if (val === "O") return { type: "opat" };
          return null;
        }
      });
    };
    /* ═══════════════════════════════════════════════════════════════
    MOTOR GENÉRICO: TABELA COD.A33
    ═══════════════════════════════════════════════════════════════ */
    function genericCreateCodA33Table({
      containerId, year, titleText, elements, months = [4, 5, 6, 7, 8, 9, 10], monthLabels = ["ABRIL", "MAIO", "JUNHO", "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO"],
      getQtyForMonth, getValueForMonth, inputIdsToWatch, onAfterUpdate, tableClass = "coda33-table", tableHeight = null
    }) {
      const container = $(containerId);
      if (!container) return;
      container.innerHTML = "";
      container.appendChild(makeTitle(titleText));
      const wrapper = decirMakeWrapper(container);
      if (tableHeight) {
        wrapper.style.maxHeight = tableHeight;
        wrapper.style.overflowY = "auto";
      }
      const table = document.createElement("table");
      table.className = tableClass;
      Object.assign(table.style, { width: "100%", borderCollapse: "separate", fontFamily: "Segoe UI, sans-serif" });
      const thead = document.createElement("thead");
      const trh = document.createElement("tr");
      [["NI", "40px"], ["Nome", "175px"], ["NIF", "120px"]].forEach(([h, w]) => {
        const th = makeTh(h, "height:40px;line-height:40px;");
        th.style.width = w;
        trh.appendChild(th);
      });
      monthLabels.forEach(m => {
        const thS = makeTh(`Turnos ${m}`, "width:90px;display:none;");
        const thV = makeTh(m, "width:100px;height:40px;line-height:40px;");
        trh.appendChild(thS); trh.appendChild(thV);
      });
      const thTotal = document.createElement("th");
      thTotal.innerHTML = "Total por<br>Contribuinte";
      thTotal.style.cssText = COMMON_THTOTAL_STYLE + "width:130px;height:40px;line-height:20px;";
      trh.appendChild(thTotal);
      thead.appendChild(trh);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      const rowsCount = elements.length > 0 ? elements.length : 10;
      const renderRows = () => {
        tbody.innerHTML = "";
        for (let i = 0; i < rowsCount; i++) {
          const elem = elements[i] || {};
          const tr = document.createElement("tr");
          const niKey = parseInt(elem.n_int, 10);
          tr.appendChild(makeTd(elem.n_int ? String(elem.n_int).padStart(3, '0') : ""));
          tr.appendChild(makeTd(elem.full_name || "", "text-align:center;padding:6px 8px;"));
          tr.appendChild(makeTd(elem.nif || "", "text-align:center;padding:6px 8px;"));
          let totalForRow = 0;
          months.forEach(m => {
            const qtd = getQtyForMonth(m, niKey);
            const tdT = makeTd(String(qtd), "text-align:center;font-weight:bold;padding:6px 8px;");
            tdT.style.display = "none";
            const val = getValueForMonth(m, niKey);
            const tdV = document.createElement("td");
            tdV.style.cssText = COMMON_TD_STYLE + "font-weight:bold;padding:6px 8px;text-align:right;";
            tdV.className = `valor-mes-${m}`;
            tdV.textContent = formatCurrency(val);
            tdV.setAttribute("data-value", val);
            totalForRow += val;
            tr.appendChild(tdT);
            tr.appendChild(tdV);
          });
          const tdTotalContributor = document.createElement("td");
          tdTotalContributor.className = "total-contributor";
          tdTotalContributor.style.cssText = COMMON_TD_STYLE + "font-weight:bold;padding:6px 8px;text-align:right;";
          tdTotalContributor.textContent = formatCurrency(totalForRow);
          tr.appendChild(tdTotalContributor);
          tr.style.display = totalForRow > 0 ? "" : "none";
          tbody.appendChild(tr);
        }
      };
      renderRows();
      table.appendChild(tbody);
      wrapper.appendChild(table);
      inputIdsToWatch.forEach(id => {
        const el = $(id);
        if (el) el.addEventListener("input", () => { renderRows(); if (typeof onAfterUpdate === "function") onAfterUpdate(); });
      });
      if (typeof onAfterUpdate === "function") onAfterUpdate();
    }
    /* ─── IMPLEMENTAÇÃO: COD.A33 DECIR ──────────────────────────── */
    function createDecirCodA33Table(containerId, year, elements, turnosPorMes) {
      genericCreateCodA33Table({
        containerId, year, titleText: `RELATÓRIO ANUAL DECIR(ECINS) ${year} - Cod.A33`, elements,
        getQtyForMonth: (m, ni) => turnosPorMes?.[m]?.[ni] || 0,
        getValueForMonth: (m, ni) => {
          const qtd = turnosPorMes?.[m]?.[ni] || 0;
          return (parseVal("amal-value-pag") + parseVal("anepc-value-pag")) * qtd;
        },
        inputIdsToWatch: ["amal-value-pag", "anepc-value-pag"],
        tableHeight: "469px",
        onAfterUpdate: () => {
          if (typeof updateDECIRTotalPaymentsByMonth === "function") updateDECIRTotalPaymentsByMonth();
          updateDECIRTotalCodA33("table-container-dec-coda33");
        }
      });
    }
    /* ─── IMPLEMENTAÇÃO: COD.A33 SBAS/OPAT ──────────────────────── */
    function createSbaOpatCodA33Table(containerId, year, elements, turnosSbasPorMes, turnosOpatPorMes) {
      genericCreateCodA33Table({
        containerId, year, titleText: `RELATÓRIO ANUAL DECIR(SBAs E OPATs) ${year} - Cod.A33`, elements,
        getQtyForMonth: (m, ni) => (turnosSbasPorMes?.[m]?.[ni] || 0) + (turnosOpatPorMes?.[m]?.[ni] || 0),
        getValueForMonth: (m, ni) => {
          const qtdSbas = turnosSbasPorMes?.[m]?.[ni] || 0;
          const qtdOpat = turnosOpatPorMes?.[m]?.[ni] || 0;
          return (parseVal("sbas-value-pag") * qtdSbas) + (parseVal("opat-value-pag") * qtdOpat);
        },
        inputIdsToWatch: ["sbas-value-pag", "opat-value-pag"],
        tableHeight: "469px",
        onAfterUpdate: () => {
          if (typeof updateDECIRTotalPaymentsByMonth === "function") {
            updateDECIRTotalPaymentsByMonth("table-container-sbaopat-pag", "sbaopat-payment-totals", "#decir-pag-sbaopat .major-card-body");
          }
          updateDECIRTotalCodA33("table-container-sbaopat-coda33");
        }
      });
    }
    /* ─── TOTAIS RODAPÉ COD.A33 (generalizada) ──────────────────── */
    function updateDECIRTotalCodA33(tableContainerId) {
      const table = document.querySelector(`#${tableContainerId} table`);
      if (!table) return;
      const tbody = table.querySelector("tbody");
      if (!tbody) return;
      tbody.querySelector(".total-coda33")?.remove();
      const monthCols = Array.from(table.querySelectorAll("thead th")).filter(th => th.style.display !== "none" && !th.innerHTML.includes("Total") && !["NI","Nome","NIF"].includes(th.textContent.trim()));
      const headerCells = Array.from(table.querySelector("thead tr").children);
      const monthIndices = monthCols.map(th => headerCells.indexOf(th));
      const monthSums = monthIndices.map(() => 0);
      Array.from(tbody.querySelectorAll("tr")).forEach(tr => {
        const tds = Array.from(tr.querySelectorAll("td"));
        monthIndices.forEach((idx, i) => { if (idx >= 0 && tds[idx]) monthSums[i] += Math.round(parseCurrency(tds[idx].textContent) * 100); });
      });
      const grandTotal = monthSums.reduce((a, b) => a + b, 0);
      const totalRow = document.createElement("tr");
      totalRow.className = "total-coda33";
      Object.assign(totalRow.style, { fontWeight: "bold", backgroundColor: "#e0f7e0" });
      const tdFixed = document.createElement("td");
      tdFixed.textContent = "Somatórios:";
      tdFixed.colSpan = 3;
      Object.assign(tdFixed.style, { textAlign: "right", backgroundColor: "#f7f7f7" });
      totalRow.appendChild(tdFixed);
      monthSums.forEach(sum => {
        const td = document.createElement("td");
        td.textContent = formatCurrency(sum / 100);
        td.style.textAlign = "right";
        totalRow.appendChild(td);
      });
      const tdTotal = document.createElement("td");
      tdTotal.textContent = formatCurrency(grandTotal / 100);
      Object.assign(tdTotal.style, { textAlign: "right", backgroundColor: "#c0ffc0" });
      totalRow.appendChild(tdTotal);
      tbody.appendChild(totalRow);
    }
    /* ─── HANDLERS BOTÃO COD.A33 ────────────────────────────────── */
    async function handleDecirCodA33Button() {
      const tableContainer = $("table-container-dec-coda33");
      const emitBtn = $("emit-coda33-dec-btn");
      const year = parseInt($("year-dec-pag")?.value || new Date().getFullYear(), 10);
      /* troca para o A33 de uma só vez: esconde o mês e mostra o A33 ANTES de desenhar a tabela (o ajuste da altura já mede o ecrã final) */
      const show = () => {
        ["table-container-dec-pag", "decir-pag-options", "decir-payment-totals"].forEach(id => { const el = $(id); if (el) el.style.display = "none"; });
        const opt = $("decir-coda33-options"); if (opt) opt.style.display = "flex";
        if (emitBtn) emitBtn.style.display = "block"; if (tableContainer) tableContainer.style.display = "block";
      };
      try {
        const months = [4, 5, 6, 7, 8, 9, 10];
        const turnosPorMes = {};
        const [elements, allShifts] = await Promise.all([loadDecirCodA33Elements(year, 1), Promise.all(months.map(m => loadDecirShiftsByNI(year, m)))]);
        allShifts.forEach((t, i) => { turnosPorMes[months[i]] = t; });
        if (!elements.length) {
          tableContainer.innerHTML = "<p>Nenhum elemento encontrado.</p>";
          show();
          return;
        }
        show();
        createDecirCodA33Table("table-container-dec-coda33", year, elements, turnosPorMes);
      } catch (err) {
        console.error("Erro no COD.A33:", err);
      }
    }
    async function handleSbaOpatCodA33Button() {
      const tableContainer = $("table-container-sbaopat-coda33");
      const emitBtn = $("emit-coda33-sbaopat-btn");
      const year = parseInt($("year-sbaopat-pag")?.value || new Date().getFullYear(), 10);
      const show = () => {
        ["table-container-sbaopat-pag", "sbaopat-pag-options", "sbaopat-payment-totals"].forEach(id => { const el = $(id); if (el) el.style.display = "none"; });
        const opt = $("sbaopat-coda33-options"); if (opt) opt.style.display = "flex";
        if (emitBtn) emitBtn.style.display = "block"; if (tableContainer) tableContainer.style.display = "block";
      };
      try {
        const elements = await loadSbaOpatCodA33Elements(year, 1);
        const months = [4, 5, 6, 7, 8, 9, 10];
        const turnosSbasPorMes = {};
        const turnosOpatPorMes = {};
        const [allSbas, allOpat] = await Promise.all([Promise.all(months.map(m => loadSbaOpatShiftsByNI(year, m, "sba"))),
                                                      Promise.all(months.map(m => loadSbaOpatShiftsByNI(year, m, "opat")))]);
        allSbas.forEach((t, i) => { turnosSbasPorMes[months[i]] = t; });
        allOpat.forEach((t, i) => { turnosOpatPorMes[months[i]] = t; });
        if (!elements.length) {
          tableContainer.innerHTML = "<p>Nenhum elemento encontrado.</p>";
          show();
          return;
        }
        show();
        createSbaOpatCodA33Table("table-container-sbaopat-coda33", year, elements, turnosSbasPorMes, turnosOpatPorMes);
      } catch (err) {
        console.error("Erro no COD.A33 SBA/OPAT:", err);
      }
    }
    /* ═══════════════════════════════════════════════════════════════
    MOTOR GENÉRICO: TABELA ANEPC
    ═══════════════════════════════════════════════════════════════ */
    function genericCreateAnepcTable({ containerId, year, month, titleText, elements, getQtyForNI, valueInputId, calcValue, optionsContainerId }) {
      const container = $(containerId);
      if (!container) return;
      container.innerHTML = "";
      container.appendChild(makeTitle(titleText));
      const wrapper = decirMakeWrapper(container);
      const table = document.createElement("table");
      table.className = "anepc-table";
      Object.assign(table.style, {width:"100%", borderCollapse:"separate", fontFamily:"Segoe UI, sans-serif"});
      const thead = document.createElement("thead");
      const trh = document.createElement("tr");
      [["Nº Mecanográfico","120px"],["Função","100px"],["Nome","200px"],["Qtd. Turnos","100px"],["Valor ANEPC (€)","140px"]]
      .forEach(([h,w]) => {
        const th = makeTh(h, "height:40px;line-height:40px;");
        th.style.width = w;
        trh.appendChild(th);
      });
      thead.appendChild(trh);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      const rowsCount = elements.length > 0 ? elements.length : 10;
      const valueUpdaters = [];
      for (let i=0; i<rowsCount; i++) {
        const elem = elements[i] || {};
        const tr = document.createElement("tr");
        const niKey = parseInt(elem.n_int,10);
        const qtyShifts = getQtyForNI(niKey);
        tr.appendChild(makeTd(elem.n_file ? String(elem.n_file) : "", "text-align:center;"));
        tr.appendChild(makeTd(elem.patent||"", "text-align:center;padding:6px 8px;"));
        tr.appendChild(makeTd(elem.full_name||"", "text-align:center;padding:6px 8px;"));
        tr.appendChild(makeTd(String(qtyShifts), "text-align:center;font-weight:bold;padding:6px 8px;"));
        const tdValue = document.createElement("td");
        tdValue.style.cssText = COMMON_TDTOTAL_STYLE + "text-align:right;font-weight:bold;padding:6px 8px;";
        const updateValor = typeof calcValue === "function"
          ? () => {
            const v = calcValue(niKey);
            tdValue.textContent = v === null ? "—" : formatCurrency(v);
          }
          : () => { tdValue.textContent = formatCurrency(parseVal(valueInputId) * qtyShifts); };
          updateValor();
          valueUpdaters.push(updateValor);
          tr.appendChild(tdValue);
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        wrapper.appendChild(table);
        if (!calcValue && valueInputId) {
          const inp = $(valueInputId);
        if (inp) inp.addEventListener("input", () => valueUpdaters.forEach(fn => fn()));
      }
      const opt = $(optionsContainerId); if(opt) opt.style.display="flex";
      if (typeof updateAnepcTotals==='function') updateAnepcTotals();
    }
    function createDecirAnepcTable(containerId, year, month, elements, turnosPorNI) {
      genericCreateAnepcTable({containerId, year, month, titleText: `RELATÓRIO ANEPC ECINs - ${MONTH_NAMES_UPPER[month-1]} ${year}`, elements, getQtyForNI: (ni) => turnosPorNI?.[ni] || 0, 
                               valueInputId: "anepc-value-anepc", optionsContainerId: "decir-anepc-options"});
    }
    window.createDecirAnepcTable = createDecirAnepcTable;
    function createSbaOpatAnepcTable(containerId, year, month, elements, turnosSbasPorNI, turnosOpatPorNI) {
      genericCreateAnepcTable({containerId, year, month, titleText: `RELATÓRIO ANEPC SBAs E OPATs - ${MONTH_NAMES_UPPER[month-1]} ${year}`, elements, getQtyForNI: (ni) => (turnosSbasPorNI?.[ni] || 0) + (turnosOpatPorNI?.[ni] || 0),
      calcValue: (ni) => {
        if (SBAS_RATE === 0 && OPAT_RATE === 0) return null;
        return (turnosSbasPorNI?.[ni] || 0) * SBAS_RATE + (turnosOpatPorNI?.[ni] || 0) * OPAT_RATE;
      },
      optionsContainerId: "decir-anepc-sbaopat-options"  
      });
    }
    window.createSbaOpatAnepcTable = createSbaOpatAnepcTable;
    /* ─── CARREGAR AUDITORIA DE LOGS (DESIGN PERSONALIZADO) ─── */
    async function loadAuditLogs() {
      const corpOperNr = typeof getCorpId === "function" && getCorpId() ? String(getCorpId()).trim().padStart(4, "0") : null;
      if (!corpOperNr) {
        console.error("loadAuditLogs: corp_oper_nr não disponível.");
        return;
      }
      const container = document.getElementById("table-container-audit-logs");
      if (!container) return;
      container.innerHTML = "";
      const loading = document.createElement("div");
      loading.textContent = "A carregar registos de auditoria...";
      Object.assign(loading.style, {textAlign: "center", padding: "20px", fontFamily: "Segoe UI, sans-serif", opacity: "0.7"});
      container.appendChild(loading);
      try {
        const url = `${SUPABASE_URL}/rest/v1/reg_logs?select=*&corp_oper_nr=eq.${corpOperNr}&order=created_at.desc`;
        const response = await fetch(url, {
          method: "GET",
          headers: {...getSupabaseHeaders(), "Range": "0-500", "Prefer": "count=exact"}
        });
        if (!response.ok) throw new Error(await response.text() || "Erro ao obter dados do Supabase");
        const logs = await response.json();
        container.innerHTML = "";
        if (!logs || logs.length === 0) {
          const empty = document.createElement("div");
          empty.textContent = "Nenhum registo de auditoria encontrado.";
          Object.assign(empty.style, {textAlign: "center", padding: "20px", fontFamily: "Segoe UI, sans-serif", opacity: "0.7"});
          container.appendChild(empty);
          return;
        }
        const title = document.createElement("div");
        title.textContent = "HISTÓRICO GERAL DE AUDITORIA DE LOGS";
        Object.assign(title.style, {textAlign: "center", fontWeight: "bold", fontSize: "15px", fontFamily: "Segoe UI, sans-serif", color: "#131a69", marginBottom: "10px", marginTop: "10px", letterSpacing: "0.5px"});
        container.appendChild(title);
        const wrapper = document.createElement("div");
        wrapper.id = "decir-audit-logs-wrapper";
        Object.assign(wrapper.style, {overflowX: "auto", overflowY: "auto", width: "100%", maxHeight: "500px", marginTop: "0px", borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"});
        if (!document.getElementById("audit-logs-style")) {
          const style = document.createElement("style");
          style.id = "audit-logs-style";
          style.textContent = `
            #decir-audit-logs-wrapper::-webkit-scrollbar {height: 6px; width: 6px;}
            #decir-audit-logs-wrapper::-webkit-scrollbar-thumb {background: #131a69; border-radius: 10px;}
            #decir-audit-logs-wrapper::-webkit-scrollbar-track {background: #f0f0f0; border-radius: 10px;}
          `;
          document.head.appendChild(style);
        }
        const table = document.createElement("table");
        Object.assign(table.style, {width: "100%", minWidth: "900px", borderCollapse: "separate", borderSpacing: "0", fontFamily: "Segoe UI, sans-serif", fontSize: "13px"});
        const thead = document.createElement("thead");
        const trh = document.createElement("tr");
        const headers = [{label: "NI", width: "80px"}, {label: "Nome", width: "220px"}, {label: "Alteração", width: "400px"}, {label: "Data de Alteração", width: "200px"}];
        headers.forEach((h, i) => {
          const th = document.createElement("th");
          th.textContent = h.label;
          Object.assign(th.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", background: "#131a69", color: "#fff", textAlign: "center", padding: "10px 6px", fontWeight: "bold", position: "sticky", top: "0",
                        zIndex: "2", width: h.width, minWidth: h.width, whiteSpace: "nowrap"});
          if (i === 0) th.style.borderTopLeftRadius = "8px";
          if (i === headers.length - 1) th.style.borderTopRightRadius = "8px";
          trh.appendChild(th);
        });
        thead.appendChild(trh);
        table.appendChild(thead);
        const tbody = document.createElement("tbody");
        logs.forEach((log, index) => {
          const tr = document.createElement("tr");
          const isLastRow = index === logs.length - 1;
          tr.style.background = index % 2 === 0 ? "#f5f6fa" : "#fff";
          const localDate = log.created_at 
            ? new Date(log.created_at).toLocaleString('pt-PT', {day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'}) : '─';
          const niFormatted = log.n_int != null ? String(log.n_int).padStart(3, "0") : "─";
          const createCell = (text, textAlign, isBold, isFirstCol, isLastCol) => {
            const td = document.createElement("td");
            td.textContent = text || '─';
            Object.assign(td.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", padding: "8px 10px", verticalAlign: "middle", textAlign: textAlign, fontSize: "12px", color: isBold ? "#131a69" : "#333", 
                          fontWeight: isBold ? "bold" : "normal", borderBottomLeftRadius: isLastRow && isFirstCol ? "8px" : "", borderBottomRightRadius: isLastRow && isLastCol ? "8px" : ""});
            return td;
          };
          tr.appendChild(createCell(niFormatted, "center", true, true, false));
          tr.appendChild(createCell(log.abv_name, "left", false, false, false));
          tr.appendChild(createCell(log.efect, "left", false, false, false));
          tr.appendChild(createCell(localDate, "center", false, false, true));
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        wrapper.appendChild(table);
        container.appendChild(wrapper);
        const options = document.getElementById("decir-audit-options");
        if (options) options.style.display = "flex";    
      } catch (err) {
        console.error("Erro na função loadAuditLogs:", err);
        container.innerHTML = `
          <div style="text-align:center; padding:20px; color:#dc3545; fontFamily: 'Segoe UI', sans-serif;">
            <strong>Erro ao carregar auditoria:</strong><br>
            <span style="font-size:0.9em; opacity:0.8;">${err.message}</span>
          </div>
        `;
      }
    }
    /* ─── LOAD OCORRÊNCIAS (DECIR) ────────────────────────── */
    async function loadDecirOccurrences() {
      const year = document.getElementById("year-dec-ocorr")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      try {
        const data = await supabaseFetch(`decir_reg_ocorr?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}`);
        if (!data?.length) return;
        const tbody = document.querySelector("#decir-reg-ocorr table tbody");
        if (!tbody) return;
        const OCORR_MONTHS_NR = ["05","06","07","08","09","10"];
        data.forEach(item => {
          const mIdx = OCORR_MONTHS_NR.indexOf(item.month);
          if (mIdx === -1) return;
          const rows = Array.from(tbody.querySelectorAll("tr"));
          const tr = rows[item.row_index];
          if (!tr) return;
          const tds = Array.from(tr.querySelectorAll("td"));
          const base = mIdx * 3;
          if (tds[base]) tds[base].textContent = item.occurrence || "";
          if (tds[base + 1]) tds[base + 1].textContent = item.day && item.month && item.year
            ? `${item.day}/${item.month}/${item.year}` : "";
          const sel = tds[base + 2]?.querySelector("select");
          if (sel) {
            sel.value = item.acting === true ? "Sim" : item.acting === false ? "Não" : "";
            sel.dispatchEvent(new Event("change"));
          }
        });
      } catch(err) {
        console.error("Erro ao carregar ocorrências:", err);
        showPopup('popup-danger', "Erro ao carregar ocorrências.");
      }
    }
    /* ─── TABELA: CONTROLO DE OCORRÊNCIAS (DECIR) ───────────── */
    function createDecirOccurrencesTable() {
      const container = document.querySelector("#decir-reg-ocorr .major-card-body");
      if (!container) return;
      container.innerHTML = "";
      const OCORR_MONTHS = ["Maio","Junho","Julho","Agosto","Setembro","Outubro"];
      const NUM_ROWS = 30;
      if (!document.getElementById("ocorr-style")) {
        const style = document.createElement("style");
        style.id = "ocorr-style";
        style.textContent = `
          #decir-reg-ocorr .major-card-body > div::-webkit-scrollbar {height: 6px; width: 0px;}
          #decir-reg-ocorr .major-card-body > div::-webkit-scrollbar-thumb {background: #131a69; border-radius: 10px;}
          .ocorr-select {width: 100%; border: none; background: transparent; cursor: pointer; font-size: 11px; text-align: center; outline: none; appearance: none; -webkit-appearance: none; color: #333; padding: 0;}
          .ocorr-select:focus {background: #eef0ff;}
          .ocorr-select option {background: #fff; color: #333;}
        `;
        document.head.appendChild(style);
      }
      const title = document.createElement("div");
      title.textContent = "REGISTO DE OCORRÊNCIAS DECIR";
      Object.assign(title.style, {textAlign: "center", fontWeight: "bold", fontSize: "15px", fontFamily: "Segoe UI, sans-serif", color: "#131a69", marginBottom: "10px", letterSpacing: "0.5px"});
      container.appendChild(title);
      const yearContainer = document.createElement("div");
      Object.assign(yearContainer.style, {display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "10px"});
      const yearLabel = document.createElement("label");
      yearLabel.textContent = "Ano:";
      yearLabel.style.fontWeight = "bold";
      yearLabel.style.fontFamily = "Segoe UI, sans-serif";
      const yearSelect = document.createElement("select");
      yearSelect.id = "year-dec-ocorr";
      Object.assign(yearSelect.style, {padding: "6px 10px", borderRadius: "4px", border: "1px solid #ccc", cursor: "pointer"});
      const targetYear = new Date().getFullYear();
      for (let y = 2026; y <= 2036; y++) { 
        const opt = document.createElement("option");
        opt.value = y; opt.textContent = y;
        if (y === targetYear) opt.selected = true;
        yearSelect.appendChild(opt);
      }
      setTimeout(() => {yearSelect.value = targetYear;}, 0);
      yearSelect.addEventListener("change", () => {
        const tbody = document.querySelector("#decir-reg-ocorr table tbody");
        if (tbody) {
          tbody.querySelectorAll("tr").forEach(tr => {
            Array.from(tr.querySelectorAll("td")).forEach(td => {
              if (td.querySelector("select")) {
                const sel = td.querySelector("select");
                sel.value = "";
                sel.dispatchEvent(new Event("change"));
              } else {
                td.textContent = "";
              }
            });
          });
        }
        loadDecirOccurrences();
      });
      yearContainer.append(yearLabel, yearSelect);
      container.appendChild(yearContainer);
      const wrapper = document.createElement("div");
      Object.assign(wrapper.style, {overflowX: "auto", overflowY: "auto", width: "100%", maxHeight: "600px", marginTop: "0px",
                                    borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"});
      const table = document.createElement("table");
      Object.assign(table.style, {width: "100%", borderCollapse: "separate", borderSpacing: "0", fontFamily: "Segoe UI, sans-serif", fontSize: "13px"});
      const thead = document.createElement("thead");
      const trMonths = document.createElement("tr");
      OCORR_MONTHS.forEach((month, mIdx) => {
        const th = document.createElement("th");
        th.textContent = month;
        th.colSpan = 3;
        Object.assign(th.style, {borderBottom: "1px solid #2a3580", borderLeft: mIdx === 0 ? "none" : "1px solid #2a3580", background: "#131a69", color: "#fff", textAlign: "center",
                                 padding: "8px 4px", fontWeight: "bold", position: "sticky", top: "0", zIndex: "2"});
        if (mIdx === 0) th.style.borderTopLeftRadius = "8px";
        if (mIdx === OCORR_MONTHS.length - 1) th.style.borderTopRightRadius = "8px";
        trMonths.appendChild(th);
      });
      thead.appendChild(trMonths);
      const trSubs = document.createElement("tr");
      OCORR_MONTHS.forEach((_, mIdx) => {
        ["Ocorrência","Data","Atuação"].forEach((sub, sIdx) => {
          const th = document.createElement("th");
          th.textContent = sub;
          th.className = "ocorr-sub-header";
          Object.assign(th.style, {borderBottom: "1px solid #ddd", borderLeft: mIdx === 0 && sIdx === 0 ? "none" : "1px solid #2a3580", background: "#1e2a80", color: "#fff", textAlign: "center",
                                   padding: "6px 4px", fontWeight: "normal", fontSize: "12px", whiteSpace: "nowrap", position: "sticky", top: "37px", zIndex: "2"});
          trSubs.appendChild(th);
        });
      });
      thead.appendChild(trSubs);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      for (let r = 0; r < NUM_ROWS; r++) {
        const tr = document.createElement("tr");
        const isLast = r === NUM_ROWS - 1;
        tr.style.background = r % 2 === 0 ? "#fff" : "#f5f6fa";
        OCORR_MONTHS.forEach((_, mIdx) => {
          ["ocorrencia","data","atuacao"].forEach((type, sIdx) => {
            const td = document.createElement("td");
            const isFirstCol = mIdx === 0 && sIdx === 0;
            const isLastCol = mIdx === OCORR_MONTHS.length - 1 && sIdx === 2;
            Object.assign(td.style, {borderBottom: isLast ? "none" : "1px solid #ddd", borderLeft: isFirstCol ? "none" : "1px solid #ddd", padding: "2px 4px",
                                     minWidth: type === "ocorrencia" ? "80px" : type === "data" ? "60px" : "70px", height: "24px", verticalAlign: "middle", textAlign: "center", fontSize: "11px"});
            if (isLast && isFirstCol) td.style.borderBottomLeftRadius = "8px";
            if (isLast && isLastCol) td.style.borderBottomRightRadius = "8px";
            if (type === "atuacao") {
              const sel = document.createElement("select");
              sel.className = "ocorr-select";
              ["","Sim","Não"].forEach(opt => {
                const o = document.createElement("option");
                o.value = opt; o.textContent = opt;
                sel.appendChild(o);
              });
              sel.addEventListener("change", () => {
                td.style.background = sel.value === "Sim" ? "#e0f7e0" : sel.value === "Não" ? "#ffe0e0" : "";
                sel.style.color = sel.value === "Sim" ? "#006400" : sel.value === "Não" ? "#8B0000" : "#333";
                sel.style.fontWeight = sel.value ? "bold" : "normal";
              });
              td.appendChild(sel);
            } else if (type === "data") {
              td.contentEditable = true;
              td.style.outline = "none";
              td.style.cursor = "text";
              td.addEventListener("focus", () => td.style.background = "#eef0ff");
              td.addEventListener("blur", () => {
                td.style.background = "";
                const raw = td.textContent.replace(/\D/g,"").slice(0,2);
                if (raw.length > 0) {
                  const OCORR_MONTHS_NR = ["05","06","07","08","09","10"];
                  const mon = OCORR_MONTHS_NR[mIdx];
                  const yr = document.getElementById("year-dec-ocorr")?.value || String(new Date().getFullYear());
                  td.textContent = raw.padStart(2,"0") + "/" + mon + "/" + yr;
                } else {
                  td.textContent = "";
                }
              });
              td.addEventListener("keydown", e => {
                const allowed = ["Backspace","Delete","ArrowLeft","ArrowRight","Tab"];
                if (!allowed.includes(e.key) && !/^\d$/.test(e.key)) e.preventDefault();
                if (/^\d$/.test(e.key) && td.textContent.replace(/\D/g,"").length >= 2) e.preventDefault();
              });
            } else {
              td.contentEditable = true;
              td.style.outline = "none";
              td.style.cursor = "text";
              td.addEventListener("focus", () => td.style.background = "#eef0ff");
              td.addEventListener("blur",  () => td.style.background = "");
              td.addEventListener("keydown", e => {
                const allowed = ["Backspace","Delete","ArrowLeft","ArrowRight","Tab"];
                if (!allowed.includes(e.key) && td.textContent.length >= 11) e.preventDefault();
              });
              td.addEventListener("input", () => {
                if (td.textContent.length > 11) td.textContent = td.textContent.slice(0,11);
              });
            }
            tr.appendChild(td);
          });
        });
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      wrapper.appendChild(table);
      container.appendChild(wrapper);
      const options = document.getElementById("decir-ocorr-options");
      if (options) options.style.display = "flex";
      requestAnimationFrame(() => {
        const firstRow = thead.querySelector("tr");
        if (firstRow) {
          const h = firstRow.offsetHeight + "px";
          table.querySelectorAll(".ocorr-sub-header").forEach(th => th.style.top = h);
        }
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          loadDecirOccurrences();
        });
      });
    }
    /* ─── GUARDAR OCORRÊNCIAS (DECIR) ────────────────────────── */
    async function saveDecirOccurrences() {
      const container = document.querySelector("#decir-reg-ocorr .major-card-body");
      if (!container) return showPopup('popup-danger', "Tabela não encontrada.");
      const year = document.getElementById("year-dec-ocorr")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      const btn = document.getElementById("save-ocorr-btn");
      if (btn) {btn.disabled = true; btn.textContent = "A gravar...";}
      try {
        const payload = [];
        const rows = container.querySelectorAll("tbody tr");
        const OCORR_MONTHS = ["Maio","Junho","Julho","Agosto","Setembro","Outubro"];
        rows.forEach((tr, rowIdx) => {
          const tds = Array.from(tr.querySelectorAll("td"));
          OCORR_MONTHS.forEach((_, mIdx) => {
            const base = mIdx * 3;
            const occTd = tds[base];
            const dataTd = tds[base + 1];
            const actTd = tds[base + 2];
            const occurrence = occTd?.textContent.trim();
            if (!occurrence) return;
            const rawDate = dataTd?.textContent.trim();
            const parts = rawDate ? rawDate.split("/") : [];
            const day = parts[0] || "";
            const month = parts[1] || "";
            const yr = parts[2] || year;
            const selEl = actTd?.querySelector("select");
            const acting = selEl?.value === "Sim" ? true : selEl?.value === "Não" ? false : null;
            payload.push({corp_oper_nr: corpOperNr, occurrence, day, month, year: yr, acting, row_index: rowIdx});
          });
        });
        const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/decir_replace_month`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_table: "decir_reg_ocorr", p_corp: corpOperNr, p_year: String(year), p_month: null, p_rows: payload})
        });
        if (!r.ok) throw new Error(await r.text() || "Erro ao gravar");
        showPopup('popup-success', "Ocorrências gravadas com sucesso!");
      } catch(err) {
        console.error(err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao gravar: " + err.message);
      } finally {
        if (btn) {btn.disabled = false; btn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> Guardar";}
      }
    }
    /* ─── LOAD REFEIÇÕES (DECIR) ─────────────────────────────── */
    async function loadDecirMeals() {
      const month_btn = document.querySelector("#months-container-dec-ref .btn.active");
      if (!month_btn) return;
      const monthIdx = Array.from(document.querySelectorAll("#months-container-dec-ref .btn")).indexOf(month_btn) + 1;
      const month = String(monthIdx + 4).padStart(2,"0");
      const year = document.getElementById("year-dec-ref")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      try {
        const [data, regServ, leppData, leppDiscountData] = await Promise.all([
          supabaseFetch(`decir_reg_meals?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}`),
          supabaseFetch(`reg_serv?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}&value=in.(ED,ET)`),
          supabaseFetch(`decir_reg_lepp?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}&shift=eq.D`),
          supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&type=eq.lepp&discount_meals=eq.true&active=eq.true`)
        ]);
        const LEPP_DISCOUNT = (leppDiscountData || []).map(l => l.name);
        const prevByDay = {};
        (regServ || []).forEach(item => {
          const d = String(parseInt(item.day, 10));
          prevByDay[d] = (prevByDay[d] || 0) + 1;
        });
        (leppData || []).forEach(item => {
          const d = String(parseInt(item.day, 10));
          const vehicles = [{type: item.vehicle_01, lepp: item.vehicle_01_lepp}, {type: item.vehicle_02, lepp: item.vehicle_02_lepp}, {type: item.vehicle_03, lepp: item.vehicle_03_lepp},];
          const hasINOP = vehicles.some(v => v.lepp === "VEÍCULO INOP");
          const hasVFCI = vehicles.some(v => v.type?.startsWith("VFCI") && LEPP_DISCOUNT.includes(v.lepp));
          if (hasINOP) {
            prevByDay[d] = 0;
          } else if (hasVFCI) {
            prevByDay[d] = (prevByDay[d] || 0) - 5;
          }
        });
        if (!data?.length && Object.keys(prevByDay).length === 0) return;
        const tbody = document.querySelector("#table-container-dec-ref table tbody");
        if (!tbody) return;
        const rows = Array.from(tbody.querySelectorAll("tr"));
        rows.forEach((tr, idx) => {
          const day = String(idx + 1);
          const tds = Array.from(tr.querySelectorAll("td"));
          if (tds[4]) tds[4].textContent = String(prevByDay[day] || 0);
        });
        (data || []).forEach(item => {
          const day = parseInt(item.day, 10);
          const tr = rows[day - 1];
          if (!tr) return;
          const tds = Array.from(tr.querySelectorAll("td"));
          const selAlert = tds[2]?.querySelector("select");
          if (selAlert && item.alert_state) {
            selAlert.value = item.alert_state;
            selAlert.dispatchEvent(new Event("change"));
          }
          const selRest = tds[3]?.querySelector("select");
          if (selRest && item.restaurant) selRest.value = item.restaurant;
          if (tds[5]) tds[5].textContent = item.meal_efet || "";
          if (tds[6]) {
            const prev = parseInt(tds[4]?.textContent) || 0;
            const efet = parseInt(item.meal_efet) || 0;
            const desvio = efet - prev;
            const hasEfet = (item.meal_efet || "") !== "";
            if (hasEfet || prev > 0) {
              tds[6].textContent = desvio > 0 ? `+${desvio}` : String(desvio);
              tds[6].style.color = desvio < 0 ? "#c62828" : desvio > 0 ? "#006400" : "#333";
            }
          }
          if (tds[7]) tds[7].textContent = item.ni_resp || "";
          if (item.ni_resp && tds[8]) {
            supabaseFetch(`reg_elems?select=patent_abv,abv_name&n_int=eq.${item.ni_resp}&corp_oper_nr=eq.${corpOperNr}&limit=1`)
              .then(res => {
              if (res?.length) tds[8].textContent = `${res[0].patent_abv || ""} ${res[0].abv_name || ""}`.trim();
            }).catch(() => {});
          }
        });
      } catch(err) {
        console.error("Erro ao carregar refeições:", err);
        showPopup('popup-danger', "Erro ao carregar refeições.");
      }
    }
        /* ─── TABELA: DESPESAS REFEIÇÕES (DECIR) ─────────────────── */
    async function createDecirDespMealsTable(containerId, year, month) {
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      container.innerHTML = "";
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getPortugalHolidays(year);
      const WEEKDAYS_PT = ["DOM","SEG","TER","QUA","QUI","SEX","SÁB"];
      const isDayLocked = (day, month) => {
        const m = parseInt(month, 10);
        const d = parseInt(day, 10);
        if (m === 5  && d >= 1  && d <= 14) return true;
        if (m === 10 && d >= 16 && d <= 31) return true;
        return false;
      };
      const title = document.createElement("div");
      title.textContent = `REGISTO DE DESPESAS COM REFEIÇÕES DECIR - ${MONTH_NAMES_UPPER[month-1]} ${year}`;
      Object.assign(title.style, {textAlign: "center", fontWeight: "bold", fontSize: "15px", fontFamily: "Segoe UI, sans-serif", color: "#131a69", marginBottom: "10px", marginTop: "10px", letterSpacing: "0.5px"});
      container.appendChild(title);
      const wrapper = document.createElement("div");
      wrapper.id = "decir-desp-meals-wrapper";
      Object.assign(wrapper.style, {overflowX: "auto", overflowY: "auto", width: "100%", maxHeight: "500px", marginTop: "0px", borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"});
      if (!document.getElementById("desp-meals-style")) {
        const style = document.createElement("style");
        style.id = "desp-meals-style";
        style.textContent = `
          #decir-desp-meals-wrapper::-webkit-scrollbar {height: 6px; width: 0px;}
          #decir-desp-meals-wrapper::-webkit-scrollbar:vertical {display: none;}
          #decir-desp-meals-wrapper::-webkit-scrollbar-thumb:horizontal {background: #131a69; border-radius: 10px;}
          #decir-desp-meals-wrapper::-webkit-scrollbar-track:horizontal {background: #f0f0f0; border-radius: 10px;}
        `;
        document.head.appendChild(style);
      }
      const table = document.createElement("table");
      Object.assign(table.style, {width: "100%", minWidth: "1000px", borderCollapse: "separate", borderSpacing: "0", fontFamily: "Segoe UI, sans-serif", fontSize: "13px"});
      const thead = document.createElement("thead");
      const trh = document.createElement("tr");
      const headers = [{label: "Dia", width: "45px", colSpan: 1}, {label: "Dia Sem.", width: "55px", colSpan: 1}, {label: "Estado de Alerta", width: "180px", colSpan: 1}, {label: "Peq. Almoços", width: "130px", colSpan: 1},
                       {label: "Almoços", width: "130px", colSpan: 1}, {label: "Lanches", width: "130px", colSpan: 1}, {label: "Jantares", width: "130px", colSpan: 1}, {label: "Reforços", width: "130px", colSpan: 1},
                       {label: "Total", width: "130px", colSpan: 1},];
      headers.forEach((h, i) => {
        const th = document.createElement("th");
        th.textContent = h.label;
        Object.assign(th.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", background: "#131a69", color: "#fff", textAlign: "center", padding: "8px 4px", fontWeight: "bold",
                                 position: "sticky", top: "0", zIndex: "2", width: h.width, minWidth: h.width, whiteSpace: "nowrap"});
        if (i === 0) th.style.borderTopLeftRadius = "8px";
        if (i === headers.length - 1) th.style.borderTopRightRadius = "8px";
        trh.appendChild(th);
      });
      thead.appendChild(trh);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      const getDayBg = (d) => {
        const date = new Date(year, month - 1, d);
        const holiday = holidays.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        if (holiday) return {bg: holiday.optional ? "#2ecc71" : "#ffcccc", color: "#000", title: holiday.name};
        if (isWeekend) return {bg: WEEKEND_COLOR, color: "#000", title: ""};
        return {bg: "", color: "", title: ""};
      };
      const MEAL_COLS = ["peq_almoco", "almoco", "lanche", "jantar", "reforco"];
      for (let d = 1; d <= daysInMonth; d++) {
        const tr = document.createElement("tr");
        const isLast = d === daysInMonth;
        const dayStyle = getDayBg(d);
        const date = new Date(year, month - 1, d);
        const weekday = WEEKDAYS_PT[date.getDay()];
        const locked = isDayLocked(d, month);
        tr.style.background = locked ? "#e8e8e8" : (dayStyle.bg || (d % 2 === 0 ? "#f5f6fa" : "#fff"));
        const makeTd = (isFirst, isLastCol) => {
          const td = document.createElement("td");
          Object.assign(td.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", padding: "3px 4px", height: "28px", verticalAlign: "middle", textAlign: "center", fontSize: "11px",
                                   background: locked ? "#e0e0e0" : (dayStyle.bg || ""), color: locked ? "#999" : (dayStyle.color || ""),
                                   opacity: locked ? "0.7" : "1", borderBottomLeftRadius: isLast && isFirst ? "8px" : "", borderBottomRightRadius: isLast && isLastCol ? "8px" : ""});
          if (dayStyle.title) td.title = dayStyle.title;
          return td;
        };
        const tdDay = makeTd(true, false);
        if (locked) {
          tdDay.innerHTML = String(d).padStart(2, "0") + " <i class='fa-solid fa-lock'></i>";
          tdDay.style.fontSize = "10px";
        } else {
          tdDay.textContent = String(d).padStart(2, "0");
        }
        tdDay.style.fontWeight = "bold";
        tr.appendChild(tdDay);
        const tdWek = makeTd(false, false);
        tdWek.textContent = weekday;
        tdWek.style.fontWeight = "bold";
        tr.appendChild(tdWek);
        const tdAlert = makeTd(false, false);
        tdAlert.dataset.col = "alert";
        tr.appendChild(tdAlert);
        MEAL_COLS.forEach(col => {
          const td = makeTd(false, false);
          td.dataset.col = col;
          td.textContent = locked ? "" : "0";
          td.style.fontWeight = "bold";
          td.style.fontSize = "12px";
          if (locked) td.style.pointerEvents = "none";
          tr.appendChild(td);
        });
        const tdTotal = makeTd(false, true);
        tdTotal.style.fontWeight = "bold";
        tdTotal.style.fontSize = "12px";
        tdTotal.style.color = locked ? "#999" : "#131a69";
        tdTotal.dataset.col = "total";
        tdTotal.textContent = locked ? "" : "0";
        tr.appendChild(tdTotal);
        tbody.appendChild(tr);
      }
      const trTotals = document.createElement("tr");
      trTotals.style.background = "#f1f5f9";
      trTotals.style.fontWeight = "bold";
      const tdTotalLabel = document.createElement("td");
      tdTotalLabel.colSpan = 3;
      tdTotalLabel.textContent = "TOTAIS";
      Object.assign(tdTotalLabel.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", borderTop: "2px solid #131a69", padding: "6px 8px", textAlign: "center",
                                         fontSize: "12px", color: "#131a69", fontWeight: "bold", borderBottomLeftRadius: "8px"});
      trTotals.appendChild(tdTotalLabel);
      MEAL_COLS.forEach(col => {
        const td = document.createElement("td");
        td.dataset.totalCol = col;
        td.textContent = "0";
        Object.assign(td.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", borderTop: "2px solid #131a69", padding: "6px 4px", textAlign: "center", fontSize: "12px", color: "#131a69", fontWeight: "bold"});
        trTotals.appendChild(td);
      });
      const tdGrandTotal = document.createElement("td");
      tdGrandTotal.dataset.totalCol = "grand";
      tdGrandTotal.textContent = "0";
      Object.assign(tdGrandTotal.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", borderTop: "2px solid #131a69", padding: "6px 4px", textAlign: "center",
                                         fontSize: "12px", color: "#131a69", fontWeight: "bold", borderBottomRightRadius: "8px"});
      trTotals.appendChild(tdGrandTotal);
      tbody.appendChild(trTotals);
      table.appendChild(tbody);
      wrapper.appendChild(table);
      container.appendChild(wrapper);
      const options = document.getElementById("decir-desp-meals-options");
      if (options) options.style.display = "flex";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          loadDecirDespMeals();
        });
      });
    }
    /* ─── GUARDAR REFEIÇÕES (DECIR) ──────────────────────────── */
    async function saveDecirMeals() {
      const tbody = document.querySelector("#table-container-dec-ref table tbody");
      if (!tbody) return showPopup('popup-danger', "Nenhuma tabela aberta.");
      const monthBtn = document.querySelector("#months-container-dec-ref .btn.active");
      if (!monthBtn) return showPopup('popup-danger', "Nenhum mês selecionado.");
      const monthIdx = Array.from(document.querySelectorAll("#months-container-dec-ref .btn")).indexOf(monthBtn) + 1;
      const month = String(monthIdx + 4).padStart(2,"0");
      const year = document.getElementById("year-dec-ref")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      const btn = document.getElementById("save-ref-btn");
      if (btn) {btn.disabled = true; btn.textContent = "A gravar...";}
      try {
        const payload = [];
        Array.from(tbody.querySelectorAll("tr")).forEach(tr => {
          const tds = Array.from(tr.querySelectorAll("td"));
          const day = tds[0]?.textContent.trim();
          const alert_state = tds[2]?.querySelector("select")?.value || "";
          const restaurant = tds[3]?.querySelector("select")?.value || "";          
          const meal_efet = tds[5]?.textContent.trim();
          const ni_resp = tds[7]?.textContent.trim();
          if (!alert_state && !restaurant && !meal_efet && !ni_resp) return;
          payload.push({corp_oper_nr: corpOperNr, day, month, year, alert_state, restaurant, meal_efet, ni_resp});
        });
        const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/decir_replace_month`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_table: "decir_reg_meals", p_corp: corpOperNr, p_year: String(year), p_month: String(month), p_rows: payload})
        });
        if (!r.ok) throw new Error(await r.text() || "Erro ao gravar");
        showPopup('popup-success', "Refeições gravadas com sucesso!");
      } catch(err) {
        console.error(err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao gravar: " + err.message);
      } finally {
        if (btn) {btn.disabled = false; btn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> Guardar";}
      }
    }
    /* ─── VEÍCULOS LEPP (pré-carregados) ────────────────────── */
    let leppVehicles = [];
    async function initLeppVehicles() {
      try {
        const ALLOWED_TYPES = ["VFCI", "VRCI", "VECI", "VTTF", "VTTU", "VALE", "VTTP", "VCOT", "ABTM", "VDTD", "VOPE"];
        const TYPE_ORDER = ["VCOT", "VFCI", "VRCI", "VECI", "VTTF", "VTTU", "VALE", "VTTP", "ABTM", "VDTD", "VOPE"];
        const vData = await supabaseFetch(`vehicle_status?corp_oper_nr=eq.${getCorpId()}&select=vehicle`);
        leppVehicles = (vData || [])
          .filter(v => v.vehicle && ALLOWED_TYPES.some(t => v.vehicle.startsWith(t)))
          .map(v => v.vehicle)
          .sort((a, b) => {
          const getOrder = v => TYPE_ORDER.findIndex(t => v.toUpperCase().startsWith(t));
          return getOrder(a) - getOrder(b);
        });
      } catch (err) {
        console.error("Erro ao carregar veículos para LEPP:", err);
        leppVehicles = [];
      }
    }
    /* ─── LOAD LEPP ─────────────────────────────────────────── */
    async function loadLeppData() {
      const month_btn = document.querySelector("#months-container-dec-lepp .btn.active");
      if (!month_btn) return;
      const monthIdx = Array.from(document.querySelectorAll("#months-container-dec-lepp .btn")).indexOf(month_btn) + 1;
      const month = String(monthIdx + 4).padStart(2, "0");
      const year = document.getElementById("year-dec-lepp")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      try {
        const data = await supabaseFetch(
          `decir_reg_lepp?corp_oper_nr=eq.${corpOperNr}&month=eq.${month}&year=eq.${year}`
        );
        if (!data?.length) return;
        const tbody = document.querySelector("#table-container-dec-lepp table tbody");
        if (!tbody) return;
        const rows = Array.from(tbody.querySelectorAll("tr"));
        data.forEach(item => {
          const day = parseInt(item.day, 10);
          const shiftOffset = item.shift === "N" ? 1 : 0;
          const rowIdx = (day - 1) * 2 + shiftOffset;
          const tr = rows[rowIdx];
          if (!tr) return;
          const tds = Array.from(tr.querySelectorAll("td"));
          const offset = item.shift === "D" ? 3 : 1;
          const selV1 = tds[offset]?.querySelector("select");
          if (selV1 && item.vehicle_01) selV1.value = item.vehicle_01;
          const selL1 = tds[offset + 1]?.querySelector("select");
          if (selL1 && item.vehicle_01_lepp) {selL1.value = item.vehicle_01_lepp; selL1.dispatchEvent(new Event("change"));}
          if (tds[offset + 2]) tds[offset + 2].textContent = item.vehicle_01_kms || "";
          const selV2 = tds[offset + 3]?.querySelector("select");
          if (selV2 && item.vehicle_02) selV2.value = item.vehicle_02;
          const selL2 = tds[offset + 4]?.querySelector("select");
          if (selL2 && item.vehicle_02_lepp) {selL2.value = item.vehicle_02_lepp; selL2.dispatchEvent(new Event("change"));}
          if (tds[offset + 5]) tds[offset + 5].textContent = item.vehicle_02_kms || "";
          const selV3 = tds[offset + 6]?.querySelector("select");
          if (selV3 && item.vehicle_03) selV3.value = item.vehicle_03;
          const selL3 = tds[offset + 7]?.querySelector("select");
          if (selL3 && item.vehicle_03_lepp) {selL3.value = item.vehicle_03_lepp; selL3.dispatchEvent(new Event("change"));}
          if (tds[offset + 8]) tds[offset + 8].textContent = item.vehicle_03_kms || "";
        });
      } catch (err) {
        console.error("Erro ao carregar LEPP:", err);
        showPopup('popup-danger', "Erro ao carregar dados LEPP.");
      }
    }
        /* ─── TABELA: LEPP ───────────────────────────────────────── */
        async function createLeppTable(containerId, year, month) {
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      container.innerHTML = "";
      if (!leppVehicles || leppVehicles.length === 0) {
        if (typeof initLeppVehicles === "function") {
          await initLeppVehicles();
        }
      }
      const vehicles = leppVehicles || [];
      const corpOperNr = getCorpId();
      const leppOptData = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&type=eq.lepp&active=eq.true&order=sort_order`);
      const LEPP_OPTIONS = ["", ...((leppOptData || []).map(l => l.name))];
      const DEFAULT_LEPP_PALETTE = [{bg: "linear-gradient(135deg, #a5d6a7, #90caf9, #fff176)", color: "#000"}, {bg: "linear-gradient(135deg, #fff176, #ffb74d)", color: "#000"}, {bg: "#ef9a9a", color: "#b71c1c"},
                                    {bg: "#ef9a9a", color: "#b71c1c"}, {bg: "#f3e8ff", color: "#7c3aed"}, {bg: "#fef9c3", color: "#a16207"},];
      const LEPP_COLORS = {"VEÍCULO INOP": {bg: "#b0bec5", color: "#263238"}};
      (leppOptData || []).forEach((l, i) => {
        LEPP_COLORS[l.name] = DEFAULT_LEPP_PALETTE[i % DEFAULT_LEPP_PALETTE.length];
      });
      const isDayLocked = (day, month) => {
        const m = parseInt(month, 10);
        const d = parseInt(day, 10);
        if (m === 5  && d >= 1  && d <= 14) return true;
        if (m === 10 && d >= 16 && d <= 31) return true;
        return false;
      };
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getPortugalHolidays(year);
      const WEEKDAYS_PT = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
      const title = document.createElement("div");
      title.textContent = `REGISTO LEPP - ${MONTH_NAMES_UPPER[month - 1]} ${year}`;
      Object.assign(title.style, {textAlign: "center", fontWeight: "bold", fontSize: "15px", fontFamily: "Segoe UI, sans-serif", color: "#131a69", marginBottom: "10px", marginTop: "10px", letterSpacing: "0.5px"});
      container.appendChild(title);
      const wrapper = document.createElement("div");
      wrapper.id = "decir-lepp-wrapper";
      Object.assign(wrapper.style, {overflowX: "auto", overflowY: "auto", width: "100%", maxHeight: "500px", borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"});
      if (!document.getElementById("lepp-reg-style")) {
        const style = document.createElement("style");
        style.id = "lepp-reg-style";
        style.textContent = `
          #decir-lepp-wrapper::-webkit-scrollbar {height: 6px; width: 0px;}
          #decir-lepp-wrapper::-webkit-scrollbar-thumb:horizontal {background: #131a69; border-radius: 10px;}
          #decir-lepp-wrapper::-webkit-scrollbar-track:horizontal {background: #f0f0f0; border-radius: 10px;}    
          .lepp-select {width: 100%; border: none; background: transparent; cursor: pointer; font-size: 11px; text-align: center; outline: none; appearance: none; -webkit-appearance: none; color: #333; padding: 0;}
          .lepp-select:focus {background: #eef0ff;}
          .lepp-select option {background: #fff; color: #333;}
          .lepp-select:disabled {cursor: not-allowed; color: #999;}
          #decir-lepp-wrapper table {border-collapse: separate !important; border-spacing: 0 !important; table-layout: auto !important;}    
          #decir-lepp-wrapper table thead tr:nth-child(1) th {position: sticky; top: 0; z-index: 3; height: 32px; box-sizing: border-box; box-shadow: inset 0 -1px 0 #4a5aa0, inset 1px 0 0 #4a5aa0;}
          #decir-lepp-wrapper table thead tr:nth-child(2) th {position: sticky; top: 32px; z-index: 2; height: 28px; box-sizing: border-box; box-shadow: inset 0 -1px 0 #4a5aa0, inset 1px 0 0 #4a5aa0;}
        `;
        document.head.appendChild(style);
      }
      const table = document.createElement("table");
      Object.assign(table.style, {width: "100%", minWidth: "1100px", borderCollapse: "separate", fontFamily: "Segoe UI, sans-serif", fontSize: "12px"});
      const thead = document.createElement("thead");
      const trh1 = document.createElement("tr");
      const groupHeaders = [{label: "Dia", rowSpan: 2, colSpan: 1, width: "45px"}, {label: "Dia Sem.", rowSpan: 2, colSpan: 1, width: "55px"}, {label: "Turno", rowSpan: 2, colSpan: 1, width: "45px"},
                            {label: "Veículo 01", rowSpan: 1, colSpan: 3, width: ""}, {label: "Veículo 02", rowSpan: 1, colSpan: 3, width: ""}, {label: "Veículo 03", rowSpan: 1, colSpan: 3, width: ""},];      
      groupHeaders.forEach((h) => {
        const th = document.createElement("th");
        th.textContent = h.label;
        if (h.rowSpan > 1) th.rowSpan = h.rowSpan;
        if (h.colSpan > 1) th.colSpan = h.colSpan;
        Object.assign(th.style, {background: "#131a69", color: "#fff", textAlign: "center", padding: "6px 4px", fontWeight: "bold", whiteSpace: "nowrap"});
        if (h.width) {
          th.style.width = h.width;
          th.style.minWidth = h.width;
          th.style.maxWidth = h.width;
        }
        trh1.appendChild(th);
      });
      thead.appendChild(trh1);      
      const trh2 = document.createElement("tr");
      const subHeaders = [{label: "Viatura", width: "130px"}, {label: "LEPP", width: "200px" }, {label: "Kms", width: "100px"}, 
                          {label: "Viatura", width: "130px"}, {label: "LEPP", width: "200px"}, {label: "Kms", width: "100px"},
                          {label: "Viatura", width: "130px"}, {label: "LEPP", width: "200px"}, {label: "Kms", width: "100px"},];      
      subHeaders.forEach(h => {
        const th = document.createElement("th");
        th.textContent = h.label;
        Object.assign(th.style, {background: "#1e2d8a", color: "#fff", textAlign: "center", padding: "5px 4px", fontWeight: "bold", whiteSpace: "nowrap", width: h.width, minWidth: h.width, maxWidth: h.width});
        trh2.appendChild(th);
      });
      thead.appendChild(trh2);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      const allEditableCells = [];
      const navigateCell = (currentTd, dir) => {
        const idx = allEditableCells.indexOf(currentTd);
        if (idx === -1) return;
        const next = (dir === "right" || dir === "down") ? allEditableCells[idx + 1] : allEditableCells[idx - 1];
        if (next) next.focus();
      };
      const getDayBg = (d) => {
        const date = new Date(year, month - 1, d);
        const holiday = holidays.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        if (holiday) return {bg: holiday.optional ? "#2ecc71" : "#ffcccc", color: "#000", title: holiday.name};
        if (isWeekend) return {bg: WEEKEND_COLOR, color: "#000", title: ""};
        return {bg: "", color: "", title: ""};
      };
      const makeKmsTd = (dayStyle, isLastRow, isLastCol, locked, targetWidth) => {
        const td = document.createElement("td");
        Object.assign(td.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd",  padding: "3px 4px", height: "26px", verticalAlign: "middle", textAlign: "center", fontSize: "11px",
                                 width: targetWidth, minWidth: targetWidth, maxWidth: targetWidth, background: locked ? "#e0e0e0" : (dayStyle.bg || ""), color: locked ? "#999" : (dayStyle.color || ""), 
                                 borderBottomRightRadius: isLastRow && isLastCol ? "8px" : "",
                                 cursor: locked ? "not-allowed" : "text", opacity: locked ? "0.6" : "1"});
        if (!locked) {
          td.contentEditable = true;
          td.style.outline = "none";
          td.addEventListener("focus", () => td.style.background = "#eef0ff");
          td.addEventListener("blur",  () => td.style.background = dayStyle.bg || "");
          td.addEventListener("keydown", e => {
            if (["ArrowRight", "ArrowDown", "Enter"].includes(e.key)) {e.preventDefault(); navigateCell(td, "right");}
            else if (["ArrowLeft", "ArrowUp"].includes(e.key)) {e.preventDefault(); navigateCell(td, "left");}
            else if (!/^\d$/.test(e.key) && !["Backspace", "Delete", "Tab"].includes(e.key)) e.preventDefault();
          });
          allEditableCells.push(td);
        } else {
          td.contentEditable = false;
          td.style.pointerEvents = "none";
        }
        return td;
      };
      const makeSelectTd = (options, dayStyle, colorMap, locked, targetWidth) => {
        const td = document.createElement("td");
        Object.assign(td.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", padding: "3px 4px", height: "26px", verticalAlign: "middle", textAlign: "center", fontSize: "11px", 
                                 width: targetWidth, minWidth: targetWidth, maxWidth: targetWidth, background: locked ? "#e0e0e0" : (dayStyle.bg || ""), color: locked ? "#999" : (dayStyle.color || ""), 
                                 opacity: locked ? "0.6" : "1"});
        const sel = document.createElement("select");
        sel.className = "lepp-select";
        options.forEach(opt => {
          const o = document.createElement("option");
          o.value = opt; o.textContent = opt || "—";
          sel.appendChild(o);
        });
        if (locked) {
          sel.disabled = true;
          td.style.pointerEvents = "none";
          td.style.cursor = "not-allowed";
        } else if (colorMap) {
          sel.addEventListener("change", () => {
            const c = colorMap[sel.value];
            td.style.background = c ? c.bg : (dayStyle.bg || "");
            sel.style.color = c ? c.color : "#333";
            sel.style.fontWeight = sel.value ? "bold" : "normal";
          });
        }
        td.appendChild(sel);
        return td;
      };
      for (let d = 1; d <= daysInMonth; d++) {
        const isLast = d === daysInMonth;
        const dayStyle = getDayBg(d);
        const date = new Date(year, month - 1, d);
        const weekday = WEEKDAYS_PT[date.getDay()];
        const rowBg = dayStyle.bg || (d % 2 === 0 ? "#f5f6fa" : "#fff");
        const locked = isDayLocked(d, month);
        ["D", "N"].forEach((shift) => {
          const tr = document.createElement("tr");
          tr.style.background = locked ? "#e8e8e8" : rowBg;
          const isLastRow = isLast && shift === "N";
          const makeTdBase = (isFirstCol, isLastCol, targetWidth) => {
            const td = document.createElement("td");
            Object.assign(td.style, {borderBottom: "1px solid #ddd", borderLeft: "1px solid #ddd", padding: "3px 4px", height: "26px", verticalAlign: "middle", textAlign: "center", fontSize: "11px", 
                                     width: targetWidth, minWidth: targetWidth, maxWidth: targetWidth, background: locked ? "#e0e0e0" : (dayStyle.bg || ""), color: locked ? "#999" : (dayStyle.color || ""), 
                                     opacity: locked ? "0.7" : "1", borderBottomLeftRadius: isLastRow && isFirstCol ? "8px" : "", borderBottomRightRadius: isLastRow && isLastCol ? "8px" : ""});
            if (dayStyle.title) td.title = dayStyle.title;
            return td;
          };
          if (shift === "D") {
            const tdDay = makeTdBase(true, false, "45px");
            tdDay.rowSpan = 2;
            tdDay.style.fontWeight = "bold";
            if (locked) {
              tdDay.innerHTML = String(d).padStart(2, "0") + " <i class='fa-solid fa-lock'></i>";
              tdDay.style.fontSize = "10px";
            } else {
              tdDay.textContent = String(d).padStart(2, "0");
            }
            tr.appendChild(tdDay);
            const tdWek = makeTdBase(false, false, "55px");
            tdWek.textContent = weekday;
            tdWek.style.fontWeight = "bold";
            tdWek.rowSpan = 2;
            tr.appendChild(tdWek);
          }
          const tdShift = makeTdBase(false, false, "45px");
          tdShift.textContent = shift;
          tdShift.style.fontWeight = "bold";
          tdShift.style.color = locked ? "#999" : (shift === "D" ? "#e65100" : "#1a237e");
          tr.appendChild(tdShift);
          tr.appendChild(makeSelectTd(["", ...vehicles], dayStyle, null, locked, "130px"));
          tr.appendChild(makeSelectTd(LEPP_OPTIONS, dayStyle, LEPP_COLORS, locked, "200px"));
          tr.appendChild(makeKmsTd(dayStyle, isLastRow, false, locked, "100px"));
          tr.appendChild(makeSelectTd(["", ...vehicles], dayStyle, null, locked, "130px"));
          tr.appendChild(makeSelectTd(LEPP_OPTIONS, dayStyle, LEPP_COLORS, locked, "200px"));
          tr.appendChild(makeKmsTd(dayStyle, isLastRow, false, locked, "100px"));
          tr.appendChild(makeSelectTd(["", ...vehicles], dayStyle, null, locked, "130px"));
          tr.appendChild(makeSelectTd(LEPP_OPTIONS, dayStyle, LEPP_COLORS, locked, "200px"));
          tr.appendChild(makeKmsTd(dayStyle, isLastRow, true, locked, "100px"));
          tbody.appendChild(tr);
        });
      }
      table.appendChild(tbody);
      wrapper.appendChild(table);
      container.appendChild(wrapper);
      const options = document.getElementById("decir-lepp-options");
      if (options) options.style.display = "flex";
      if (typeof loadLeppData === "function") {
        await loadLeppData();
      }
    }
    /* ─── GUARDAR LEPP ───────────────────────────────────────── */
    async function saveLeppData() {
      const tbody = document.querySelector("#table-container-dec-lepp table tbody");
      if (!tbody) return showPopup('popup-danger', "Nenhuma tabela aberta.");
      const monthBtn = document.querySelector("#months-container-dec-lepp .btn.active");
      if (!monthBtn) return showPopup('popup-danger', "Nenhum mês selecionado.");
      const monthIdx = Array.from(document.querySelectorAll("#months-container-dec-lepp .btn")).indexOf(monthBtn) + 1;
      const month = String(monthIdx + 4).padStart(2, "0");
      const year = document.getElementById("year-dec-lepp")?.value || String(new Date().getFullYear());
      const corpOperNr = getCorpId();
      const btn = document.getElementById("save-lepp-btn");
      if (btn) {btn.disabled = true; btn.textContent = "A gravar...";}
      try {
        const payload = [];
        const rows = Array.from(tbody.querySelectorAll("tr"));
        rows.forEach((tr, idx) => {
          const shift = idx % 2 === 0 ? "D" : "N";
          const day = String(Math.floor(idx / 2) + 1).padStart(2, "0");
          const tds = Array.from(tr.querySelectorAll("td"));
          const offset = shift === "D" ? 3 : 1;
          const vehicle_01 = tds[offset]?.querySelector("select")?.value || "";
          const vehicle_01_lepp = tds[offset + 1]?.querySelector("select")?.value || "";
          const vehicle_01_kms = tds[offset + 2]?.textContent.trim();
          const vehicle_02 = tds[offset + 3]?.querySelector("select")?.value || "";
          const vehicle_02_lepp = tds[offset + 4]?.querySelector("select")?.value || "";
          const vehicle_02_kms = tds[offset + 5]?.textContent.trim();
          const vehicle_03 = tds[offset + 6]?.querySelector("select")?.value || "";
          const vehicle_03_lepp = tds[offset + 7]?.querySelector("select")?.value || "";
          const vehicle_03_kms = tds[offset + 8]?.textContent.trim();
          if (!vehicle_01 && !vehicle_01_lepp && !vehicle_01_kms && !vehicle_02 && !vehicle_02_lepp && !vehicle_02_kms && !vehicle_03 && !vehicle_03_lepp && !vehicle_03_kms) return;
          payload.push({corp_oper_nr: corpOperNr, day, month, year, shift, vehicle_01, vehicle_01_lepp, vehicle_01_kms, vehicle_02, vehicle_02_lepp, vehicle_02_kms, vehicle_03, vehicle_03_lepp, vehicle_03_kms});
        });
        const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/decir_replace_month`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_table: "decir_reg_lepp", p_corp: corpOperNr, p_year: String(year), p_month: String(month), p_rows: payload})
        });
        if (!r.ok) throw new Error(await r.text() || "Erro ao gravar");
        showPopup('popup-success', "LEPP gravado com sucesso!");
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao gravar: " + err.message);
      } finally {
        if (btn) {btn.disabled = false; btn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> Guardar";}
      }
    }
    /* ─── FUNÇÕES GLOBAIS SIGNA (DECIR) ─────────────────────── */
    function signaCheckETPlaced(container, nint) {
      let hasDay = false;
      let hasNight = false;
      container.querySelectorAll(".signa-drop-zone.filled").forEach(z => {
        if (
          parseInt(z.dataset.nint, 10) === nint &&
          z.dataset.valueType === "ET"
        ) {
          if (z.dataset.shift === "day") hasDay = true;
          if (z.dataset.shift === "night") hasNight = true;
        }
      });
      return hasDay && hasNight;
    }
    function signaClearRow(zone) {
      const tr = zone.closest("tr");
      if (!tr) return;
      const keepDay = zone.dataset.day;
      const keepShift = zone.dataset.shift;
      const keepSection = zone.dataset.section;
      zone.textContent = "—";
      zone.className = "signa-drop-zone";
      zone.draggable = false;
      zone.dataset.nint = "";
      zone.dataset.valueType = "";
      zone.dataset.day = keepDay;
      zone.dataset.shift = keepShift;
      zone.dataset.section = keepSection;
      tr.querySelector(".field-nfile").value = "";
      tr.querySelector(".field-patent").value = "";
      tr.querySelector(".field-abvname").value = "";
    }
    function signaGetZoneData(zone) {
      const tr = zone.closest("tr");
      if (!tr || !zone.dataset.nint) return null;
      return {nint: parseInt(zone.dataset.nint, 10), n_file: tr.querySelector(".field-nfile").value, patent: tr.querySelector(".field-patent").value, abv_name: tr.querySelector(".field-abvname").value,
              full_name: zone.dataset.fullname || "", mp: zone.classList.contains("mp-fill"), valueType: zone.dataset.valueType, shift: zone.dataset.shift, day: zone.dataset.day, 
              section: zone.dataset.section};
    }
    function signaBuildTurnoBlock(title, subTitle, positions, shift, turnoDay, section, makePositionRowFn) {
      const block = document.createElement("div");
      block.className = "signa-shift-block";
      const header = document.createElement("div");
      header.className = "signa-shift-header";
      header.textContent = title;
      const sub = document.createElement("div");
      sub.className = "signa-shift-subheader";
      sub.innerHTML = subTitle;
      block.append(header, sub);
      const table = document.createElement("table");
      table.className = "signa-inner-table";
      const thead = document.createElement("thead");
      const trh = document.createElement("tr");
      ["","Nº Int.","Nº Mec.","Categ.","Nome Abrev.",""].forEach(h => {
        const th = document.createElement("th"); th.textContent = h; trh.appendChild(th);
      });
      thead.appendChild(trh);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      positions.forEach(p => makePositionRowFn(p, tbody, shift, turnoDay, section));
      table.appendChild(tbody);
      block.appendChild(table);
      return block;
    }
    /* ─── EMISSÃO FORMULÁRIOS ANEPC (DECIR) ─────────────────── */
    async function openDecirSignaWithMode() {
      const corp = getCorpId();
      let mode = null;
      try {
        const data = await supabaseFetch(`decir_mode?corp_oper_nr=eq.${corp}&select=mode`);
        if (data?.length && data[0].mode) mode = data[0].mode;
      } catch(err) {
        console.error("Erro ao ler decir_mode:", err);
      }
      if (mode) return createDecirSignaTable(mode);
      const container = document.querySelector("#decir-reg-signa .major-card-body");
      if (container) {
        container.innerHTML = `
          <div style="padding:20px;text-align:center;color:#666;font-size:13px;">
            Ainda não há configuração de equipas. Configura primeiro em "Configuração de Equipas".
          </div>
        `;
      }
    }
    function createDecirSignaTable(mode = "1_ecin") {
      const container = document.querySelector("#decir-reg-signa .major-card-body");
      if (!container) return;
      container.dataset.mode = mode;
      const ecinMatch = mode.match(/(\d+)_ecin/);
      const elacMatch = mode.match(/(\d+)_elac/);
      const ecinCount = ecinMatch ? parseInt(ecinMatch[1], 10) : 0;
      const elacCount = elacMatch ? parseInt(elacMatch[1], 10) : 0;
      const isMultiTeam = (ecinCount > 1 || elacCount > 1);
      container.innerHTML = "";
      if (!document.getElementById("signa-style")) {
        const style = document.createElement("style");
        style.id = "signa-style";
        style.textContent = `
          .signa-sidebar {width: 500px; flex-shrink: 0; margin-top: 12px;}
          .signa-wrapper {display: flex; gap: 10px; margin-top:15px; font-family: 'Segoe UI', sans-serif;}
          .signa-tables-wrapper {flex: 1; min-width: 0; max-height: 630px; overflow-y: auto; overflow-x: hidden; scrollbar-width: thin; scrollbar-color: #cbd5e1 #f1f5f9;}
          .signa-tables-wrapper::-webkit-scrollbar {width: 6px;}
          .signa-tables-wrapper::-webkit-scrollbar-track {background: #f1f5f9; border-radius: 4px;}
          .signa-tables-wrapper::-webkit-scrollbar-thumb {background-color: #cbd5e1; border-radius: 4px;}
          .signa-tables-wrapper::-webkit-scrollbar-thumb:hover {background-color: #94a3b8;}
          .signa-tables {flex: 1; min-width: 0;}
          .signa-date-row {display: flex; align-items: center; gap: 12px; margin-bottom: 0px; flex-wrap: wrap;}
          .signa-date-row label {font-weight: bold; font-size: 13px;}
          .signa-date-row input[type="date"] {padding: 6px 10px; border: 1px solid #ccc; border-radius: 4px; font-size: 13px; cursor: pointer; transition: border-color .2s ease, box-shadow .2s ease;}
          .signa-date-row input[type="date"]:focus {outline: none; border-color: #c62828; box-shadow: 0 0 0 2px rgba(198, 40, 40, 0.15);}
          .signa-load-btn {padding: 7px 16px; background: #131a69; color: #fff; border: none; border-radius: 4px; font-weight: bold; font-size: 13px; cursor: pointer;}
          .signa-load-btn:hover {background: #1e2a80;}
          .signa-format-btn {padding: 7px 16px; background: #2e7d32; color: #fff; border: none; border-radius: 4px; font-weight: bold; font-size: 13px; cursor: pointer;}
          .signa-format-btn:hover {background: #1b5e20;}
          .signa-section-title {background: #131a69; color: #fff; font-weight: bold; font-size: 13px; padding: 6px 10px; border-radius: 4px 4px 0 0; margin-top: 12px;}
          .signa-shift-grid {display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 4px;}
          .signa-shift-block {border: 1px solid #ddd; border-radius: 0 0 4px 4px; overflow: hidden;}
          .signa-shift-header {background: #1e2a80; color: #fff; font-size: 11px; font-weight: bold; padding: 4px 8px; text-align: center;}
          .signa-shift-subheader {background: #f0f0f0; font-size: 10px; font-weight: bold; padding: 2px 6px; color: #333; border-bottom: 1px solid #ddd; text-align: center;}
          .signa-inner-table {width: 100%; border-collapse: collapse; font-size: 11px;}
          .signa-inner-table thead th {background: #2a3580; color: #fff; padding: 3px 5px; text-align: center; font-size: 10px; font-weight: bold; border: 1px solid #3a4fb0; white-space: nowrap;}
          .signa-inner-table tbody tr {border-bottom: 1px solid #eee;}
          .signa-inner-table tbody tr:hover {background: #f8f9ff;}
          .signa-inner-table tbody td {padding: 2px 4px; border: 1px solid #ccc; text-align: center; font-size: 11px; height: 26px; vertical-align: middle;}
          .signa-pos-label {font-weight: bold; color: #555; background: #f5f5f5; white-space: nowrap; width: 32px;}
          .signa-drop-cell {min-width: 40px; width: 40px;}
          .signa-drop-zone {min-height: 22px; border: 1px dashed #ccc; border-radius: 2px; padding: 1px 4px; background: #fafafa; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #aaa; transition: background 0.15s; cursor: default;}
          .signa-drop-zone.drag-over {background: #e8f0ff; border-color: #131a69; border-style: solid;}
          .signa-drop-zone.drag-invalid {background: #ffeeee; border-color: #c62828; border-style: solid;}
          .signa-drop-zone.filled { background: #eef4ff; border-color: #3a4fb0; border-style: solid; color: #222; font-weight: bold; font-size: 11px; cursor: grab;}
          .signa-drop-zone.mp-fill {background: #fff9e6; border-color: #f0a500; border-style: solid;}
          .signa-auto-field {background: transparent; border: none; font-size: 11px; color: #333; width: 100%; text-align: center; outline: none;}
          .signa-clear-btn {color: #ccc; cursor: pointer; font-size: 11px; padding: 0 2px; flex-shrink: 0;}
          .signa-clear-btn:hover {color: #c62828;}
          .signa-sidebar-title {background: #333; color: #fff; font-weight: bold; font-size: 12px; padding: 6px 10px; border-radius: 4px 4px 0 0;}
          .signa-sidebar-day-title {font-size: 11px; font-weight: bold; padding: 5px 8px; background: #131a69; color: #fff; border-bottom: 1px solid #0a0f40;}
          .signa-sidebar-group-title {font-size: 10px; font-weight: bold; padding: 3px 8px; background: #f0f0f0; color: #555; border-bottom: 1px solid #ddd;}
          .signa-sidebar-group-title.group-ed {background: rgba(251, 192, 45, 0.55); color: #4a3800;}
          .signa-sidebar-group-title.group-en {background: rgba(13, 44, 84, 0.75); color: #fff;}
          .signa-sidebar-group-title.group-et {background: rgba(27, 94, 32, 0.75); color: #fff;}
          .signa-sidebar-list {border: 1px solid #ddd; border-top: none; border-radius: 0 0 4px 4px; height: calc(100% - 35px); max-height: 550px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #cbd5e1 #f1f5f9;}
          .signa-sidebar-list::-webkit-scrollbar {width: 6px;}
          .signa-sidebar-list::-webkit-scrollbar-track {background: #f1f5f9; border-radius: 0 0 4px 0;}
          .signa-sidebar-list::-webkit-scrollbar-thumb {background-color: #cbd5e1; border-radius: 4px;}
          .signa-sidebar-list::-webkit-scrollbar-thumb:hover {background-color: #94a3b8;}
          .signa-sidebar-item {display: flex; align-items: center; gap: 4px; padding: 4px 8px; border-bottom: 1px solid #f5f5f5; cursor: grab; background: #fff; user-select: none; font-size: 11px;}
          .signa-sidebar-item:hover {background: #f0f4ff;}
          .signa-sidebar-item.dragging {opacity: 0.4;}
          .signa-sidebar-item.used {opacity: 0.3; pointer-events: none; text-decoration: line-through;}
          .signa-ni {color: #888; min-width: 26px; font-size: 10px;}
          .signa-cat {color: #555; min-width: 28px; font-size: 10px;}
          .signa-name {font-weight: bold; color: #222; flex: 1;}
          .signa-mp-badge {font-size: 9px; background: #f0a500; color: #fff; border-radius: 2px; padding: 1px 3px; font-weight: bold; flex-shrink: 0;}
          .mode-highlight {color: #c62828; font-weight: bold; font-size: 15px;}
        `;
        document.head.appendChild(style);
      }
      const dateRow = document.createElement("div");
      dateRow.className = "signa-date-row";
      const lbl1 = document.createElement("label");
      const inp1 = document.createElement("input"); inp1.type = "date"; inp1.id = "signa-date1";
      let lbl2 = null, inp2 = null;
      if (!isMultiTeam) {
        lbl1.textContent = "Dia 1:";
        lbl2 = document.createElement("label"); lbl2.textContent = "Dia 2:";
        inp2 = document.createElement("input"); inp2.type = "date"; inp2.id = "signa-date2";
      } else {
        lbl1.textContent = "Dia:";
      }
      const loadBtn = document.createElement("button");
      loadBtn.className = "signa-load-btn"; loadBtn.textContent = "⟳ Carregar Elementos";
      const formatBtn = document.createElement("button");
      formatBtn.className = "signa-format-btn"; formatBtn.innerHTML = "<i class='fa-solid fa-bolt'></i> Formatar Equipas";
      if (!isMultiTeam) dateRow.append(lbl1, inp1, lbl2, inp2, loadBtn, formatBtn);
      else dateRow.append(lbl1, inp1, loadBtn, formatBtn);
      const modeSpacer = document.createElement("div");
      modeSpacer.style.cssText = "flex:1;";
      const modeLabel = document.createElement("span");
      const modeLabelParts = [];
      if (ecinCount > 0) modeLabelParts.push(`${ecinCount} ECIN`);
      if (elacCount > 0) modeLabelParts.push(`${elacCount} ELAC`);
      modeLabel.style.cssText = "font-size:12px;color:#555;font-weight:bold;";
      modeLabel.innerHTML = `Modo de Operação: <span class="mode-highlight">${modeLabelParts.join(" e ") || mode}</span>`;
      dateRow.append(modeSpacer, modeLabel);
      container.appendChild(dateRow);
      const wrapper = document.createElement("div");
      wrapper.className = "signa-wrapper";
      const tablesDiv = document.createElement("div");
      tablesDiv.className = "signa-tables";
      const tablesWrapper = document.createElement("div");
      tablesWrapper.className = "signa-tables-wrapper";
      tablesWrapper.appendChild(tablesDiv);
      const sidebarDiv = document.createElement("div");
      sidebarDiv.className = "signa-sidebar";
      const sidebarTitle = document.createElement("div");
      sidebarTitle.className = "signa-sidebar-title";
      sidebarTitle.textContent = "ELEMENTOS ESCALADOS";
      sidebarTitle.style.textAlign = "center";
      const sidebarList = document.createElement("div");
      sidebarList.className = "signa-sidebar-list";
      sidebarList.id = "signa-sidebar-list";
      sidebarList.innerHTML = `<div style="padding: 12px; font-size: 11px; color: #999; text-align: center;">Selecione ${isMultiTeam ? "a data" : "as datas"} e clique em Carregar</div>`;
      sidebarDiv.append(sidebarTitle, sidebarList);
      wrapper.append(tablesWrapper, sidebarDiv);
      container.appendChild(wrapper);
      let dragData = null;
      function signaFillZone(zone, data) {
        const tr = zone.closest("tr");
        if (!tr) return;
        zone.textContent = String(data.nint).padStart(3, "0");
        zone.className = "signa-drop-zone filled" + (data.mp ? " mp-fill" : "");
        zone.dataset.nint = data.nint;
        zone.dataset.valueType = data.valueType;
        zone.dataset.sourceDay = data.day || "";
        zone.dataset.fullname = data.full_name || "";
        zone.draggable = true;
        tr.querySelector(".field-nfile").value = data.n_file || "";
        tr.querySelector(".field-patent").value = data.patent || "";
        tr.querySelector(".field-abvname").value = data.abv_name || "";
      }
      function updateSidebarItem(nint, valueType, day) {
        sidebarList.querySelectorAll(".signa-sidebar-item").forEach(item => {
          if (
            parseInt(item.dataset.nint, 10) === nint &&
            item.dataset.valueType === valueType &&
            (isMultiTeam || item.dataset.day === day)
          ) {
          setTimeout(() => {
            if (valueType === "ET") {
              if (signaCheckETPlaced(container, nint))
              item.classList.add("used");
              else
              item.classList.remove("used");
            } else {
              item.classList.add("used");
            }
          }, 0);
        }
      });
    }
    function restoreSidebarItem(nint, valueType, day) {
      sidebarList.querySelectorAll(".signa-sidebar-item").forEach(item => {
        if (
          parseInt(item.dataset.nint, 10) === nint &&
          item.dataset.valueType === valueType &&
          (isMultiTeam || item.dataset.day === day)
        ) {
          setTimeout(() => {
            if (valueType === "ET") {
              if (!signaCheckETPlaced(container, nint))
              item.classList.remove("used");
            } else {
              const stillPlaced = isMultiTeam
                ? container.querySelector(`.signa-drop-zone.filled[data-nint="${nint}"]`)
                : container.querySelector(`.signa-drop-zone.filled[data-nint="${nint}"][data-day="${day}"]`);
                if (!stillPlaced)
                item.classList.remove("used");
              }
            }, 0);
          }
        });
      }
      function makePositionRow(posLabel, tbody, shift, turnoDay, section) {
        const tr = document.createElement("tr");
        const tdLabel = document.createElement("td");
        tdLabel.className = "signa-pos-label";
        tdLabel.textContent = posLabel;
        tr.appendChild(tdLabel);
        const tdDrop = document.createElement("td");
        tdDrop.className = "signa-drop-cell";
        const zone = document.createElement("div");
        zone.className = "signa-drop-zone";
        zone.textContent = "—";
        zone.dataset.nint = "";
        zone.dataset.shift = shift;
        zone.dataset.day = turnoDay;
        zone.dataset.section = section;
        zone.dataset.valueType = "";
        zone.draggable = true;
        zone.addEventListener("dragstart", e => {
          if (!zone.classList.contains("filled")) {
            e.preventDefault();
            return;
          }
          const data = signaGetZoneData(zone);
          if (!data) {
            e.preventDefault();
            return;
          }
          dragData = { ...data, sourceZone: zone };
          zone.classList.add("dragging");
          e.dataTransfer.effectAllowed = "move";
        });
        zone.addEventListener("dragend", () => zone.classList.remove("dragging"));
        zone.addEventListener("dragover", e => {
          e.preventDefault();
          if (!dragData) return;
          const shiftOk = dragData.valueType === "ED" ? shift === "day" : dragData.valueType === "EN" ? shift === "night" : true;
          const dayOk = isMultiTeam ? true : dragData.day === turnoDay;
          zone.classList.remove("drag-over", "drag-invalid");
          zone.classList.add(shiftOk && dayOk ? "drag-over" : "drag-invalid");
        });
        zone.addEventListener("dragleave", () => zone.classList.remove("drag-over", "drag-invalid"));
        zone.addEventListener("drop", e => {
          e.preventDefault();
          zone.classList.remove("drag-over", "drag-invalid");
          if (!dragData) return;
          const shiftOk = dragData.valueType === "ED" ? shift === "day" : dragData.valueType === "EN" ? shift === "night" : true;
          const dayOk = isMultiTeam ? true : dragData.day === turnoDay;
          if (!shiftOk || !dayOk) {
            const msg = !dayOk ? `<i class="fa-solid fa-ban"></i> Elemento do Dia ${dragData.day} não pode ser colocado no Dia ${turnoDay}!`
                               : `<i class="fa-solid fa-ban"></i> Elemento ${dragData.valueType} não pode ser colocado neste turno!`;
            showPopup('popup-danger', msg);
            dragData = null;
            return;
          }
          const destExisting = signaGetZoneData(zone);
          if (dragData.sourceZone && dragData.sourceZone !== zone) {
            if (destExisting) {
              const srcShift = dragData.sourceZone.dataset.shift;
              const srcDay = dragData.sourceZone.dataset.day;
              const swapShiftOk = destExisting.valueType === "ED" ? srcShift === "day" : destExisting.valueType === "EN" ? srcShift === "night" : true;
              const swapDayOk = isMultiTeam ? true : destExisting.day === srcDay;
              if (swapShiftOk && swapDayOk) {
                signaFillZone(dragData.sourceZone, destExisting);
                updateSidebarItem(destExisting.nint, destExisting.valueType, destExisting.day);
              } else {
                signaClearRow(dragData.sourceZone);
                restoreSidebarItem(dragData.nint, dragData.valueType, dragData.day);
              }
            } else {
              signaClearRow(dragData.sourceZone);
            }
          }
          if (destExisting) restoreSidebarItem(destExisting.nint, destExisting.valueType, destExisting.day);
          signaFillZone(zone, dragData);
          updateSidebarItem(dragData.nint, dragData.valueType, dragData.day);
          dragData = null;
        });
        tdDrop.appendChild(zone);
        tr.appendChild(tdDrop);
        ["field-nfile","field-patent","field-abvname"].forEach(cls => {
          const td = document.createElement("td");
          const inp = document.createElement("input");
          inp.className = `signa-auto-field ${cls}`;
          inp.readOnly = true;
          td.appendChild(inp);
          tr.appendChild(td);
        });
        const tdClear = document.createElement("td");
        tdClear.style.width = "16px";
        const clearBtn = document.createElement("span");
        clearBtn.className = "signa-clear-btn";
        clearBtn.innerHTML = "<i class='fa-solid fa-xmark'></i>";
        clearBtn.addEventListener("click", () => {
          const nint = parseInt(zone.dataset.nint, 10);
          const vt = zone.dataset.valueType;
          const dy = zone.dataset.day;
          signaClearRow(zone);
          if (nint) restoreSidebarItem(nint, vt, dy);
        });
        tdClear.appendChild(clearBtn);
        tr.appendChild(tdClear);
        tbody.appendChild(tr);
        return zone;
      }
      function buildSignaTables() {
        tablesDiv.innerHTML = "";
        const DayIcon = `<i class="fa-solid fa-sun"></i> 08:00 → 20:00`;
        const NightIcon = `<i class="fa-solid fa-moon"></i> 20:00 → 08:00`;
        const date1 = inp1.value ? new Date(inp1.value).toLocaleDateString("pt-PT") : "";
        const date2 = (!isMultiTeam && inp2.value) ? new Date(inp2.value).toLocaleDateString("pt-PT") : "";
        if (!isMultiTeam) {
          if (ecinCount > 0) {
            const ecinTitle = document.createElement("div");
            ecinTitle.className = "signa-section-title";
            ecinTitle.textContent = "ECIN";
            ecinTitle.style.textAlign = "center";
            tablesDiv.appendChild(ecinTitle);
            const ecinGrid = document.createElement("div");            
            ecinGrid.className = "signa-shift-grid";
            ecinGrid.append(
              signaBuildTurnoBlock(`${date1} | DIA`, DayIcon, ["CE","MO","Elem.1","Elem.2","Elem.3"], "day", "1", "ecin", makePositionRow),
              signaBuildTurnoBlock(`${date1} | NOITE`, NightIcon, ["CE","MO","Elem.1","Elem.2","Elem.3"], "night", "1", "ecin", makePositionRow),
              signaBuildTurnoBlock(`${date2} | DIA`, DayIcon, ["CE","MO","Elem.1","Elem.2","Elem.3"], "day", "2", "ecin", makePositionRow),
              signaBuildTurnoBlock(`${date2} | NOITE`, NightIcon, ["CE","MO","Elem.1","Elem.2","Elem.3"], "night", "2", "ecin", makePositionRow)
            );
            tablesDiv.appendChild(ecinGrid);
          }
          if (elacCount > 0) {
            const elacTitle = document.createElement("div");
            elacTitle.className = "signa-section-title";
            elacTitle.textContent = "ELAC";
            elacTitle.style.textAlign = "center";
            tablesDiv.appendChild(elacTitle);
            const elacGrid = document.createElement("div");
            elacGrid.className = "signa-shift-grid";
            elacGrid.append(
              signaBuildTurnoBlock(`${date1} | DIA`, DayIcon, ["CE","MO"], "day", "1", "elac", makePositionRow),
              signaBuildTurnoBlock(`${date1} | NOITE`, NightIcon, ["CE","MO"], "night", "1", "elac", makePositionRow),
              signaBuildTurnoBlock(`${date2} | DIA`, DayIcon, ["CE","MO"], "day", "2", "elac", makePositionRow),
              signaBuildTurnoBlock(`${date2} | NOITE`, NightIcon, ["CE","MO"], "night", "2", "elac", makePositionRow)
            );
            tablesDiv.appendChild(elacGrid);
          }
          return;
        }
        if (ecinCount > 0) {
          const ecinTitle = document.createElement("div");
          ecinTitle.className = "signa-section-title";
          ecinTitle.textContent = "ECIN";
          ecinTitle.style.textAlign = "center";
          tablesDiv.appendChild(ecinTitle);
          for (let team = 1; team <= ecinCount; team++) {
            const eqTitle = document.createElement("div");
            eqTitle.className = "signa-section-title";
            eqTitle.textContent = `EQUIPA ${String(team).padStart(2,"0")}`;
            eqTitle.style.cssText = "text-align:center;background:#1e6f2e;margin-top:4px;";
            tablesDiv.appendChild(eqTitle);
            const eqGrid = document.createElement("div");
            eqGrid.className = "signa-shift-grid";
            eqGrid.append(
              signaBuildTurnoBlock(`${date1} | DIA`, DayIcon, ["CE","MO","Elem.1","Elem.2","Elem.3"], "day", String(team), "ecin", makePositionRow),
              signaBuildTurnoBlock(`${date1} | NOITE`, NightIcon, ["CE","MO","Elem.1","Elem.2","Elem.3"], "night", String(team), "ecin", makePositionRow)
            );
            tablesDiv.appendChild(eqGrid);
          }
        }
        if (elacCount > 0) {
          const elacTitle = document.createElement("div");
          elacTitle.className = "signa-section-title";
          elacTitle.textContent = "ELAC";
          elacTitle.style.textAlign = "center";
          tablesDiv.appendChild(elacTitle);
          for (let team = 1; team <= elacCount; team++) {
            const eqTitle = document.createElement("div");
            eqTitle.className = "signa-section-title";
            eqTitle.textContent = `EQUIPA ${String(team).padStart(2,"0")}`;
            eqTitle.style.cssText = "text-align:center;background:#1e6f2e;margin-top:4px;";
            tablesDiv.appendChild(eqTitle);
            const eqGrid = document.createElement("div");
            eqGrid.className = "signa-shift-grid";
            eqGrid.append(
              signaBuildTurnoBlock(`${date1} | DIA`, `<i class="fa-solid fa-sun"></i> 08:00 → 20:00`, ["CE","MO"], "day", String(team), "elac", makePositionRow),
              signaBuildTurnoBlock(`${date1} | NOITE`, `<i class="fa-solid fa-moon"></i> 20:00 → 08:00`, ["CE","MO"], "night", String(team), "elac", makePositionRow)
            );
            tablesDiv.appendChild(eqGrid);
          }
        }
      }
      buildSignaTables();
      function makeSidebarItem(elem, valueType, day) {
        const item = document.createElement("div");
        item.className = "signa-sidebar-item";
        item.draggable = true;
        item.dataset.nint = parseInt(elem.n_int, 10);
        item.dataset.valueType = valueType;
        item.dataset.day = day;
        item.dataset.mp = elem.MP ? "1" : "0";
        item.dataset.nfile = elem.n_file || "";
        item.dataset.fullname = elem.full_name || "";
        item.innerHTML = `
          <span class="signa-ni">${String(elem.n_int).padStart(3,"0")}</span>
          <span class="signa-cat">${elem.patent||""}</span>
          <span class="signa-name">${elem.abv_name||""}</span>
          ${elem.MP ? '<span class="signa-mp-badge">MP</span>' : ""}
        `;
        item.addEventListener("dragstart", e => {
          if (item.classList.contains("used")) {e.preventDefault(); return;}
          dragData = {nint: parseInt(elem.n_int, 10), n_file: elem.n_file || "", patent: elem.patent || "", abv_name: elem.abv_name || "", full_name: elem.full_name || "", 
                      mp: elem.MP, valueType: valueType, day: day, sourceZone: null};
          item.classList.add("dragging");
          e.dataTransfer.effectAllowed = "move";
        });
        item.addEventListener("dragend", () => item.classList.remove("dragging"));
        return item;
      }
      const assignElementsToZones = (items, day, shift, section, isDirectAssignment = false) => {
        if (!items || !items.length) return;
        let assigned = items;
        if (!isDirectAssignment) {
          const mpItems = items.filter(i => i.mp);
          let ceIdx = 0, moIdx = -1;          
          if (mpItems.length === 1 && items[0].nint === mpItems[0].nint) {
            moIdx = 0; ceIdx = items.length > 1 ? 1 : -1;
          } else if (mpItems.length > 0) {
            ceIdx = 0;
            const mc = items.findIndex((i, idx) => i.mp && idx !== 0);
            moIdx = mc >= 0 ? mc : items.findIndex(i => i.mp);
          } else {
            ceIdx = 0; moIdx = items.length > 1 ? 1 : -1;
          }
          const resolvedAssigned = [];
          const used = new Set();          
          if (ceIdx >= 0 && items[ceIdx]) { resolvedAssigned.push(items[ceIdx]); used.add(ceIdx); }
          else resolvedAssigned.push(null);          
          if (moIdx >= 0 && moIdx !== ceIdx && items[moIdx]) { resolvedAssigned.push(items[moIdx]); used.add(moIdx); }
          else resolvedAssigned.push(null);          
          items.forEach((item, idx) => { if (!used.has(idx)) resolvedAssigned.push(item); });
          assigned = resolvedAssigned;
        }
        const zones = Array.from(container.querySelectorAll(
          `.signa-drop-zone[data-day="${day}"][data-shift="${shift}"][data-section="${section}"]`
        ));        
        zones.forEach((zone, i) => {
          if (!assigned[i]) return;
          if (zone.dataset.nint) signaClearRow(zone);
          signaFillZone(zone, assigned[i]);
          updateSidebarItem(assigned[i].nint, assigned[i].valueType, assigned[i].day);
        });
      };
      // ── Formatar Equipas ──
      formatBtn.addEventListener("click", () => {
        const sidebarItems = sidebarList.querySelectorAll(".signa-sidebar-item");
        if (!sidebarItems.length) return showPopup('popup-danger', "Carregue os elementos primeiro.");
        if (!isMultiTeam) {
          const getAllForShift = (day, shift) => {
            const items = [];
            sidebarList.querySelectorAll(".signa-sidebar-item").forEach(item => {
              if (item.dataset.day !== day) return;
              const vt = item.dataset.valueType;
              if (vt === "ED" && shift !== "day") return;
              if (vt === "EN" && shift !== "night") return;
              items.push({nint: parseInt(item.dataset.nint, 10), n_file: item.dataset.nfile || "", patent: item.querySelector(".signa-cat").textContent.trim(),
                          abv_name: item.querySelector(".signa-name").textContent.trim(), full_name: item.dataset.fullname || "", mp: item.dataset.mp === "1", valueType: vt, day: day});});
            return items.sort((a,b) => a.nint - b.nint);
          };
          ["1","2"].forEach(day => {
            ["day","night"].forEach(shift => {
              const all = getAllForShift(day, shift);
              if (!all.length) return;
              const mpItems = all.filter(i => i.mp);
              const nonMpItems = all.filter(i => !i.mp);
              if (elacCount === 0 || all.length <= 4 || mpItems.length < 1) {
                assignElementsToZones(all, day, shift, "ecin", false);
                return;
              }
              let elacMP = null;
              let elacCE = null;
              if (all.length >= 5) {
                elacMP = mpItems[mpItems.length - 1];
              }
              if (all.length >= 7) {
                elacCE = nonMpItems.length > 0
                  ? nonMpItems[nonMpItems.length - 1]
                  : (mpItems.length >= 2 ? mpItems[mpItems.length - 2] : null);
            }
            const elacNints = new Set(
              [elacMP?.nint, elacCE?.nint].filter(Boolean)
              );
              const ecinItems = all
                .filter(i => !elacNints.has(i.nint))
                .slice(0, 5);
              const elacAssigned = [elacCE || null, elacMP || null];
              const elacZones = Array.from(container.querySelectorAll(
                `.signa-drop-zone[data-day="${day}"][data-shift="${shift}"][data-section="elac"]`
              ));
              elacZones.forEach((zone, i) => {
                if (!elacAssigned[i]) return;
                if (zone.dataset.nint) signaClearRow(zone);
                signaFillZone(zone, elacAssigned[i]);
                updateSidebarItem(
                  elacAssigned[i].nint,
                  elacAssigned[i].valueType,
                  elacAssigned[i].day
                );
              });
              assignElementsToZones(ecinItems, day, shift, "ecin", false);
            });
          });
          return;
        }
        const getAllForShift = (shift) => {
          const items = [];
          sidebarList.querySelectorAll(".signa-sidebar-item").forEach(item => {
            const vt = item.dataset.valueType;
            if (vt === "ED" && shift !== "day") return;
            if (vt === "EN" && shift !== "night") return;
            items.push({nint: parseInt(item.dataset.nint, 10), n_file: item.dataset.nfile || "", patent: item.querySelector(".signa-cat").textContent.trim(),
                        abv_name: item.querySelector(".signa-name").textContent.trim(), full_name: item.dataset.fullname || "", mp: item.dataset.mp === "1", valueType: vt, day: item.dataset.day});});
          return items.sort((a,b) => a.nint - b.nint);
        };
        ["day","night"].forEach(shift => {
          const pool = getAllForShift(shift);
          if (!pool.length) return;
          const remaining = [...pool];
          const ecinChunks = Array.from({length: ecinCount}, () => []);
          const elacAssigned = Array.from({length: elacCount}, () => [null, null]);
          for (let t = 0; t < elacCount; t++) {
            let mpIdx = -1;
            for (let i = remaining.length - 1; i >= 0; i--) {
              if (remaining[i].mp) { mpIdx = i; break; }
            }
            if (mpIdx >= 0) elacAssigned[t][1] = remaining.splice(mpIdx, 1)[0];
          }
          for (let t = 0; t < ecinCount; t++) {
            for (let i = 0; i < 4 && remaining.length; i++) {
              ecinChunks[t].push(remaining.shift());
            }
          }
          for (let t = 0; t < elacCount; t++) {
            if (!elacAssigned[t][1] && remaining.length) {
              elacAssigned[t][1] = remaining.shift();
            }
          }
          for (let t = 0; t < ecinCount; t++) {
            if (remaining.length) ecinChunks[t].push(remaining.shift());
          }
          for (let t = 0; t < elacCount; t++) {
            if (remaining.length) elacAssigned[t][0] = remaining.shift();
          }
          ecinChunks.forEach((chunk, i) => {
            if (chunk.length) assignElementsToZones(chunk, String(i + 1), shift, "ecin", false);
          });
          elacAssigned.forEach((assigned, i) => {
            if (assigned[0] || assigned[1]) assignElementsToZones(assigned, String(i + 1), shift, "elac", true);
          });
        });
      });
      // ── Funções partilhadas de renderização da sidebar (usadas nos 2 modos de carregamento) ──
      function renderDayGroups(dataForDay, elemsMap, dayKey, dayTitleText) {
        if (dayTitleText) {
          const dayTitle = document.createElement("div");
          dayTitle.className = "signa-sidebar-day-title";
          dayTitle.textContent = dayTitleText;
          sidebarList.appendChild(dayTitle);
        }
        const groups = [
          {label: "ED (Turno Dia)", cls: "group-ed", vt: "ED"},
          {label: "EN (Turno Noite)", cls: "group-en", vt: "EN"},
          {label: "ET (Dia + Noite)", cls: "group-et", vt: "ET"},
        ];
        groups.forEach(({label, cls, vt}) => {
          const items = dataForDay.filter(i => i.value === vt)
            .map(i => ({elem: elemsMap[String(i.n_int).padStart(3,"0")], vt}))
            .filter(i => i.elem);
          if (!items.length) return;
          const grpTitle = document.createElement("div");
          grpTitle.className = `signa-sidebar-group-title ${cls}`;
          grpTitle.textContent = label;
          sidebarList.appendChild(grpTitle);
          items.sort((a,b) => parseInt(a.elem.n_int,10) - parseInt(b.elem.n_int,10))
            .forEach(({elem, vt}) => sidebarList.appendChild(makeSidebarItem(elem, vt, dayKey)));
        });
      }
      function markAlreadyFilledAsUsed(checkDay) {
        container.querySelectorAll(".signa-drop-zone.filled").forEach(zone => {
          const nint = parseInt(zone.dataset.nint, 10);
          const vt = zone.dataset.valueType;
          const dy = zone.dataset.day;
          sidebarList.querySelectorAll(".signa-sidebar-item").forEach(item => {
            const nintMatches = parseInt(item.dataset.nint, 10) === nint;
            const vtMatches = item.dataset.valueType === vt;
            const dayMatches = checkDay ? item.dataset.day === dy : true;
            if (nintMatches && vtMatches && dayMatches) {
              if (vt === "ET") {
                if (signaCheckETPlaced(container, nint, checkDay ? dy : null)) item.classList.add("used");
              } else {
                item.classList.add("used");
              }
            }
          });
        });
      }
      // ── Carregar elementos ──
      function formatDatePT(dateStr) {
        if (!dateStr) return "";
        const [y, m, d] = dateStr.split("-");
        return `${d}/${m}/${y}`;
      }
      loadBtn.addEventListener("click", async () => {
        const corp = getCorpId();
        if (!isMultiTeam) {
          const date1 = inp1.value;
          const date2 = inp2.value;
          buildSignaTables();
          if (!date1 || !date2) return showPopup('popup-danger', "Selecione as duas datas.");
          const [y1,m1,d1] = date1.split("-");
          const [y2,m2,d2] = date2.split("-");
          const isSameDay = date1 === date2;
          sidebarList.innerHTML = `<div style="padding:12px;font-size:11px;color:#999;text-align:center;">A carregar...</div>`;
          try {
            const data1 = await supabaseFetch(`reg_serv?corp_oper_nr=eq.${corp}&year=eq.${y1}&month=eq.${m1}&day=eq.${d1}&value=in.(ED,EN,ET)&select=n_int,value`);
            const data2 = isSameDay ? data1 : await supabaseFetch(`reg_serv?corp_oper_nr=eq.${corp}&year=eq.${y2}&month=eq.${m2}&day=eq.${d2}&value=in.(ED,EN,ET)&select=n_int,value`);
            const allNInts = [...new Set([...data1, ...data2].map(i => String(i.n_int).padStart(3,"0")))];
            if (!allNInts.length) {
              sidebarList.innerHTML = `<div style="padding:12px;font-size:11px;color:#999;text-align:center;">Nenhum elemento encontrado.</div>`;
              return;
            }
            const elemsData = await supabaseFetch(`reg_elems?n_int=in.(${allNInts.join(",")})&corp_oper_nr=eq.${corp}&select=n_int,abv_name,patent,n_file,MP,full_name`);
            const elemsMap = Object.fromEntries(elemsData.map(e => [String(e.n_int).padStart(3,"0"), e]));
            sidebarList.innerHTML = "";
            renderDayGroups(data1, elemsMap, "1", `<i class="fa-solid fa-calendar-days"></i> Dia: 1 — ${formatDatePT(inp1.value)}`);
            if (!isSameDay) renderDayGroups(data2, elemsMap, "2", `<i class="fa-solid fa-calendar-days"></i> Dia: 2 — ${formatDatePT(inp2.value)}`);
            setTimeout(() => markAlreadyFilledAsUsed(true), 50);
          } catch(err) {
            console.error(err);
            sidebarList.innerHTML = `<div style="padding:12px;font-size:11px;color:#c62828;text-align:center;">Erro ao carregar elementos.</div>`;
          }
          return;
        }
        const date1 = inp1.value;
        buildSignaTables();
        if (!date1) return showPopup('popup-danger', "Selecione a data.");
        const [y1,m1,d1] = date1.split("-");
        sidebarList.innerHTML = `<div style="padding:12px;font-size:11px;color:#999;text-align:center;">A carregar...</div>`;
        try {
          const data1 = await supabaseFetch(`reg_serv?corp_oper_nr=eq.${corp}&year=eq.${y1}&month=eq.${m1}&day=eq.${d1}&value=in.(ED,EN,ET)&select=n_int,value`);
          const allNInts = [...new Set(data1.map(i => String(i.n_int).padStart(3,"0")))];
          if (!allNInts.length) {
            sidebarList.innerHTML = `<div style="padding:12px;font-size:11px;color:#999;text-align:center;">Nenhum elemento encontrado.</div>`;
            return;
          }
          const elemsData = await supabaseFetch(`reg_elems?n_int=in.(${allNInts.join(",")})&corp_oper_nr=eq.${corp}&select=n_int,abv_name,patent,n_file,MP,full_name`);
          const elemsMap = Object.fromEntries(elemsData.map(e => [String(e.n_int).padStart(3,"0"), e]));
          sidebarList.innerHTML = "";
          renderDayGroups(data1, elemsMap, "1", `<i class="fa-solid fa-calendar-days"></i> ${formatDatePT(inp1.value)}`);
          setTimeout(() => markAlreadyFilledAsUsed(false), 50);
        } catch(err) {
          console.error(err);
          sidebarList.innerHTML = `<div style="padding:12px;font-size:11px;color:#c62828;text-align:center;">Erro ao carregar elementos.</div>`;
        }
      });
      const options = document.getElementById("decir-signa-options");
      if (options) options.style.display = "flex";
    }
    const emitSigna = async (format) => {
      const container = document.querySelector("#decir-reg-signa .major-card-body");
      const mode = container?.dataset.mode || "1_ecin_1_elac";
      const ecinMatch = mode.match(/(\d+)_ecin/);
      const elacMatch = mode.match(/(\d+)_elac/);
      const ecinCount = ecinMatch ? parseInt(ecinMatch[1], 10) : 0;
      const elacCount = elacMatch ? parseInt(elacMatch[1], 10) : 0;  
      const isMultiTeam = (ecinCount > 1 || elacCount > 1 || mode === "2_ecin_1_elac");
      const inp1 = document.getElementById("signa-date1");
      const inp2 = document.getElementById("signa-date2");
      if (!inp1?.value || (!isMultiTeam && !inp2?.value)) {
        return showPopup('popup-danger', isMultiTeam ? "Selecione a data." : "Selecione as duas datas.");
      }
      const formatDateForName = (dateStr) => {
        const [y, m, d] = dateStr.split("-");
        const months = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
        return {day: parseInt(d), month: months[parseInt(m) - 1], year: y};
      };  
      const d1 = formatDateForName(inp1.value);
      const d2 = (!isMultiTeam && inp2?.value) ? formatDateForName(inp2.value) : null;
      const fileName = isMultiTeam
        ? `ASSINATURAS_DECIR_${d1.day}_${d1.month}_${d1.year}`
        : `ASSINATURAS_DECIR_${d1.day}_a_${d2.day}_${d2.month}_${d2.year}`;
      const getTeamData = (teamIndex, shift, section) => {
      const selector = `.signa-drop-zone[data-day="${teamIndex}"][data-shift="${shift}"][data-section="${section}"]`;
      const zones = Array.from(container.querySelectorAll(selector));
      return zones.map(zone => {
        const tr = zone.closest("tr");
        return {nint: zone.dataset.nint || "", n_file: tr?.querySelector(".field-nfile")?.value || "", patent: tr?.querySelector(".field-patent")?.value || "", 
                abv_name: tr?.querySelector(".field-abvname")?.value || "", full_name: zone.dataset.fullname || ""};
        });
      };
      showLoadingPopup("A gerar ficheiro de assinaturas...");
      try {
        let payload;
        if (isMultiTeam) {
          payload = {type: "signa", date: inp1.value, year: inp1.value.split("-")[0], fileName, format, mode, 
                     ecin: Array.from({length: ecinCount}, (_, i) => ({team: i + 1, day: getTeamData(i + 1, "day", "ecin"), night: getTeamData(i + 1, "night", "ecin")})),
                     elac: Array.from({length: elacCount}, (_, i) => ({team: i + 1, day: getTeamData(i + 1, "day", "elac"), night: getTeamData(i + 1, "night", "elac")}))
                    };
        } else {
          payload = {type: "signa", date1: inp1.value, date2: inp2.value, year: inp1.value.split("-")[0], fileName, format, mode,
                     ecin: {day1: {day: getTeamData(1, "day", "ecin"), night: getTeamData(1, "night", "ecin")}, day2: {day: getTeamData(2, "day", "ecin"), night: getTeamData(2, "night", "ecin")}},
                     elac: {day1: {day: getTeamData(1, "day", "elac"), night: getTeamData(1, "night", "elac")}, day2: {day: getTeamData(2, "day", "elac"), night: getTeamData(2, "night", "elac")}
                    }
                  };
    }
    const res = await fetch("https://cb360-online.vercel.app/api/decir_reg_pag", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    });    
    if (!res.ok) {
      const contentType = res.headers.get("content-type");
      let errorMessage = `Erro do servidor (${res.status})`;      
      if (contentType && contentType.includes("application/json")) {
        const err = await res.json();
        errorMessage = err.details || err.error || errorMessage;
      } else {
        const textErr = await res.text();
            if (textErr) errorMessage = textErr;
          }
          throw new Error(errorMessage);
        }    
        const blob = await res.blob();
        hideLoadingPopup();    
        if (format === "pdf") {
          const blobUrl = URL.createObjectURL(blob);
          openDecirPdfModal(blobUrl, fileName);
        } else {
          downloadBlob(blob, `${fileName}.xlsx`);
          setTimeout(() => {
            showPopup('popup-info', "Ficheiro de assinaturas gerado com sucesso.");
          }, 400);
        }
      } catch (err) {
        hideLoadingPopup();
        console.error("Erro:", err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro: " + err.message);
      }
    };
    document.getElementById("emit-signa-xlsx-btn")?.addEventListener("click", () => emitSigna("xlsx"));
    document.getElementById("emit-signa-pdf-btn")?.addEventListener("click", () => emitSigna("pdf"));
    /* ───────── HELPERS ───────── */
    function downloadBlob(blob, filename) {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    }
    function startLoading(btn, text) {
      if (!btn) return { restore: () => {} };
      const original = btn.innerText;
      btn.disabled = true;
      btn.innerText = text;
      return {
        restore: () => {
          btn.disabled = false;
          btn.innerText = original;
        }
      };
    }
    /* ───────── PAYLOAD BUILDER ───────── */
    function buildDECIRPayload(type, format) {
      let data = { type, format };
      /* ───────── REG ───────── */
      if (type === 'reg_decir') {
        const table = document.querySelector("#table-container-dec-reg table tbody");
        if (!table) throw new Error("Tabela de registo diário não encontrada.");
        const monthSelect = document.querySelector("#months-container-dec-reg .btn.active");
        const yearInput = $("year-dec-reg");
        if (!monthSelect || !yearInput) throw new Error("Selecione mês e ano.");
        const monthIdx = Array.from(document.querySelectorAll("#months-container-dec-reg .btn"))
        .indexOf(monthSelect) + 1 + 4;
        const monthName = monthSelect.textContent.trim();
        const year = parseInt(yearInput.value, 10);
        const daysInMonth = new Date(year, monthIdx, 0).getDate();
        const weekdays = [], holidayDays = [];
        const holidays = getPortugalHolidays(year);
        for (let d = 1; d <= daysInMonth; d++) {
          const date = new Date(year, monthIdx - 1, d);
          weekdays.push(['DOM','SEG','TER','QUA','QUI','SEX','SÁB'][date.getDay()]);
          const isHoliday = holidays.some(h => h.date.getDate() === d && h.date.getMonth() === monthIdx - 1);
          if (date.getDay() === 0 || date.getDay() === 6 || isHoliday) holidayDays.push(d);
        }
        const parseValue = txt => parseFloat(txt.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.')) || 0;
        const fixedRows = [], normalRows = [];
        let lastNI=null, lastNome=null, lastAmal=null, lastAnepc=null, lastGlobal=null;
        Array.from(table.querySelectorAll("tr"))
          .filter(tr => !tr.classList.contains("total-elements-row"))
          .forEach(row => {
          const cells = Array.from(row.querySelectorAll("td"));
          if (!cells.length) return;
          let nInt, nome, turno, startIdx;
          if (cells[0].rowSpan === 2) {
            nInt = parseInt(cells[0].textContent.trim(),10);
            nome = cells[1].textContent.trim();
            turno = cells[3]?.textContent.trim() || 'D';
            startIdx = 4;
            lastNI=nInt; lastNome=nome;
            lastAmal=parseValue(cells[cells.length-3].textContent);
            lastAnepc=parseValue(cells[cells.length-2].textContent);
            lastGlobal=parseValue(cells[cells.length-1].textContent);
          } else {
            nInt=lastNI; nome=lastNome;
            turno=cells[0].textContent.trim();
            startIdx=1;
          }
          const daysData={};
          for (let d=0; d<daysInMonth; d++) {
            const cell=cells[startIdx+d];
            daysData[d+1]={D:'',N:''};
            if (cell && cell.textContent.trim().toUpperCase()==='X') {
              daysData[d+1][turno]='X';
            }
          }
          const rowObj={ni:nInt,nome,days:daysData,amal:lastAmal,anepc:lastAnepc,global:lastGlobal};
          turno==='D' ? fixedRows.push(rowObj) : normalRows.push(rowObj);
        });
        return {
          ...data,
          fileName:`REGISTOS_DECIR_${monthName}_${year}`,
          monthName, year, daysInMonth, weekdays, holidayDays,
          fixedRows, normalRows
        };
      }
      /* ───────── SBA / OPAT ───────── */
      if (type === 'reg_sba_opat') {
        const table = document.querySelector("#table-container-sbaopat-reg table tbody");
        if (!table) throw new Error("Tabela de registo SBA/OPAT não encontrada.");
        const monthSelect = document.querySelector("#months-container-sbaopat-reg .btn.active");
        const yearInput = $("year-sbaopat-reg");
        if (!monthSelect || !yearInput) throw new Error("Selecione mês e ano.");
        const monthIdx = Array.from(document.querySelectorAll("#months-container-sbaopat-reg .btn"))
        .indexOf(monthSelect) + 1 + 4;
        const monthName = monthSelect.textContent.trim();
        const year = parseInt(yearInput.value, 10);
        const daysInMonth = new Date(year, monthIdx, 0).getDate();
        const weekdays = [], holidayDays = [];
        const holidays = getPortugalHolidays(year);
        for (let d = 1; d <= daysInMonth; d++) {
          const date = new Date(year, monthIdx - 1, d);
          weekdays.push(['DOM','SEG','TER','QUA','QUI','SEX','SÁB'][date.getDay()]);
          const isHoliday = holidays.some(h => h.date.getDate() === d && h.date.getMonth() === monthIdx - 1);
          if (date.getDay() === 0 || date.getDay() === 6 || isHoliday) holidayDays.push(d);
        }
        const parseValue = txt => parseFloat(txt.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.')) || 0;
        const fixedRows = [], normalRows = [];
        let lastNI=null, lastNome=null, lastSbas=null, lastOpat=null, lastGlobal=null;
        Array.from(table.querySelectorAll("tr"))
          .filter(tr => !tr.classList.contains("total-elements-row"))
          .forEach(row => {
          const cells = Array.from(row.querySelectorAll("td"));
          if (!cells.length) return;
          let nInt, nome, turno, startIdx;
          if (cells[0].rowSpan === 2) {
            nInt = parseInt(cells[0].textContent.trim(),10);
            nome = cells[1].textContent.trim();
            turno = cells[3]?.textContent.trim() || 'D';
            startIdx = 4;
            lastNI=nInt; lastNome=nome;
            lastSbas=parseValue(cells[cells.length-3].textContent);
            lastOpat=parseValue(cells[cells.length-2].textContent);
            lastGlobal=parseValue(cells[cells.length-1].textContent);
          } else {
            nInt=lastNI; nome=lastNome;
            turno=cells[0].textContent.trim();
            startIdx=1;
          }
          const daysData={};
          for (let d=0; d<daysInMonth; d++) {
            const cell=cells[startIdx+d];
            daysData[d+1]={D:'',N:''};
            const mark = cell ? cell.textContent.trim().toUpperCase() : '';
            if (mark === 'S' || mark === 'O') {
              daysData[d+1][turno]=mark;
            }
          }
          const rowObj={ni:nInt,nome,days:daysData,sbas:lastSbas,opat:lastOpat,global:lastGlobal};
          turno==='D' ? fixedRows.push(rowObj) : normalRows.push(rowObj);
        });
        return {
          ...data,
          fileName:`REGISTOS_SBA_OPAT_${monthName}_${year}`,
          monthName, year, daysInMonth, weekdays, holidayDays,
          fixedRows, normalRows
        };
      }
      /* ───────── PAG ───────── */
      if (type === 'pag_decir') {
        const table = document.querySelector("#table-container-dec-pag table tbody");
        if (!table) throw new Error("Tabela de pagamentos não encontrada.");
        const monthSelect = document.querySelector("#months-container-dec-pag .btn.active");
        const yearInput = $("year-dec-pag");
        if (!monthSelect || !yearInput) throw new Error("Selecione mês e ano.");
        const monthName = monthSelect.textContent.trim();
        const year = parseInt(yearInput.value,10);
        const rows = Array.from(table.querySelectorAll("tr")).map(tr => {
          const cells = tr.querySelectorAll("td");
          return {ni: parseInt(cells[0].textContent.trim(),10), nome: cells[1]?.textContent.trim()||"", nif: cells[2]?.textContent.trim()||"", nib: cells[3]?.textContent.trim()||"",
                  qtdTurnos: parseInt(cells[4]?.textContent.trim()||0,10), valor: parseCurrency(cells[5]?.textContent)};});
        return {...data, fileName:`PAGAMENTOS_DECIR_${monthName}_${year}`, monthName, year, rows};
      }
      /* ───────── PAG SBA/OPAT ───────── */
      if (type === 'pag_sba_opat') {
        const table = document.querySelector("#table-container-sbaopat-pag table tbody");
        if (!table) throw new Error("Tabela de pagamentos SBA/OPAT não encontrada.");
        const monthSelect = document.querySelector("#months-container-sbaopat-pag .btn.active");
        const yearInput = $("year-sbaopat-pag");
        if (!monthSelect || !yearInput) throw new Error("Selecione mês e ano.");
        const monthName = monthSelect.textContent.trim();
        const year = parseInt(yearInput.value,10);
        const rows = Array.from(table.querySelectorAll("tr")).map(tr => {
          const cells = tr.querySelectorAll("td");
          return {ni: parseInt(cells[0].textContent.trim(),10), nome: cells[1]?.textContent.trim()||"", nif: cells[2]?.textContent.trim()||"", nib: cells[3]?.textContent.trim()||"",
                  qtdSbas: parseInt(cells[4]?.textContent.trim()||0,10), qtdOpat: parseInt(cells[5]?.textContent.trim()||0,10), valor: parseCurrency(cells[6]?.textContent)};});
        return {...data, fileName:`PAGAMENTOS_SBAOPAT_${monthName}_${year}`, monthName, year, rows};
      }
      /* ───────── CODE A33 ───────── */
      if (type === 'code_a33_decir') {
        const table = document.querySelector("#table-container-dec-coda33 tbody");
        if (!table) throw new Error("Tabela Cod.A33 não encontrada.");
        const yearInput = $("year-dec-pag");
        if (!yearInput) throw new Error("Selecione ano.");
        const year = parseInt(yearInput.value,10);
        const rows = Array.from(table.querySelectorAll("tr")).map(tr => {
          const cells = tr.querySelectorAll("td");
          return {ni: parseInt(cells[0]?.textContent.trim(),10)||0, nome: cells[1]?.textContent.trim()||'', nif: cells[2]?.textContent.trim()||'', ABRIL: parseCurrency(cells[4]?.textContent),
                  MAIO: parseCurrency(cells[6]?.textContent), JUNHO: parseCurrency(cells[8]?.textContent), JULHO: parseCurrency(cells[10]?.textContent), AGOSTO: parseCurrency(cells[12]?.textContent),
                  SETEMBRO: parseCurrency(cells[14]?.textContent), OUTUBRO: parseCurrency(cells[16]?.textContent)};
        }).filter(r => r.ni>0 && (r.ABRIL||r.MAIO||r.JUNHO||r.JULHO||r.AGOSTO||r.SETEMBRO||r.OUTUBRO));
        return {...data, fileName:`CODA33_DECIR_${year}`, year, rows};
      }
      /* ───────── CODE A33 SBA/OPAT ───────── */
      if (type === 'code_a33_sba_opat') {
        const table = document.querySelector("#table-container-sbaopat-coda33 tbody");
        if (!table) throw new Error("Tabela Cod.A33 SBA/OPAT não encontrada.");
        const yearInput = $("year-sbaopat-pag");
        if (!yearInput) throw new Error("Selecione ano.");
        const year = parseInt(yearInput.value,10);
        const rows = Array.from(table.querySelectorAll("tr")).map(tr => {
          const cells = tr.querySelectorAll("td");
          return {ni: parseInt(cells[0]?.textContent.trim(),10)||0, nome: cells[1]?.textContent.trim()||'', nif: cells[2]?.textContent.trim()||'', ABRIL: parseCurrency(cells[4]?.textContent),
                  MAIO: parseCurrency(cells[6]?.textContent), JUNHO: parseCurrency(cells[8]?.textContent), JULHO: parseCurrency(cells[10]?.textContent), AGOSTO: parseCurrency(cells[12]?.textContent),
                  SETEMBRO: parseCurrency(cells[14]?.textContent), OUTUBRO: parseCurrency(cells[16]?.textContent)};
        }).filter(r => r.ni>0 && (r.ABRIL||r.MAIO||r.JUNHO||r.JULHO||r.AGOSTO||r.SETEMBRO||r.OUTUBRO));
        return {...data, fileName:`CODA33_SBAOPAT_${year}`, year, rows};
      }
      /* ───────── ANEPC ───────── */
      if (type === 'anepc_decir') {
        const table = document.querySelector("#table-container-dec-anepc .anepc-table tbody");
        if (!table) throw new Error("Tabela ANEPC não encontrada.");
        const monthSelect = document.querySelector("#months-container-dec-anepc .btn.active");
        const yearInput = $("year-dec-anepc");
        const monthName = monthSelect ? monthSelect.textContent.trim() : 'MÊS';
        const year = yearInput ? parseInt(yearInput.value,10) : new Date().getFullYear();
        const rows = Array.from(table.querySelectorAll("tr")).map(tr => {
          const cells = tr.querySelectorAll("td");
          if (cells.length<5) return null;
          return {niFile:cells[0]?.textContent.trim()||'', funcao:cells[1]?.textContent.trim()||'', nome:cells[2]?.textContent.trim()||'', qtdTurnos:parseInt(cells[3]?.textContent.trim()||0,10),
                  valor:parseCurrency(cells[4]?.textContent)};
        }).filter(r => r && (r.qtdTurnos>0||r.valor>0));
        return {...data, fileName:`RELATORIO_ANEPC_${monthName}_${year}`, monthName, year, rows};
      }
      /* ───────── ANEPC SBA/OPAT ───────── */
      if (type === 'anepc_sba_opat') {
        const table = document.querySelector("#table-container-sbaopat-anepc .anepc-table tbody");
        if (!table) throw new Error("Tabela ANEPC SBA/OPAT não encontrada.");
        const monthSelect = document.querySelector("#months-container-sbaopat-anepc .btn.active");
        const yearInput = $("year-sbaopat-anepc");
        const monthName = monthSelect ? monthSelect.textContent.trim() : 'MÊS';
        const year = yearInput ? parseInt(yearInput.value,10) : new Date().getFullYear();
        const rows = Array.from(table.querySelectorAll("tr")).map(tr => {
          const cells = tr.querySelectorAll("td");
          if (cells.length<5) return null;
          return {niFile:cells[0]?.textContent.trim()||'', funcao:cells[1]?.textContent.trim()||'', nome:cells[2]?.textContent.trim()||'', qtdTurnos:parseInt(cells[3]?.textContent.trim()||0,10),
          valor:parseCurrency(cells[4]?.textContent)};
        }).filter(r => r && (r.qtdTurnos>0||r.valor>0));
        return {...data, fileName:`RELATORIO_ANEPC_SBAOPAT_${monthName}_${year}`, monthName, year, rows};
      }
      /* ───────── OCORR ───────── */
      if (type === 'ocorr') {
        const year = document.getElementById("year-dec-ocorr")?.value || String(new Date().getFullYear());
        const OCORR_MONTHS = ["Maio","Junho","Julho","Agosto","Setembro","Outubro"];
        const tbody = document.querySelector("#decir-reg-ocorr table tbody");
        if (!tbody) throw new Error("Tabela não encontrada.");
        const rows = Array.from(tbody.querySelectorAll("tr")).map((tr, rowIdx) => {
          const tds = Array.from(tr.querySelectorAll("td"));
          const record = { row_index: rowIdx };
          OCORR_MONTHS.forEach((month, mIdx) => {
            const base = mIdx * 3;
            record[month] = {
              occurrence: tds[base]?.textContent.trim() || "",
              date: tds[base+1]?.textContent.trim() || "",
              acting: tds[base+2]?.querySelector("select")?.value || ""
            };
          });
          return record;
        }).filter(r => OCORR_MONTHS.some(m => r[m].occurrence));
        return {...data, fileName:`OCORRENCIAS_DECIR_${year}`, year, rows};
      }
      /* ───────── REF ───────── */
      if (type === 'ref') {
        const monthBtn = document.querySelector("#months-container-dec-ref .btn.active");
        const yearInput = document.getElementById("year-dec-ref");
        if (!monthBtn || !yearInput)
          throw new Error("Selecione mês e ano.");
        const monthName = monthBtn.textContent.trim();
        const year = yearInput.value;
        const tbody = document.querySelector("#table-container-dec-ref table tbody");
        if (!tbody) throw new Error("Tabela não encontrada.");
        const rows = Array.from(tbody.querySelectorAll("tr")).map(tr => {
          const tds = Array.from(tr.querySelectorAll("td"));
          const day = tds[0]?.textContent.trim();
          const alert_state = tds[2]?.querySelector("select")?.value || "";
          const restaurant = tds[3]?.querySelector("select")?.value || "";
          const meal_prev = tds[4]?.textContent.trim();
          const meal_efet = tds[5]?.textContent.trim();
          const meal_devi = tds[6]?.textContent.trim();
          const resp_name = tds[8]?.textContent.trim();
          if (!alert_state && !restaurant && !meal_prev && !meal_efet && !resp_name)
            return null;
          return {day, alert_state, restaurant, meal_prev, meal_efet, meal_devi, resp_name};
        }).filter(r => r !== null);
        return {...data, fileName:`REFEICOES_DECIR_${monthName}_${year}`, monthName, year, rows};
      }
      /* ───────── LEPP (DECIR Nível IV) ───────── */
      if (type === 'lepp') {
        const cardsContainer = window._decirLevelIVCardsContainer;
        if (!cardsContainer) throw new Error("Nenhum planeamento ativo.");
        const allCards = cardsContainer.querySelectorAll(".lepps-card");
        if (!allCards.length) throw new Error("Nenhuma LEPP configurada.");
        const levelSnapshot = document.querySelector(".level-card .level-selector-group select")?.value || "";
        const extractMembers = (trRows, shiftOffset) => {
          const members = [];
          trRows.forEach(tr => {
            const cells = tr.querySelectorAll("td");
            const base = shiftOffset * 4;
            const ni = cells[base]?.textContent.trim() || "";
            const pat = cells[base + 1]?.textContent.trim() || "";
            const nome = cells[base + 3]?.textContent.trim() || "";
            if (ni) members.push({ ni, pat, nome });
          });
          return members;
        };
        const flatBlocks = [];
        allCards.forEach(cardEl => {
          const leppSelEl = cardEl.querySelector(".lepps-selector-group.lepp-inline select");
          const leppName = leppSelEl?.options[leppSelEl.selectedIndex]?.textContent || "";
          const vehicleRelief = cardEl.querySelector(".sel-rend")?.value || "";
          cardEl.querySelectorAll(".lepps-table-block").forEach(block => {
            const table = block.querySelector(".lepps-table");
            if (!table) return;
            const inputs = table.querySelectorAll(".lepps-date-input");
            const trRows = table.querySelectorAll("tbody tr");
            flatBlocks.push({
              leppName,
              vehicleAllocated: block.querySelector(".sel-alocado")?.value || "",
              vehicleRelief,
              t1From: inputs[0]?.value || "",
              t1To: inputs[1]?.value || "",
              t2From: inputs[2]?.value || "",
              t2To: inputs[3]?.value || "",
              turno1: extractMembers(trRows, 0),
              turno2: extractMembers(trRows, 1)
            });
          });
        });
        const blocks = [flatBlocks[0] || null, flatBlocks[1] || null, flatBlocks[2] || null];
        const leppName = flatBlocks[0]?.leppName || "LEPP";
        const safeName = leppName.replace(/\s+/g, "_");
        return {...data, fileName: `LEPP_DECIR_${safeName}`, levelSnapshot, leppName, blocks};
      }
      throw new Error("Tipo não suportado.");
    }
    /* ───────── FUNÇÃO PRINCIPAL ───────── */
    async function generateDECIRFiles(type, format = "xlsx", event) {
      const btn = event?.target;
      const loader = startLoading(btn, "⌛ A Gerar...");
      try {
        const data = buildDECIRPayload(type, format);
        const extra = data.monthName && data.year
          ? ` para ${data.monthName} de ${data.year}`
          : data.year ? ` para ${data.year}` : "";
        showLoadingPopup(`A gerar ficheiro DECIR${extra}...`);
        const res = await fetch("https://cb360-online.vercel.app/api/decir_reg_pag", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(data)
        });
        if (!res.ok) {
          const contentType = res.headers.get("content-type") || "";
          let errorMessage = `Erro do servidor (${res.status})`;
          if (contentType.includes("application/json")) {
            const err = await res.json();
            errorMessage = err.details || err.error || errorMessage;
          } else if (res.status === 504) {
            errorMessage = "O servidor demorou demasiado tempo a responder. Tente novamente.";
          }
          throw new Error(errorMessage);
        }
        const blob = await res.blob();
        hideLoadingPopup();
        if (format === "pdf") {
          /* ── Abre no modal ── */
          const blobUrl = URL.createObjectURL(blob);
          openDecirPdfModal(blobUrl, data.fileName);
        } else {
          /* ── XLSX: download direto (comportamento anterior) ── */
          downloadBlob(blob, `${data.fileName}.${format}`);
          setTimeout(() => {
            showPopup('popup-info', `Ficheiro "${data.fileName}.${format}" gerado com sucesso.`);
          }, 400);
        }
      } catch (err) {
        hideLoadingPopup();
        console.error(err);
        showPopup('popup-danger', "<i class='fa-solid fa-circle-xmark'></i> Erro ao gerar ficheiro: " + err.message);
      } finally {
        loader.restore();
      }
    }
    /* ─── EVENT LISTENERS (DECIR) ────────────────────────────── */
    ["emit-pag-dec-btn","emit-reg-dec-btn","emit-coda33-dec-btn","emit-anepc-dec-btn","emit-ocorr-dec-btn","emit-ref-dec-btn","emit-leveliv-dec-btn","emit-reg-sbaopat-btn","emit-pag-sbaopat-btn","emit-coda33-sbaopat-btn","emit-anepc-sbaopat-btn"].forEach((id,i) => {
      $(id)?.addEventListener("click", () => generateDECIRFiles(['pag_decir','reg_decir','code_a33_decir','anepc_decir','ocorr','ref','lepp','reg_sba_opat','pag_sba_opat','code_a33_sba_opat',"anepc_sba_opat"][i]));
    });
    $("emit-reg-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('reg_decir', 'pdf'));
    $("delete-dec-btn")?.addEventListener("click", clearDecirTable);
    $("save-dec-btn")?.addEventListener("click", saveDecirFull); 
    $("emit-reg-sbaopat-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('reg_sba_opat', 'pdf'));
    $("delete-sbaopat-btn")?.addEventListener("click", clearSbaOpatTable);
    $("save-sbaopat-btn")?.addEventListener("click", saveSbaOpatFull);
    $("emit-pag-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('pag_decir', 'pdf'));
    $("emit-coda33-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('code_a33_decir', 'pdf'));
    $("emit-anepc-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('anepc_decir', 'pdf'));
    $("emit-pag-sbaopat-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('pag_sba_opat', 'pdf'));
    $("emit-coda33-sbaopat-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('code_a33_sba_opat', 'pdf'));
    $("emit-anepc-sbaopat-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('anepc_sba_opat', 'pdf'));
    $("save-ocorr-btn")?.addEventListener("click", saveDecirOccurrences);
    $("emit-ocorr-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('ocorr', 'pdf'));
    $("save-ref-btn")?.addEventListener("click", saveDecirMeals);
    $("emit-ref-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('ref', 'pdf'));
    $("emit-leveliv-pdf-btn")?.addEventListener("click", () => generateDECIRFiles('lepp', 'pdf'));
    $("save-lepp-btn")?.addEventListener("click", saveLeppData);
    document.querySelectorAll(".sidebar-submenu-button, .sidebar-sub-submenu-button").forEach(btn => {
      btn.addEventListener("click", (e) => {
        if (btn.dataset.page === "decir-sca-view") {
          const container = document.getElementById("months-container-dec-view");
          if (!container) return;
          container.innerHTML = "";
          const tableContainer = document.getElementById("table-container-dec-view");
          if (tableContainer) tableContainer.innerHTML = "";
          createDecirButtonsGeneric({
            containerId: "months-container-dec-view", tableContainerId: "table-container-dec-view", yearSelectId: "year-dec-view", 
            optionsContainerId: "decir-view-options", monthNames: DECIR_MONTH_NAMES, blockedMonths: [], loadDataFunc: async (y, m) => loadDecirData(y, m + 4),
            createTableFunc: (cId, y, m, data) => createDecirViewTable(cId, y, m + 4, data)});
          return;
        }
        if (btn.getAttribute("data-access") === "Atualização de Valores") {
          e.preventDefault(); e.stopPropagation();
          openConfigDecirValuesModal();
          return;
        }
        if (btn.getAttribute("data-access") === "Configuração de Equipas") {
          e.preventDefault(); e.stopPropagation();
          openConfigDecirTeamsModal();
          return;
        }
        const cfg = PAGE_CONFIGS[btn.dataset.page];
        if (!cfg) return;
        if (cfg.init) {cfg.init(); return;}
        const clear = id => {const el = $(id); if (el) el.innerHTML = "";};
        clear(cfg.tableId);
        const opt = $(cfg.optionsId); if (opt) opt.style.display = "none";
        (cfg.extra || []).forEach(id => {
          const el = $(id);
          if (!el) return;
          if (id.startsWith("table-container")) el.innerHTML = "";
          el.style.display = "none";
        });
        document.querySelectorAll(`#${cfg.monthsId} .btn`).forEach(b => b.classList.remove("active"));
        createDecirButtonsGeneric(cfg.generic);
        loadDecirSbaOpatConfigValues();
      });
    });
    /* ─── CARD: ESTADOS DE ALERTA (DECIR) ───────────────────── */
    async function createDecirAlertStatsCard(wrapper, year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const LEVELS = [{key: "Monitorização", label: "MONITORIZAÇÃO", color: "#22c55e", bg: "#dcfce7"}, {key: "Nível I - Moderado", label: "NÍVEL I", color: "#3b82f6", bg: "#dbeafe"},
                      {key: "Nível II - Elevado", label: "NÍVEL II", color: "#eab308", bg: "#fef9c3"}, {key: "Nível III - Muito Elevado", label: "NÍVEL III", color: "#f97316", bg: "#ffedd5"},
                      {key: "Nível IV - Extremo", label: "NÍVEL IV", color: "#ef4444", bg: "#fee2e2"}];
      const data = await supabaseFetch(`decir_reg_meals?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)&select=month,alert_state`);
      const stats = {};
      MONTHS.forEach(m => { stats[m.num] = {}; LEVELS.forEach(l => {stats[m.num][l.key] = 0; });});
      data.forEach(item => {if (stats[item.month] && item.alert_state && stats[item.month][item.alert_state] !== undefined) stats[item.month][item.alert_state]++;});
      const totals = {};
      LEVELS.forEach(l => {totals[l.key] = MONTHS.reduce((sum, m) => sum + (stats[m.num][l.key] || 0), 0);});
      const totalDays = Object.values(totals).reduce((a, b) => a + b, 0);
      const totalEAE = MONTHS.reduce((sum, m) => sum + (stats[m.num]["Nível I - Moderado"] || 0) + (stats[m.num]["Nível II - Elevado"] || 0) + (stats[m.num]
                                                                    ["Nível III - Muito Elevado"] || 0) + (stats[m.num]["Nível IV - Extremo"] || 0), 0);
      const pctOut = totalDays > 0 ? ((totalDays - totalEAE) / totalDays * 100).toFixed(2) : "0.00";
      const pctInside = totalDays > 0 ? (totalEAE / totalDays * 100).toFixed(2) : "0.00";
      const styleId = "dash-alert-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;
        s.textContent = `
          .alert-card {background: rgba(0, 0, 0, 0.08); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.9); border-radius: 20px; 
                       box-shadow: 0 4px 8px rgba(0,0,0,0.25); padding: 24px; margin-bottom: 24px;}
          .alert-card-title {font-size: 16px; font-weight: 700; color: #131a69; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;}
          .alert-layout {display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;}
          .alert-table {border-radius: 10px; overflow: hidden; width: 100%; border-collapse: collapse; font-size: 14px;}
          .alert-table th {padding: 6px 8px; text-align: center; font-weight: 700; font-size: 14px; border: 1px solid #ccc; background: #131a69; color: #fff;}
          .alert-table td {font-size: 14px; padding: 6px 8px; text-align: center; border: 1px solid #ccc; font-weight: 500; color: #374151;}
          .alert-table tr:hover td {background: #f8faff;}
          .alert-month-cell {font-weight: 700; color: #131a69; text-align: left !important; padding-left: 10px !important;}
          .alert-total-row td {font-weight: 700; background: #f1f5f9; border-top: 2px solid #131a69;}
          .alert-chart-wrap {position: relative; height: 390px;}
        `;
        document.head.appendChild(s);
      }
      const card = document.createElement("div"); card.className = "alert-card";
      const cardTitle = document.createElement("div"); cardTitle.className = "alert-card-title";
      cardTitle.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ESTADOS DE ALERTAS DO SIOPS PARA DECIR`;
      card.appendChild(cardTitle);
      const layout = document.createElement("div"); layout.className = "alert-layout";
      const tableWrap = document.createElement("div");
      const table = document.createElement("table"); table.className = "alert-table";
      const thead = document.createElement("thead");
      const trh1 = document.createElement("tr");
      const thMonth = document.createElement("th"); thMonth.textContent = "Mês"; thMonth.rowSpan = 2; thMonth.style.background = "#0f1660"; trh1.appendChild(thMonth);
      const thEAE = document.createElement("th"); thEAE.textContent = "Estado de Alerta Especial (EAE)"; thEAE.colSpan = 5; thEAE.style.background = "#1e2a80"; trh1.appendChild(thEAE);
      thead.appendChild(trh1);
      const trh2 = document.createElement("tr");
      LEVELS.forEach(l => {const th = document.createElement("th"); th.textContent = l.label; th.style.background = l.color; th.style.color = "#fff"; trh2.appendChild(th);});
      thead.appendChild(trh2); table.appendChild(thead);
      const tbody = document.createElement("tbody");
      MONTHS.forEach(m => {
        const tr = document.createElement("tr");
        const tdM = document.createElement("td"); tdM.className = "alert-month-cell"; tdM.textContent = m.name; tr.appendChild(tdM);
        LEVELS.forEach(l => {const td = document.createElement("td"); const val = stats[m.num][l.key] || 0; td.textContent = val; if (val > 0) {
                             td.style.background = l.bg; td.style.color = l.color; td.style.fontWeight = "700"; } tr.appendChild(td);});
        tbody.appendChild(tr);
      });
      const trTotal = document.createElement("tr"); trTotal.className = "alert-total-row";
      const tdTLabel = document.createElement("td"); tdTLabel.className = "alert-month-cell"; tdTLabel.textContent = "Totais"; trTotal.appendChild(tdTLabel);
      LEVELS.forEach(l => {const td = document.createElement("td"); td.textContent = totals[l.key]; td.style.color = l.color; trTotal.appendChild(td);});
      tbody.appendChild(trTotal);
      const trEAE = document.createElement("tr");
      const tdEAE = document.createElement("td"); tdEAE.colSpan = 6; tdEAE.style.cssText = "background: #dbeafe; color: #1d4ed8; text-align: center; padding: 6px; font-weight: 700;";
      tdEAE.textContent = `${totalDays} Dias | ${totalEAE} Dias em EAE do SIOPS para o DECIR`; trEAE.appendChild(tdEAE); tbody.appendChild(trEAE);
      const trPct = document.createElement("tr");
      const tdOut = document.createElement("td"); tdOut.colSpan = 3; tdOut.style.cssText = "background: #fef9c3; color: #854d0e; text-align: center; padding: 6px; font-weight: 700;"; 
                                                   tdOut.textContent = `% Fora EAE: ${pctOut}%`;
      const tdInside= document.createElement("td"); tdInside.colSpan = 3; tdInside.style.cssText = "background: #dcfce7; color: #166534; text-align: center; padding: 6px; font-weight: 700;"; 
                                                     tdInside.textContent = `% Em EAE: ${pctInside}%`;
      trPct.append(tdOut, tdInside); tbody.appendChild(trPct);
      table.appendChild(tbody); tableWrap.appendChild(table); layout.appendChild(tableWrap);
      const chartWrap = document.createElement("div"); chartWrap.className = "alert-chart-wrap";
      const canvas = document.createElement("canvas"); canvas.id = `alert-chart-${Date.now()}`;
      chartWrap.appendChild(canvas); layout.appendChild(chartWrap); card.appendChild(layout); wrapper.appendChild(card);
      if (window.Chart) {
         canvas._chartInstance = new Chart(canvas, {type: "line", data: {labels: MONTHS.map(m => m.name), datasets: LEVELS.map(l => ({label: l.label, data: MONTHS.map(m => stats[m.num][l.key] || 0), 
                                                    borderColor: l.color, backgroundColor: l.color + "33", tension: 0.4, pointRadius: 4, pointHoverRadius: 6, fill: false, borderWidth: 2}))},
                                                    options: {responsive: true, maintainAspectRatio: false,
                                                    plugins: {legend: {position: "bottom", labels: {font: {size: 14}, boxWidth: 16}},
                                                    title: {display: true, text: `Estados de Alerta`, font: {size: 14}, color: "#131a69"}},
                                                    scales: {y: {beginAtZero: true, ticks: {stepSize: 1, font: {size: 10}}, grid: {color: "#ccc"}},
                                                             x: {ticks: {font: {size: 10}}, grid: {display: false}}}}});}}
    async function updateDecirAlertStatsCard(year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const LEVELS = [{key: "Monitorização", label: "MONITORIZAÇÃO", color: "#22c55e", bg: "#dcfce7"}, {key: "Nível I - Moderado", label: "NÍVEL I", color: "#3b82f6", bg: "#dbeafe"},
                      {key: "Nível II - Elevado", label: "NÍVEL II", color: "#eab308", bg: "#fef9c3"}, {key: "Nível III - Muito Elevado", label: "NÍVEL III", color: "#f97316", bg: "#ffedd5"},
                      {key: "Nível IV - Extremo", label: "NÍVEL IV", color: "#ef4444", bg: "#fee2e2"}];
      const data = await supabaseFetch(`decir_reg_meals?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)&select=month,alert_state`);
      const stats = {};
      MONTHS.forEach(m => {stats[m.num] = {}; LEVELS.forEach(l => { stats[m.num][l.key] = 0; });});
      data.forEach(item => {if (stats[item.month] && item.alert_state && stats[item.month][item.alert_state] !== undefined) stats[item.month][item.alert_state]++;});
      const totals = {};
      LEVELS.forEach(l => {totals[l.key] = MONTHS.reduce((sum, m) => sum + (stats[m.num][l.key] || 0), 0);});
      const totalDays = Object.values(totals).reduce((a, b) => a + b, 0);
      const totalEAE = MONTHS.reduce((sum, m) => sum + (stats[m.num]["Nível I - Moderado"] || 0) + (stats[m.num]["Nível II - Elevado"] || 0) +
                                     (stats[m.num]["Nível III - Muito Elevado"] || 0) + (stats[m.num]["Nível IV - Extremo"] || 0), 0);
      const pctOut = totalDays > 0 ? ((totalDays - totalEAE) / totalDays * 100).toFixed(2) : "0.00";
      const pctInside = totalDays > 0 ? (totalEAE / totalDays * 100).toFixed(2) : "0.00";
      const tbody = document.querySelector(".alert-table tbody");
      if (tbody) {
        const rows = tbody.querySelectorAll("tr:not(.alert-total-row)");
        MONTHS.forEach((m, i) => {
          const tds = rows[i]?.querySelectorAll("td:not(.alert-month-cell)");
          if (!tds) return;
          LEVELS.forEach((l, j) => {
            const val = stats[m.num][l.key] || 0;
            tds[j].textContent = val;
            tds[j].style.background = val > 0 ? l.bg : "";
            tds[j].style.color = val > 0 ? l.color : "";
            tds[j].style.fontWeight = val > 0 ? "700" : "";
          });
        });
        const totalRow = tbody.querySelector(".alert-total-row");
        if (totalRow) {
          const totalTds = totalRow.querySelectorAll("td:not(.alert-month-cell)");
          LEVELS.forEach((l, j) => {totalTds[j].textContent = totals[l.key]; totalTds[j].style.color = l.color;});
        }
        const allRows = tbody.querySelectorAll("tr");
        const eaeRow = allRows[allRows.length - 2];
        const pctRow = allRows[allRows.length - 1];
        if (eaeRow) eaeRow.querySelector("td").textContent = `${totalDays} Dias | ${totalEAE} Dias em EAE do SIOPS para o DECIR`;
        if (pctRow) {
          const pctTds = pctRow.querySelectorAll("td");
          if (pctTds[0]) pctTds[0].textContent = `% Fora EAE: ${pctOut}%`;
          if (pctTds[1]) pctTds[1].textContent = `% Em EAE: ${pctInside}%`;
        }
      }
      const canvas = document.querySelector("[id^='alert-chart-']");
      if (canvas && canvas._chartInstance) {
        canvas._chartInstance.data.datasets.forEach((ds, i) => {
          ds.data = MONTHS.map(m => stats[m.num][LEVELS[i].key] || 0);
        });
        canvas._chartInstance.update();
      }
    }    
    /* ─── CARD: LEPP ────────────────────────────────────────── */
    async function createDecirLeppStatsCard(wrapper, year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const PALETTE = [{color: "#16a34a", bg: "#dcfce7"}, {color: "#2563eb", bg: "#dbeafe"}, {color: "#dc2626", bg: "#fee2e2"}, {color: "#b91c1c", bg: "#fecaca"}, {color: "#a855f7", bg: "#f3e8ff"}, {color: "#eab308", bg: "#fef9c3"},];
      const leppData = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corp}&type=eq.lepp&active=eq.true&name=neq.VEÍCULO INOP&order=sort_order`);
      const LEPPS = (leppData || []).map((l, i) => ({
        key: l.name,
        label: l.name.replace("LEPP ", "LEPP ").replace(/^LEPP /, "LEPP "),
        color: PALETTE[i % PALETTE.length].color,
        bg: PALETTE[i % PALETTE.length].bg
      }));
      if (!LEPPS.length) return;
      const data = await supabaseFetch(`decir_reg_lepp?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)` + `&select=month,vehicle_01_lepp,vehicle_02_lepp,vehicle_03_lepp`);
      const stats = {};
      MONTHS.forEach(m => {
        stats[m.num] = {};
        LEPPS.forEach(l => { stats[m.num][l.key] = 0; });
      });
      data.forEach(item => {
        ["vehicle_01_lepp", "vehicle_02_lepp", "vehicle_03_lepp"].forEach(col => {
          const val = item[col];
          if (val && stats[item.month] && stats[item.month][val] !== undefined) {
            stats[item.month][val]++;
          }
        });
      });
      const totals = {};
      LEPPS.forEach(l => {
        totals[l.key] = MONTHS.reduce((sum, m) => sum + (stats[m.num][l.key] || 0), 0);
      });
      const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
      const pcts = {};
      LEPPS.forEach(l => {
        pcts[l.key] = grandTotal > 0 ? (totals[l.key] / grandTotal * 100).toFixed(2) : "0.00";
      });
      const styleId = "dash-lepp-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;
        s.textContent = `
          .lepp-card {background: rgba(0,0,0,0.10); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.9); border-radius: 20px;
                      box-shadow: 0 4px 8px rgba(0,0,0,0.25); padding: 24px; margin-bottom: 24px;}
          .lepp-card-title {font-size: 16px; font-weight: 700; color: #131a69; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;}
          .lepp-layout {display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;}
          .lepp-stats-table {border-radius: 10px; overflow: hidden; width: 100%; border-collapse: collapse; font-size: 13px;}
          .lepp-stats-table th {padding: 6px 8px; text-align: center; font-weight: 700; font-size: 13px; border: 1px solid #ccc; background: #131a69; color: #fff;}
          .lepp-stats-table td {padding: 6px 8px; text-align: center; border: 1px solid #ccc; font-weight: 500; color: #374151;}
          .lepp-stats-table tr:hover td {background: #f8faff;}
          .lepp-month-cell {font-weight: 700; color: #131a69; text-align: left !important; padding-left: 10px !important;}
          .lepp-total-row td {font-weight: 700; background: #f1f5f9; border-top: 2px solid #131a69;}
          .lepp-chart-wrap {position: relative; height: 390px;}
        `;
        document.head.appendChild(s);
      }
      const card = document.createElement("div"); card.className = "lepp-card";
      const cardTitle = document.createElement("div"); cardTitle.className = "lepp-card-title";
      cardTitle.innerHTML = `<i class="fa-solid fa-fire"></i> LOCAIS ESTRATÉGICOS DE PRÉ-POSICIONAMENTO`; card.appendChild(cardTitle);
      const layout = document.createElement("div"); layout.className = "lepp-layout";
      const tableWrap = document.createElement("div");
      const table = document.createElement("table"); table.className = "lepp-stats-table";
      const thead = document.createElement("thead");
      const trh1 = document.createElement("tr");
      const thMonth = document.createElement("th"); thMonth.textContent = "Mês"; thMonth.rowSpan = 2; thMonth.style.background = "#0f1660"; trh1.appendChild(thMonth);
      const thLepp = document.createElement("th"); thLepp.textContent = "Turnos por LEPP"; thLepp.colSpan = LEPPS.length; thLepp.style.background = "#1e2a80"; trh1.appendChild(thLepp);
      thead.appendChild(trh1);
      const trh2 = document.createElement("tr");
      LEPPS.forEach(l => {
        const th = document.createElement("th");
        th.textContent = l.label;
        th.style.background = l.color;
        th.style.color = "#fff";
        th.style.fontSize = "11px";
        trh2.appendChild(th);
      });
      thead.appendChild(trh2);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      MONTHS.forEach(m => {
        const tr = document.createElement("tr");
        const tdM = document.createElement("td"); tdM.className = "lepp-month-cell"; tdM.textContent = m.name; tr.appendChild(tdM);
        LEPPS.forEach(l => {
          const td = document.createElement("td");
          const val = stats[m.num][l.key] || 0;
          td.textContent = val;
          if (val > 0) { td.style.background = l.bg; td.style.color = l.color; td.style.fontWeight = "700"; }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      const trTotal = document.createElement("tr"); trTotal.className = "lepp-total-row";
      const tdTL = document.createElement("td"); tdTL.className = "lepp-month-cell"; tdTL.textContent = "Totais"; trTotal.appendChild(tdTL);
      LEPPS.forEach(l => {
        const td = document.createElement("td");
        td.textContent = totals[l.key];
        td.style.color = l.color;
        trTotal.appendChild(td);
      });
      tbody.appendChild(trTotal);
      const trGrand = document.createElement("tr");
      const tdGrand = document.createElement("td");
      tdGrand.colSpan = LEPPS.length + 1;
      tdGrand.style.cssText = "background: #dbeafe; color: #1d4ed8; text-align: center; padding: 6px; font-weight: 700;";
      tdGrand.textContent = `${grandTotal} Turnos | ${grandTotal * 12} Horas`;
      trGrand.appendChild(tdGrand);
      tbody.appendChild(trGrand);
      const trPct = document.createElement("tr");
      const tdPctLabel = document.createElement("td");
      tdPctLabel.style.cssText = "background: #f1f5f9; color: #131a69; text-align: left; padding: 6px; padding-left: 10px; font-weight: 700;";
      tdPctLabel.textContent = "% por LEPP";
      trPct.appendChild(tdPctLabel);
      LEPPS.forEach(l => {
        const td = document.createElement("td");
        td.style.cssText = `background: ${l.bg}; color: ${l.color}; text-align: center; padding: 6px; font-weight: 700; font-size: 11px;`;
        td.textContent = `${l.label.replace("LEPP ", "")}: ${pcts[l.key]}%`;
        trPct.appendChild(td);
      });
      tbody.appendChild(trPct);
      table.appendChild(tbody);
      tableWrap.appendChild(table);
      layout.appendChild(tableWrap);
      const chartWrap = document.createElement("div"); chartWrap.className = "lepp-chart-wrap";
      const canvas = document.createElement("canvas"); canvas.id = `lepp-chart-${Date.now()}`;
      chartWrap.appendChild(canvas);
      layout.appendChild(chartWrap);
      card.appendChild(layout);
      wrapper.appendChild(card);
      if (window.Chart) {canvas._chartInstance = new Chart(canvas, {type: "line", data: {labels: MONTHS.map(m => m.name), datasets: LEPPS.map(l => ({label: l.label, data: MONTHS.map(m => stats[m.num][l.key] || 0), 
                                                                    borderColor: l.color, backgroundColor: l.color + "33", tension: 0.4, pointRadius: 4, pointHoverRadius: 6, fill: false, borderWidth: 2}))},
                                                                    options: {responsive: true, maintainAspectRatio: false,
                                                                    plugins: {legend: {position: "bottom", labels: {font: {size: 12}, boxWidth: 16}}, 
                                                                    title: {display: true, text: "Turnos em LEPP", font: {size: 14}, color: "#131a69"}},
                                                                    scales: {y: {beginAtZero: true, ticks: {font: {size: 10}}, grid: {color: "#ccc"}},
                                                                             x: {ticks: {font: {size: 10}}, grid: {display: false}}}}});}}
    async function updateDecirLeppStatsCard(year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const PALETTE = [{color: "#16a34a", bg: "#dcfce7"}, {color: "#2563eb", bg: "#dbeafe"}, {color: "#dc2626", bg: "#fee2e2"}, {color: "#b91c1c", bg: "#fecaca"}, {color: "#a855f7", bg: "#f3e8ff"}, {color: "#eab308", bg: "#fef9c3"},];
      const leppData = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corp}&type=eq.lepp&active=eq.true&name=neq.VEÍCULO INOP&order=sort_order`);
      const LEPPS = (leppData || []).map((l, i) => ({
        key: l.name,
        label: l.name,
        color: PALETTE[i % PALETTE.length].color,
        bg: PALETTE[i % PALETTE.length].bg
      }));
      if (!LEPPS.length) return;
      const data = await supabaseFetch(`decir_reg_lepp?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)` + `&select=month,vehicle_01_lepp,vehicle_02_lepp,vehicle_03_lepp`);
      const stats = {};
      MONTHS.forEach(m => {
        stats[m.num] = {};
        LEPPS.forEach(l => { stats[m.num][l.key] = 0; });
      });
      data.forEach(item => {
        ["vehicle_01_lepp", "vehicle_02_lepp", "vehicle_03_lepp"].forEach(col => {
          const val = item[col];
          if (val && stats[item.month] && stats[item.month][val] !== undefined) stats[item.month][val]++;
        });
      });
      const totals = {};
      LEPPS.forEach(l => {
        totals[l.key] = MONTHS.reduce((sum, m) => sum + (stats[m.num][l.key] || 0), 0);
      });
      const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
      const pcts = {};
      LEPPS.forEach(l => {
        pcts[l.key] = grandTotal > 0 ? (totals[l.key] / grandTotal * 100).toFixed(2) : "0.00";
      });
      const tbody = document.querySelector(".lepp-stats-table tbody");
      if (tbody) {
        const rows = tbody.querySelectorAll("tr:not(.lepp-total-row)");
        MONTHS.forEach((m, i) => {
          const tds = rows[i]?.querySelectorAll("td:not(.lepp-month-cell)");
          if (!tds) return;
          LEPPS.forEach((l, j) => {
            if (!tds[j]) return;
            const val = stats[m.num][l.key] || 0;
            tds[j].textContent = val;
            tds[j].style.background = val > 0 ? l.bg : "";
            tds[j].style.color = val > 0 ? l.color : "";
            tds[j].style.fontWeight = val > 0 ? "700" : "";
          });
        });
        const totalRow = tbody.querySelector(".lepp-total-row");
        if (totalRow) {
          const totalTds = totalRow.querySelectorAll("td:not(.lepp-month-cell)");
          LEPPS.forEach((l, j) => { if (totalTds[j]) { totalTds[j].textContent = totals[l.key]; totalTds[j].style.color = l.color; } });
        }
        const allRows = tbody.querySelectorAll("tr");
        const grandRow = allRows[allRows.length - 2];
        const pctRow = allRows[allRows.length - 1];
        if (grandRow) grandRow.querySelector("td").textContent = `${grandTotal} Turnos | ${grandTotal * 12} Horas`;
        if (pctRow) {
          const pctTds = pctRow.querySelectorAll("td:not(:first-child)");
          LEPPS.forEach((l, j) => {
            if (pctTds[j]) pctTds[j].textContent = `${l.label.replace("LEPP ", "")}: ${pcts[l.key]}%`;
          });
        }
      }
      const canvas = document.querySelector("[id^='lepp-chart-']");
      if (canvas && canvas._chartInstance) {
        canvas._chartInstance.data.datasets = LEPPS.map(l => ({
          label: l.label,
          data: MONTHS.map(m => stats[m.num][l.key] || 0),
          borderColor: l.color,
          backgroundColor: l.color + "33",
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: false,
          borderWidth: 2
        }));
        canvas._chartInstance.update();
      }
    } 
    /* ─── CARD: OCORRÊNCIAS (DECIR) ─────────────────────────── */    
    async function createDecirOcorrStatsCard(wrapper, year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const data = await supabaseFetch(`decir_reg_ocorr?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)&select=month,acting`);
      const stats = {};
      MONTHS.forEach(m => { stats[m.num] = {total: 0, with: 0, without: 0};});
      data.forEach(item => {if (!stats[item.month]) return; stats[item.month].total++; if (item.acting === true) stats[item.month].with++; if (item.acting === false) stats[item.month].without++;});
      const totals = {total: 0, with: 0, without: 0};
      MONTHS.forEach(m => {totals.total += stats[m.num].total; totals.with += stats[m.num].with; totals.without += stats[m.num].without;});
      const pctWith = totals.total > 0 ? (totals.with / totals.total * 100).toFixed(2) : "0.00";
      const pctWithOut = totals.total > 0 ? (totals.without / totals.total * 100).toFixed(2) : "0.00";
      const styleId = "dash-ocorr-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;        
        s.textContent = `
          .ocorr-stats-card {background: rgba(0, 0, 0, 0.10); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.9); border-radius: 20px; 
                             box-shadow: 0 4px 8px rgba(0,0,0,0.25); padding: 24px; margin-bottom: 24px;}
          .ocorr-stats-title {font-size: 16px; font-weight: 700; color: #131a69; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;}
          .ocorr-stats-layout {display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;}
          .ocorr-stats-table {border-radius: 10px; overflow: hidden; width: 100%; border-collapse: collapse; font-size: 14px;}
          .ocorr-stats-table th {padding: 6px 8px; text-align: center; font-weight: 700; font-size: 14px; border: 1px solid #ccc; background: #131a69; color: #fff;}
          .ocorr-stats-table td {padding: 6px 8px; text-align: center; border: 1px solid #ccc; font-weight: 500; color: #374151;}
          .ocorr-stats-table tr:hover td {background: #f8faff;}
          .ocorr-month-cell {font-weight: 700; color: #131a69; text-align: left !important; padding-left: 10px !important;}
          .ocorr-total-row td {font-weight: 700; background: #f1f5f9; border-top: 2px solid #131a69;}
          .ocorr-chart-wrap {position: relative; height: 360px;}
        `;
        document.head.appendChild(s);
      }
      const card = document.createElement("div"); card.className = "ocorr-stats-card";
      const cardTitle = document.createElement("div"); cardTitle.className = "ocorr-stats-title";
      cardTitle.innerHTML = `<i class="fa-solid fa-bolt"></i> ATIVAÇÕES PARA OCORRÊNCIAS`; card.appendChild(cardTitle);
      const layout = document.createElement("div"); layout.className = "ocorr-stats-layout";
      const tableWrap = document.createElement("div");
      const table = document.createElement("table"); table.className = "ocorr-stats-table";
      const thead = document.createElement("thead");
      const trh1 = document.createElement("tr");
      const thMonth = document.createElement("th"); thMonth.textContent = "Mês"; thMonth.rowSpan = 2; thMonth.style.background = "#0f1660"; trh1.appendChild(thMonth);
      const thAtiv = document.createElement("th"); thAtiv.textContent = "Ativações para Ocorrências (Âmbito DECIR)"; thAtiv.colSpan = 3; thAtiv.style.background = "#1e2a80"; trh1.appendChild(thAtiv);
      thead.appendChild(trh1);
      const trh2 = document.createElement("tr");
      [{label:"Total", color:"#eab308"}, {label:"Com Atuação", color:"#22c55e"}, {label:"Sem Atuação", color:"#ef4444"}].forEach(h => {
        const th = document.createElement("th"); th.textContent = h.label; th.style.background = h.color; th.style.color = "#fff"; trh2.appendChild(th);});
      thead.appendChild(trh2); table.appendChild(thead);
      const tbody = document.createElement("tbody");
      MONTHS.forEach(m => {
        const tr = document.createElement("tr");
        const tdM = document.createElement("td"); tdM.className = "ocorr-month-cell"; tdM.textContent = m.name; tr.appendChild(tdM);
        [{val: stats[m.num].total, bg: "#fef9c3", color: "#854d0e"}, {val: stats[m.num].with, bg: "#dcfce7", color: "#166534"}, {val: stats[m.num].without, bg: "#fee2e2", color: "#991b1b"}]
          .forEach(v => {const td = document.createElement("td"); td.textContent = v.val; if (v.val > 0) {td.style.background = v.bg; td.style.color = v.color; td.style.fontWeight = "700";}
                         tr.appendChild(td);});
        tbody.appendChild(tr);
      });
      const trTotal = document.createElement("tr"); trTotal.className = "ocorr-total-row";
      const tdTL = document.createElement("td");
      tdTL.className = "ocorr-month-cell"; tdTL.textContent = "Totais:"; tdTL.rowSpan = 2; tdTL.style.cssText = "font-weight: 700; background: #f1f5f9; color:#131a69; padding-left: 10px; vertical-align: middle;";
      trTotal.appendChild(tdTL);
      const tdTotalAtiv = document.createElement("td");
      tdTotalAtiv.textContent = `${totals.total} Ativações`; tdTotalAtiv.rowSpan = 2; tdTotalAtiv.style.cssText = "color: #854d0e; font-weight: 700; background: #fef9c3; text-align: center; vertical-align: middle;";
      trTotal.appendChild(tdTotalAtiv);
      const tdWith = document.createElement("td");
      tdWith.textContent = totals.with; tdWith.style.cssText = "color: #166534; font-weight: 700; background: #dcfce7; text-align: center;";
      trTotal.appendChild(tdWith);
      const tdWithOut = document.createElement("td");
      tdWithOut.textContent = totals.without; tdWithOut.style.cssText = "color: #991b1b; font-weight: 700; background: #fee2e2; text-align: center;";
      trTotal.appendChild(tdWithOut);
      tbody.appendChild(trTotal);
      const trPct = document.createElement("tr");
      const tdPctWith = document.createElement("td"); tdPctWith.style.cssText = "background: #dcfce7; color: #166534; text-align: center; padding: 6px; font-size: 14px; border: 1px solid #ccc; font-weight:700;";
                                                      tdPctWith.textContent = `% Com Atuação: ${pctWith}%`; trPct.appendChild(tdPctWith);
      const tdPctWithOut = document.createElement("td"); tdPctWithOut.style.cssText = "background: #fee2e2; color: #991b1b; text-align: center; padding: 6px; font-size: 14px; border: 1px solid #ccc; font-weight:700;"; 
                                                     tdPctWithOut.textContent = `% Sem Atuação: ${pctWithOut}%`; trPct.appendChild(tdPctWithOut);
      tbody.appendChild(trPct); table.appendChild(tbody); tableWrap.appendChild(table); layout.appendChild(tableWrap);
      const chartWrap = document.createElement("div"); chartWrap.className = "ocorr-chart-wrap";
      const canvas = document.createElement("canvas"); canvas.id = `ocorr-chart-${Date.now()}`;
      chartWrap.appendChild(canvas); layout.appendChild(chartWrap); card.appendChild(layout); wrapper.appendChild(card);
      if (window.Chart) {
        canvas._chartInstance = new Chart(canvas, {type: "line", data: {labels: MONTHS.map(m => m.name), datasets: [
          {label: "Ativações", data: MONTHS.map(m => stats[m.num].total), borderColor: "#eab308", backgroundColor: "#eab30833", tension: 0.4, pointRadius: 4, fill: false, borderWidth: 2},
          {label: "Com Atuação", data: MONTHS.map(m => stats[m.num].with), borderColor: "#22c55e", backgroundColor: "#22c55e33", tension: 0.4, pointRadius: 4, fill: false, borderWidth: 2},
          {label: "Sem Atuação", data: MONTHS.map(m => stats[m.num].without), borderColor: "#ef4444", backgroundColor: "#ef444433", tension: 0.4, pointRadius: 4, fill: false, borderWidth: 2}]},
                                                   options: {responsive: true, maintainAspectRatio: false, 
                                                   plugins: {legend: {position: "bottom", labels: {font: {size: 14}, boxWidth: 16}},
                                                   title: {display: true, text: `Ativações`, font: {size: 14}, color: "#131a69"}},
                                                   scales: {y: {beginAtZero: true, ticks: {font: {size: 10}}, grid: {color: "#ccc"}},
                                                            x: {ticks: {font: {size: 10}}, grid: {display: false}}}}});}}
    async function updateDecirOcorrStatsCard(year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const data = await supabaseFetch(`decir_reg_ocorr?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)&select=month,acting`);
      const stats = {};
      MONTHS.forEach(m => {stats[m.num] = {total: 0, with: 0, without: 0};});
      data.forEach(item => {if (!stats[item.month]) return; stats[item.month].total++; if (item.acting === true) stats[item.month].with++; if (item.acting === false) stats[item.month].without++;});
      const totals = {total: 0, with: 0, without: 0};
      MONTHS.forEach(m => {totals.total += stats[m.num].total; totals.with += stats[m.num].with; totals.without += stats[m.num].without;});
      const pctWith = totals.total > 0 ? (totals.with / totals.total * 100).toFixed(2) : "0.00";
      const pctWithOut = totals.total > 0 ? (totals.without / totals.total * 100).toFixed(2) : "0.00";
      const tbody = document.querySelector(".ocorr-stats-table tbody");
      if (tbody) {
        const rows = tbody.querySelectorAll("tr:not(.ocorr-total-row)");
        MONTHS.forEach((m, i) => {
          const tds = rows[i]?.querySelectorAll("td:not(.ocorr-month-cell)");
          if (!tds) return;
          [{val: stats[m.num].total, bg: "#fef9c3", color: "#854d0e"}, {val: stats[m.num].with, bg: "#dcfce7", color: "#166534"}, {val: stats[m.num].without, bg: "#fee2e2", color: "#991b1b"}]
            .forEach((v, j) => {
            tds[j].textContent = v.val;
            tds[j].style.background = v.val > 0 ? v.bg : "";
            tds[j].style.color = v.val > 0 ? v.color : "";
            tds[j].style.fontWeight = v.val > 0 ? "700" : "";
          });
        });
        const totalRow = tbody.querySelector(".ocorr-total-row");
        if (totalRow) {
          const tds = totalRow.querySelectorAll("td");
          if (tds[1]) tds[1].textContent = `${totals.total} Ativações`;
          if (tds[2]) tds[2].textContent = totals.with;
          if (tds[3]) tds[3].textContent = totals.without;
        }
        const allRows = tbody.querySelectorAll("tr");
        const pctRow = allRows[allRows.length - 1];
        if (pctRow) {
          const pctTds = pctRow.querySelectorAll("td");
          if (pctTds[0]) pctTds[0].textContent = `% Com Atuação: ${pctWith}%`;
          if (pctTds[1]) pctTds[1].textContent = `% Sem Atuação: ${pctWithOut}%`;
        }
      }
      const canvas = document.querySelector("[id^='ocorr-chart-']");
      if (canvas && canvas._chartInstance) {
        canvas._chartInstance.data.datasets[0].data = MONTHS.map(m => stats[m.num].total);
        canvas._chartInstance.data.datasets[1].data = MONTHS.map(m => stats[m.num].with);
        canvas._chartInstance.data.datasets[2].data = MONTHS.map(m => stats[m.num].without);
        canvas._chartInstance.update();
      }
    }
    /* ─── CARD: REFEIÇÕES (DECIR) ───────────────────────────── */
    async function createDecirMealsStatsCard(wrapper, year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const PALETTE = [{color: "#3b82f6", bg: "#dbeafe"}, {color: "#22c55e", bg: "#dcfce7"}, {color: "#f97316", bg: "#ffedd5"}, {color: "#a855f7", bg: "#f3e8ff"}, {color: "#ef4444", bg: "#fee2e2"}, {color: "#eab308", bg: "#fef9c3"},];
      const restData = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corp}&type=eq.restaurant&active=eq.true&order=sort_order`);
      const RESTAURANTS = (restData || []).map((r, i) => ({
        key: r.name,
        label: r.name,
        color: PALETTE[i % PALETTE.length].color,
        bg: PALETTE[i % PALETTE.length].bg
      }));
      if (!RESTAURANTS.length) return;
      const data = await supabaseFetch(`decir_reg_meals?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)&select=month,restaurant,meal_efet`);
      const stats = {};
      MONTHS.forEach(m => {stats[m.num] = {}; RESTAURANTS.forEach(r => {stats[m.num][r.key] = 0;});});
      data.forEach(item => {if (stats[item.month] && item.restaurant && stats[item.month][item.restaurant] !== undefined) stats[item.month][item.restaurant] += parseInt(item.meal_efet) || 0;});
      const totals = {};
      RESTAURANTS.forEach(r => {totals[r.key] = MONTHS.reduce((sum, m) => sum + (stats[m.num][r.key] || 0), 0);});
      const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
      const pcts = {};
      RESTAURANTS.forEach(r => {pcts[r.key] = grandTotal > 0 ? (totals[r.key] / grandTotal * 100).toFixed(2) : "0.00";});
      const styleId = "dash-meals-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;
        s.textContent = `
          .meals-card {background: rgba(0, 0, 0, 0.10); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.9); border-radius: 20px; 
                       box-shadow: 0 4px 8px rgba(0,0,0,0.25); padding: 24px; margin-bottom: 24px;}
          .meals-card-title {font-size: 16px; font-weight: 700; color: #131a69; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;}
          .meals-layout {display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;}
          .meals-table {border-radius: 10px; overflow: hidden;width: 100%; border-collapse: collapse; font-size: 14px;}
          .meals-table th {padding: 6px 8px; text-align: center; font-weight: 700; font-size: 14px; border: 1px solid #ccc; background: #131a69; color: #fff;}
          .meals-table td {padding: 6px 8px; text-align: center; border: 1px solid #ccc; font-weight: 500; color: #374151;}
          .meals-table tr:hover td {background: #f8faff;}
          .meals-month-cell {font-weight: 700; color: #131a69; text-align: left !important; padding-left: 10px !important;}
          .meals-total-row td {font-weight: 700; background: #f1f5f9; border-top: 2px solid #131a69;}
          .meals-chart-wrap {position: relative; height: 390px;}
        `;
        document.head.appendChild(s);
      }
      const card = document.createElement("div"); card.className = "meals-card";
      const cardTitle = document.createElement("div"); cardTitle.className = "meals-card-title";
      cardTitle.innerHTML = `<i class="fa-solid fa-utensils"></i> REFEIÇÕES SERVIDAS`; card.appendChild(cardTitle);
      const layout = document.createElement("div"); layout.className = "meals-layout";
      const tableWrap = document.createElement("div");
      const table = document.createElement("table"); table.className = "meals-table";
      const thead = document.createElement("thead");
      const trh1 = document.createElement("tr");
      const thMonth = document.createElement("th"); thMonth.textContent = "Mês"; thMonth.rowSpan = 2; thMonth.style.background = "#0f1660"; trh1.appendChild(thMonth);
      const thRest = document.createElement("th"); thRest.textContent = "Refeições Servidas por Restaurante"; thRest.colSpan = RESTAURANTS.length; thRest.style.background = "#1e2a80"; trh1.appendChild(thRest);
      thead.appendChild(trh1);
      const trh2 = document.createElement("tr");
      RESTAURANTS.forEach(r => {const th = document.createElement("th"); th.textContent = r.label; th.style.background = r.color; th.style.color = "#fff"; trh2.appendChild(th);});
      thead.appendChild(trh2); table.appendChild(thead);
      const tbody = document.createElement("tbody");
      MONTHS.forEach(m => {
        const tr = document.createElement("tr");
        const tdM = document.createElement("td"); tdM.className = "meals-month-cell"; tdM.textContent = m.name; tr.appendChild(tdM);
        RESTAURANTS.forEach(r => {const td = document.createElement("td"); const val = stats[m.num][r.key] || 0; td.textContent = val; if (val > 0) {
                                 td.style.background = r.bg; td.style.color = r.color; td.style.fontWeight = "700"; } tr.appendChild(td);}); tbody.appendChild(tr);
      });
      const trTotal = document.createElement("tr"); trTotal.className = "meals-total-row";
      const tdTL = document.createElement("td"); tdTL.className = "meals-month-cell"; tdTL.textContent = "Totais"; trTotal.appendChild(tdTL);
      RESTAURANTS.forEach(r => {const td = document.createElement("td"); td.textContent = totals[r.key]; td.style.color = r.color; trTotal.appendChild(td);});
      tbody.appendChild(trTotal);
      const trGrand = document.createElement("tr");
      const tdGrand = document.createElement("td"); tdGrand.colSpan = RESTAURANTS.length + 1; tdGrand.style.cssText = "background: #dbeafe; color: #1d4ed8; text-align: center; padding: 6px; font-weight: 700;";
                                                    tdGrand.textContent = `${grandTotal} Refeições`; trGrand.appendChild(tdGrand); tbody.appendChild(trGrand);
      const trPct = document.createElement("tr");
      const tdPctLabel = document.createElement("td"); tdPctLabel.style.cssText = "background: #f1f5f9; color: #131a69; text-align: left; padding: 6px; padding-left: 10px; font-weight: 700;"; 
                                                       tdPctLabel.textContent = "% por Rest."; trPct.appendChild(tdPctLabel);
      RESTAURANTS.forEach(r => {const td = document.createElement("td"); td.style.cssText = `background: ${r.bg}; color: ${r.color}; text-align: center; padding: 6px; font-weight: 700;`;
                                                                         td.textContent = `% ${r.label}: ${pcts[r.key]}%`; trPct.appendChild(td);});
      tbody.appendChild(trPct); table.appendChild(tbody); tableWrap.appendChild(table); layout.appendChild(tableWrap);
      const chartWrap = document.createElement("div"); chartWrap.className = "meals-chart-wrap";
      const canvas = document.createElement("canvas"); canvas.id = `meals-chart-${Date.now()}`;
      chartWrap.appendChild(canvas); layout.appendChild(chartWrap); card.appendChild(layout); wrapper.appendChild(card);
      if (window.Chart) {
        canvas._chartInstance = new Chart(canvas, {type: "line", data: {labels: MONTHS.map(m => m.name), datasets: RESTAURANTS.map(r => ({label: r.label, data: MONTHS.map(m => stats[m.num][r.key] || 0), 
                                                   borderColor: r.color, backgroundColor: r.color + "33", tension: 0.4, pointRadius: 4, pointHoverRadius: 6, fill: false, borderWidth: 2}))},
                                                   options: {responsive: true, maintainAspectRatio: false,
                                                   plugins: {legend: {position: "bottom", labels: {font: {size: 14}, boxWidth: 16}},
                                                   title: {display: true, text: `Refeições Servidas`, font: {size: 14}, color: "#131a69"}},
                                                   scales: {y: {beginAtZero: true, ticks: {font: {size: 10}}, grid: {color: "#ccc"}},
                                                            x: {ticks: {font: {size: 10}}, grid: {display: false}}}}});}
    }
    async function updateDecirMealsStatsCard(year) {
      const corp = getCorpId();
      const MONTHS = [{name: "MAIO", num: "05"}, {name: "JUNHO", num: "06"}, {name: "JULHO", num: "07"}, {name: "AGOSTO", num: "08"}, {name: "SETEMBRO", num: "09"}, {name: "OUTUBRO", num: "10"}];
      const PALETTE = [{color: "#3b82f6", bg: "#dbeafe"}, {color: "#22c55e", bg: "#dcfce7"}, {color: "#f97316", bg: "#ffedd5"}, {color: "#a855f7", bg: "#f3e8ff"}, {color: "#ef4444", bg: "#fee2e2"}, {color: "#eab308", bg: "#fef9c3"},];
      const restData = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corp}&type=eq.restaurant&active=eq.true&order=sort_order`);
      const RESTAURANTS = (restData || []).map((r, i) => ({
        key: r.name,
        label: r.name,
        color: PALETTE[i % PALETTE.length].color,
        bg: PALETTE[i % PALETTE.length].bg
      }));
      if (!RESTAURANTS.length) return;
      const data = await supabaseFetch(`decir_reg_meals?corp_oper_nr=eq.${corp}&year=eq.${year}&month=in.(05,06,07,08,09,10)&select=month,restaurant,meal_efet`);
      const stats = {};
      MONTHS.forEach(m => {stats[m.num] = {}; RESTAURANTS.forEach(r => {stats[m.num][r.key] = 0;});});
      data.forEach(item => {if (stats[item.month] && item.restaurant && stats[item.month][item.restaurant] !== undefined) stats[item.month][item.restaurant] += parseInt(item.meal_efet) || 0;});
      const totals = {};
      RESTAURANTS.forEach(r => {totals[r.key] = MONTHS.reduce((sum, m) => sum + (stats[m.num][r.key] || 0), 0);});
      const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
      const pcts = {};
      RESTAURANTS.forEach(r => {pcts[r.key] = grandTotal > 0 ? (totals[r.key] / grandTotal * 100).toFixed(2) : "0.00";});
      const tbody = document.querySelector(".meals-table tbody");
      if (tbody) {
        const rows = Array.from(tbody.querySelectorAll("tr"));
        MONTHS.forEach((m, i) => {
          const tds = rows[i]?.querySelectorAll("td:not(.meals-month-cell)");
          if (!tds) return;
          RESTAURANTS.forEach((r, j) => {
            if (!tds[j]) return;
            const val = stats[m.num][r.key] || 0;
            tds[j].textContent = val;
            tds[j].style.background = val > 0 ? r.bg : "";
            tds[j].style.color = val > 0 ? r.color : "";
            tds[j].style.fontWeight = val > 0 ? "700" : "";
          });
        });
        const totalRow = tbody.querySelector(".meals-total-row");
        if (totalRow) {
          const totalTds = totalRow.querySelectorAll("td:not(.meals-month-cell)");
          RESTAURANTS.forEach((r, j) => {if (totalTds[j]) {totalTds[j].textContent = totals[r.key]; totalTds[j].style.color = r.color;}});
        }
        const allRows = Array.from(tbody.querySelectorAll("tr"));
        const grandRow = allRows[allRows.length - 2];
        const pctRow = allRows[allRows.length - 1];
        if (grandRow) grandRow.querySelector("td").textContent = `${grandTotal} Refeições`;
        if (pctRow) {
          const pctTds = pctRow.querySelectorAll("td:not(:first-child)");
          RESTAURANTS.forEach((r, j) => {if (pctTds[j]) pctTds[j].textContent = `% ${r.label}: ${pcts[r.key]}%`;});
        }
      }
      const canvas = document.querySelector("[id^='meals-chart-']");
      if (canvas && canvas._chartInstance) {
        canvas._chartInstance.data.datasets = RESTAURANTS.map(r => ({
          label: r.label,
          data: MONTHS.map(m => stats[m.num][r.key] || 0),
          borderColor: r.color,
          backgroundColor: r.color + "33",
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: false,
          borderWidth: 2
        }));
        canvas._chartInstance.update();
      }
    }
    /* ─── CARD: PODIUM (DECIR) ──────────────────────────────── */
    async function fetchAllRows(query, order = "n_int,month,day,shift", pageSize = 1000) {
      const all = [];
      for (let from = 0; ; from += pageSize) {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/${query}&order=${order}&limit=${pageSize}&offset=${from}`,
          {headers: getSupabaseHeaders()}
        );
        if (!res.ok) throw new Error(await res.text());
        const page = await res.json();
        all.push(...page);
        if (page.length < pageSize) break;
      }
      return all;
    }
    async function decirLoadPhoto(imgEl, photoUrl) {
      if (!imgEl || !photoUrl) return;
      if (/^https?:\/\//i.test(photoUrl)) { imgEl.src = photoUrl; return; }
      try {
        const h = {...getSupabaseHeaders()}; delete h["Content-Type"];
        const res = await fetch(`${SUPABASE_URL}/storage/v1/object/authenticated/elem-photos/${photoUrl}`, {headers: h});
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const url = URL.createObjectURL(await res.blob());
        imgEl.onload = () => URL.revokeObjectURL(url);
        imgEl.src = url;
      } catch (e) {
        if (typeof imgEl.onerror === "function") imgEl.onerror();
      }
    }
    async function createDecirPodiumCard(year) {
      const container = document.getElementById("decir-podium-container");
      if (!container) return;
      container.innerHTML = "";
      document.querySelectorAll(".alert-card, .lepp-card, .ocorr-stats-card, .meals-card, .dash-header").forEach(c => {
        if (c.style.display !== "none") return;
        c.style.opacity = "0";
        c.style.display = "";
        requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = "opacity 1s ease"; c.style.opacity = "1"; }));
      });
      if (!document.getElementById("podium-style")) {
        const style = document.createElement("style");
        style.id = "podium-style";
        style.textContent = `
          .podium-section-title {font-size: 20px; font-weight: 700; color: #131a69; margin-bottom: 20px; display: flex; align-items: center; justify-content: center; gap: 8px;}
          .podium-grid {display: flex; gap: 16px; align-items: flex-end; justify-content: center; flex-wrap: wrap; margin-bottom: 40px;}
          .podium-card {backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); background: rgba(255,255,255,0.7); border: 1px solid rgba(255,255,255,0.9); border-radius: 20px; 
                        box-shadow: 0 8px 32px rgba(99,102,241,0.1),0 2px 8px rgba(0,0,0,0.06); padding: 24px 20px 20px; text-align: center; width: 200px; position: relative; opacity: 0; pointer-events: none;}
          .podium-card.revealed {opacity: 1; pointer-events: all;}
          .podium-card.rank-1 {width: 250px; background: linear-gradient(135deg, rgba(251,191,36,0.38), rgba(253,224,71,0.22) 50%, rgba(245,158,11,0.30)); border: 1px solid rgba(251,191,36,0.55);
                               box-shadow: 0 6px 24px rgba(251,191,36,0.30), 0 1px 4px rgba(0,0,0,0.04); order: 2;}
          .podium-card.rank-2 {width: 220px; background: linear-gradient(135deg, rgba(156,163,175,0.2), rgba(209,213,219,0.1)); border-color: rgba(156,163,175,0.15); 
                               box-shadow: 0 4px 16px rgba(156,163,175,0.05), 0 1px 4px rgba(0,0,0,0.02); order: 1;}
          .podium-card.rank-3 {background: linear-gradient(135deg, rgba(180,83,9,0.15), rgba(217,119,6,0.08)); border-color: rgba(180,83,9,0.15); 
                               box-shadow: 0 4px 16px rgba(180,83,9,0.05), 0 1px 4px rgba(0,0,0,0.02); order: 3;}
          .podium-card.rank-3.revealed {animation: podiumReveal 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards;}
          .podium-card.rank-2.revealed {animation: podiumReveal 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards;}
          .podium-card.rank-1.revealed {animation: podiumReveal 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards;}
          .podium-card.rank-1.winner {animation: podiumPulse 1s ease-in-out infinite, podiumWave 3s ease-in-out 1s infinite;}
          .podium-badge {position: absolute; top: -14px; left: 50%; transform: translateX(-50%); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; 
                         justify-content: center; font-size: 15px; font-weight: 900; border: 2px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.12);}
          .rank-1 .podium-badge {background: linear-gradient(135deg,#f59e0b,#fbbf24); color: #fff;}
          .rank-2 .podium-badge {background: linear-gradient(135deg,#9ca3af,#d1d5db); color: #fff;}
          .rank-3 .podium-badge {background: linear-gradient(135deg,#b45309,#d97706); color: #fff;}
          .podium-photo {width: 80px; height: 80px; border-radius: 50%; object-fit:cover; margin: 8px auto 12px; display: block; border: 3px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.12);}
          .rank-1 .podium-photo {width:120px; height:120px; border-color:#fbbf24; }
          .podium-photo-placeholder {width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg,#e0e7ff,#c7d2fe); margin: 8px auto 12px; display: flex; align-items: center; 
                                     justify-content:center; font-size: 28px; border: 3px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.12);}
          .rank-1 .podium-photo-placeholder {width: 96px; height: 96px; border-color: #fbbf24;}
          .podium-name {font-size: 14px; font-weight: 600; color: #1e1b4b; margin-bottom: 4px; line-height: 1.3;}
          .podium-ni {font-size: 13px; color :#6366f1; font-weight: 500; margin-bottom: 12px;}
          .podium-stats {display: flex; gap: 8px; justify-content: center;}
          .podium-stat-label {font-size:11px; font-weight: 750; color: #888; text-transform: uppercase; letter-spacing: 0.4px; margin-top: 2px;}
          .podium-stat {background: rgba(99,102,241,0.08); border-radius: 10px; padding: 6px 10px; flex: 1;}
          .rank-1 .podium-stat {background: rgba(251,191,36,0.12);}
          .podium-stat-value {font-size: 18px; font-weight: 700; color:#131a69; line-height:1;}
          .rank-1 .podium-stat-value {color: #b45309;}
          .podium-card.rank-4to10 {background: linear-gradient(135deg, #f0f4ff, #e8eeff); border-radius: 16px; border: 1px solid rgba(0,0,0,0.10); box-shadow: 0 2px 8px rgba(0,0,0,0.09); padding: 16px; 
                                   text-align: center; position: relative; opacity: 0; pointer-events: none; transition: all 0.3s ease;}
          .podium-card.rank-4to10.revealed {opacity: 1; transform: translateY(0);}
          .podium-card.rank-4to10 .podium-name {font-size: 13px; font-weight: 600; color: #1e1b4b; margin-bottom: 4px;}
          .podium-card.rank-4to10 .podium-ni {font-size: 12px; color: #6366f1; margin-bottom: 8px;}
          .podium-card.rank-4to10 .podium-stats {font-size: 12px; display: flex; justify-content: space-between; margin-top: 8px;}
          .podium-card.rank-4to10 .podium-stat-label {font-size: 11px; color: #888; font-weight: 750}
          .podium-card.rank-4to10 .podium-stat-value {font-weight: 700; color: #131a69;}        
          .dash-loading, .dash-empty {text-align: center; padding: 48px; color: #9ca3af; font-size: 14px;}
          .podium-reveal-btn {display: block; margin: 16px auto 24px; padding: 12px 32px; background: linear-gradient(135deg, #131a69, #6366f1); color: #fff; border: none; border-radius: 50px; 
                              font-weight: 700; cursor: pointer; box-shadow: 0 4px 20px rgba(99,102,241,0.3); transition: transform 0.2s, box-shadow 0.2s; letter-spacing: 0.5px;}
          .podium-reveal-btn:hover {transform: translateY(-2px); box-shadow: 0 8px 28px rgba(99,102,241,0.4);}
          .podium-reveal-btn:disabled {opacity: 0.6; cursor: not-allowed; transform: none;}
          .podium-confetti {position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9999;}
          .podium-medal {position: absolute; top: -5px; right: -10px; font-size: 40px; line-height: 1; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.25)); transform: rotate(12deg);}
          .rank-1 .podium-medal {font-size: 60px;}
          .rank-2 .podium-medal {font-size: 50px;}
          .podium-card.revealed .podium-medal {animation: medalSwing 0.8s ease-out both;}
          .rank-4to10 .podium-medal {font-size: 15px; top: 5px; right: 5px; transform: none;}
          .podium-card.rank-4to10.revealed .podium-medal {animation: medalPop 0.6s ease-out 0.3s both;}
          @keyframes podiumReveal {0% {opacity: 0; transform: scale(0.3) translateY(40px);} 60% {opacity:1; transform: scale(1.08) translateY(-8px);} 80% {transform: scale(0.96) translateY(2px);} 100% {opacity:1; transform:scale(1) translateY(0);}}
          @keyframes podiumWave {0% {transform: translateY(0);} 25% {transform: translateY(-15px);} 50% {transform: translateY(0);} 75% {transform: translateY(-10px);} 100% {transform: translateY(0);}}
          @keyframes podiumPulse {0%,100%{transform:scale(1);} 50%{transform:scale(1.05);}}
          @keyframes medalSwing {0% {transform: rotate(12deg) scale(0);} 40% {transform: rotate(-15deg) scale(1.3);} 70% {transform: rotate(20deg) scale(1);} 100% {transform: rotate(12deg) scale(1);}}
          @keyframes medalPop {0% {transform: scale(0);} 60% {transform: scale(1.25);} 100% {transform: scale(1);}}
        `;
        document.head.appendChild(style);
      }
      const podiumSection = document.createElement("div");
      const podiumTitle = document.createElement("div");
      podiumTitle.className = "podium-section-title";
      podiumTitle.innerHTML = "<i class='fa-solid fa-medal'></i> TOP 10";
      const podiumGrid = document.createElement("div");
      podiumGrid.className = "podium-grid";
      podiumSection.append(podiumTitle, podiumGrid);
      const lowerPodiumSection = document.createElement("div");
      lowerPodiumSection.style.display = "flex";
      lowerPodiumSection.style.gap = "8px";
      lowerPodiumSection.style.flexWrap = "nowrap";
      lowerPodiumSection.style.justifyContent = "center";
      lowerPodiumSection.style.marginTop = "16px";
      const thankYouWrapper = document.createElement("div");
      thankYouWrapper.style.display = "flex";
      thankYouWrapper.style.justifyContent = "center";
      thankYouWrapper.style.marginTop = "24px";
      const thankYouMsg = document.createElement("div");
      thankYouMsg.style.fontSize = "18px";
      thankYouMsg.style.fontWeight = "800";
      thankYouMsg.style.color = "#131a69";
      thankYouMsg.style.textShadow = "0 0 8px rgba(255,255,255,0.8)";
      thankYouMsg.style.textTransform = "uppercase";
      thankYouMsg.style.opacity = "0";
      thankYouMsg.style.transform = "translateY(20px)";
      thankYouMsg.style.transition = "all 1s ease";
      thankYouWrapper.appendChild(thankYouMsg);
      const revealBtn = document.createElement("button");
      revealBtn.className = "podium-reveal-btn";
      revealBtn.innerHTML = "<i class='fa-solid fa-film'></i> Apresentar Pódio";
      podiumSection.insertBefore(revealBtn, podiumGrid);
      container.appendChild(podiumSection);
      container.appendChild(lowerPodiumSection);
      container.appendChild(thankYouWrapper);
      try {
        const corp = getCorpId();
        const shifts = await fetchAllRows(
          `decir_reg_pag_ecin?corp_oper_nr=eq.${corp}&year=eq.${year}&select=n_int,month,day,shift`
        );
        if (!shifts.length) {
          podiumGrid.innerHTML = `<div class="dash-empty">Sem dados para ${year}</div>`;
          return;
        }
        const countMap = {};
        shifts.forEach(s => {
          const ni = parseInt(s.n_int, 10);
          countMap[ni] = (countMap[ni] || 0) + 1;
        });
        const top10 = Object.entries(countMap)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 10)
          .map(([ni, count]) => ({ni: parseInt(ni), count}));
        const nints = top10.map(t => String(t.ni).padStart(3, "0"));
        const elems = await supabaseFetch(
          `reg_elems?n_int=in.(${nints.join(",")})&corp_oper_nr=eq.${corp}&select=n_int,abv_name,photo_url`
        );
        const elemsMap = Object.fromEntries(
          elems.map(e => [parseInt(e.n_int, 10), e])
        );
        top10.slice(0, 3).forEach((item, idx) => {
          const rank = idx + 1;
          const elem = elemsMap[item.ni] || {};
          const hours = item.count * 12;
          const card = document.createElement("div");
          card.className = `podium-card rank-${rank}`;
          const badge = document.createElement("div");
          badge.className = "podium-badge";
          badge.textContent = rank;
          const photoEl = elem.photo_url
            ? document.createElement("img")
            : document.createElement("div");
          if (elem.photo_url) {
            photoEl.className = "podium-photo";
            decirLoadPhoto(photoEl, elem.photo_url);
            photoEl.onerror = () => {
              const ph = document.createElement("div");
              ph.className = "podium-photo-placeholder";
              ph.innerHTML = "<i class='fa-solid fa-user'></i>";
              photoEl.replaceWith(ph);
            };
          } else {
            photoEl.className = "podium-photo-placeholder";
            photoEl.innerHTML = "<i class='fa-solid fa-user'></i>";
          }
          const name = document.createElement("div");
          name.className = "podium-name";
          name.textContent = elem.abv_name || `Nº ${String(item.ni).padStart(3, "0")}`;
          const ni = document.createElement("div");
          ni.className = "podium-ni";
          ni.textContent = `Nº ${String(item.ni).padStart(3, "0")}`;
          const stats = document.createElement("div");
          stats.className = "podium-stats";
          stats.innerHTML = `
            <div class="podium-stat">
              <div class="podium-stat-value">${item.count}</div>
              <div class="podium-stat-label">Turnos</div>
            </div>
            <div class="podium-stat">
              <div class="podium-stat-value">${hours}h</div>
              <div class="podium-stat-label">Horas</div>
            </div>
          `;
          const medal = document.createElement("div");
          medal.className = "podium-medal";
          medal.innerHTML = ['<i class="fa-solid fa-medal" style="color:#d4af37"></i>', '<i class="fa-solid fa-medal" style="color:#a8a9ad"></i>', '<i class="fa-solid fa-medal" style="color:#cd7f32"></i>'][idx];
          card.append(badge, medal, photoEl, name, ni, stats);
          podiumGrid.appendChild(card);
        });
        top10.slice(3).forEach((item, idx) => {
          const rank = idx + 4;
          const elem = elemsMap[item.ni] || {};
          const hours = item.count * 12;
          const card = document.createElement("div");
          card.className = "podium-card rank-4to10";
          const badge = document.createElement("div");
          badge.className = "podium-badge";
          badge.textContent = rank;
          const name = document.createElement("div");
          name.className = "podium-name";
          name.textContent = elem.abv_name || `Nº ${String(item.ni).padStart(3, "0")}`;
          const ni = document.createElement("div");
          ni.className = "podium-ni";
          ni.textContent = `Nº ${String(item.ni).padStart(3, "0")}`;
          const stats = document.createElement("div");
          stats.className = "podium-stats";
          stats.innerHTML = `
            <div class="podium-stat">
              <div class="podium-stat-value">${item.count}</div>
              <div class="podium-stat-label">Turnos</div>
            </div>
            <div class="podium-stat">
              <div class="podium-stat-value">${hours}h</div>
              <div class="podium-stat-label">Horas</div>
            </div>
          `;
          const medal = document.createElement("div");
          medal.className = "podium-medal";
          medal.innerHTML = "<i class='fa-solid fa-award'></i>";
          card.append(badge, medal, name, ni, stats);
          lowerPodiumSection.appendChild(card);
          card.style.opacity = 0;
          card.style.pointerEvents = "none";
        });
        thankYouMsg.innerHTML = `<i class="fa-solid fa-champagne-glasses"></i> OBRIGADO PELA VOSSA COLABORAÇÃO!!! ATÉ AO DECIR ${parseInt(year) + 1}`;
        revealBtn.onclick = async () => {
          revealBtn.disabled = true;
          revealBtn.style.transition = "opacity 0.5s ease, transform 0.5s ease";
          revealBtn.style.opacity = "0";
          revealBtn.style.transform = "translateY(-10px)";
          setTimeout(() => revealBtn.style.visibility = "hidden", 500);
          const otherCards = document.querySelectorAll(".alert-card, .lepp-card, .ocorr-stats-card, .meals-card, .dash-header");
          podiumTitle.style.transition = "font-size 0.6s ease";
          podiumTitle.style.fontSize = "38px";
          otherCards.forEach(c => { c.style.transition = "opacity 0.5s ease"; c.style.opacity = "0"; });
          await new Promise(r => setTimeout(r, 500));
          otherCards.forEach(c => c.style.display = "none");
          container.scrollIntoView({behavior: "smooth", block: "start"});
          await new Promise(r => setTimeout(r, 600));
          const cards = {
            3: podiumGrid.querySelector(".rank-3"),
            2: podiumGrid.querySelector(".rank-2"),
            1: podiumGrid.querySelector(".rank-1")
          };
          if (cards[3]) {
            cards[3].classList.add("revealed");
            await new Promise(r => setTimeout(r, 1200));
          }
          if (cards[2]) {
            cards[2].classList.add("revealed");
            await new Promise(r => setTimeout(r, 1200));
          }
          if (cards[1]) {
            cards[1].classList.add("revealed", "winner");
            if (typeof launchConfetti === "function") {
              launchConfetti(cards[1]);
            }
          }
          const lowerCards = lowerPodiumSection.querySelectorAll(".rank-4to10");
          for (let i = 0; i < lowerCards.length; i++) {
            await new Promise(r => setTimeout(r, 1000));
            const c = lowerCards[i];
            c.classList.add("revealed");
            c.style.opacity = 1;
            c.style.pointerEvents = "all";
          }
          await new Promise(r => setTimeout(r, 1000));
          thankYouMsg.style.opacity = "1";
          thankYouMsg.style.transform = "translateY(0)";
          await new Promise(r => setTimeout(r, 1500));
          launchFlames(container);
          await new Promise(r => setTimeout(r, 25000));
          if (!container.isConnected) return;
          container.style.transition = "opacity 1.5s ease, filter 1.5s ease";
          container.style.opacity = "0";
          container.style.filter = "blur(8px)";
          await new Promise(r => setTimeout(r, 1500));
          await createDecirPodiumCard(year);
          let scrollParent = container.parentElement;
          while (scrollParent) {
            const oy = getComputedStyle(scrollParent).overflowY;
            if (/(auto|scroll)/.test(oy) && scrollParent.scrollHeight > scrollParent.clientHeight) {
              scrollParent.scrollTo({top: 0, behavior: "smooth"});
            }
            scrollParent = scrollParent.parentElement;
          }
          window.scrollTo({top: 0, behavior: "smooth"});
          container.style.filter = "";
          requestAnimationFrame(() => requestAnimationFrame(() => container.style.opacity = "1"));
        };
      } catch (err) {
        console.error(err);
        podiumGrid.innerHTML = `<div class="dash-empty"><i class="fa-solid fa-circle-xmark"></i> Erro ao carregar dados</div>`;
      }
    }
    async function updateDecirPodiumCard(year) {
      const container = document.getElementById("decir-podium-container");
      if (!container) return;
      container.innerHTML = "";
      await createDecirPodiumCard(year);
    }
    /* ─── CONFETTI ───────────────────────────────────────────── */
    function launchConfetti(originEl) {
      const colors = ["#fbbf24","#6366f1","#22c55e","#ef4444","#131a69","#f97316"];
      const canvas = document.createElement("canvas");
      canvas.className = "podium-confetti";
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      document.body.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      const rect = originEl.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 3;
      const pieces = Array.from({length: 80}, () => ({
        x: originX, y: originY, r: Math.random() * 8 + 4, color: colors[Math.floor(Math.random() * colors.length)], vx: (Math.random() - 0.5) * 6, vy: -(Math.random() * 6 + 2),
        gravity: 0.15, angle: Math.random() * 360, spin: (Math.random() - 0.5) * 8
      }));
      let frame = 0;
      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle * Math.PI / 180); ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, 1 - frame / 240);
                             ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r / 2); ctx.restore(); p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.angle += p.spin;
                            });
        frame++;
        if (frame < 240) requestAnimationFrame(animate);
        else canvas.remove();
      };
      animate();
    }
    /* ─── FLAMES ─────────────────────────────────────────────── */
    function launchFlames(targetEl, bleed = 32) {
      targetEl.querySelector(".podium-flames")?.remove();
      targetEl.style.position = "relative";
      const canvas = document.createElement("canvas");
      canvas.className = "podium-flames";
      canvas.style.cssText = `position:absolute; top:-${bleed}px; left:-${bleed}px; width:calc(100% + ${bleed * 2}px); height:calc(100% + ${bleed * 2}px); pointer-events:none; z-index:0; border-radius:16px;`;
      targetEl.prepend(canvas);
      canvas.style.opacity = "0";
      canvas.style.transition = "opacity 1.5s ease";
      requestAnimationFrame(() => requestAnimationFrame(() => canvas.style.opacity = "1"));
      Array.from(targetEl.children).forEach(ch => {
        if (ch === canvas) return;
        if (!ch.style.position) ch.style.position = "relative";
        ch.style.zIndex = "1";
      });
      const ctx = canvas.getContext("2d");
      const tongues = Array.from({length: 45}, () => ({phase: Math.random() * Math.PI * 2, speed: 0.04 + Math.random() * 0.05, h: 0.55 + Math.random() * 0.45}));
      const embers = [];
      let t = 0;
      const resize = () => {
        const w = targetEl.offsetWidth + bleed * 2;
        const h = targetEl.offsetHeight + bleed * 2;
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      };
      const drawLayer = (baseH, cBottom, cTop, offset) => {
        const W = canvas.width, H = canvas.height;
        const n = tongues.length, step = W / (n - 1);
        ctx.beginPath();
        ctx.moveTo(0, H);
        tongues.forEach((tg, i) => {
          const tipH = baseH * tg.h * (0.65 + 0.35 * Math.sin(t * tg.speed + tg.phase + offset));
          const tipX = i * step + Math.sin(t * tg.speed * 1.3 + tg.phase) * step * 0.25;
          if (i === 0) ctx.lineTo(tipX, H - tipH);
          else ctx.quadraticCurveTo((i - 0.5) * step, H - baseH * 0.15, tipX, H - tipH);
        });
        ctx.lineTo(W, H);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, H, 0, H - baseH);
        g.addColorStop(0, cBottom);
        g.addColorStop(1, cTop);
        ctx.fillStyle = g;
        ctx.fill();
      };
      const animate = () => {
        if (!canvas.isConnected) return;
        requestAnimationFrame(animate);
        if (canvas.offsetParent === null) return;
        resize();
        t++;
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);
        drawLayer(320, "rgba(183,28,28,0.85)", "rgba(183,28,28,0)", 0);
        drawLayer(260, "rgba(245,124,0,0.9)", "rgba(245,124,0,0)", 1.5);
        drawLayer(195, "rgba(255,213,79,0.95)", "rgba(255,213,79,0)", 3);
        for (let i = 0; i < 6; i++) {
          embers.push({x: Math.random() * W, y: H - Math.random() * 120, vx: (Math.random() - 0.5) * 0.8, vy: -(Math.random() * 2.2 + 1), r: Math.random() * 3 + 2, life: 0, max: Math.random() * 150 + 100});
        }
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = "rgba(255,140,0,0.9)";
        for (let i = embers.length - 1; i >= 0; i--) {
          const e = embers[i];
          e.life++;
          e.x += e.vx + Math.sin((e.life + e.x) * 0.04) * 0.6;
          e.y += e.vy;
          const k = e.life / e.max;
          if (k >= 1 || e.y < 0) { embers.splice(i, 1); continue; }
          ctx.fillStyle = `rgba(255,${Math.floor(220 - 140 * k)},40,${1 - k})`;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * (1 - k * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      };
      requestAnimationFrame(animate);
    }
    /* ─── DASHBOARD DECIR ────────────────────────────────────── */
    async function createDecirDashboard() {
      const container = document.querySelector("#decir-dashboard .major-card-body");
      if (!container) return;
      container.innerHTML = "";
      const styleId = "decir-dashboard-styles";
      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
          .dash-wrapper {background: linear-gradient(135deg,#f0f4ff 0%,#faf5ff 50%,#f0f9ff 100%); border-radius: 16px; padding: 32px; min-height: 400px;}
          .dash-header {display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;}
          .dash-title {font-size: 22px; font-weight: 700; color: #2d3db5; letter-spacing: -0.5px;}
          .dash-title span {color:#dc2626;}
          .dash-year-select {padding: 8px 16px; border-radius: 50px; border: 2px solid #e0e7ff; background: #fff; font-size: 14px; font-weight: 600; color: #131a69; cursor:pointer;
                             outline:none; transition:border-color 0.2s;}
          .dash-year-select:focus {border-color: #6366f1;}
        `;
        document.head.appendChild(style);
      }
      const wrapper = document.createElement("div");
      wrapper.className = "dash-wrapper";
      const header = document.createElement("div");
      header.className = "dash-header";
      const title = document.createElement("div");
      title.className = "dash-title";
      title.innerHTML = `<i class="fa-solid fa-trophy"></i> Dashboard Operacional <span>DECIR</span>`;
      const yearSelect = document.createElement("select");
      yearSelect.className = "dash-year-select";
      const currentYear = new Date().getFullYear();
      for (let y = 2026; y <= 2036; y++) {
        const opt = document.createElement("option");
        opt.value = y;
        opt.textContent = y;
        if (y === currentYear) opt.selected = true;
        yearSelect.appendChild(opt);
      }
      header.append(title, yearSelect);
      wrapper.appendChild(header);
      const cardsContainer = document.createElement("div");
      const podiumContainer = document.createElement("div");
      podiumContainer.id = "decir-podium-container";
      wrapper.appendChild(cardsContainer);
      wrapper.appendChild(podiumContainer);
      container.appendChild(wrapper);
      async function loadAll(year) {
        const isFirstLoad = cardsContainer.children.length === 0;
        if (isFirstLoad) {
          await createDecirAlertStatsCard(cardsContainer, year);
          await createDecirLeppStatsCard(cardsContainer, year);
          await createDecirOcorrStatsCard(cardsContainer, year);
          await createDecirMealsStatsCard(cardsContainer, year);                    
          await createDecirPodiumCard(year);
        } else {
          await updateDecirAlertStatsCard(year);
          await updateDecirLeppStatsCard(year);
          await updateDecirOcorrStatsCard(year);
          await updateDecirMealsStatsCard(year);          
          await updateDecirPodiumCard(year);
        }
      }
      yearSelect.addEventListener("change", () => {
        loadAll(parseInt(yearSelect.value));
      });
      await loadAll(currentYear);
    }
    /* ════════════════════════════════════════════════════════════════
    Ponto de entrada — chamar ao clicar no botão do sidebar
    data-page="decir-reg-leveliv"
    ════════════════════════════════════════════════════════════════ */
    async function loadDecirLevelIVEntry(containerId) {
      weatherLocationOverride = null;
      const styleId = "leveliv-hidden-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;
        s.textContent = `.leveliv-hidden { display: none !important; }`;
        document.head.appendChild(s);
      }
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      container.innerHTML = "";
      const corpOperNr = getCorpId();
      function resetFooterState() {
        const footerOptions = document.getElementById("decir-leveliv-options");
        if (footerOptions) {
          footerOptions.style.display = "none";
          const parentFooter = footerOptions.parentElement;
          if (parentFooter) {
            const existingBadge = parentFooter.querySelector(".lepps-mode-badge");
            if (existingBadge) existingBadge.remove();
          }
        }
      }
      resetFooterState();
      let currentEpe = null;
      try {
        const formattedCorpId = String(corpOperNr).padStart(4, '0');
        const epeData = await supabaseFetch(`epe_status?corp_oper_nr=eq.${formattedCorpId}&epe_type=eq.epe-decir&limit=1`);        
        const EPE_MAP = {"EPN": "Monitorização", "EPE NORMAL": "Monitorização", "EPE I": "Nível I - Moderado", "EPE II": "Nível II - Elevado", "EPE III": "Nível III - Muito Elevado", "EPE IV": "Nível IV - Extremo", "MONITORIZAÇÃO": "Monitorização", "NÍVEL I": "Nível I - Moderado", "NÍVEL II": "Nível II - Elevado", "NÍVEL III": "Nível III - Muito Elevado", "NÍVEL IV": "Nível IV - Extremo"};        
        if (epeData && epeData.length > 0) {
          currentEpe = EPE_MAP[epeData[0].epe?.toUpperCase().trim()] || null;
        }
      } catch (e) {
        console.error("Erro ao buscar epe_status no ponto de entrada:", e);
      }
      const levelCard = createLevelCard(currentEpe);
      levelCard.style.marginBottom = "5px";
      const leppButtonsCard = await createLeppButtonsCard(corpOperNr);
      leppButtonsCard.id = "top-lepp-buttons-card";      
      const weatherRow = renderWeatherCards();
      if (weatherRow) {
        weatherRow.id = "top-weather-row";
        weatherRow.style.marginBottom = "16px";
      }
      container.appendChild(levelCard);
      container.appendChild(leppButtonsCard);
      if (weatherRow) {
        container.appendChild(weatherRow);
      }
      const dynamicZone = document.createElement("div");
      dynamicZone.id = "leveliv-dynamic-zone";
      container.appendChild(dynamicZone);
      async function renderTableInDynamicZone(prefillRows = null) {
        const topLepps = document.getElementById("top-lepp-buttons-card");
        const topWeather = document.getElementById("top-weather-row");
        if (topLepps) topLepps.classList.add("leveliv-hidden");
        if (topWeather) topWeather.classList.add("leveliv-hidden");
        dynamicZone.innerHTML = "";
        const backBtnContainer = document.createElement("div");
        backBtnContainer.style.marginBottom = "12px";
        backBtnContainer.innerHTML = `
          <button class="btn btn-sm btn-outline-secondary" id="btn-back-to-months">
            <i class="fas fa-arrow-left me-1"></i> Voltar aos Meses
          </button>
        `;
        dynamicZone.appendChild(backBtnContainer);
        backBtnContainer.querySelector("#btn-back-to-months").addEventListener("click", async () => {
          resetFooterState();
          if (topLepps) topLepps.classList.remove("leveliv-hidden");
          if (topWeather) topWeather.classList.remove("leveliv-hidden");
          await showFreshMonthsCard();
        });
        await createDecirLevelIVTable("leveliv-dynamic-zone", prefillRows);
      }
      async function showFreshMonthsCard() {
        dynamicZone.innerHTML = "";
        const monthsCard = await createLevelIVMonthsCard(
          corpOperNr,
          () => renderTableInDynamicZone(null),
          async (dateStr) => {
            let rows = [];
            try {
              const formattedCorpId = String(corpOperNr).padStart(4, '0');
              rows = await supabaseFetch(`decir_lepp_leveliv?corp_oper_nr=eq.${formattedCorpId}&operation_date=eq.${dateStr}&order=card_order`);
            } catch (e) {
              console.error("Erro ao carregar planeamento do dia:", e);
              alert("Erro ao carregar o planeamento deste dia.");
              return;
            }
            if (!rows || !rows.length) {
              alert("Não foram encontrados dados para este dia.");
              return;
            }
            await renderTableInDynamicZone(rows);
          }
        );
        dynamicZone.appendChild(monthsCard);
      }
      await showFreshMonthsCard();
    }
    /* ════════════════════════════════════════════════════════════════
    LEVEL CARD MODULE
    ════════════════════════════════════════════════════════════════ */
    function ensureLevelCardStyles() {
      const styleId = "level-card-style";
      if (document.getElementById(styleId)) return;
      const s = document.createElement("style");
      s.id = styleId;
      s.textContent = `
        .level-card {border: 1px solid #d9e1ec; border-radius: 14px; margin-bottom: 5px; margin-top: -10px; overflow: hidden; background: #fff; font-family: 'Segoe UI', sans-serif; box-shadow: 0 2px 10px rgba(0,0,0,.06); transition: all .25s ease;}
        .level-card:hover {box-shadow: 0 6px 18px rgba(0,0,0,.10);}
        .level-card-header {background: #f8f9fc; padding: 14px 18px; display: flex; gap: 16px; align-items: flex-start; flex-wrap: wrap;}
        .level-selector-group {display: flex; flex-direction: column; gap: 5px; min-width: 200px; flex: 1;}
        .level-selector-group label {font-size: 14px; font-weight: 700; color: #5b6472; letter-spacing: .2px;}
        .level-selector-group select {border: 1px solid #d7dde8; border-radius: 8px; padding: 6px 10px; font-size: 12px; color: #333; background: #fff; transition: all .2s ease; width: 220px; max-width: 220px;}
        .level-selector-group select:focus {outline: none; border-color: #131a69; box-shadow: 0 0 0 3px rgba(19,26,105,.12);}
      `;
      document.head.appendChild(s);
    }
    function createLevelCard(initialLevel = null) {
      ensureLevelCardStyles();
      const LEVEL_OPTIONS = ["", "Monitorização", "Nível I - Moderado", "Nível II - Elevado", "Nível III - Muito Elevado", "Nível IV - Extremo"];
      const levelContainer = document.createElement("div");
      levelContainer.className = "level-card";
      const levelHeader = document.createElement("div");
      levelHeader.className = "level-card-header";
      const levelGrp = document.createElement("div");
      levelGrp.className = "level-selector-group";
      const levelLbl = document.createElement("label");
      levelLbl.textContent = "Nível de Alerta Atual";
      const levelSel = document.createElement("select");
      const flameSVG = `
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-left:4px;">
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
        </svg>
      `;
      const alertIcon = document.createElement("div");
      alertIcon.style.cssText = "margin-left:auto; display:flex; flex-direction:column; align-items:flex-end; gap:2px;";
      const flamesDiv = document.createElement("div");
      const pirLabel = document.createElement("div");
      pirLabel.style.cssText = "font-size:15px; font-weight:600; line-height:1; text-align:right; white-space:nowrap;";
      alertIcon.appendChild(flamesDiv);
      alertIcon.appendChild(pirLabel);
      LEVEL_OPTIONS.forEach(n => {
        const o = document.createElement("option");
        o.value = n; o.textContent = n || "— Selecionar —";
        levelSel.appendChild(o);
      });
      levelSel.addEventListener("change", () => {
        switch (levelSel.value) {
          case "Monitorização":
            levelHeader.style.background = "#2e7d32"; levelHeader.style.color = "#fff"; levelLbl.style.color = "#fff";
            flamesDiv.innerHTML = ""; pirLabel.textContent = ""; break;
          case "Nível I - Moderado":
            levelHeader.style.background = "#1565c0"; levelHeader.style.color = "#fff"; levelLbl.style.color = "#fff";
            flamesDiv.innerHTML = flameSVG; pirLabel.textContent = "P.I.R. - 1"; break;
          case "Nível II - Elevado":
            levelHeader.style.background = "#fbc02d"; levelHeader.style.color = "#000"; levelLbl.style.color = "#000";
            flamesDiv.innerHTML = flameSVG.repeat(2); pirLabel.textContent = "P.I.R. - 2"; break;
          case "Nível III - Muito Elevado":
            levelHeader.style.background = "#ef6c00"; levelHeader.style.color = "#fff"; levelLbl.style.color = "#fff";
            flamesDiv.innerHTML = flameSVG.repeat(3); pirLabel.textContent = "P.I.R. - 3"; break;
          case "Nível IV - Extremo":
            levelHeader.style.background = "#c62828"; levelHeader.style.color = "#fff"; levelLbl.style.color = "#fff";
            flamesDiv.innerHTML = flameSVG.repeat(4); pirLabel.textContent = "P.I.R. - 4"; break;
          default:
            levelHeader.style.background = ""; levelHeader.style.color = ""; levelLbl.style.color = "";
            flamesDiv.innerHTML = ""; pirLabel.textContent = "";
        }
      });
      levelGrp.appendChild(levelLbl);
      levelGrp.appendChild(levelSel);
      levelHeader.appendChild(levelGrp);
      levelHeader.appendChild(alertIcon);
      levelContainer.appendChild(levelHeader);
      if (initialLevel) {
        levelSel.value = initialLevel;
        levelSel.dispatchEvent(new Event("change"));
      }
      return levelContainer;
    }
    /* ════════════════════════════════════════════════════════════════
    LEPP BUTTONS CARD MODULE
    ════════════════════════════════════════════════════════════════ */
    function ensureLeppButtonsCardStyles() {
      const styleId = "lepp-buttons-card-style";
      if (document.getElementById(styleId)) return;
      const s = document.createElement("style");
      s.id = styleId;
      s.textContent = `
        .lepp-buttons-card {border: 1px solid #c5cde0; border-radius: 14px; margin-bottom: 5px; overflow: hidden; background: #eef1f7; font-family: 'Segoe UI', sans-serif; box-shadow: 0 2px 10px rgba(0,0,0,.06); transition: all .25s ease; display: none;}
        .lepp-buttons-card:hover {box-shadow: 0 6px 18px rgba(0,0,0,.10);}
        .lepp-buttons-card-header {background: #eef1f7; padding: 14px 18px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;}
        .lepp-buttons-card-title {font-size: 14px; font-weight: 700; color: #5b6472; letter-spacing: .2px; margin-right: 8px; white-space: nowrap;}
        .lepp-toggle-btn {border: 1px solid #d7dde8; border-radius: 8px; padding: 8px 16px; font-size: 12px; font-weight: 600; color: #131a69; background: #fff; cursor: pointer; transition: all .2s ease;}
        .lepp-toggle-btn:hover {background: #eef0ff; color: #131a69; border-color: #131a69;}
        .lepp-toggle-btn.active {background: #131a69; color: #fff; border-color: #131a69;}
        .lepp-toggle-btn.active:hover {background: #131a69; color: #fff; border-color: #131a69;}
      `;
      document.head.appendChild(s);
    }
    async function createLeppButtonsCard(corp_oper_nr) {
      ensureLeppButtonsCardStyles();
      const card = document.createElement("div");
      card.className = "lepp-buttons-card";
      try {
        const data = await supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corp_oper_nr}&type=eq.lepp&is_on=eq.true&order=sort_order&select=name,lat,long`);
        const activeLepps = data || [];
        if (activeLepps.length === 0) {
          card.style.display = "none";
          return card;
        }
        const header = document.createElement("div");
        header.className = "lepp-buttons-card-header";
        const title = document.createElement("div");
        title.className = "lepp-buttons-card-title";
        title.textContent = "LEPPs Ativos";
        header.appendChild(title);
        activeLepps.forEach(l => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lepp-toggle-btn";
          btn.textContent = l.name;
          btn.addEventListener("click", () => {
            const isActive = btn.classList.contains("active");
            header.querySelectorAll(".lepp-toggle-btn").forEach(b => b.classList.remove("active"));
            if (isActive) {
              clearWeatherLocation();
              return;
            }
            if (l.lat && l.long && l.lat !== "NULL" && l.long !== "NULL") {
              setWeatherLocation(
                parseFloat(l.lat),
                parseFloat(l.long),
                l.name
              );
              btn.classList.add("active");
            } else {
              console.warn(`LEPP "${l.name}" não tem coordenadas válidas.`);
            }
          });
          header.appendChild(btn);
        });
        card.appendChild(header);
        card.style.display = "block";
      } catch (e) {
        console.error("Erro ao buscar LEPPs ativos:", e);
        card.style.display = "none";
      }
      return card;
    }
    /* ════════════════════════════════════════════════════════════════
    WEATHER CARDS MODULE
    ════════════════════════════════════════════════════════════════ */
    function ensureWeatherCardStyles() {
      const styleId = "weather-card-style";
      if (document.getElementById(styleId)) return;
      const s = document.createElement("style");
      s.id = styleId;
      s.textContent = `
        .weather-card {margin-bottom: 10px; border: 1px solid #d9e1ec; border-radius: 14px; overflow: hidden; background: #fff; font-family: 'Segoe UI', sans-serif; box-shadow: 0 2px 10px rgba(0,0,0,.06); transition: all .25s ease; flex: 1; min-width: 180px; display: flex; flex-direction: column;}
        .weather-card:hover {box-shadow: 0 6px 18px rgba(0,0,0,.10);}
        .weather-card-header {display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; background:#131a69; color:#fff; padding:10px 0 8px;}
      `;
      document.head.appendChild(s);
    }
    const WEATHER_SHORT_DAYS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SAB"];
    let weatherLocationOverride = null;
    let weatherUpdaters = [];
    let weatherIntervals = [];
    function setWeatherLocation(lat, long, name) {
      weatherLocationOverride = { lat, long, name };
      weatherUpdaters.forEach(fn => fn());
    }
    function clearWeatherLocation() {
      weatherLocationOverride = null;
      weatherUpdaters.forEach(fn => fn());
    }
    const cachedCityAndPlaceByCorp = {};
    async function fetchCityAndPlace(corp_oper_nr) {
      if (weatherLocationOverride) {
        return {
          city: weatherLocationOverride.name,
          place: { latitude: weatherLocationOverride.lat, longitude: weatherLocationOverride.long }
        };
      }
      if (cachedCityAndPlaceByCorp[corp_oper_nr]) return cachedCityAndPlaceByCorp[corp_oper_nr];
      const corpRes = await fetch(`${SUPABASE_URL}/rest/v1/corporation_data?corp_oper_nr=eq.${corp_oper_nr}&select=corp_localitie`, {headers: getSupabaseHeaders()});
      const corpData = await corpRes.json();
      const city = corpData?.[0]?.corp_localitie?.trim() || "Localização";
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt`);
      const geoData = await geoRes.json();
      const place = geoData?.results?.[0] || null;
      const result = { city, place };
      cachedCityAndPlaceByCorp[corp_oper_nr] = result;
      return result;
    }
    function makeStatBox(label, valueHtml, color, bg, fontSize = "11px") {
      return `
        <div style="display:flex; flex-direction:column; align-items:center; gap:3px; flex:1; background:#f8f9fc; border-radius:8px; padding:5px 2px;">
          <div style="font-size:10px; font-weight:700; opacity:0.6; background:#eceff3; border-radius:5px; padding:2px 6px; width:100%; text-align:center; box-sizing:border-box;">${label}</div>
          <div style="font-size:${fontSize}; color:${color}; font-weight:700; background:${bg}; border-radius:5px; padding:2px 6px; width:100%; text-align:center; box-sizing:border-box;">${valueHtml}</div>
        </div>`;
    }
    function setCardCity(card, footerClass, city) {
      card.querySelector(`.${footerClass}-city`).textContent = (city || "").replace(/^LEPP\s+/i, "");
    }
    function renderForecastRow(container, forecastArray, rowBuilders) {
      container.innerHTML = "";
      container.style.cssText = "display:flex; justify-content:space-between; gap:4px; padding:6px 4px;";
      forecastArray.forEach(day => {
        const dayName = WEATHER_SHORT_DAYS[new Date(day.date).getDay()];
        const dayCard = document.createElement("div");
        dayCard.style.cssText = "display:flex; flex-direction:column; align-items:center; gap:3px; flex:1; background:#f8f9fc; border-radius:8px; padding:5px 2px;";
        let rowsHtml = `<div style="font-size:10px; font-weight:700; opacity:0.6; background:#eceff3; border-radius:5px; padding:2px 6px; width:100%; text-align:center; box-sizing:border-box;">${dayName}</div>`;
        rowBuilders.forEach(rb => {
          const value = rb.value(day);
          const color = typeof rb.color === "function" ? rb.color(day) : rb.color;
          const bg = typeof rb.bg === "function" ? rb.bg(day) : rb.bg;
          rowsHtml += `<div style="font-size:11px; color:${color}; font-weight:600; background:${bg}; border-radius:5px; padding:2px 6px; width:100%; text-align:center; box-sizing:border-box;">${value}</div>`;
        });
        dayCard.innerHTML = rowsHtml;
        container.appendChild(dayCard);
      });
    }
    function buildWeatherCardShell({ icon, title, headerColor, topHtml, footerColor, footerClass }) {
      ensureWeatherCardStyles();
      const card = document.createElement("div");
      card.className = "weather-card";
      card.innerHTML = `
        <div class="weather-card-header" style="background:${headerColor};">
          <div>${icon}</div>
          <div style="font-weight:600; font-size:15px; line-height:1;">${title}</div>
        </div>
        ${topHtml}
        <div class="${footerClass}-forecast"></div>
        <div class="${footerClass}-city" style="margin-top:auto; text-align:center; background:${footerColor}; color:#fff; font-weight:600; font-size:13px; opacity:0.6; padding:8px 0; border-top:1px solid #eef1f5;">A obter...</div>
      `;
      return card;
    }
    /* ═══ TEMPERATURE ═══ */
    async function fetchTempData(corp_oper_nr) {
      try {
        const { city, place } = await fetchCityAndPlace(corp_oper_nr);
        if (!place) return { city, current: "--", min: "--", max: "--", forecast: [] };
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=temperature_2m_max,temperature_2m_min&current=temperature_2m&timezone=auto&forecast_days=5`);
        const w = await weatherRes.json();
        const forecast = (w?.daily?.time || []).map((date, i) => ({date, max: w.daily.temperature_2m_max[i], min: w.daily.temperature_2m_min[i]}));
        return {city, current: w?.current?.temperature_2m ?? "--", min: w?.daily?.temperature_2m_min?.[0] ?? "--", max: w?.daily?.temperature_2m_max?.[0] ?? "--", forecast};
      } catch (e) { console.error("fetchTempData:", e); return { city: "Localização", current: "--", min: "--", max: "--", forecast: [] }; }
    }
    function createTempCard() {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!corp_oper_nr) { console.error("corp_oper_nr não encontrado"); return document.createElement("div"); }
      const icon = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z"/><line x1="12" y1="5" x2="12" y2="14"/></svg>`;
      const topHtml = `<div style="text-align:center; padding:10px 10px 6px;"><div style="font-weight:600; font-size:13px; opacity:0.7; margin-bottom:2px;">ATUAL</div><div class="temp-current" style="font-size:20px; color:red; font-weight:600;">-- °C</div><div style="display:flex; justify-content:center; gap:6px; margin-top:8px;">${makeStatBox("MAX", `<span class="temp-max">--</span>°C`, "red", "#fde8e8")}${makeStatBox("MIN", `<span class="temp-min">--</span>°C`, "#1565c0", "#e3edfb")}</div></div>`;
      const tempCard = buildWeatherCardShell({ icon, title: "Temperatura", headerColor: "#8b0000", topHtml, footerColor: "#8b0000", footerClass: "temp" });
      async function update() {
        const t = await fetchTempData(corp_oper_nr);
        setCardCity(tempCard, "temp", t.city);
        tempCard.querySelector(".temp-current").textContent = `${t.current} °C`;
        tempCard.querySelector(".temp-min").textContent = t.min;
        tempCard.querySelector(".temp-max").textContent = t.max;
        renderForecastRow(tempCard.querySelector(".temp-forecast"), t.forecast, [{value: d => `${Math.round(d.max)}°`, color: "red", bg: "#fde8e8"}, {value: d => `${Math.round(d.min)}°`, color: "#1565c0", bg: "#e3edfb"}]);
      }
      weatherUpdaters.push(update);
      update(); weatherIntervals.push(setInterval(update, 10 * 60 * 1000));
      return tempCard;
    }
    /* ═══ WIND ═══ */
    function degreesToDirection(deg) {
      if (deg === null || deg === undefined || deg === "--") return "--";
      const directions = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];
      return directions[Math.round(deg / 22.5) % 16];
    }
    async function fetchWindData(corp_oper_nr) {
      try {
        const { city, place } = await fetchCityAndPlace(corp_oper_nr);
        if (!place) return { city, speed: "--", gust: "--", direction: "--", forecast: [] };
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m&daily=wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant&timezone=auto&forecast_days=5`);
        const w = await weatherRes.json();
        const forecast = (w?.daily?.time || []).map((date, i) => ({date, speed: w.daily.wind_speed_10m_max[i], gust: w.daily.wind_gusts_10m_max[i], direction: w.daily.wind_direction_10m_dominant[i]}));
        return {city, speed: w?.current?.wind_speed_10m ?? "--", gust: w?.current?.wind_gusts_10m ?? "--", direction: w?.current?.wind_direction_10m ?? "--", forecast};
      } catch (e) { console.error("fetchWindData:", e); return { city: "Localização", speed: "--", gust: "--", direction: "--", forecast: [] }; }
    }
    function createWindCard() {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!corp_oper_nr) { console.error("corp_oper_nr não encontrado"); return document.createElement("div"); }
      const icon = `
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M17.59 9.59A2 2 0 1 1 19 13H2"/><path d="M12.59 18.59A2 2 0 1 0 14 22H2"/>
        </svg>
      `;
      const topHtml = `
        <div style="text-align:center; padding:10px 10px 6px;">
          <div style="font-weight:600; font-size:13px; opacity:0.7; margin-bottom:2px;">ATUAL</div>
          <div class="wind-speed" style="font-size:20px; color:#0f4c81; font-weight:600;">-- km/h</div>
          <div style="display:flex; justify-content:center; gap:6px; margin-top:8px;">${makeStatBox("DIREÇÃO", `<span class="wind-dir">--</span>`, "#333", "#e9ecf1")}${makeStatBox("RAJADAS", `<span class="wind-gust">--</span> km/h`, "#0f4c81", "#e3edfb")}</div>
        </div>
      `;
      const windCard = buildWeatherCardShell({ icon, title: "Vento", headerColor: "#0f4c81", topHtml, footerColor: "#0f4c81", footerClass: "wind" });
      async function update() {
        const w = await fetchWindData(corp_oper_nr);
        setCardCity(windCard, "wind", w.city);
        windCard.querySelector(".wind-speed").textContent = `${w.speed} km/h`;
        windCard.querySelector(".wind-dir").textContent = degreesToDirection(w.direction);
        windCard.querySelector(".wind-gust").textContent = w.gust;
        renderForecastRow(windCard.querySelector(".wind-forecast"), w.forecast, [{value: d => `${Math.round(d.gust)} km/h`, color: "#0f4c81", bg: "#e3edfb"}, {value: d => degreesToDirection(d.direction), color: "#333", bg: "#e9ecf1"}]);
      }
      weatherUpdaters.push(update);
      update(); weatherIntervals.push(setInterval(update, 10 * 60 * 1000));
      return windCard;
    }
    /* ═══ HUMIDITY ═══ */
    async function fetchHumidityData(corp_oper_nr) {
      try {
        const { city, place } = await fetchCityAndPlace(corp_oper_nr);
        if (!place) return { city, current: "--", max: "--", min: "--", forecast: [] };
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=relative_humidity_2m_mean,relative_humidity_2m_max,relative_humidity_2m_min&current=relative_humidity_2m&timezone=auto&forecast_days=5`);
        const w = await weatherRes.json();
        const forecast = (w?.daily?.time || []).map((date, i) => ({date, max: w.daily.relative_humidity_2m_max[i], min: w.daily.relative_humidity_2m_min[i]}));
        return {city, current: w?.current?.relative_humidity_2m ?? "--", max: w?.daily?.relative_humidity_2m_max?.[0] ?? "--", min: w?.daily?.relative_humidity_2m_min?.[0] ?? "--", forecast};
      } catch (e) { console.error("fetchHumidityData:", e); return { city: "Localização", current: "--", max: "--", min: "--", forecast: [] }; }
    }
    function createHumidityCard() {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!corp_oper_nr) { console.error("corp_oper_nr não encontrado"); return document.createElement("div"); }
      const icon = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.32 0z"/></svg>`;
      const topHtml = `
        <div style="text-align:center; padding:10px 10px 6px;">
          <div style="font-weight:600; font-size:13px; opacity:0.7; margin-bottom:2px;">ATUAL</div>
          <div class="hum-current" style="font-size:20px; color:#0a6e6e; font-weight:600;">-- %</div>
          <div style="display:flex; justify-content:center; gap:6px; margin-top:8px;">${makeStatBox("MAX", `<span class="hum-max">--</span>%`, "#0a6e6e", "#e0f2f1")}${makeStatBox("MIN", `<span class="hum-min">--</span>%`, "#0a6e6e", "#e0f2f1")}</div>
        </div>
      `;
      const humCard = buildWeatherCardShell({ icon, title: "Humidade", headerColor: "#0a6e6e", topHtml, footerColor: "#0a6e6e", footerClass: "hum" });
      async function update() {
        const h = await fetchHumidityData(corp_oper_nr);
        setCardCity(humCard, "hum", h.city);
        humCard.querySelector(".hum-current").textContent = `${h.current} %`;
        humCard.querySelector(".hum-max").textContent = h.max;
        humCard.querySelector(".hum-min").textContent = h.min;
        renderForecastRow(humCard.querySelector(".hum-forecast"), h.forecast, [{value: d => `${Math.round(d.max)}%`, color: "#0a6e6e", bg: "#e0f2f1"}, {value: d => `${Math.round(d.min)}%`, color: "#0a6e6e", bg: "#e0f2f1"}]);
      }
      weatherUpdaters.push(update);
      update(); weatherIntervals.push(setInterval(update, 10 * 60 * 1000));
      return humCard;
    }
    /* ═══ UV LEVEL ═══ */
    function getUVLevel(uv) {
      if (uv === "--" || uv === null || uv === undefined) return { label: "--", color: "#999" };
      if (uv < 3) return { label: "Baixo", color: "#2e7d32" };
      if (uv < 6) return { label: "Moderado", color: "#f9a825" };
      if (uv < 8) return { label: "Alto", color: "#ef6c00" };
      if (uv < 11) return { label: "Muito Alto", color: "#c62828" };
      return { label: "Extremo", color: "#6a1b9a" };
    }
    async function fetchUVData(corp_oper_nr) {
      try {
        const { city, place } = await fetchCityAndPlace(corp_oper_nr);
        if (!place) return { city, current: "--", forecast: [] };
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=uv_index_max&timezone=auto&forecast_days=5`);
        const w = await weatherRes.json();
        const forecast = (w?.daily?.time || []).map((date, i) => ({ date, uv: w.daily.uv_index_max[i] }));
        return { city, current: w?.daily?.uv_index_max?.[0] ?? "--", forecast };
      } catch (e) { console.error("fetchUVData:", e); return { city: "Localização", current: "--", forecast: [] }; }
    }
    function createUVCard() {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!corp_oper_nr) { console.error("corp_oper_nr não encontrado"); return document.createElement("div"); }
      const icon = `
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      `;
      const topHtml = `
        <div style="text-align:center; padding:10px 10px 6px;">
          <div style="font-weight:600; font-size:13px; opacity:0.7; margin-bottom:2px;">MÁXIMO HOJE</div>
          <div class="uv-current" style="font-size:20px; color:#ef6c00; font-weight:600;">--</div>
          <div class="uv-level" style="font-size:12px; font-weight:700; margin-top:6px; border-radius:5px; padding:3px 10px; display:inline-block;">--</div>
        </div>
      `;
      const uvCard = buildWeatherCardShell({ icon, title: "Índice UV", headerColor: "#ef6c00", topHtml, footerColor: "#ef6c00", footerClass: "uv" });
      async function update() {
        const u = await fetchUVData(corp_oper_nr);
        setCardCity(uvCard, "uv", u.city);
        uvCard.querySelector(".uv-current").textContent = u.current;
        const level = getUVLevel(u.current);
        const levelEl = uvCard.querySelector(".uv-level");
        levelEl.textContent = level.label; levelEl.style.background = level.color + "22"; levelEl.style.color = level.color;
        renderForecastRow(uvCard.querySelector(".uv-forecast"), u.forecast, [{value: d => `${Math.round(d.uv)}`, color: d => getUVLevel(d.uv).color, bg: d => getUVLevel(d.uv).color + "22"}]);
      }
      weatherUpdaters.push(update);
      update(); weatherIntervals.push(setInterval(update, 10 * 60 * 1000));
      return uvCard;
    }
    /* ═══ INSTABILITY ═══ */
    function getCapeLevel(cape) {
      if (cape === "--" || cape === null || cape === undefined) return { label: "--", color: "#999" };
      if (cape < 300) return { label: "Fraca", color: "#2e7d32" };
      if (cape < 1000) return { label: "Moderada", color: "#f9a825" };
      if (cape < 2500) return { label: "Forte", color: "#ef6c00" };
      return { label: "Extrema", color: "#c62828" };
    }
    async function fetchCapeData(corp_oper_nr) {
      try {
        const { city, place } = await fetchCityAndPlace(corp_oper_nr);
        if (!place) return { city, current: "--", max: "--", min: "--", forecast: [] };
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&hourly=cape&current=cape&timezone=auto&forecast_days=5`);
        const w = await weatherRes.json();
        const times = w?.hourly?.time || [];
        const capes = w?.hourly?.cape || [];
        const byDay = {};
        times.forEach((t, i) => { const day = t.split("T")[0]; if (!byDay[day]) byDay[day] = []; byDay[day].push(capes[i]); });
        const forecast = Object.keys(byDay).slice(0, 5).map(date => ({date, max: Math.max(...byDay[date]), min: Math.min(...byDay[date])}));
        return {city, current: w?.current?.cape ?? "--", max: forecast[0]?.max ?? "--", min: forecast[0]?.min ?? "--", forecast};
      } catch (e) { console.error("fetchCapeData:", e); return { city: "Localização", current: "--", max: "--", min: "--", forecast: [] }; }
    }
    function createCapeCard() {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!corp_oper_nr) { console.error("corp_oper_nr não encontrado"); return document.createElement("div"); }
      const icon = `
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><polyline points="13 11 9 17 15 17 11 23"/>
        </svg>
      `;
      const topHtml = `
        <div style="text-align:center; padding:10px 10px 6px;">
          <div style="font-weight:600; font-size:13px; opacity:0.7; margin-bottom:2px;">ATUAL (CAPE)</div>
          <div class="cape-current" style="font-size:20px; color:#6a1b9a; font-weight:600;">--</div>
          <div class="cape-level" style="font-size:12px; font-weight:700; margin-top:6px; border-radius:5px; padding:3px 10px; display:inline-block;">--</div>
          <div style="display:flex; justify-content:center; gap:6px; margin-top:8px;">${makeStatBox("MAX", `<span class="cape-max">--</span>`, "#6a1b9a", "#f3e5f5")}${makeStatBox("MIN", `<span class="cape-min">--</span>`, "#6a1b9a", "#f3e5f5")}</div>
        </div>
      `;
      const capeCard = buildWeatherCardShell({ icon, title: "Instabilidade", headerColor: "#6a1b9a", topHtml, footerColor: "#6a1b9a", footerClass: "cape" });
      async function update() {
        const c = await fetchCapeData(corp_oper_nr);
        setCardCity(capeCard, "cape", c.city);
        capeCard.querySelector(".cape-current").textContent = c.current;
        capeCard.querySelector(".cape-max").textContent = c.max;
        capeCard.querySelector(".cape-min").textContent = c.min;
        const level = getCapeLevel(c.current);
        const levelEl = capeCard.querySelector(".cape-level");
        levelEl.textContent = level.label; levelEl.style.background = level.color + "22"; levelEl.style.color = level.color;
        renderForecastRow(capeCard.querySelector(".cape-forecast"), c.forecast, [{value: d => `${Math.round(d.max)}`, color: "#6a1b9a", bg: "#f3e5f5"}, {value: d => `${Math.round(d.min)}`, color: "#6a1b9a", bg: "#f3e5f5"}]);
      }
      weatherUpdaters.push(update);
      update(); weatherIntervals.push(setInterval(update, 10 * 60 * 1000));
      return capeCard;
    }
    /* ═══ SUN SETDOWN ═══ */
    async function fetchSunData(corp_oper_nr) {
      try {
        const { city, place } = await fetchCityAndPlace(corp_oper_nr);
        if (!place) return { city, sunrise: "--", sunset: "--", forecast: [] };
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=sunrise,sunset&timezone=auto&forecast_days=5`);
        const w = await weatherRes.json();
        const formatTime = (iso) => iso ? iso.split("T")[1] : "--";
        const forecast = (w?.daily?.time || []).map((date, i) => ({date, sunrise: formatTime(w.daily.sunrise[i]), sunset: formatTime(w.daily.sunset[i])}));
        return { city, sunrise: forecast[0]?.sunrise ?? "--", sunset: forecast[0]?.sunset ?? "--", forecast };
      } catch (e) { console.error("fetchSunData:", e); return { city: "Localização", sunrise: "--", sunset: "--", forecast: [] }; }
    }
    function createSunCard() {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!corp_oper_nr) { console.error("corp_oper_nr não encontrado"); return document.createElement("div"); }
      const icon = `
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M2 12h2"/>
          <path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/>
          <path d="M13 22H4a2 2 0 0 1-1.087-3.687L8 15h4l4.522 3.313A2 2 0 0 1 15.522 22Z"/>
        </svg>
      `;
      const topHtml = `
        <div style="text-align:center; padding:10px 10px 6px;">
          <div style="font-weight:600; font-size:13px; opacity:0.7; margin-bottom:2px;">HOJE</div>
          <div style="display:flex; justify-content:center; gap:6px; margin-top:8px;">${makeStatBox("NASCER", `<span class="sun-rise">--</span>`, "#b8860b", "#fdf3d9", "14px")}${makeStatBox("PÔR", `<span class="sun-set">--</span>`, "#8b4513", "#fde8d9", "14px")}</div>
        </div>
      `;
      const sunCard = buildWeatherCardShell({ icon, title: "Nascer/Pôr do Sol", headerColor: "#b8860b", topHtml, footerColor: "#b8860b", footerClass: "sun" });
      let requestId = 0;
      async function update() {
        const myRequestId = ++requestId;
        try {
          const s = await fetchSunData(corp_oper_nr);
          if (myRequestId !== requestId) return;
          setCardCity(sunCard, "sun", s.city);
          sunCard.querySelector(".sun-rise").textContent = s.sunrise;
          sunCard.querySelector(".sun-set").textContent = s.sunset;
          renderForecastRow(sunCard.querySelector(".sun-forecast"), s.forecast, [{value: d => d.sunrise, color: "#b8860b", bg: "#fdf3d9"}, {value: d => d.sunset, color: "#8b4513", bg: "#fde8d9"}]);
        } catch (e) {
          if (myRequestId !== requestId) return;
          console.error("Erro update Sun:", e);
          setCardCity(sunCard, "sun", "Localização");
          sunCard.querySelector(".sun-rise").textContent = "--";
          sunCard.querySelector(".sun-set").textContent = "--";
        }
      }
      weatherUpdaters.push(update);
      update(); weatherIntervals.push(setInterval(update, 10 * 60 * 1000));
      return sunCard;
    }
    /* ═══ SINGLE CALL FUNCTION ═══ */
    function renderWeatherCards() {
      weatherUpdaters = [];
      weatherIntervals.forEach(clearInterval);
      weatherIntervals = [];
      const wrapper = document.createElement("div");
      wrapper.style.cssText = "display:flex; flex-direction:column; gap:5px; margin-bottom:0px;";
      const cards = [createTempCard(), createWindCard(), createHumidityCard(), createUVCard(), createCapeCard(), createSunCard()];
      for (let i = 0; i < cards.length; i += 3) {
        const row = document.createElement("div");
        row.style.cssText = "display:flex; gap:12px; flex-wrap:wrap;";
        cards.slice(i, i + 3).forEach(card => row.appendChild(card));
        wrapper.appendChild(row);
      }
      return wrapper;
    }
    /* ════════════════════════════════════════════════════════════════
    MODE SELECT CARD (1/2/3 LEPP)
    ════════════════════════════════════════════════════════════════ */
    function ensureModeSelectCardStyles() {
      const styleId = "mode-select-card-style";
      if (document.getElementById(styleId)) return;
      const s = document.createElement("style");
      s.id = styleId;
      s.textContent = `
        .mode-select-card {border: 1px solid #8a96b8; border-radius: 14px; margin-bottom: 5px; overflow: hidden; background: #eef1f7; font-family: 'Segoe UI', sans-serif; box-shadow: 0 2px 10px rgba(0,0,0,.06); transition: all .25s ease;}
        .mode-select-card:hover {box-shadow: 0 6px 18px rgba(0,0,0,.10);}
        .mode-select-card-header {background: #131a69; color: #fff; padding: 14px 18px; display: flex; align-items: center; gap: 10px;}
        .mode-select-card-title {font-size: 15px; font-weight: 600; line-height: 1;}
        .mode-select-card-body {padding: 16px 18px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;}
      `;
      document.head.appendChild(s);
    }
    function createModeSelectCardShell() {
      ensureModeSelectCardStyles();
      const card = document.createElement("div");
      card.className = "mode-select-card";
      const icon = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block;">
          <path d="M10 17h4V5H2v12h3"/>
          <path d="M14 9h4l4 4v4h-2"/>
          <circle cx="7" cy="17" r="2"/>
          <circle cx="17" cy="17" r="2"/>
        </svg>
      `;
      card.innerHTML = `
        <div class="mode-select-card-header">
          <div style="display:flex; align-items:center;">${icon}</div>
          <div class="mode-select-card-title">Número de LEPPs Ativas para Distribuição</div>
        </div>
        <div class="mode-select-card-body"></div>
      `;
      return card;
    }
    /* ════════════════════════════════════════════════════════════════
    LEPPs TABLE MODULE
    ════════════════════════════════════════════════════════════════ */
    function getLevelBadgeStyle(level) {
      if (!level) return {bg: "#999", color: "#fff"};
      const l = level.toUpperCase();
      if (l.includes("IV")) return {bg: "#c62828", color: "#fff"};
      if (l.includes("III")) return {bg: "#ef6c00", color: "#fff"};
      if (l.includes("II")) return {bg: "#fbc02d", color: "#000"};
      if (l.includes("I")) return {bg: "#1565c0", color: "#fff"};
      if (l.includes("MONITOR")) return {bg: "#2e7d32", color: "#fff"};
      return { bg: "#999", color: "#fff" };
    }
    async function createDecirLevelIVTable(containerId, prefillRows = null) {
      const container = document.getElementById(containerId) || $(containerId);
      if (!container) return;
      container.innerHTML = "";
      const corpOperNr = getCorpId();
      if (!leppVehicles || leppVehicles.length === 0) {
        if (typeof initLeppVehicles === "function") {
          await initLeppVehicles();
        }
      }
      const vehicles = leppVehicles || [];
      const MODE_TABLE_SIZES = {"1_ecin": [5], "1_ecin_1_elac": [5, 2], "brigada": [5, 5, 2]};
      const MODE_LABELS = {"1_ecin": "1 ECIN", "1_ecin_1_elac": "1 ECIN e 1 ELAC", "brigada": "BRIGADA"};
      const MODE_MAX_LEPP = {"1_ecin": 1, "1_ecin_1_elac": 2};      
      function distributeTables(sizesArray, numCards) {
        const result = [];
        for (let i = 0; i < numCards - 1; i++) {
          result.push(sizesArray[i] !== undefined ? [sizesArray[i]] : []);
        }
        result.push(sizesArray.slice(numCards - 1));
        return result;
      }      
      const styleId = "lepps-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style"); s.id = styleId;
        s.textContent = `
          .lepps-card {border: 1px solid #a8b4cc; border-radius: 14px; margin-bottom: 16px; overflow: hidden; background: #fff; font-family: 'Segoe UI', sans-serif; box-shadow: 0 2px 10px rgba(0,0,0,.06); transition: all .25s ease;}
          .lepps-card:hover {box-shadow: 0 6px 18px rgba(0,0,0,.10);}
          .lepps-card-header {background: #f8f9fc; padding: 14px 18px; display: flex; gap: 16px; align-items: flex-end; flex-wrap: wrap;}
          .lepps-level-badge{display:none; align-self:center; font-size:12px; font-weight:700; padding:6px 12px; border-radius:8px; white-space:nowrap;}
          .lepps-vehicles {display: flex; gap: 16px; padding: 5px 0px; background: #fff; border-top: 1px solid #eef1f5; border-bottom: 1px solid #eef1f5; align-items: flex-end; flex-wrap: wrap;}
          .lepps-selector-group {display: flex; flex-direction: column; gap: 5px; min-width: 200px;}
          .lepps-selector-group label {font-size: 14px; font-weight: 600; color: #5b6472; letter-spacing: .2px;}      
          .lepps-vehicles .lepps-selector-group label {font-size: 14px;}      
          .lepps-selector-group select {border: 1px solid #d7dde8; border-radius: 8px; padding: 6px 10px; font-size: 12px; color: #333; background: #fff; transition: all .2s ease;}
          .lepps-selector-group select:focus {outline: none; border-color: #131a69; box-shadow: 0 0 0 3px rgba(19,26,105,.12);}
          .lepps-selector-group.lepp-inline {flex-direction: row; align-items: center; gap: 8px;}
          .lepps-card-body-layout {display: flex; gap: 16px; padding: 14px 18px;}
          .lepps-table-wrap {flex: 1; min-width: 0;}
          .lepps-mini-map-wrap {width: 400px; min-width: 350px; min-height: 215px; border: 1px solid #d9e1ec; border-radius: 10px; overflow: hidden; background: #e5e8ec; position: relative; z-index: 0; isolation: isolate;}
          .mini-leaflet-map {width: 100%; height: 100%;}      
          .lepps-table {width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 12px;}
          .lepps-table th {background: #b8c2d1; color: #333; text-align: center; padding: 7px 8px; border: 1px solid #cfd5df; font-weight: 600; pointer-events: auto;}
          .lepps-table th.lepps-sub-th {background: #d3dae4; font-size: 11px;}
          .lepps-table td {padding: 4px 6px; border: 1px solid #d7dde8; text-align: center; height: 26px; background: #eceff3; color: #333;}
          .lepps-table td.lepps-ni-cell {background: #fff; outline: none; cursor: text; transition: .2s;}
          .lepps-table td.lepps-ni-cell:focus {background: #eef3ff;}
          .lepps-table td.lepps-func-cell {background: #dde2ea; color: #555; font-size: 11px; font-style: italic; font-weight: 600;}
          .lepps-date-input {border: 1px solid #c8d0db; border-radius: 6px; background: #fff; font-size: 11px; width: 150px; text-align: center; color: #333; font-family: 'Segoe UI', sans-serif; font-weight: 600; outline: none; padding: 5px; transition: .2s;}
          .lepps-date-input:focus {border-color: #131a69; box-shadow: 0 0 0 3px rgba(19,26,105,.12);}
          .lepps-date-input::placeholder {color: #999; font-weight: normal;}
          .lepps-date-input.lepps-date-invalid {border-color: #d13c3c; background: #fff5f5; box-shadow: 0 0 0 3px rgba(209,60,60,.12);}
          .btn-add[disabled] {opacity: .4; cursor: not-allowed; pointer-events: none;}
          .lepps-mode-badge {display: flex; align-items: center; gap: 8px; font-family: 'Segoe UI', sans-serif; font-size: 13px; color: #333;}
          .lepps-mode-badge .mode-tag {background: #131a69; color: #fff; padding: 4px 12px; border-radius: 999px; font-weight: 600; font-size: 12px;}
          .lepps-add-card-btn {margin-left: auto; width: 32px; height: 32px; border-radius: 50%; border: 1px solid #d7dde8; background: #fff; color: #131a69; font-size: 18px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all .2s ease;}
          .lepps-add-card-btn:hover {background: #131a69; color: #fff; transform: scale(1.08);}      
          @media (max-width: 768px) {
            .lepps-card-body-layout {flex-direction: column;}
            .lepps-mini-map-wrap {width: 100%; min-width: 0; height: 200px;}
          }
        `;
        document.head.appendChild(s);
      }      
      let currentMode = null;
      let leppFullData = [];
      let leppOptions = [];
      try {
        const [modeData, leppData] = await Promise.all([
          supabaseFetch(`decir_mode?corp_oper_nr=eq.${corpOperNr}&limit=1`),
          supabaseFetch(`decir_main_options?corp_oper_nr=eq.${corpOperNr}&type=eq.lepp&active=eq.true&order=sort_order`)
        ]);
        currentMode = modeData?.[0]?.mode || null;
        leppFullData = leppData || [];
        leppOptions = leppFullData;
      } catch(e) {
        console.error("Erro ao buscar mode/LEPPs:", e);
      }      
      const FUNC_LABELS = (rows) => {
        const labels = ["CE", "MP", "1º", "2º", "3º"];
        return Array.from({length: rows}, (_, i) => labels[i] || "");
      };      
      const VALID_MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
      function isValidOperationalTimestamp(value) {
        if (!value) return true;
        const txt = value.trim().toUpperCase();
        const m = txt.match(/^(\d{2})(\d{2})(\d{2})([A-Z]{3})(\d{2})$/);
        if (!m) return false;
        const day = Number(m[1]), hour = Number(m[2]), minute = Number(m[3]), month = m[4];
        if (day < 1 || day > 31) return false;
        if (hour > 23) return false;
        if (minute > 59) return false;
        if (!VALID_MONTHS.includes(month)) return false;
        return true;
      }      
      function validateDateInput(input) {
        const ok = isValidOperationalTimestamp(input.value);
        input.classList.toggle("lepps-date-invalid", !ok);
        input.title = ok ? "" : "Formato inválido. Use DDHHMMMÊSAA, ex: 060800JUN26";
      }      
      const makeTable = (rows) => {
        const table = document.createElement("table");
        table.className = "lepps-table";
        const thead = document.createElement("thead");
        const trh1 = document.createElement("tr");
        [1, 2].forEach(() => {
          const th = document.createElement("th");
          th.colSpan = 4; th.style.whiteSpace = "nowrap";
          const spanDe = document.createElement("span");
          spanDe.textContent = "De:"; spanDe.style.cssText = "font-size:12px; font-weight:700; margin-right:4px;";
          const inputDe = document.createElement("input");
          inputDe.type = "text"; inputDe.className = "lepps-date-input"; inputDe.placeholder = "010800JAN24"; inputDe.maxLength = 11;
          inputDe.addEventListener("input", () => {
            const pos = inputDe.selectionStart;
            inputDe.value = inputDe.value.toUpperCase();
            inputDe.setSelectionRange(pos, pos);
          });
          inputDe.addEventListener("blur", () => validateDateInput(inputDe));
          const spanAte = document.createElement("span");
          spanAte.textContent = "Até:"; spanAte.style.cssText = "font-size:12px; font-weight:700; margin-left:8px; margin-right:4px;";
          const inputAte = document.createElement("input");
          inputAte.type = "text"; inputAte.className = "lepps-date-input"; inputAte.placeholder = "012000JAN24"; inputAte.maxLength = 11;
          inputAte.addEventListener("input", () => {
            const pos = inputAte.selectionStart;
            inputAte.value = inputAte.value.toUpperCase();
            inputAte.setSelectionRange(pos, pos);
          });
          inputAte.addEventListener("blur", () => validateDateInput(inputAte));
          th.appendChild(spanDe); th.appendChild(inputDe); th.appendChild(spanAte); th.appendChild(inputAte);
          trh1.appendChild(th);
        });
        thead.appendChild(trh1);
        const trh2 = document.createElement("tr");
        [1, 2].forEach(() => {
          [{label: "N° Int.", width: "60px"}, {label: "Patente", width: "60px"}, {label: "Função", width: "60px"}, {label: "Nome", width: "300px"}].forEach(h => {
            const th = document.createElement("th");
            th.className = "lepps-sub-th"; th.textContent = h.label; th.style.width = h.width; th.style.minWidth = h.width;
            trh2.appendChild(th);
          });
        });
        thead.appendChild(trh2);
        table.appendChild(thead);
        const tbody = document.createElement("tbody");
        const funcLabels = FUNC_LABELS(rows);
        for (let r = 0; r < rows; r++) {
          const tr = document.createElement("tr");
          [1, 2].forEach(() => {
            const tdNI = document.createElement("td");
            tdNI.className = "lepps-ni-cell"; tdNI.contentEditable = true;
            tdNI.style.cssText = "width:60px; min-width:60px; max-width:60px;";
            const tdPatente = document.createElement("td");
            const tdFunc = document.createElement("td");
            tdFunc.className = "lepps-func-cell"; tdFunc.textContent = funcLabels[r];
            const tdNome = document.createElement("td");
            tdNome.style.textAlign = "left";
            tdNI.addEventListener("keydown", e => {
              if (/^\d$/.test(e.key) && tdNI.textContent.replace(/\D/g,"").length >= 3) e.preventDefault();
              else if (!/^\d$/.test(e.key) && !["Backspace","Delete","Tab"].includes(e.key)) e.preventDefault();
            });
            tdNI.addEventListener("input", async () => {
              const ni = tdNI.textContent.trim();
              if (ni.length === 3) {
                try {
                  const result = await supabaseFetch(`reg_elems?select=patent_abv,abv_name&n_int=eq.${ni}&corp_oper_nr=eq.${corpOperNr}&limit=1`);
                  if (result?.length) {tdPatente.textContent = result[0].patent_abv || ""; tdNome.textContent = result[0].abv_name || "";}
                  else {tdPatente.textContent = ""; tdNome.textContent = "";}
                } catch {tdPatente.textContent = ""; tdNome.textContent = "";}
              } else {tdPatente.textContent = ""; tdNome.textContent = "";}
            });
            tr.appendChild(tdNI); tr.appendChild(tdPatente); tr.appendChild(tdFunc); tr.appendChild(tdNome);
          });
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        return table;
      };      
      const makeCard = (tableSizes, opts = {}) => {
        const { showAddButton = true } = opts;
        const cardMapId = "map_" + Math.random().toString(36).substr(2, 9);
        let localMapInstance = null;
        let localMarker = null;
        const quartelSede = leppFullData.find(l => l.name?.toUpperCase().trim() === "QUARTEL SEDE");
        const defaultCoords = (quartelSede && quartelSede.lat && quartelSede.long && quartelSede.lat !== "NULL" && quartelSede.long !== "NULL")
          ? [parseFloat(quartelSede.lat), parseFloat(quartelSede.long)]
          : [39.5, -8.0];
        const card = document.createElement("div");
        card.className = "lepps-card";
        card.dataset.leppId = "";        
        const makeVehGrp = (label, cls) => {
          const grp = document.createElement("div"); grp.className = "lepps-selector-group lepp-inline";
          const lbl = document.createElement("label"); lbl.textContent = label;
          const sel = document.createElement("select"); sel.className = cls;
          const emptyOpt = document.createElement("option");
          emptyOpt.value = ""; emptyOpt.textContent = "— Selecionar —"; sel.appendChild(emptyOpt);
          vehicles.forEach(v => {const o = document.createElement("option"); o.value = v; o.textContent = v; sel.appendChild(o);});
          grp.appendChild(lbl); grp.appendChild(sel);
          return grp;
        };        
        const header = document.createElement("div");
        header.className = "lepps-card-header";
        const leppGrp = document.createElement("div");
        leppGrp.className = "lepps-selector-group lepp-inline";
        const leppLbl = document.createElement("label");
        leppLbl.textContent = "Local Estratégico de Pré-Posicionamento:";
        const leppSel = document.createElement("select");
        const emptyLepp = document.createElement("option");
        emptyLepp.value = ""; emptyLepp.textContent = "— Selecionar —";
        leppSel.appendChild(emptyLepp);
        leppOptions.forEach(l => {const o = document.createElement("option"); o.value = l.id; o.textContent = l.name; leppSel.appendChild(o);});
        leppGrp.appendChild(leppLbl); leppGrp.appendChild(leppSel);
        header.appendChild(leppGrp);
        header.appendChild(makeVehGrp("Veículo para Rendição:", "sel-rend"));        
        if (showAddButton) {
          const addCardBtn = document.createElement("button");
          addCardBtn.type = "button"; addCardBtn.className = "lepps-add-card-btn";
          addCardBtn.textContent = "+"; addCardBtn.title = "Adicionar novo card igual";
          addCardBtn.addEventListener("click", () => {
            const totalCards = cardsContainer.querySelectorAll(".lepps-card").length;
            const newCard = makeCard(tableSizes, {showAddButton: totalCards < 2});
            card.insertAdjacentElement("afterend", newCard);
          });
          header.appendChild(addCardBtn);
        }
        card.appendChild(header);        
        const bodyLayout = document.createElement("div");
        bodyLayout.className = "lepps-card-body-layout";
        const tableWrap = document.createElement("div");
        tableWrap.className = "lepps-table-wrap";
        (tableSizes || []).forEach(size => {
          const block = document.createElement("div");
          block.className = "lepps-table-block";
          const vehicles_div = document.createElement("div");
          vehicles_div.className = "lepps-vehicles";
          const levelBadge = document.createElement("div");
          levelBadge.className = "lepps-level-badge";
          levelBadge.style.display = "none";
          vehicles_div.appendChild(levelBadge);
          vehicles_div.appendChild(makeVehGrp("Veículo Alocado:", "sel-alocado"));
          block.appendChild(vehicles_div);
          block.appendChild(makeTable(size));
          tableWrap.appendChild(block);
        });      
        const miniMapWrap = document.createElement("div");
        miniMapWrap.className = "lepps-mini-map-wrap";
        miniMapWrap.innerHTML = `<div id="${cardMapId}" class="mini-leaflet-map"></div>`;
        bodyLayout.appendChild(tableWrap);
        bodyLayout.appendChild(miniMapWrap);
        card.appendChild(bodyLayout);        
        function showQuartelSedeFallbackMarker() {
          if (quartelSede && quartelSede.lat && quartelSede.long && quartelSede.lat !== "NULL" && quartelSede.long !== "NULL") {
            localMarker = L.marker(defaultCoords)
              .addTo(localMapInstance)
              .bindPopup(`<b>${quartelSede.name}</b>`)
              .openPopup();
          }
        }
        function moveMapToLepp(selectedId) {
          if (localMarker && localMapInstance) {
            localMapInstance.removeLayer(localMarker);
            localMarker = null;
          }
          if (!localMapInstance) return;
          const match = leppFullData.find(l => Number(l.id) === selectedId);
          if (!match) {
            localMapInstance.setView(defaultCoords, 19);
            showQuartelSedeFallbackMarker();
            console.warn(`LEPP com id ${selectedId} não foi encontrada (pode estar inativa).`);
            return;
          }
          if (match.lat && match.long && match.lat !== "NULL" && match.long !== "NULL") {
            const lat = parseFloat(match.lat);
            const lng = parseFloat(match.long);
            localMarker = L.marker([lat, lng])
              .addTo(localMapInstance)
              .bindPopup(`<b>${match.name}</b>`)
              .openPopup();
            localMapInstance.setView([lat, lng], 19, {animate: true, duration: 1});
          } else {
            localMapInstance.setView(defaultCoords, 19);
            showQuartelSedeFallbackMarker();
            console.warn(`A LEPP "${match.name}" está registada mas não possui coordenadas válidas (lat/long).`);
          }
        }
        leppSel.addEventListener("change", () => {
          const selectedId = Number(leppSel.value);
          card.dataset.leppId = selectedId || "";
          moveMapToLepp(selectedId);
        });        
        setTimeout(() => {
          if (typeof L !== 'undefined' && document.getElementById(cardMapId)) {
            localMapInstance = L.map(cardMapId, {
              zoomControl: false,
              attributionControl: false
            }).setView(defaultCoords, 19);
            L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}').addTo(localMapInstance);
            L.control.zoom({ position: 'topright' }).addTo(localMapInstance);
            localMapInstance.invalidateSize();
            const preselectedId = Number(leppSel.value);
            if (preselectedId) {
              moveMapToLepp(preselectedId);
              setTimeout(() => {
                if (localMapInstance) {
                  localMapInstance.invalidateSize();
                  moveMapToLepp(preselectedId);
                }
              }, 275);
            } else {
              showQuartelSedeFallbackMarker();
            }
          }
        }, 50);
        return card;
      };
      const modeBadge = document.createElement("div");
      modeBadge.className = "lepps-mode-badge";
      const modeLabel = MODE_LABELS[currentMode] || (currentMode || "Não definido");
      modeBadge.innerHTML = `<span>Modo ativo:</span><span class="mode-tag">${modeLabel}</span>`;      
      const footerOptionsInit = document.getElementById("decir-leveliv-options");
      const footerInit = footerOptionsInit?.parentElement;
      if (footerInit) {
        const existingBadge = footerInit.querySelector(".lepps-mode-badge");
        if (existingBadge) existingBadge.remove();        
        footerInit.style.display = "flex";
        footerInit.style.justifyContent = "space-between";
        footerInit.style.alignItems = "center";
        footerInit.insertBefore(modeBadge, footerOptionsInit);
      }      
      const modeSizes = MODE_TABLE_SIZES[currentMode] || [5];
      const modeSelectCard = createModeSelectCardShell();
      const btnWrapper = modeSelectCard.querySelector(".mode-select-card-body");
      const cardsContainer = document.createElement("div");
      window._decirLevelIVCardsContainer = cardsContainer;
      window._decirLevelIVCurrentMode = currentMode;      
      [1, 2, 3].forEach(n => {
        const btn = document.createElement("button");
        btn.textContent = n === 1 ? "1 LEPP" : `${n} LEPPs`;
        btn.className = "btn btn-add"; btn.style.minWidth = "120px";
        const maxLepp = MODE_MAX_LEPP[currentMode];
        if (maxLepp && n > maxLepp) {btn.disabled = true; btn.title = "Não disponível para este modo";}
        btn.addEventListener("click", () => {
          const isActive = btn.classList.contains("active");
          btnWrapper.querySelectorAll(".btn-add").forEach(b => b.classList.remove("active"));          
          if (isActive) {
            cardsContainer.innerHTML = "";
            return;
          }
          btn.classList.add("active");
          cardsContainer.innerHTML = "";
          const distribution = distributeTables(modeSizes, n);
          for (let i = 0; i < n; i++) {
            cardsContainer.appendChild(makeCard(distribution[i], {showAddButton: i < 2}));
          }
        });
        btnWrapper.appendChild(btn);
      });      
      container.appendChild(modeSelectCard);
      container.appendChild(cardsContainer);      
      if (prefillRows && prefillRows.length) {
        function formatTimestampToOperational(ts) {
          if (!ts) return "";
          const m = String(ts).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
          if (!m) return "";
          const [, year, month, day, hour, minute] = m;
          const monthNames = {"01":"JAN","02":"FEV","03":"MAR","04":"ABR","05":"MAI","06":"JUN","07":"JUL","08":"AGO","09":"SET","10":"OUT","11":"NOV","12":"DEZ"};
          return `${day}${hour}${minute}${monthNames[month] || ""}${year.slice(2)}`;
        }
        function computeBlockSize(row) {
          const positions = [[row.t1_ce, row.t2_ce], [row.t1_mp, row.t2_mp], [row.t1_1, row.t2_1], [row.t1_2, row.t2_2], [row.t1_3, row.t2_3]];
          let lastFilled = -1;
          positions.forEach(([a, b], idx) => {
            if ((a && a !== "") || (b && b !== "")) lastFilled = idx;
          });
          return lastFilled >= 0 ? lastFilled + 1 : 5;
        }
        function shiftHasData(row, prefix) {
          return [`${prefix}_ce`, `${prefix}_mp`, `${prefix}_1`, `${prefix}_2`, `${prefix}_3`]
            .some(field => row[field] != null && row[field] !== "");
        }
        function hideShiftColumns(block, shiftIndex) {
          const table = block.querySelector(".lepps-table");
          if (!table) return;
          table.querySelectorAll("tbody tr").forEach(tr => {
            for (let i = shiftIndex * 4; i < shiftIndex * 4 + 4; i++) {
              if (tr.children[i]) tr.children[i].style.display = "none";
            }
          });
        }
        function populateCardFromRows(cardEl, groupRows) {
          const firstRow = groupRows[0];
          cardEl.dataset.leppId = firstRow.lepp_id || "";
          const leppSelEl = cardEl.querySelector(".lepps-selector-group.lepp-inline select");
          if (leppSelEl && firstRow.lepp_id) {
            leppSelEl.value = firstRow.lepp_id;
            leppSelEl.dispatchEvent(new Event("change"));
          }
          const rendSel = cardEl.querySelector(".sel-rend");
          if (rendSel) rendSel.value = firstRow.vehicle_relief || "";
          const blocks = cardEl.querySelectorAll(".lepps-table-block");
          blocks.forEach((block, i) => {
            const row = groupRows[i];
            if (!row) return;
            const alocSel = block.querySelector(".sel-alocado");
            if (alocSel) alocSel.value = row.vehicle_allocated || "";
            const levelBadge = block.querySelector(".lepps-level-badge");
            if (levelBadge) {
              if (row.level_snapshot) {
                const style = getLevelBadgeStyle(row.level_snapshot);
                levelBadge.textContent = row.level_snapshot;
                levelBadge.style.background = style.bg;
                levelBadge.style.color = style.color;
                levelBadge.style.display = "inline-flex";
              } else {
                levelBadge.style.display = "none";
              }
            }
            const inputs = block.querySelectorAll(".lepps-date-input");
            const setDateInput = (input, value) => {
              if (!input) return;
              input.value = formatTimestampToOperational(value);
              validateDateInput(input);
            };
            setDateInput(inputs[0], row.t1_from); setDateInput(inputs[1], row.t1_to);
            setDateInput(inputs[2], row.t2_from); setDateInput(inputs[3], row.t2_to);
            const trRows = block.querySelectorAll("tbody tr");
            const fillNI = (rowPos, shiftOffset, value) => {
              if (!trRows[rowPos] || value == null || value === "") return;
              const cellIndex = shiftOffset * 4;
              const tdNI = trRows[rowPos].querySelectorAll("td")[cellIndex];
              if (tdNI) {
                tdNI.textContent = value;
                tdNI.dispatchEvent(new Event("input"));
              }
            };
            fillNI(0, 0, row.t1_ce); fillNI(1, 0, row.t1_mp); fillNI(2, 0, row.t1_1); fillNI(3, 0, row.t1_2); fillNI(4, 0, row.t1_3);
            fillNI(0, 1, row.t2_ce); fillNI(1, 1, row.t2_mp); fillNI(2, 1, row.t2_1); fillNI(3, 1, row.t2_2); fillNI(4, 1, row.t2_3);
            if (!shiftHasData(row, "t1")) hideShiftColumns(block, 0);
            if (!shiftHasData(row, "t2")) hideShiftColumns(block, 1);
          });
        }        
        const layoutMode = prefillRows[0].mode_snapshot || currentMode;
        const layoutSizes = MODE_TABLE_SIZES[layoutMode] || [5];
        const sortedRows = [...prefillRows].sort((a, b) => (a.card_order || 0) - (b.card_order || 0));
        const groups = [];
        const groupIndexByLepp = new Map();
        sortedRows.forEach(row => {
          const key = row.lepp_id ?? `no-lepp-${groups.length}`;
          if (!groupIndexByLepp.has(key)) {
            groupIndexByLepp.set(key, groups.length);
            groups.push([]);
          }
          groups[groupIndexByLepp.get(key)].push(row);
        });
        const numCards = groups.length;
        cardsContainer.innerHTML = "";
        groups.forEach((groupRows, i) => {
          const tableSizesForCard = groupRows.map(row => computeBlockSize(row));
          const cardEl = makeCard(tableSizesForCard, {showAddButton: i < 2});
          cardsContainer.appendChild(cardEl);
          populateCardFromRows(cardEl, groupRows);
        });
        const matchingBtn = Array.from(btnWrapper.querySelectorAll(".btn-add"))[numCards - 1];
        if (matchingBtn) matchingBtn.classList.add("active");
      }
      const options = document.getElementById("decir-leveliv-options");
      if (options) options.style.display = "flex";
    }
    function getOperationDate() {
      const input = document.querySelector(".lepps-date-input");
      if (!input || !input.value) return null;
      const txt = input.value.trim().toUpperCase();
      const m = txt.match(/^(\d{2})(\d{4})([A-Z]{3})(\d{2})$/);
      if (!m) return null;      
      const months = {JAN: "01", FEV: "02", MAR: "03", ABR: "04", MAI: "05", JUN: "06", JUL: "07", AGO: "08", SET: "09", OUT: "10", NOV: "11", DEZ: "12"};
      const formattedMonth = months[m[3]];
      if (!formattedMonth) return null;      
      return `20${m[4]}-${formattedMonth}-${m[1]}`;
    }
    function parseOperationalTimestamp(value) {
      if (!value) return null;
      const txt = value.trim().toUpperCase();
      const m = txt.match(/^(\d{2})(\d{4})([A-Z]{3})(\d{2})$/);
      if (!m) return null;      
      const months = {JAN: "01", FEV: "02", MAR: "03", ABR: "04", MAI: "05", JUN: "06", JUL: "07", AGO: "08", SET: "09", OUT: "10", NOV: "11", DEZ: "12"};
      const year = `20${m[4]}`;
      const month = months[m[3]];
      const day = m[1];
      const hourMinute = `${m[2].slice(0, 2)}:${m[2].slice(2, 4)}:00`;      
      return `${year}-${month}-${day} ${hourMinute}`;
    }
    async function saveLeppLevelIV() {
      const corp_oper_nr = String(getCorpId()).padStart(4, '0');
      const operation_date = getOperationDate();
      const levelSnapshot = document.querySelector(".level-card .level-selector-group select")?.value || null;
      if (!operation_date) {
        alert("Preencha a data 'De:' do primeiro turno com um formato válido (ex: 060800JUN26).");
        return;
      }
      if (!window._decirLevelIVCardsContainer) {
        alert("Nenhum planeamento ativo para gravar.");
        return;
      }
      const levelIvFilter = `corp_oper_nr=eq.${corp_oper_nr}&operation_date=eq.${operation_date}`;
      let levelIvBackup = [];
      let levelIvDeleted = false;
      try {
        const backupRes = await fetch(`${SUPABASE_URL}/rest/v1/decir_lepp_leveliv?${levelIvFilter}&select=*`, {headers: getSupabaseHeaders()});
        if (!backupRes.ok) throw new Error("Erro ao ler o planeamento existente: " + await backupRes.text());
        levelIvBackup = (await backupRes.json()).map(({id, ...rest}) => rest);
        const delRes = await fetch(`${SUPABASE_URL}/rest/v1/decir_lepp_leveliv?${levelIvFilter}`, {
          method: "DELETE",
          headers: getSupabaseHeaders()
        });
        if (!delRes.ok) throw new Error("Erro ao substituir o planeamento: " + await delRes.text());
        levelIvDeleted = true;
        const rows = [];
        let orderCounter = 0;
        function getNI(rowsList, rowPos, shiftOffset) {
          if (!rowsList[rowPos]) return null;
          const cellIndex = shiftOffset * 4;
          const text = rowsList[rowPos].querySelectorAll("td")[cellIndex]?.textContent.trim();
          if (!text) return null;
          return /^\d+$/.test(text) ? text.padStart(3, '0') : text;
        }
        const cards = window._decirLevelIVCardsContainer.querySelectorAll(".lepps-card");
        cards.forEach((cardEl) => {
          const leppId = Number(cardEl.dataset.leppId) || null;
          const vehicleRelief = cardEl.querySelector(".sel-rend")?.value || null;
          const blocks = cardEl.querySelectorAll(".lepps-table-block");      
          blocks.forEach((block) => {
            orderCounter++;
            const table = block.querySelector(".lepps-table");
            if (!table) return;
            const inputs = table.querySelectorAll(".lepps-date-input") || [];
            const trRows = table.querySelectorAll("tbody tr") || [];
            rows.push({corp_oper_nr, operation_date, card_order: orderCounter, lepp_id: leppId, vehicle_allocated: block.querySelector(".sel-alocado")?.value || null,
                       vehicle_relief: vehicleRelief, mode_snapshot: window._decirLevelIVCurrentMode || null, level_snapshot: levelSnapshot,
                       t1_from: parseOperationalTimestamp(inputs[0]?.value), t1_to: parseOperationalTimestamp(inputs[1]?.value), t1_ce: getNI(trRows, 0, 0), t1_mp: getNI(trRows, 1, 0),
                       t1_1: getNI(trRows, 2, 0), t1_2: getNI(trRows, 3, 0), t1_3: getNI(trRows, 4, 0),
                       t2_from: parseOperationalTimestamp(inputs[2]?.value), t2_to: parseOperationalTimestamp(inputs[3]?.value), t2_ce: getNI(trRows, 0, 1), t2_mp: getNI(trRows, 1, 1),
                       t2_1: getNI(trRows, 2, 1), t2_2: getNI(trRows, 3, 1), t2_3: getNI(trRows, 4, 1)
                      });});});
        if (rows.length) {
          const response = await fetch(`${SUPABASE_URL}/rest/v1/decir_lepp_leveliv`, {
            method: "POST",
            headers: getSupabaseHeaders(),
            body: JSON.stringify(rows)
          });
          if (!response.ok) {
            throw new Error(await response.text());
          }
        }
        alert("Planeamento gravado com sucesso.");
      } catch (err) {
        console.error("Erro na gravação Level IV:", err);
        if (levelIvDeleted && levelIvBackup.length) {
          try {
            const restoreRes = await fetch(`${SUPABASE_URL}/rest/v1/decir_lepp_leveliv`, {
              method: "POST",
              headers: getSupabaseHeaders(),
              body: JSON.stringify(levelIvBackup)
            });
            if (!restoreRes.ok) console.error("Falha ao repor o planeamento anterior:", await restoreRes.text());
          } catch (restoreErr) {
            console.error("Falha ao repor o planeamento anterior:", restoreErr);
          }
        }
        alert("Erro ao gravar o planeamento. O planeamento anterior foi mantido.\n\n" + (err.message || ""));
      }
    }
    /* ════════════════════════════════════════════════════════════════
    LEPPs LOAD MODULE — Card de Meses + Modal de Calendário
    ════════════════════════════════════════════════════════════════ */
    const LEVELIV_MONTH_LABELS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const LEVELIV_WEEKDAY_LABELS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];
    async function createLevelIVMonthsCard(corpOperNr, onNewPlan, onDaySelected) {
      const styleId = "leveliv-months-style";
      if (!document.getElementById(styleId)) {
        const s = document.createElement("style");
        s.id = styleId;
        s.textContent = `
          .leveliv-months-card{border:1px solid #a8b4cc; border-radius:14px; margin-bottom:16px; margin-top:-20px; overflow:hidden; background:#fff; font-family:'Segoe UI',sans-serif; box-shadow:0 2px 10px rgba(0,0,0,.06);}
          .leveliv-months-header{background:#131a69; color:#fff; padding:12px 18px; font-size:14px; font-weight:700; display:flex; align-items:center; justify-content:space-between;}
          .leveliv-months-body{padding:16px 18px; display:flex; gap:12px; flex-wrap:wrap;}
          .leveliv-month-btn{border:1px solid #d7dde8; border-radius:10px; background:#f8f9fc; color:#131a69; font-weight:600; font-size:13px; padding:10px 16px; cursor:pointer; transition:.2s; display:flex; flex-direction:column; align-items:center; gap:2px; min-width:110px;}
          .leveliv-month-btn:hover{background:#131a69; color:#fff; transform:translateY(-2px); box-shadow:0 4px 10px rgba(19,26,105,.25);}
          .leveliv-month-count{font-size:11px; font-weight:400; opacity:.75;}
          .leveliv-new-plan-btn{border:none; border-radius:10px; background:#1f8f4d; color:#fff; font-weight:700; font-size:13px; padding:10px 18px; cursor:pointer; transition:.2s;}
          .leveliv-new-plan-btn:hover{background:#17703c;}
          .leveliv-empty-msg{padding:16px 18px; color:#777; font-size:13px; font-style:italic;}
          .leveliv-year-selector{display:flex; align-items:center; gap:8px; padding:14px 18px 0 18px;}
          .leveliv-year-selector label{font-size:12px; font-weight:700; color:#131a69; text-transform:uppercase; letter-spacing:.4px;}
          .leveliv-year-selector select{border:1px solid #d7dde8; border-radius:8px; background:#f8f9fc; color:#131a69; font-weight:600; font-size:13px; padding:6px 10px; cursor:pointer;}
          .leveliv-year-empty-msg{padding:12px 18px 4px 18px; color:#777; font-size:13px; font-style:italic;}
          .leveliv-modal-overlay{position:fixed; inset:0; background:rgba(10,14,30,.55); display:flex; justify-content:center; align-items:center; z-index:2000; backdrop-filter:blur(2px);}
          .leveliv-modal-box{width:420px; max-width:94vw; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 18px 45px rgba(0,0,0,.35); animation:levelivModalIn .18s ease;}
          @keyframes levelivModalIn{from{opacity:0; transform:translateY(12px);}to{opacity:1; transform:none;}}
          .leveliv-modal-header{background:#7a0c16; color:#fff; padding:18px 20px; text-align:center; display:flex; justify-content:center; align-items:center;}
          .leveliv-modal-header-left{display:flex; flex-direction:column; align-items:center; width:100%;}
          .leveliv-modal-title{font-size:20px; font-weight:700; color:#fff;}
          .leveliv-modal-body{padding:20px 20px 20px;}
          .leveliv-calendar-weekdays{display:grid; grid-template-columns:repeat(7,1fr); gap:6px; margin-top:4px; margin-bottom:16px;}
          .leveliv-calendar-weekdays span{text-align:center; font-size:11px; font-weight:700; color:#666; letter-spacing:.3px;}
          .leveliv-calendar-grid{display:grid; grid-template-columns:repeat(7,1fr); gap:6px;}
          .leveliv-calendar-day{min-height:38px; display:flex; align-items:center; justify-content:center; border-radius:8px; font-size:13px; color:#b8b8b8; transition:.2s;}
          .leveliv-calendar-day.has-data{background:#7a0c16; color:#fff; font-weight:700; cursor:pointer;}
          .leveliv-calendar-day.has-data:hover{background:#9e1220; transform:scale(1.06); box-shadow:0 3px 8px rgba(19,26,105,.30);}
          .leveliv-calendar-day.empty-cell{visibility:hidden;}
          .leveliv-modal-footer{border-top:1px solid #ececec; background:#fafafa; padding:14px 20px; display:flex; justify-content:space-between; align-items:center;}
          .leveliv-footer-info{font-size:13px; color:#666;}
          .leveliv-footer-close{border:none; background:#7a0c16; color:#fff; padding:8px 18px; border-radius:8px; cursor:pointer; font-weight:600;}
          .leveliv-footer-close:hover{background:#9e1220;}
        `;
        document.head.appendChild(s);
      }
      const card = document.createElement("div");
      card.className = "leveliv-months-card";
      const header = document.createElement("div");
      header.className = "leveliv-months-header";
      header.innerHTML = `<span>Planeamentos EPE DECIR Níveis III e IV</span>`;
      const newPlanBtn = document.createElement("button");
      newPlanBtn.type = "button"; newPlanBtn.className = "leveliv-new-plan-btn";
      newPlanBtn.textContent = "+ Novo Planeamento";
      newPlanBtn.addEventListener("click", () => onNewPlan?.());
      header.appendChild(newPlanBtn);
      card.appendChild(header);
      const yearSelector = document.createElement("div");
      yearSelector.className = "leveliv-year-selector";
      const yearLabel = document.createElement("label");
      yearLabel.textContent = "Ano:";
      yearLabel.htmlFor = "leveliv-year-select";
      const yearSelect = document.createElement("select");
      yearSelect.id = "leveliv-year-select";
      for (let y = 2026; y <= 2036; y++) {
        const opt = document.createElement("option");
        opt.value = String(y);
        opt.textContent = String(y);
        yearSelect.appendChild(opt);
      }
      yearSelector.appendChild(yearLabel);
      yearSelector.appendChild(yearSelect);
      const body = document.createElement("div");
      body.className = "leveliv-months-body";
      let dates = [];
      try {
        const data = await supabaseFetch(`decir_lepp_leveliv?select=operation_date&corp_oper_nr=eq.${corpOperNr}&order=operation_date.desc`);
        dates = (data || []).map(r => r.operation_date);
      } catch (e) {
        console.error("Erro ao buscar datas de EPE DECIR Nível IV:", e);
      }
      if (!dates.length) {
        const emptyMsg = document.createElement("div");
        emptyMsg.className = "leveliv-empty-msg";
        emptyMsg.textContent = "Ainda não existem planeamentos registados.";
        card.appendChild(emptyMsg);
        return card;
      }
      const monthMap = new Map();
      dates.forEach(d => {
        const key = d.slice(0, 7);
        if (!monthMap.has(key)) monthMap.set(key, new Set());
        monthMap.get(key).add(d);
      });
      function renderMonthsForYear(selectedYear) {
        body.innerHTML = "";
        const keysOfYear = Array.from(monthMap.keys())
          .filter(k => k.startsWith(String(selectedYear)))
          .sort().reverse();
        if (!keysOfYear.length) {
          const yearEmptyMsg = document.createElement("div");
          yearEmptyMsg.className = "leveliv-year-empty-msg";
          yearEmptyMsg.textContent = `Sem planeamentos registados em ${selectedYear}.`;
          body.appendChild(yearEmptyMsg);
          return;
        }
        keysOfYear.forEach(key => {
          const [year, month] = key.split("-");
          const monthLabel = LEVELIV_MONTH_LABELS[Number(month) - 1];
          const daysSet = monthMap.get(key);
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "leveliv-month-btn";
          btn.innerHTML = `<span>${monthLabel} ${year}</span><span class="leveliv-month-count">${daysSet.size} dia${daysSet.size !== 1 ? "s" : ""} registados</span>`;
          btn.addEventListener("click", () => {
            openLevelIVCalendarModal(Number(year), Number(month), daysSet, onDaySelected);
          });
          body.appendChild(btn);
        });
      }
      const yearsWithData = Array.from(new Set(Array.from(monthMap.keys()).map(k => k.slice(0, 4)))).sort();
      const mostRecentYearWithData = yearsWithData[yearsWithData.length - 1];
      const defaultYear = (mostRecentYearWithData && Number(mostRecentYearWithData) >= 2026 && Number(mostRecentYearWithData) <= 2036)
        ? mostRecentYearWithData
        : String(new Date().getFullYear());
      yearSelect.value = defaultYear;
      yearSelect.addEventListener("change", () => renderMonthsForYear(yearSelect.value));
      card.appendChild(yearSelector);
      card.appendChild(body);
      renderMonthsForYear(yearSelect.value);
      return card;
    }
    function openLevelIVCalendarModal(year, month, daysSet, onDaySelected) {
      const overlay = document.createElement("div");
      overlay.className = "leveliv-modal-overlay";
      const box = document.createElement("div");
      box.className = "leveliv-modal-box";
      overlay.appendChild(box);
      const modalHeader = document.createElement("div");
      modalHeader.className = "leveliv-modal-header";
      const left = document.createElement("div");
      left.className = "leveliv-modal-header-left";
      const title = document.createElement("div");
      title.className = "leveliv-modal-title";
      title.textContent = `${LEVELIV_MONTH_LABELS[month - 1]} ${year}`;
      left.appendChild(title);
      modalHeader.appendChild(left);
      box.appendChild(modalHeader);
      const body = document.createElement("div");
      body.className = "leveliv-modal-body";
      box.appendChild(body);
      const weekdaysRow = document.createElement("div");
      weekdaysRow.className = "leveliv-calendar-weekdays";
      LEVELIV_WEEKDAY_LABELS.forEach(w => {
        const span = document.createElement("span");
        span.textContent = w;
        weekdaysRow.appendChild(span);
      });
      body.appendChild(weekdaysRow);
      const grid = document.createElement("div");
      grid.className = "leveliv-calendar-grid";
      body.appendChild(grid);
      const firstOfMonth = new Date(year, month - 1, 1);
      const totalDays = new Date(year, month, 0).getDate();
      const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;
      for (let i = 0; i < leadingBlanks; i++) {
        const blank = document.createElement("div");
        blank.className = "leveliv-calendar-day empty-cell";
        grid.appendChild(blank);
      }
      for (let day = 1; day <= totalDays; day++) {
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const cell = document.createElement("div");
        cell.className = "leveliv-calendar-day";
        cell.textContent = day;
        if (daysSet.has(dateStr)) {
          cell.classList.add("has-data");
          cell.title = "Clique para carregar este planeamento";
          cell.addEventListener("click", () => {
            overlay.remove();
            onDaySelected?.(dateStr);
          });
        }
        grid.appendChild(cell);
      }
      const footer = document.createElement("div");
      footer.className = "leveliv-modal-footer";
      const info = document.createElement("div");
      info.className = "leveliv-footer-info";
      info.textContent = `${daysSet.size} dia${daysSet.size !== 1 ? "s" : ""} registado${daysSet.size !== 1 ? "s" : ""}`;
      const btnClose = document.createElement("button");
      btnClose.className = "leveliv-footer-close";
      btnClose.textContent = "Fechar";
      btnClose.onclick = () => overlay.remove();
      footer.appendChild(info);
      footer.appendChild(btnClose);
      box.appendChild(footer);
      document.body.appendChild(overlay);
    }

    /* usadas por window[...] no carregamento das tabelas de registo */
    window.updateAllDecirValues = updateAllDecirValues;
    window.updateAllValuesSbaOpat = updateAllValuesSbaOpat;
    })();
