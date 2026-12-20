    /*=======================================
    RECURSOS HUMANOS (CB360)
    ======================================= */
    (() => {
      /* ----------------------------- estilos ----------------------------- */
      if (!document.getElementById('rh-css')) {
        const css = document.createElement('style');
        css.id = 'rh-css';
        css.textContent = `
          .major-card-header.header-orange {background: linear-gradient(135deg, #f39c12, #d35400); color: #000; border-bottom: 1px solid #bc4b00; padding: 5px 18px; font-size: 12px; font-weight: 600; letter-spacing: 0.05em; display: flex; align-items: center; gap: 8px; text-shadow: 0 1px 2px rgba(0,0,0,0.25);}
          .btn-toggle {background-color: #f97316; border-bottom: 2px solid #ea580c;}
          .btn-toggle.active {background-color: #6b7280; border-bottom: 2px solid #4b5563; transform: translateY(1px); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);}
          .major-card-header > svg.rh-ico {opacity: .9; vertical-align: middle;}
          .rh-imr6 {margin-right: 6px;}
          .major-card-footer > .rh-note {font-size: 11px; color: #222;}
          #page-employees > .major-card > .major-card-body {font-family: 'Segoe UI', sans-serif;}
          #annual-eip-shift-map > .major-card > .major-card-body, #eligibility-subs-shift > .major-card > .major-card-body, #priority-scheduling-map > .major-card > .major-card-body, #vacation-scheduling-map > .major-card > .major-card-body, #salary-processing-map > .major-card > .major-card-body, #individual-records > .major-card > .major-card-body, #vacation-scheduling > .major-card > .major-card-body, #dashboard-rh > .major-card > .major-card-body, #employee-registration > .major-card > .major-card-body, #page-vacations-request-rh > .major-card > .major-card-body {background: #efefef;}
          #annual-eip-shift-map [class$="-wrapper"], #eligibility-subs-shift [class$="-wrapper"], #priority-scheduling-map [class$="-wrapper"], #vacation-scheduling-map [class$="-wrapper"], #salary-processing-map [class$="-wrapper"] {background: transparent !important; padding: 0 !important; box-shadow: none !important; border: 0 !important;}
          #annual-eip-shift-map [class$="-title"], #eligibility-subs-shift [class$="-title"], #priority-scheduling-map [class$="-title"], #vacation-scheduling-map [class$="-title"], #salary-processing-map [class$="-title"] {display: flex; align-items: center; gap: 8px; color: #2c3e50 !important; font-size: 13px !important; font-weight: 800 !important; letter-spacing: .4px;}
          #annual-eip-shift-map [class*="badge-rh"], #eligibility-subs-shift [class*="badge-rh"], #priority-scheduling-map [class*="badge-rh"], #vacation-scheduling-map [class*="badge-rh"], #salary-processing-map [class*="badge-rh"], #individual-records [class*="badge-rh"], #vacation-scheduling [class*="badge-rh"] {background: #c62828 !important; color: #fff !important; border-radius: 5px !important;}
          #annual-eip-shift-map select, #eligibility-subs-shift select, #priority-scheduling-map select, #vacation-scheduling-map select, #salary-processing-map select, #individual-records select, #vacation-scheduling select {height: 30px; padding: 0 10px !important; border: 1px solid #c8c8c8 !important; border-radius: 8px !important; background: #fff !important; color: #2c3e50; font-weight: 700; box-shadow: none !important;}
          #annual-eip-shift-map select:focus, #eligibility-subs-shift select:focus, #priority-scheduling-map select:focus, #vacation-scheduling-map select:focus, #salary-processing-map select:focus, #individual-records select:focus, #vacation-scheduling select:focus {border-color: #c0392b !important; box-shadow: 0 0 0 2px rgba(192,57,43,.12) !important; outline: none;}
          #annual-eip-shift-map [class$="-container"], #eligibility-subs-shift [class$="-container"], #priority-scheduling-map [class$="-container"], #vacation-scheduling-map [class$="-container"], #salary-processing-map [class$="-container"] {background: #fff !important; border: 1px solid #e3e7eb !important; border-radius: 12px !important; box-shadow: 0 1px 3px rgba(0,0,0,.05); scrollbar-width: thin !important; scrollbar-color: #e57373 #fbe9e7;}
          #annual-eip-shift-map [class$="-container"]::-webkit-scrollbar, #eligibility-subs-shift [class$="-container"]::-webkit-scrollbar, #priority-scheduling-map [class$="-container"]::-webkit-scrollbar, #vacation-scheduling-map [class$="-container"]::-webkit-scrollbar, #salary-processing-map [class$="-container"]::-webkit-scrollbar {display: block !important; width: 8px; height: 8px;}
          #annual-eip-shift-map [class$="-container"]::-webkit-scrollbar-thumb, #eligibility-subs-shift [class$="-container"]::-webkit-scrollbar-thumb, #priority-scheduling-map [class$="-container"]::-webkit-scrollbar-thumb, #vacation-scheduling-map [class$="-container"]::-webkit-scrollbar-thumb, #salary-processing-map [class$="-container"]::-webkit-scrollbar-thumb {background: #e57373; border-radius: 8px;}
          #annual-eip-shift-map thead th, #eligibility-subs-shift thead th, #priority-scheduling-map thead th, #vacation-scheduling-map thead th, #salary-processing-map thead th {background: #f1f3f5 !important; color: #5b6670 !important; border-color: #e3e7eb !important; font-weight: 800 !important; text-transform: uppercase; letter-spacing: .3px;}
          #annual-eip-shift-map thead th[class*="total"], #annual-eip-shift-map thead th[class*="score"], #eligibility-subs-shift thead th[class*="total"], #eligibility-subs-shift thead th[class*="score"], #priority-scheduling-map thead th[class*="total"], #priority-scheduling-map thead th[class*="score"], #vacation-scheduling-map thead th[class*="total"], #vacation-scheduling-map thead th[class*="score"], #salary-processing-map thead th[class*="total"], #salary-processing-map thead th[class*="score"] {background: #2c3e50 !important; color: #fff !important;}
          #annual-eip-shift-map tbody td, #eligibility-subs-shift tbody td, #priority-scheduling-map tbody td, #vacation-scheduling-map tbody td, #salary-processing-map tbody td {border-color: #eef0f2 !important;}
          #annual-eip-shift-map tbody tr:hover > td, #eligibility-subs-shift tbody tr:hover > td, #priority-scheduling-map tbody tr:hover > td, #vacation-scheduling-map tbody tr:hover > td, #salary-processing-map tbody tr:hover > td {background-color: #fdf6f5;}
          #annual-eip-shift-map [class$="-footer"] button, #eligibility-subs-shift [class$="-footer"] button, #priority-scheduling-map [class$="-footer"] button, #vacation-scheduling-map [class$="-footer"] button, #salary-processing-map [class$="-footer"] button {height: 34px; padding: 0 16px !important; border-radius: 8px !important; font-size: 12px !important; font-weight: 800 !important; box-shadow: none !important; transform: none !important; transition: background .15s, filter .15s;}
          #annual-eip-shift-map [class$="-footer"] button:hover, #eligibility-subs-shift [class$="-footer"] button:hover, #priority-scheduling-map [class$="-footer"] button:hover, #vacation-scheduling-map [class$="-footer"] button:hover, #salary-processing-map [class$="-footer"] button:hover {filter: brightness(1.12);}
          #annual-eip-shift-map [class$="-footer"] button, #eligibility-subs-shift [class$="-footer"] button, #priority-scheduling-map [class$="-footer"] button, #vacation-scheduling-map [class$="-footer"] button, #salary-processing-map [class$="-footer"] button {background: #1e293b !important; color: #fff !important; border: 0 !important;}
          #annual-eip-shift-map [class$="-footer"] button[style*="#059669"], #eligibility-subs-shift [class$="-footer"] button[style*="#059669"], #priority-scheduling-map [class$="-footer"] button[style*="#059669"], #vacation-scheduling-map [class$="-footer"] button[style*="#059669"], #salary-processing-map [class$="-footer"] button[style*="#059669"] {background: #059669 !important;}
          #annual-eip-shift-map [class$="-footer"] button i, #eligibility-subs-shift [class$="-footer"] button i, #priority-scheduling-map [class$="-footer"] button i, #vacation-scheduling-map [class$="-footer"] button i, #salary-processing-map [class$="-footer"] button i {color: inherit !important;}
          #individual-records .major-card-body > div:first-child {border-radius: 12px !important; border: 1px solid #e9ecef !important; box-shadow: 0 1px 3px rgba(0,0,0,.05) !important;}
          #individual-records label, #vacation-scheduling label {color: #5b6670 !important;}
          #individual-records input:not([type="checkbox"]):not([type="radio"]), #vacation-scheduling input:not([type="checkbox"]):not([type="radio"]) {border: 1px solid #c8c8c8 !important; border-radius: 6px !important; box-shadow: none !important;}
          #individual-records input:focus, #vacation-scheduling input:focus {border-color: #c0392b !important; box-shadow: 0 0 0 2px rgba(192,57,43,.12) !important; outline: none;}
          #individual-records .btn, #vacation-scheduling .btn, #employee-registration .btn, #dashboard-rh .btn {border-radius: 8px !important; font-weight: 800 !important; box-shadow: none !important; transform: none !important;}
          #individual-records .major-card-footer .btn {height: 34px; padding: 0 16px !important; border-radius: 8px !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .2px; box-shadow: none !important; transform: none !important; color: #fff !important; border: 0 !important; transition: background .15s, filter .15s;}
          #individual-records .major-card-footer .btn:hover {filter: brightness(1.08);}
          #individual-records .major-card-footer .btn.btn-success {background: #28a745 !important;}
          #individual-records .major-card-footer .btn.btn-danger {background: #dc3545 !important;}
          #individual-records .major-card-footer select {min-width: 170px;}
          #vacation-scheduling #holiday-preview-btn {background: #2c2c2c !important; color: #fff !important; border: 0 !important;}
          #vacation-scheduling #holiday-save-btn {background: #3354a1 !important; color: #fff !important; border: 0 !important;}
          #vacation-scheduling #holiday-add-period-btn, #vacation-scheduling #holiday-pdf-btn {border: 0 !important;}
          #vacation-scheduling .holiday-period-card {border-radius: 12px !important; border-color: #e9ecef !important; background: #fff !important; box-shadow: 0 1px 3px rgba(0,0,0,.05) !important;}
          #vacation-scheduling .holiday-card-title {color: #2c3e50 !important;}
          #dashboard-rh .dash-badge-rh, #employee-registration .reg-badge-rh, #employee-registration .reg-form-header-badge {background: #c62828 !important; color: #fff !important; border-radius: 5px !important;}
          #employee-registration .reg-form-header {background: #2c3e50 !important;}
          #employee-registration #reg-save-btn {background: #1e293b !important; color: #fff !important; border: 0 !important;}
          #employee-registration #reg-save-btn:hover {filter: brightness(1.06);}
          #employee-registration input:focus, #employee-registration select:focus, #dashboard-rh select:focus {border-color: #c0392b !important; box-shadow: 0 0 0 2px rgba(192,57,43,.12) !important; outline: none;}
          #page-employee-scales > .major-card > .major-card-body, #page-employee-extra-hour > .major-card > .major-card-body {background: #efefef;}
          #page-employee-scales [id^="months-container"] > div, #page-employee-extra-hour [id^="months-container"] > div {background: #fff; border: 1px solid #e3e7eb; border-radius: 14px; box-shadow: 0 1px 3px rgba(0,0,0,.05); padding: 12px 16px !important; width: fit-content; margin: 0 auto; gap: 10px !important;}
          #page-employee-scales [id^="months-container"] > div > div:first-child label, #page-employee-extra-hour [id^="months-container"] > div > div:first-child label {font-size: 11px; font-weight: 800 !important; color: #6c757d; text-transform: uppercase; letter-spacing: .4px;}
          #page-employee-scales [id^="months-container"] select, #page-employee-extra-hour [id^="months-container"] select {height: 30px; padding: 0 10px !important; border: 1px solid #c8c8c8 !important; border-radius: 8px !important; font-weight: 700; color: #2c3e50;}
          #page-employee-scales [id^="months-container"] select:focus, #page-employee-extra-hour [id^="months-container"] select:focus {border-color: #c0392b !important; box-shadow: 0 0 0 2px rgba(192,57,43,.12) !important; outline: none;}
          #page-employee-scales [id^="months-container"] > div > div:last-child, #page-employee-extra-hour [id^="months-container"] > div > div:last-child {display: grid !important; grid-template-columns: repeat(6, 104px); gap: 6px !important; max-width: none !important;}
          #page-employee-scales [id^="months-container"] .btn, #page-employee-extra-hour [id^="months-container"] .btn {width: auto !important; height: 34px !important; margin: 0 !important; border-radius: 999px !important; background: #f4f6f8 !important; color: #2c3e50 !important; border: 1px solid #dfe3e7 !important; box-shadow: none !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .3px; transform: none !important;transition: background .15s, border-color .15s, color .15s;}
          #page-employee-scales [id^="months-container"] .btn:hover, #page-employee-extra-hour [id^="months-container"] .btn:hover {background: #fdf0ee !important; border-color: #e6b3ad !important; color: #b71c1c !important;}
          #page-employee-scales [id^="months-container"] .btn.active, #page-employee-extra-hour [id^="months-container"] .btn.active {background: #2c3e50 !important; border-color: #2c3e50 !important; color: #fff !important;}
          #page-employee-scales #table-host > h3, [id^="table-container"] > h3, [id^="table-container"] h3:first-child, #page-employee-extra-hour #table-host > h3, [id^="table-container"] > h3, [id^="table-container"] h3:first-child {display: flex; align-items: center; gap: 10px; background: none !important; color: #2c3e50 !important; height: auto !important; line-height: 1.2 !important; margin: 14px 0 8px !important; font-size: 13px !important; font-weight: 800; letter-spacing: .5px; text-align: left !important;}
          #page-employee-scales #table-host > h3::before, [id^="table-container"] > h3::before, #page-employee-extra-hour #table-host > h3::before, [id^="table-container"] > h3::before {content: ''; width: 4px; height: 18px; border-radius: 3px; background: #c62828; flex: none;}
          #page-employee-scales #table-host > h3::after, [id^="table-container"] > h3::after, #page-employee-extra-hour #table-host > h3::after, [id^="table-container"] > h3::after {content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, #d9dde2, transparent);}
          #page-employee-scales .table-container, #page-employee-extra-hour .table-container {background: #fff; border: 1px solid #e3e7eb; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); scrollbar-width: thin; scrollbar-color: #e57373 #fbe9e7;}
          #page-employee-scales table.employees-table, table, #page-employee-extra-hour table.employees-table, table {border-collapse: separate !important; border-spacing: 0;}
          #page-employee-scales th[style*="rgb(240, 240, 240)"], #page-employee-extra-hour th[style*="rgb(240, 240, 240)"] {background: #f1f3f5 !important; color: #5b6670 !important; font-weight: 800 !important; font-size: 10.5px !important; text-transform: uppercase; letter-spacing: .2px;}
          #page-employee-scales th, #page-employee-extra-hour th {border-color: #e3e7eb !important;}
          #page-employee-scales tbody td, #page-employee-extra-hour tbody td {border-color: #e9ecef !important;}
          #page-employee-scales tr.data-row:hover > td:nth-child(-n+4), #page-employee-extra-hour tr.data-row:hover > td:nth-child(-n+4) {background: #fdf6f5 !important;}
          #page-employee-scales tr.team-separator-row > td, #page-employee-extra-hour tr.team-separator-row > td {font-size: 11.5px; letter-spacing: .8px !important;}
          #page-employee-scales tr.team-separator-row button, #page-employee-extra-hour tr.team-separator-row button {border-radius: 6px !important; width: 22px !important; height: 22px !important; line-height: 1;}
          #page-employee-scales #info-host, #page-employee-extra-hour #info-host {gap: 10px; margin-top: 10px;}
          #page-employee-scales #info-host > div, #page-employee-extra-hour #info-host > div {background: #fff !important; border: 1px solid #e9ecef !important; border-radius: 12px !important; box-shadow: 0 1px 3px rgba(0,0,0,.05); margin: 0 !important; height: auto !important; min-height: 150px;}
          #page-employee-scales #info-host strong[style*="#1e3a8a"], #page-employee-extra-hour #info-host strong[style*="#1e3a8a"] {color: #5b6670 !important; font-size: 11px; text-transform: uppercase; letter-spacing: .3px;}
          #page-employee-scales #info-host strong[style*="#1e3a8a"] i, #page-employee-extra-hour #info-host strong[style*="#1e3a8a"] i {color: #c62828;}
          #page-employee-scales #info-host > div > div[style*="color:#1e3a8a"]:first-child, #page-employee-extra-hour #info-host > div > div[style*="color:#1e3a8a"]:first-child {color: #2c3e50 !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .5px; text-align: left !important; border-bottom: 1px solid #eef0f2; padding-bottom: 7px;}
          #page-employee-scales #info-host > div > div > div > div[style*="width:140px"], #page-employee-extra-hour #info-host > div > div > div > div[style*="width:140px"] {border-color: #e3e7eb !important; border-radius: 7px !important; background: #f8f9fa !important;}
          #page-employee-scales .major-card-footer .btn, #page-employee-extra-hour .major-card-footer .btn {height: 34px; padding: 0 16px !important; border-radius: 8px !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .2px; box-shadow: none !important; transform: none !important; color: #fff !important; border: 0 !important; transition: background .15s, filter .15s;}
          #page-employee-scales .major-card-footer .btn:hover, #page-employee-extra-hour .major-card-footer .btn:hover {filter: brightness(1.08);}
          #page-employee-scales .major-card-footer .btn.btn-analyze, #page-employee-extra-hour .major-card-footer .btn.btn-analyze {background: #5b2d8e !important;}
          #page-employee-scales .major-card-footer .btn.btn-toggle, #page-employee-extra-hour .major-card-footer .btn.btn-toggle {background: #f97316 !important;}
          #page-employee-scales .major-card-footer .btn.btn-toggle.active, #page-employee-extra-hour .major-card-footer .btn.btn-toggle.active {background: #6b7280 !important;}
          #page-employee-scales .major-card-footer .btn.btn-clean, #page-employee-extra-hour .major-card-footer .btn.btn-clean {background: #2c2c2c !important;}
          #page-employee-scales .major-card-footer .btn.btn-add, #page-employee-extra-hour .major-card-footer .btn.btn-add {background: #3354a1 !important;}
          #page-employee-scales .major-card-footer .btn.btn-success, #page-employee-extra-hour .major-card-footer .btn.btn-success {background: #28a745 !important;}
          #page-employee-scales .major-card-footer .btn.btn-danger, #page-employee-extra-hour .major-card-footer .btn.btn-danger {background: #dc3545 !important;}
        `;
        document.head.appendChild(css);
      }
      const ICONS = {
        calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
        clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
        user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',
        calCheck: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M9 16l2 2 4-4"></path>',
        map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line>',
        sort: '<path d="m3 16 4 4 4-4"></path><path d="M7 20V4"></path><path d="M11 8h10"></path><path d="M11 12h10"></path><path d="M11 16h10"></path><path d="M11 4h10"></path>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>',
        euro: '<path d="M19 7a9 9 0 1 0 0 10"></path><path d="M7 10h12"></path><path d="M7 14h12"></path>',
        team: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
        grid: '<rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect>',
        userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="16" y1="11" x2="22" y2="11"></line>'
      };
      const ico = name => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="rh-ico">${ICONS[name]}</svg>`;
      const fill = (id, html) => { const p = document.getElementById(id); if (p) p.innerHTML = html; return p; };
      const card = (cardId, icon, title, body = '', footer = '') => `<div class="major-card major-last-card" id="${cardId}">
          <div class="major-card-header header-orange">${ico(icon)} ${title}</div>
          <div class="major-card-body">${body}</div>
          <div class="major-card-footer">${footer}</div>
        </div>`;
      const btn = ([id, cls, icon, text]) => `<button id="${id}" class="btn ${cls}"><i class="fa-solid ${icon} rh-imr6"></i>${text}</button>`;
      fill('page-employees', cb360Welcome({title: "BEM-VINDO À GESTÃO DE RECURSOS HUMANOS",
                                           intro: "A <strong>GESTÃO DE RECURSOS HUMANOS</strong> é o módulo responsável pelos profissionais das <strong>equipas de INEM, Serviço Geral, SALOC e Equipas de Intervenção Permanente</strong>: escalas, horas extra, ponto, férias e processamento salarial.",
                                           items: [["fa-calendar-days", "Escalas Mensais", "Escalas dos profissionais, com análise e emissão, e a configuração dos turnos, marcações e equipas.", "page-employees", "Escalas Mensais", [["fa-calendar-days", "Escalas", "Escalas mensais dos profissionais (INEM, Serviço Geral, SALOC e EIP), com análise e emissão.", "page-employee-scales", "Escalas Mensais"], ["fa-sliders", "Configuração de Turnos", "Tipos de turno, marcações, dotações mínimas e equipas da corporação.", "page-employee-shift-config", "Configuração de Turnos"]]],
                                                   ["fa-business-time", "Controlo de Horas Extra", "Registo e confirmação das horas extraordinárias.", "page-employee-extra-hour", "Controlo de Horas Extras"],
                                                   ["fa-id-card", "Registos Individuais", "Folhas de ponto mensais e registos de cada funcionário.", "individual-records", "Registos Individuais"],
                                                   ["fa-umbrella-beach", "Gestão de Férias", "Pedidos, marcação, mapa de férias e mapa de prioridade.", "page-employees", "Gestão de Férias", [["fa-envelope-open-text", "Pedidos de Férias", "Pedidos dos profissionais, para aprovar ou recusar.", "page-vacations-request-rh", "Pedidos de Férias RH"], ["fa-calendar-check", "Marcação de Férias", "Marcação das férias de cada funcionário.", "vacation-scheduling", "Marcação de Férias"], ["fa-calendar-days", "Mapa de Férias", "Mapa anual de férias.", "vacation-scheduling-map", "Mapa de Férias"], ["fa-ranking-star", "Mapa de Prioridade", "Ordem de prioridade na escolha das férias.", "priority-scheduling-map", "Mapa de Prioridade"]]],
                                                   ["fa-toolbox", "Utilitários", "Elegibilidade do subsídio de turno, processamento salarial, enquadramento anual das EIP e dashboard.", "page-employees", "Utilitários RH", [["fa-clock", "Elegibilidade Subs. Turno", "Quem tem direito ao subsídio de turno em cada mês.", "eligibility-subs-shift", "Subsidio de Turno"], ["fa-money-check-dollar", "Processamento Salarial", "Mapa mensal para o processamento salarial.", "salary-processing-map", "Processamento Salarial"], ["fa-people-arrows", "Enquadramento Anual EIP's", "Sequência anual das equipas EIP.", "annual-eip-shift-map", "Enquadramento EIPs"], ["fa-chart-pie", "Dashboard", "Indicadores dos recursos humanos.", "dashboard-rh", "DashBoard RH"]]],
                                                   ["fa-user-plus", "Cadastro de Funcionários", "Ficha de cada funcionário: função, equipa e datas de entrada e saída.", "employee-registration", "Cadastro de Funcionários"]]}));
      fill('page-employee-scales', card('employee-monthly-schedules', 'calendar', 'ESCALAS MENSAIS',
        `<div id="months-container-scales-employees"></div><div id="table-container-employees"></div>`,
        `<div id="employee-scales-options" style="display: none; justify-content: flex-end; gap: 10px;">
            ${[['employees-analyze', 'btn-analyze', 'fa-magnifying-glass', 'Analisar'], ['employees-toggle-bx-btn', 'btn-toggle', 'fa-eye-slash', 'Ocultar Baixas'],
               ['employees-clean-btn', 'btn-clean', 'fa-broom', 'Limpar'], ['employees-save-btn', 'btn-add', 'fa-floppy-disk', 'Guardar'],
               ['employees-emit-xlsx-btn', 'btn-success', 'fa-file-excel', 'EXCEL'], ['employees-emit-pdf-btn', 'btn-danger', 'fa-file-pdf', 'PDF']].map(btn).join('\n          ')}
          </div>`));
      document.getElementById('employees-analyze')?.addEventListener('click', () => analyzeINEMSchedule());
      fill('page-employee-extra-hour', card('employee-monthly-extra-hour-schedules', 'clock', 'CONTROLO DE HORAS EXTAORDINÁRIAS',
        `<div id="months-container-extra-hour-employees"></div><div id="table-container-extra-hour-employees"></div>`,
        `<div id="employee-extra-hours-options" style="display: none; width: 100%; justify-content: flex-end; gap: 10px;">
            ${[['employees-extra-save-btn', 'btn-add', 'fa-floppy-disk', 'Guardar'], ['employees-extra-emit-xlsx-btn', 'btn-success', 'fa-file-excel', 'EXCEL'],
               ['employees-extra-emit-pdf-btn', 'btn-danger', 'fa-file-pdf', 'PDF']].map(btn).join('\n          ')}
          </div>`));
      [['individual-records', 'individual-records-card', 'user', 'REGISTOS INDIVIDUAIS'],
       ['vacation-scheduling', 'vacation-scheduling-card', 'calCheck', 'MARCAÇÃO DE FÉRIAS'],
       ['vacation-scheduling-map', 'vacation-scheduling-map-card', 'map', 'MAPA DE FÉRIAS'],
       ['priority-scheduling-map', 'priority-scheduling-map-card', 'sort', 'PRIORIDADE DE MARCAÇÃO DE FÉRIAS'],
       ['eligibility-subs-shift', 'eligibility-subs-shift-card', 'shield', 'ELEGIBILIDADE PARA SUBSÍDIO DE TURNO'],
       ['salary-processing-map', 'salary-processing-card', 'euro', 'PROCESSAMENTO SALARIAL'],
       ['annual-eip-shift-map', 'annual-eip-shift-card', 'team', 'ENQUADRAMENTO ANUAL EIP\'s'],
       ['dashboard-rh', 'dashboard-rh-card', 'grid', 'PAINEL DE GESTÃO RH'],
       ['employee-registration', 'employee-registration-card', 'userPlus', 'CADASTRO DE FUNCIONÁRIOS']
      ].forEach(([page, cardId, icon, title]) => fill(page, card(cardId, icon, title)));
      /* Pedidos de férias dos profissionais */
      fill('page-vacations-request-rh', `<div class="major-card last-card">
          <div class="major-card-header header-red">${ico('calCheck')} PEDIDOS DE FÉRIAS PROFISSIONAIS</div>
          <div class="major-card-body"><div id="rhvBoard"></div></div>
          <div class="major-card-footer"></div>
        </div>`);
      const addPopup = html => {
        const t = document.createElement('template');
        t.innerHTML = html.trim();
        const ref = document.getElementById('popup-maininfo');
        if (ref) ref.before(t.content); else document.body.appendChild(t.content);
      };
      addPopup(`
      <div id="popup-analyze-inem" class="popup-modal">
        <div class="popup-content popup-analyze">
          <div class="popup-header">
            <div class="header-content" style="display: flex; align-items: center; gap: 8px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle;">
                <circle cx="11" cy="11" r="8" stroke="#ffffff" stroke-width="2"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <h3 style="margin: 0; color: #ffffff; font-size: 13px; font-weight: 850; letter-spacing: 1px;">ANÁLISE DE FALTAS EM ESCALA</h3>
            </div>
          </div>
          <div class="popup-body" style="min-height: 100px; max-height: 400px; overflow-y: auto;">
            <ul><li>Mensagem aqui</li></ul>
          </div>
          <div class="popup-footer">
            <button class="btn btn-success" onclick="requestINEMElements()" style="margin-right: 5px;"><i class="fa-solid fa-paper-plane" style="margin-right: 10px;"></i>Solicitar</button>
            <button class="popup-btn popup-danger-btn" onclick="closePopup('popup-analyze-inem')"><i class="fa-solid fa-xmark" style="margin-right: 10px;"></i>FECHAR</button>
          </div>
        </div>
      </div>
      `);
      })();
    /* =========================
    FASE 01 - SCALES
    ========================= */
    async function propagateAccumulatedForward(corpOperNr, startYear, startMonth) {
      let curYear = startYear, curMonth = startMonth;
      while (true) {
        let nextMonth = curMonth + 1, nextYear = curYear;
        if (nextMonth > 12) {nextMonth = 1; nextYear++;}
        const existsRes = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corpOperNr}&year=eq.${nextYear}&month=eq.${nextMonth}&limit=1`, {
          headers: getSupabaseHeaders()
        });
        const existsData = existsRes.ok ? await existsRes.json() : [];
        if (existsData.length === 0) break;
        const [curAcumRes, nextExtraRes, existingNextRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corpOperNr}&year=eq.${curYear}&month=eq.${curMonth}`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_extra_hours?corp_oper_nr=eq.${corpOperNr}&year=eq.${nextYear}&month=eq.${nextMonth}`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corpOperNr}&year=eq.${nextYear}&month=eq.${nextMonth}`, {headers: getSupabaseHeaders()})
        ]);
        const baseMap = {};
        (curAcumRes.ok ? await curAcumRes.json() : []).forEach(r => {baseMap[r.n_int] = r.total_accumulated || 0;});
        const extraMap = {};
        (nextExtraRes.ok ? await nextExtraRes.json() : []).forEach(r => {extraMap[r.n_int] = (extraMap[r.n_int] || 0) + parseFloat(r.qtd_hours || 0);});
        const existingNextData = existingNextRes.ok ? await existingNextRes.json() : [];
        const { workingHours: nextWorkingHours } = calculateWorkingHours(nextYear, nextMonth);
        const isJan = nextMonth === 1;
        const newPayload = existingNextData.map(rec => {
          const nInt = rec.n_int;
          const totalMonthly = rec.monthly_total || 0;
          const extraHours = extraMap[nInt] || 0;
          const base = isJan ? 0 : (baseMap[nInt] || 0);
          const diff = totalMonthly - nextWorkingHours + extraHours;
          const totalAccumulated = isJan ? diff : base + diff;
          return {n_int: nInt, abv_name: rec.abv_name, year: nextYear, month: nextMonth, monthly_total: totalMonthly, total_accumulated: totalAccumulated, corp_oper_nr: corpOperNr};
        });
        if (newPayload.length > 0) {
          await fetch(`${SUPABASE_URL}/rest/v1/rpc/replace_month_rows`, {
            method: "POST",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
            body: JSON.stringify({p_table: "reg_employees_acumul", p_corp: String(corpOperNr), p_year: String(nextYear), p_month: String(nextMonth), p_rows: newPayload})
          });
        }
        curYear = nextYear; curMonth = nextMonth;
      }
    }
    const SCALE_STATE = {currentYear: null, currentMonth: null, daysInMonth: null, holidayMap: null};
    function createEmployeeMonthButtons({
      monthsContainerId,
      tableContainerId,
      yearSelectId,
      optionsContainerId,
      loadDataFunc,
      createTableFunc
    }) {
      const container = document.getElementById(monthsContainerId);
      if (!container) return;
      container.innerHTML = "";
      const mainWrapper = document.createElement("div");
      Object.assign(mainWrapper.style, {display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",});
      const yearContainer = document.createElement("div");
      Object.assign(yearContainer.style, {display: "flex", alignItems: "center", gap: "8px"});
      const yearLabel = document.createElement("label");
      yearLabel.textContent = "Ano:";
      yearLabel.style.fontWeight = "bold";
      const yearSelect = document.createElement("select");
      yearSelect.id = yearSelectId;
      Object.assign(yearSelect.style, {padding: "6px 10px", borderRadius: "4px", border: "1px solid #ccc", cursor: "pointer"});
      const targetYear = new Date().getFullYear();
      for (let y = 2026; y <= 2036; y++) {
        const opt = document.createElement("option");
        opt.value = y;
        opt.textContent = y;
        if (y === targetYear) opt.selected = true;
        yearSelect.appendChild(opt);
      }
      yearSelect.value = targetYear;
      yearContainer.append(yearLabel, yearSelect);
      const monthsWrapper = document.createElement("div");
      Object.assign(monthsWrapper.style, {display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px", maxWidth: "800px"});
      const monthNames = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho", "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
      monthNames.forEach((month, idx) => {
        const btn = document.createElement("button");
        btn.textContent = month;
        btn.className = "btn btn-add";
        Object.assign(btn.style, {fontSize: "14px", fontWeight: "bold", width: "110px", height: "40px", borderRadius: "4px", margin: "2px"});
        btn.addEventListener("click", async () => {
          const tableContainer = document.getElementById(tableContainerId);
          const optionsContainer = document.getElementById(optionsContainerId);
          const isActive = btn.classList.contains("active");
          if (isActive) {
            if (tableContainer) tableContainer.innerHTML = "";
            if (optionsContainer) optionsContainer.style.display = "none";
            btn.classList.remove("active");
            return;
          }
          monthsWrapper
            .querySelectorAll(".btn")
            .forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const yearVal = parseInt(yearSelect.value, 10);
          const monthNum = idx + 1;
          const data = await loadDataFunc(yearVal, monthNum);
          await createTableFunc(tableContainerId, yearVal, monthNum, data);
          if (optionsContainer) optionsContainer.style.display = "flex";
        });
        monthsWrapper.appendChild(btn);
      });
      yearSelect.addEventListener("change", async () => {
        const activeBtn = monthsWrapper.querySelector(".btn.active");
        if (!activeBtn) return;
        const monthNum = Array.from(monthsWrapper.querySelectorAll(".btn")).indexOf(activeBtn) + 1;
        const yearVal = parseInt(yearSelect.value, 10);
        const data = await loadDataFunc(yearVal, monthNum);
        await createTableFunc(tableContainerId, yearVal, monthNum, data);
      });
      mainWrapper.append(yearContainer, monthsWrapper);
      container.appendChild(mainWrapper);
      setTimeout(() => {
        yearSelect.value = targetYear;
      }, 0);
    }
    document.querySelectorAll(".sidebar-submenu-button, .sidebar-sub-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const page = btn.dataset.page;
        const pageConfigs = {
          "page-employee-scales": {monthsContainerId: "months-container-scales-employees", tableContainerId: "table-container-employees", yearSelectId: "year-employees",
                                   optionsContainerId: "employee-scales-options", loadDataFunc: async (year, month) => await loadScalesEmployees(year, month), createTableFunc: createEmployeeScalesTable},
          "page-employee-extra-hour": {monthsContainerId: "months-container-extra-hour-employees", tableContainerId: "table-container-extra-hour-employees", yearSelectId: "year-extra-hour-employees", 
                                       optionsContainerId: "employee-extra-hours-options", loadDataFunc: async (year, month) => await loadExtraHours(year, month), createTableFunc: createExtraHoursTable}};
        const config = pageConfigs[page];
        if (!config) return;
        const tableContainer = document.getElementById(config.tableContainerId);
        const optionsContainer = document.getElementById(config.optionsContainerId);
        if (tableContainer) tableContainer.innerHTML = "";
        if (optionsContainer) optionsContainer.style.display = "none";
        createEmployeeMonthButtons(config);
      });
    });
    /* ================================ CREATE AND EMIT SCALES =============================== */
    const MONTH_NAMES = ["JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
    const COMMON_EMP_TH_STYLE = "border: 1px solid #ccc; border-top: 0px solid #ccc; border-left: 0px solid #ccc; width: 35px; padding: 2px; font-size: 11px; text-align: center; background: #f0f0f0;";
    const COMMON_EMP_TD_STYLE = "border: 1px solid #ccc; border-top: 0px solid #ccc; border-left: 0px solid #ccc; padding: 4px; text-align: center; font-size: 13px; width: 35px;";
    let SHIFT_VALUES = Object.create(null);
    let SHIFT_COLORS = Object.create(null);
    let SHIFT_TYPES = [];
    let SHIFT_TYPES_MAP = Object.create(null);
    let SHIFT_TYPES_CORP = null;
    let SHIFT_MARKINGS = [];
    let SHIFT_MARKINGS_MAP = Object.create(null);
    let SHIFT_MARKINGS_CORP = null;
    const WEEKEND_EMPLOYEES_COLOR = "#f9e0b0";
    const HOLIDAY_COLOR = "#f7c6c7";
    const HOLIDAY_OPTIONAL_COLOR = "#d6ecff";
    let __currentYear = null;
    let __currentMonth = null;
    let __currentDaysInMonth = null;
    let __currentHolidayMap = null;
    let __prevMonthShiftsCache = {};
    let __nextMonthShiftsCache = {};
    let __lastFridayPrevCache = null;
    let __firstMondayNextCache = null;
    let __driverMenu = null;
    let __driverMenuCell = null;
    let globalDraggedRow = null;
    let _bxHidden = false;
    let __scalesPrefetch = null;
    /* dados da corporação para os documentos gerados (escala, mapa e marcação de férias):
       logótipo = corporation_data.doc_logo_url (a cores, SQL 112) ou, se vazio, o do cabeçalho do Online; vai em base64
       (o servidor não precisa de acesso ao armazenamento). Se algo falhar, o documento sai sem esse dado. */
    /* textos da escala mensal (SQL 137, Configuração de Turnos → Textos da Escala). Vazio = texto de sempre. */
    const SCALE_TEXT_DEFAULTS = {title: "ESCALA DE PROFISSIONAIS",
                                 legal_text: "Instrumento de regulamentação aplicável à Lei Geral do Trabalho; Horário em Regime Regular.",
                                 hours_text: "Carga Mensal, pelo decreto lei (Lei n.º 7/2009) do CT",
                                 signer: "O Comandante"};
    async function fetchScaleTexts() {
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_scale_texts?select=title,legal_text,hours_text,signer&corp_oper_nr=eq.${encodeURIComponent(sessionStorage.getItem("currentCorpOperNr") || "")}&limit=1`, {headers: getSupabaseHeaders()});
        const rows = r.ok ? await r.json() : [];
        return rows[0] || {};
      } catch (e) {
        console.warn("Textos da escala não carregados:", e.message);
        return {};
      }
    }
    async function getDocCorp() {
      let d = {};
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/corporation_data?select=corporation,cb_name,corp_address,corp_cp,corp_localitie,corp_fiscal_nr,doc_logo_url&corp_oper_nr=eq.${encodeURIComponent(sessionStorage.getItem("currentCorpOperNr") || "")}&limit=1`, {headers: getSupabaseHeaders()});
        if (r.ok) d = (await r.json())[0] || {};
      } catch (e) { console.warn("Documentos: dados da corporação não lidos:", e.message); }
      const logoUrl = String(d.doc_logo_url || "").trim() || document.querySelector(".cb-logo img")?.src || "";
      let corpLogoData = "";
      try {
        if (logoUrl) {
          const lr = await fetch(logoUrl);
          if (lr.ok) {
            const lb = await lr.blob();
            if (/^image\/(png|jpe?g)$/i.test(lb.type) && lb.size < 3 * 1024 * 1024) {
              corpLogoData = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result || "")); fr.onerror = () => res(""); fr.readAsDataURL(lb); });
            }
          }
        }
      } catch (e) { console.warn("Documentos: logótipo não carregado:", e.message); }
      return {corpLogoData, corpDoc: {association: d.corporation || d.cb_name || "", address: d.corp_address || "", cp: d.corp_cp || "",
                                      locality: d.corp_localitie || "", nif: d.corp_fiscal_nr || ""}};
    }
    function toLocalYMD(date) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }
    function atNoonLocal(y, mIndex, d) { return new Date(y, mIndex, d, 12, 0, 0, 0); }
    function addDays(baseDate, days) {
      const d = new Date(baseDate);
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() + days);
      return d;
    }
    /* ===== Feriado municipal da corporação (Centro de Dados → corporation_data.municipal_holiday "MM-DD") ===== */
    function rhMunicipalHoliday() {
      const [m, d] = (sessionStorage.getItem("municipalHoliday") || "").split("-").map(Number);
      if (!m || !d) return null;
      return {month: m, day: d, name: sessionStorage.getItem("municipalHolidayName") || "Feriado Municipal"};
    }
    function getPortugalHolidays(year) {
      const fixed = [{month: 1, day: 1, name: "Ano Novo"}, {month: 4, day: 25, name: "Dia da Liberdade"}, {month: 5, day: 1, name: "Dia do Trabalhador"}, {month: 6, day: 10, name: "Dia de Portugal"},
                     {month: 8, day: 15, name: "Assunção de Nossa Senhora"}, {month: 10, day: 5, name: "Implantação da República"},
                     {month: 11, day: 1, name: "Todos os Santos"}, {month: 12, day: 1, name: "Restauração da Independência"}, {month: 12, day: 8, name: "Imaculada Conceição"}, {month: 12, day: 25, name: "Natal"}];
      const mun = rhMunicipalHoliday();
      if (mun) fixed.push(mun);
      const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
      const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
      const easter = atNoonLocal(year, month - 1, day);
      const mobile = [{date: addDays(easter, -47), name: "Carnaval", optional: true}, {date: addDays(easter, -2), name: "Sexta-feira Santa", optional: false},
                      {date: easter, name: "Páscoa", optional: false}, {date: addDays(easter, 60), name: "Corpo de Deus", optional: false}];
      return [...fixed.map(h => ({date: atNoonLocal(year, h.month - 1, h.day), name: h.name, optional: false})), ...mobile];
    }
    function getHolidayMapForMonth(year, month) {
      let y = year, m = month;
      if (m > 12) { y++; m = 1; } else if (m < 1) { y--; m = 12; }
      const map = new Map();
      getPortugalHolidays(y).forEach(h => {
        if (h.date.getFullYear() === y && h.date.getMonth() === m - 1)
          map.set(h.date.getDate(), {name: h.name, optional: !!h.optional});
      });
      return map;
    }
    function calculateWorkingHours(year, month) {
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getPortugalHolidays(year);
      const mandatorySet = new Set(holidays.filter(h => !h.optional).map(h => toLocalYMD(h.date)));
      const allSet = new Set(holidays.map(h => toLocalYMD(h.date)));
      let workingDays = 0;
      const holidaysInMonth = [];
      for (let d = 1; d <= daysInMonth; d++) {
        const date = atNoonLocal(year, month - 1, d);
        const dateStr = toLocalYMD(date);
        if (allSet.has(dateStr)) {
          const h = holidays.find(h => toLocalYMD(h.date) === dateStr);
          if (h) holidaysInMonth.push({day: d, name: h.name, optional: !!h.optional});
        }
        if (date.getDay() !== 0 && date.getDay() !== 6 && !mandatorySet.has(dateStr)) workingDays++;
      }
      return {workingDays, workingHours: workingDays * 8, holidaysInMonth, allHolidayDates: allSet};
    }
    function applyCellColor(cell, value) {
      const code = String(value || "").trim().toUpperCase();
      const shift = SHIFT_TYPES_MAP[code];    
      if (shift) {
        cell.style.backgroundColor = shift.bg_color || "#FFFFFF";
        cell.style.color = shift.text_color || "#000000";
        cell.style.fontWeight = "bold";
      } else {
        cell.style.backgroundColor = "";
        cell.style.color = "";
        cell.style.fontWeight = "";
      }
    }
    function applyBaseDayColor(td, year, month, dayNum, holidayMap) {
      const val = (td.textContent || "").trim().toUpperCase();
      if (SHIFT_VALUES[val] !== undefined || SHIFT_COLORS[val] || td.dataset.customBg || td.dataset.customColor) {
        td.style.fontWeight = "bold";
        return;
      }
      td.style.color = ""; td.style.fontWeight = "";
      const holiday = holidayMap?.get(dayNum);
      if (holiday) {
        td.style.backgroundColor = holiday.optional ? HOLIDAY_OPTIONAL_COLOR : HOLIDAY_COLOR;
        td.title = holiday.optional ? `${holiday.name} (Facultativo)` : holiday.name;
        return;
      }
      const dow = atNoonLocal(year, month - 1, dayNum).getDay();
      td.style.backgroundColor = (dow === 0 || dow === 6) ? (WEEKEND_EMPLOYEES_COLOR || "#f9e0b0") : "";
      td.title = "";
    }
    /* ===== Marcações (Supabase: reg_employee_shift_markings) ===== */
    function getMarkingDatasetFlag(code) {
      const m = getShiftMarking(code);
      return m && m.flag_column ? String(m.flag_column).trim().replace(/^is_/, "") : null;
    }
    function getActiveMarkingCodes() {
      return SHIFT_MARKINGS
        .filter(m => m.active && getMarkingDatasetFlag(m.code))
        .map(m => String(m.code).trim().toUpperCase());
    }
    function markingInfo(code) {
      const c = String(code || "").trim().toUpperCase();
      const m = getShiftMarking(c) || {};
      return {
        code: c,
        bg: m.bg_color || "#FFFFFF",
        color: m.text_color || "#000000",
        icon: m.icon || "fa-tag",
        description: m.description || c,
        min_d: Number(m.min_d) || 0,
        min_n: Number(m.min_n) || 0,
        min_elements: Number(m.min_elements) || 0,
        require_heavy_driver: !!m.require_heavy_driver,
        flag_column: m.flag_column || null,
        allowed_groups: Array.isArray(m.allowed_groups) ? m.allowed_groups.map(g => String(g).trim().toUpperCase()) : null,
        excluded_groups: Array.isArray(m.excluded_groups) ? m.excluded_groups.map(g => String(g).trim().toUpperCase()) : null,
        count_groups: Array.isArray(m.count_groups) ? m.count_groups.map(g => String(g).trim().toUpperCase()) : null,
        count_shifts: Array.isArray(m.count_shifts) ? m.count_shifts.map(s => String(s).trim().toUpperCase()) : null
      };
    }
    function isMarkingAllowedForGroup(code, grp) {
      const info = markingInfo(code);
      const groupCode = grp?.code ? String(grp.code).trim().toUpperCase() : null;
      if (info.allowed_groups && info.allowed_groups.length > 0) {
        if (!groupCode || !info.allowed_groups.includes(groupCode)) return false;
      }
      if (info.excluded_groups && info.excluded_groups.length > 0) {
        if (groupCode && info.excluded_groups.includes(groupCode)) return false;
      }
      return true;
    }
    function applyMarkingStyle(td, code) {
      const flag = getMarkingDatasetFlag(code);
      if (!flag || td.dataset[flag] !== "1") return;
      const {bg, color} = markingInfo(code);
      td.style.backgroundColor = bg; td.style.color = color; td.style.fontWeight = "bold";
    }
    function applyAllMarkingStyles(td) {
      getActiveMarkingCodes().forEach(code => applyMarkingStyle(td, code));
    }
    function applyDriverStyle(td) { applyMarkingStyle(td, "DRIVER"); }
    function applyOptelStyle(td)  { applyMarkingStyle(td, "OPTEL"); }
    function applyEipStyle(td)    { applyMarkingStyle(td, "EIP"); }
    function applyOtherStyle(td)  { applyMarkingStyle(td, "OTHER"); }
    function normalizeTeam(t) { return String(t || "").trim().toUpperCase().replace(/\s+/g, "").replace(/[-_]/g, ""); }
    /* ===== Grupos/equipas (Supabase: reg_employee_groups) ===== */
    let EMP_GROUPS = [];
    let EMP_GROUPS_CORP = null;
    async function loadEmployeeGroups(forceReload = false) {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      if (!corpOperNr) throw new Error("Não foi possível identificar a corporação.");
      if (!forceReload && EMP_GROUPS_CORP === corpOperNr && EMP_GROUPS.length > 0) return EMP_GROUPS;
      const url =
        `${SUPABASE_URL}/rest/v1/reg_employee_groups` +
        `?select=code,title,team_prefixes,team_size,bg_color,can_add_rows,show_markings,sort_order,numbering,fixed_team,max_active,vacation_max` +
        `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` +
        `&active=eq.true&order=sort_order.asc`;
      const response = await fetch(url, {headers: getSupabaseHeaders()});
      if (!response.ok) throw new Error("Erro ao carregar os grupos: " + await response.text());
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error(`Não existem grupos ativos configurados para a corporação ${corpOperNr}.`);
      EMP_GROUPS = data.map(g => ({...g, code: String(g.code || "").trim().toUpperCase(), team_size: Number(g.team_size) || 1, _prefixes: (g.team_prefixes || []).map(normalizeTeam)}));
      EMP_GROUPS_CORP = corpOperNr;
      return EMP_GROUPS;
    }
    /* férias (FE) e baixa (BX): a lógica de pintar fins de semana e feriados é igual em todas as corporações;
       a cor vem do turno configurado (Configuração de Turnos), e só sem ele ficam as cores de origem */
    function absenceColors(code) {
      const c = SHIFT_COLORS[code];
      if (c && c.bg) return {bg: c.bg, color: c.color || "#000000", bold: code === "BX"};
      return code === "FE" ? {bg: "#00B0F0", color: "#000000", bold: false} : {bg: "#FF0000", color: "#FFFFFF", bold: true};
    }
    function paintAbsence(cell, code) {
      const a = absenceColors(code);
      cell.style.backgroundColor = a.bg;
      if (code === "BX" || (SHIFT_COLORS[code] && SHIFT_COLORS[code].color)) cell.style.color = a.color;
      if (a.bold) cell.style.fontWeight = "bold";
    }
    function getGroupByTeam(teamRaw) {
      const t = normalizeTeam(teamRaw);
      let best = null, bestLen = 0;
      EMP_GROUPS.forEach(g => g._prefixes.forEach(p => {
        if (p && t.startsWith(p) && p.length > bestLen) { best = g; bestLen = p.length; }
      }));
      return best;
    }
    function getGroupTitle(teamRaw) {
      const g = getGroupByTeam(teamRaw);
      return g ? g.title : (normalizeTeam(teamRaw) || "SEM GRUPO");
    }
    function getOrderKey(teamRaw) {
      const g = getGroupByTeam(teamRaw);
      return g ? g.code : normalizeTeam(teamRaw);
    }
    function paintWeekendHeaders(table, year, month, daysInMonth) {
      for (let d = 1; d <= daysInMonth; d++) {
        if ([0,6].includes(atNoonLocal(year, month - 1, d).getDay())) {
          const bg = WEEKEND_EMPLOYEES_COLOR || "#f9e0b0";
          const thTop = table.querySelector(`th.day-header-${d}`);
          const thNum = table.querySelector(`th.day-number-${d}`);
          if (thTop) thTop.style.backgroundColor = bg;
          if (thNum) thNum.style.backgroundColor = bg;
        }
      }
    }
    function paintHolidaysOnTable(tbody, table, year, month, daysInMonth, holidayMap) {
      const hm = holidayMap || getHolidayMapForMonth(year, month);
      for (let d = 1; d <= daysInMonth; d++) {
        const holiday = hm.get(d);
        if (!holiday) continue;
        const bg = holiday.optional ? HOLIDAY_OPTIONAL_COLOR : HOLIDAY_COLOR;
        const title = holiday.optional ? `${holiday.name} (Facultativo)` : holiday.name;
        const thTop = table.querySelector(`th.day-header-${d}`);
        const thNum = table.querySelector(`th.day-number-${d}`);
        if (thTop) { thTop.style.backgroundColor = bg; thTop.title = title; }
        if (thNum) { thNum.style.backgroundColor = bg; thNum.title = title; }
        tbody.querySelectorAll(`.day-cell-${d}`).forEach(td => {
          const val = (td.textContent || "").trim().toUpperCase();
          if (!SHIFT_VALUES[val] && !SHIFT_COLORS[val] && !td.dataset.customBg && !td.dataset.customColor) {
            td.style.backgroundColor = bg; td.title = title;
          }
        });
      }
    }
    function _paintWeekendCells(tbody, daysInMonth) {
      for (let d = 1; d <= daysInMonth; d++) {
        if ([0,6].includes(atNoonLocal(__currentYear, __currentMonth - 1, d).getDay())) {
          tbody.querySelectorAll(`.day-cell-${d}`).forEach(td => {
            const val = (td.textContent || "").trim().toUpperCase();
            if (!SHIFT_VALUES[val] && !SHIFT_COLORS[val]) td.style.backgroundColor = WEEKEND_EMPLOYEES_COLOR || "#f9e0b0";
          });
        }
      }
    }
    function displayWorkingHoursInfo(container, year, month) {
      const info = calculateWorkingHours(year, month);
      const infoDiv = document.createElement("div");
      infoDiv.style.cssText = `margin-top:5px;padding:12px;background:#f0f8ff;border:1px solid #4682b4;border-radius:5px;font-family:'Segoe UI',sans-serif; display:inline-block;width:315px;height:150px;`;
      const holidaysHTML = info.holidaysInMonth.length > 0
        ? `<div><strong style="color:#1e3a8a;"><i class="fa-solid fa-champagne-glasses" style="margin-right:4px;"></i>Feriados:</strong><span style="color:#6b7280;"> ${info.holidaysInMonth.map(h => `Dia: ${h.day}`).join(", ")}</span></div>`
        : "";
      infoDiv.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;">
          <div><strong style="color:#1e3a8a;"><i class="fa-solid fa-thumbtack" style="margin-right:4px;"></i>Mês:</strong><span style="font-size:16px;font-weight:bold;color:#111827;"> ${MONTH_NAMES[month-1]} ${year}</span></div>
          <div><strong style="color:#1e3a8a;"><i class="fa-solid fa-calendar-days" style="margin-right:4px;"></i>Dias Úteis:</strong><span style="font-size:16px;font-weight:bold;color:#059669;"> ${info.workingDays}</span></div>
          <div><strong style="color:#1e3a8a;"><i class="fa-solid fa-clock" style="margin-right:4px;"></i>Carga Mensal:</strong><span style="font-size:16px;font-weight:bold;color:#dc2626;"> ${info.workingHours}h</span></div>
          ${holidaysHTML}
        </div>`;
      container.appendChild(infoDiv);
    }
    function displayShiftsLegend(container) {
      const legendDiv = document.createElement("div");
      legendDiv.style.cssText = `margin-top: 5px; padding: 12px; background: #f0f8ff; border: 1px solid #4682b4; border-radius: 5px; font-family: 'Segoe UI', sans-serif; display: inline-block; width: fit-content; margin-left: 5px; vertical-align: top; height: 150px;`;
      const specialShifts = SHIFT_MARKINGS
        .filter(m => m.active && m.show_in_legend && getMarkingDatasetFlag(m.code))
        .sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
        .map(m => {const i = markingInfo(m.code); return {code: "", desc: i.description, bg: i.bg, color: i.color};});
      const databaseShifts = SHIFT_TYPES
        .filter(shift => shift.active && shift.show_in_legend)
        .sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
        .map(shift => ({code: String(shift.code || "").toUpperCase(), desc: shift.description || "", bg: shift.bg_color || "#FFFFFF", color: shift.text_color || "#000000"}));
        const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[char]);
        const itemHTML = shift => {
        const codeBg = shift.bg || "#FFFFFF";
        const codeColor = shift.color || "#000000";
        return `
          <div style="display:flex; align-items:stretch; background:#f5f5f5; border:1px solid #ccc; border-radius:4px; overflow:hidden; width:140px;">
            <div style="background:${codeBg}; color:${codeColor}; font-weight:bold; font-size:14px; padding:1px 0; width:30px; text-align:center; display:flex; align-items:center; justify-content:center;">${escapeHTML(shift.code)}</div>
            <div style="font-size:12px; color:#000; flex:1; text-align:center; padding:1px 8px; display:flex; align-items:center; justify-content:center;">${escapeHTML(shift.desc)}</div>
          </div>
        `;
      };
      const shifts = [...specialShifts, ...databaseShifts];
      let html = `
        <div style="font-weight:bold; font-size:14px; color:#1e3a8a; margin-bottom:10px; text-align:center;">LEGENDA DE TURNOS</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
      `;
      for (let i = 0; i < shifts.length; i += 7) {
        html += `
          <div style="display:flex;gap:6px;">
            ${shifts.slice(i, i + 7).map(itemHTML).join("")}
          </div>
        `;
      }
      html += `</div>`;
      legendDiv.innerHTML = html;
      container.appendChild(legendDiv);
    }
    function calculateProfessionalsRowTotal(row) {
      const year = __currentYear;
      const month = __currentMonth;
      const daysInMonth = __currentDaysInMonth;
      const holidayMap = __currentHolidayMap;    
      let total = 0;    
      row.querySelectorAll("td[contenteditable='true']").forEach((cell, index) => {
        const dayNum = index + 1;    
        if (dayNum > daysInMonth) return;    
        const val = (cell.textContent || "").trim().toUpperCase();    
        const shiftConfig = SHIFT_TYPES_MAP[val];    
        if (!shiftConfig) return;    
        let hours = Number(shiftConfig.hours) || 0;
        /* feriado e véspera de feriado: vale para qualquer turno com essas horas preenchidas na configuração */
        const numOrNull = v => (v === null || v === undefined || v === "") ? null : Number(v);
        const hoursHoliday = numOrNull(shiftConfig.hours_holiday);
        const hoursBeforeHoliday = numOrNull(shiftConfig.hours_before_holiday);
        const h = holidayMap?.get(dayNum);
        if (h && !h.optional) {
          if (hoursHoliday !== null) hours = hoursHoliday;
        } else {
          let nextIsHoliday = false;
          if (dayNum < daysInMonth) {
            const nh = holidayMap?.get(dayNum + 1);
            nextIsHoliday = !!(nh && !nh.optional);
          } else {
            const firstNext = typeof getHolidayMapForMonth === "function" ? getHolidayMapForMonth(year, month + 1)?.get(1) : null;
            nextIsHoliday = !!(firstNext && !firstNext.optional);
          }
          if (nextIsHoliday && hoursBeforeHoliday !== null) hours = hoursBeforeHoliday;
        }
        total += hours;
      });    
      const entryDateStr = row.dataset.entryDate;    
      if (entryDateStr) {
        const entry = new Date(entryDateStr);    
        if (
          entry.getFullYear() === year &&
          entry.getMonth() + 1 === month &&
          entry.getDate() > 1
        ) {
          let notWorked = 0;    
          for (let d = 1; d < entry.getDate(); d++) {
            const dow = new Date(year, month - 1, d).getDay();    
            if (
              dow !== 0 &&
              dow !== 6 &&
              !(holidayMap?.has(d) && !holidayMap.get(d).optional)
            ) {
              notWorked++;
            }
          }    
          total += notWorked * 8;
        }
      }    
      return total;
    }
    function formatDecimalToHHMM(decimalHours) {
      const isNegative = decimalHours < 0;
      const absHours = Math.abs(decimalHours);
      const h = Math.floor(absHours);
      const m = Math.round((absHours - h) * 60);
      const finalH = m === 60 ? h + 1 : h;
      const finalM = m === 60 ? 0 : m;
      const sign = isNegative ? "-" : "";
      return `${sign}${String(finalH).padStart(2, "0")}:${String(finalM).padStart(2, "0")}`;
    }
    function updateRowTotal(row) {
      const totalMonthly = calculateProfessionalsRowTotal(row);
      const totalMonthlyCell = row.querySelector(".total-monthly-cell");
      if (totalMonthlyCell) totalMonthlyCell.textContent = totalMonthly;
      const totalAcumCell = row.querySelector(".total-accumulated-cell");
      if (totalAcumCell) {
        const base = parseFloat(totalAcumCell.dataset.base || 0);
        const extra = parseFloat(totalAcumCell.dataset.extraHours || 0);
        const isJan = totalAcumCell.dataset.isJanuary === "1";
        const workingHours = calculateWorkingHours(__currentYear, __currentMonth).workingHours;
        const diff = totalMonthly - workingHours + extra;
        const finalValueDecimal = isJan ? diff : base + diff;
        totalAcumCell.textContent = formatDecimalToHHMM(finalValueDecimal);
        totalAcumCell.style.color = finalValueDecimal < 0 ? "red" : "#444";
      }
    }
    function ensureDriverMenu() {
      if (__driverMenu) return;
      const menu = document.createElement("div");
      menu.style.cssText = `position:fixed;z-index:99999;display:none;flex-direction:column;width:300px;background:#fff;border:1px solid #e2e8f0;border-radius:10px; box-shadow:0 12px 32px rgba(15,23,42,0.22);font-family:'Segoe UI',sans-serif;overflow:hidden;`;
      menu.addEventListener("mousedown", e => e.stopPropagation());
      menu.addEventListener("click", e => e.stopPropagation());
      menu.addEventListener("contextmenu", e => e.preventDefault());
      const header = document.createElement("div");
      header.style.cssText = "background:#2b6ca3;color:#fff;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;";
      header.innerHTML = `
        <div style="min-width:0;">
          <div class="dm-name" style="font-size:13px;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
          <div class="dm-day" style="font-size:11px;opacity:0.85;"></div>
        </div>
        <span class="dm-close" title="Fechar" style="cursor:pointer;font-size:15px;line-height:1;opacity:0.85;"><i class="fa-solid fa-xmark"></i></span>`;
      header.querySelector(".dm-close").addEventListener("click", hideDriverMenu);
      menu.appendChild(header);
      const content = document.createElement("div");
      content.style.cssText = "padding:10px 12px 12px;display:flex;flex-direction:column;gap:10px;";
      menu.appendChild(content);
      const sectionTitle = (icon, text) => {
        const t = document.createElement("div");
        t.style.cssText = "font-size:10px;font-weight:bold;color:#64748b;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:6px;";
        t.innerHTML = `<i class="fa-solid ${icon}" style="margin-right:5px;"></i>${text}`;
        return t;
      };
      const hoverLift = (btn) => {
        btn.addEventListener("mouseenter", () => { btn.style.transform = "translateY(-1px)"; btn.style.boxShadow = "0 3px 8px rgba(15,23,42,0.18)"; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; btn.style.boxShadow = ""; });
      };
      const bgSection = document.createElement("div");
      bgSection.appendChild(sectionTitle("fa-palette", "Cor de fundo"));
      const bgGrid = document.createElement("div");
      bgGrid.style.cssText = "display:grid;grid-template-columns:repeat(5,1fr);gap:5px;";
      const shiftsList = [
        ...SHIFT_TYPES.filter(s => s.active && s.show_in_menu).sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
          .map(s => ({code: String(s.code).toUpperCase(), desc: s.description || s.code})),
        {code: "RESET", desc: "Limpar Cor", bg: "#ffffff", color: "#64748b"}
      ];
      shiftsList.forEach(shift => {
        const colors = SHIFT_COLORS[shift.code] || {bg: shift.bg || "#ffffff", color: shift.color || "#000000"};
        const btn = document.createElement("button");
        btn.type = "button"; btn.title = shift.desc;
        btn.innerHTML = shift.code === "RESET" ? '<i class="fa-solid fa-eraser"></i>' : (shift.label || shift.code);
        btn.style.cssText = `border:1px solid ${shift.code === "RESET" ? "#cbd5e1" : "rgba(0,0,0,0.12)"};background:${colors.bg};color:${colors.color};height:30px;cursor:pointer; font-size:10px;font-weight:bold;border-radius:6px;transition:transform 0.1s, box-shadow 0.1s;`;
        hoverLift(btn);
        btn.addEventListener("click", () => {
          if (!__driverMenuCell) return;
          if (shift.code === "RESET") {
            delete __driverMenuCell.dataset.customBg; delete __driverMenuCell.dataset.customColor;
            applyCellColor(__driverMenuCell, __driverMenuCell.textContent.trim().toUpperCase());
            applyAllMarkingStyles(__driverMenuCell);
          } else {
            __driverMenuCell.dataset.customBg = colors.bg; __driverMenuCell.dataset.customColor = colors.color;
            __driverMenuCell.style.backgroundColor = colors.bg; __driverMenuCell.style.color = colors.color; __driverMenuCell.style.fontWeight = "bold";
          }
          hideDriverMenu();
        });
        bgGrid.appendChild(btn);
      });
      bgSection.appendChild(bgGrid);
      content.appendChild(bgSection);
      const textSection = document.createElement("div");
      textSection.appendChild(sectionTitle("fa-pen", "Cor de letra"));
      const textGrid = document.createElement("div");
      textGrid.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:5px;";
      [{label:"Preto",color:"#000000"},{label:"Branco",color:"#FFFFFF"},{label:"Vermelho",color:"#FF0000"}].forEach(item => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${item.color};border:1px solid #94a3b8;margin-right:6px;vertical-align:-1px;"></span>${item.label}`;
        btn.style.cssText = `border:1px solid #e2e8f0;background:#f8fafc;color:#1e293b;height:30px;cursor:pointer;font-size:11px;font-weight:600;border-radius:6px; transition:transform 0.1s, box-shadow 0.1s;`;
        hoverLift(btn);
        btn.addEventListener("click", () => {
          if (!__driverMenuCell) return;
          __driverMenuCell.dataset.customColor = item.color; __driverMenuCell.style.color = item.color;
          hideDriverMenu();
        });
        textGrid.appendChild(btn);
      });
      textSection.appendChild(textGrid);
      content.appendChild(textSection);
      const markSection = document.createElement("div");
      markSection.style.cssText = "border-top:1px solid #e2e8f0;padding-top:10px;";
      markSection.appendChild(sectionTitle("fa-tag", "Marcações"));
      const markGrid = document.createElement("div");
      markGrid.style.cssText = "display:grid;grid-template-columns:repeat(2,1fr);gap:6px;";
      const tint = (hex, a) => {
        const n = parseInt(hex.replace("#", ""), 16);
        return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
      };
      const makeMarkBtn = (label, icon, color, handler) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = `
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:6px;background:${color};color:#fff;font-size:11px;flex-shrink:0;">
            <i class="fa-solid ${icon}"></i>
          </span>
          <span style="flex:1;text-align:left;line-height:1.15;">${label}</span>
          <i class="fa-solid fa-check dm-check" style="color:${color};display:none;"></i>`;
        btn.style.cssText = `display:flex;align-items:center;gap:7px;border:1px solid #e2e8f0;background:#f8fafc;color:#1e293b;padding:6px 8px;cursor:pointer; font-size:11px;font-weight:600;border-radius:6px;min-height:38px;transition:transform 0.1s, box-shadow 0.1s;`;
        hoverLift(btn);
        btn.addEventListener("click", e => { e.stopPropagation(); handler(btn); });
        btn._setActive = (active) => {
          btn.style.borderColor = active ? color : "#e2e8f0";
          btn.style.background = active ? tint(color, 0.12) : "#f8fafc";
          btn.querySelector(".dm-check").style.display = active ? "inline-block" : "none";
          btn.title = active ? `Remover ${label}` : label;
        };
        return btn;
      };
      const markBtns = {};
      SHIFT_MARKINGS
        .filter(m => m.active && m.show_in_menu && getMarkingDatasetFlag(m.code))
        .sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
        .forEach(m => {
          const code = String(m.code).toUpperCase(), flag = getMarkingDatasetFlag(code), info = markingInfo(code);
          markBtns[code] = makeMarkBtn(info.description, info.icon, info.bg, () => {
            if (!__driverMenuCell) return;
            const was = __driverMenuCell.dataset[flag] === "1";
            getActiveMarkingCodes().forEach(c => {
              const f = getMarkingDatasetFlag(c);
              if (f) __driverMenuCell.dataset[f] = "0";
            });
            if (was) applyCellColor(__driverMenuCell, (__driverMenuCell.textContent || "").trim().toUpperCase());
            else {__driverMenuCell.dataset[flag] = "1"; applyMarkingStyle(__driverMenuCell, code);}
            hideDriverMenu();
          });
          markGrid.appendChild(markBtns[code]);
        });
      markSection.appendChild(markGrid);
      content.appendChild(markSection);
      document.body.appendChild(menu);
      __driverMenu = menu;
      __driverMenu._markBtns = markBtns;
      __driverMenu._markSection = markSection;
      document.addEventListener("click", hideDriverMenu);
      document.addEventListener("scroll", hideDriverMenu, true);
      document.addEventListener("keydown", e => { if (e.key === "Escape") hideDriverMenu(); });
    }
    function showDriverMenu(x, y, cell) {
      ensureDriverMenu();
      __driverMenuCell = cell;
      const row = cell.closest("tr");
      const dayMatch = (cell.className || "").match(/day-cell-(\d+)/);
      const day = dayMatch ? parseInt(dayMatch[1], 10) : null;
      __driverMenu.querySelector(".dm-name").textContent = row?.querySelector("td:nth-child(2)")?.textContent.trim() || "Célula";
      __driverMenu.querySelector(".dm-day").textContent = day && __currentMonth
        ? `Dia ${day} de ${MONTH_NAMES[__currentMonth - 1].charAt(0) + MONTH_NAMES[__currentMonth - 1].slice(1).toLowerCase()} ${__currentYear}` : "";
      const grp = getGroupByTeam(row?.querySelector("td:nth-child(4)")?.textContent || "");
      let visibleCount = 0;
      Object.entries(__driverMenu._markBtns).forEach(([code, btn]) => {
        const allowed = isMarkingAllowedForGroup(code, grp);
        btn.style.display = allowed ? "flex" : "none";
        if (allowed) visibleCount++;
        const flag = getMarkingDatasetFlag(code);
        btn._setActive(flag ? cell.dataset[flag] === "1" : false);
      });
      __driverMenu._markSection.style.display = ((grp && grp.show_markings === false) || visibleCount === 0) ? "none" : "";
      __driverMenu.style.display = "flex";
      const w = __driverMenu.offsetWidth, h = __driverMenu.offsetHeight;
      const left = Math.max(8, Math.min(x, window.innerWidth - w - 8));
      const top = (y + h > window.innerHeight - 8) ? Math.max(8, y - h) : y;
      __driverMenu.style.left = left + "px"; __driverMenu.style.top = top + "px";
    }
    function hideDriverMenu() {
      if (__driverMenu) __driverMenu.style.display = "none";
      __driverMenuCell = null;
    }    
    function _getActiveYearMonth() {
      const monthBtn = document.querySelector("#months-container-scales-employees .btn.active");
      if (!monthBtn || !__currentYear || !__currentMonth) return null;
      return {year: __currentYear, month: __currentMonth, monthBtn};
    }
    function _collectEmployeeData(rows, daysInMonth, includeNInt = false) {
      return rows.map(row => {
        const dayCells = Array.from(row.querySelectorAll("td[contenteditable='true']")).slice(0, daysInMonth);
        const shifts = dayCells.map(c => c.textContent.trim().toUpperCase());
        const cellColors = dayCells.map(cell => {
          const bg = getComputedStyle(cell).backgroundColor;
          const rgb = bg.match(/\d+/g);
          if (!rgb || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") return "FFFFFF";
          return rgb.slice(0, 3).map(x => parseInt(x).toString(16).padStart(2, "0")).join("").toUpperCase();
        });
        /* cor do texto de cada dia, tal como está no ecrã (o Excel copia-a) */
        const cellTextColors = dayCells.map(cell => {
          const rgb = (getComputedStyle(cell).color || "").match(/\d+/g);
          return rgb ? rgb.slice(0, 3).map(x => parseInt(x).toString(16).padStart(2, "0")).join("").toUpperCase() : "000000";
        });
        const emp = {
          abv_name: row.querySelector("td:nth-child(2)")?.textContent.trim() || "",
          function: row.querySelector("td:nth-child(3)")?.textContent.trim() || "",
          shifts, cellColors, cellTextColors,
          total: parseInt(row.querySelector(".total-monthly-cell")?.textContent.trim() || "0", 10)
        };
        if (includeNInt) {
          emp.n_int = row.querySelector("td:nth-child(1)")?.textContent.trim() || "";
          emp.team = row.querySelector("td:nth-child(4)")?.textContent.trim() || "";
        }
        return emp;
      });
    }
    async function loadScalesShifts(year, month) {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month}`, {headers: getSupabaseHeaders()});
        if (!response.ok) { console.warn("Nenhum shift salvo ou erro ao carregar"); return {shifts: {}, employeeData: {}}; }
        const data = await response.json();
        const shifts = {}, employeeData = {};
        data.forEach(item => {
          shifts[`${item.n_int}_${item.day}`] = {shift: item.shift, is_driver: !!item.is_driver, is_other: !!item.is_other, is_optel: !!item.is_optel, is_eip: !!item.is_eip,
                                                 custom_bg_color: item.custom_bg_color || null, custom_text_color: item.custom_text_color || null};
          if (!(item.n_int in employeeData)) employeeData[item.n_int] = {position: item.position, team: item.team, function: item.function};
        });
        return {shifts, employeeData};
      } catch (err) { console.error(err); return {shifts: {}, employeeData: {}}; }
    }
    async function loadEmployeeShiftTypes() {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");    
      if (!corpOperNr) {
        throw new Error("Não foi possível identificar a corporação.");
      }
      if (SHIFT_TYPES_CORP === corpOperNr && SHIFT_TYPES.length > 0) {
        return SHIFT_TYPES;
      }    
      const url =
        `${SUPABASE_URL}/rest/v1/reg_employee_shift_types` +
        `?select=code,description,hours,hours_holiday,hours_before_holiday,bg_color,text_color,category,sort_order,show_in_legend,show_in_menu,active` +
        `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` +
        `&active=eq.true&order=sort_order.asc`;
      /* com o horário (SQL 108) para a legenda da escala; sem essas colunas, carrega como antes */
      let response = await fetch(url.replace("show_in_menu,active", "show_in_menu,active,start_time,end_time"), {
        headers: getSupabaseHeaders()
      });
      if (!response.ok) response = await fetch(url, {headers: getSupabaseHeaders()});
      if (!response.ok) {
        throw new Error("Erro ao carregar tipos de turno: " + await response.text());
      }    
      const data = await response.json();    
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error(`Não existem turnos ativos configurados para a corporação ${corpOperNr}.`);
      }    
      SHIFT_TYPES = data;
      SHIFT_VALUES = Object.create(null);
      SHIFT_COLORS = Object.create(null);
      SHIFT_TYPES_MAP = Object.create(null);    
      data.forEach(shift => {
        const code = String(shift.code || "").trim().toUpperCase();    
        if (!code) return;    
        SHIFT_VALUES[code] = Number(shift.hours) || 0;    
        SHIFT_COLORS[code] = {bg: shift.bg_color || "#FFFFFF", color: shift.text_color || "#000000"};    
        SHIFT_TYPES_MAP[code] = shift;
      });    
      SHIFT_TYPES_CORP = corpOperNr;    
      console.log("Tipos de turno carregados:", SHIFT_TYPES);    
      return SHIFT_TYPES;
    }
    async function loadEmployeeShiftMarkings(forceReload = false) {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      if (!corpOperNr) {
        throw new Error("Não foi possível identificar a corporação.");
      }
      if (!forceReload && SHIFT_MARKINGS_CORP === corpOperNr) {
        return SHIFT_MARKINGS;
      }
      const fields = [
        "code", "description", "bg_color", "text_color", "icon", "sort_order",
        "show_in_menu", "show_in_legend", "active",
        "min_d", "min_n", "min_elements", "require_heavy_driver",
        "flag_column", "allowed_groups", "excluded_groups", "count_groups", "count_shifts"
      ].join(",");
      const url =
        `${SUPABASE_URL}/rest/v1/reg_employee_shift_markings` +
        `?select=${fields}` +
        `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` +
        `&active=eq.true` +
        `&order=sort_order.asc`;
      const response = await fetch(url, {
        headers: getSupabaseHeaders()
      });
      if (!response.ok) {
        throw new Error("Erro ao carregar as marcações: " + await response.text());
      }
      const data = await response.json();
      SHIFT_MARKINGS = Array.isArray(data) ? data : [];
      SHIFT_MARKINGS_MAP = Object.create(null);
      SHIFT_MARKINGS.forEach(marking => {
        const code = String(marking.code || "")
        .trim()
        .toUpperCase();
        if (!code) return;
        SHIFT_MARKINGS_MAP[code] = marking;
      });
      SHIFT_MARKINGS_CORP = corpOperNr;
      if (__driverMenu) { __driverMenu.remove(); __driverMenu = null; }
      return SHIFT_MARKINGS;
    }
    function getShiftMarking(code) {
      const key = String(code || "").trim().toUpperCase();
      return SHIFT_MARKINGS_MAP[key] || null;
    }
    async function loadScalesEmployees(year, month) {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        await loadEmployeeShiftTypes();
        await loadEmployeeShiftMarkings();
        await loadEmployeeGroups();
        const monthStart = `${year}-${String(month).padStart(2, "0")}-01`;
        const lastDay = new Date(year, month, 0).getDate();
        const monthEnd = `${year}-${String(month).padStart(2, "0")}-${lastDay}`;
        const url = `${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name,function,team,entry_date,exit_date&corp_oper_nr=eq.${corpOperNr}` +
                    `&and=(or(function.is.null,function.not.in.(COM,SEC)),or(entry_date.is.null,entry_date.lte.${monthEnd}),or(exit_date.is.null,exit_date.gte.${monthStart}))`;
        const isJanuary = month === 1;
        __scalesPrefetch = {key: `${year}-${month}`, weekend: loadWeekendAdjacentData(year, month), bx: loadBXPreference(year, month)};
        const [response, acumResponse, extraHoursResponse, shiftsResult] = await Promise.all([
          fetch(url, {headers: getSupabaseHeaders()}),
          isJanuary ? Promise.resolve(null) : fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month - 1}`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_extra_hours?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month}`, {headers: getSupabaseHeaders()}),
          loadScalesShifts(year, month)
        ]);
        if (!response.ok) { const body = await response.text(); console.error("Erro Supabase:", response.status, body); throw new Error("Erro ao carregar profissionais"); }
        const data = await response.json();
        if (!Array.isArray(data)) return [];
        const accumulatedMap = {}, extraHoursMap = {};
        if (acumResponse && acumResponse.ok) (await acumResponse.json()).forEach(item => { accumulatedMap[item.n_int] = item.total_accumulated || 0; });
        if (extraHoursResponse.ok) (await extraHoursResponse.json()).forEach(item => { extraHoursMap[item.n_int] = (extraHoursMap[item.n_int] || 0) + item.qtd_hours; });
        const {shifts, employeeData} = shiftsResult;
        data.forEach(emp => {
          if (employeeData && Object.keys(employeeData).length > 0) {
            const ed = employeeData[emp.n_int];
            if (ed) { emp.team = ed.team; emp.function = ed.function; emp._position = ed.position; }
          }
          emp._accumulated = accumulatedMap[emp.n_int] || 0;
          emp._extraHours = extraHoursMap[emp.n_int] || 0;
          emp._isJanuary = isJanuary;
        });
        const groupOrder = emp => { const g = getGroupByTeam(emp.team); return g ? Number(g.sort_order) : 999; };
        data.sort((a, b) => {
          const ia = groupOrder(a), ib = groupOrder(b);
          if (ia !== ib) return ia - ib;
          const ka = getOrderKey(a.team), kb = getOrderKey(b.team);
          if (ka !== kb) return ka < kb ? -1 : 1;
          const grp = getGroupByTeam(a.team);
          if (grp && grp.team_size > 1) {
            const ta = normalizeTeam(a.team), tb = normalizeTeam(b.team);
            if (ta !== tb) return ta < tb ? -1 : 1;
          }
          const na = parseInt(a.n_int, 10);
          const nb = parseInt(b.n_int, 10);
          const is700a = na >= 700 && na < 800;
          const is700b = nb >= 700 && nb < 800;
          if (is700a && !is700b) return -1;
          if (!is700a && is700b) return 1;
          return na - nb;
        });
        data._shifts = shifts;
        return data;
      } catch (err) {console.error(err); showPopup && showPopup('popup-danger', "Erro ao carregar profissionais."); return [];}
    }
    function applyShiftsToTable(shifts) {
      document.querySelectorAll("tr.data-row").forEach(row => {
        const nInt = parseInt(row.getAttribute("data-nint"), 10);
        row.querySelectorAll("td[contenteditable='true']").forEach((cell, idx) => {
          const rec = shifts[`${nInt}_${idx + 1}`];
          if (!rec) return;
          const shiftVal = (rec.shift || "").toUpperCase();
          cell.textContent = shiftVal;
          if (!rec.custom_bg_color && !rec.custom_text_color) {
            applyCellColor(cell, shiftVal);
          } else if (shiftVal) {
            if (rec.custom_bg_color) {cell.dataset.customBg = rec.custom_bg_color; cell.style.backgroundColor = rec.custom_bg_color;}
            if (rec.custom_text_color) {cell.dataset.customColor = rec.custom_text_color; cell.style.color = rec.custom_text_color;}
          } else {
            applyCellColor(cell, shiftVal);
          }
          cell.dataset.driver = "0"; cell.dataset.other = "0"; cell.dataset.optel = "0"; cell.dataset.eip = "0";
          if (rec.is_driver) {cell.dataset.driver = "1"; applyDriverStyle(cell);}
          else if (rec.is_other) {cell.dataset.other = "1"; applyOtherStyle(cell);}
          else if (rec.is_optel) {cell.dataset.optel = "1"; applyOptelStyle(cell);}
          else if (rec.is_eip) {cell.dataset.eip = "1"; applyEipStyle(cell);}
        });
      });
    }
    function getNextTeamNumber(g) {
      const tbody = document.querySelector("table.employees-table tbody");
      const prefix = normalizeTeam((g.team_prefixes || [])[0] || "").replace(/[^A-Z0-9]/g, "");
      if (!prefix) return null;
      const pad = n => `${prefix}${String(n).padStart(2, "0")}`;
      if (!tbody) return pad(1);
      const re = new RegExp(`^${prefix}(\\d+)$`);
      const teamCount = {};
      Array.from(tbody.querySelectorAll("tr.data-row"))
        .map(r => normalizeTeam(r.querySelector("td:nth-child(4)")?.textContent))
        .forEach(t => { if (re.test(t)) teamCount[t] = (teamCount[t] || 0) + 1; });
      const incomplete = Object.keys(teamCount).sort().find(t => teamCount[t] < g.team_size);
      if (incomplete) return incomplete;
      let max = 0;
      Object.keys(teamCount).forEach(t => { max = Math.max(max, parseInt(t.match(re)[1], 10)); });
      return pad(max + 1);
    }
    function renumberGroupTeams(tbody) {
      const rows = Array.from(tbody.querySelectorAll("tr.data-row"));
      EMP_GROUPS.filter(g => g.can_add_rows).forEach(g => {
        const prefix = normalizeTeam((g.team_prefixes || [])[0] || "").replace(/[^A-Z0-9]/g, "");
        if (!prefix) return;
        rows
          .filter(r => getGroupByTeam(r.querySelector("td:nth-child(4)")?.textContent)?.code === g.code)
          .forEach((row, i) => {
            const td = row.querySelector("td:nth-child(4)");
            if (td) td.textContent = `${prefix}${String(Math.floor(i / g.team_size) + 1).padStart(2, "0")}`;
          });
      });
    }
    function enableRowDragAndDrop(tbody) {
      tbody.querySelectorAll("tr.data-row").forEach(row => {
        row.draggable = true;
        row.style.cursor = "move";
        row.addEventListener("dragstart", e => {
          globalDraggedRow = row;
          row.style.opacity = "0.5";
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", "");
        });
        row.addEventListener("dragend", () => {
          row.style.opacity = "1";
          globalDraggedRow = null;
        });
        row.addEventListener("dragover", e => {
          e.preventDefault();
        });
        row.addEventListener("drop", e => {
          e.preventDefault();
          if (!globalDraggedRow || globalDraggedRow === row) return;
          for (let i = 0; i < 3; i++) {
            const tmp = globalDraggedRow.cells[i].textContent;
            globalDraggedRow.cells[i].textContent = row.cells[i].textContent;
            row.cells[i].textContent = tmp;
          }
          const tmpNint = globalDraggedRow.getAttribute("data-nint");
          globalDraggedRow.setAttribute("data-nint", row.getAttribute("data-nint"));
          row.setAttribute("data-nint", tmpNint);
          const tmpEntry = globalDraggedRow.dataset.entryDate;
          globalDraggedRow.dataset.entryDate = row.dataset.entryDate;
          row.dataset.entryDate = tmpEntry;
          const dShifts = Array.from(globalDraggedRow.querySelectorAll("td[contenteditable='true']"));
          const tShifts = Array.from(row.querySelectorAll("td[contenteditable='true']"));
          dShifts.forEach((cell, i) => {
            const tc = tShifts[i];
            if (!tc) return;
            const tmp = {text: tc.textContent, bg: tc.style.backgroundColor, color: tc.style.color, fontWeight: tc.style.fontWeight, driver: tc.dataset.driver, 
                         other: tc.dataset.other, optel: tc.dataset.optel, eip: tc.dataset.eip, customBg: tc.dataset.customBg, customColor: tc.dataset.customColor};
            tc.textContent = cell.textContent; tc.style.backgroundColor = cell.style.backgroundColor; tc.style.color = cell.style.color;
            tc.style.fontWeight = cell.style.fontWeight; tc.dataset.driver = cell.dataset.driver; tc.dataset.other = cell.dataset.other; tc.dataset.optel = cell.dataset.optel; tc.dataset.eip = cell.dataset.eip;
            tc.dataset.customBg = cell.dataset.customBg; tc.dataset.customColor = cell.dataset.customColor;
            cell.textContent = tmp.text; cell.style.backgroundColor = tmp.bg; cell.style.color = tmp.color; cell.style.fontWeight = tmp.fontWeight;
            cell.dataset.driver = tmp.driver; cell.dataset.other = tmp.other; cell.dataset.optel = tmp.optel; cell.dataset.eip = tmp.eip; cell.dataset.customBg = tmp.customBg; cell.dataset.customColor = tmp.customColor;
          });
          const dAcum = globalDraggedRow.querySelector(".total-accumulated-cell");
          const tAcum = row.querySelector(".total-accumulated-cell");
          if (dAcum && tAcum) {
            const tmp = {text: tAcum.textContent, base: tAcum.dataset.base, extra: tAcum.dataset.extraHours, isJan: tAcum.dataset.isJanuary};
            tAcum.textContent = dAcum.textContent; tAcum.dataset.base = dAcum.dataset.base; tAcum.dataset.extraHours = dAcum.dataset.extraHours;
            tAcum.dataset.isJanuary = dAcum.dataset.isJanuary; dAcum.textContent = tmp.text; dAcum.dataset.base = tmp.base;  dAcum.dataset.extraHours = tmp.extra;
            dAcum.dataset.isJanuary = tmp.isJan;
          }
          renumberGroupTeams(tbody);
          updateRowTotal(globalDraggedRow);
          updateRowTotal(row);
          globalDraggedRow = null;
        });
      });
    }
    function addTeamToGroup(g) {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) return;
      const nextTeam = getNextTeamNumber(g);
      if (!nextTeam) { showPopup('popup-danger', `O grupo ${g.title} não tem prefixo de equipa configurado.`); return false; }
      const existingCount = Array.from(tbody.querySelectorAll("tr.data-row"))
        .filter(r => normalizeTeam(r.querySelector("td:nth-child(4)")?.textContent) === normalizeTeam(nextTeam)).length;
      addTeamRows(g, nextTeam, Math.max(1, g.team_size - existingCount));
    }
    function addTeamRows(g, teamCode, count) {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) return;
      const targetSeparator = tbody.querySelector(`tr.team-separator-row[data-group="${g.code}"]`);
      if (!targetSeparator) return;
      let insertAfter = targetSeparator;
      const allRows = Array.from(tbody.children);
      for (let i = allRows.indexOf(targetSeparator) + 1; i < allRows.length; i++) {
        if (allRows[i].classList.contains("team-separator-row")) break;
        if (allRows[i].classList.contains("data-row")) insertAfter = allRows[i];
      }
      for (let i = 0; i < count; i++) {
        const tr = document.createElement("tr");
        tr.className = "data-row"; tr.setAttribute("data-nint", "");
        ["", "", `${COMMON_EMP_TD_STYLE}text-align:center;`, `${COMMON_EMP_TD_STYLE}text-align:center;`].forEach((extra, ci) => {
          const td = document.createElement("td");
          td.textContent = ci === 3 ? teamCode : "";
          td.style.cssText = COMMON_EMP_TD_STYLE + (ci >= 2 ? "text-align:center;" : "");
          tr.appendChild(td);
        });
        for (let d = 1; d <= __currentDaysInMonth; d++) tr.appendChild(_createDayCellForAddedRow(d, tr, tbody));
        const tdM = document.createElement("td"); tdM.className = "total-monthly-cell"; tdM.textContent = "0";
        tdM.style.cssText = COMMON_EMP_TD_STYLE + "text-align:center;font-weight:bold;background:#f0f0f0;"; tr.appendChild(tdM);
        const tdA = document.createElement("td"); tdA.className = "total-accumulated-cell"; tdA.textContent = "0";
        tdA.style.cssText = COMMON_EMP_TD_STYLE + "text-align:center;font-weight:bold;background:#ffe6e6;"; tr.appendChild(tdA);
        insertAfter.insertAdjacentElement("afterend", tr); insertAfter = tr;
      }
      enableRowDragAndDrop(tbody);
      _paintWeekendCells(tbody, __currentDaysInMonth);
      paintHolidaysOnTable(tbody, document.querySelector("table.employees-table"), __currentYear, __currentMonth, __currentDaysInMonth, __currentHolidayMap);
    }
    function _createDayCellForAddedRow(d, tr, tbody) {
      const td = document.createElement("td");
      td.className = `day-cell-${d}`; td.contentEditable = true; td.style.cssText = COMMON_EMP_TD_STYLE;
      td.addEventListener("contextmenu", ev => { ev.preventDefault(); showDriverMenu(ev.clientX, ev.clientY, td); });
      td.addEventListener("input", function() {
        const sel = window.getSelection(), range = sel.rangeCount ? sel.getRangeAt(0) : null, pos = range ? range.startOffset : 0;
        const value = this.textContent.trim().toUpperCase();
        if (this.textContent !== value) {
          this.textContent = value;
          if (this.firstChild) { const nr = document.createRange(); nr.setStart(this.firstChild, Math.min(pos, this.textContent.length)); nr.collapse(true); sel.removeAllRanges(); sel.addRange(nr); }
        }
        applyCellColor(this, value);
        applyBaseDayColor(this, __currentYear, __currentMonth, d, __currentHolidayMap);
        applyAllMarkingStyles(this); updateRowTotal(tr);
        applyWeekendSpecialColors(tbody, __currentYear, __currentMonth);
      });
      td.addEventListener("keydown", ev => {
        if (!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Enter"].includes(ev.key)) return;
        ev.preventDefault();
        const rows = Array.from(tbody.querySelectorAll("tr.data-row"));
        const cells = Array.from(tr.querySelectorAll("td[contenteditable='true']"));
        const ci = cells.indexOf(td), ri = rows.indexOf(tr);
        let next = null;
        if (ev.key === "ArrowRight" || ev.key === "Enter") next = ci < cells.length - 1 ? cells[ci + 1] : rows[ri + 1]?.querySelectorAll("td[contenteditable='true']")[0];
        else if (ev.key === "ArrowLeft") next = ci > 0 ? cells[ci - 1] : null;
        else if (ev.key === "ArrowDown") { const nc = Array.from(rows[ri + 1]?.querySelectorAll("td[contenteditable='true']") || []); next = nc[Math.min(ci, nc.length - 1)]; }
        else if (ev.key === "ArrowUp") { const pc = Array.from(rows[ri - 1]?.querySelectorAll("td[contenteditable='true']") || []); next = pc[Math.min(ci, pc.length - 1)]; }
        if (next) { next.focus(); const r = document.createRange(); r.selectNodeContents(next); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
      });
      td.addEventListener("focus", () => { const r = document.createRange(); r.selectNodeContents(td); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); });
      return td;
    }
    function removeEmptyRows(g) {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) return;
      let removedCount = 0;
      Array.from(tbody.querySelectorAll("tr.data-row")).forEach(row => {
        const rowGroup = getGroupByTeam(row.querySelector("td:nth-child(4)")?.textContent);
        if (!rowGroup || rowGroup.code !== g.code) return;
        const ni = row.querySelector("td:nth-child(1)")?.textContent.trim();
        const nome = row.querySelector("td:nth-child(2)")?.textContent.trim();
        const hasShifts = Array.from(row.querySelectorAll("td[contenteditable='true']")).some(c => c.textContent.trim() !== "");
        if (!ni && !nome && !hasShifts) { row.remove(); removedCount++; }
      });
      removedCount > 0 ? showPopup('popup-success', `${removedCount} Elemento(s) Removido(s).`) : showPopup('popup-danger', "Nenhuma linha vazia encontrada");
    }
    async function loadWeekendAdjacentData(year, month) {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      __prevMonthShiftsCache = {}; __nextMonthShiftsCache = {}; __lastFridayPrevCache = null; __firstMondayNextCache = null;
      let prevMonth = month - 1, prevYear = year;
      if (prevMonth === 0) { prevMonth = 12; prevYear--; }
      let nextMonth = month + 1, nextYear = year;
      if (nextMonth === 13) { nextMonth = 1; nextYear++; }
      const lastDayPrev = new Date(prevYear, prevMonth, 0).getDate();
      for (let d = lastDayPrev; d >= 1; d--) { if (atNoonLocal(prevYear, prevMonth - 1, d).getDay() === 5) { __lastFridayPrevCache = d; break; } }
      for (let d = 1; d <= 7; d++) { if (atNoonLocal(nextYear, nextMonth - 1, d).getDay() === 1) { __firstMondayNextCache = d; break; } }
      try {
        const [rPrev, rNext] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${prevYear}&month=eq.${prevMonth}&day=gte.${Math.max(1, lastDayPrev - 7)}`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${nextYear}&month=eq.${nextMonth}&day=lte.7`, {headers: getSupabaseHeaders()})
        ]);
        if (rPrev.ok) (await rPrev.json()).forEach(item => { __prevMonthShiftsCache[`${item.n_int}_${item.day}`] = item.shift; });
        if (rNext.ok) (await rNext.json()).forEach(item => { __nextMonthShiftsCache[`${item.n_int}_${item.day}`] = item.shift; });
      } catch (err) { console.error("Erro ao carregar dados mês anterior/seguinte:", err); }
    }
    function applyWeekendSpecialColors(tbody, year, month) {
      const SPECIAL_SHIFTS_FDS = ["BX","FI","FJ","LC","LP","LN"];
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidayMap = __currentHolidayMap;
      const rows = tbody.querySelectorAll("tr.data-row");
      rows.forEach(row => {
        for (let d = 1; d <= daysInMonth; d++) {
          const cell = row.querySelector(`.day-cell-${d}`);
          if (!cell) continue;
          const value = cell.textContent.trim().toUpperCase();
          if ((value && SHIFT_COLORS[value]) || cell.dataset.customBg || cell.dataset.customColor) continue;
          const holiday = holidayMap?.get(d);
          if (holiday) {cell.style.backgroundColor = holiday.optional ? HOLIDAY_OPTIONAL_COLOR : HOLIDAY_COLOR; continue;}
          const dow = atNoonLocal(year, month - 1, d).getDay();
          cell.style.backgroundColor = (dow === 6 || dow === 0) ? (WEEKEND_EMPLOYEES_COLOR || "#f9e0b0") : "";
        }
      });
      rows.forEach(row => {
        const rowNInt = parseInt(row.getAttribute("data-nint"), 10);
        if (!rowNInt) return;
        const lastDayPrevMonth = new Date(year, month - 1, 0).getDate();
        const shiftLast = __prevMonthShiftsCache[`${rowNInt}_${lastDayPrevMonth}`] || null;
        if (shiftLast !== "FE" && shiftLast !== "BX") return;
        for (let d = 1; d <= daysInMonth; d++) {
          const date = atNoonLocal(year, month - 1, d);
          const dow = date.getDay();
          if (dow !== 6 && dow !== 0 && !holidayMap?.has(d)) break;
          const cell = row.querySelector(`.day-cell-${d}`);
          if (cell) {
            const cv = cell.textContent.trim().toUpperCase();
            if (!cv || !SHIFT_COLORS[cv]) paintAbsence(cell, shiftLast);
          }
        }
      });
      rows.forEach(row => {
        for (let d = 1; d <= daysInMonth; d++) {
          const cell = row.querySelector(`.day-cell-${d}`);
          if (!cell) continue;
          const shift = cell.textContent.trim().toUpperCase();
          const nextDay = d + 1;
          if (shift === "FE" || shift === "BX") {
            const _paintCell = (dayN) => {
              const c = row.querySelector(`.day-cell-${dayN}`);
              if (c && (!c.textContent.trim().toUpperCase() || !SHIFT_COLORS[c.textContent.trim().toUpperCase()])) paintAbsence(c, shift);
            };
            let checkDay = nextDay;
            while (checkDay <= daysInMonth) {
              const checkDate = atNoonLocal(year, month - 1, checkDay);
              const checkDow = checkDate.getDay();
              const checkIsHoliday = holidayMap?.has(checkDay) && !holidayMap.get(checkDay).optional;
              const checkIsWeekend = checkDow === 0 || checkDow === 6;
              if (checkIsWeekend || checkIsHoliday) {
                _paintCell(checkDay);
                checkDay++;
              } else {
                break;
              }
            }
            continue;
          }
        }
      });
      rows.forEach(row => {
        const rowNInt = parseInt(row.getAttribute("data-nint"), 10);
        if (!rowNInt) return;
        for (let d = 1; d <= daysInMonth; d++) {
          const dow = atNoonLocal(year, month - 1, d).getDay();
          if (dow !== 6 && dow !== 0) continue;
          let shiftFriday = null, shiftMonday = null;
          if (dow === 6) {
            shiftFriday = (d === 1 && __lastFridayPrevCache) ? __prevMonthShiftsCache[`${rowNInt}_${__lastFridayPrevCache}`] || null
              : (d > 1 ? row.querySelector(`.day-cell-${d - 1}`)?.textContent.trim().toUpperCase() || null : null);
            shiftMonday = d + 2 <= daysInMonth ? row.querySelector(`.day-cell-${d + 2}`)?.textContent.trim().toUpperCase() || null
              : (__firstMondayNextCache ? __nextMonthShiftsCache[`${rowNInt}_${__firstMondayNextCache}`] || null : null);
          } else {
            shiftFriday = (d <= 2 && __lastFridayPrevCache) ? __prevMonthShiftsCache[`${rowNInt}_${__lastFridayPrevCache}`] || null
              : (d > 2 ? row.querySelector(`.day-cell-${d - 2}`)?.textContent.trim().toUpperCase() || null : null);
            shiftMonday = d + 1 <= daysInMonth ? row.querySelector(`.day-cell-${d + 1}`)?.textContent.trim().toUpperCase() || null
              : (__firstMondayNextCache ? __nextMonthShiftsCache[`${rowNInt}_${__firstMondayNextCache}`] || null : null);
          }
          const cellFDS = row.querySelector(`.day-cell-${d}`);
          if (!cellFDS) continue;
          const cellValue = cellFDS.textContent.trim().toUpperCase();
          if (cellValue && SHIFT_COLORS[cellValue]) continue;
          if (shiftFriday === "FE" || shiftFriday === "BX") {
            paintAbsence(cellFDS, shiftFriday);
            if (dow === 6) {
              const monday = d + 2;
              if (monday <= daysInMonth && holidayMap?.has(monday)) {
                const monCell = row.querySelector(`.day-cell-${monday}`);
                if (monCell && (!monCell.textContent.trim().toUpperCase() || !SHIFT_COLORS[monCell.textContent.trim().toUpperCase()])) {
                  paintAbsence(monCell, shiftFriday);
                }
              }
            }
            continue;
          }
          if (SPECIAL_SHIFTS_FDS.includes(shiftFriday) && SPECIAL_SHIFTS_FDS.includes(shiftMonday)) {
            const colorRef = dow === 6 ? SHIFT_COLORS[shiftFriday] : SHIFT_COLORS[shiftMonday];
            if (colorRef) cellFDS.style.backgroundColor = colorRef.bg;
          }
        }
      });
    }
    function updateEmployeesDayHeaders(table, year, month, daysInMonth, holidays) {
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
            const bg = holiday.optional ? "#2ecc71" : "#ffcccc", fg = holiday.optional ? "#000" : "#000";
            [h, n].forEach(el => { el.style.background=bg; el.style.color=fg; el.title=holiday.name; el.classList.add(holiday.optional?"holiday-optional":"holiday"); });
          } else {
            const bg = isWeekend ? WEEKEND_COLOR : "#f0f0f0";
            [h, n].forEach(el => { el.style.background=bg; el.style.color="#000"; el.classList.remove("holiday","holiday-optional"); });
          }
        } else { h.style.display="none"; n.style.display="none"; }
      }
    }
    async function loadBXPreference(year, month) {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employees_bx?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month}`,
          {headers: getSupabaseHeaders()}
        );
        if (!response.ok) return false;
        const data = await response.json();
        return data.length > 0 ? data[0].bx_rows_hidden : false;
      } catch (err) {
        console.error("Erro ao carregar preferência BX:", err);
        return false;
      }
    }
    async function saveBXPreference(year, month, hidden) {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employees_bx?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month}`,
          {method: "DELETE", headers: getSupabaseHeaders()}
        );
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employees_bx`,
          {
            method: "POST",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
            body: JSON.stringify({corp_oper_nr: corpOperNr, year, month, bx_rows_hidden: hidden})
          }
        );
        if (!response.ok) console.warn("Erro ao guardar preferência BX:", await response.text());
      } catch (err) {
        console.error("Erro ao guardar preferência BX:", err);
      }
    }
    function toggleBXRows(hide = true) {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) return;
      const year = __currentYear, month = __currentMonth, daysInMonth = __currentDaysInMonth;
      const holidayMap = __currentHolidayMap;
      Array.from(tbody.querySelectorAll("tr.data-row")).forEach(row => {
        const cells = Array.from(row.querySelectorAll("td[contenteditable='true']")).slice(0, daysInMonth);
        const workDayCells = cells.filter((_, idx) => {
          const dayNum = idx + 1;
          const dow = atNoonLocal(year, month - 1, dayNum).getDay();
          const holiday = holidayMap?.get(dayNum);
          const isMandatoryHoliday = holiday && !holiday.optional;
          return dow !== 0 && dow !== 6 && !isMandatoryHoliday;
        });
        if (workDayCells.length === 0) return;
        const allBX = workDayCells.every(cell => cell.textContent.trim().toUpperCase() === "BX");
        row.style.display = (hide && allBX) ? "none" : "";
      });
    }
    document.getElementById("employees-toggle-bx-btn")?.addEventListener("click", async function () {
      _bxHidden = !_bxHidden;
      toggleBXRows(_bxHidden);
      this.innerHTML = _bxHidden
        ? '<i class="fa-solid fa-eye" style="margin-right: 6px;"></i>Mostrar Baixas'
        : '<i class="fa-solid fa-eye-slash" style="margin-right: 6px;"></i>Ocultar Baixas';
      this.classList.toggle("active", _bxHidden);
      await saveBXPreference(__currentYear, __currentMonth, _bxHidden);
    });
    async function createEmployeeScalesTable(containerId, year, month, data) {
      const container = document.getElementById(containerId);
      if (!container) return;
      const rowsData = Array.isArray(data) ? data : [];
      const pf = __scalesPrefetch && __scalesPrefetch.key === `${year}-${month}` ? __scalesPrefetch : null;
      const [, bxPref] = await Promise.all([
        data && data._shifts ? (pf ? pf.weekend : loadWeekendAdjacentData(year, month)) : null,
        pf ? pf.bx : loadBXPreference(year, month)
      ]);
      if (pf) __scalesPrefetch = null;
      let tableHost = container.querySelector("#table-host");
      let infoHost = container.querySelector("#info-host");
      if (!tableHost || !infoHost) {
        container.innerHTML = "";
        tableHost = document.createElement("div"); tableHost.id = "table-host";
        infoHost = document.createElement("div"); infoHost.id = "info-host";
        infoHost.style.cssText = "display:flex;align-items:flex-start;flex-wrap:wrap;";
        container.appendChild(tableHost); container.appendChild(infoHost);
      }
      tableHost.innerHTML = "";
      const MONTH_NAMES = ["JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidayMap = getHolidayMapForMonth(year, month);
      __currentYear = year; __currentMonth = month; __currentDaysInMonth = daysInMonth; __currentHolidayMap = holidayMap;
      const title = document.createElement("h3");
      title.textContent = `ESCALA - ${MONTH_NAMES[month - 1]} ${year}`;
      Object.assign(title.style, {textAlign:"center", margin:"20px 0 -15px 0", background:"radial-gradient(circle, #ff4d4d 0%, #b30000 100%)", height:"30px", borderRadius:"3px", lineHeight:"30px", color:"#fff"});
      tableHost.appendChild(title);
      const wrapper = createTableWrapper(tableHost);
      wrapper.style.height = "500px"; wrapper.style.overflowY = "auto";
      const table = document.createElement("table");
      table.className = "employees-table"; Object.assign(table.style, {width:"100%", borderCollapse:"separated"});
      const thead = document.createElement("thead");
      const trTop = document.createElement("tr");
      ["NI","Nome","Função","Eq."].forEach((h, i) => {
        const th = document.createElement("th"); th.textContent = h; th.rowSpan = 2;
        th.style.cssText = COMMON_EMP_TH_STYLE + "border-bottom:2px solid #ccc;";
        if (i === 0) th.style.width = "40px"; if (i === 1) th.style.width = "140px";
        if (i === 2) th.style.width = "60px"; if (i === 3) th.style.width = "40px";
        trTop.appendChild(th);
      });
      for (let d = 1; d <= 31; d++) {
        const th = document.createElement("th"); th.className = `day-header-${d}`; th.style.cssText = COMMON_EMP_TH_STYLE; trTop.appendChild(th);
      }
      const thM = document.createElement("th"); thM.innerHTML = "TOTAL<br>Mensal"; thM.rowSpan = 2;
      thM.style.cssText = COMMON_EMP_TH_STYLE + "border-bottom:2px solid #ccc;width:70px;background:#131a69;color:#fff;line-height:16px;"; trTop.appendChild(thM);
      const thA = document.createElement("th"); thA.innerHTML = "TOTAL<br>Acumulado"; thA.rowSpan = 2;
      thA.style.cssText = COMMON_EMP_TH_STYLE + "border-bottom:2px solid #ccc;width:70px;background:#8B0000;color:#fff;line-height:16px;"; trTop.appendChild(thA);
      thead.appendChild(trTop);
      const trNums = document.createElement("tr");
      for (let d = 1; d <= 31; d++) {
        const th = document.createElement("th"); th.className = `day-number-${d}`; th.textContent = d;
        th.style.cssText = COMMON_EMP_TH_STYLE + "border-bottom:2px solid #ccc;"; trNums.appendChild(th);
      }
      thead.appendChild(trNums);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      table.appendChild(tbody); wrapper.appendChild(table);
      updateEmployeesDayHeaders(table, year, month, daysInMonth);
      Array.from(thead.querySelectorAll("th")).forEach(th => { th.style.position = "sticky"; th.style.top = "0"; th.style.zIndex = "10"; });
      const getRows = () => Array.from(tbody.querySelectorAll("tr.data-row"));
      const getEditableCells = (row) => Array.from(row.querySelectorAll("td[contenteditable='true']"));
      const focusCell = (td) => {
        if (!td) return; td.focus();
        const range = document.createRange(); range.selectNodeContents(td);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      };
      const navigate = (td, dir) => {
        const rows = getRows(), tr = td.parentElement, rowIdx = rows.indexOf(tr);
        const cells = getEditableCells(tr), idx = cells.indexOf(td);
        if (dir === "right") return idx < cells.length - 1 ? cells[idx + 1] : (getEditableCells(rows[rowIdx + 1] || null)[0] || null);
        if (dir === "left") return idx > 0 ? cells[idx - 1] : null;
        if (dir === "down") { const nr = rows[rowIdx + 1]; return nr ? getEditableCells(nr)[Math.min(idx, getEditableCells(nr).length - 1)] : null; }
        if (dir === "up") { const pr = rows[rowIdx - 1]; return pr ? getEditableCells(pr)[Math.min(idx, getEditableCells(pr).length - 1)] : null; }
        return null;
      };
      const createDayCell = (dayNum, rowRef) => {
        const td = document.createElement("td");
        td.className = `day-cell-${dayNum}`; td.contentEditable = true; td.style.cssText = COMMON_EMP_TD_STYLE;
        td.addEventListener("contextmenu", ev => { ev.preventDefault(); showDriverMenu(ev.clientX, ev.clientY, td); });
        td.addEventListener("input", () => {
          const sel = window.getSelection(), range = sel.rangeCount ? sel.getRangeAt(0) : null, pos = range ? range.startOffset : 0;
          const value = td.textContent.trim().toUpperCase();
          if (td.textContent !== value) {
            td.textContent = value;
            if (td.firstChild) { const nr = document.createRange(); nr.setStart(td.firstChild, Math.min(pos, td.textContent.length)); nr.collapse(true); sel.removeAllRanges(); sel.addRange(nr); }
          }
          applyCellColor(td, value); applyBaseDayColor(td, year, month, dayNum, holidayMap);
          applyAllMarkingStyles(td); updateRowTotal(rowRef); applyWeekendSpecialColors(tbody, year, month);
        });
        td.addEventListener("paste", ev => { ev.preventDefault(); document.execCommand("insertText", false, (ev.clipboardData || window.clipboardData).getData("text").trim().toUpperCase()); });
        td.addEventListener("keydown", ev => {
          if (!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Enter"].includes(ev.key)) return;
          ev.preventDefault();
          const dir = (ev.key === "ArrowRight" || ev.key === "Enter") ? "right" : ev.key === "ArrowLeft" ? "left" : ev.key === "ArrowUp" ? "up" : "down";
          const next = navigate(td, dir); if (next) focusCell(next);
        });
        td.addEventListener("focus", () => focusCell(td));
        return td;
      };
      const addGroupSeparatorRow = (g, fallbackTitle) => {
        const trSep = document.createElement("tr"); trSep.className = "team-separator-row";
        if (g) trSep.dataset.group = g.code;
        const td = document.createElement("td");
        td.colSpan = 4 + daysInMonth + 2;
        Object.assign(td.style, {fontWeight:"bold", textAlign:"center", color:"#ffffff", padding:"4px 8px", letterSpacing:"0.5px", position:"relative"});
        td.style.backgroundColor = g ? g.bg_color : "#2f4f4f";
        const flex = document.createElement("div"); flex.style.cssText = "display:flex;justify-content:center;align-items:center;position:relative;";
        const span = document.createElement("span"); span.textContent = g ? g.title : fallbackTitle; span.style.cssText = "flex:1;text-align:center;";
        flex.appendChild(span);
        if (g && g.can_add_rows) {
          const buttonsDiv = document.createElement("div"); buttonsDiv.style.cssText = "display:flex;gap:8px;position:absolute;right:0;";
          const btnStyle = "border:none;border-radius:4px;width:20px;height:20px;cursor:pointer;font-size:18px;font-weight:bold;color:white;";
          const btnAdd = document.createElement("button"); btnAdd.textContent = "+"; btnAdd.style.cssText = btnStyle + "background:#10b981;";
          btnAdd.addEventListener("click", e => {
            e.stopPropagation(); if (addTeamToGroup(g) === false) return;
            showPopup('popup-success', g.team_size > 1 ? `Equipa adicionada a ${g.title}.` : `Elemento adicionado a ${g.title}.`);
          });
          const btnRemove = document.createElement("button"); btnRemove.textContent = "−"; btnRemove.style.cssText = btnStyle + "background:#ef4444;";
          btnRemove.addEventListener("click", e => { e.stopPropagation(); removeEmptyRows(g); });
          buttonsDiv.appendChild(btnAdd); buttonsDiv.appendChild(btnRemove); flex.appendChild(buttonsDiv);
        }
        td.appendChild(flex); trSep.appendChild(td); tbody.appendChild(trSep);
      };
      let lastGroupKey = null;
      rowsData.forEach(item => {
        const g = getGroupByTeam(item.team);
        const groupKey = g ? g.code : getGroupTitle(item.team);
        if (groupKey !== lastGroupKey) { addGroupSeparatorRow(g, getGroupTitle(item.team)); lastGroupKey = groupKey; }
        const tr = document.createElement("tr"); tr.className = "data-row"; tr.setAttribute("data-nint", item.n_int); tr.dataset.entryDate = item.entry_date || null;
        const fields = [
          {text: String(item.n_int).padStart(3, "0"), extra: ""},
          {text: item.abv_name || "", extra: ""},
          {text: item.function || "", extra: "text-align:center;"},
          {text: normalizeTeam(item.team), extra: "text-align:center;"}
        ];
        fields.forEach(({text, extra}) => { const td = document.createElement("td"); td.textContent = text; td.style.cssText = COMMON_EMP_TD_STYLE + extra; tr.appendChild(td); });
        for (let d = 1; d <= daysInMonth; d++) tr.appendChild(createDayCell(d, tr));
        const tdM = document.createElement("td"); tdM.className = "total-monthly-cell"; tdM.textContent = "0";
        tdM.style.cssText = COMMON_EMP_TD_STYLE + "text-align:center;font-weight:bold;background:#f0f0f0;"; tr.appendChild(tdM);
        const tdA = document.createElement("td"); tdA.className = "total-accumulated-cell";
        const base = item._accumulated || 0, extra = item._extraHours || 0;
        tdA.textContent = base + extra; tdA.dataset.base = base; tdA.dataset.extraHours = extra; tdA.dataset.isJanuary = item._isJanuary ? "1" : "0";
        tdA.style.cssText = COMMON_EMP_TD_STYLE + "text-align:center;font-weight:bold;background:#ffe6e6;"; tr.appendChild(tdA);
        tbody.appendChild(tr);
      });
      _paintWeekendCells(tbody, daysInMonth);
      paintWeekendHeaders(table, year, month, daysInMonth);
      paintHolidaysOnTable(tbody, table, year, month, daysInMonth, holidayMap);
      enableRowDragAndDrop(tbody);
      const firstEditable = tbody.querySelector("tr.data-row td[contenteditable='true']");
      if (firstEditable) firstEditable.focus();
      if (data._shifts) {
        applyShiftsToTable(data._shifts);
        tbody.querySelectorAll("tr.data-row").forEach(row => {
          updateRowTotal(row);
          row.querySelectorAll("td[contenteditable='true']").forEach((td, idx) => applyBaseDayColor(td, year, month, idx + 1, holidayMap));
        });
        paintWeekendHeaders(table, year, month, daysInMonth);
        paintHolidaysOnTable(tbody, table, year, month, daysInMonth, holidayMap);
        applyWeekendSpecialColors(tbody, year, month);
      }
      const temp = document.createElement("div"); temp.style.cssText = infoHost.style.cssText;
      displayWorkingHoursInfo(temp, year, month); displayShiftsLegend(temp, year, month);
      infoHost.replaceChildren(...temp.childNodes);
      _bxHidden = bxPref;
      const btnBX = document.getElementById("employees-toggle-bx-btn");
      if (btnBX) {
        btnBX.innerHTML = _bxHidden
          ? '<i class="fa-solid fa-eye" style="margin-right: 6px;"></i>Mostrar Baixas'
          : '<i class="fa-solid fa-eye-slash" style="margin-right: 6px;"></i>Ocultar Baixas';
        btnBX.classList.toggle("active", _bxHidden);
      }
      if (_bxHidden) toggleBXRows(true);
    }
    let __lastINEMIssues = [];
    let __lastEIPIssues = [];
    let __lastOPTELIssues = [];
    let __activeAnalyzeTab = "inem";
    async function analyzeINEMSchedule() {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) {
        showPopup('popup-danger', "Nenhuma tabela aberta.");
        return;
      }
      if (!__currentYear || !__currentMonth) {
        showPopup('popup-danger', "Seleciona mês e ano primeiro.");
        return;
      }
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const mpSet = new Set();
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int&corp_oper_nr=eq.${corpOperNr}&MP=eq.true`, {headers: getSupabaseHeaders()});
        if (!res.ok) throw new Error(await res.text());
        (await res.json()).forEach(r => mpSet.add(parseInt(r.n_int, 10)));
      } catch (err) {
        console.error("Erro ao carregar MP:", err);
        showPopup('popup-danger', "Erro ao carregar os MP.");
        return;
      }
      try {
        await loadEmployeeShiftMarkings();
      } catch (err) {
        console.error("Erro ao carregar marcações:", err);
        showPopup('popup-danger', "Erro ao carregar as marcações.");
        return;
      }
      const daysInMonth = __currentDaysInMonth;
      const issuesINEM = [];
      const issuesEIP = [];
      const issuesOPTEL = [];
      __lastINEMIssues = [];
      __lastEIPIssues = [];
      __lastOPTELIssues = [];
      const cfgINEM = markingInfo("INEM"), cfgOPTEL = markingInfo("OPTEL"), cfgEIP = markingInfo("EIP");
      const MIN_D = cfgINEM.min_d, MIN_N = cfgINEM.min_n;
      const MIN_OPTEL_D = cfgOPTEL.min_d, MIN_OPTEL_N = cfgOPTEL.min_n;
      const MIN_EIP = cfgEIP.min_elements, REQ_MP = cfgEIP.require_heavy_driver;
      const inemGroups = new Set(cfgINEM.count_groups || []);
      const inemShifts = new Set(cfgINEM.count_shifts || []);
      const optelGroups = new Set(cfgOPTEL.count_groups || []);
      const optelShifts = new Set(cfgOPTEL.count_shifts || []);
      const eipGroups = new Set(cfgEIP.count_groups || []);
      const eipShifts = new Set(cfgEIP.count_shifts || []);
      const red = (txt) => `<span style="color:#ff4d4d;font-weight:bold;">${txt}</span>`;
      const styleD = `<span style="color:#DAA520;font-weight:bold;">Turno D</span>`;
      const styleN = `<span style="color:#4A90E2;font-weight:bold;">Turno N</span>`;
      const rows = tbody.querySelectorAll("tr.data-row");
      for (let d = 1; d <= daysInMonth; d++) {
        let countD = 0, countN = 0;
        let optelD = 0, optelN = 0;
        rows.forEach(row => {
          const cell = row.querySelector(`.day-cell-${d}`);
          if (!cell) return;
          const val = cell.textContent.trim().toUpperCase();
          const grp = getGroupByTeam(row.querySelector("td:nth-child(4)")?.textContent || "");
          const grpCode = grp?.code || "";
          if (optelGroups.has(grpCode) || cell.dataset.optel === "1") {
            if (optelShifts.has(val)) {
              if (val === "D") optelD++;
              if (val === "N") optelN++;
            }
            return;
          }
          if (cell.dataset.eip === "1") return;
          if (!inemGroups.has(grpCode)) return;
          if (grpCode !== cfgINEM.code && cell.dataset.driver !== "1") return;
          if (inemShifts.has(val)) {
            if (val === "D") countD++;
            if (val === "N") countN++;
          }
        });
        if (countD < MIN_D) {
          issuesINEM.push(`Dia ${d}: ${styleD} ${red(MIN_D - countD)} OP(s)`);
          __lastINEMIssues.push({day: d, shift: "D", missing: MIN_D - countD});
        }
        if (countN < MIN_N) {
          issuesINEM.push(`Dia ${d}: ${styleN} ${red(MIN_N - countN)} OP(s)`);
          __lastINEMIssues.push({day: d, shift: "N", missing: MIN_N - countN});
        }
        if (optelD < MIN_OPTEL_D) {
          issuesOPTEL.push(`Dia ${d}: ${styleD} ${red(MIN_OPTEL_D - optelD)} OPTEL`);
          __lastOPTELIssues.push({day: d, shift: "D", missing: MIN_OPTEL_D - optelD});
        }
        if (optelN < MIN_OPTEL_N) {
          issuesOPTEL.push(`Dia ${d}: ${styleN} ${red(MIN_OPTEL_N - optelN)} OPTEL`);
          __lastOPTELIssues.push({day: d, shift: "N", missing: MIN_OPTEL_N - optelN});
        }
        let eipMarked = 0, eipMarkedMP = 0;
        const eipByGroup = {};
        eipGroups.forEach(gCode => { eipByGroup[gCode] = {total: 0, mp: 0}; });
        rows.forEach(row => {
          const cell = row.querySelector(`.day-cell-${d}`);
          if (!cell || cell.dataset.optel === "1") return;
          const val = cell.textContent.trim().toUpperCase();
          const nInt = parseInt(row.getAttribute("data-nint"), 10);
          const isMP = mpSet.has(nInt);
          const grpCode = getGroupByTeam(row.querySelector("td:nth-child(4)")?.textContent || "")?.code || "";
          if (cell.dataset.eip === "1") {
            eipMarked++;
            if (isMP) eipMarkedMP++;
            return;
          }
          if (!eipShifts.has(val) || !eipByGroup[grpCode]) return;
          eipByGroup[grpCode].total++;
          if (isMP) eipByGroup[grpCode].mp++;
        });
        const groupCodes = Array.from(eipGroups);
        const totals = groupCodes.map(g => eipByGroup[g]?.total || 0);
        const maxTotal = totals.length ? Math.max(...totals) : 0;
        if (maxTotal === 0 && eipMarked === 0) continue;
        const topGroups = groupCodes.filter(g => (eipByGroup[g]?.total || 0) === maxTotal);
        const formatGroupLabel = gCode => gCode.replace(/^EIP(\d+)$/, (_, n) => `EIP ${String(n).padStart(2, "0")}`);
        const label = maxTotal === 0 ? "EIP"
                    : topGroups.length === 1 ? formatGroupLabel(topGroups[0])
                    : `EIP ${topGroups.map(g => g.replace(/^EIP/, "").padStart(2, "0")).join("/")}`;
        const total = totals.reduce((acc, n) => acc + n, 0) + eipMarked;
        const mp = groupCodes.reduce((acc, g) => acc + (eipByGroup[g]?.mp || 0), 0) + eipMarkedMP;
        if (REQ_MP && mp === 0) issuesEIP.push(`Dia ${d}: ${styleD} ${label} sem ${red("Motorista de Pesados.")}`);
        if (total < MIN_EIP) {
          const missing = MIN_EIP - total;
          issuesEIP.push(`Dia ${d}: ${styleD} ${label} ${missing === 1 ? "falta" : "faltam"} ${red(missing)} ${missing === 1 ? "elemento" : "elementos"}`);
        }
        if ((REQ_MP && mp === 0) || total < MIN_EIP)
          __lastEIPIssues.push({day: d, noMP: REQ_MP && mp === 0, missing: Math.max(0, MIN_EIP - total)});
      }
      if (issuesINEM.length === 0 && issuesEIP.length === 0 && issuesOPTEL.length === 0) {
        showPopup('popup-success', "Dotação mínima INEM, EIP e OPTEL assegurada para todos os dias.");
        return;
      }
      const popup = document.getElementById('popup-analyze-inem');
      if (!popup) return;
      rhGetDispMails();
      const body = popup.querySelector('.popup-body');
      if (!document.getElementById('analyze-list-scroll-style')) {
        const st = document.createElement('style');
        st.id = 'analyze-list-scroll-style';
        st.innerHTML = `
          .analyze-list::-webkit-scrollbar {width: 6px;}
          .analyze-list::-webkit-scrollbar-track {background: transparent;}
          .analyze-list::-webkit-scrollbar-thumb {background: #b0b7c3; border-radius: 3px;}
          .analyze-list::-webkit-scrollbar-thumb:hover {background: #8a93a3;}
        `;
        document.head.appendChild(st);
      }
      const sections = [
        {key: "inem", label: "INEM", icon: "fa-truck-medical", issues: issuesINEM, ok: "Dotação INEM assegurada.",
         rule: `Dotação mínima: <b>${MIN_D}</b> elementos no Turno D e <b>${MIN_N}</b> no Turno N por dia.`},
        {key: "eip", label: "EIP", icon: "fa-fire", issues: issuesEIP, ok: "Dotação EIP assegurada.",
         rule: `Dotação mínima: <b>${MIN_EIP}</b> elementos${REQ_MP ? ", incluindo <b>1</b> Motorista de Pesados" : ""}.`},
        {key: "optel", label: "OPTEL", icon: "fa-headset", issues: issuesOPTEL, ok: "Dotação OPTEL assegurada.",
         rule: `Dotação mínima: <b>${MIN_OPTEL_D}</b> OPTEL no Turno D e <b>${MIN_OPTEL_N}</b> OPTEL no Turno N.`}
      ];
      const tabBtn = (s) => {
        const badge = s.issues.length
          ? `<span style="background:#dc3545; color:#fff; border-radius:10px; padding:1px 7px; font-size:10px; margin-left:6px;">${s.issues.length}</span>`
          : `<i class="fa-solid fa-check" style="color:#10b981; margin-left:6px;"></i>`;
        return `<button type="button" class="analyze-tab" data-tab="${s.key}"
                  style="flex:1; display:flex; align-items:center; justify-content:center; padding:6px 10px; border:1px solid #cbd5e1; border-radius:4px; background:#f8fafc; color:#1e293b; font-weight:bold; font-size:12px; cursor:pointer;">
                  <i class="fa-solid ${s.icon}" style="margin-right:6px;"></i>${s.label}${badge}
                </button>`;
      };
      const panel = (s) => `
        <div class="analyze-panel" data-panel="${s.key}" style="display:none; flex-direction:column; height:280px;">
          <div style="font-size:12px; color:#475569; font-weight:600;">${s.rule}</div>
          <div class="analyze-list" style="flex:1; min-height:0; overflow-y:auto; margin:8px 0; padding:8px 10px; font-weight:bold; font-size:12px; line-height:1.6; background:#f3f4f6; border:1px solid #e5e7eb; border-radius:4px; scrollbar-width:thin; scrollbar-color:#b0b7c3 transparent;">
            ${s.issues.length ? s.issues.join("<br>") : `<span style="color:#059669;"><i class="fa-solid fa-circle-check" style="margin-right:4px;"></i>${s.ok}</span>`}
          </div>
        </div>`;
      body.innerHTML = `
        <div style="width:480px; max-width:100%;">
          <div style="display:flex; gap:6px; margin-bottom:10px;">${sections.map(tabBtn).join("")}</div>
          ${sections.map(panel).join("")}
        </div>`;
      const requestBtn = popup.querySelector('[onclick*="requestINEMElements"]');
      const titleEl = popup.querySelector('[class*="title"]') || popup.querySelector('h1, h2, h3, h4');
      const activate = (key) => {
        __activeAnalyzeTab = key;
        if (titleEl) titleEl.textContent = `Turnos ${sections.find(s => s.key === key)?.label || ""} por Preencher`;
        if (requestBtn) {
          const hasIssues = sections.find(s => s.key === key)?.issues.length > 0;
          requestBtn.disabled = !hasIssues;
          requestBtn.style.opacity = hasIssues ? "1" : "0.5";
          requestBtn.style.cursor = hasIssues ? "pointer" : "not-allowed";
          requestBtn.title = hasIssues ? "" : "Dotação assegurada: não há turnos por preencher.";
        }
        body.querySelectorAll(".analyze-tab").forEach(b => {
          const on = b.dataset.tab === key;
          b.style.background = on ? "#2b6ca3" : "#f8fafc";
          b.style.color = on ? "#ffffff" : "#1e293b";
          b.style.borderColor = on ? "#2b6ca3" : "#cbd5e1";
        });
        body.querySelectorAll(".analyze-panel").forEach(p => {
          p.style.display = p.dataset.panel === key ? "flex" : "none";
        });
      };
      body.querySelectorAll(".analyze-tab").forEach(b => b.addEventListener("click", () => activate(b.dataset.tab)));
      activate((sections.find(s => s.issues.length) || sections[0]).key);
      popup.classList.add('show');
    }
    let rhDispMailsCache = null;
    async function rhGetDispMails() {
      if (rhDispMailsCache) return rhDispMailsCache;
      try {
        const corpNr = sessionStorage.getItem("currentCorpOperNr");
        const res = await fetch(`${SUPABASE_URL}/rest/v1/mails_config?corp_oper_nr=eq.${corpNr}&category=in.(rh_disp_mail_to,rh_disp_mail_cc)&select=category,value`, {headers: getSupabaseHeaders()});
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        const val = (cat) => String(rows.find(r => r.category === cat)?.value || "").split(",").map(e => e.trim()).filter(Boolean).join(", ");
        rhDispMailsCache = {to: val("rh_disp_mail_to"), cc: val("rh_disp_mail_cc")};
        return rhDispMailsCache;
      } catch (err) {
        console.warn("Não foi possível obter os emails das disponibilidades:", err);
        return {to: "", cc: ""};
      }
    }
    async function requestElements(type = "inem") {
      const nameMonth = MONTH_NAMES[__currentMonth - 1];
      let title, lines;
      if (type === "eip") {
        title = "Turnos EIP por Preencher";
        lines = __lastEIPIssues.map(i => {
          const parts = [];
          if (i.missing > 0) parts.push(`*${i.missing}* ${i.missing === 1 ? "elemento" : "elementos"}`);
          if (i.noMP) parts.push(`sem *Motorista de Pesados*`);
          return `Dia ${i.day}: Turno D ${parts.join(" - ")}`;
        });
      } else if (type === "optel") {
        title = "Turnos OPTEL por Preencher";
        lines = __lastOPTELIssues.map(i => `Dia ${i.day}: Turno ${i.shift} *${i.missing}* OPTEL`);
      } else {
        title = "Turnos INEM por Preencher";
        lines = __lastINEMIssues.map(i => `Dia ${i.day}: Turno ${i.shift} *${i.missing}* OP(s)`);
      }
      if (!lines.length) {
        showPopup('popup-info', `Não há ${title.toLowerCase()}.`);
        return;
      }
      let message = `*🚨INFORMAÇÃO🚨*\n\n`;
      message += `*${title} - ${nameMonth} ${__currentYear}*\n\n`;
      message += `${lines.join('\n')}\n\n`;
      const dispMails = await rhGetDispMails();
      if (dispMails.to) message += `As disponibilidades devem ser remetidas para ${dispMails.to}${dispMails.cc ? ` com conhecimento de ${dispMails.cc}` : ""}.\n`;
      message += `Obrigado pela vossa colaboração!`;
      navigator.clipboard.writeText(message).then(() => {
        closePopup('popup-analyze-inem');
        showPopup('popup-success', "Mensagem criada e copiada! Pode colar no WhatsApp.");
      }).catch(() => {
        showPopup('popup-danger', 'Erro ao copiar.');
      });
    }
    function requestINEMElements() { requestElements(__activeAnalyzeTab || "inem"); }
    async function cleanEmployeeScales({ autoSave = false } = {}) {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) {showPopup('popup-danger', "Nenhuma tabela aberta."); return;}
      const ym = _getActiveYearMonth();
      if (!ym) {showPopup('popup-danger', "Seleciona mês e ano primeiro."); return;}
      const {year, month} = ym;
      const daysInMonth = new Date(year, month, 0).getDate();
      const table = tbody.closest("table");
      const holidayMap = getHolidayMapForMonth(year, month);
      Array.from(tbody.querySelectorAll("tr.data-row")).forEach(row => {
        Array.from(row.querySelectorAll("td[contenteditable='true']")).slice(0, daysInMonth).forEach((cell, idx) => {
          cell.textContent = ""; delete cell.dataset.driver; delete cell.dataset.other; delete cell.dataset.optel; delete cell.dataset.eip;
          cell.style.color = ""; cell.style.fontWeight = ""; cell.style.backgroundColor = ""; cell.title = "";
          applyBaseDayColor(cell, year, month, idx + 1, holidayMap);
        });
        const totalMonthlyCell = row.querySelector(".total-monthly-cell");
        if (totalMonthlyCell) totalMonthlyCell.textContent = "0";
        const totalAcumCell = row.querySelector(".total-accumulated-cell");
        if (totalAcumCell) {
          const base = parseFloat(totalAcumCell.dataset.base || 0), extra = parseFloat(totalAcumCell.dataset.extraHours || 0);
          const isJan = totalAcumCell.dataset.isJanuary === "1";
          const diff = 0 - calculateWorkingHours(year, month).workingHours + extra;
          totalAcumCell.textContent = String(isJan ? diff : base + diff);
        }
      });
      if (table) { paintWeekendHeaders(table, year, month, daysInMonth); paintHolidaysOnTable(tbody, table, year, month, daysInMonth, holidayMap); }
      showPopup('popup-success', "Turnos Removidos. Escala Reíniciada.");
    }
    async function setEmployeeScaleStatus(corpOperNr, year, month, validated) {
      const row = {corp_oper_nr: String(corpOperNr), year: Number(year), month: Number(month), is_validated: !!validated,
                   validated_at: validated ? new Date().toISOString() : null,
                   validated_by: validated ? (sessionStorage.getItem("currentUserDisplay") || sessionStorage.getItem("currentUserName") || null) : null};
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_scales_status?on_conflict=corp_oper_nr,year,month`, {
        method: "POST",
        headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "resolution=merge-duplicates,return=minimal"},
        body: JSON.stringify(row)
      });
      if (!res.ok) throw new Error(`Estado da escala não atualizado (${res.status}): ${await res.text()}`);
    }
    async function saveEmployeeScales() {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) {showPopup('popup-danger', "Nenhuma tabela aberta."); return;}
      const ym = _getActiveYearMonth();
      if (!ym) {showPopup('popup-danger', "Seleciona mês e ano primeiro."); return;}
      const {year, month, monthBtn} = ym;
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const saveBtn = document.getElementById("employees-save-btn");
      if (saveBtn) { saveBtn.disabled = true; saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 6px;"></i>A guardar...'; }
      try {
        const rows = Array.from(tbody.querySelectorAll("tr.data-row"));
        const shiftsPayload = [], employeesUpdate = [], accumulatedPayload = [];
        rows.forEach((row, position) => {
          const nInt = parseInt(row.getAttribute("data-nint"), 10);
          const abvName = row.querySelector("td:nth-child(2)")?.textContent.trim() || "";
          const func = row.querySelector("td:nth-child(3)")?.textContent.trim() || "";
          const team = row.querySelector("td:nth-child(4)")?.textContent.trim() || "";
          if (!nInt || !abvName) return;
          employeesUpdate.push({n_int: nInt, abv_name: abvName, function: func, team, corp_oper_nr: corpOperNr});
          row.querySelectorAll("td[contenteditable='true']").forEach((cell, idx) => {
            const shift = cell.textContent.trim().toUpperCase();
            const customBg = (cell.dataset.customBg && cell.dataset.customBg !== "undefined") ? cell.dataset.customBg : null;
            const customColor = (cell.dataset.customColor && cell.dataset.customColor !== "undefined") ? cell.dataset.customColor : null;
            if (shift || customBg || customColor)
              shiftsPayload.push({n_int: nInt, abv_name: abvName, day: idx + 1, month, year, shift: shift || " ", team, function: func, position, corp_oper_nr: corpOperNr, is_driver: cell.dataset.driver === "1", is_other: cell.dataset.other === "1", is_optel: cell.dataset.optel === "1", is_eip: cell.dataset.eip === "1",
                                  custom_bg_color: customBg, custom_text_color: customColor});});
          const totalMonthly = calculateProfessionalsRowTotal(row);
          const totalAcumCell = row.cells[row.cells.length - 1];
          const baseAcum = parseFloat(totalAcumCell.dataset.base || 0);
          const extraAcum = parseFloat(totalAcumCell.dataset.extraHours || 0);
          const isJanAcum = totalAcumCell.dataset.isJanuary === "1";
          const diffAcum = totalMonthly - calculateWorkingHours(year, month).workingHours + extraAcum;
          const totalAccumulated = isJanAcum ? diffAcum : baseAcum + diffAcum;
          accumulatedPayload.push({n_int: nInt, abv_name: abvName, year, month, monthly_total: totalMonthly, total_accumulated: totalAccumulated, corp_oper_nr: corpOperNr});
        });
        const rpc1 = await fetch(`${SUPABASE_URL}/rest/v1/rpc/replace_month_rows`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_table: "reg_employee_shifts", p_corp: String(corpOperNr), p_year: String(year), p_month: String(month), p_rows: shiftsPayload, p_keep_functions: ["COM", "SEC"]})
        });
        if (!rpc1.ok) throw new Error("Erro ao guardar shifts: " + await rpc1.text());
        await Promise.all(employeesUpdate.map(emp =>
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?n_int=eq.${emp.n_int}&corp_oper_nr=eq.${emp.corp_oper_nr}`, {
          method:"PATCH", 
          headers:{...getSupabaseHeaders(),"Content-Type":"application/json","Prefer":"return=minimal"}, body:JSON.stringify({abv_name:emp.abv_name, function:emp.function, team:emp.team})})
          .then(r => { if (!r.ok) console.warn(`Erro ao atualizar employee ${emp.n_int}`); })
          .catch(err => console.warn(`Erro ao atualizar employee ${emp.n_int}:`, err))
        ));
        const rpc2 = await fetch(`${SUPABASE_URL}/rest/v1/rpc/replace_month_rows`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_table: "reg_employees_acumul", p_corp: String(corpOperNr), p_year: String(year), p_month: String(month), p_rows: accumulatedPayload})
        });
        if (!rpc2.ok) {
          console.warn("⚠️ Erro ao guardar acumulados:", await rpc2.text());
          showPopup('popup-danger', `Escala de ${monthBtn.textContent} ${year} guardada, mas o banco de horas NÃO foi atualizado. Volte a gravar.`);
          return;
        }
        await propagateAccumulatedForward(corpOperNr, year, month);
        try {
          await setEmployeeScaleStatus(corpOperNr, year, month, false);
        } catch (errStatus) {
          console.warn(errStatus);
          showPopup('popup-danger', `Escala de ${monthBtn.textContent} ${year} guardada, mas o estado (por validar) não foi atualizado.`);
          return;
        }
        showPopup('popup-success', `Escala de ${monthBtn.textContent} ${year} guardada com sucesso!`);
      } catch (err) {
        console.error("Erro ao guardar escala:", err); showPopup('popup-danger', "Erro ao guardar: " + err.message);
      } finally {
        if (saveBtn) { saveBtn.disabled = false; saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk" style="margin-right: 6px;"></i>Guardar'; }
      }
    }
    async function emitEmployeesScale(format = "xlsx") {
      const tbody = document.querySelector("table.employees-table")?.querySelector("tbody");
      if (!tbody) { console.error("Erro: tabela não carregada."); return; }
      const ym = _getActiveYearMonth();
      if (!ym) { console.error("Erro: ano/mês não selecionados."); return; }
      const {year, month} = ym;
      try {
        showLoadingPopup("A preparar escala...");
        const rows = Array.from(tbody.querySelectorAll("tr.data-row"))
          .filter(row => row.style.display !== "none");    
        if (!rows.length) { console.error("Erro: nenhuma linha encontrada."); return; }
        const daysInMonth = new Date(year, month, 0).getDate();
        const employees = _collectEmployeeData(rows, daysInMonth, true);
        const {workingHours} = calculateWorkingHours(year, month);
        /* escala gerada pela configuração da corporação: secções = grupos, legenda = marcações e turnos "Mostrar na legenda" */
        try { await loadEmployeeGroups(); } catch (e) { console.warn("Escala: grupos não carregados:", e.message); }
        employees.forEach(emp => { const g = EMP_GROUPS.length ? getGroupByTeam(emp.team) : null; emp.group = g ? g.code : null; });
        const hhmm = t => String(t || "").slice(0, 5);
        const legend = {
          markings: (SHIFT_MARKINGS || []).filter(m => m.show_in_legend !== false && m.active !== false)
            .map(m => ({code: "", showCode: false, label: m.description || m.code, bg: m.bg_color || "#FFFFFF", color: m.text_color || "#000000"})),
          shifts: (SHIFT_TYPES || []).filter(t => t.show_in_legend !== false && t.active !== false)
            .map(t => {
              const times = t.start_time && t.end_time ? `${hhmm(t.start_time)} - ${hhmm(t.end_time)}` : "";
              const desc = String(t.description || t.code || "");
              return {code: t.code, label: times ? (/\d{1,2}:\d{2}/.test(desc) ? desc : `${desc} (${times})`) : desc, bg: t.bg_color || "#FFFFFF", color: t.text_color || "#000000"};
            })
        };
        const {corpLogoData} = await getDocCorp();
        const texts = await fetchScaleTexts();
        updateLoadingPopup(`A gerar escala em ${format === "pdf" ? "PDF" : "Excel"}...`);
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method:"POST", headers:{"Content-Type":"application/json"},
          body:JSON.stringify({mode:"monthly_scales", year, month, employees, workingHours, format, municipalHoliday: sessionStorage.getItem("municipalHoliday") || "", municipalHolidayName: sessionStorage.getItem("municipalHolidayName") || "",
                               groups: EMP_GROUPS.map(g => ({code: g.code, title: g.title})), legend, corpLogoData, texts})
        });
        if (!response.ok) throw new Error(`Erro API: ${response.status} ${await response.text().catch(() => "")}`);
        const url = URL.createObjectURL(await response.blob());
        const a = document.createElement("a"); a.href = url;
        const monthNames = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
        a.download = `Escala_Funcionários_${monthNames[month - 1]}_${year}.${format === "pdf" ? "pdf" : "xlsx"}`;
        a.click(); URL.revokeObjectURL(url);
        if (format === "pdf") {
          try {
            await setEmployeeScaleStatus(sessionStorage.getItem("currentCorpOperNr"), year, month, true);
          } catch (errStatus) {
            console.warn(errStatus);
            hideLoadingPopup(); showPopup('popup-danger', "PDF gerado, mas a escala não ficou marcada como validada. Tente novamente.");
            return;
          }
        }
        hideLoadingPopup(); showPopup('popup-info', `Escala gerada com sucesso, em formato ${format === "pdf" ? "PDF" : "Excel"}!`);
      } catch (err) {hideLoadingPopup(); console.error("Erro ao gerar folha:", err); showPopup('popup-danger', `Erro: ${err.message}`);}
    }
    async function emitStitchSheets() {
      const tbody = document.querySelector("table.employees-table tbody");
      if (!tbody) {showPopup('popup-danger', "Nenhuma tabela aberta."); return;}
      const ym = _getActiveYearMonth();
      if (!ym) {showPopup('popup-danger', "Selecione mês e ano primeiro."); return;}
      const {year, month} = ym;
      const MONTH_NAMES = ["JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
      try {
        const daysInMonth = new Date(year, month, 0).getDate();
        const employees = _collectEmployeeData(Array.from(tbody.querySelectorAll("tr.data-row")), daysInMonth).filter(emp => emp.abv_name);
        if (!employees.length) {showPopup('popup-danger',"Nenhum funcionário encontrado."); return; }
        showLoadingPopup(`A iniciar geração de ${employees.length} folhas...`);
        const workingHours = calculateWorkingHours(year, month).workingHours;
        await cb360LoadLib('pdflib');
        const {PDFDocument} = PDFLib;
        const mergedPdf = await PDFDocument.create();
        for (let i = 0; i < employees.length; i++) {
          const emp = employees[i];
          updateLoadingPopup(`A processar [${i + 1}/${employees.length}]: ${emp.abv_name}`, Math.round(((i + 1) / employees.length) * 100));
          const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
            method:"POST", headers:{"Content-Type":"application/json"},
            body:JSON.stringify({mode:"point_sheet", year, month, employee: emp, workingHours, municipalHoliday: sessionStorage.getItem("municipalHoliday") || "", municipalHolidayName: sessionStorage.getItem("municipalHolidayName") || ""})
          });
          if (!response.ok) { const err = await response.json(); throw new Error(`Erro no funcionário ${emp.abv_name}: ${err.error || "Falha na API"}`); }
          const donor = await PDFDocument.load(await response.arrayBuffer());
          (await mergedPdf.copyPages(donor, donor.getPageIndices())).forEach(p => mergedPdf.addPage(p));
        }
        updateLoadingPopup("A gerar ficheiro final...");
        const url = URL.createObjectURL(new Blob([await mergedPdf.save()], {type:"application/pdf"}));
        const a = document.createElement("a"); a.href = url; a.download = `Folhas_Ponto_${MONTH_NAMES[month - 1]}_${year}.pdf`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
        hideLoadingPopup(); showPopup('popup-success',"Todas as folhas foram geradas com sucesso!");
      } catch (err) { hideLoadingPopup(); console.error("Erro completo:", err); showPopup('popup-danger',"Erro: " + err.message); }
    }
    document.getElementById("employees-clean-btn")?.addEventListener("click", cleanEmployeeScales);
    document.getElementById("employees-save-btn")?.addEventListener("click", saveEmployeeScales);
    document.getElementById("employees-emit-xlsx-btn")?.addEventListener("click", () => emitEmployeesScale("xlsx"));
    document.getElementById("employees-emit-pdf-btn")?.addEventListener("click", () => emitEmployeesScale("pdf"));
    document.getElementById("employees-emit-stitch-marker-btn")?.addEventListener("click", emitStitchSheets);
    /* ============================================================================
    FASE 02 - SETTING UP SHIFTS, SCHEDULES, AND TEAMS
    ============================================================================ */
    (() => {
      const PAGE_ID = "page-employee-shift-config";
      const CARD_ID = "employee-shift-config-card";
      const STATE = {tab: "types", search: "", selectedKey: null, isNew: false, items: {types: [], markings: [], groups: []}, saving: false, scaleTexts: {}};
      const PALETTE = ["#1E40AF", "#3730A3", "#009488", "#059669", "#D97706", "#7C3AED", "#EC4899", "#EF4444", "#64748B", "#0F172A"];
      const SHIFT_CATEGORIES_PT = {day: "Diurno", night: "Noturno", work: "Trabalho / Serviço", rest: "Folga / Descanso", holiday: "Feriado", vacation: "Férias", sick: "Baixa Médica", training: "Formação", justified_absence: "Falta Justificada",
                                   unjustified_absence: "Falta Injustificada", parental: "Lic. Parental", bereavement: "Lic. Nojo", marriage: "Lic. Casamento", dispensation: "Dispensa", breastfeeding: "Amamentação", other: "Outro"};
      function getCategoryLabelPt(cat) {
        const key = String(cat || "").trim().toLowerCase();
        return SHIFT_CATEGORIES_PT[key] || (cat || "—");
      }
      const DEFAULT_MODELS = {
            types: [{code: "D", description: "Diurno", hours: 12, hours_holiday: 12, hours_before_holiday: 12, bg_color: "#1E40AF", text_color: "#FFFFFF", category: "day", sort_order: 10, show_in_legend: true, show_in_menu: true, active: true},
                    {code: "N", description: "Noturno", hours: 12, hours_holiday: 12, hours_before_holiday: 12, bg_color: "#3730A3", text_color: "#FFFFFF", category: "night", sort_order: 20, show_in_legend: true, show_in_menu: true, active: true},
                    {code: "T1", description: "Turno 1 (Manhã)", hours: 8, hours_holiday: 8, hours_before_holiday: 8, bg_color: "#009488", text_color: "#FFFFFF", category: "day", sort_order: 30, show_in_legend: true, show_in_menu: true, active: true},
                    {code: "T2", description: "Turno 2 (Tarde)", hours: 8, hours_holiday: 8, hours_before_holiday: 8, bg_color: "#059669", text_color: "#FFFFFF", category: "day", sort_order: 40, show_in_legend: true, show_in_menu: true, active: true},
                    {code: "T3", description: "Turno 3 (Noite)", hours: 8, hours_holiday: 8, hours_before_holiday: 8, bg_color: "#D97706", text_color: "#FFFFFF", category: "night", sort_order: 50, show_in_legend: true, show_in_menu: true, active: true},
                    {code: "P", description: "Piquete 24h", hours: 24, hours_holiday: 24, hours_before_holiday: 24, bg_color: "#7C3AED", text_color: "#FFFFFF", category: "work", sort_order: 60, show_in_legend: true, show_in_menu: true, active: true}
                  ],
            markings: [{code: "INEM", description: "Dotação INEM", bg_color: "#FFFFFF", text_color: "#000000", icon: "fa-truck-medical", flag_column: null, allowed_groups: [], excluded_groups: [], count_groups: ["INEM", "TDNU"], count_shifts: ["D", "N"], min_d: 2, min_n: 2, min_elements: 0, require_heavy_driver: false, sort_order: 5, show_in_legend: false, show_in_menu: false, active: true},
                       {code: "DRIVER", description: "Condutor", bg_color: "#1E40AF", text_color: "#FFFFFF", icon: "fa-id-card",  flag_column: "is_driver", allowed_groups: ["INEM", "TDNU"], excluded_groups: [], count_groups: [], count_shifts: [], min_d: 0, min_n: 0, min_elements: 0, require_heavy_driver: false, sort_order: 10, show_in_legend: true, show_in_menu: true, active: true},
                       {code: "OPTEL", description: "OPTEL", bg_color: "#009488", text_color: "#FFFFFF", icon: "fa-headset", flag_column: "is_optel", allowed_groups: [], excluded_groups: ["OPC"], count_groups: ["OPC"], count_shifts: ["D", "N"], min_d: 1, min_n: 1, min_elements: 0, require_heavy_driver: false, sort_order: 20, show_in_legend: true, show_in_menu: true, active: true},
                       {code: "EIP", description: "EIP", bg_color: "#D97706", text_color: "#FFFFFF", icon: "fa-fire", flag_column: "is_eip", allowed_groups: [], excluded_groups: ["EIP1", "EIP2"], count_groups: ["EIP1", "EIP2"], count_shifts: ["D"], min_d: 0, min_n: 0, min_elements: 5, require_heavy_driver: true,  sort_order: 30, show_in_legend: true, show_in_menu: true, active: true},
                       {code: "OTHER", description: "Outra Função", bg_color: "#64748B", text_color: "#FFFFFF", icon: "fa-tag", flag_column: "is_other",  allowed_groups: [], excluded_groups: [], count_groups: [], count_shifts: [], min_d: 0, min_n: 0, min_elements: 0, require_heavy_driver: false, sort_order: 40, show_in_legend: true, show_in_menu: true, active: true}
                      ],
            groups: [{code: "INEM", title: "INEM", team_prefixes: ["EQ"], team_size: 2, bg_color: "#00004d", can_add_rows: true, show_markings: true, sort_order: 10, active: true, numbering: "team", fixed_team: null, max_active: null, vacation_max: 2},
                     {code: "TDNU", title: "Serviço Geral - TDNU", team_prefixes: ["TDNU"], team_size: 1, bg_color: "#6b0000", can_add_rows: true, show_markings: true, sort_order: 20, active: true, numbering: "team", fixed_team: null, max_active: null, vacation_max: 1},
                     {code: "OPC", title: "Central de Telecomunicações", team_prefixes: ["OPC"], team_size: 1, bg_color: "#00004d", can_add_rows: true, show_markings: true, sort_order: 30, active: true, numbering: "team", fixed_team: null, max_active: null, vacation_max: 1},
                     {code: "EIP1", title: "Equipa de Intervenção Permanente 01", team_prefixes: ["EP1", "EP01", "EIP1", "EIP01"], team_size: 1, bg_color: "#00004d", can_add_rows: false, show_markings: false, sort_order: 40, active: true, numbering: "function", fixed_team: "EIP01", max_active: 5, vacation_max: 2},
                     {code: "EIP2", title: "Equipa de Intervenção Permanente 02", team_prefixes: ["EP2", "EP02", "EIP2", "EIP02"], team_size: 1, bg_color: "#00004d", can_add_rows: false, show_markings: false, sort_order: 50, active: true, numbering: "function", fixed_team: "EIP02", max_active: 5, vacation_max: 2}
                    ]
      };
      function getCorp() {
        return sessionStorage.getItem("currentCorpOperNr") || "";
      }
      function esc(v) {
        return String(v ?? "").replace(/[&<>"']/g, ch => ({
          "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[ch]);
      }
      function getContrastText(hex) {
        const clean = String(hex || "#1E40AF").replace("#", "").trim();
        if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#FFFFFF";
        const r = parseInt(clean.slice(0, 2), 16) / 255;
        const g = parseInt(clean.slice(2, 4), 16) / 255;
        const b = parseInt(clean.slice(4, 6), 16) / 255;
        const toLin = c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
        const lum = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
        return lum > 0.30 ? "#000000" : "#FFFFFF";
      }
      function parseCsvUpper(str) {
        return String(str || "")
          .split(",")
          .map(s => s.trim().toUpperCase())
          .filter(Boolean);
      }
      function ensurePageContainer() {
        let page = document.getElementById(PAGE_ID);
        if (!page) {
          const ref = document.getElementById("page-employee-scales") || document.getElementById("page-employees");
          page = document.createElement("div");
          page.id = PAGE_ID;
          page.className = "page";
          page.style.display = "none";
          if (ref && ref.parentElement) {
            ref.parentElement.insertBefore(page, ref.nextSibling);
          } else {
            document.body.appendChild(page);
          }
        }
        return page;
      }
      function patchWelcomeMenu() {
        const empPage = document.getElementById("page-employees");
        if (!empPage) return;
        const links = empPage.querySelectorAll("a, button, [data-page]");
        links.forEach(el => {
          const txt = (el.textContent || "").trim().toLowerCase();
          if (txt.includes("configuração de turnos") || txt.includes("configuracao de turnos")) {
            el.dataset.page = PAGE_ID;
            el.addEventListener("click", e => {
              e.preventDefault();
              openShiftConfigPage();
            });
          }
        });
      }
      function openShiftConfigPage() {
        const page = ensurePageContainer();      
        document.querySelectorAll(".page").forEach(p => {
          p.classList.remove("active");
          p.style.display = "none";
        });      
        page.style.display = "block";
        page.classList.add("active");      
        renderShell();
        loadAllData();
      }
      async function fetchTable(table, orderCol = "sort_order") {
        const corp = getCorp();
        if (!corp) throw new Error("Corporação não identificada.");
        const url = `${SUPABASE_URL}/rest/v1/${table}?corp_oper_nr=eq.${encodeURIComponent(corp)}&order=${orderCol}.asc`;
        const res = await fetch(url, {
          headers: getSupabaseHeaders()
        });
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        return Array.isArray(rows) ? rows : [];
      }
      async function loadAllData() {
        const corp = getCorp();
        if (!corp) {
          showPopup && showPopup("popup-danger", "Não foi possível identificar a corporação.");
          return;
        }
        try {
          const [types, markings, groups, scaleTexts] = await Promise.all([fetchTable("reg_employee_shift_types", "sort_order"), fetchTable("reg_employee_shift_markings", "sort_order"), fetchTable("reg_employee_groups", "sort_order"), fetchScaleTexts()]);
          STATE.scaleTexts = scaleTexts || {};
          STATE.items.types = types;
          STATE.items.markings = markings;
          STATE.items.groups = groups.map(g => ({...g, team_prefixes: Array.isArray(g.team_prefixes) ? g.team_prefixes : parseCsvUpper(g.team_prefixes)}));
          const list = getCurrentList();
          if (!STATE.selectedKey && list.length > 0) {
            STATE.selectedKey = String(list[0].code).toUpperCase();
            STATE.isNew = false;
          }
          renderContent();
        } catch (err) {
          console.error("Erro ao carregar configuração:", err);
          showPopup && showPopup("popup-danger", "Erro ao carregar configurações: " + err.message);
        }
      }
      function getCurrentList() {
        const raw = STATE.items[STATE.tab] || [];
        const q = STATE.search.trim().toLowerCase();
        if (!q) return raw;
        return raw.filter(item => {
          const code = String(item.code || "").toLowerCase();
          const name = String(item.description || item.title || "").toLowerCase();
          const cat  = String(item.category || (item.team_prefixes || []).join(",") || "").toLowerCase();
          return code.includes(q) || name.includes(q) || cat.includes(q);
        });
      }
      function getSelectedItem() {
        const list = STATE.items[STATE.tab] || [];
        if (STATE.isNew) {
          const nextOrder = (list.reduce((m, r) => Math.max(m, Number(r.sort_order) || 0), 0) || 0) + 10;
          if (STATE.tab === "types") {
            return {
              code: "", description: "", hours: 8, hours_holiday: 8, hours_before_holiday: 8,
              bg_color: "#1E40AF", text_color: "#FFFFFF", category: "work",
              sort_order: nextOrder, show_in_legend: true, show_in_menu: true, active: true
            };
          }
          if (STATE.tab === "markings") {
            return {code: "", description: "", bg_color: "#1E40AF", text_color: "#FFFFFF", icon: "fa-tag", flag_column: "", allowed_groups: [], excluded_groups: [], count_groups: [], count_shifts: [],
                    min_d: 0, min_n: 0, min_elements: 0, require_heavy_driver: false,sort_order: nextOrder, show_in_legend: true, show_in_menu: true, active: true};
          }
          return {code: "", title: "", team_prefixes: [], team_size: 1, bg_color: "#00004d", can_add_rows: true, show_markings: true, sort_order: nextOrder, active: true,
                  numbering: "team", fixed_team: null, max_active: null, vacation_max: null};
        }
        return list.find(r => String(r.code).toUpperCase() === String(STATE.selectedKey || "").toUpperCase()) || null;
      }
      /* estilos da página (mesmo padrão das outras páginas dos Recursos Humanos) */
      if (!document.getElementById("rh-sc-css")) {
        const css = document.createElement("style");
        css.id = "rh-sc-css";
        css.textContent = `
          #page-employee-shift-config > .major-card > .major-card-body {background: #efefef; padding: 16px;}
          #page-employee-shift-config .sc-tabs {display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px;}
          #page-employee-shift-config .sc-tab {height: 34px; padding: 0 16px; border-radius: 999px; background: #f4f6f8; color: #2c3e50; border: 1px solid #dfe3e7; font-size: 12px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 7px;}
          #page-employee-shift-config .sc-tab:hover {background: #fdf0ee; border-color: #e6b3ad; color: #b71c1c;}
          #page-employee-shift-config .sc-tab.active {background: #2c3e50; border-color: #2c3e50; color: #fff;}
          #page-employee-shift-config .sc-toolbar {display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 12px;}
          #page-employee-shift-config .sc-search {position: relative; flex: 1; min-width: 220px; max-width: 340px;}
          #page-employee-shift-config .sc-search i {position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: #8a949c; font-size: 12px;}
          #page-employee-shift-config .sc-search input {padding-left: 32px !important;}
          #page-employee-shift-config .sc-actions {display: flex; gap: 8px; flex-wrap: wrap;}
          #page-employee-shift-config .sc-workspace {display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(320px, 1fr); gap: 12px; align-items: stretch;}
          #page-employee-shift-config #sc-table-panel {display: flex; flex-direction: column;}
          #page-employee-shift-config #sc-table-panel > .sc-scroll {flex: 1;}
          #page-employee-shift-config #sc-editor-panel {align-self: start;}
          #page-employee-shift-config .sc-panel {background: #fff; border: 1px solid #e3e7eb; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); overflow: hidden;}
          #page-employee-shift-config .sc-scroll {overflow: auto; max-height: 600px; scrollbar-width: thin; scrollbar-color: #e57373 #fbe9e7;}
          #page-employee-shift-config .sc-scroll::-webkit-scrollbar {width: 8px; height: 8px;}
          #page-employee-shift-config .sc-scroll::-webkit-scrollbar-thumb {background: #e57373; border-radius: 8px;}
          #page-employee-shift-config table.sc-table {width: 100%; border-collapse: separate; border-spacing: 0;}
          #page-employee-shift-config .sc-table thead th {position: sticky; top: 0; z-index: 1; background: #f1f3f5; color: #5b6670; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: .3px; text-align: left; padding: 9px 10px; border-bottom: 1px solid #e3e7eb;}
          #page-employee-shift-config .sc-table tbody td {padding: 8px 10px; font-size: 12px; color: #2c3e50; border-bottom: 1px solid #eef0f2; vertical-align: middle;}
          #page-employee-shift-config .sc-table tbody tr {cursor: pointer;}
          #page-employee-shift-config .sc-table tbody tr:hover > td {background: #fdf6f5;}
          #page-employee-shift-config .sc-table tbody tr.sel > td {background: #fdecea;}
          #page-employee-shift-config .sc-table tbody tr.sel > td:first-child {box-shadow: inset 3px 0 0 #c62828;}
          #page-employee-shift-config .sc-table tbody tr.off > td {color: #8a949c;}
          #page-employee-shift-config .sc-empty {padding: 24px; text-align: center; color: #6c757d; font-size: 12px;}
          #page-employee-shift-config .sc-badge {display: inline-flex; align-items: center; justify-content: center; min-width: 34px; height: 24px; padding: 0 7px; border-radius: 6px; font-weight: 800; font-size: 11px; border: 1px solid rgba(0,0,0,.08);}
          #page-employee-shift-config .sc-dot {display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; vertical-align: middle; border: 1px solid rgba(0,0,0,.15);}
          #page-employee-shift-config .sc-hex {font-family: monospace; font-size: 11px;}
          #page-employee-shift-config .sc-muted {font-size: 11px; color: #5b6670;}
          #page-employee-shift-config .sc-order {display: flex; align-items: center; gap: 4px;}
          #page-employee-shift-config .sc-order b {min-width: 16px; color: #5b6670;}
          #page-employee-shift-config .sc-mini {width: 20px; height: 20px; padding: 0; border: 1px solid #dfe3e7; background: #fff; border-radius: 5px; font-size: 10px; cursor: pointer; color: #2c3e50;}
          #page-employee-shift-config .sc-mini:hover, #page-employee-shift-config .sc-edit:hover {border-color: #e6b3ad; color: #b71c1c; background: #fdf0ee;}
          #page-employee-shift-config .sc-edit {height: 26px; padding: 0 8px; border: 1px solid #dfe3e7; background: #f8f9fa; color: #2c3e50; border-radius: 6px; cursor: pointer; font-size: 11px;}
          #page-employee-shift-config .sc-switch {width: 38px; height: 22px; border-radius: 999px; border: 0; position: relative; cursor: pointer; padding: 0; background: #dc3545;}
          #page-employee-shift-config .sc-switch.on {background: #28a745;}
          #page-employee-shift-config .sc-switch span {display: block; width: 16px; height: 16px; border-radius: 50%; background: #fff; position: absolute; top: 3px; left: 3px; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: left .3s cubic-bezier(.25,.8,.25,1);}
          #page-employee-shift-config .sc-switch.on span {left: 19px;}
          #page-employee-shift-config .sc-ed-head {display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-bottom: 1px solid #eef0f2;}
          #page-employee-shift-config .sc-ed-head::before {content: ''; width: 4px; height: 16px; border-radius: 3px; background: #c62828; flex: none;}
          #page-employee-shift-config .sc-ed-head span {flex: 1; font-size: 13px; font-weight: 800; color: #2c3e50; letter-spacing: .2px;}
          #page-employee-shift-config .sc-ed-head button {border: 0; background: transparent; color: #6c757d; cursor: pointer; font-size: 14px;}
          #page-employee-shift-config .sc-ed-body {padding: 14px; display: flex; flex-direction: column; gap: 11px;}
          #page-employee-shift-config .sc-row {display: grid; gap: 10px;}
          #page-employee-shift-config .sc-row.c2 {grid-template-columns: 1fr 1fr;}
          #page-employee-shift-config .sc-row.c3 {grid-template-columns: repeat(3, 1fr);}
          #page-employee-shift-config .sc-row.c21 {grid-template-columns: 1.4fr 1fr;}
          #page-employee-shift-config label.sc-lbl {display: block; font-size: 11px; font-weight: 800; color: #5b6670; margin-bottom: 4px; text-transform: uppercase; letter-spacing: .3px;}
          #page-employee-shift-config input.sc-in, #page-employee-shift-config select.sc-in {width: 100%; height: 32px; padding: 0 10px; border: 1px solid #c8c8c8; border-radius: 8px; font-size: 12px; color: #2c3e50; background: #fff; box-sizing: border-box; box-shadow: none;}
          #page-employee-shift-config input.sc-in[readonly] {background: #f4f6f8; color: #6c757d;}
          #page-employee-shift-config input.sc-in:focus, #page-employee-shift-config select.sc-in:focus {border-color: #c0392b; box-shadow: 0 0 0 2px rgba(192,57,43,.12); outline: none;}
          #page-employee-shift-config input.sc-code {text-transform: uppercase; font-weight: 800;}
          #page-employee-shift-config .sc-checks {display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; font-weight: 700; color: #2c3e50;}
          #page-employee-shift-config .sc-checks label {display: inline-flex; align-items: center; gap: 6px; cursor: pointer;}
          #page-employee-shift-config .sc-colors {display: flex; align-items: center; gap: 6px; flex-wrap: wrap;}
          #page-employee-shift-config .sc-sw {width: 20px; height: 20px; border-radius: 50%; border: 1px solid rgba(0,0,0,.15); cursor: pointer; padding: 0;}
          #page-employee-shift-config .sc-sw.sel {border: 2px solid #2c3e50;}
          #page-employee-shift-config input.sc-hexin {width: 92px; height: 28px; padding: 0 8px; border: 1px solid #c8c8c8; border-radius: 6px; font-family: monospace; font-size: 11px; font-weight: 700; text-transform: uppercase;}
          #page-employee-shift-config input.sc-hexin:focus {border-color: #c0392b; box-shadow: 0 0 0 2px rgba(192,57,43,.12); outline: none;}
          #page-employee-shift-config input[type="color"].sc-pick {width: 28px; height: 28px; border: 0; background: transparent; cursor: pointer; padding: 0;}
          #page-employee-shift-config .sc-preview {padding: 8px 10px; border: 1px dashed #d5dbe1; border-radius: 8px; background: #f8f9fa; display: flex; align-items: center; justify-content: space-between;}
          #page-employee-shift-config .sc-preview > span:first-child {font-size: 11px; color: #6c757d; font-weight: 700;}
          #page-employee-shift-config .sc-pill {padding: 4px 10px; border-radius: 6px; font-weight: 800; font-size: 11px;}
          #page-employee-shift-config .sc-ed-foot {display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid #eef0f2; padding-top: 12px;}
          #page-employee-shift-config .btn {height: 34px; padding: 0 16px !important; border-radius: 8px !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .2px; box-shadow: none !important; transform: none !important; color: #fff !important; border: 0 !important; transition: filter .15s; margin: 0 !important; width: auto !important;}
          #page-employee-shift-config .btn:hover {filter: brightness(1.08);}
          #page-employee-shift-config .btn.btn-add {background: #3354a1 !important;}
          #page-employee-shift-config .btn.btn-clean {background: #2c2c2c !important;}
          #page-employee-shift-config .btn.btn-cancel {background: #6c757d !important;}
          @media (max-width: 1100px) {#page-employee-shift-config .sc-workspace {grid-template-columns: 1fr;}}
        `;
        document.head.appendChild(css);
      }
      const SC_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="rh-ico"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>';
      const isHex = v => /^#[0-9a-fA-F]{6}$/.test(String(v || "").trim());
      function renderShell() {
        const page = ensurePageContainer();
        page.innerHTML = `
          <div class="major-card major-last-card" id="${CARD_ID}">
            <div class="major-card-header header-orange">${SC_ICON} CONFIGURAÇÃO DE TURNOS, MARCAÇÕES E EQUIPAS</div>
            <div class="major-card-body">
              <div class="sc-tabs" id="sc-tabs-bar"></div>
              <div class="sc-toolbar" id="sc-toolbar"></div>
              <div class="sc-workspace">
                <div class="sc-panel" id="sc-table-panel"></div>
                <div class="sc-panel" id="sc-editor-panel"></div>
              </div>
            </div>
            <div class="major-card-footer">
              <span class="rh-note">* As alterações refletem-se nas escalas mensais e na análise de dotação da corporação ${esc(getCorp() || "—")}.</span>
              <button type="button" id="sc-reload-btn" class="btn btn-clean" style="margin-left:auto !important;"><i class="fa-solid fa-rotate-right rh-imr6"></i>Atualizar</button>
            </div>
          </div>
        `;
        document.getElementById("sc-reload-btn")?.addEventListener("click", () => loadAllData());
        renderContent();
      }
      function renderContent() {
        const tabsBar = document.getElementById("sc-tabs-bar");
        const toolbar = document.getElementById("sc-toolbar");
        if (!tabsBar || !toolbar) return;
        const counts = {types: STATE.items.types.length, markings: STATE.items.markings.length, groups: STATE.items.groups.length};
        const tabDefs = [{id: "types", label: `Tipos de Turno (${counts.types})`, icon: "fa-clock"},
                         {id: "markings", label: `Marcações e Dotações (${counts.markings})`, icon: "fa-tag"},
                         {id: "groups", label: `Equipas e Grupos (${counts.groups})`, icon: "fa-users"},
                         {id: "texts", label: "Textos da Escala", icon: "fa-file-signature"}];
        tabsBar.innerHTML = tabDefs.map(t => `<button type="button" class="sc-tab${STATE.tab === t.id ? " active" : ""}" data-sc-tab="${t.id}"><i class="fa-solid ${t.icon}"></i>${esc(t.label)}</button>`).join("");
        tabsBar.querySelectorAll("[data-sc-tab]").forEach(btn => {
          btn.addEventListener("click", () => {
            STATE.tab = btn.dataset.scTab;
            STATE.isNew = false;
            STATE.search = "";
            const list = STATE.items[STATE.tab] || [];
            STATE.selectedKey = list[0] ? String(list[0].code).toUpperCase() : null;
            renderContent();
          });
        });
        /* separador Textos da Escala: formulário simples, sem lista nem editor lateral */
        const editorPanel = document.getElementById("sc-editor-panel");
        const workspace = editorPanel?.parentElement;
        if (STATE.tab === "texts") {
          toolbar.innerHTML = "";
          if (editorPanel) editorPanel.style.display = "none";
          if (workspace) workspace.style.gridTemplateColumns = "1fr";
          renderScaleTextsTab();
          return;
        }
        if (editorPanel) editorPanel.style.display = "";
        if (workspace) workspace.style.gridTemplateColumns = "";
        const placeholders = {types: "Pesquisar turnos...", markings: "Pesquisar marcações...", groups: "Pesquisar grupos..."};
        const newLabels = {types: "Novo Tipo de Turno", markings: "Nova Marcação", groups: "Novo Grupo"};
        toolbar.innerHTML = `
          <div class="sc-search"><i class="fa-solid fa-magnifying-glass"></i><input type="text" class="sc-in" id="sc-search-input" value="${esc(STATE.search)}" placeholder="${esc(placeholders[STATE.tab])}"></div>
          <div class="sc-actions">
            <button type="button" id="sc-model-btn" class="btn btn-clean" title="Acrescenta os registos do modelo que ainda não existem; não altera os existentes"><i class="fa-solid fa-wand-magic-sparkles rh-imr6"></i>Carregar Modelo Padrão</button>
            <button type="button" id="sc-new-btn" class="btn btn-add"><i class="fa-solid fa-plus rh-imr6"></i>${esc(newLabels[STATE.tab])}</button>
          </div>
        `;
        document.getElementById("sc-search-input")?.addEventListener("input", e => {
          STATE.search = e.target.value;
          renderTable();
        });
        document.getElementById("sc-new-btn")?.addEventListener("click", () => {
          STATE.isNew = true;
          STATE.selectedKey = null;
          renderTable();
          renderEditor();
        });
        document.getElementById("sc-model-btn")?.addEventListener("click", () => loadDefaultModel());
        renderTable();
        renderEditor();
      }
      /* TEXTOS DA ESCALA (SQL 137): título, texto legal, carga mensal e quem assina; vazio = texto de sempre */
      function renderScaleTextsTab() {
        const panel = document.getElementById("sc-table-panel");
        if (!panel) return;
        const v = STATE.scaleTexts || {};
        const field = (id, label, max, hint) => `
          <div>
            <label class="sc-lbl" for="sc-txt-${id}">${esc(label)}</label>
            <input type="text" class="sc-in" id="sc-txt-${id}" maxlength="${max}" value="${esc(v[id] || "")}" placeholder="${esc(SCALE_TEXT_DEFAULTS[id])}">
            <div class="sc-muted" style="margin-top:4px;">${esc(hint)}</div>
          </div>`;
        panel.innerHTML = `
          <div class="sc-ed-head"><span>Textos da Escala Mensal</span></div>
          <div class="sc-ed-body">
            <div class="sc-muted">Textos que aparecem na escala mensal emitida (PDF/Excel). Deixe um campo vazio para usar o texto indicado a cinzento.</div>
            ${field("title", "Título", 80, "No topo da escala.")}
            ${field("legal_text", "Texto legal", 300, "Quadro cinzento do rodapé, à esquerda.")}
            ${field("hours_text", "Referência da carga mensal", 120, "Por cima das horas de carga mensal.")}
            ${field("signer", "Quem assina", 60, "Quadro da assinatura, à direita.")}
            <div class="sc-ed-foot">
              <button type="button" id="sc-txt-reset" class="btn btn-cancel"><i class="fa-solid fa-rotate-left rh-imr6"></i>Repor textos de origem</button>
              <button type="button" id="sc-txt-save" class="btn btn-add"><i class="fa-solid fa-floppy-disk rh-imr6"></i>Guardar</button>
            </div>
          </div>`;
        document.getElementById("sc-txt-reset")?.addEventListener("click", () => {
          ["title", "legal_text", "hours_text", "signer"].forEach(k => { const el = document.getElementById(`sc-txt-${k}`); if (el) el.value = ""; });
        });
        document.getElementById("sc-txt-save")?.addEventListener("click", saveScaleTexts);
      }
      async function saveScaleTexts() {
        if (STATE.saving) return;
        const corp = getCorp();
        if (!corp) return;
        const body = {corp_oper_nr: corp};
        ["title", "legal_text", "hours_text", "signer"].forEach(k => {
          const val = String(document.getElementById(`sc-txt-${k}`)?.value || "").trim();
          body[k] = val || null;
        });
        STATE.saving = true;
        try {
          const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_scale_texts?on_conflict=corp_oper_nr`, {
            method: "POST",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=representation"},
            body: JSON.stringify(body)
          });
          if (!res.ok) {
            const txt = await res.text();
            if (res.status === 401 || res.status === 403 || /row-level security/i.test(txt)) throw new Error("Sem permissão para alterar (é preciso o acesso \"Configuração de Turnos\").");
            throw new Error(txt);
          }
          const rows = await res.json();
          STATE.scaleTexts = rows[0] || body;
          showPopup && showPopup("popup-success", "Textos da escala guardados.");
        } catch (err) {
          console.error("Textos da escala:", err);
          showPopup && showPopup("popup-danger", "Erro ao guardar os textos da escala: " + err.message);
        } finally {
          STATE.saving = false;
        }
      }
      function renderTable() {
        const panel = document.getElementById("sc-table-panel");
        if (!panel) return;
        const rows = getCurrentList();
        const heads = {types: ["Ordem", "Código", "Nome do Turno", "Categoria", "Horas", "Cor", "Ativo", ""],
                       markings: ["Ordem", "Código", "Descrição", "Grupos", "Turnos", "Cor", "Ativo", ""],
                       groups: ["Ordem", "Código", "Nome do Grupo", "Prefixos", "Tam.", "Cor", "Ativo", ""]}[STATE.tab];
        const bodyHtml = rows.length === 0
          ? `<tr><td colspan="8" class="sc-empty">Sem registos para mostrar.</td></tr>`
          : rows.map((item, idx) => {
              const code = String(item.code || "").toUpperCase();
              const isSel = !STATE.isNew && String(STATE.selectedKey || "").toUpperCase() === code;
              const bg = item.bg_color || "#1E40AF";
              const fg = item.text_color || (STATE.tab === "groups" ? "#FFFFFF" : getContrastText(bg));
              const active = item.active !== false;
              const badge = `<span class="sc-badge" style="background:${esc(bg)};color:${esc(fg)};">${esc(code)}</span>`;
              const color = `<span style="white-space:nowrap;"><span class="sc-dot" style="background:${esc(bg)};"></span><span class="sc-hex">${esc(bg)}</span></span>`;
              let cols;
              if (STATE.tab === "types") {
                cols = `<td><b>${esc(item.description || "")}</b></td><td class="sc-muted">${esc(getCategoryLabelPt(item.category))}</td><td><b>${esc(item.hours ?? 0)}h</b></td>`;
              } else if (STATE.tab === "markings") {
                const grps = [...(item.allowed_groups || []), ...(item.count_groups || [])].filter((v, i, a) => a.indexOf(v) === i);
                cols = `<td><b>${esc(item.description || "")}</b></td><td class="sc-muted">${esc(grps.join(", ") || "—")}</td><td class="sc-muted">${esc((item.count_shifts || []).join(", ") || "—")}</td>`;
              } else {
                cols = `<td><b>${esc(item.title || "")}</b></td><td class="sc-muted">${esc((Array.isArray(item.team_prefixes) ? item.team_prefixes : []).join(", ") || "—")}</td><td><b>${esc(item.team_size || 1)}</b></td>`;
              }
              return `
                <tr data-row-code="${esc(code)}" class="${isSel ? "sel" : ""}${active ? "" : " off"}">
                  <td><div class="sc-order"><b>${idx + 1}</b>
                    <button type="button" class="sc-mini" data-move-code="${esc(code)}" data-dir="-1" title="Subir">↑</button>
                    <button type="button" class="sc-mini" data-move-code="${esc(code)}" data-dir="1" title="Descer">↓</button></div></td>
                  <td>${badge}</td>${cols}<td>${color}</td>
                  <td><button type="button" class="sc-switch${active ? " on" : ""}" data-toggle-code="${esc(code)}" title="${active ? "Ativo" : "Inativo"}"><span></span></button></td>
                  <td><button type="button" class="sc-edit" data-edit-code="${esc(code)}" title="Editar"><i class="fa-solid fa-pen"></i></button></td>
                </tr>`;
            }).join("");
        panel.innerHTML = `
          <div class="sc-scroll">
            <table class="sc-table">
              <thead><tr>${heads.map((h, i) => `<th${i === 0 ? ' style="width:70px;"' : ""}>${h}</th>`).join("")}</tr></thead>
              <tbody>${bodyHtml}</tbody>
            </table>
          </div>
        `;
        panel.querySelectorAll("tr[data-row-code]").forEach(tr => {
          tr.addEventListener("click", e => {
            if (e.target.closest("button")) return;
            STATE.isNew = false;
            STATE.selectedKey = tr.dataset.rowCode;
            renderTable();
            renderEditor();
          });
        });
        panel.querySelectorAll("[data-edit-code]").forEach(btn => {
          btn.addEventListener("click", () => {
            STATE.isNew = false;
            STATE.selectedKey = btn.dataset.editCode;
            renderTable();
            renderEditor();
          });
        });
        panel.querySelectorAll("[data-move-code]").forEach(btn => {
          btn.addEventListener("click", () => moveItem(btn.dataset.moveCode, parseInt(btn.dataset.dir, 10)));
        });
        panel.querySelectorAll("[data-toggle-code]").forEach(btn => {
          btn.addEventListener("click", () => toggleActiveQuick(btn.dataset.toggleCode, btn));
        });
      }
      function renderEditor() {
        const panel = document.getElementById("sc-editor-panel");
        if (!panel) return;
        const item = getSelectedItem();
        if (!item) {
          panel.innerHTML = `<div class="sc-empty">Selecione um registo ou clique em <strong>${STATE.tab === "types" ? "Novo Tipo de Turno" : STATE.tab === "markings" ? "Nova Marcação" : "Novo Grupo"}</strong>.</div>`;
          return;
        }
        const hasText = STATE.tab !== "groups";   /* os grupos (linha separadora das escalas) têm sempre texto branco */
        const bg = isHex(item.bg_color) ? item.bg_color.toUpperCase() : "#1E40AF";
        const fg = isHex(item.text_color) ? item.text_color.toUpperCase() : (hasText ? getContrastText(bg) : "#FFFFFF");
        const titleText = STATE.isNew
          ? (STATE.tab === "types" ? "Novo Tipo de Turno" : STATE.tab === "markings" ? "Nova Marcação" : "Novo Grupo")
          : `Editar — ${esc(item.code)} (${esc(item.description || item.title || "")})`;
        const ro = STATE.isNew ? "" : "readonly";
        const field = (label, inner) => `<div><label class="sc-lbl">${label}</label>${inner}</div>`;
        const checks = list => `<div class="sc-checks">${list.map(([id, label, on]) => `<label><input type="checkbox" id="${id}" ${on ? "checked" : ""}> ${label}</label>`).join("")}</div>`;
        let fieldsHtml = "";
        if (STATE.tab === "types") {
          const categoryOptions = [["day", "Diurno"], ["night", "Noturno"], ["work", "Trabalho / Serviço"], ["rest", "Folga / Descanso"], ["holiday", "Feriado"], ["vacation", "Férias"], ["sick", "Baixa Médica"],
                                   ["training", "Formação"], ["justified_absence", "Falta Justificada"], ["unjustified_absence", "Falta Injustificada"], ["parental", "Lic. Parental"], ["bereavement", "Lic. Nojo"],
                                   ["marriage", "Lic. Casamento"], ["dispensation", "Dispensa"], ["breastfeeding", "Amamentação"], ["other", "Outro"]];
          const currentCat = String(item.category || "work").trim().toLowerCase();
          const hv = v => v === null || v === undefined ? "" : esc(v);
          fieldsHtml = `
            <div class="sc-row c2">
              ${field("Código", `<input type="text" id="f-code" maxlength="6" class="sc-in sc-code" value="${esc(item.code)}" ${ro}>`)}
              ${field("Categoria", `<select id="f-category" class="sc-in">${categoryOptions.map(([val, label]) => `<option value="${val}" ${currentCat === val ? "selected" : ""}>${esc(label)}</option>`).join("")}</select>`)}
            </div>
            ${field("Nome / Descrição", `<input type="text" id="f-description" class="sc-in" value="${esc(item.description || "")}" placeholder="Ex: 08:00 - 20:00">`)}
            <div class="sc-row c3">
              ${field("Horas Base", `<input type="number" step="0.5" id="f-hours" class="sc-in" value="${esc(item.hours ?? 0)}">`)}
              ${field("Horas Feriado", `<input type="number" step="0.5" id="f-hours-holiday" class="sc-in" value="${hv(item.hours_holiday)}" placeholder="= base">`)}
              ${field("Véspera Feriado", `<input type="number" step="0.5" id="f-hours-before" class="sc-in" value="${hv(item.hours_before_holiday)}" placeholder="= base">`)}
            </div>
            <div class="sc-row c2">
              ${field("Início do Turno", `<input type="time" id="f-start-time" class="sc-in" value="${esc(String(item.start_time || "").slice(0, 5))}">`)}
              ${field("Fim do Turno", `<input type="time" id="f-end-time" class="sc-in" value="${esc(String(item.end_time || "").slice(0, 5))}">`)}
            </div>
            ${checks([["f-show-menu", "Mostrar no menu", item.show_in_menu !== false], ["f-show-legend", "Mostrar na legenda", item.show_in_legend !== false]])}
          `;
        } else if (STATE.tab === "markings") {
          fieldsHtml = `
            <div class="sc-row c2">
              ${field("Código", `<input type="text" id="f-code" maxlength="12" class="sc-in sc-code" value="${esc(item.code)}" ${ro}>`)}
              ${field("Coluna Flag", `<select id="f-flag-column" class="sc-in">${[["", "— (só dotação, sem marcar células)"], ["is_driver", "is_driver (Condutor)"], ["is_other", "is_other (Outra função)"], ["is_optel", "is_optel (OPTEL)"], ["is_eip", "is_eip (EIP)"]].map(([v, l]) => `<option value="${v}" ${String(item.flag_column || "") === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`)}
            </div>
            <div class="sc-row c21">
              ${field("Nome / Descrição", `<input type="text" id="f-description" class="sc-in" value="${esc(item.description || "")}">`)}
              ${field("Ícone (Font Awesome)", `<input type="text" id="f-icon" class="sc-in" value="${esc(item.icon || "fa-tag")}">`)}
            </div>
            <div class="sc-row c2">
              ${field("Grupos Permitidos", `<input type="text" id="f-allowed-groups" class="sc-in" value="${esc((item.allowed_groups || []).join(", "))}" placeholder="INEM, TDNU">`)}
              ${field("Grupos Excluídos", `<input type="text" id="f-excluded-groups" class="sc-in" value="${esc((item.excluded_groups || []).join(", "))}" placeholder="OPC">`)}
            </div>
            <div class="sc-row c21">
              ${field("Contar nos Grupos", `<input type="text" id="f-count-groups" class="sc-in" value="${esc((item.count_groups || []).join(", "))}" placeholder="OPC ou EIP1, EIP2">`)}
              ${field("Turnos Contados", `<input type="text" id="f-count-shifts" class="sc-in" value="${esc((item.count_shifts || []).join(", "))}" placeholder="D, N">`)}
            </div>
            <div class="sc-row c3">
              ${field("Mín. Turno D", `<input type="number" id="f-min-d" class="sc-in" value="${esc(item.min_d ?? 0)}">`)}
              ${field("Mín. Turno N", `<input type="number" id="f-min-n" class="sc-in" value="${esc(item.min_n ?? 0)}">`)}
              ${field("Mín. Elementos", `<input type="number" id="f-min-elements" class="sc-in" value="${esc(item.min_elements ?? 0)}">`)}
            </div>
            ${checks([["f-req-heavy", "Exige Motorista de Pesados", !!item.require_heavy_driver], ["f-show-menu", "Mostrar no menu", item.show_in_menu !== false], ["f-show-legend", "Mostrar na legenda", item.show_in_legend !== false]])}
          `;
        } else {
          fieldsHtml = `
            <div class="sc-row c2">
              ${field("Código do Grupo", `<input type="text" id="f-code" maxlength="10" class="sc-in sc-code" value="${esc(item.code)}" ${ro}>`)}
              ${field("Tamanho da Equipa", `<input type="number" min="1" id="f-team-size" class="sc-in" value="${esc(item.team_size ?? 1)}">`)}
            </div>
            ${field("Nome do Grupo", `<input type="text" id="f-title" class="sc-in" value="${esc(item.title || "")}" placeholder="Ex: INEM, Central de Telecomunicações">`)}
            ${field("Prefixos de Equipa (separados por vírgula)", `<input type="text" id="f-prefixes" class="sc-in" value="${esc((item.team_prefixes || []).join(", "))}" placeholder="EQ, TDNU, OPC...">`)}
            <div class="sc-row c2">
              ${field("Numeração no Cadastro", `<select id="f-numbering" class="sc-in">
                <option value="team" ${(item.numbering || "team") === "team" ? "selected" : ""}>Equipa numerada (ex.: EQ01, EQ02…)</option>
                <option value="function" ${item.numbering === "function" ? "selected" : ""}>Função numerada (ex.: EP101…; equipa fixa)</option>
                <option value="none" ${item.numbering === "none" ? "selected" : ""}>Sem numeração (equipa fixa)</option></select>`)}
              ${field("Equipa Fixa", `<input type="text" id="f-fixed-team" maxlength="20" class="sc-in sc-code" value="${esc(item.fixed_team || "")}" placeholder="Ex.: EIP01">`)}
            </div>
            <div class="sc-row c2">
              ${field("Máx. Elementos Ativos", `<input type="number" min="1" id="f-max-active" class="sc-in" value="${esc(item.max_active ?? "")}" placeholder="sem limite">`)}
              ${field("Máx. Férias em Simultâneo", `<input type="number" min="1" id="f-vacation-max" class="sc-in" value="${esc(item.vacation_max ?? "")}" placeholder="sem limite">`)}
            </div>
            <div class="sc-note" style="font-size:11px; color:#6c757d; margin-top:-4px;">A numeração usa o 1.º prefixo. "Equipa Fixa" só conta na função numerada e sem numeração.</div>
            ${checks([["f-can-add", "Permite adicionar linhas (+)", !!item.can_add_rows], ["f-show-markings", "Mostra marcações", item.show_markings !== false]])}
          `;
        }
        const swatches = PALETTE.map(hex => `<button type="button" class="sc-sw${hex.toLowerCase() === bg.toLowerCase() ? " sel" : ""}" data-swatch="${hex}" style="background:${hex};" title="${hex}"></button>`).join("");
        panel.innerHTML = `
          <div class="sc-ed-head"><span>${titleText}</span><button type="button" id="sc-close-editor" title="Fechar">✕</button></div>
          <div class="sc-ed-body">
            ${fieldsHtml}
            <div>
              <label class="sc-lbl">${hasText ? "Cor de fundo" : "Cor da linha do grupo"}</label>
              <div class="sc-colors">
                ${swatches}
                <input type="text" id="f-bg-color" class="sc-hexin" maxlength="7" value="${esc(bg)}">
                <input type="color" id="f-bg-picker" class="sc-pick" value="${bg}">
              </div>
            </div>
            ${hasText ? `
            <div>
              <label class="sc-lbl">Cor do texto</label>
              <div class="sc-colors">
                <button type="button" class="sc-sw${fg === "#000000" ? " sel" : ""}" data-text-swatch="#000000" style="background:#000000;" title="Preto"></button>
                <button type="button" class="sc-sw${fg === "#FFFFFF" ? " sel" : ""}" data-text-swatch="#FFFFFF" style="background:#FFFFFF;" title="Branco"></button>
                <input type="text" id="f-text-color" class="sc-hexin" maxlength="7" value="${esc(fg)}">
                <input type="color" id="f-text-picker" class="sc-pick" value="${fg}">
              </div>
            </div>` : ""}
            <div class="sc-preview"><span>Pré-visualização</span><span id="sc-preview-pill" class="sc-pill" style="background:${esc(bg)};color:${esc(fg)};">${esc(item.code || "COD")} | ${esc(item.description || item.title || "Exemplo")}</span></div>
            <div class="sc-ed-foot">
              <div class="sc-checks"><label><input type="checkbox" id="f-active" ${item.active !== false ? "checked" : ""}> Registo ativo</label></div>
              <div class="sc-actions">
                <button type="button" id="sc-cancel-btn" class="btn btn-cancel"><i class="fa-solid fa-xmark rh-imr6"></i>Cancelar</button>
                <button type="button" id="sc-save-btn" class="btn btn-add"><i class="fa-solid fa-floppy-disk rh-imr6"></i>Guardar</button>
              </div>
            </div>
          </div>
        `;
        const $ = id => document.getElementById(id);
        const syncPreview = () => {
          const bgHex = String($("f-bg-color")?.value || "").trim();
          const fgHex = hasText ? String($("f-text-color")?.value || "").trim() : "#FFFFFF";
          const pill = $("sc-preview-pill");
          if (isHex(bgHex) && $("f-bg-picker")) $("f-bg-picker").value = bgHex;
          if (hasText && isHex(fgHex) && $("f-text-picker")) $("f-text-picker").value = fgHex;
          if (pill) {
            if (isHex(bgHex)) pill.style.backgroundColor = bgHex;
            if (isHex(fgHex)) pill.style.color = fgHex;
            pill.textContent = `${($("f-code")?.value || "COD").toUpperCase()} | ${($("f-description") || $("f-title"))?.value || "Exemplo"}`;
          }
          panel.querySelectorAll("[data-swatch]").forEach(b => b.classList.toggle("sel", b.dataset.swatch.toLowerCase() === bgHex.toLowerCase()));
          panel.querySelectorAll("[data-text-swatch]").forEach(b => b.classList.toggle("sel", b.dataset.textSwatch.toLowerCase() === fgHex.toLowerCase()));
        };
        panel.querySelectorAll("[data-swatch]").forEach(b => b.addEventListener("click", () => { $("f-bg-color").value = b.dataset.swatch; syncPreview(); }));
        panel.querySelectorAll("[data-text-swatch]").forEach(b => b.addEventListener("click", () => { $("f-text-color").value = b.dataset.textSwatch; syncPreview(); }));
        $("f-bg-color")?.addEventListener("input", syncPreview);
        $("f-text-color")?.addEventListener("input", syncPreview);
        $("f-bg-picker")?.addEventListener("input", e => { $("f-bg-color").value = e.target.value.toUpperCase(); syncPreview(); });
        $("f-text-picker")?.addEventListener("input", e => { $("f-text-color").value = e.target.value.toUpperCase(); syncPreview(); });
        $("f-code")?.addEventListener("input", syncPreview);
        ($("f-description") || $("f-title"))?.addEventListener("input", syncPreview);
        $("sc-close-editor")?.addEventListener("click", () => {
          STATE.isNew = false;
          STATE.selectedKey = null;
          renderTable();
          panel.innerHTML = `<div class="sc-empty">Editor fechado. Selecione um registo para editar.</div>`;
        });
        $("sc-cancel-btn")?.addEventListener("click", () => {
          STATE.isNew = false;
          const list = STATE.items[STATE.tab] || [];
          if (!STATE.selectedKey && list[0]) STATE.selectedKey = String(list[0].code).toUpperCase();
          renderTable();
          renderEditor();
        });
        $("sc-save-btn")?.addEventListener("click", () => saveCurrentItem());
      }
      function buildPayloadFromForm() {
        const corp = getCorp();
        const code = String(document.getElementById("f-code")?.value || "").trim().toUpperCase();
        if (!code) throw new Error("O código é obrigatório.");
        const bgColor = String(document.getElementById("f-bg-color")?.value || "").trim().toUpperCase();
        if (!isHex(bgColor)) throw new Error("A cor de fundo tem de estar no formato #RRGGBB.");
        const textColor = STATE.tab === "groups" ? null : String(document.getElementById("f-text-color")?.value || "").trim().toUpperCase();
        if (STATE.tab !== "groups" && !isHex(textColor)) throw new Error("A cor do texto tem de estar no formato #RRGGBB.");
        const active = !!document.getElementById("f-active")?.checked;
        const existing = getSelectedItem();
        const sortOrder = existing?.sort_order ?? ((STATE.items[STATE.tab]?.length || 0) + 1) * 10;
        if (STATE.tab === "types") {
          const description = String(document.getElementById("f-description")?.value || "").trim();
          if (!description) throw new Error("O nome do turno é obrigatório.");
          const hours = Number(document.getElementById("f-hours")?.value) || 0;
          /* vazio = sem regra própria (conta as horas base) */
          const optHours = id => { const v = String(document.getElementById(id)?.value ?? "").trim(); return v === "" ? null : (Number(v) || 0); };
          return {
            table: "reg_employee_shift_types",
            code,
            row: {corp_oper_nr: corp, code, description, category: String(document.getElementById("f-category")?.value || "").trim().toLowerCase() || null, hours, hours_holiday: optHours("f-hours-holiday"), hours_before_holiday: optHours("f-hours-before"),
                  start_time: document.getElementById("f-start-time")?.value || null, end_time: document.getElementById("f-end-time")?.value || null,
                  bg_color: bgColor, text_color: textColor, show_in_menu: !!document.getElementById("f-show-menu")?.checked, show_in_legend: !!document.getElementById("f-show-legend")?.checked, sort_order: sortOrder, active}};}
        if (STATE.tab === "markings") {
          const description = String(document.getElementById("f-description")?.value || "").trim();
          if (!description) throw new Error("A descrição da marcação é obrigatória.");
          return {
            table: "reg_employee_shift_markings",
            code,
            row: {corp_oper_nr: corp, code, description, icon: String(document.getElementById("f-icon")?.value || "fa-tag").trim(), flag_column: String(document.getElementById("f-flag-column")?.value || "").trim() || null,
                  allowed_groups: parseCsvUpper(document.getElementById("f-allowed-groups")?.value), excluded_groups: parseCsvUpper(document.getElementById("f-excluded-groups")?.value), count_groups: parseCsvUpper(document.getElementById("f-count-groups")?.value),
                  count_shifts: parseCsvUpper(document.getElementById("f-count-shifts")?.value), min_d: Number(document.getElementById("f-min-d")?.value) || 0, min_n: Number(document.getElementById("f-min-n")?.value) || 0, min_elements: Number(document.getElementById("f-min-elements")?.value) || 0,
                  require_heavy_driver: !!document.getElementById("f-req-heavy")?.checked, bg_color: bgColor, text_color: textColor, show_in_menu: !!document.getElementById("f-show-menu")?.checked, show_in_legend: !!document.getElementById("f-show-legend")?.checked,
                  sort_order: sortOrder, active}};}
        const title = String(document.getElementById("f-title")?.value || "").trim();
        if (!title) throw new Error("O nome do grupo é obrigatório.");
        return {
          table: "reg_employee_groups",
          code,
          row: {corp_oper_nr: corp, code, title, team_prefixes: parseCsvUpper(document.getElementById("f-prefixes")?.value), team_size: Math.max(1, parseInt(document.getElementById("f-team-size")?.value, 10) || 1), bg_color: bgColor,
                can_add_rows: !!document.getElementById("f-can-add")?.checked, show_markings: !!document.getElementById("f-show-markings")?.checked, sort_order: sortOrder, active,
                numbering: document.getElementById("f-numbering")?.value || "team",
                fixed_team: String(document.getElementById("f-fixed-team")?.value || "").trim().toUpperCase() || null,
                max_active: parseInt(document.getElementById("f-max-active")?.value, 10) > 0 ? parseInt(document.getElementById("f-max-active").value, 10) : null,
                vacation_max: parseInt(document.getElementById("f-vacation-max")?.value, 10) > 0 ? parseInt(document.getElementById("f-vacation-max").value, 10) : null}};}
      function invalidateScaleCaches() {
        if (typeof SHIFT_TYPES_CORP !== "undefined") SHIFT_TYPES_CORP = null;
        if (typeof SHIFT_MARKINGS_CORP !== "undefined") SHIFT_MARKINGS_CORP = null;
        if (typeof EMP_GROUPS_CORP !== "undefined") EMP_GROUPS_CORP = null;
      }
      /* PATCH com confirmação: sem permissão, o Supabase não dá erro mas também não altera nenhuma linha */
      async function patchConfigRow(table, code, body) {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/${table}?corp_oper_nr=eq.${encodeURIComponent(getCorp())}&code=eq.${encodeURIComponent(code)}`, {
            method: "PATCH",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=representation"},
            body: JSON.stringify(body)
          }
        );
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json().catch(() => []);
        if (!Array.isArray(rows) || rows.length === 0) throw new Error("Sem permissão para alterar (é preciso o acesso \"Configuração de Turnos\").");
        return rows[0];
      }
      async function saveCurrentItem() {
        if (STATE.saving) return;
        STATE.saving = true;
        const btn = document.getElementById("sc-save-btn");
        const btnHtml = btn ? btn.innerHTML : "";
        if (btn) { btn.disabled = true; btn.textContent = "A guardar..."; }
        try {
          const { table, code, row } = buildPayloadFromForm();
          if (STATE.isNew) {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
              method: "POST",
              headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
              body: JSON.stringify(row)
            });
            if (!res.ok) {
              const txt = await res.text();
              if (res.status === 409 || /duplicate key/i.test(txt)) throw new Error(`Já existe um registo com o código ${code}.`);
              if (res.status === 401 || res.status === 403 || /row-level security/i.test(txt)) throw new Error("Sem permissão para criar (é preciso o acesso \"Configuração de Turnos\").");
              throw new Error(txt);
            }
          } else {
            const updateBody = { ...row };
            delete updateBody.corp_oper_nr;
            delete updateBody.code;
            await patchConfigRow(table, code, updateBody);
          }
          STATE.isNew = false;
          STATE.selectedKey = code;
          invalidateScaleCaches();
          await loadAllData();
          showPopup && showPopup("popup-success", "Configuração guardada com sucesso.");
        } catch (err) {
          console.error("Erro ao guardar:", err);
          showPopup && showPopup("popup-danger", "Erro ao guardar: " + err.message);
        } finally {
          STATE.saving = false;
          if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = btnHtml; }
        }
      }
      async function toggleActiveQuick(code, buttonEl = null) {
        const list = STATE.items[STATE.tab] || [];
        const target = list.find(r => String(r.code).toUpperCase() === String(code).toUpperCase());
        if (!target) return;
        const nextActive = target.active === false;
        const tableMap = {types: "reg_employee_shift_types", markings: "reg_employee_shift_markings", groups: "reg_employee_groups"};
        const paint = on => {
          if (!buttonEl) return;
          buttonEl.classList.toggle("on", on);
          buttonEl.title = on ? "Ativo" : "Inativo";
          buttonEl.closest("tr")?.classList.toggle("off", !on);
        };
        paint(nextActive);
        if (buttonEl) buttonEl.disabled = true;
        try {
          await patchConfigRow(tableMap[STATE.tab], code, {active: nextActive});
          target.active = nextActive;
          invalidateScaleCaches();
          if (!STATE.isNew && String(STATE.selectedKey).toUpperCase() === String(code).toUpperCase()) renderEditor();
        } catch (err) {
          paint(target.active !== false);
          showPopup && showPopup("popup-danger", "Erro ao alterar estado: " + err.message);
        } finally {
          if (buttonEl) buttonEl.disabled = false;
        }
      }
      async function moveItem(code, delta) {
        const list = [...(STATE.items[STATE.tab] || [])];
        const idx = list.findIndex(r => String(r.code).toUpperCase() === String(code).toUpperCase());
        const swapIdx = idx + delta;
        if (idx < 0 || swapIdx < 0 || swapIdx >= list.length) return;
        const tmp = list[idx];
        list[idx] = list[swapIdx];
        list[swapIdx] = tmp;
        const tableMap = {types: "reg_employee_shift_types", markings: "reg_employee_shift_markings", groups: "reg_employee_groups"};
        try {
          await Promise.all(list.map((item, i) => {
            const order = (i + 1) * 10;
            return Number(item.sort_order) === order ? null : patchConfigRow(tableMap[STATE.tab], item.code, {sort_order: order}).then(() => { item.sort_order = order; });
          }));
          STATE.items[STATE.tab] = list;
          invalidateScaleCaches();
          renderTable();
        } catch (err) {
          showPopup && showPopup("popup-danger", "Erro ao reordenar: " + err.message);
          await loadAllData();
        }
      }
      async function loadDefaultModel() {
        const corp = getCorp();
        if (!corp) return;
        const tableMap = {types: "reg_employee_shift_types", markings: "reg_employee_shift_markings", groups: "reg_employee_groups"};
        const rows = (DEFAULT_MODELS[STATE.tab] || []).map(r => ({ ...r, corp_oper_nr: corp }));
        try {
          const res = await fetch(
            `${SUPABASE_URL}/rest/v1/${tableMap[STATE.tab]}?on_conflict=corp_oper_nr,code`, {
              method: "POST",
              headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "resolution=ignore-duplicates,return=minimal"},
              body: JSON.stringify(rows)
            }
          );
          if (!res.ok) throw new Error(await res.text());
          invalidateScaleCaches();
          await loadAllData();
          showPopup && showPopup("popup-success", "Modelo padrão: foram acrescentados os registos em falta. Os que já existiam não foram alterados.");
        } catch (err) {
          showPopup && showPopup("popup-danger", "Erro ao carregar modelo padrão: " + err.message);
            }
      }
      ensurePageContainer();
      patchWelcomeMenu();
      document.addEventListener("click", e => {
        const trigger = e.target.closest(`[data-page="${PAGE_ID}"]`);
        if (trigger) {
          e.preventDefault();
          openShiftConfigPage();
        }
      });
    })();
    /* ================================
    FASE 03 - EMPLOYEE EXTRA HOURS CONTROL
    =============================== */
    function maskTimeExtraHours(event) {
      const cell = event.target;
      const raw = cell.textContent;
      const isNegative = raw.trim().startsWith("-");
      let digits = raw.replace(/\D/g, "");
      if (digits.length > 4) digits = digits.slice(0, 4);
      if (digits.length > 2) {
        digits = digits.slice(0, 2) + ":" + digits.slice(2);
      }
      const value = isNegative ? "-" + digits : digits;
      if (cell.textContent !== value) {
        cell.textContent = value;
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(cell);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
    function decimalHoursToMinutes(hours) {
      if (!hours) return 0;
      return Math.round(hours * 60);
    }
    function minutesToHHMM(minutes) {
      if (!minutes) return "";
      const isNegative = minutes < 0;
      const absMinutes = Math.abs(minutes);
      const h = Math.floor(absMinutes / 60);
      const m = absMinutes % 60;
      return `${isNegative ? "-" : ""}${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    }
    function isValidHHMM(value) {
      return /^-?\d{1,2}:\d{2}$/.test(value);
    }
    /* ================================ CREATE AND SAVE EXTRA HOURS =============================== */    
    async function createExtraHoursTable(containerId, year, month, data) {
      const container = document.getElementById(containerId);
      if (!container) return;
      const rowsData = data?.employees || [];
      container.innerHTML = "";
      const WEEKDAY_NAMES = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidayMap = getHolidayMapForMonth(year, month);
      const title = document.createElement("h3");
      title.textContent = `HORAS EXTRA - ${MONTH_NAMES[month - 1]} ${year}`;
      Object.assign(title.style, {textAlign: "center", margin: "20px 0 -15px 0", background: "#667eea", height: "30px", borderRadius: "3px", lineHeight: "30px", color: "white"});
      container.appendChild(title);
      const wrapper = createTableWrapper(container);
      wrapper.style.height = "500px";
      wrapper.style.overflowY = "auto";
      const table = document.createElement("table");
      table.className = "employees-table extra-hours-table";
      table.dataset.year = year;
      table.dataset.month = month;
      Object.assign(table.style, {width: "100%", borderCollapse: "separate"});
      const thead = document.createElement("thead");
      function getDayStyle(d, extraCss = "") {
        const date = new Date(year, month - 1, d, 12, 0, 0);
        const dow = date.getDay();
        const holiday = holidayMap.get(d);
        let bg = null;
        if (holiday) bg = holiday.optional ? "#d6ecff" : "#f7c6c7";
        else if (dow === 0 || dow === 6) bg = "#f9e0b0";
        return bg
          ? COMMON_EMP_TH_STYLE + `background: ${bg}; color: #000; ${extraCss}`
          : COMMON_EMP_TH_STYLE + extraCss;
      }
      const trWeek = document.createElement("tr");
      ["NI", "Nome"].forEach((h, i) => {
        const th = document.createElement("th");
        th.textContent = h;
        th.rowSpan = 2;
        th.style.cssText = COMMON_EMP_TH_STYLE + "border-bottom: 2px solid #ccc;";
        if (i === 0) th.style.width = "40px";
        if (i === 1) th.style.width = "140px";
        trWeek.appendChild(th);
      });
      for (let d = 1; d <= 31; d++) {
        const th = document.createElement("th");
        if (d > daysInMonth) {
          th.style.display = "none";
        } else {
          const dow = new Date(year, month - 1, d, 12, 0, 0).getDay();
          th.textContent = WEEKDAY_NAMES[dow];
          th.style.cssText = getDayStyle(d);
        }
        trWeek.appendChild(th);
      }
      const thMonthlyTotal = document.createElement("th");
      thMonthlyTotal.innerHTML = "TOTAL<br>Mês";
      thMonthlyTotal.rowSpan = 2;
      thMonthlyTotal.style.cssText = COMMON_EMP_TH_STYLE + "border-bottom: 2px solid #ccc; width: 70px; background: #131a69; color: #fff; line-height: 16px;";
      trWeek.appendChild(thMonthlyTotal);
      thead.appendChild(trWeek);
      const trNums = document.createElement("tr");
      for (let d = 1; d <= 31; d++) {
        const th = document.createElement("th");
        th.textContent = d;
        if (d > daysInMonth) {
          th.style.display = "none";
        } else {
          th.style.cssText = getDayStyle(d, "border-bottom: 2px solid #ccc;");
        }
        trNums.appendChild(th);
      }
      thead.appendChild(trNums);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      table.appendChild(tbody);
      wrapper.appendChild(table);
      Array.from(thead.querySelectorAll("th")).forEach((th) => {
        th.style.position = "sticky";
        th.style.top = "0";
        th.style.zIndex = "10";
      });
      function getDayCellBg(d) {
        const date = new Date(year, month - 1, d, 12, 0, 0);
        const dow = date.getDay();
        const holiday = holidayMap.get(d);
        if (holiday) return holiday.optional ? "#d6ecff" : "#f7c6c7";
        if (dow === 0 || dow === 6) return "#f9e0b0";
        return null;
      }
      rowsData.forEach((item) => {
        const tr = document.createElement("tr");
        tr.className = "data-row";
        tr.setAttribute("data-nint", item.n_int);
        const tdNI = document.createElement("td");
        tdNI.textContent = String(item.n_int).padStart(3, "0");
        tdNI.style.cssText = COMMON_EMP_TD_STYLE;
        tr.appendChild(tdNI);
        const tdName = document.createElement("td");
        tdName.textContent = item.abv_name || "";
        tdName.style.cssText = COMMON_EMP_TD_STYLE;
        tr.appendChild(tdName);
        for (let d = 1; d <= daysInMonth; d++) {
          const td = document.createElement("td");
          td.className = `day-cell-${d}`;
          td.contentEditable = true;
          const savedMinutes = item.extra_hours?.[d - 1] || 0;
          td.textContent = minutesToHHMM(savedMinutes);
          const bgColor = getDayCellBg(d);
          td.style.cssText = COMMON_EMP_TD_STYLE + "text-align: center;";
          if (bgColor) td.style.backgroundColor = bgColor;
          td.addEventListener("input", maskTimeExtraHours);
          td.addEventListener("blur", () => {
            const raw = td.textContent.trim();
            if (raw === "" || !isValidHHMM(raw)) {
              td.textContent = "";
            } else {
              const isNegative = raw.startsWith("-");
              const cleanRaw = isNegative ? raw.slice(1) : raw;
              const [h, m] = cleanRaw.split(":").map(Number);
              td.textContent = `${isNegative ? "-" : ""}${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
            }
            updateExtraHoursTotals(tr);
          });
          td.addEventListener("keydown", (ev) => {
            if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Enter"].includes(ev.key)) return;
            ev.preventDefault();
            const rows = Array.from(tbody.querySelectorAll("tr.data-row"));
            const cells = Array.from(tr.querySelectorAll("td[contenteditable='true']"));
            const currentIdx = cells.indexOf(td);
            const rowIdx = rows.indexOf(tr);
            let nextCell = null;
            if (ev.key === "ArrowRight" || ev.key === "Enter") {
              nextCell = currentIdx < cells.length - 1 ? cells[currentIdx + 1] : rows[rowIdx + 1]?.querySelectorAll("td[contenteditable='true']")[0];
            } else if (ev.key === "ArrowLeft") {
              nextCell = currentIdx > 0 ? cells[currentIdx - 1] : null;
            } else if (ev.key === "ArrowDown") {
              const nextCells = Array.from(rows[rowIdx + 1]?.querySelectorAll("td[contenteditable='true']") || []);
              nextCell = nextCells[Math.min(currentIdx, nextCells.length - 1)];
            } else if (ev.key === "ArrowUp") {
              const prevCells = Array.from(rows[rowIdx - 1]?.querySelectorAll("td[contenteditable='true']") || []);
              nextCell = prevCells[Math.min(currentIdx, prevCells.length - 1)];
            }
            if (nextCell) {
              nextCell.focus();
              const range = document.createRange();
              range.selectNodeContents(nextCell);
              const sel = window.getSelection();
              sel.removeAllRanges();
              sel.addRange(range);
            }
          });
          tr.appendChild(td);
        }
        const tdMonthlyTotal = document.createElement("td");
        tdMonthlyTotal.className = "total-monthly-extra-cell";
        tdMonthlyTotal.style.cssText = COMMON_EMP_TD_STYLE + "text-align: center; font-weight: bold; background: #f0f0f0;";
        tr.appendChild(tdMonthlyTotal);
        tbody.appendChild(tr);
        updateExtraHoursTotals(tr);
      });
      const firstEditable = tbody.querySelector("tr.data-row td[contenteditable='true']");
      if (firstEditable) firstEditable.focus();
    }
    function updateExtraHoursTotals(row) {
      const cells = row.querySelectorAll("td[contenteditable='true']");
      let totalMinutes = 0;
      cells.forEach(cell => {
        const value = (cell.textContent || "").trim();
        if (/^-?\d{1,2}:\d{2}$/.test(value)) {
          const isNegative = value.startsWith("-");
          const cleanValue = isNegative ? value.slice(1) : value;
          const [h, m] = cleanValue.split(":").map(Number);
          const minutes = h * 60 + m;
          totalMinutes += isNegative ? -minutes : minutes;
        }
      });
      const totalMonthCell = row.querySelector(".total-monthly-extra-cell");
      if (totalMonthCell) {
        const isNegative = totalMinutes < 0;
        const absMinutes = Math.abs(totalMinutes);
        const h = Math.floor(absMinutes / 60);
        const m = absMinutes % 60;
        totalMonthCell.textContent = totalMinutes !== 0
          ? `${isNegative ? "-" : ""}${m > 0 ? `${h}h${String(m).padStart(2, "0")}m` : `${h}h`}`
          : "0h";
      }
    }
    async function saveExtraHours() {
      const tbody = document.querySelector("table.extra-hours-table tbody");
      if (!tbody) {
        showPopup('popup-danger', "Nenhuma tabela aberta.");
        return;
      }
      const table = tbody.closest("table");
      const year = parseInt(table?.dataset.year, 10);
      const month = parseInt(table?.dataset.month, 10);
      if (!year || !month) {
        showPopup('popup-danger', "Selecione mês e ano primeiro.");
        return;
      }
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const saveExtraHoursBtn = document.getElementById("employees-extra-save-btn");
      if (saveExtraHoursBtn) {
        saveExtraHoursBtn.disabled = true;
        saveExtraHoursBtn.textContent = "A guardar...";
      }
      try {
        const rows = Array.from(tbody.querySelectorAll("tr.data-row"));
        const dailyRecords = [];
        rows.forEach(row => {
          const n_int = parseInt(row.querySelector("td:nth-child(1)")?.textContent.trim());
          const abv_name = row.querySelector("td:nth-child(2)")?.textContent.trim();
          const cells = row.querySelectorAll("td[contenteditable='true']");
          cells.forEach((cell, idx) => {
            const value = cell.textContent.trim();
            if (value && isValidHHMM(value)) {
              const isNegative = value.startsWith("-");
              const cleanValue = isNegative ? value.slice(1) : value;
              const [h, m] = cleanValue.split(":").map(Number);
              const totalMinutes = h * 60 + m;
              if (totalMinutes !== 0) {
                const qtdHours = parseFloat((totalMinutes / 60).toFixed(2));
                dailyRecords.push({n_int, abv_name, year, month, day: idx + 1, qtd_hours: isNegative ? -qtdHours : qtdHours, corp_oper_nr: corpOperNr});
              }
            }
          });
        });
        const rpcExtra = await fetch(`${SUPABASE_URL}/rest/v1/rpc/replace_month_rows`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_table: "reg_employees_extra_hours", p_corp: String(corpOperNr), p_year: String(year), p_month: String(month), p_rows: dailyRecords})
        });
        if (!rpcExtra.ok) throw new Error("Erro ao guardar horas extra: " + await rpcExtra.text());
        let acumOk = true;
        try {
          let prevMonth = month - 1;
          let prevYear = year;
          if (prevMonth === 0) {prevMonth = 12; prevYear--;}
          const [monthlyExistingRes, acumPrevRes] = await Promise.all([
            fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month}`, {
              headers: getSupabaseHeaders()
            }),
            month > 1
            ? fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corpOperNr}&year=eq.${prevYear}&month=eq.${prevMonth}`, {
              headers: getSupabaseHeaders()
              })
            : Promise.resolve(null)
          ]);
          const monthlyExistingData = monthlyExistingRes.ok ? await monthlyExistingRes.json() : [];
          const monthlyMap = {};
          const abvNameMap = {};
          monthlyExistingData.forEach(r => {
            monthlyMap[r.n_int] = r.monthly_total || 0;
            abvNameMap[r.n_int] = r.abv_name;
          });
          const acumPrevData = (acumPrevRes && acumPrevRes.ok) ? await acumPrevRes.json() : [];
          const acumPrevMap = {};
          acumPrevData.forEach(r => {acumPrevMap[r.n_int] = r.total_accumulated || 0;});
          const newExtraMap = {};
          dailyRecords.forEach(r => {
            newExtraMap[r.n_int] = (newExtraMap[r.n_int] || 0) + r.qtd_hours;
            if (!abvNameMap[r.n_int]) abvNameMap[r.n_int] = r.abv_name;
          });
          const {workingHours: mandatoryCargo} = calculateWorkingHours(year, month);
          const isJanuary = (month === 1);
          const allNInts = new Set([...Object.keys(monthlyMap), ...Object.keys(newExtraMap)]);
          const newAccumulatedPayload = Array.from(allNInts).map(nIntStr => {
            const nInt = parseInt(nIntStr, 10);
            const totalMonthly = monthlyMap[nInt] || 0;
            const extraHours = newExtraMap[nInt] || 0;
            const accumulatedBase = isJanuary ? 0 : (acumPrevMap[nInt] || 0);
            const totalAccumulated = isJanuary
            ? (totalMonthly - mandatoryCargo + extraHours)
            : (accumulatedBase + totalMonthly - mandatoryCargo + extraHours);
            return {n_int: nInt, abv_name: abvNameMap[nInt] || "", year, month, monthly_total: totalMonthly, total_accumulated: totalAccumulated, corp_oper_nr: corpOperNr};
          });
          if (newAccumulatedPayload.length > 0) {
            const rpcAcum = await fetch(`${SUPABASE_URL}/rest/v1/rpc/replace_month_rows`, {
              method: "POST",
              headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
              body: JSON.stringify({p_table: "reg_employees_acumul", p_corp: String(corpOperNr), p_year: String(year), p_month: String(month), p_rows: newAccumulatedPayload})
            });
            if (!rpcAcum.ok) throw new Error(await rpcAcum.text());
          }
          await propagateAccumulatedForward(corpOperNr, year, month);
        } catch (acumErr) {
          acumOk = false;
          console.warn("⚠️ Horas extra guardadas, mas erro ao atualizar acumulados:", acumErr);
        }
        if (!acumOk) {
          showPopup('popup-danger', "Horas extra guardadas, mas o banco de horas NÃO foi atualizado. Volte a gravar.");
        } else {
          showPopup('popup-success', `Dados atualizados com sucesso!`);
        }
      } catch (error) {
        console.error(error);
        showPopup('popup-danger', "Erro ao atualizar dados.");
      } finally {
        if (saveExtraHoursBtn) {
          saveExtraHoursBtn.disabled = false;
          saveExtraHoursBtn.textContent = "💾 Guardar";
        }
      }
    }
    async function loadExtraHours(year, month) {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const monthStart = `${year}-${String(month).padStart(2, "0")}-01`;
        const lastDay = new Date(year, month, 0).getDate();
        const monthEnd = `${year}-${String(month).padStart(2, "0")}-${lastDay}`;
        const [empRes, hoursRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name&corp_oper_nr=eq.${corpOperNr}` + `&and=(or(function.is.null,function.not.in.(COM,SEC)),or(entry_date.is.null,entry_date.lte.${monthEnd}),or(exit_date.is.null,exit_date.gte.${monthStart}))`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_extra_hours?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${month}`, {
            headers: getSupabaseHeaders()
          })
        ]);
        const allEmployees = await empRes.json();
        const hoursData = await hoursRes.json();
        const employeesMap = new Map();
        allEmployees.forEach(emp => {
          employeesMap.set(emp.n_int, {n_int: emp.n_int, abv_name: emp.abv_name, extra_hours: new Array(31).fill(0)});
        });
        hoursData.forEach(record => {
          if (employeesMap.has(record.n_int)) {
            employeesMap.get(record.n_int).extra_hours[record.day - 1] = Math.round(record.qtd_hours * 60);
          }
        });
        const employeesList = Array.from(employeesMap.values()).sort((a, b) => a.n_int - b.n_int);
        return {employees: employeesList};
      } catch (error) {
        return {employees: []};
      }
    }    
    document.getElementById("employees-extra-save-btn")?.addEventListener("click", saveExtraHours);
    /* ================================
    FASE 04 - GENERAL DATA
    ================================ */
    function createEmployeePersonalGraphic() {
      const cardBody = document.querySelector("#individual-records .major-card-body");
      if (!cardBody) return;
      if (window._personalChart) { window._personalChart.destroy(); window._personalChart = null; }
      cardBody.innerHTML = "";
      cardBody.style.cssText = `display:flex; flex-direction:column; margin-top:-20px; gap:10px; padding:20px; font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;`;
      const selectorSection = document.createElement("div");
      selectorSection.style.cssText = `display:flex; align-items:center; justify-content:space-between; gap:15px; padding:15px; background:white; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1); margin-top:15px; flex-wrap:wrap;`;
      const leftGroup = document.createElement("div");
      leftGroup.style.cssText = "display:flex;align-items:center;gap:10px;flex-wrap:wrap;";
      const label = document.createElement("label");
      label.textContent = "Selecionar Funcionário:";
      label.style.cssText = "font-weight:bold;font-size:14px;";
      const select = document.createElement("select");
      select.id = "employee-graphic-select";
      select.style.cssText = `padding:8px 12px;border:1px solid #ccc;border-radius:4px; font-size:14px;min-width:250px;cursor:pointer;`;
      const yearLabel = document.createElement("label");
      yearLabel.textContent = "Ano:";
      yearLabel.style.cssText = "font-weight:bold;font-size:14px;margin-left:10px;";
      const yearSelect = document.createElement("select");
      yearSelect.id = "year-personal-graphic";
      yearSelect.style.cssText = `padding:8px 12px;border:1px solid #ccc;border-radius:4px; font-size:14px;cursor:pointer;`;
      const currentYear = new Date().getFullYear();
      for (let year = 2026; year <= 2036; year++) {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        if (year === currentYear) option.selected = true;
        yearSelect.appendChild(option);
      }
      leftGroup.append(label, select, yearLabel, yearSelect);
      const cardsGroup = document.createElement("div");
      cardsGroup.style.cssText = "display:flex;gap:10px;align-items:center;";
      const cardTimeBank = document.createElement("div");
      cardTimeBank.style.cssText = `background:#f9f9f9;border-left:4px solid #00c07f; padding:4px 12px;border-radius:4px; box-shadow:inset 0 0 4px rgba(0,0,0,0.05);min-width:140px;`;
      cardTimeBank.innerHTML = `
        <div id="micro-card-banco-label" style="font-size:10px;text-transform:uppercase;color:#666;font-weight:bold;margin-bottom:2px;">Banco de Horas Atual</div>
        <div id="micro-card-banco" style="font-size:15px;font-weight:bold;color:#333;">---</div>
      `;
      cardsGroup.appendChild(cardTimeBank);
      selectorSection.append(leftGroup, cardsGroup);
      const contentWrapper = document.createElement("div");
      contentWrapper.id = "personal-graphic-content";
      contentWrapper.style.cssText = `display:none;grid-template-columns:auto 1fr;gap:20px; background:white;padding:20px;border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1);overflow-x:auto;`;
      const exportMode = document.createElement("select");
      exportMode.id = "personal-export-mode";
      exportMode.style.cssText =`height:38px;`
      exportMode.innerHTML = `
        <option value="">-- Tipo de relatório --</option>
        <option value="individual">Individual</option>
        <option value="global">Global</option>
        <option value="individual_pack">Pacote de Individuais</option>
      `;
      const excelButton = document.createElement("button");
      excelButton.type = "button";
      excelButton.className = "btn btn-success";
      excelButton.innerHTML = '<i class="fa-solid fa-file-excel rh-imr6"></i>EXCEL';
      excelButton.addEventListener("click", () => exportPersonalAnnual("xlsx"));
      const pdfButton = document.createElement("button");
      pdfButton.type = "button";
      pdfButton.className = "btn btn-danger";
      pdfButton.innerHTML = '<i class="fa-solid fa-file-pdf rh-imr6"></i>PDF';
      pdfButton.addEventListener("click", () => exportPersonalAnnual("pdf"));
      const cardFooter = document.querySelector("#individual-records .major-card-footer");
      if (cardFooter) {
        cardFooter.innerHTML = "";
        const bar = document.createElement("div");
        bar.id = "personal-export-footer";
        bar.style.cssText = "display:flex; justify-content:flex-end; align-items:center; gap:10px; width:100%;";
        bar.append(exportMode, excelButton, pdfButton);
        cardFooter.appendChild(bar);
      }
      cardBody.append(selectorSection, contentWrapper);
      const triggerUpdate = () => {
        loadPersonalGraphicData(select.value || "all", parseInt(yearSelect.value, 10));
      };
      select.addEventListener("change", triggerUpdate);
      yearSelect.addEventListener("change", triggerUpdate);
      loadEmployeesForGraphic();
      triggerUpdate();
    }
    async function loadEmployeesForGraphic() {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        if (!corpOperNr) throw new Error("Empresa não identificada.");
        const today = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Europe/Lisbon"
        }).format(new Date());
        const filter = `and=(or(function.is.null,function.not.in.(COM,SEC)),` + `or(exit_date.is.null,exit_date.gt.${today}))`;
        const url = `${SUPABASE_URL}/rest/v1/reg_employees` + `?select=n_int,abv_name` + `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` + `&${filter}&order=n_int&limit=10000`;
        const response = await fetch(url, {
          headers: getSupabaseHeaders()
        });
        if (!response.ok) throw new Error("Erro ao carregar funcionários.");
        const employees = await response.json();
        const select = document.getElementById("employee-graphic-select");
        if (!select) return;
        select.innerHTML = '<option value="">Todos os funcionários</option>';
        employees.forEach(employee => {
          const option = document.createElement("option");
          option.value = employee.n_int;
          option.textContent = employee.abv_name;
          select.appendChild(option);
        });
      } catch (error) {
        console.error("Erro ao carregar funcionários:", error);
        if (typeof showPopup === "function") {
          showPopup("popup-danger", error.message);
        }
      }
    }
    function personalHoursToMinutes(value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return 0;
      return Math.round(number * 60);
    }
    function personalMinutesToHHMM(minutes) {
      if (minutes === null || minutes === undefined) return "-";
      const total = Math.round(minutes);
      const sign = total < 0 ? "-" : "";
      const absolute = Math.abs(total);
      const hours = Math.floor(absolute / 60);
      const mins = absolute % 60;
      return `${sign}${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
    }
    function calculateWorkingHoursIndividual(startDate, endDate, year) {
      function getEasterDate(y) {
        const a = y % 19; const b = Math.floor(y / 100); const c = y % 100; const d = Math.floor(b / 4); const e = b % 4; const f = Math.floor((b + 8) / 25);
        const g = Math.floor((b - f + 1) / 3); const h = (19 * a + b - d - g + 15) % 30; const i = Math.floor(c / 4); const k = c % 4; const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451); const month = Math.floor((h + l - 7 * m + 114) / 31); const day = ((h + l - 7 * m + 114) % 31) + 1;
        return new Date(y, month - 1, day);
      }
      const easter = getEasterDate(year);
      const goodFriday = new Date(easter);
      goodFriday.setDate(easter.getDate() - 2);
      const corpusChristi = new Date(easter);
      corpusChristi.setDate(easter.getDate() + 60);
      const fixedHolidays = ["01-01", "04-25", "05-01", "06-10", "08-15", "10-05", "11-01", "12-01", "12-08", "12-25"];
      if (typeof rhMunicipalHoliday === "function") {
        const municipalHoliday = rhMunicipalHoliday();
        if (municipalHoliday) {
          fixedHolidays.push(
            `${String(municipalHoliday.month).padStart(2, "0")}-${String(municipalHoliday.day).padStart(2, "0")}`
          );
        }
      }
      function formatMD(date) {
        return `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      }
      const mobileHolidays = [formatMD(goodFriday), formatMD(corpusChristi)];
      let totalHours = 0;
      const current = new Date(startDate);
      while (current <= endDate) {
        const day = current.getDay();
        const md = formatMD(current);
        const isWeekend = day === 0 || day === 6;
        const isFixedHoliday = fixedHolidays.includes(md);
        const isMobileHoliday = mobileHolidays.includes(md);
        if (!isWeekend && !isFixedHoliday && !isMobileHoliday) {
          totalHours += 8;
        }
        current.setDate(current.getDate() + 1);
      }
      return totalHours;
    }
    function getPersonalMandatoryHours(year, month) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
      return calculateWorkingHoursIndividual(startDate, endDate, year);
    }
    async function getPersonalAccumulatedReport() {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const yearSelect = document.getElementById("year-personal-graphic");
      const modeSelect = document.getElementById("personal-export-mode");
      const employeeSelect = document.getElementById("employee-graphic-select");
      if (!corpOperNr) throw new Error("Não foi possível identificar a empresa.");
      if (!yearSelect || !modeSelect || !employeeSelect) {
        throw new Error("Não foi possível encontrar os seletores do relatório.");
      }
      const year = parseInt(yearSelect.value, 10);
      const mode = modeSelect.value;
      if (!year || !["individual", "global", "individual_pack"].includes(mode)) {
        throw new Error("Ano ou tipo de relatório inválido.");
      }
      if (mode === "individual" && !employeeSelect.value) {
        throw new Error("Seleciona primeiro um funcionário.");
      }
      const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Lisbon"
      }).format(new Date());
      const employeeFilter = `and=(or(function.is.null,function.not.in.(COM,SEC)),` + `or(exit_date.is.null,exit_date.gt.${today}))`;
      const baseURL = `${SUPABASE_URL}/rest/v1`;
      const employeesURL = `${baseURL}/reg_employees?select=n_int,abv_name` + `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` + `&${employeeFilter}&order=n_int&limit=10000`;
      const accumulatedURL = `${baseURL}/reg_employees_acumul?select=n_int,month,monthly_total` + `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` + `&year=eq.${year}&limit=10000`;
      const extraURL = `${baseURL}/reg_employees_extra_hours?select=n_int,month,qtd_hours` + `&corp_oper_nr=eq.${encodeURIComponent(corpOperNr)}` + `&year=eq.${year}&limit=10000`;
      const [employeesResponse, accumulatedResponse, extraResponse] = await Promise.all([
        fetch(employeesURL, {headers: getSupabaseHeaders()}),
        fetch(accumulatedURL, {headers: getSupabaseHeaders()}),
        fetch(extraURL, {headers: getSupabaseHeaders()})
      ]);
      if (!employeesResponse.ok) throw new Error("Erro ao consultar funcionários.");
      if (!accumulatedResponse.ok) throw new Error("Erro ao consultar totais mensais.");
      if (!extraResponse.ok) throw new Error("Erro ao consultar horas extra.");
      let employees = await employeesResponse.json();
      const accumulatedRecords = await accumulatedResponse.json();
      const extraRecords = await extraResponse.json();
      if (mode === "individual") {
        employees = employees.filter(
          employee => String(employee.n_int) === String(employeeSelect.value)
        );
      }
      if (!employees.length) {
        throw new Error("Não foram encontrados funcionários para o relatório.");
      }
      const accumulatedMap = new Map();
      accumulatedRecords.forEach(record => {
        accumulatedMap.set(`${record.n_int}_${record.month}`, record);
      });
      const extraMap = new Map();
      extraRecords.forEach(record => {
        const key = `${record.n_int}_${record.month}`;
        extraMap.set(key, (extraMap.get(key) || 0) + personalHoursToMinutes(record.qtd_hours));
      });
      const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
      const reportRows = [];
      employees.forEach(employee => {
        const monthlyValues = [];
        let grandTotal = 0;
        for (let month = 1; month <= 12; month++) {
          const key = `${employee.n_int}_${month}`;
          const accumulatedRecord = accumulatedMap.get(key);
          let scaleMinutes = null;
          if (accumulatedRecord && accumulatedRecord.monthly_total !== null && accumulatedRecord.monthly_total !== undefined) {
            const monthlyMinutes = personalHoursToMinutes(accumulatedRecord.monthly_total);
            const mandatoryMinutes = personalHoursToMinutes(getPersonalMandatoryHours(year, month));
            scaleMinutes = monthlyMinutes - mandatoryMinutes;
            grandTotal += scaleMinutes;
          }
          const extraMinutes = extraMap.get(key) || 0;
          grandTotal += extraMinutes;
          monthlyValues.push({month, name: monthNames[month - 1], scale: scaleMinutes, extra: extraMinutes});
        }
        reportRows.push({n_int: employee.n_int, employee: employee.abv_name, months: monthlyValues, total: grandTotal});
      });
      return {year, mode, rows: reportRows, monthNames};
    }
    async function exportPersonalAnnual(format) {
      if (document.getElementById("personal-export-mode")?.value === "individual_pack") return exportPersonalPack(format);
      try {
        const report = await getPersonalAccumulatedReport();
        const isGlobal = report.mode === "global";
        const employees = report.rows.map(emp => {
          const cells = [];
          emp.months.forEach(month => {
            const noScale = month.scale === null;
            cells.push(
              noScale ? "-" : personalMinutesToHHMM(month.scale),
              noScale && month.extra === 0 ? "-" : personalMinutesToHHMM(month.extra)
            );
          });
          return {name: emp.employee, cells, total: personalMinutesToHHMM(emp.total)};
        });
        const label = isGlobal ? "Global" : employees[0].name;
        const positiveTotal = isGlobal
          ? personalMinutesToHHMM(report.rows.reduce((sum, emp) => sum + (emp.total > 0 ? emp.total : 0), 0))
          : null;
        showLoadingPopup(`A gerar relatório anual de horas (${label}) em ${format === "pdf" ? "PDF" : "Excel"}...`);
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({mode: isGlobal ? "annual_global" : "annual_individual", format, year: report.year, employees, positiveTotal})
        });
        if (!response.ok) throw new Error("Erro na resposta da API");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Relatorio_Anual_Horas_${label.replace(/\s+/g, "_")}_${report.year}.${format === "pdf" ? "pdf" : "xlsx"}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup("popup-info", `Relatório anual de horas (${label}) para ${report.year} gerado com sucesso.`);
        }, 400);
      } catch (error) {
        hideLoadingPopup();
        console.error("Erro ao gerar relatório anual:", error);
        showPopup("popup-danger", error.message || "Erro ao gerar o relatório anual.");
      }
    }
    async function loadJSZip() {
      if (window.JSZip) return window.JSZip;
      await new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
        s.onload = resolve;
        s.onerror = () => reject(new Error("Não foi possível carregar a biblioteca ZIP."));
        document.head.appendChild(s);
      });
      return window.JSZip;
    }
    async function exportPersonalPack(format) {
      const isPdf = format === "pdf";
      try {
        const report = await getPersonalAccumulatedReport();
        const rows = report.rows.filter(r => r.months.some(m => m.scale !== null || m.extra !== 0));
        if (!rows.length) throw new Error(`Não há registos em ${report.year} para emitir.`);
        const toEmployee = emp => {
          const cells = [];
          emp.months.forEach(month => {
            const noScale = month.scale === null;
            cells.push(noScale ? "-" : personalMinutesToHHMM(month.scale), noScale && month.extra === 0 ? "-" : personalMinutesToHHMM(month.extra));
          });
          return {name: emp.employee, cells, total: personalMinutesToHHMM(emp.total)};
        };
        showLoadingPopup(`A iniciar geração de ${rows.length} relatórios individuais...`);
        const files = [];
        for (let i = 0; i < rows.length; i++) {
          const emp = rows[i];
          updateLoadingPopup(`A processar [${i + 1}/${rows.length}]: ${emp.employee}`, Math.round(((i + 1) / rows.length) * 100));
          const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({mode: "annual_individual", format, year: report.year, employees: [toEmployee(emp)], positiveTotal: null})
          });
          if (!response.ok) throw new Error(`Erro no funcionário ${emp.employee}: ${await response.text().catch(() => "falha na API")}`);
          files.push({name: emp.employee, buffer: await response.arrayBuffer()});
        }
        updateLoadingPopup("A gerar ficheiro final...");
        let blob, filename;
        if (isPdf) {
          await cb360LoadLib('pdflib');
          const {PDFDocument} = PDFLib;
          const merged = await PDFDocument.create();
          for (const f of files) {
            const donor = await PDFDocument.load(f.buffer);
            (await merged.copyPages(donor, donor.getPageIndices())).forEach(p => merged.addPage(p));
          }
          blob = new Blob([await merged.save()], {type: "application/pdf"});
          filename = `Relatorios_Individuais_${report.year}.pdf`;
        } else {
          const JSZip = await loadJSZip();
          const zip = new JSZip();
          files.forEach(f => zip.file(`Relatorio_Anual_Horas_${f.name.replace(/[^\w\-]+/g, "_")}_${report.year}.xlsx`, f.buffer));
          blob = await zip.generateAsync({type: "blob"});
          filename = `Relatorios_Individuais_${report.year}.zip`;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(url);
        hideLoadingPopup();
        showPopup("popup-success", `Pacote de ${files.length} relatórios individuais de ${report.year} gerado com sucesso.`);
      } catch (error) {
        hideLoadingPopup();
        console.error("Erro ao gerar pacote de individuais:", error);
        showPopup("popup-danger", error.message || "Erro ao gerar o pacote de individuais.");
      }
    }
    async function loadPersonalGraphicData(nInt, year) {
      try {
        const contentWrapper = document.getElementById("personal-graphic-content");
        if (!contentWrapper) return;
        contentWrapper.style.display = "grid";
        const isAll = nInt === "all";
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const corp = encodeURIComponent(corpOperNr);
        const headers = getSupabaseHeaders();
        const nIntFilter = isAll ? "" : `&n_int=eq.${encodeURIComponent(nInt)}`;
        const today = new Intl.DateTimeFormat("en-CA", {timeZone: "Europe/Lisbon"}).format(new Date());
        const activeFilter = `and=(or(function.is.null,function.not.in.(COM,SEC)),or(exit_date.is.null,exit_date.gt.${today}))`;
        const employeesUrl = isAll
          ? `${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name&corp_oper_nr=eq.${corp}&${activeFilter}&order=n_int&limit=10000`
          : `${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name&corp_oper_nr=eq.${corp}${nIntFilter}`;
        const [employeeRes, accumulatedRes, shiftsRes, extraHoursRes] = await Promise.all([
          fetch(employeesUrl, {headers}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_acumul?corp_oper_nr=eq.${corp}&year=eq.${year}${nIntFilter}&order=month&limit=10000`, {headers}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?select=n_int,month,shift&corp_oper_nr=eq.${corp}&year=eq.${year}${nIntFilter}&shift=in.(FE,FOR,BX,FJ,FI)&limit=10000`, {headers}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees_extra_hours?select=n_int,month,qtd_hours&corp_oper_nr=eq.${corp}&year=eq.${year}${nIntFilter}&limit=10000`, {headers})
        ]);
        if (!employeeRes.ok || !accumulatedRes.ok || !shiftsRes.ok || !extraHoursRes.ok) {
          throw new Error("Erro ao consultar os dados do funcionário.");
        }
        const employeeData = await employeeRes.json();
        let accumulatedData = await accumulatedRes.json();
        let shiftsData = await shiftsRes.json();
        let extraHoursData = await extraHoursRes.json();
        if (!employeeData.length) {
          contentWrapper.textContent = isAll ? "Não há funcionários para mostrar." : "Funcionário não encontrado.";
          return;
        }
        if (isAll) {
          const ids = new Set(employeeData.map(e => String(e.n_int)));
          accumulatedData = accumulatedData.filter(r => ids.has(String(r.n_int)));
          shiftsData = shiftsData.filter(r => ids.has(String(r.n_int)));
          extraHoursData = extraHoursData.filter(r => ids.has(String(r.n_int)));
        }
        const headcount = isAll ? employeeData.length : 1;
        const extraHoursByMonth = {};
        for (let month = 1; month <= 12; month++) extraHoursByMonth[month] = 0;
        extraHoursData.forEach(record => {
          if (extraHoursByMonth[record.month] !== undefined) extraHoursByMonth[record.month] += Number(record.qtd_hours) || 0;
        });
        const shiftTotalsByMonth = {};
        for (let month = 1; month <= 12; month++) shiftTotalsByMonth[month] = {FE: 0, FOR: 0, BX: 0, FJ: 0, FI: 0};
        shiftsData.forEach(shift => {
          if (shiftTotalsByMonth[shift.month] && shiftTotalsByMonth[shift.month][shift.shift] !== undefined) shiftTotalsByMonth[shift.month][shift.shift]++;
        });
        const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        const monthsData = [];
        for (let month = 1; month <= 12; month++) {
          const recs = accumulatedData.filter(record => record.month === month);
          const hasData = recs.length > 0;
          const shiftMonth = shiftTotalsByMonth[month];
          monthsData.push({
            month,
            name: monthNames[month - 1],
            mandatoryHours: getPersonalMandatoryHours(year, month),
            monthlyHours: recs.reduce((s, r) => s + (Number(r.monthly_total) || 0), 0),
            extraHours: extraHoursByMonth[month] || 0,
            accumulatedHours: hasData ? recs.reduce((s, r) => s + (Number(r.total_accumulated) || 0), 0) : null,
            holidays: shiftMonth.FE,
            training: shiftMonth.FOR,
            sick: shiftMonth.BX,
            justifiedAbsences: shiftMonth.FJ,
            unjustifiedAbsences: shiftMonth.FI
          });
        }
        const now = new Date();
        const refMonth = year < now.getFullYear() ? 12 : year > now.getFullYear() ? 0 : now.getMonth() + 1;
        const latestByEmployee = new Map();
        accumulatedData.filter(record => record.month <= refMonth).forEach(record => {
          const key = String(record.n_int);
          const current = latestByEmployee.get(key);
          if (!current || record.month > current.month) latestByEmployee.set(key, record);
        });
        const bankLabel = document.getElementById("micro-card-banco-label");
        if (bankLabel) bankLabel.textContent = isAll ? "Banco de Horas (Todos)" : "Banco de Horas Atual";
        const microCardBanco = document.getElementById("micro-card-banco");
        if (microCardBanco) {
          if (latestByEmployee.size) {
            const value = [...latestByEmployee.values()].reduce((s, r) => {
              const v = Number(r.total_accumulated) || 0;
              return s + (isAll ? Math.max(v, 0) : v);
            }, 0);
            microCardBanco.textContent = formatDecimalToHHMM(value) + "h";
            microCardBanco.style.color = value > 0 ? "#00c853" : value < 0 ? "#f44336" : "#333";
          } else {
            microCardBanco.textContent = "--";
            microCardBanco.style.color = "#333";
          }
        }
        let tableContainer = document.getElementById("personal-table-container");
        let chartContainer = document.getElementById("personal-chart-container");
        if (!tableContainer || !chartContainer) {
          contentWrapper.innerHTML = "";
          tableContainer = document.createElement("div");
          tableContainer.id = "personal-table-container";
          chartContainer = document.createElement("div");
          chartContainer.id = "personal-chart-container";
          chartContainer.style.cssText = "min-height:500px;";
          contentWrapper.append(tableContainer, chartContainer);
        }
        createPersonalGraphicTable(tableContainer, employeeData[0], monthsData);
        if (!window._personalChart) {
          createPersonalGraphicChart(chartContainer, monthsData);
        } else {
          drawPersonalChart(document.getElementById("personal-chart-canvas"), monthsData);
        }
        const chartTitle = document.getElementById("personal-chart-title");
        if (chartTitle) chartTitle.textContent = isAll ? "Gráfico Geral" : "Gráfico Pessoal";
        contentWrapper.dataset.loaded = "true";
      } catch (error) {
        console.error("Erro ao carregar dados do gráfico:", error);
        const contentWrapper = document.getElementById("personal-graphic-content");
        if (contentWrapper) {
          contentWrapper.style.display = "block";
          contentWrapper.textContent = error.message || "Erro ao carregar dados.";
        }
        if (typeof showPopup === "function") showPopup("popup-danger", error.message || "Erro ao carregar dados.");
      }
    }
    function createPersonalGraphicTable(container, employee, monthsData) {
      let table = container.querySelector("table");
      let tbody;
      if (!table) {
        table = document.createElement("table");
        table.style.cssText = `border-collapse:collapse; font-family:'Segoe UI',sans-serif; font-size:13px;`;
        const tableWrap = document.createElement("div");
        tableWrap.style.cssText = `display:inline-block; border:1px solid #cfcfcf; border-radius:8px; overflow:hidden; box-shadow:0 2px 12px rgba(0,0,0,0.08);`;
        const colgroup = document.createElement("colgroup");
        const widths = ["150px", "80px", "80px", "80px", "75px", "75px", "75px", "75px", "75px"];
        widths.forEach(width => {
          const col = document.createElement("col");
          col.style.width = width;
          colgroup.appendChild(col);
        });
        table.appendChild(colgroup);
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");
        const headers = [{label: "Meses<br>(Carga Obrigatória)", bg: "#f0f0f0", color: "#333"}, {label: "Carga<br>Mensal", bg: "#ffdd00", color: "#333"}, {label: "Horas<br>Extra", bg: "#ff6600", color: "#fff"}, {label: "Total<br>Acumulado", bg: "#00c07f", color: "#fff"},
                         {label: "Dias de<br>Férias", bg: "#0099ff", color: "#fff"}, {label: "Formação", bg: "#888888", color: "#fff"}, {label: "Baixa<br>Médica", bg: "#e02020", color: "#fff"}, {label: "Falta<br>Justificada", bg: "#aa0000", color: "#fff"},
                         {label: "Falta<br>Injustificada", bg: "#ffcc00", color: "#333"}];
        headers.forEach(header => {
          const th = document.createElement("th");
          th.innerHTML = header.label;
          th.style.cssText = `background:${header.bg}; color:${header.color}; padding:3px 8px; text-align:center; font-weight:700; font-size:12px; letter-spacing:0.3px; border-bottom:2px solid rgba(0,0,0,0.1); border-right:1px solid #e0e0e0;`;
          headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);
        tbody = document.createElement("tbody");
        for (let i = 0; i < 15; i++) {
          const row = document.createElement("tr");
          if (i < 12) {
            const originalBackground = i % 2 === 0 ? "#ffffff" : "#f8f9fa";
            row.style.cssText = `background:${originalBackground}; transition:background 0.15s;`;
            row.addEventListener("mouseover", () => {row.style.background = "#e8f4ff";});
            row.addEventListener("mouseout", () => {row.style.background = originalBackground;});
          }
          for (let j = 0; j < 9; j++) {
            const td = document.createElement("td");
            if (i < 12) {
              td.style.cssText = `border-bottom:1px solid #eee; ${j < 8 ? "border-right:1px solid #e0e0e0;" : ""} padding:5px; text-align:center; color:#333;`;
              if (j === 0) {
                td.style.textAlign = "left";
                td.style.fontWeight = "600";
                td.style.color = "#444";
                td.style.paddingLeft = "12px";
              }
            } else {
              td.style.cssText = `padding:6px 8px; text-align:center; font-weight:700; font-size:13px; background:#f0f0f0; color:#222 !important; border-top:2px solid rgba(0,0,0,0.1); ${j < 8 ? "border-right:1px solid #e0e0e0;" : ""}`;
              if (j === 0) {
                td.style.textAlign = "left";
                td.style.paddingLeft = "12px";
              }
            }
            row.appendChild(td);
          }
          tbody.appendChild(row);
        }
        table.appendChild(tbody);
        table.appendChild(tbody);
        tableWrap.appendChild(table);
        container.appendChild(tableWrap);
      } else {
        tbody = table.querySelector("tbody");
      }
      monthsData.forEach((data, index) => {
        const row = tbody.rows[index];
        const hasData = data.accumulatedHours !== null;
        const values = [
          `${data.name} (${data.mandatoryHours} h)`,
          hasData ? formatHoursIndividual(data.monthlyHours) : "-",
          hasData || data.extraHours ? formatHoursIndividual(data.extraHours) : "-",
          formatHoursIndividual(data.accumulatedHours),
          data.holidays, data.training, data.sick, data.justifiedAbsences, data.unjustifiedAbsences
        ];
        values.forEach((value, cellIndex) => {
          const td = row.cells[cellIndex];
          td.textContent = value ?? "";
          td.style.fontWeight = cellIndex === 0 ? "600" : "400";
          td.style.color = cellIndex === 0 ? "#444" : "#333";
          if (cellIndex >= 4 && parseInt(value, 10) > 0) {
            td.style.fontWeight = "700";
            td.style.color = "#383352";
          }
        });
      });
      const totalsData = calculateTotals(monthsData);
      function updateSummaryRow(row, title, data, bgColor, textColor) {
        const values = [`${title} (${data.mandatory} h)`, formatHoursIndividual(data.monthly), formatHoursIndividual(data.extra), formatHoursIndividual(data.accumulated), data.holidays, data.training, data.sick, data.justified, data.unjustified];
        values.forEach((value, index) => {
          const td = row.cells[index];
          td.textContent = value ?? "";
          td.style.background = index === 0 ? bgColor : "#f0f0f0";
          td.style.color = index === 0 ? `${textColor || "#222"}` : "#222";
          td.style.fontWeight = "700";
        });
      }
      updateSummaryRow(tbody.rows[12], "1º Semestre", totalsData.semester1, "#c8e6ff", "#1a5276");
      updateSummaryRow(tbody.rows[13], "2º Semestre", totalsData.semester2, "#c8e6ff", "#1a5276");
      updateSummaryRow(tbody.rows[14], "Total Anual", totalsData.year, "#1a5276", "#ffffff");
    }
    function createPersonalGraphicChart(container, monthsData) {
      container.innerHTML = "";
      const chartWrapper = document.createElement("div");
      chartWrapper.style.cssText = `background:#2d2d2d;padding:20px;border-radius:8px; display:flex;flex-direction:column;`;
      const title = document.createElement("div");
      title.id = "personal-chart-title";
      title.textContent = "Gráfico Pessoal";
      title.style.cssText = `color:white;font-size:18px;font-weight:bold; text-align:center;margin-bottom:10px;`;
      const canvasWrapper = document.createElement("div");
      canvasWrapper.style.cssText = "position:relative;height:449px;width:100%;";
      const canvas = document.createElement("canvas");
      canvas.id = "personal-chart-canvas";
      canvasWrapper.appendChild(canvas);
      chartWrapper.append(title, canvasWrapper);
      container.appendChild(chartWrapper);
      drawPersonalChart(canvas, monthsData);
    }
    function drawPersonalChart(canvas, monthsData) {
      const labels = monthsData.map(data => data.name.substring(0, 3));
      const datasets = [{type: "bar", label: "Horas Mensais", data: monthsData.map(data => data.monthlyHours), backgroundColor: "#ffff00", yAxisID: "y", order: 2},
                        {type: "bar", label: "Horas Extra", data: monthsData.map(data => data.extraHours), backgroundColor: "#ff6600", yAxisID: "y", order: 2},
                        {type: "line", label: "Total Acumulado", data: monthsData.map(data => data.accumulatedHours), borderColor: "#00ff99", backgroundColor: "rgba(0,255,153,0.1)", borderWidth: 2,
                         pointRadius: 4,  pointBackgroundColor: "#00ff99", fill: false, tension: 0.3, yAxisID: "y2", order: 1},
                        {type: "bar", label: "Férias (FE)", data: monthsData.map(data => data.holidays), backgroundColor: "#0099ff", yAxisID: "y", order: 2},
                        {type: "bar", label: "Formação (FOR)", data: monthsData.map(data => data.training), backgroundColor: "#999999", yAxisID: "y", order: 2},
                        {type: "bar", label: "Baixa (BX)", data: monthsData.map(data => data.sick), backgroundColor: "#ff0000", yAxisID: "y", order: 2},
                        {type: "bar", label: "Falta Just. (FJ)", data: monthsData.map(data => data.justifiedAbsences), backgroundColor: "#cc0000", yAxisID: "y", order: 2},
                        {type: "bar", label: "Falta Injust. (FI)", data: monthsData.map(data => data.unjustifiedAbsences), backgroundColor: "#ffcc00", yAxisID: "y", order: 2}
                       ];
      if (window._personalChart) {
        const chart = window._personalChart;
        chart.data.labels = labels;
        datasets.forEach((dataset, index) => {chart.data.datasets[index].data = dataset.data;});
        chart.update("none");
        return;
      }
      window._personalChart = new Chart(canvas, {
        data: {labels, datasets},
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {mode: "index", intersect: false},
          plugins: {
            legend: {labels: {color: "#ffffff", font: {size: 11}}},
            tooltip: {mode: "index", intersect: false}
          },
          scales: {
            x: {
              ticks: {color: "#cccccc"},
              grid: {color: "rgba(255,255,255,0.1)"}
            },
            y: {
              position: "left",
              title: {display: true, text: "Horas", color: "#cccccc"},
              ticks: {color: "#cccccc"},
              grid: {color: "rgba(255,255,255,0.1)"}
            },
            y2: {
              position: "right",
              title: {display: true, text: "Acumulado", color: "#00ff99"},
              ticks: {color: "#00ff99"},
              grid: {drawOnChartArea: false}
            }
          }
        }
      });
    }
    function calculateTotals(monthsData) {
      const lastAcum = arr => {
        for (let i = arr.length - 1; i >= 0; i--) if (arr[i].accumulatedHours !== null) return arr[i].accumulatedHours;
        return null;
      };
      const build = (arr, accumulated) => {
        const sum = key => arr.reduce((acc, m) => acc + (Number(m[key]) || 0), 0);
        return {
          mandatory: arr.reduce((acc, m) => acc + m.mandatoryHours, 0),
          monthly: sum("monthlyHours"), extra: sum("extraHours"), accumulated,
          holidays: sum("holidays"), training: sum("training"), sick: sum("sick"),
          justified: sum("justifiedAbsences"), unjustified: sum("unjustifiedAbsences")
        };
      };
      const s1 = monthsData.slice(0, 6), s2 = monthsData.slice(6, 12);
      const acc1 = lastAcum(s1), acc2 = lastAcum(s2);
      return {
        semester1: build(s1, acc1 ?? 0),
        semester2: build(s2, acc2 === null ? 0 : acc2 - (acc1 ?? 0)),
        year: build(monthsData, lastAcum(monthsData) ?? 0)
      };
    }
    function formatHoursIndividual(value) {
      if (value === null || value === undefined) return "-";
      return formatDecimalToHHMM(parseFloat(value) || 0);
    }
    document.querySelectorAll(".sidebar-submenu-button").forEach(button => {
      button.addEventListener("click", () => {
        if (button.dataset.access === "Registos Individuais") {
          createEmployeePersonalGraphic();
        }
      });
    });
    /* ================================
    FASE 05 - EMPLOYEE HOLIDAY MANAGEMENT
    =============================== */
    /* ================================ CREATE EMPLOYEE VACATIONS MANAGER =============================== */
    let employeesForHolidays = [];
    async function loadEmployeesForHolidays() {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        /* só funcionários ativos: sem data de saída, ou com saída de hoje em diante */
        const today = new Date().toLocaleDateString('sv-SE');
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name,team,function&corp_oper_nr=eq.${corpOperNr}&or=(exit_date.is.null,exit_date.gte.${today})&order=n_int`, {
            headers: getSupabaseHeaders()
          }
        );
        if (!response.ok) throw new Error("Erro ao carregar funcionários");
        const employees = await response.json();
        employeesForHolidays = employees;
        const select = document.getElementById("holiday-employee-select");
        if (!select) return;
        select.innerHTML = '<option value="">-- Selecionar --</option>';
        employees.forEach(emp => {
          const option = document.createElement("option");
          option.value = emp.n_int;
          option.textContent = emp.abv_name;
          select.appendChild(option);
        });
      } catch (error) {
        console.error("Error loading employees:", error);
        if (typeof showPopup === "function") showPopup('popup-danger', "Erro ao carregar funcionários");
      }
    }
    function getEasterDateForHolidays(year) {
      const a = year % 19;
      const b = Math.floor(year / 100);
      const c = year % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31);
      const day = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(year, month - 1, day);
    }
    function getPortugalHolidaysForVacations(year) {
      const holidays = [];
      const fixedHolidays = [{month: 1, day: 1, name: "Ano Novo"}, {month: 4, day: 25, name: "Dia da Liberdade"}, {month: 5, day: 1, name: "Dia do Trabalhador"},
                             {month: 6, day: 10, name: "Dia de Portugal"}, {month: 8, day: 15, name: "Assunção de Nossa Senhora"},
                             {month: 10, day: 5, name: "Implantação da República"}, {month: 11, day: 1, name: "Dia de Todos os Santos"}, {month: 12, day: 1, name: "Restauração da Independência"},
                             {month: 12, day: 8, name: "Imaculada Conceição"}, {month: 12, day: 25, name: "Natal"}];
      const munVac = rhMunicipalHoliday();
      if (munVac) fixedHolidays.push(munVac);
      fixedHolidays.forEach(h => {
        holidays.push({ month: h.month, day: h.day, name: h.name, optional: false });
      });
      const easter = getEasterDateForHolidays(year);
      const goodFriday = new Date(easter);
      goodFriday.setDate(easter.getDate() - 2);
      holidays.push({month: goodFriday.getMonth() + 1, day: goodFriday.getDate(), name: "Sexta-feira Santa", optional: false});
      const corpusChristi = new Date(easter);
      corpusChristi.setDate(easter.getDate() + 60);
      holidays.push({month: corpusChristi.getMonth() + 1, day: corpusChristi.getDate(), name: "Corpo de Deus", optional: false});
      return holidays;
    }
    function createHolidayManagement() {
      const cardBody = document.querySelector("#vacation-scheduling .major-card-body");
      if (!cardBody) return;
      cardBody.innerHTML = "";      
      cardBody.style.cssText = `display: flex; flex-direction: column; gap: 5px; padding: 16px 20px 20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;`;      
      const titleSection = document.createElement("div");
      titleSection.style.cssText = `display: flex; align-items: center; margin-bottom: 10px; gap: 8px; font-size: 16px; font-weight: 800; color: #1e293b;`;
      titleSection.innerHTML = `<span style="background: #c62828; color: #fff; padding: 2px 7px; border-radius: 5px; font-size: 10px;">RH</span> MARCAÇÃO DE FÉRIAS`;      
      const selectorSection = document.createElement("div");
      selectorSection.style.cssText = `display: flex; align-items: center; gap: 15px; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);`;      
      const label = document.createElement("label");
      label.textContent = "Selecionar Funcionário:";
      label.style.cssText = "font-weight: bold; font-size: 14px;";      
      const select = document.createElement("select");
      select.id = "holiday-employee-select";
      select.style.cssText = `padding: 8px 12px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px; min-width: 250px; cursor: pointer;`;      
      const yearLabel = document.createElement("label");
      yearLabel.textContent = "Ano:";
      yearLabel.style.cssText = "font-weight: bold; font-size: 14px; margin-left: 20px;";      
      const yearSelect = document.createElement("select");
      yearSelect.id = "holiday-year-select";
      yearSelect.style.cssText = `padding: 8px 12px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px; cursor: pointer;`;      
      const currentYear = new Date().getFullYear();
      for (let y = 2026; y <= 2036; y++) {
        const opt = document.createElement("option");
        opt.value = y;
        opt.textContent = y;
        if (y === currentYear) opt.selected = true;
        yearSelect.appendChild(opt);
      }
      selectorSection.append(label, select, yearLabel, yearSelect);      
      const infoSection = document.createElement("div");
      infoSection.id = "holiday-info-section";
      infoSection.style.cssText = `display: none; grid-template-columns: repeat(4, 1fr); gap: 15px; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);`;      
      const createInfoCard = (id, label, icon, color, labelId = "") => {
        const card = document.createElement("div");
        card.style.cssText = `background: linear-gradient(135deg, ${color}22 0%, ${color}11 100%); border: 2px solid ${color}; border-radius: 8px; padding: 15px; text-align: center;`;
        card.innerHTML = `
          <div ${labelId ? `id="${labelId}"` : ""} style="color: ${color} !important; font-size: 12px; font-weight: 600; margin-bottom: 8px;">
            ${icon} ${label}
          </div>
          <div id="${id}" style="color: #333; font-size: 24px; font-weight: bold;">---</div>
        `;
        return card;
      };
      const initialPrevYear = parseInt(yearSelect.value) - 1;
      infoSection.appendChild(createInfoCard("holiday-remaining-prev-days", `Dias Remanescentes (${initialPrevYear})`, '<i class="fa-solid fa-clock-rotate-left"></i>', "#9c27b0", "holiday-remaining-prev-days-label"));
      infoSection.appendChild(createInfoCard("holiday-total-days", "Total de Férias", '<i class="fa-solid fa-calendar-days"></i>', "#2196f3"));
      infoSection.appendChild(createInfoCard("holiday-used-days", "Dias Usados", '<i class="fa-solid fa-circle-check"></i>', "#ff9800"));
      infoSection.appendChild(createInfoCard("holiday-available-days", "Dias Disponíveis", '<i class="fa-solid fa-bullseye"></i>', "#00c853"));
      const periodsSection = document.createElement("div");
      periodsSection.id = "holiday-periods-section";
      periodsSection.style.cssText = `display: none; flex-direction: column; gap: 5px; margin-top: 10px;`;      
      const periodsTitle = document.createElement("h3");
      periodsTitle.style.cssText = `margin: 0; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); font-size: 18px; color: #333; display: flex; justify-content: space-between; align-items: center;`;
      periodsTitle.innerHTML = `<span>Marcar Períodos de Férias</span>`;      
      const cardsWrapper = document.createElement("div");
      cardsWrapper.id = "holiday-cards-wrapper";
      cardsWrapper.style.cssText = `display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 5px;`;      
      periodsSection.appendChild(periodsTitle);
      periodsSection.appendChild(cardsWrapper);      
      for (let i = 1; i <= 3; i++) {
        cardsWrapper.appendChild(createPeriodCard(i));
      }
      const addPeriodBtn = document.createElement("button");
      addPeriodBtn.id = "holiday-add-period-btn";
      addPeriodBtn.innerHTML = '<i class="fa-solid fa-plus" style="margin-right: 6px;"></i>Adicionar Período';
      addPeriodBtn.className = "btn btn-info";
      addPeriodBtn.style.cssText = "padding: 10px 20px; font-size: 13px; font-weight: bold; cursor: pointer; background-color: #2196f3; color: white; border: none; border-radius: 4px;";
      periodsTitle.appendChild(addPeriodBtn);
      addPeriodBtn.addEventListener("click", () => {
        const currentCards = cardsWrapper.querySelectorAll(".holiday-period-card").length;
        if (currentCards < 6) {
          const nextIndex = currentCards + 1;
          const newCard = createPeriodCard(nextIndex);
          cardsWrapper.appendChild(newCard);          
          const start = document.getElementById(`holiday-start-${nextIndex}`);
          const end = document.getElementById(`holiday-end-${nextIndex}`);
          if (start) start.value = "";
          if (end) end.value = "";
          if (nextIndex === 6) {
            addPeriodBtn.disabled = true;
            addPeriodBtn.style.backgroundColor = "#ccc";
            addPeriodBtn.style.cursor = "not-allowed";
            addPeriodBtn.innerHTML = '<i class="fa-solid fa-ban" style="margin-right: 6px; color: #dc3545;"></i>Limite Máximo de 6 Períodos Atingido';
          }
        }
      });      
      const actionsDiv = document.createElement("div");
      actionsDiv.style.cssText = `display: flex; gap: 10px; margin-top: 10px; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);`;      
      const previewBtn = document.createElement("button");
      previewBtn.id = "holiday-preview-btn";
      previewBtn.innerHTML = '<i class="fa-solid fa-eye" style="margin-right: 6px;"></i>Pré-visualizar';
      previewBtn.className = "btn btn-clean";
      previewBtn.style.cssText = `flex: 1; padding: 12px; font-size: 14px; font-weight: bold; cursor: pointer;`;      
      const saveBtn = document.createElement("button");
      saveBtn.id = "holiday-save-btn";
      saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk" style="margin-right: 6px;"></i>Gravar Férias';
      saveBtn.className = "btn btn-add";
      saveBtn.style.cssText = `flex: 1; padding: 12px; font-size: 14px; font-weight: bold; cursor: pointer;`;      
      const pdfBtn = document.createElement("button");
      pdfBtn.id = "holiday-pdf-btn";
      pdfBtn.innerHTML = '<i class="fa-solid fa-file-pdf" style="margin-right: 6px;"></i>Gerar Formulário (PDF)';
      pdfBtn.className = "btn btn-info";
      pdfBtn.style.cssText = `flex: 1; padding: 12px; font-size: 14px; font-weight: bold; cursor: pointer; background-color: #455a64; color: white; border: none; border-radius: 4px;`;      
      actionsDiv.append(previewBtn, saveBtn, pdfBtn);
      periodsSection.appendChild(actionsDiv);      
      const previewSection = document.createElement("div");
      previewSection.id = "holiday-preview-section";
      previewSection.style.cssText = `display: none; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);`;
      periodsSection.appendChild(previewSection);      
      cardBody.append(titleSection, selectorSection, infoSection, periodsSection);      
      setTimeout(() => {
        const currentCards = cardsWrapper.querySelectorAll(".holiday-period-card").length;
        for (let i = 1; i <= currentCards; i++) {
          const start = document.getElementById(`holiday-start-${i}`);
          const end = document.getElementById(`holiday-end-${i}`);
          if (start) start.value = "";
          if (end) end.value = "";
        }
      }, 0);
      loadEmployeesForHolidays();
      select.addEventListener("change", () => {
        if (select.value && yearSelect.value) {
          loadHolidayData(select.value, parseInt(yearSelect.value));
        } else {
          const wrapper = document.getElementById("holiday-cards-wrapper");
          if (wrapper) {
            wrapper.innerHTML = "";
            for (let i = 1; i <= 3; i++) {
              wrapper.appendChild(createPeriodCard(i));
            }
          }
          document.getElementById("holiday-info-section").style.display = "none";
          document.getElementById("holiday-periods-section").style.display = "none";
          const addPeriodBtn = document.getElementById("holiday-add-period-btn");
          if (addPeriodBtn) {
            addPeriodBtn.disabled = false;
            addPeriodBtn.style.backgroundColor = "#2196f3";
            addPeriodBtn.style.cursor = "pointer";
            addPeriodBtn.innerHTML = '<i class="fa-solid fa-plus" style="margin-right: 6px;"></i>Adicionar Período';
          }
        }
      });
      yearSelect.addEventListener("change", () => {
        const remainingLabelEl = document.getElementById("holiday-remaining-prev-days-label");
        if (remainingLabelEl) {
          remainingLabelEl.textContent = `⏮️ Dias Remanescentes (${parseInt(yearSelect.value) - 1})`;
        }
        if (select.value && yearSelect.value) {
          loadHolidayData(select.value, parseInt(yearSelect.value));
        }
      });
      previewBtn.addEventListener("click", previewHolidays);
      saveBtn.addEventListener("click", saveHolidays);
      pdfBtn.addEventListener("click", prepareVacationForm);
    }
    function createPeriodCard(periodNumber) {
      const card = document.createElement("div");
      card.className = "holiday-period-card";
      card.style.cssText = `padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); border-left: 4px solid #2196f3; position: relative;`;
      const title = document.createElement("div");
      title.className = "holiday-card-title";
      title.textContent = `Período ${periodNumber}`;
      title.style.cssText = `font-size: 16px; font-weight: bold; color: #2196f3; margin-bottom: 15px;`;
      card.append(title);
      const removeBtn = document.createElement("button");
      removeBtn.innerHTML = '<i class="fa-solid fa-xmark" style="font-size: 16px; font-weight: bold; color: #dc3545;"></i>';
      removeBtn.title = "Remover este período";
      removeBtn.style.cssText = `position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 14px; cursor: pointer; padding: 5px; line-height: 1;`;
      if (periodNumber <= 3) {
        removeBtn.style.display = "none";
      }
      removeBtn.addEventListener("click", () => {
        const wrapper = document.getElementById("holiday-cards-wrapper");
        if (!wrapper) return;
        card.remove();
        const allCards = wrapper.querySelectorAll(".holiday-period-card");
        allCards.forEach((currentCard, index) => {
          const newIndex = index + 1;
          const titleEl = currentCard.querySelector(".holiday-card-title");
          if (titleEl) titleEl.textContent = `Período ${newIndex}`;
          const startInputEl = currentCard.querySelector("input[id^='holiday-start-']");
          if (startInputEl) {
            startInputEl.id = `holiday-start-${newIndex}`;
          }
          const endInputEl = currentCard.querySelector("input[id^='holiday-end-']");
          if (endInputEl) {
            endInputEl.id = `holiday-end-${newIndex}`;
          }
          const daysDisplayEl = currentCard.querySelector("[id^='holiday-days-']");
          if (daysDisplayEl) {
            daysDisplayEl.id = `holiday-days-${newIndex}`;
          }
          const cardRemoveBtn = currentCard.querySelector("button");
          if (cardRemoveBtn) {
            cardRemoveBtn.style.display = newIndex <= 3 ? "none" : "block";
          }
        });
        const addPeriodBtn = document.getElementById("holiday-add-period-btn");
        if (addPeriodBtn) {
          addPeriodBtn.disabled = false;
          addPeriodBtn.style.backgroundColor = "#2196f3";
          addPeriodBtn.style.cursor = "pointer";
          addPeriodBtn.innerHTML = '<i class="fa-solid fa-plus" style="margin-right: 6px;"></i>Adicionar Período';
        }
      });
      card.append(removeBtn);
      const fieldsContainer = document.createElement("div");
      fieldsContainer.style.cssText = `display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px; align-items: end;`;
      const startGroup = document.createElement("div");
      startGroup.innerHTML = `
        <label style="display: block; font-weight: 600; margin-bottom: 5px; font-size: 13px;">Data Início</label>
        <input type="date" id="holiday-start-${periodNumber}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px;"/>
      `;
      const endGroup = document.createElement("div");
      endGroup.innerHTML = `
        <label style="display: block; font-weight: 600; margin-bottom: 5px; font-size: 13px;">Data</label>
        <input type="date" id="holiday-end-${periodNumber}" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px;"/>
      `;
      const daysInfo = document.createElement("div");
      daysInfo.innerHTML = `
        <label style="display: block; font-weight: 600; margin-bottom: 5px; font-size: 13px;">Dias Úteis</label>
        <div id="holiday-days-${periodNumber}" style="padding: 8px 12px; background: #f0f0f0; border-radius: 4px; font-weight: bold; text-align: center; min-width: 80px;">---</div>
      `;
      fieldsContainer.append(startGroup, endGroup, daysInfo);
      card.append(fieldsContainer);
      const startInput = card.querySelector(`input[id^='holiday-start-']`);
      const endInput = card.querySelector(`input[id^='holiday-end-']`);
      const daysDisplay = card.querySelector(`div[id^='holiday-days-']`);
      const updateDays = () => {
        if (startInput.value && endInput.value) {
          const start = new Date(startInput.value.replace(/-/g, '\/'));
          const end = new Date(endInput.value.replace(/-/g, '\/'));
          if (start <= end) {
            const yearSelect = document.getElementById("holiday-year-select");
            const year = parseInt(yearSelect.value);
            const workingDays = calculateWorkingDaysInPeriod(start, end, year);
            daysDisplay.textContent = `${workingDays} dias`;
            daysDisplay.style.color = workingDays > 0 ? "#00c853" : "#333";
          } else {
            daysDisplay.textContent = "Inválido";
            daysDisplay.style.color = "#f44336";
          }
        } else {
          daysDisplay.textContent = "---";
          daysDisplay.style.color = "#333";
        }
      };
      startInput.addEventListener("change", updateDays);
      endInput.addEventListener("change", updateDays);
      return card;
    }
    async function loadHolidayData(nInt, year) {
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const prevYear = year - 1;
        const remainingLabelEl = document.getElementById("holiday-remaining-prev-days-label");
        if (remainingLabelEl) {
          remainingLabelEl.innerHTML = `<i class="fa-solid fa-clock-rotate-left" style="margin-right: 6px;"></i>Dias Remanescentes (${prevYear})`;
        }
        const employeeResponse = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&n_int=eq.${nInt}`, {
          headers: getSupabaseHeaders()
        });
        if (!employeeResponse.ok) throw new Error("Erro ao obter dados do funcionário");
        const employeeData = await employeeResponse.json();
        let totalBaseDays = 22; 
        let entryYear = null;
        let entryMonth = null;
        let entryDay = null;
        if (employeeData && employeeData.length > 0 && employeeData[0].entry_date) {
          const parts = employeeData[0].entry_date.split('-');
          entryYear = parseInt(parts[0], 10);
          entryMonth = parseInt(parts[1], 10);
          entryDay = parseInt(parts[2], 10);
          if (entryYear === year) {
            let completedMonths = 12 - entryMonth + 1;
            if (entryDay > 11 && completedMonths > 0) {
              completedMonths--;
            }
            totalBaseDays = Math.min(completedMonths * 2, 20);
            if (totalBaseDays < 0) totalBaseDays = 0; 
          }
        }
        let remainingPrevYearDays = 0;
        if (prevYear > 2025) {
          const [shiftsResponse, prevShiftsResponse] = await Promise.all([
            fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&n_int=eq.${nInt}&shift=eq.FE&order=month.asc,day.asc`, {
              headers: getSupabaseHeaders()
            }),
            fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${prevYear}&n_int=eq.${nInt}&shift=eq.FE`, {
              headers: getSupabaseHeaders()
            })
          ]);
          if (!shiftsResponse.ok || !prevShiftsResponse.ok) throw new Error("Erro ao carregar dados do servidor");
          const shifts = await shiftsResponse.json();
          const prevShifts = await prevShiftsResponse.json();
          const prevUsedDays = prevShifts.length;
          let prevYearBase = 22;
          if (entryYear && entryYear === prevYear) {
            let compMonths = 12 - entryMonth + 1;
            if (entryDay > 11 && compMonths > 0) {
              compMonths--;
            }
            prevYearBase = Math.min(compMonths * 2, 20);
          }
          remainingPrevYearDays = Math.max(prevYearBase - prevUsedDays, 0);
          window.currentLoadedShifts = shifts; 
        } else {
          const shiftsResponse = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&n_int=eq.${nInt}&shift=eq.FE&order=month.asc,day.asc`, {
            headers: getSupabaseHeaders()
          });
          if (!shiftsResponse.ok) throw new Error("Erro ao carregar dados do servidor");
          window.currentLoadedShifts = await shiftsResponse.json();
        }
        const shifts = window.currentLoadedShifts;
        const prevDaysEl = document.getElementById("holiday-remaining-prev-days");
        if (prevDaysEl) {
          prevDaysEl.textContent = remainingPrevYearDays;
          prevDaysEl.style.color = remainingPrevYearDays > 0 ? "#9c27b0" : "#333";
        }
        const totalHolidaysWithRemaining = totalBaseDays + remainingPrevYearDays; 
        const usedDays = shifts.length;
        const availableDays = totalHolidaysWithRemaining - usedDays;
        document.getElementById("holiday-total-days").textContent = totalHolidaysWithRemaining;
        document.getElementById("holiday-used-days").textContent = usedDays;        
        const availEl = document.getElementById("holiday-available-days");
        if (availEl) {
          availEl.textContent = availableDays;
          availEl.style.color = availableDays > 0 ? "#00c853" : "#f44336";
        }
        const periods = [];
        if (shifts.length > 0) {
          const dates = shifts.map(s => new Date(year, s.month - 1, s.day, 12, 0, 0));
          let start = dates[0];
          let end = dates[0];
          for (let i = 1; i < dates.length; i++) {
            const currentDate = dates[i];
            if (isNextWorkingDay(end, currentDate, year)) {
              end = currentDate;
            } else {
              periods.push({start, end});
              start = currentDate;
              end = currentDate;
            }
          }
          periods.push({start, end});
        }
        document.getElementById("holiday-info-section").style.display = "grid";
        document.getElementById("holiday-periods-section").style.display = "flex";
        const wrapper = document.getElementById("holiday-cards-wrapper");
        if (wrapper) {
          wrapper.innerHTML = "";
          const totalToShow = Math.min(Math.max(periods.length, 3), 6);
          for (let i = 1; i <= totalToShow; i++) {
            wrapper.appendChild(createPeriodCard(i));
          }
          const addPeriodBtn = document.getElementById("holiday-add-period-btn");
          if (addPeriodBtn) {
            if (totalToShow >= 6) {
              addPeriodBtn.disabled = true;
              addPeriodBtn.style.backgroundColor = "#ccc";
              addPeriodBtn.style.cursor = "not-allowed";
              addPeriodBtn.innerHTML = '<i class="fa-solid fa-ban" style="margin-right: 6px;"></i>Limite Máximo de 6 Períodos Atingido';
            } else {
              addPeriodBtn.disabled = false;
              addPeriodBtn.style.backgroundColor = "#2196f3";
              addPeriodBtn.style.cursor = "pointer";
              addPeriodBtn.innerHTML = '<i class="fa-solid fa-plus" style="margin-right: 6px;"></i>Adicionar Período';
            }
          }
          for (let i = 1; i <= totalToShow; i++) {
            const startInput = document.getElementById(`holiday-start-${i}`);
            const endInput = document.getElementById(`holiday-end-${i}`);
            const daysDisplay = document.getElementById(`holiday-days-${i}`);
            const p = periods[i - 1];
            if (p) {
              startInput.value = p.start.toLocaleDateString('sv-SE');
              endInput.value = p.end.toLocaleDateString('sv-SE');
              const workingDays = calculateWorkingDaysInPeriod(p.start, p.end, year);
              daysDisplay.textContent = `${workingDays} dias`;
              daysDisplay.style.color = "#2196f3";
            } else {
              startInput.value = "";
              endInput.value = "";
              daysDisplay.textContent = "---";
              daysDisplay.style.color = "#333";
            }
          }
        }
        const previewSection = document.getElementById("holiday-preview-section");
        if (previewSection) {
          previewSection.innerHTML = "";
          previewSection.style.display = "none";
        }
      } catch (error) {
        console.error("Error loading holiday data:", error);
        if (typeof showPopup === "function") showPopup('popup-danger', "Erro ao carregar dados de férias");
      }
    }
    function isNextWorkingDay(lastDate, nextDate, year) {
      let checkDate = new Date(lastDate);
      const holidays = getPortugalHolidaysForVacations(year);
      do {
        checkDate.setDate(checkDate.getDate() + 1);
      } while (
        checkDate.getDay() === 0 ||
        checkDate.getDay() === 6 ||
        holidays.some(h => h.month === (checkDate.getMonth() + 1) && h.day === checkDate.getDate())
      );
      return checkDate.getFullYear() === nextDate.getFullYear() && checkDate.getMonth() === nextDate.getMonth() && checkDate.getDate() === nextDate.getDate();
    }
    function calculateWorkingDaysInPeriod(startDate, endDate, year) {
      const holidays = getPortugalHolidaysForVacations(year);
      const holidaysMap = new Map();
      holidays.forEach(h => {
        const key = `${h.month}-${h.day}`;
        holidaysMap.set(key, true);
      });
      let workingDays = 0;
      let current = new Date(startDate);
      while (current <= endDate) {
        const dayOfWeek = current.getDay();
        const month = current.getMonth() + 1;
        const day = current.getDate();
        const key = `${month}-${day}`;
        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
        const isHoliday = holidaysMap.has(key);
        if (!isWeekend && !isHoliday) {
          workingDays++;
        }
        current.setDate(current.getDate() + 1);
      }
      return workingDays;
    }
    function previewHolidays() {
      const select = document.getElementById("holiday-employee-select");
      const yearSelect = document.getElementById("holiday-year-select");
      const availableDaysEl = document.getElementById("holiday-available-days");
      if (!select.value) {
        showPopup && showPopup('popup-danger', "Selecione um funcionário");
        return;
      }
      const year = parseInt(yearSelect.value);
      const availableDays = parseInt(availableDaysEl.textContent);
      const periods = [];
      let totalDaysRequested = 0;
      const totalPeriodCards = document.querySelectorAll("#holiday-cards-wrapper .holiday-period-card").length;
      for (let i = 1; i <= totalPeriodCards; i++) {
        const startInput = document.getElementById(`holiday-start-${i}`);
        const endInput = document.getElementById(`holiday-end-${i}`);
        if (startInput && endInput && startInput.value && endInput.value) {
          const start = new Date(startInput.value.replace(/-/g, '\/'));
          const end = new Date(endInput.value.replace(/-/g, '\/'));
          const days = calculateWorkingDaysInPeriod(start, end, year);
          periods.push({ period: i, start, end, days });
          totalDaysRequested += days;
        }
      }
      if (periods.length === 0) {
        showPopup && showPopup('popup-danger', "Adicione pelo menos um período");
        return;
      }
      if (totalDaysRequested > availableDays) {
        showPopup && showPopup('popup-danger', `Dias marcados (${totalDaysRequested}), dias disponíveis (${availableDays}).`
        );
        return;
      }
      const previewSection = document.getElementById("holiday-preview-section");
      previewSection.style.display = "block";
      let html = '<h4 style="margin: 0 0 15px 0;">Pré-visualização:</h4>';
      html += '<div style="display: flex; flex-direction: column; gap: 10px;">';
      periods.forEach(p => {
        const startStr = p.start.toLocaleDateString('pt-PT');
        const endStr = p.end.toLocaleDateString('pt-PT');
        html += `
          <div style="padding: 10px; background: #f0f0f0; border-radius: 4px; border-left: 3px solid #2196f3;">
            <strong>Período ${p.period}:</strong> ${startStr} a ${endStr}
            <span style="color: #00c853; font-weight: bold;">(${p.days} dias úteis)</span>
          </div>
        `;
      });
      html += '</div>';
      html += `<div style="margin-top: 15px; padding: 10px; background: #e3f2fd; border-radius: 4px; text-align: center;">
        <strong>Total de dias a marcar:</strong> <span style="color: #2196f3; font-size: 18px;">${totalDaysRequested}</span>
      </div>`;
      previewSection.innerHTML = html;
    }
    async function saveHolidays() {
      const select = document.getElementById("holiday-employee-select");
      const yearSelect = document.getElementById("holiday-year-select");
      if (!select.value) {
        if (typeof showPopup === "function") showPopup('popup-danger', "Selecione um funcionário");
        return;
      }
      const nInt = parseInt(select.value);
      const year = parseInt(yearSelect.value);
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const allFERecords = [];
      const totalPeriodCards = document.querySelectorAll("#holiday-cards-wrapper .holiday-period-card").length;
      for (let i = 1; i <= totalPeriodCards; i++) {
        const startInput = document.getElementById(`holiday-start-${i}`);
        const endInput = document.getElementById(`holiday-end-${i}`);
        if (startInput && endInput && startInput.value && endInput.value) {
          const start = new Date(startInput.value.replace(/-/g, '\/'));
          const end = new Date(endInput.value.replace(/-/g, '\/'));
          if (start.getFullYear() !== year || end.getFullYear() !== year) {
            if (typeof showPopup === "function")
              showPopup('popup-danger', `Erro no Período ${i}: As datas devem pertencer ao ano ${year}`);
            return;
          }
          const feRecords = generateFERecords(start, end, nInt, year, corpOperNr);
          allFERecords.push(...feRecords);
        }
      }
      const totalDaysEl = document.getElementById("holiday-total-days");
      const allowedTotalDays = totalDaysEl ? parseInt(totalDaysEl.textContent, 10) : 22;
      if (allFERecords.length > allowedTotalDays) {
        const excess = allFERecords.length;
        const confirmExcess = confirm(
          `⚠️ ATENÇÃO: O plano selecionado tem ${excess} dias úteis.\n\n` +
          `O limite calculado para este cenário é de ${allowedTotalDays} dias (incluindo proporcional de entrada ou remanescentes).\n\n` +
          `Clique em 'OK' para gravar ${excess} dias ou 'Cancelar' para rever.`
        );
        if (!confirmExcess) return;
      }
      try {
        let conflictDays = [];
        const monthsInvolved = [...new Set(allFERecords.map(r => r.month))].join(',');
        const conflictsResponse = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employee_shifts?n_int=eq.${nInt}&year=eq.${year}&month=in.(${monthsInvolved})&shift=neq.FE&corp_oper_nr=eq.${corpOperNr}`, {
            headers: getSupabaseHeaders()
          }
        );
        if (conflictsResponse.ok) {
          const allOtherShifts = await conflictsResponse.json();
          const conflicts = allOtherShifts.filter(shift => allFERecords.some(fe => fe.month === shift.month && fe.day === shift.day));
          if (conflicts.length > 0) {
            const conflictDaysText = conflicts
            .sort((a, b) => a.month - b.month || a.day - b.day)
            .map(c => `${c.day}/${c.month} (${c.shift})`)
            .join(', ');
            const message = `⚠️ ATENÇÃO: Existem turnos marcados nos seguintes dias:\n\n${conflictDaysText}\n\nAs férias irão SUBSTITUIR estes turnos.\n\nDeseja continuar?`;
            if (!confirm(message)) return;
            conflictDays = conflicts.map(c => ({month: c.month, day: c.day}));
          }
        }
        const saveResponse = await fetch(`${SUPABASE_URL}/rest/v1/rpc/replace_employee_vacations`, {
          method: "POST",
          headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
          body: JSON.stringify({p_corp: String(corpOperNr), p_nint: String(nInt), p_year: String(year), p_rows: allFERecords, p_conflicts: conflictDays})
        });
        if (!saveResponse.ok) throw new Error("Erro ao gravar férias: " + await saveResponse.text());
        if (typeof showPopup === "function")
          showPopup('popup-success', `Férias atualizadas com sucesso: ${allFERecords.length} dias.`);
        loadHolidayData(nInt, year);
      } catch (error) {
        console.error("Save error:", error);
        if (typeof showPopup === "function") showPopup('popup-danger', "Erro ao processar a atualização das férias");
      }
    }
    function generateFERecords(startDate, endDate, nInt, year, corpOperNr) {
      const holidays = getPortugalHolidaysForVacations(year);
      const holidaysMap = new Map();
      holidays.forEach(h => holidaysMap.set(`${h.month}-${h.day}`, true));
      const selectedEmployee = employeesForHolidays.find(emp => emp.n_int === nInt);
      if (!selectedEmployee) throw new Error("Funcionário não encontrado");
      const records = [];
      let current = new Date(startDate);
      while (current <= endDate) {
        const dayOfWeek = current.getDay();
        const month = current.getMonth() + 1;
        const day = current.getDate();
        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
        const isHoliday = holidaysMap.has(`${month}-${day}`);
        if (!isWeekend && !isHoliday) {
          records.push({n_int: nInt, abv_name: selectedEmployee.abv_name, team: selectedEmployee.team, function: selectedEmployee.function, year: year,
                        month: month, day: day, shift: "FE", corp_oper_nr: corpOperNr});}
        current.setDate(current.getDate() + 1);
      }
      return records;
    }
    async function prepareVacationForm() {
      const select = document.getElementById("holiday-employee-select");
      const yearSelect = document.getElementById("holiday-year-select");
      if (!select.value) {
        return showPopup('popup-danger', "Selecione um funcionário primeiro.");
      }
      const nInt = select.value;
      const employeeName = select.options[select.selectedIndex].text;
      const year = parseInt(yearSelect.value);
      const periods = [];
      for (let i = 1; i <= 6; i++) {   /* até 6 períodos (o formulário tem 6 linhas) */
        const startVal = document.getElementById(`holiday-start-${i}`)?.value;
        const endVal = document.getElementById(`holiday-end-${i}`)?.value;
        if (startVal && endVal) {
          const startDate = new Date(startVal.replace(/-/g, '/'));
          const endDate = new Date(endVal.replace(/-/g, '/'));
          const days = calculateWorkingDaysInPeriod(startDate, endDate, year);
          periods.push({
            start: {day: startDate.getDate(), month: startDate.getMonth() + 1, year: startDate.getFullYear()},
            end: {day: endDate.getDate(), month: endDate.getMonth() + 1, year: endDate.getFullYear()},
            days
          });
        }
      }
      if (periods.length === 0) {
        return showPopup('popup-danger', "Preencha pelo menos um período de férias.");
      }
      try {
        if (typeof showPopup === "function") {
          showLoadingPopup(`A gerar formulário de marcação de férias de ${employeeName}.`);
        }
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({mode: "vacation_form", employeeName, nInt, periods, ...(await getDocCorp())})
        });
        if (!response.ok) throw new Error("Erro ao gerar PDF");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Formulario_Ferias_${employeeName.replace(/\s+/g, '_')}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Formulário de marcação de férias de ${employeeName}, gerado com sucesso!`);
        }, 400);
      } catch (error) {
        console.error(error);
        hideLoadingPopup();
        showPopup('popup-danger', "Falha ao gerar o formulário em PDF.");
      }
    }    
    function getIntervalInMonth(startDate, endDate, month, year) {
      const firstDayOfMonth = new Date(year, month - 1, 1);
      const lastDayOfMonth = new Date(year, month, 0);
      if (endDate < firstDayOfMonth || startDate > lastDayOfMonth) return null;
      const start = new Date(Math.max(startDate, firstDayOfMonth));
      const end = new Date(Math.min(endDate, lastDayOfMonth));
      const pad = (n) => n.toString().padStart(2, '0');
      return `${pad(start.getDate())} a ${pad(end.getDate())}`;
    }
    async function createGlobalHolidayMap() {
      const cardBody = document.querySelector("#vacation-scheduling-map .major-card-body");
      if (!cardBody) return;
      if (!document.getElementById("map-core-css")) {
        const s = document.createElement("style");
        s.id = "map-core-css";
        s.innerHTML = `
          .m-wrapper {font-family: 'Inter', sans-serif; color: #1e293b;}
          .m-title {font-size: 16px; font-weight: 800; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;}
          .m-badge-rh {background: #1e293b; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 10px;}
          .m-container {max-height: 580px; overflow: auto; border: 1px solid #cbd5e1; border-radius: 6px; position: relative; scrollbar-width: none; -ms-overflow-style: none;}
          .m-container::-webkit-scrollbar { display: none; }
          .m-table {width: 100%; border-collapse: separate; border-spacing: 0; font-size: 10.5px; table-layout: fixed;}
          .m-table th {position: sticky; top: 0; z-index: 10; background: #f8fafc; border-bottom: 2px solid #94a3b8; border-right: 1px solid #cbd5e1; padding: 8px 2px; text-align: center;}
          .m-table th:first-child, .m-table td:first-child {position: sticky; left: 0; width: 150px; z-index: 11; background: #f1f5f9; border-right: 2px solid #cbd5e1; text-align: left; padding-left: 10px;}
          .m-table th:first-child {z-index: 12;}
          .m-table td {border-bottom: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; padding: 4px; text-align: center; vertical-align: middle; height: 30px;}
          .m-no-holiday {color: #cbd5e1; transition: color 0.2s;}
          .m-holiday {background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; border-radius: 4px; font-weight: 700; font-size: 9px; padding: 3px; line-height: 1.2;}
          .m-total {font-weight: 800; background: #475569 !important; color: #fff !important; width: 50px; transition: all 0.2s;}
          .m-footer {display: flex; justify-content: flex-end; margin-top: 10px; gap: 8px;}
          .m-btn {background: #1e293b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px;}
          .m-btn:hover {background: #334155;}
          .m-btn-secondary {background: #64748b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px;}
          .m-btn-secondary:hover {background: #475569;}
          .holiday-row:hover td {background-color: #f1f5f9 !important;}
          .holiday-row:hover .m-no-holiday {color: #64748b !important;}
          .holiday-row:hover td strong {color: #000;}
          .holiday-row:hover .m-total {background: #334155 !important; color: #fbbf24 !important;}
          .p-year-select {padding: 4px 8px; border-radius: 4px; border: 1px solid #cbd5e1; font-weight: 400; outline: none;}
        `;
        document.head.appendChild(s);
      }
      if (!document.getElementById("holiday-table-body")) {
        const defaultYear = new Date().getFullYear();
        let yearOptions = "";
        for (let y = 2026; y <= 2036; y++) {
          yearOptions += `<option value="${y}" ${y === defaultYear ? 'selected' : ''}>${y}</option>`;
        }
        cardBody.innerHTML = `
          <div class="m-wrapper">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <div class="m-title" id="holiday-map-title" style="margin:0;"><span class="m-badge-rh">RH</span> MAPA DE FÉRIAS ${defaultYear}</div>
              <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700;">
                <span>Ano:</span>
                <select id="global-year-filter" class="p-year-select" onchange="loadGlobalHolidayData()">${yearOptions}</select>
              </div>
            </div>
            <div class="m-container">
              <table class="m-table">
                <thead>
                  <tr>
                    <th>FUNCIONÁRIO</th>
                    ${["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"].map(m => `<th style="width:70px;">${m.toUpperCase()}</th>`).join('')}
                    <th class="m-total">DIAS</th>
                  </tr>
                </thead>
                <tbody id="holiday-table-body">
                  <tr><td colspan="14" style="padding:40px; text-align:center;">⌛ A carregar mapa de férias...</td></tr>
                </tbody>
              </table>
            </div>
            <div class="m-footer">
              <button class="m-btn-secondary" onclick="consultDiscrepancies()"><i class="fa-solid fa-magnifying-glass" style="margin-right: 6px;"></i>Consultar Anomalias</button>
              <button class="m-btn" onclick="exportGlobalHolidayMap()"><i class="fa-solid fa-file-pdf" style="margin-right: 6px;"></i>Emitir Mapa</button>
            </div>
          </div>
        `;
      }
      loadGlobalHolidayData();
    }
    async function loadGlobalHolidayData() {
      const filterElem = document.getElementById("global-year-filter");
      const year = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const tableBody = document.getElementById("holiday-table-body");
      const titleElem = document.getElementById("holiday-map-title");
      if (titleElem) titleElem.innerHTML = `<span class="m-badge-rh">RH</span> MAPA DE FÉRIAS ${year}`;
      tableBody.innerHTML = `<tr><td colspan="14" style="padding:40px; text-align:center;">⌛ A carregar dados de ${year}...</td></tr>`;
      try {
        const [empRes, shiftRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&order=abv_name.asc`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&shift=eq.FE&order=n_int,month,day`, {
            headers: getSupabaseHeaders()
          })
        ]);
        const allEmployees = await empRes.json();
        const allShifts = await shiftRes.json();
        const employees = allEmployees.filter(emp => allShifts.some(s => s.n_int === emp.n_int));
        if (employees.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="14" style="padding:40px; text-align:center; color:#64748b;">Não existem férias marcadas para o ano ${year}.</td></tr>`;
          return;
        }
        let rows = "";
        employees.forEach(emp => {
          const shifts = allShifts.filter(s => s.n_int === emp.n_int);
          let p = [];
          if (shifts.length > 0) {
            shifts.sort((a, b) => (a.month * 100 + a.day) - (b.month * 100 + b.day));
            let start = new Date(year, shifts[0].month - 1, shifts[0].day);
            let end = new Date(year, shifts[0].month - 1, shifts[0].day);
            for (let i = 1; i < shifts.length; i++) {
              let current = new Date(year, shifts[i].month - 1, shifts[i].day);
              if (isNextWorkingDay(end, current, year)) {
                end = current;
              } else {
                p.push({s: new Date(start), e: new Date(end)});
                start = current;
                end = current;
              }
            }
            p.push({s: new Date(start), e: new Date(end)});
          }
          rows += `<tr class="holiday-row"><td><strong>${emp.abv_name}</strong></td>`;
          for (let m = 1; m <= 12; m++) {
            let periodsStartingHere = p.filter(x => (x.s.getMonth() + 1) === m);
            if (periodsStartingHere.length > 0) {
              let maxMonthReached = m;
              periodsStartingHere.forEach(x => {
                const endMonth = x.e.getMonth() + 1;
                if (endMonth > maxMonthReached) maxMonthReached = endMonth;
              });
              const span = (maxMonthReached - m) + 1;
              let allPeriodsInThisBlock = p.filter(x => {
                const startMonth = x.s.getMonth() + 1;
                return (startMonth >= m && startMonth <= maxMonthReached);
              });
              let txt = allPeriodsInThisBlock.map(x => {
                const dS = x.s.getDate().toString().padStart(2, '0');
                const dE = x.e.getDate().toString().padStart(2, '0');
                return dS === dE ? dS : `${dS} a ${dE}`;
              }).join(' e ');
              rows += `<td colspan="${span}"><div class="m-holiday">${txt}</div></td>`;
              m += (span - 1);
            } else {
              rows += `<td><span class="m-no-holiday">-</span></td>`;
            }
          }
          rows += `<td class="m-total" style="text-align:center">${shifts.length}</td></tr>`;
        });
        tableBody.innerHTML = rows;
      } catch (err) {
        console.error("Erro no Mapa:", err);
        tableBody.innerHTML = `<tr><td colspan="14" style="color:red; text-align:center;">Erro: ${err.message}</td></tr>`;
      }
    }
    async function exportGlobalHolidayMap() {
      const year = parseInt(document.getElementById("holiday-year-select")?.value || new Date().getFullYear());
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const btn = document.querySelector(".m-btn");
      const originalText = btn.innerHTML;
      showLoadingPopup(`A gerar mapa global de férias para ${year}.`);
      btn.innerHTML = "⌛ A Gerar Mapa...";
      btn.disabled = true;
      const formatDateSafe = (date) => {
        const d = new Date(date);
        return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
      };
      try {
        const [empRes, shiftRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&order=abv_name.asc`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&shift=eq.FE&order=n_int,month,day`, {headers: getSupabaseHeaders()})
        ]);
        const employees = await empRes.json();
        const allShifts = await shiftRes.json();
        const filteredEmployees = employees.filter(emp => allShifts.some(s => s.n_int === emp.n_int));
        const employeesFormatted = filteredEmployees.map(emp => {
          const shifts = allShifts.filter(s => s.n_int === emp.n_int);
          let periods = [];
          if (shifts.length > 0) {
            shifts.sort((a, b) => (a.month * 100 + a.day) - (b.month * 100 + b.day));
            let s = new Date(year, shifts[0].month - 1, shifts[0].day);
            let e = new Date(year, shifts[0].month - 1, shifts[0].day);
            for (let i = 1; i < shifts.length; i++) {
              let c = new Date(year, shifts[i].month - 1, shifts[i].day);
              if (isNextWorkingDay(e, c, year)) {
                e = c;
              } else {
                periods.push({s: formatDateSafe(s), e: formatDateSafe(e)});
                s = c; e = c;
              }
            }
            periods.push({s: formatDateSafe(s), e: formatDateSafe(e)});
          }
          return {name: emp.abv_name, totalDays: shifts.length, periods};
        });
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({mode: "vacation_map", year, employees: employeesFormatted, ...(await getDocCorp())})
        });
        if (!response.ok) throw new Error("Erro na resposta da API");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Mapa_Global_Ferias_${year}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `O mapa global de férias de ${year} foi foi gerado com sucesso.`);
        }, 400);
      } catch (error) {
        console.error("Erro:", error);
        hideLoadingPopup();
        showPopup('popup-danger', "Falha ao gerar o mapa global de férias.");
      } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }
    }
    async function consultDiscrepancies() {
      const year = parseInt(document.getElementById("global-year-filter")?.value || new Date().getFullYear());
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const DAYS_RIGHT = 22;
      let modal = document.getElementById("discrepancy-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "discrepancy-modal";
        modal.style = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;";
        document.body.appendChild(modal);
      }
      modal.style.display = "flex";
      modal.innerHTML = `
        <div style="background:#ffffff; padding:0; border-radius:16px; width:92%; max-width:720px; box-shadow:0 30px 80px rgba(0,0,0,0.35); animation:modalIn .25s ease;
                    overflow:hidden; font-family:system-ui,Segoe UI,Roboto;">
          <div style="padding:18px 22px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; background:linear-gradient(135deg,#3b82f6,#2563eb);
                      color:white;">
          <div style="font-size:16px;font-weight:700;">🔍 Análise de Férias ${year}</div>
          <button onclick="document.getElementById('discrepancy-modal').style.display='none'" style=" border:none; background:rgba(255,255,255,0.15); color:white; width:32px; height:32px;
                           border-radius:8px; cursor:pointer; font-size:18px;">✕</button></div>
          <div style="padding:22px;">
            <div id="disc-content">⌛ A analisar dados...</div>
          </div>
          <div style="padding:16px 22px; border-top:1px solid #e2e8f0; display:flex; justify-content:flex-end; gap:10px; background:#f8fafc;">
            <button id="export-discrepancies-btn" onclick="exportDiscrepancies()" style="padding:8px 16px; border:none; border-radius:8px; background:#3b82f6; color:white; font-weight:600;
            cursor:pointer; transition:0.2s;" onmouseover="this.style.background='#2563eb'" onmouseout="this.style.background='#3b82f6'">📊 Exportar</button>
            <button onclick="document.getElementById('discrepancy-modal').style.display='none'" style=" padding:8px 16px; border:none; border-radius:8px; background:#64748b; color:white;
                             font-weight:600; cursor:pointer;">Fechar</button>
          </div>
        </div>
        <style>
          @keyframes modalIn{from{transform:translateY(30px); opacity:0;} to {transform:translateY(0); opacity:1;}}
        </style>
      `;
      try {
        const [empRes, shiftRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&exit_date=is.null&order=abv_name.asc`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&shift=eq.FE`, {
            headers: getSupabaseHeaders()
          })
        ]);
        const employees = await empRes.json();
        const allShifts = await shiftRes.json();
        const content = document.getElementById("disc-content");
        const data = employees.map(emp => {
          const marked = allShifts.filter(s => s.n_int === emp.n_int).length;
          const missing = DAYS_RIGHT - marked;
          return { ...emp, marked, missing };
        });
        const withDiscrepancies = data.filter(d => d.missing !== 0).sort((a, b) => Math.abs(b.missing) - Math.abs(a.missing));
        const ok = employees.length - withDiscrepancies.length;
        const missing = withDiscrepancies.filter(d => d.missing > 0).length;
        const excess = withDiscrepancies.filter(d => d.missing < 0).length;
        window.discrepancyData = { year, data: withDiscrepancies };
        if (withDiscrepancies.length === 0) {
          content.innerHTML = `
            <div style="padding:40px;background:#f0fdf4;color:#166534;border-radius:8px;text-align:center;font-size:16px;">
              <strong>Excelente!</strong><br>
              Todos os ${employees.length} funcionários ativos têm exatamente 22 dias marcados.
            </div>`;
          return;
        }
        let html = `
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px;">
            <div style="background:#f0fdf4;padding:15px;border-radius:8px;text-align:center;border:2px solid #bbf7d0;">
              <div style="font-size:28px;font-weight:800;color:#166534;">${ok}</div>
              <div style="font-size:11px;color:#166534;margin-top:5px;">COMPLETOS</div>
            </div>
            <div style="background:#fef2f2;padding:15px;border-radius:8px;text-align:center;border:2px solid #fecaca;">
              <div style="font-size:28px;font-weight:800;color:#ef4444;">${missing}</div>
              <div style="font-size:11px;color:#ef4444;margin-top:5px;">⚠️ POR MARCAR</div>
            </div>
            <div style="background:#eff6ff;padding:15px;border-radius:8px;text-align:center;border:2px solid #bfdbfe;">
              <div style="font-size:28px;font-weight:800;color:#3b82f6;">${excess}</div>
              <div style="font-size:11px;color:#3b82f6;margin-top:5px;">➕ EXCESSO</div>
            </div>
            <div style="background:#fafaf9;padding:15px;border-radius:8px;text-align:center;border:2px solid #e7e5e4;">
              <div style="font-size:28px;font-weight:800;color:#44403c;">${employees.length}</div>
              <div style="font-size:11px;color:#44403c;margin-top:5px;">👥 TOTAL</div>
            </div>
          </div>
          <div style="max-height:350px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:8px;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <thead>
                <tr style="background:#f8fafc;position:sticky;top:0;z-index:1;">
                  <th style="padding:12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:600;">Funcionário</th>
                  <th style="padding:12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:600;">Direito</th>
                  <th style="padding:12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:600;">Marcados</th>
                  <th style="padding:12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:600;">Diferença</th>
                  <th style="padding:12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:600;">Estado</th>
                  <th style="padding:12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:600;">Excesso Transitório?</th>
                </tr>
              </thead>
            <tbody>           
         `;
        withDiscrepancies.forEach((emp, i) => {
          const color = emp.missing > 0 ? "#ef4444" : "#3b82f6";
          const bgColor = emp.missing > 0 ? "#fef2f2" : "#eff6ff";
          const icon = emp.missing > 0 ? "⚠️" : "➕";
          const status = emp.missing > 0 ? "Por marcar" : "Excesso";
          html += `
            <tr style="background:${i % 2 === 0 ? '#fff' : '#fafafa'};border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px;font-weight:500;">${emp.abv_name}</td>
              <td style="padding:12px;text-align:center;color:#64748b;">${DAYS_RIGHT}</td>
              <td style="padding:12px;text-align:center;font-weight:600;">${emp.marked}</td>
              <td style="padding:12px;text-align:center;font-weight:700;color:${color};font-size:15px;">
                ${emp.missing > 0 ? '+' : ''}${emp.missing}
              </td>
              <td style="padding:12px;">
                <span style="background:${bgColor};color:${color};padding:4px 10px;border-radius:12px;font-size:11px;font-weight:600;">
                  ${icon} ${status}
                </span>
              </td>
              <td style="padding:12px;text-align:center;">
                <button ${emp.missing >= 0 ? 'disabled' : ''}
                  onclick="this.parentElement.parentElement.setAttribute('data-transitory','sim');this.style.background='#10b981';this.style.color='#fff';
                  this.nextElementSibling.style.background='#f1f5f9';this.nextElementSibling.style.color='#64748b';"
                  style="padding:4px 10px;border:1px solid #e2e8f0;border-radius:6px;font-size:11px;font-weight:600;cursor:${emp.missing < 0 ? 'pointer' : 'not-allowed'};
                  background:#f1f5f9;color:${emp.missing < 0 ? '#64748b' : '#cbd5e1'};margin-right:4px;opacity:${emp.missing < 0 ? '1' : '0.4'};">
                  Sim
                </button>
                <button ${emp.missing >= 0 ? 'disabled' : ''}
                  onclick="this.parentElement.parentElement.setAttribute('data-transitory','nao');this.style.background='#ef4444';this.style.color='#fff';
                  this.previousElementSibling.style.background='#f1f5f9';this.previousElementSibling.style.color='#64748b';"
                  style="padding:4px 10px;border:1px solid #e2e8f0;border-radius:6px;font-size:11px;font-weight:600;cursor:${emp.missing < 0 ? 'pointer' : 'not-allowed'};
                  background:#f1f5f9;color:${emp.missing < 0 ? '#64748b' : '#cbd5e1'};opacity:${emp.missing < 0 ? '1' : '0.4'};">
                  Não
                </button>
              </td>
            </tr>
          `;
        });
        html += `</tbody></table></div>`;
        content.innerHTML = html;
      } catch (error) {
        console.error("Erro:", error);
        document.getElementById("disc-content").innerHTML = `
        <div style="padding:20px;background:#fef2f2;color:#991b1b;border-radius:8px;text-align:center;">
          ❌ Erro ao carregar dados: ${error.message}
        </div>`;
      }
    }
    async function exportDiscrepancies() {
      if (!window.discrepancyData) {
        showPopup('popup-danger', "Nenhum dado para exportar");
        return;
      }      
      const { year, data } = window.discrepancyData;
      const rows = document.querySelectorAll("#discrepancy-modal tbody tr");
      const payload = {mode: "vacation_anomalies", year, rows: data.map((emp, i) => ({
                       abv_name: emp.abv_name, marked: emp.marked, missing: emp.missing, transitory: rows[i]?.getAttribute("data-transitory") || "—" }))};
      const btn = document.getElementById("export-discrepancies-btn");
      if (btn) {
        btn.disabled = true;
        btn.textContent = "⌛ A gerar...";
      }
      showLoadingPopup(`A gerar lista de discrepâncias de férias para ${year}...`);
      try {
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(payload)
        });
        if (!response.ok) {
          const text = await response.text();
          throw new Error(text);
        }
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Discrepancias_Ferias_${year}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Lista de discrepâncias de férias para ${year} gerada com sucesso.`);
        }, 400);    
      } catch (error) {
        hideLoadingPopup();
        console.error("Erro ao gerar PDF de discrepâncias:", error);
        showPopup('popup-danger', `❌ Erro ao gerar PDF: ${error.message}`);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "📊 Exportar";
        }
      }
    }
    async function createPriorityMap() {
      const cardBody = document.querySelector("#priority-scheduling-map .major-card-body");
      if (!cardBody) return;
      if (!document.getElementById("priority-core-css")) {
        const s = document.createElement("style");
        s.id = "priority-core-css";
        s.innerHTML = `
          .p-wrapper {font-family: 'Inter', sans-serif; color: #1e293b;}
          .p-container {max-height: 580px; overflow: auto; border: 1px solid #cbd5e1; border-radius: 6px; position: relative; scrollbar-width: none;}
          .p-container::-webkit-scrollbar {display: none;}
          .p-table {width: 100%; border-collapse: separate; border-spacing: 0; font-size: 10px; table-layout: fixed;}
          .p-table thead tr:first-child th {position: sticky; top: 0; z-index: 100; background: #f8fafc; border-bottom: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; height: 35px;}
          .p-table thead tr.q-header th {position: sticky; top: 35px; z-index: 90; background: #e2e8f0; border-bottom: 2px solid #94a3b8; height: 20px;}
          .p-name-col {position: sticky !important; left: 0; width: 150px; z-index: 80; background: #f1f5f9 !important; border-right: 2px solid #cbd5e1 !important; text-align: left !important;
                       padding-left: 10px !important;}
          .p-score-col {position: sticky !important; right: 0; width: 70px; z-index: 80; background: #475569 !important; color: #fff !important; border-left: 2px solid #cbd5e1 !important;
                        font-weight: 900; font-size: 12px; text-align: center;}
          .priority-row:hover .p-score-col {background: #334155 !important; color: #fbbf24 !important;}
          thead tr:first-child th.p-name-col {z-index: 110; left: 0; top: 0;}
          thead tr.q-header th.p-name-col {z-index: 105; left: 0; top: 35px;}
          thead tr:first-child th.p-score-col {z-index: 110; right: 0; top: 0;}
          thead tr.q-header th.p-score-col {z-index: 105; right: 0; top: 35px;}
          .p-table td {border-bottom: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; padding: 4px; height: 32px; text-align: center; vertical-align: middle;}
          .q-val {color: #94a3b8;}
          .q-has-data {color: #1e293b !important; font-weight: 800 !important; background: #f8fafc;}
          .q1 {border-right: 1px dotted #cbd5e1 !important;}
          .p-badge-rh {background: #1e293b; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 10px;}
          .p-footer {display: flex; justify-content: flex-end; margin-top: 10px; gap: 8px;}
          .p-btn {background: #1e293b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px;}
          .priority-row:hover td {background-color: #f1f5f9 !important;}
          .p-header-flex {display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;}
          .p-title {font-size: 16px; font-weight: 800; display: flex; align-items: center; gap: 8px; margin: 0;}
          .p-filter-box {display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700;}
          .p-year-select {padding: 4px 8px; border-radius: 4px; border: 1px solid #cbd5e1; font-weight: 400; outline: none;}
        `;
        document.head.appendChild(s);
      }
      if (!document.getElementById("priority-table-body")) {
        const defaultYear = new Date().getFullYear();
        const defaultPriorityYear = defaultYear + 1;
        let yearOptions = "";
        for (let y = 2026; y <= 2036; y++) {
          yearOptions += `<option value="${y}" ${y === defaultYear ? 'selected' : ''}>${y}</option>`;
        }
        const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        cardBody.innerHTML = `
          <div class="p-wrapper">
            <div class="p-header-flex">
              <div class="p-title" id="priority-map-title">
                <span class="p-badge-rh">RH</span> PRIORIDADE DE MARCAÇÃO DE FÉRIAS ${defaultPriorityYear}
              </div>
              <div class="p-filter-box">
                <span>Estado:</span>
                <select id="priority-state-filter" class="p-year-select" onchange="loadPriorityData()">
                  <option value="all">Todos</option><option value="active" selected>Ativos</option><option value="inactive">Inativos</option>
                </select>
                <span style="margin-left:10px;">Ano:</span>
                <select id="priority-year-filter" class="p-year-select" onchange="loadPriorityData()">${yearOptions}</select>
              </div>
            </div>
            <div class="p-container">
              <table class="p-table">
                <thead>
                  <tr>
                    <th rowspan="2" class="p-name-col">FUNCIONÁRIO</th>
                    ${meses.map(m => `<th colspan="2" style="width:75px;">${m.toUpperCase()}</th>`).join('')}
                    <th rowspan="2" class="p-score-col">TOTAL</th>
                  </tr>
                  <tr class="q-header">
                    ${Array(12).fill(0).map(() => `<th class="q1">Q1</th><th>Q2</th>`).join('')}
                  </tr>
                </thead>
                <tbody id="priority-table-body">
                  <tr><td colspan="26" style="padding:40px; text-align:center;">⌛ A calcular pontuações de prioridade...</td></tr>
                </tbody>
              </table>
            </div>
            <div class="p-footer">
              <button class="p-btn" onclick="exportPrioritiesMap()"><i class="fa-solid fa-file-pdf" style="margin-right: 6px;"></i>Emitir Mapa</button>
            </div>
          </div>
        `;
      }
      loadPriorityData();
    }
    /* Mapa de Prioridade: filtro Estado (ativo = sem data de saída ou saída de hoje em diante) e ordem do total
       (menos pontos primeiro; empate por nome). Usado na tabela e no Emitir Mapa, para saírem iguais. */
    function priorityStateQuery() {
      const st = document.getElementById("priority-state-filter")?.value || "active";
      const today = new Date().toLocaleDateString('sv-SE');
      if (st === "active") return `&or=(exit_date.is.null,exit_date.gte.${today})`;
      if (st === "inactive") return `&exit_date=lt.${today}`;
      return "";
    }
    function sortPriorityRows(list) {
      return list.sort((a, b) => a.totalScore - b.totalScore || String(a.name).localeCompare(String(b.name), 'pt'));
    }
    async function loadPriorityData() {
      const filterElem = document.getElementById("priority-year-filter");
      const selectedYear = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const priorityYear = selectedYear + 1;
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const tableBody = document.getElementById("priority-table-body");
      const titleElem = document.getElementById("priority-map-title");
      if (titleElem) titleElem.innerHTML = `<span class="p-badge-rh">RH</span> PRIORIDADE DE MARCAÇÃO DE FÉRIAS ${priorityYear}`;
      tableBody.innerHTML = `<tr><td colspan="26" style="padding:40px; text-align:center;">⌛ A calcular pontuações de prioridade para ${priorityYear}...</td></tr>`;
      const weights = RHV_PRIORITY_WEIGHTS;
      try {
        const [empRes, shiftRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&function=neq.SEC&function=neq.COM${priorityStateQuery()}&order=abv_name.asc`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${selectedYear}&shift=eq.FE`, {
            headers: getSupabaseHeaders()
          })
        ]);
        const allEmployees = await empRes.json();
        const allShifts = await shiftRes.json();
        const employeesWithVacation = allEmployees.filter(emp => allShifts.some(s => s.n_int === emp.n_int));
        if (employeesWithVacation.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="26" style="padding:40px; text-align:center; color:#64748b;">Não existem dados de férias em ${selectedYear} para calcular prioridades.</td></tr>`;
          return;
        }
        const computed = employeesWithVacation.map(emp => {
          const empShifts = allShifts.filter(s => s.n_int === emp.n_int);
          let totalScore = 0;
          let fortnightlyHTML = "";
          for (let m = 1; m <= 12; m++) {
            const q1Days = empShifts.filter(s => s.month === m && s.day <= 15).length;
            const q1Score = q1Days * weights[m][0];
            const q2Days = empShifts.filter(s => s.month === m && s.day > 15).length;
            const q2Score = q2Days * weights[m][1];
            totalScore += (q1Score + q2Score);
            fortnightlyHTML += `
              <td class="q1 q-val ${q1Score > 0 ? 'q-has-data' : ''}">${q1Score > 0 ? q1Score : '-'}</td>
              <td class="q-val ${q2Score > 0 ? 'q-has-data' : ''}">${q2Score > 0 ? q2Score : '-'}</td>
            `;
          }
          return {name: emp.abv_name, totalScore, fortnightlyHTML};
        });
        tableBody.innerHTML = sortPriorityRows(computed).map(r => `
            <tr class="priority-row">
              <td class="p-name-col"><strong>${r.name}</strong></td>
              ${r.fortnightlyHTML}
              <td class="p-score-col">${r.totalScore}</td>
            </tr>
          `).join('');
      } catch (err) {
        console.error("Erro na Prioridade:", err);
        tableBody.innerHTML = `<tr><td colspan="26" style="color:red; text-align:center;">Erro: ${err.message}</td></tr>`;
      }
    }
    async function exportPrioritiesMap(event) {
      const selectedYear = parseInt(document.getElementById("priority-year-filter")?.value || new Date().getFullYear());
      const priorityYear = selectedYear + 1;
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const btn = event?.target;
      const originalText = btn ? btn.innerText : "";
      if (btn) {
        btn.innerText = "⌛ A Gerar Mapa...";
        btn.disabled = true;
      }
      const weights = RHV_PRIORITY_WEIGHTS;
      showLoadingPopup(`A gerar mapa de prioridades de férias para ${priorityYear}...`);
      try {
        const [empRes, shiftRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&function=neq.SEC&function=neq.COM${priorityStateQuery()}&order=abv_name.asc`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${selectedYear}&shift=eq.FE`, {headers: getSupabaseHeaders()})
        ]);
        const allEmployees = await empRes.json();
        const allShifts = await shiftRes.json();
        const employeesPayload = allEmployees
        .filter(emp => allShifts.some(s => s.n_int === emp.n_int))
        .map(emp => {
          const empShifts = allShifts.filter(s => s.n_int === emp.n_int);
          let totalScore = 0;
          let scoresArray = [];
          for (let m = 1; m <= 12; m++) {
            const q1Days = empShifts.filter(s => s.month === m && s.day <= 15).length;
            const q1Score = q1Days * weights[m][0];
            const q2Days = empShifts.filter(s => s.month === m && s.day > 15).length;
            const q2Score = q2Days * weights[m][1];
            scoresArray.push(q1Score, q2Score);
            totalScore += (q1Score + q2Score);
          }
          return {name: emp.abv_name, scores: scoresArray, totalScore};
        });
        sortPriorityRows(employeesPayload);
        if (employeesPayload.length === 0) {
          hideLoadingPopup();
          showPopup('popup-danger', "Não existem dados para exportar.");
          return;
        }
        const response = await fetch('https://cb360-online.vercel.app/api/employees_convert_and_send', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({mode: "vacation_priority", priorityYear, employees: employeesPayload})
        });
        if (!response.ok) throw new Error("Erro na resposta da API");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Prioridades_Ferias_${priorityYear}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Mapa de prioridades de férias para ${priorityYear} gerado com sucesso.`);
        }, 400);
      } catch (err) {
        hideLoadingPopup();
        console.error("Erro ao exportar:", err);
        showPopup('popup-danger', "Erro ao gerar o PDF. Verifica a consola.");
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerText = originalText;
        }
      }
    }
    document.querySelectorAll(".sidebar-sub-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const access = btn.dataset.access;
        const pageId = btn.dataset.page;
        if (access === "Marcação de Férias") {
          createHolidayManagement();
        }
        else if (access === "Mapa de Férias") {
          createGlobalHolidayMap();
        }
        else if (access === "Mapa de Prioridade") {
          createPriorityMap();
        }
      });
    });
    document.addEventListener('click', async function(e) {
      const btn = e.target.closest('.sidebar-sub-submenu-button');
      if (btn && btn.getAttribute('data-page') === 'page-vacations-request-rh') {
        window.rhvBoardPanel = window.rhvBoardPanel || createVacBoard({
          root: 'rhvBoard',
          type: 'Profissional',
          badgeId: id => `rhv-badge-${id}`,
          setState: (id, state, year, month) => rhvUpdateState(id, state, year, month)
        });
        await window.rhvBoardPanel.load();
      }
    });
    async function rhvUpdateState(id, newState, year, month) {
      try {
        const badge = document.getElementById(`rhv-badge-${id}`);
        const oldState = badge ? badge.textContent.trim() : "";
        if (oldState === newState) return;
        const respPed = await fetch(`${SUPABASE_URL}/rest/v1/ped_vacat?id=eq.${id}`, {
          headers: getSupabaseHeaders()
        });
        const [request] = await respPed.json();
        if (newState === 'Aprovadas') {
          const decision = await rhvCheckTeamLimit(request);
          if (decision === 'cancel') return;
          if (decision === 'reject') {
            newState = 'Recusadas';
            if (oldState === newState) return;
          }
        }
        if (newState === 'Aprovadas' && !(await rhvConfirmConflicts(request))) return;
        const res = await fetch(`${SUPABASE_URL}/rest/v1/ped_vacat?id=eq.${id}`, {
          method: 'PATCH',
          headers: getSupabaseHeaders(),
          body: JSON.stringify({ state: newState })
        });
        if (res.ok) {
          if (newState === 'Aprovadas') {
            await rhvRecordShifts(request);
          } else if (oldState === 'Aprovadas' && newState !== 'Aprovadas') {
            await rhvDeleteShifts(request);
          }
          const RHV_MONTH_NAMES = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
          const monthName = RHV_MONTH_NAMES[parseInt(month) - 1] || month;
          const msgNotif = newState === 'Aprovadas'
            ? `As tuas férias profissionais para ${monthName} de ${year} foram aprovadas! ✅` 
            : newState === 'Recusadas'
            ? `As tuas férias profissionais para ${monthName} de ${year} foram recusadas. ❌`
            : `O teu pedido de férias profissionais para ${monthName} de ${year} foi colocado como: ${newState}.`;
          fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {
            method: 'POST',
            headers: getSupabaseHeaders(),
            body: JSON.stringify({n_int: request.n_int, corp_oper_nr: request.corp_oper_nr, title: "Férias Profissionais", message: msgNotif, is_read: false, created_at: new Date().toISOString()})
          }).catch(e => console.error('Erro notificação:', e));
          try {
            fetch('https://cb-360-app.vercel.app/api/sendPush', {
              method: 'POST',
              headers: cb360PushHeaders(),
              body: JSON.stringify({recipient_nint: Number(request.n_int), tipo: 'aviso', pagina: 'SolVacat', sender_name: "Férias Profissionais", message_text: msgNotif})
            }).catch(e => console.error('Erro Push:', e));
          } catch (e) {
            console.error("Erro no Push de férias:", e);
          }
          if (badge) {
            const cls = getVacatiosStatusClass(newState);
            badge.textContent = newState;
            badge.setAttribute('style', badgeStyle(cls));
          }
          if (oldState === "Em Aprovação") {
            const counterSpan = document.getElementById(`rhv-pending-${year}-${month}`);
            if (counterSpan) {
              let currentVal = parseInt(counterSpan.textContent) || 0;
              if (currentVal > 0) {
                let newVal = currentVal - 1;
                counterSpan.textContent = newVal;
                if (newVal === 0) counterSpan.style.color = '#27ae60';
              }
            }
          }
        } else {
          throw new Error("Falha ao atualizar o estado no servidor.");
        }
      } catch (err) {
        console.error("Erro no fluxo rhvUpdateState:", err);
        showPopup('popup-danger', "Erro ao processar alteração: " + (err.message || err));
      }
    }
    function rhvDays(request) {
      return String(request.day || '').split(',').map(d => parseInt(d.trim(), 10)).filter(d => !isNaN(d));
    }
    function rhvNintVariants(n) {
      const num = String(parseInt(n, 10));
      return [...new Set([String(n).trim(), num, num.padStart(3, '0')])].filter(v => v && v !== 'NaN');
    }
    async function rhvConfirmConflicts(request) {
      const corp = sessionStorage.getItem('currentCorpOperNr');
      const days = rhvDays(request);
      if (!days.length) return true;
      const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?select=day,shift&corp_oper_nr=eq.${corp}&n_int=in.(${rhvNintVariants(request.n_int).map(v => `"${v}"`).join(',')})&year=eq.${request.year}&month=eq.${request.month}&day=in.(${days.join(',')})&shift=neq.FE`, {
        headers: getSupabaseHeaders()
      });
      if (!r.ok) throw new Error("Erro ao verificar a escala dos funcionários.");
      const conflicts = await r.json();
      if (!conflicts.length) return true;
      const txt = conflicts.sort((a, b) => a.day - b.day).map(c => `${c.day}/${request.month} (${c.shift})`).join(', ');
      return confirm(`⚠️ ATENÇÃO: Existem turnos marcados nos seguintes dias:\n\n${txt}\n\nAs férias irão SUBSTITUIR estes turnos.\n\nDeseja continuar?`);
    }
    async function rhvRecordShifts(request) {
      const corp = sessionStorage.getItem('currentCorpOperNr');
      const days = rhvDays(request);
      if (!days.length) return;
      const rEmp = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name,team,function&corp_oper_nr=eq.${corp}&n_int=in.(${rhvNintVariants(request.n_int).map(v => `"${v}"`).join(',')})`, {
        headers: getSupabaseHeaders()
      });
      if (!rEmp.ok) throw new Error("Erro ao ler o funcionário.");
      const [emp] = await rEmp.json();
      if (!emp) throw new Error("Funcionário não encontrado no Cadastro de Funcionários.");
      const resDel = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corp}&n_int=in.(${rhvNintVariants(request.n_int).map(v => `"${v}"`).join(',')})&year=eq.${request.year}&month=eq.${request.month}&day=in.(${days.join(',')})`, {
        method: 'DELETE',
        headers: getSupabaseHeaders()
      });
      if (!resDel.ok) throw new Error("Erro ao limpar os dias na escala dos funcionários: " + await resDel.text());
      const rows = days.map(day => ({n_int: emp.n_int, abv_name: emp.abv_name, team: emp.team, function: emp.function, year: request.year, month: request.month, day, shift: "FE", corp_oper_nr: corp}));
      const resIns = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts`, {
        method: 'POST',
        headers: {...getSupabaseHeaders(), "Content-Type": "application/json"},
        body: JSON.stringify(rows)
      });
      if (!resIns.ok) throw new Error("Erro ao gravar as férias na escala dos funcionários: " + await resIns.text());
    }
    async function rhvDeleteShifts(request) {
      const corp = sessionStorage.getItem('currentCorpOperNr');
      const days = rhvDays(request);
      if (!days.length) return;
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corp}&n_int=in.(${rhvNintVariants(request.n_int).map(v => `"${v}"`).join(',')})&year=eq.${request.year}&month=eq.${request.month}&day=in.(${days.join(',')})&shift=eq.FE`, {
        method: 'DELETE',
        headers: getSupabaseHeaders()
      });
      if (!res.ok) throw new Error("Erro ao retirar as férias da escala dos funcionários: " + await res.text());
    }
    /* pedidos de férias: o grupo de cada equipa, o nome e o máximo em simultâneo vêm da Configuração de Turnos (por corporação) */
    function rhvTeamType(team) {
      const g = EMP_GROUPS.length ? getGroupByTeam(team) : null;
      return g ? g.code : null;
    }
    function rhvGroupLabel(group) {
      const g = EMP_GROUPS.find(x => x.code === group);
      return g ? g.title : group;
    }
    function rhvTeamGroup(team) { return rhvTeamType(team); }
    function rhvMax(group) {
      const g = EMP_GROUPS.find(x => x.code === group);
      const v = Number(g && g.vacation_max);
      return v > 0 ? v : Infinity;
    }
    const RHV_PRIORITY_WEIGHTS = {1: [1, 1], 2: [1, 1], 3: [1, 1], 4: [1, 1], 5: [4, 4], 6: [4, 8], 7: [12, 12], 8: [12, 12], 9: [12, 8], 10: [4, 4], 11: [1, 1], 12: [2, 8]};
    const rhvKey = n => String(parseInt(n, 10));
    async function rhvPriorityScores(corp, year) {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?select=n_int,month,day&corp_oper_nr=eq.${corp}&year=eq.${year}&shift=eq.FE`, {headers: getSupabaseHeaders()});
      if (!r.ok) return null;
      const map = new Map();
      (await r.json()).forEach(x => {
        const w = RHV_PRIORITY_WEIGHTS[Number(x.month)];
        if (!w) return;
        const k = rhvKey(x.n_int);
        map.set(k, (map.get(k) || 0) + (Number(x.day) <= 15 ? w[0] : w[1]));
      });
      return map;
    }
    async function rhvCheckTeamLimit(request) {
      const corp = sessionStorage.getItem('currentCorpOperNr');
      const days = rhvDays(request);
      if (!days.length) return 'ok';
      const year = Number(request.year), month = Number(request.month);
      const mine = rhvNintVariants(request.n_int);
      const myKey = rhvKey(request.n_int);
      const rEmp = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name,team&corp_oper_nr=eq.${corp}&n_int=in.(${mine.map(v => `"${v}"`).join(',')})`, {
        headers: getSupabaseHeaders()
      });
      if (!rEmp.ok) throw new Error("Erro ao ler a equipa do funcionário.");
      const [emp] = await rEmp.json();
      try { await loadEmployeeGroups(); } catch (e) { console.warn("Férias: grupos não carregados:", e.message); }
      const type = rhvTeamType(emp && emp.team);
      if (!type) return 'ok';
      const group = rhvTeamGroup(emp && emp.team);
      const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?select=n_int,abv_name,team,day&corp_oper_nr=eq.${corp}&year=eq.${year}&month=eq.${month}&shift=eq.FE`, {
        headers: getSupabaseHeaders()
      });
      if (!r.ok) throw new Error("Erro ao verificar as férias da equipa.");
      const approved = new Map();
      (await r.json()).filter(x => rhvKey(x.n_int) !== myKey && rhvTeamGroup(x.team) === group).forEach(x => {
        const k = rhvKey(x.n_int);
        if (!approved.has(k)) approved.set(k, {n: x.n_int, name: x.abv_name || '', days: new Set()});
        approved.get(k).days.add(Number(x.day));
      });
      const reqSet = new Set(days);
      const byDay = {};
      approved.forEach((p, k) => p.days.forEach(d => { if (reqSet.has(d)) (byDay[d] = byDay[d] || new Set()).add(k); }));
      const full = Object.keys(byDay).map(Number).filter(d => byDay[d].size >= rhvMax(type)).sort((a, b) => a - b);
      const pending = new Map();
      try {
        const rp = await fetch(`${SUPABASE_URL}/rest/v1/ped_vacat?select=id,n_int,day&corp_oper_nr=eq.${corp}&vacation_type=eq.Profissional&year=eq.${year}&month=eq.${month}&state=eq.${encodeURIComponent('Em Aprovação')}&id=neq.${request.id}`, {headers: getSupabaseHeaders()});
        const reqs = rp.ok ? (await rp.json()).filter(x => rhvKey(x.n_int) !== myKey && rhvDays(x).some(d => reqSet.has(d))) : [];
        if (reqs.length) {
          const vars = [...new Set(reqs.flatMap(x => rhvNintVariants(x.n_int)))];
          const re = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees?select=n_int,abv_name,team&corp_oper_nr=eq.${corp}&n_int=in.(${vars.map(v => `"${v}"`).join(',')})`, {headers: getSupabaseHeaders()});
          const emps = re.ok ? await re.json() : [];
          reqs.forEach(x => {
            const e = emps.find(y => rhvKey(y.n_int) === rhvKey(x.n_int));
            if (!e || rhvTeamGroup(e.team) !== group) return;
            pending.set(rhvKey(x.n_int), {n: x.n_int, name: e.abv_name || '', days: new Set(rhvDays(x))});
          });
        }
      } catch (e) { console.warn('Pedidos pendentes indisponíveis:', e); }
      const scores = (pending.size || full.length) ? await rhvPriorityScores(corp, year - 1).catch(() => null) : null;
      const score = k => scores ? (scores.get(k) || 0) : null;
      const myScore = score(myKey);
      const before = [...pending.keys()].filter(k => scores && score(k) < myScore);
      if (!full.length && !before.length) return 'ok';
      return rhvTeamLimitPopup({request, type, group, year, month, days, full, me: {n: request.n_int, name: (emp && emp.abv_name) || ''},
                                approved, pending, before: new Set(before), score, prevYear: year - 1});
    }
    function rhvHolidayDays(year, month) {
      const list = [[1, 1], [4, 25], [5, 1], [6, 10], [8, 15], [10, 5], [11, 1], [12, 1], [12, 8], [12, 25]].map(([m, d]) => new Date(year, m - 1, d, 12));
      const [mm, dd] = (sessionStorage.getItem('municipalHoliday') || '').split('-').map(Number);
      if (mm && dd) list.push(new Date(year, mm - 1, dd, 12));
      const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
      const easter = new Date(year, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1, 12);
      const plus = n => { const x = new Date(easter); x.setDate(x.getDate() + n); return x; };
      list.push(plus(-2), easter, plus(60));
      return new Set(list.filter(x => x.getMonth() === month - 1).map(x => x.getDate()));
    }
    function rhvPeriods(dayList, year, month) {
      const hol = rhvHolidayDays(year, month);
      const off = d => { const wd = new Date(year, month - 1, d).getDay(); return wd === 0 || wd === 6 || hol.has(d); };
      const ds = [...new Set(dayList.map(Number))].sort((x, y) => x - y);
      const out = [];
      let s = null, e = null;
      ds.forEach(d => {
        if (s === null) { s = e = d; return; }
        let gapOff = true;
        for (let x = e + 1; x < d; x++) if (!off(x)) { gapOff = false; break; }
        if (gapOff) e = d; else { out.push([s, e]); s = e = d; }
      });
      if (s !== null) out.push([s, e]);
      const p2 = n => String(n).padStart(2, '0');
      return out.map(([a, b]) => a === b ? p2(a) : `${p2(a)} a ${p2(b)}`).join(', ');
    }
    function rhvTeamLimitPopup(c) {
      return new Promise(resolve => {
        document.getElementById('rhvLimitOverlay')?.remove();
        const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
        const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
        const WD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
        const {year, month, type} = c;
        const svg = (path, size, color, fill) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill ? color : 'none'}" stroke="${fill ? 'none' : color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px; flex-shrink:0;">${path}</svg>`;
        const ICO = {
          warn: (s, col) => svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>', s, col),
          star: (s) => svg('<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>', s, '#f59e0b', true),
          x: (s) => svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', s, '#fff'),
          check: (s) => svg('<polyline points="20 6 9 17 4 12"/>', s, '#fff')
        };
        const gl = rhvGroupLabel(c.group || type);
        const nDays = new Date(year, month, 0).getDate();
        const allDays = Array.from({length: nDays}, (_, i) => i + 1);
        const hol = rhvHolidayDays(year, month);
        const bg = d => { const wd = new Date(year, month - 1, d).getDay(); return hol.has(d) ? '#fbe0e0' : (wd === 0 || wd === 6 ? '#fcf3e1' : '#fff'); };
        const reqSet = new Set(c.days), fullSet = new Set(c.full);
        const max = rhvMax(type);
        const pts = k => { const v = c.score(k); return v === null ? '' : ` · ${v} pts`; };
        const cell = (color, extra = '') => `<span style="display:block; margin:auto; width:13px; height:13px; border-radius:3px; background:${color}; ${extra}"></span>`;
        const row = (label, sub, subColor, daySet, colorFn, star) => `
          <tr>
            <td style="padding:7px 10px 7px 0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; border-bottom:1px solid #f1f3f5; vertical-align:middle;">
              <div style="font-weight:700; font-size:12.5px; color:#2c3e50; overflow:hidden; text-overflow:ellipsis;">${label}${star ? ` <span title="Tem prioridade">${ICO.star(13)}</span>` : ''}</div>
              <div style="font-size:11px; font-weight:600; color:${subColor};">${sub}</div>
            </td>
            ${allDays.map(d => `<td style="background:${bg(d)}; border-bottom:1px solid #f1f3f5; padding:0; height:36px;">${daySet.has(d) ? colorFn(d) : ''}</td>`).join('')}
          </tr>`;
        const myK = rhvKey(c.me.n);
        const rows = [
          row(`${esc(c.me.n)} · ${esc(c.me.name)}`, `Pedido a aprovar${pts(myK)}`, '#ef6c00', reqSet, d => cell(fullSet.has(d) ? '#e53935' : '#ef6c00')),
          ...[...c.approved.entries()].filter(([, p]) => [...p.days].some(d => reqSet.has(d)))
            .map(([k, p]) => row(`${esc(p.n)} · ${esc(p.name)}`, `Aprovado${pts(k)}`, '#2e7d32', p.days, d => cell(fullSet.has(d) ? '#e53935' : '#2e7d32'))),
          ...[...c.pending.entries()]
            .sort((a, b) => (c.score(a[0]) ?? 0) - (c.score(b[0]) ?? 0))
            .map(([k, p]) => row(`${esc(p.n)} · ${esc(p.name)}`, `Outro pedido pendente${pts(k)}`, '#7e57c2', p.days,
                                 d => cell('#7e57c2', reqSet.has(d) ? 'box-shadow:0 0 0 2px #fff, 0 0 0 3.5px #7e57c2;' : ''), c.before.has(k)))
        ].join('');
        const head = allDays.map(d => `<th style="background:${bg(d)}; font-size:9.5px; color:#6c757d; font-weight:700; padding:4px 0; line-height:1.25;">${d}<br>${WD[new Date(year, month - 1, d).getDay()]}</th>`).join('');
        const notes = [];
        if (c.full.length) notes.push(`<div style="color:#c62828; font-weight:700; display:flex; align-items:center; gap:7px;">${ICO.warn(16, '#c62828')}<span>${c.full.length} dia${c.full.length > 1 ? 's' : ''} acima do limite de ${esc(gl)} (máximo ${Number.isFinite(max) ? max : '—'}): ${rhvPeriods(c.full, year, month)}</span></div>`);
        c.before.forEach(k => {
          const p = c.pending.get(k);
          const both = [...p.days].filter(d => reqSet.has(d));
          notes.push(`<div style="color:#5b3fa0; display:flex; align-items:flex-start; gap:7px;"><span style="margin-top:1px;">${ICO.star(15)}</span><span><b>${esc(p.name || 'Nº ' + p.n)}</b> também pediu férias neste período (${rhvPeriods(both, year, month)}) e <b>tem prioridade</b> sobre <b>${esc(c.me.name || 'Nº ' + c.me.n)}</b>: ${c.score(k)} pts contra ${c.score(myK)} pts em ${c.prevYear}.</span></div>`);
        });
        const title = c.full.length ? `Limite de férias atingido · ${esc(gl)}` : `Outro elemento tem prioridade · ${esc(gl)}`;
        const ov = document.createElement('div');
        ov.id = 'rhvLimitOverlay';
        ov.style.cssText = 'position:fixed; inset:0; background:rgba(0,0,0,.45); z-index:10000; display:flex; align-items:center; justify-content:center; padding:20px;';
        ov.innerHTML = `
          <div style="background:#fff; border-radius:14px; width:100%; max-width:880px; max-height:88vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 20px 50px rgba(0,0,0,.35); font-family:inherit;">
            <div style="background:linear-gradient(to right,#8b0000,#c62828); color:#fff; padding:14px 20px; display:flex; align-items:center; gap:12px;">
              <div style="width:34px; height:34px; border-radius:50%; background:rgba(255,255,255,.18); display:flex; align-items:center; justify-content:center; font-size:17px; flex-shrink:0;">${ICO.warn(18, '#fff')}</div>
              <div><div style="font-size:15px; font-weight:700;">${title}</div>
                <div style="font-size:12px; opacity:.85;">${Number.isFinite(max) ? `Máximo ${max} elemento${max > 1 ? 's' : ''} de férias ao mesmo tempo` : 'Sem limite de férias em simultâneo'} · ${MESES[month - 1]} ${year} · prioridade pelos pontos de ${c.prevYear} (menos pontos = mais prioridade)</div></div>
            </div>
            <div style="padding:14px 20px; overflow:auto; font-size:13px; color:#2c3e50;">
              <table style="width:100%; min-width:640px; border-collapse:collapse; table-layout:fixed;">
                <colgroup><col style="width:200px">${'<col>'.repeat(nDays)}</colgroup>
                <thead><tr><th></th>${head}</tr></thead>
                <tbody>${rows}</tbody>
              </table>
              <div style="display:flex; flex-wrap:wrap; gap:14px; margin-top:10px; font-size:11.5px; color:#6c757d;">
                <span><i style="display:inline-block; width:11px; height:11px; border-radius:3px; background:#ef6c00; vertical-align:-1px;"></i> Pedido</span>
                <span><i style="display:inline-block; width:11px; height:11px; border-radius:3px; background:#2e7d32; vertical-align:-1px;"></i> Já aprovado</span>
                <span><i style="display:inline-block; width:11px; height:11px; border-radius:3px; background:#7e57c2; vertical-align:-1px;"></i> Outro pedido pendente</span>
                <span><i style="display:inline-block; width:11px; height:11px; border-radius:3px; background:#e53935; vertical-align:-1px;"></i> Acima do limite</span>
                <span style="display:inline-flex; align-items:center; gap:4px;">${ICO.star(12)} Tem prioridade</span>
              </div>
              <div style="margin-top:12px; display:flex; flex-direction:column; gap:6px; font-size:13px; line-height:1.45; background:#fafbfc; border:1px solid #eef0f3; border-radius:10px; padding:10px 12px;">${notes.join('')}</div>
            </div>
            <div style="display:flex; gap:8px; justify-content:flex-end; padding:12px 20px; border-top:1px solid #eee; background:#f7f8f9;">
              <button type="button" data-r="cancel" style="padding:9px 18px; border:1px solid #ccc; background:#fff; border-radius:7px; cursor:pointer; font-weight:700;">Cancelar</button>
              <button type="button" data-r="reject" style="padding:9px 18px; border:0; background:#e53935; color:#fff; border-radius:7px; cursor:pointer; font-weight:700; display:inline-flex; align-items:center; gap:6px;">${ICO.x(14)}Rejeitar</button>
              <button type="button" data-r="mark" style="padding:9px 18px; border:0; background:#2e7d32; color:#fff; border-radius:7px; cursor:pointer; font-weight:700; display:inline-flex; align-items:center; gap:6px;">${ICO.check(15)}Marcar mesmo assim</button>
            </div>
          </div>`;
        const close = r => { ov.remove(); resolve(r); };
        ov.addEventListener('click', e => {
          const b = e.target.closest('button[data-r]');
          if (b) close(b.dataset.r);
          else if (e.target === ov) close('cancel');
        });
        document.body.appendChild(ov);
      });
    }
    /* ================================
    FASE 06 - SHIFT ALLOWANCE MANAGEMENT
    =============================== */
    async function createEmployeeShiftAllowance() {
      const cardBody = document.querySelector("#eligibility-subs-shift .major-card-body");
      if (!cardBody) return;
      if (!document.getElementById("eligibility-core-css")) {
        const s = document.createElement("style");
        s.id = "eligibility-core-css";
        s.innerHTML = `
          .e-wrapper {font-family: 'Inter', sans-serif; color: #1e293b;}
          .e-title {font-size: 16px; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 8px;}
          .e-badge-rh {background: #1e293b; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 10px;}
          .e-container {max-height: 580px; overflow: auto; border: 1px solid #cbd5e1; border-radius: 6px; position: relative; scrollbar-width: none;}
          .e-container::-webkit-scrollbar {display: none;}
          .e-table {width: 100%; border-collapse: separate; border-spacing: 0; font-size: 10.5px; table-layout: fixed;}
          .e-table th {position: sticky; top: 0; z-index: 10; background: #f8fafc; border-bottom: 2px solid #94a3b8; border-right: 1px solid #cbd5e1; padding: 8px 2px; text-align: center;}
          .e-table th:first-child, .e-table td:first-child {position: sticky; left: 0; width: 150px; min-width: 150px; z-index: 11; background: #f1f5f9; border-right: 2px solid #cbd5e1; text-align: left; padding-left: 10px;}
          .e-table th:first-child {z-index: 12;}
          .e-table td {border-bottom: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; padding: 4px; text-align: center; vertical-align: middle; height: 35px;}
          .e-eligible {background-color: #10b981 !important; color: white !important; font-weight: bold; border-radius: 4px; padding: 4px 10px; font-size: 9px;}
          .e-no-data {color: #cbd5e1;}
          .e-year-select {padding: 4px 8px; border-radius: 4px; border: 1px solid #cbd5e1; font-weight: 400; outline: none; cursor: pointer;}
          .holiday-row:hover td {background-color: #f1f5f9 !important;}
          .e-footer {display: flex; justify-content: flex-end; margin-top: 15px; gap: 10px;}
          .e-btn {background: #1e293b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; display: flex; align-items: center; gap: 6px;}
          .e-btn:hover {background: #334155;}
          .e-btn-info {background: #64748b;}
          .e-btn-info:hover {background: #475569;}
        `;
        document.head.appendChild(s);
      }
      if (!document.getElementById("eligibility-table-body")) {
        const defaultYear = new Date().getFullYear();
        let yearOptions = "";
        for (let y = 2026; y <= 2036; y++) {
          yearOptions += `<option value="${y}" ${y === defaultYear ? 'selected' : ''}>${y}</option>`;
        }
        cardBody.innerHTML = `
          <div class="e-wrapper">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <div class="e-title" style="margin:0;"><span class="e-badge-rh">RH</span> ELIGIBILIDADE PARA SUBSÍDIO DE TURNO</div>
              <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700;">
                <span>Ano:</span>
                <select id="eligibility-year-filter" class="e-year-select" onchange="loadEligibilityData()">${yearOptions}</select>
              </div>
            </div>
            <div class="e-container">
              <table class="e-table">
                <thead>
                  <tr>
                    <th>FUNCIONÁRIO</th>
                    ${["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"].map(m => `<th style="width:70px;">${m.toUpperCase()}</th>`).join('')}
                  </tr>
                </thead>
                <tbody id="eligibility-table-body">
                  <tr><td colspan="13" style="padding:40px; text-align:center;">⌛ A carregar dados de elegibilidade...</td></tr>
                </tbody>
              </table>
            </div>
            <div class="e-footer">
              <button class="e-btn e-btn-info" onclick="createConsultationEligibility()"><i class="fa-solid fa-magnifying-glass" style="margin-right: 6px;"></i>Consulta Detalhada</button>
              <button class="e-btn" onclick="exportShiftEligibility()"><i class="fa-solid fa-file-pdf" style="margin-right: 6px;"></i>Emitir Mapa</button>
            </div>
          </div>`;
      }
      loadEligibilityData();
    }
    async function loadEligibilityData() {
      const filterElem = document.getElementById("eligibility-year-filter");
      const year = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const tableBody = document.getElementById("eligibility-table-body");
      tableBody.innerHTML = `<tr><td colspan="13" style="padding:40px; text-align:center;">⌛ A carregar dados de ${year}...</td></tr>`;
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_eligibility?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}`, {
          headers: getSupabaseHeaders()
        });
        const data = await response.json();
        if (!data || data.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="13" style="padding:40px; text-align:center; color:#64748b;">Sem registos para o ano ${year}.</td></tr>`;
          return;
        }
        const employeeMap = {};
        data.forEach(reg => {
          if (!employeeMap[reg.n_int]) {
            employeeMap[reg.n_int] = {name: reg.abv_name, months: new Set()};
          }
          employeeMap[reg.n_int].months.add(parseInt(reg.month));
        });
        const sortedNInts = Object.keys(employeeMap).sort((a, b) => parseInt(a) - parseInt(b));
        let rows = "";
        sortedNInts.forEach(n_int => {
          const emp = employeeMap[n_int];
          rows += `
            <tr class="holiday-row">
              <td><strong>${emp.name}</strong> <small style="color:#94a3b8; font-weight:normal;">(${n_int})</small></td>
              ${[1,2,3,4,5,6,7,8,9,10,11,12].map(m => {
                return emp.months.has(m)
                  ? `<td><span class="e-eligible">SIM</span></td>`
                  : `<td><span class="e-no-data">-</span></td>`;
              }).join('')}
            </tr>
          `;
        });
        tableBody.innerHTML = rows;
      } catch (err) {
        console.error("Erro:", err);
        tableBody.innerHTML = `<tr><td colspan="13" style="color:red; text-align:center;">Erro: ${err.message}</td></tr>`;
      }
    }
    async function createConsultationEligibility() {
      const filterElem = document.getElementById("eligibility-year-filter");
      const year = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      let modal = document.getElementById("eligibility-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "eligibility-modal";
        modal.style = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(15, 23, 42, 0.7);display:flex;align-items:center;justify-content:center;z-index:9999;backdrop-filter:blur(4px);";
        document.body.appendChild(modal);
      }
      modal.style.display = "flex";
      modal.innerHTML = `
        <div style="background:#fff;padding:0;border-radius:12px;width:95%;max-width:900px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);overflow:hidden;font-family:'Inter',sans-serif;">
          <div style="background:#1e293b;padding:20px;color:white;display:flex;justify-content:space-between;align-items:center;">
            <h5 style="margin:0;font-size:18px;font-weight:700;">🔍 Detalhe de Elegibilidade - ${year}</h5>
            <button onclick="document.getElementById('eligibility-modal').style.display='none'" style="border:none;background:none;cursor:pointer;font-size:24px;color:#94a3b8;line-height:1;">&times;</button>
          </div>
          <div style="padding:20px;">
            <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; padding:15px; background:#f8fafc; border-radius:8px; border:1px solid #e2e8f0;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:13px; font-weight:700; color:#475569;">Mês:</span>
                <select id="modal-month-filter" style="padding:6px 12px; border-radius:6px; border:1px solid #cbd5e1; font-size:13px; outline:none; cursor:pointer;" onchange="renderEligibilityTable()">
                  <option value="all">--Selecione o Mês--</option>
                  <option value="1">Janeiro</option><option value="2">Fevereiro</option><option value="3">Março</option>
                  <option value="4">Abril</option><option value="5">Maio</option><option value="6">Junho</option>
                  <option value="7">Julho</option><option value="8">Agosto</option><option value="9">Setembro</option>
                  <option value="10">Outubro</option><option value="11">Novembro</option><option value="12">Dezembro</option>
                </select>
              </div>
              <div id="eligibility-count" style="font-size:12px; color:#64748b; margin-left:auto; font-weight:500;"></div>
            </div>
            <div id="eligibility-content" style="min-height:200px;">⌛ A carregar registos...</div>
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:20px; padding-top:15px; border-top:1px solid #e2e8f0;">
              <button onclick="exportDetailedShiftEligibility()" style="background:#1e293b; color:white; border:none; padding:10px 20px; border-radius:6px; font-weight:600;
                               cursor:pointer; font-size:13px;">📥 Emitir</button>
              <button onclick="document.getElementById('eligibility-modal').style.display='none'"
              style="background:#64748b; color:white; border:none; padding:10px 20px; border-radius:6px; font-weight:600; cursor:pointer; font-size:13px;">Fechar</button>
            </div>
          </div>
        </div>
      `;
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_eligibility?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&order=abv_name.asc,month.asc,day.asc`, {
          headers: getSupabaseHeaders()
        });
        const data = await response.json();
        window.rawEligibilityData = data;
        renderEligibilityTable();
      } catch (error) {
        console.error("Erro:", error);
        document.getElementById("eligibility-content").innerHTML = `<div style="color:#ef4444; text-align:center; padding:20px;">❌ Erro ao ligar ao servidor.</div>`;
      }
    }
    function renderEligibilityTable() {
      const monthFilter = document.getElementById("modal-month-filter").value;
      const content = document.getElementById("eligibility-content");
      const countDisplay = document.getElementById("eligibility-count");
      const data = window.rawEligibilityData || [];
      const filteredData = monthFilter === "all"
        ? data
        : data.filter(d => parseInt(d.month) === parseInt(monthFilter));
      countDisplay.innerHTML = `Registos encontrados: <span style="color:#1e293b;">${filteredData.length}</span>`;
      if (filteredData.length === 0) {
        content.innerHTML = `<div style="text-align:center; padding:50px; color:#94a3b8; background:#f8fafc; border-radius:8px; border:1px dashed #cbd5e1;">Nenhum turno elegível encontrado para este período.</div>`;
        return;
      }
      const mesesNomes = ["", "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
      let html = `
        <div style="max-height:420px; overflow-y:auto; border:1px solid #e2e8f0; border-radius:8px; scrollbar-width: thin;">
          <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
            <thead>
              <tr style="background:#f1f5f9; position:sticky; top:0; z-index:10; box-shadow:0 1px 0 #cbd5e1;">
                <th style="padding:12px; text-align:left; color:#475569; font-weight:700;">FUNCIONÁRIO</th>
                <th style="padding:12px; text-align:center; color:#475569; font-weight:700;">DIA</th>
                <th style="padding:12px; text-align:left; color:#475569; font-weight:700;">MÊS</th>
                <th style="padding:12px; text-align:center; color:#475569; font-weight:700;">SAÍDA</th>
                <th style="padding:12px; text-align:center; color:#475569; font-weight:700;">STATUS</th>
              </tr>
            </thead>
          <tbody>
        `;
      filteredData.forEach((reg, i) => {
        html += `
          <tr style="background:${i % 2 === 0 ? '#fff' : '#fafafa'}; border-bottom:1px solid #f1f5f9;">
            <td style="padding:10px 12px;">
              <div style="font-weight:700; color:#1e293b;">${reg.abv_name}</div>
              <div style="font-size:10px; color:#94a3b8;">#${reg.n_int}</div>
            </td>
            <td style="padding:10px 12px; text-align:center; font-weight:600; color:#1e293b;">${String(reg.day).padStart(2, '0')}</td>
            <td style="padding:10px 12px; color:#64748b;">${mesesNomes[parseInt(reg.month)]}</td>
            <td style="padding:10px 12px; text-align:center;">
              <span style="background:#f1f5f9; color:#0f172a; padding:4px 8px; border-radius:4px; font-family:monospace; font-weight:800; border:1px solid #e2e8f0;">
                ${reg.exit_hour || '--:--'}
              </span>
            </td>
            <td style="padding:10px 12px; text-align:center;">
              <span style="background:#dcfce7; color:#166534; padding:4px 10px; border-radius:20px; font-size:10px; font-weight:800; letter-spacing:0.3px; border:1px solid #bbf7d0;">ELEGÍVEL</span>
            </td>
          </tr>
        `;
      });
      html += `</tbody></table></div>`;
      content.innerHTML = html;
    }
    async function exportShiftEligibility(event) {
      const filterElem = document.getElementById("eligibility-year-filter");
      const year = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const btn = event?.target;
      const originalText = btn ? btn.innerText : "";
      if (btn) {
        btn.disabled = true;
        btn.innerText = "⌛ A Gerar Mapa...";
      }
      showLoadingPopup(`A gerar mapa de elegibilidade de subsídios de turno para ${year}...`);
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_eligibility?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}`, {headers: getSupabaseHeaders()});
        const data = await response.json();
        if (!data || data.length === 0) {
          hideLoadingPopup();
          showPopup('popup-danger', "Sem dados para exportar.");
          return;
        }
        const employeeMap = {};
        data.forEach(reg => {
          if (!employeeMap[reg.n_int]) {
            employeeMap[reg.n_int] = {name: reg.abv_name, months: new Set()};
          }
          employeeMap[reg.n_int].months.add(parseInt(reg.month));
        });
        const employees = Object.values(employeeMap)
          .sort((a, b) => a.name.localeCompare(b.name))
          .map(emp => ({name: emp.name, months: [1,2,3,4,5,6,7,8,9,10,11,12].map(m => emp.months.has(m) ? "SIM" : "")}));
        const apiResponse = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({mode: "shift_allowance", year, employees})
        });
        if (!apiResponse.ok) {
          const text = await apiResponse.text();
          throw new Error(text);
        }
        const blob = await apiResponse.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Elegibilidade_Mensal_Subsidio_Turno_${year}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Mapa de elegibilidade para subsídio de turno para ${year} gerado com sucesso.`);
        }, 400);
      } catch (err) {
        hideLoadingPopup();
        console.error("Erro:", err);
        showPopup('popup-danger', "❌ Erro ao gerar PDF: " + err.message);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerText = originalText;
        }
      }
    }
    async function exportDetailedShiftEligibility(event) {
      const filterElem = document.getElementById("eligibility-year-filter");
      const year = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const monthFilter = document.getElementById("modal-month-filter")?.value;
      if (!monthFilter || monthFilter === "all") {
        showPopup('popup-danger', "Por favor selecione um mês antes de emitir.");
        return;
      }
      const month = parseInt(monthFilter);
      const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
      const monthName = monthNames[month - 1];
      const data = window.rawEligibilityData || [];
      const records = data.filter(d => parseInt(d.month) === month);
      if (records.length === 0) {
        showPopup('popup-danger', "Sem registos para emitir.");
        return;
      }
      const btn = event?.target;
      const originalText = btn ? btn.innerText : "";
      if (btn) {
        btn.disabled = true; 
        btn.innerText = "⌛ A gerar..."; 
      }
      showLoadingPopup(`A gerar mapa detalhado de elegibilidade de subsídio para ${monthName} de ${year}...`);
      try {
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({mode: "detailed_shift_allowance", year, month, records})
        });
        if (!response.ok) {
          const text = await response.text();
          throw new Error(text);
        }
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Detalhe_Elegibilidade_${year}_${month}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Mapa detalhado de elegibilidade de subsídio de turno para ${monthName} de ${year} gerado com sucesso.`);
        }, 400);
      } catch (err) {
        hideLoadingPopup();
        console.error("Erro ao gerar PDF detalhado:", err);
        showPopup('popup-danger', "❌ Erro ao gerar PDF: " + err.message);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerText = originalText;
        }
      }
    }
    document.querySelectorAll(".sidebar-sub-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const access = btn.dataset.access;
        const pageId = btn.dataset.page;
        if (access === "Subsidio de Turno") {
          createEmployeeShiftAllowance();
        }
      });
    });
    /* ================================
    FASE 07 - SALARY PROCESSING MAP
    =============================== */
    async function createSalaryProcessingMap() {
      const cardBody = document.querySelector("#salary-processing-map .major-card-body");
      if (!cardBody) return;
      if (!document.getElementById("salary-core-css")) {
        const s = document.createElement("style");
        s.id = "salary-core-css";
        s.innerHTML = `
          .s-wrapper {font-family: 'Inter', sans-serif; color: #1e293b;}
          .s-header-flex {display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;}
          .s-title {font-size: 16px; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 8px;}
          .s-badge-rh {background: #1e293b; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 10px;}
          .s-container {max-height: 580px; overflow: auto; border: 1px solid #cbd5e1; border-radius: 8px; position: relative; -ms-overflow-style: none; scrollbar-width: none;}
          .s-container::-webkit-scrollbar {display: none;}
          .s-table {width: 100%; border-collapse: separate; border-spacing: 0; font-size: 11px; table-layout: fixed;}
          .s-table thead tr:first-child th {position: sticky; top: 0; z-index: 10; background: #f8fafc; border-bottom: 2px solid #94a3b8; border-right: 1px solid #cbd5e1; padding: 6px 2px; text-align: center;}
          .s-table thead tr:nth-child(2) th {position: sticky; top: 30px; z-index: 10; background: #f8fafc; border-bottom: 2px solid #94a3b8; border-right: 1px solid #cbd5e1; padding: 4px 2px; text-align: center;}
          .s-name-col {position: sticky !important; left: 0; z-index: 20 !important; background: #f1f5f9 !important; border-right: 1px solid #cbd5e1 !important; text-align: left !important; 
                       padding-left: 12px !important; font-weight: 700; width: 180px; min-width: 180px;}
          .s-table thead tr:first-child th.s-name-col {z-index: 30 !important; top: 0;}
          .s-table thead tr:nth-child(2) th.s-name-col {z-index: 30 !important; top: 30px;}
          .s-sub-col-1 {position: sticky !important; left: 180px; z-index: 20 !important; background: #f1f5f9 !important; border-right: 1px solid #cbd5e1 !important; text-align: center !important; 
                        width: 70px; min-width: 70px;}
          .s-sub-col-2 {position: sticky !important; left: 250px; z-index: 20 !important; background: #f1f5f9 !important; border-right: 1px solid #cbd5e1 !important; text-align: center !important; 
                        width: 70px; min-width: 70px;}
          .s-table thead tr:first-child th.s-sub-col-1 {z-index: 30 !important; top: 0;}
          .s-table thead tr:first-child th.s-sub-col-2 {z-index: 30 !important; top: 0;}
          .s-table thead tr:nth-child(2) th.s-sub-col-1 {z-index: 30 !important; top: 30px;}
          .s-table thead tr:nth-child(2) th.s-sub-col-2 {z-index: 30 !important; top: 30px;}
          .s-table td {border-bottom: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; padding: 6px 4px; text-align: center; vertical-align: middle !important;}
          .s-row:hover td {background-color: #f8fafc !important;}
          .s-card-base {background: #fee2e2; color: #991b1b; border: 1px solid currentColor; border-radius: 4px; font-weight: 700; font-size: 9px; padding: 3px; line-height: 1.2;}
          .s-card-base:not(:last-child) {margin-bottom: 4px;}
          .s-val-sickleave {color: #dc2626; background: #fef2f2;}
          .s-val-vacation {color: #2563eb; background: #eff6ff;}
          .s-val-parental {color: #7c3aed; background: #f5f3ff;}
          .s-val-disgust {color: #4b5563; background: #f3f4f6;}
          .s-val-f-just {color: #d97706; background: #fffbeb; border-color: #fcd34d;}
          .s-val-f-unjust {color: #dc2626; background: #fee2e2; border-color: #fca5a5;}
          .s-status-badge {background: #fee2e2; color: #991b1b; border: 1px solid currentColor; border-radius: 4px; font-weight: 700; font-size: 9px; padding: 3px; line-height: 1.2;}
          .s-status-yes {font-size: 9px; color: #10b981; background: #ecfdf5;}
          .s-status-no {color: #dc2626; background: #fef2f2;}
          .s-filter-select {padding: 4px 8px; border-radius: 4px; border: 1px solid #cbd5e1; font-size: 13px; font-weight: 600;}
          .s-footer {display: flex; justify-content: flex-end; margin-top: 15px; gap: 10px;}
          .s-btn {background: #1e293b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; transition: 0.2s;}
          .s-btn:hover {opacity: 0.9;}
        `;
        document.head.appendChild(s);
      }
      const defaultYear = new Date().getFullYear();
      let yearOptions = "";
      for (let y = 2026; y <= 2036; y++) {
        yearOptions += `<option value="${y}" ${y === defaultYear ? 'selected' : ''}>${y}</option>`;
      }
      const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
      const defaultMonth = new Date().getMonth() + 1;
      let monthOptions = months.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
      cardBody.innerHTML = `
        <div class="s-wrapper">
          <div class="s-header-flex">
            <div class="s-title" style="margin:0;"><span class="s-badge-rh">RH</span> PROCESSAMENTO SALARIAL</div>
            <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700;">
             <span>Ano:</span>
             <select id="salary-year-filter" class="s-filter-select" onchange="loadSalaryData()">${yearOptions}</select>
              <span>Mês:</span>
              <select id="salary-month-filter" class="s-filter-select" onchange="loadSalaryData()">${monthOptions}</select>
            </div>
          </div>
          <div class="s-container">
            <table class="s-table">
              <thead>
                <tr>
                  <th class="s-name-col" rowspan="2">FUNCIONÁRIO</th>
                  <th colspan="2">SUB. TURNO</th>
                  <th rowspan="2">BAIXA MÉDICA</th>
                  <th rowspan="2">FÉRIAS</th>
                  <th rowspan="2">LIC. PARENTAL</th>
                  <th rowspan="2">LIC. NOJO</th>
                  <th rowspan="2">FALTAS JUST.</th>
                  <th rowspan="2">FALTAS INJUST.</th>
                </tr>
                <tr>
                  <th>Mês Atual</th>
                  <th>Mês Anterior</th>
                </tr>
              </thead>
              <tbody id="salary-table-body">
                <tr><td colspan="8" style="padding:40px; text-align:center;"><i class="fa-solid fa-spinner fa-spin" style="margin-right: 6px;"></i>A carregar dados...</td></tr>
              </tbody>
            </table>
          </div>
          <div class="s-footer">
            <button class="s-btn" style="background:#059669;" onclick="exportSalaryMapXlsx(event)"><i class="fa-solid fa-file-excel" style="margin-right: 6px;"></i>Exportar Excel</button>
            <button class="s-btn" onclick="exportSalaryMapPDF(event)"><i class="fa-solid fa-file-pdf" style="margin-right: 6px;"></i>Emitir Mapa</button>
          </div>
        </div>
      `;
      setTimeout(() => {
        const monthSelect = document.getElementById("salary-month-filter");
        monthSelect.value = defaultMonth;
        loadSalaryData();
      }, 0);
    }
    function fixStickyHeaders() {
      const firstRow = document.querySelector("#salary-processing-map .s-table thead tr:first-child");
      if (!firstRow) return;
      const firstRowHeight = firstRow.getBoundingClientRect().height;
      const secondRowThs = document.querySelectorAll("#salary-processing-map .s-table thead tr:nth-child(2) th");
      secondRowThs.forEach(th => {
        th.style.top = `${firstRowHeight}px`;
      });
    }
    async function loadSalaryData() {
      const monthFilter = parseInt(document.getElementById("salary-month-filter").value);
      const year = parseInt(document.getElementById("salary-year-filter").value);
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const tableBody = document.getElementById("salary-table-body");
      const firstDayOfMonth = `${year}-${String(monthFilter).padStart(2, '0')}-01`;
      const lastDayMonth = new Date(year, monthFilter, 0).getDate();
      const prevMonth = monthFilter === 1 ? 12 : monthFilter - 1;
      const prevYear = monthFilter === 1 ? year - 1 : year;
      const nextMonth = monthFilter === 12 ? 1 : monthFilter + 1;
      const nextYear = monthFilter === 12 ? year + 1 : year;
      const monthName = document.getElementById("salary-month-filter")
        .options[document.getElementById("salary-month-filter").selectedIndex].text;
      tableBody.innerHTML =
        `<tr><td colspan="8" style="padding:40px; text-align:center;"><i class="fa-solid fa-spinner fa-spin" style="margin-right: 6px;"></i>A carregar dados de ${monthName}...</td></tr>`;
      try {
        const [empRes, eligRes, shiftRes, prevShiftRes, nextShiftRes, prevEligRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&or=(exit_date.is.null,exit_date.gte.${firstDayOfMonth},team.in.(COM,SEC))`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_eligibility?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&month=eq.${monthFilter}`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${prevYear}&month=eq.${prevMonth}`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&year=eq.${nextYear}&month=eq.${nextMonth}&day=lt.6`, {
            headers: getSupabaseHeaders()
          }),
          fetch(`${SUPABASE_URL}/rest/v1/reg_eligibility?corp_oper_nr=eq.${corpOperNr}&year=eq.${prevYear}&month=eq.${String(prevMonth).padStart(2, '0')}`, {
            headers: getSupabaseHeaders()
          })
        ]);
        let employees = await empRes.json();
        const allEligibility = await eligRes.json();
        const shifts = await shiftRes.json();
        const prevShifts = await prevShiftRes.json();
        const prevShiftsFrom20 = prevShifts.filter(s => parseInt(s.day) >= 20);
        const nextShifts = await nextShiftRes.json();
        const prevEligibility = await prevEligRes.json();
        employees.sort((a, b) => parseInt(a.n_int) - parseInt(b.n_int));
        let html = "";
        employees.forEach(emp => {
          const n_int_formatted = String(emp.n_int).padStart(3, '0');
          const empShifts = shifts.filter(s => String(s.n_int).padStart(3, '0') === n_int_formatted);
          const empPrevShifts = prevShifts.filter(s => String(s.n_int).padStart(3, '0') === n_int_formatted);
          const empPrevShiftsFrom20 = prevShiftsFrom20.filter(s => String(s.n_int).padStart(3, '0') === n_int_formatted);
          const empNextShifts = nextShifts.filter(s => String(s.n_int).padStart(3, '0') === n_int_formatted);
          const hasSubsidy = allEligibility.some(reg =>
            String(reg.n_int).padStart(3, '0') === n_int_formatted &&
            parseInt(reg.month) === monthFilter
          );
          const subShiftDisplay = hasSubsidy
            ? `<span class="s-status-badge s-status-yes">COM DIREITO</span>`
            : `<span class="s-status-badge s-status-no">SEM DIREITO</span>`;
          const prevEligRecords = prevEligibility.filter(reg => String(reg.n_int).padStart(3, '0') === n_int_formatted && parseInt(reg.month) === prevMonth);
          let prevSubShiftDisplay;
          if (prevEligRecords.length === 0) {
            prevSubShiftDisplay = `<span class="s-status-badge s-status-no">SEM DIREITO</span>`;
          } else if (prevEligRecords.some(reg => parseInt(reg.day) <= 20)) {
            prevSubShiftDisplay = `<span class="s-status-badge s-status-yes">PAGO</span>`;
          } else {
            prevSubShiftDisplay = `<span class="s-status-badge" style="color:#d97706; background:#fffbeb; border-color:#fcd34d;">PENDENTE</span>`;
          }
          const formatPeriod = (code, classeCss) => {
            const allDays = empShifts
            .filter(s => s.shift === code)
            .map(s => parseInt(s.day))
            .sort((a, b) => a - b);
            const monthNames = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
            const nextMonthName = monthNames[monthFilter % 12];
            const prevMonthName = monthNames[prevMonth - 1];
            const GAP_LIMIT = 4;
            const holidayMap = getHolidayMapForMonth(year, monthFilter);
            const allPrevDays = empPrevShifts
            .filter(s => s.shift === code)
            .map(s => parseInt(s.day))
            .sort((a, b) => a - b);
            const prevTransitDays = allPrevDays.filter(d => d >= 20);
            const parts = [];
            const firstCurrDay = allDays.length > 0 ? allDays[0] : null;
            const lastTransitDay = prevTransitDays.length > 0 ? prevTransitDays[prevTransitDays.length - 1] : null;
            const prevDaysBelow20 = allPrevDays.filter(d => d < 20);
            const lastPrevBelow20 = prevDaysBelow20.length > 0 ? prevDaysBelow20[prevDaysBelow20.length - 1] : null;
            const transitIsPartOfLargerPeriod = prevTransitDays.length > 0 && lastPrevBelow20 !== null && (prevTransitDays[0] - lastPrevBelow20) <= 4;
            const hasContinuity = transitIsPartOfLargerPeriod && lastTransitDay !== null && firstCurrDay !== null && (() => {
              const diff = Math.round((new Date(year, monthFilter - 1, firstCurrDay) - new Date(prevYear, prevMonth - 1, lastTransitDay)) / 86400000);
              return diff <= 4;
            })();
            if (prevTransitDays.length > 0 && !hasContinuity && !transitIsPartOfLargerPeriod) {
              const pStart = prevTransitDays[0];
              const lastDayPrevMonth = new Date(prevYear, prevMonth, 0).getDate();
              const pEnd = prevTransitDays[prevTransitDays.length - 1];
              const pEndFinal = (lastDayPrevMonth - pEnd) <= 2 ? lastDayPrevMonth : pEnd;
              const totalDias = (pEndFinal - pStart) + 1;
              const label = pStart === pEndFinal
                ? `${String(pStart).padStart(2,'0')}`
                : `${String(pStart).padStart(2,'0')} a ${String(pEndFinal).padStart(2,'0')}`;
              parts.push(`
                <div class="s-card-base ${classeCss}" style="opacity:1; background-color: #A30000; color: #FFFFFF;">
                  Ref. ${prevMonthName}: ${label}
                  (${totalDias} Dia${totalDias > 1 ? "s" : ""})
                </div>
              `);
            }
            if (allDays.length === 0) {
              return parts.length > 0 ? parts.join("") : "-";
            }
            let periods = [], current = [allDays[0]];
            for (let i = 1; i < allDays.length; i++) {
              const gap = allDays[i] - allDays[i - 1];
              const intermediateDays = Array.from({ length: gap - 1 }, (_, k) => allDays[i - 1] + 1 + k);
              const hasWorkInGap = intermediateDays.some(d => {
                const dow = new Date(year, monthFilter - 1, d).getDay();
                const isWeekend = dow === 0 || dow === 6;
                const isHoliday = holidayMap.has(d);
                if (isWeekend || isHoliday) return false;
                return empShifts.some(s => parseInt(s.day) === d && s.shift !== code);
              });
              if (gap <= GAP_LIMIT && !hasWorkInGap) {
                current.push(allDays[i]);
              } else {
                periods.push(current);
                current = [allDays[i]];
              }
            }
            periods.push(current);
            periods.forEach((period, index) => {
              let pStart = period[0];
              let pEnd = period[period.length - 1];
              if (index === 0 && hasContinuity) {pStart = 1;}
              if (index === periods.length - 1) {
                const codeNext = empNextShifts
                .filter(s => s.shift === code)
                .sort((a, b) => a.day - b.day);
                if (codeNext.length > 0) {
                  const diff = Math.round((new Date(nextYear, nextMonth - 1, codeNext[0].day) - new Date(year, monthFilter - 1, pEnd)) / 86400000);
                  if (diff <= 4) pEnd = lastDayMonth;
                }
              }
              const isFrom20Only = pStart >= 20;
              if (isFrom20Only) {
                  parts.push(`
                  <div class="s-card-base ${classeCss}" style="opacity:0.85;">
                    ${String(pStart).padStart(2,'0')} a ${String(pEnd).padStart(2,'0')}
                    (${(pEnd - pStart) + 1} Dias)
                    <small style="font-weight:400; font-size:11px; color:red;"> → Transita para processamento de <strong>${nextMonthName}</strong></small>
                  </div>
                `);
              } else {
                const totalDias = (pEnd - pStart) + 1;
                const label = totalDias === 1
                  ? `${String(pStart).padStart(2,'0')} (1 Dia)`
                  : `${String(pStart).padStart(2,'0')} a ${String(pEnd).padStart(2,'0')} (${totalDias} Dias)`;
                parts.push(`
                  <div class="s-card-base ${classeCss}">
                    ${label}
                  </div>
                `);
              }
            });
            return parts.join("") || "-";
          };
          const vacationDays = empShifts
            .filter(s => s.shift === 'FE')
            .map(s => parseInt(s.day))
            .sort((a, b) => a - b);
          let vacationInfo = "-";
          if (vacationDays.length > 0) {
            let vPeriods = [], vCurrent = [vacationDays[0]];
            for (let i = 1; i < vacationDays.length; i++) {
              if (vacationDays[i] - vacationDays[i - 1] <= 4) vCurrent.push(vacationDays[i]);
              else { vPeriods.push(vCurrent); vCurrent = [vacationDays[i]]; }
            }
            vPeriods.push(vCurrent);
            vacationInfo = vPeriods.map(p => {
              const useful = p.filter(d => {
                const dw = new Date(year, monthFilter - 1, d).getDay();
                return dw !== 0 && dw !== 6;
              }).length;
              const label = p.length === 1
                ? `${String(p[0]).padStart(2,'0')} (${useful} Dia Útil)`
                : `${String(p[0]).padStart(2,'0')} a ${String(p[p.length-1]).padStart(2,'0')} (${useful} Dias Úteis)`;
              return `<div class="s-card-base s-val-vacation">${label}</div>`;
            }).join("");
          }
          const getPrevWorkDay = (day, usedDays = []) => {
            let d = day - 1;
            const holidayMap = getHolidayMapForMonth(year, monthFilter);
            while (d >= 1) {
              const date = new Date(year, monthFilter - 1, d);
              const dow = date.getDay();
              if (dow !== 0 && dow !== 6 && !holidayMap.has(d) && !usedDays.includes(d)) return d;
              d--;
            }
            return day;
          };
          const formatAbsence = (code, classeCss) => {
            const allDays = empShifts
              .filter(s => s.shift === code)
              .map(s => parseInt(s.day))
              .sort((a, b) => a - b);
            const days = allDays.filter(d => d < 20);
            const daysFrom20 = allDays.filter(d => d >= 20);
            const prevDays = empPrevShiftsFrom20
              .filter(s => s.shift === code && parseInt(s.day) > 20)
              .map(s => parseInt(s.day))
              .sort((a, b) => a - b);
            const parts = [];
            const monthNames = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
            const nextMonthIndex = monthFilter % 12;
            const nextMonthName = monthNames[nextMonthIndex];
            if (prevDays.length > 0) {
              const monthSelect = document.getElementById("salary-month-filter");
              const prevMonthIndex = parseInt(monthSelect.value) - 2;
              const prevMonthName = monthNames[prevMonthIndex < 0 ? 11 : prevMonthIndex];
              const prevHolidayMap = getHolidayMapForMonth(prevYear, prevMonth);
              const usedPrevDays = [];
              const processedPrevDays = prevDays.map(d => {
                const dow = new Date(prevYear, prevMonth - 1, d).getDay();
                const isWeekend = dow === 0 || dow === 6;
                const isHoliday = prevHolidayMap.has(d);
                if (isWeekend || isHoliday) {
                  let pd = d - 1;
                  while (pd >= 1) {
                    const date = new Date(prevYear, prevMonth - 1, pd);
                    const pdow = date.getDay();
                    if (pdow !== 0 && pdow !== 6 && !prevHolidayMap.has(pd) && !usedPrevDays.includes(pd)) break;
                    pd--;
                  }
                  usedPrevDays.push(pd);
                  return { display: pd, moved: true };
                }
                usedPrevDays.push(d);
                return { display: d, moved: false };
              });
              processedPrevDays.sort((a, b) => a.display - b.display);
              const hasMoved = processedPrevDays.some(d => d.moved);
              const text = processedPrevDays.map(d => String(d.display).padStart(2, "0")).join(", ");
              const suffix = hasMoved ? ` <small style="font-weight:400;"></small>` : "";
              parts.push(`
                <div class="s-card-base ${classeCss}" style="opacity:1;">
                  Ref. ${prevMonthName}: ${text}
                  (${prevDays.length} Dia${prevDays.length > 1 ? "s" : ""})
                  ${suffix}
                </div>
              `);
            }
            if (days.length > 0) {
              const holidayMap = getHolidayMapForMonth(year, monthFilter);
              const usedDays = [];
              const processedDays = [];
              days.forEach(d => {
                const dow = new Date(year, monthFilter - 1, d).getDay();
                const isWeekend = dow === 0 || dow === 6;
                const isHoliday = holidayMap.has(d);
                if (isWeekend || isHoliday) {
                  const prevWorkDay = getPrevWorkDay(d, usedDays);
                  usedDays.push(prevWorkDay);
                  processedDays.push({ original: d, display: prevWorkDay, moved: true });
                } else {
                  usedDays.push(d);
                  processedDays.push({ original: d, display: d, moved: false });
                }
              });
              processedDays.sort((a, b) => a.display - b.display);
              const text = processedDays.map(d => String(d.display).padStart(2, "0")).join(", ");
              const count = days.length;
              parts.push(`<div class="s-card-base ${classeCss}">${text} (${count} Dia${count > 1 ? "s" : ""})</div>`);
            }
            if (daysFrom20.length > 0) {
              const holidayMap = getHolidayMapForMonth(year, monthFilter);
              const usedDays = [];
              const processedDays = [];
              daysFrom20.forEach(d => {
                const dow = new Date(year, monthFilter - 1, d).getDay();
                const isWeekend = dow === 0 || dow === 6;
                const isHoliday = holidayMap.has(d);
                if (isWeekend || isHoliday) {
                  const prevWorkDay = getPrevWorkDay(d, usedDays);
                  usedDays.push(prevWorkDay);
                  processedDays.push({ original: d, display: prevWorkDay, moved: true });
                } else {
                  usedDays.push(d);
                  processedDays.push({ original: d, display: d, moved: false });
                }
              });
              processedDays.sort((a, b) => a.display - b.display);
              const text = processedDays.map(d => String(d.display).padStart(2, "0")).join(", ");
              const count = daysFrom20.length;
              parts.push(`
                <div class="s-card-base ${classeCss}" style="opacity:0.85;">
                  ${text} (${count} Dia${count > 1 ? "s" : ""})                  
                  <small style="font-weight:400; font-size:11px; color:red;"> → Transita para processamento de <strong>${nextMonthName}</strong></small>
                </div>
              `);
            }
            return parts.length > 0 ? parts.join("") : "-";
          };
          html += `
            <tr class="s-row">
              <td class="s-name-col">${emp.abv_name}</td>
              <td style="text-align:center;">${subShiftDisplay}</td>
              <td style="text-align:center;">${prevSubShiftDisplay}</td>
              <td>${formatPeriod('BX', 's-val-sickleave')}</td>
              <td>${vacationInfo}</td>
              <td>${formatPeriod('LP', 's-val-parental')}</td>
              <td>${formatPeriod('LN', 's-val-disgust')}</td>
              <td>${formatAbsence('FJ', 's-val-f-just')}</td>
              <td>${formatAbsence('FI', 's-val-f-unjust')}</td>
            </tr>
          `;
        });
        tableBody.innerHTML = html || '<tr><td colspan="8" style="text-align:center;">Nenhum funcionário encontrado.</td></tr>';
        fixStickyHeaders();
      } catch (e) {
        console.error(e);
        tableBody.innerHTML =
          `<tr><td colspan="8" style="color:red;text-align:center;">Erro ao carregar dados: ${e.message}</td></tr>`;
      }
    }
    function chooseSalaryMapType(formatLabel) {
      return new Promise(resolve => {
        const isPdf = formatLabel === "PDF";
        const opt = `display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px;
                     padding: 10px 12px; margin-bottom: 8px; cursor: pointer; transition: 0.15s; font-family: inherit;`;
        const ico = `font-size: 20px; color: #2b6ca3; width: 24px; text-align: center;`;
        const overlay = document.createElement("div");
        overlay.style.cssText = "position: fixed; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; z-index: 9999;";
        overlay.innerHTML = `
          <div class="major-card" style="width: 420px; max-width: 95vw; max-height: 90vh; overflow-y: auto; margin: 0;">
            <div class="major-card-header header-red" style="display: flex; align-items: center; justify-content: space-between;">
              <span>
                <i class="fa-solid ${isPdf ? "fa-file-pdf" : "fa-file-excel"}" style="margin-right: 6px;"></i>
                EMITIR MAPA (${formatLabel})
              </span>
              <span class="sm-close" title="Fechar" style="cursor: pointer; font-size: 18px; line-height: 1; padding: 0 4px;"><i class="fa-solid fa-xmark"></i></span>
            </div>
            <div class="major-card-body">
              <div style="font-weight: bold; font-size: 13px; margin-bottom: 10px;">Selecione o tipo de mapa a emitir:</div>
              <button type="button" class="sm-option" data-type="full" style="${opt}">
                <i class="fa-solid fa-table-list" style="${ico}"></i>
                <span>
                  <strong style="display: block; font-size: 13px; color: #1e293b;">Mapa Integral</strong>
                  <span style="font-size: 11px; color: #64748b;">Subsídios de turno, baixas, férias, licenças e faltas</span>
                </span>
              </button>
              <button type="button" class="sm-option" data-type="summary" style="${opt} margin-bottom: 0;">
                <i class="fa-solid fa-file-lines" style="${ico}"></i>
                <span>
                  <strong style="display: block; font-size: 13px; color: #1e293b;">Mapa Resumido</strong>
                  <span style="font-size: 11px; color: #64748b;">Apenas funcionários com direito a subsídio de turno</span>
                </span>
              </button>
            </div>
            <div class="major-card-footer" style="display: flex; justify-content: flex-end; gap: 5px;">
              <button type="button" class="btn btn-danger sm-cancel"><i class="fa-solid fa-ban" style="margin-right: 5px;"></i>Cancelar</button>
            </div>
          </div>
        `;
        const close = (value) => {
          document.removeEventListener("keydown", onKey);
          overlay.remove();
          resolve(value);
        };
        const onKey = (e) => { if (e.key === "Escape") close(null); };
        overlay.querySelectorAll(".sm-option").forEach(b => {
          b.addEventListener("mouseenter", () => { b.style.borderColor = "#2b6ca3"; b.style.background = "#eef4fa"; });
          b.addEventListener("mouseleave", () => { b.style.borderColor = "#cbd5e1"; b.style.background = "#f8fafc"; });
        });
        overlay.addEventListener("click", (e) => {
          const opt = e.target.closest(".sm-option");
          if (opt) return close(opt.dataset.type);
          if (e.target.closest(".sm-cancel") || e.target.closest(".sm-close")) close(null);
        });
        document.addEventListener("keydown", onKey);
        document.body.appendChild(overlay);
      });
    }
    function collectSalaryMapRows(mapType) {
      const extractCards = (cell) => {
        const cards = cell.querySelectorAll(".s-card-base");
        if (cards.length === 0) return "-";
        return Array.from(cards).map(c => c.innerText.trim().replace(/[\n\r\t]+/g, " ")).join("\n");
      };
      const extractBadge = (cell) => {
        const badge = cell.querySelector(".s-status-badge");
        return badge ? badge.innerText.trim() : "-";
      };
      const employees = [];
      document.querySelectorAll("#salary-table-body tr").forEach(row => {
        const cells = row.querySelectorAll("td");
        if (cells.length < 9) return;
        const subShiftCurrent = extractBadge(cells[1]);
        const subShiftPrevious = extractBadge(cells[2]);
        if (mapType === "summary" && subShiftCurrent === "SEM DIREITO") return;
        employees.push({name: cells[0].innerText.trim(), subShiftCurrent, subShiftPrevious, casualties: extractCards(cells[3]), vacations: extractCards(cells[4]), parental: extractCards(cells[5]), disgust: extractCards(cells[6]),
                        justified: extractCards(cells[7]), unjustified: extractCards(cells[8])});
      });
      return employees;
    }
    async function exportSalaryMap(event, format) {
      const isPdf = format === "pdf";
      const btn = event?.target?.closest("button");
      const mapType = await chooseSalaryMapType(isPdf ? "PDF" : "Excel");
      if (!mapType) return;
      const originalHTML = btn ? btn.innerHTML : "";
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="margin-right: 6px;"></i>${isPdf ? "A Gerar Mapa..." : "A Exportar..."}`;
      }
      try {
        const year = parseInt(document.getElementById("salary-year-filter").value);
        const monthValue = parseInt(document.getElementById("salary-month-filter").value);
        const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        const monthName = monthNames[monthValue - 1];
        const employees = collectSalaryMapRows(mapType);
        const isSummary = mapType === "summary";
        const typeLabel = isSummary ? "resumido" : "integral";
        showLoadingPopup(`A gerar mapa salarial ${typeLabel} em formato ${isPdf ? "PDF" : "EXCEL"} para ${monthName} de ${year}...`);
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({mode: isPdf ? "salary_map" : "salary_map_xlsx", mapType, year, month: monthValue, employees})
        });
        if (!response.ok) throw new Error("Erro na resposta da API");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Mapa_Salarial${isSummary ? "_Resumido" : ""}_${monthName}_${year}.${isPdf ? "pdf" : "xlsx"}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Mapa salarial ${typeLabel} para ${monthName} de ${year} gerado com sucesso.`);
        }, 400);
      } catch (error) {
        hideLoadingPopup();
        console.error("Erro ao gerar mapa salarial:", error);
        showPopup('popup-danger', `Erro ao gerar ${isPdf ? "mapa salarial" : "Excel"}.`);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalHTML;
        }
      }
    }
    function exportSalaryMapPDF(event) { return exportSalaryMap(event, "pdf"); }
    function exportSalaryMapXlsx(event) { return exportSalaryMap(event, "xlsx"); }
    document.querySelectorAll(".sidebar-sub-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const access = btn.dataset.access;
        if (access === "Processamento Salarial") {
          createSalaryProcessingMap();
        }
      });
    });
    /* ================================
    FASE 08 - ANNUAL FRAMEWORK EIPs
    =============================== */
    async function createEIPAnnualShiftMap() {
      const cardBody = document.querySelector("#annual-eip-shift-map .major-card-body");
      if (!cardBody) return;
      if (!document.getElementById("annual-core-css")) {
        const s = document.createElement("style");
        s.id = "annual-core-css";
        s.innerHTML = `
          .a-wrapper {font-family: 'Inter', sans-serif; color: #1e293b;}
          .a-title {font-size: 16px; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 8px;}
          .a-badge-rh {background: #1e293b; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 10px;}
          .a-container {max-height: 580px; overflow: auto; border: 1px solid #cbd5e1; border-radius: 8px; position: relative; scrollbar-width: none; -ms-overflow-style: none;}
          .a-container::-webkit-scrollbar {display: none;}
          .a-table {width: 100%; border-collapse: separate; border-spacing: 0; font-size: 10.5px; table-layout: fixed;}
          .a-table thead tr.a-month-header th {position: sticky; top: 0; z-index: 10; background: #1e293b; color: #fff; font-size: 11px; font-weight: 800; text-align: center;
                                               padding: 7px 2px; border-right: 2px solid #cbd5e1; letter-spacing: 0.5px;}
          .a-table thead tr.a-month-header th:last-child {border-right: none;}
          .a-table thead tr.a-month-header th {border-bottom: 2px solid #94a3b8;}
          .a-table td {border-bottom: 1px solid #b0bec5; border-right: 1px solid #b0bec5; padding: 4px 3px; text-align: center; vertical-align: middle; height: 22px; white-space: nowrap;}
          .a-table td.a-last-col {border-right: 2px solid #94a3b8;}
          .a-table td:last-child {border-right: none;}
          .a-col-day {font-weight: 700; font-size: 10px; width: 18px; min-width: 18px; color: #334155;}
          .a-col-wd {font-size: 9.5px; width: 28px; min-width: 28px; color: #64748b;}
          .a-col-shift {font-size: 10px; width: 38px; min-width: 38px; font-weight: 600;}
          .a-eip01 {background-color: #dbeafe; color: #1d4ed8; border-radius: 3px; padding: 1px 3px; font-size: 11px; font-weight: 700;}
          .a-eip02 {background-color: #dcfce7; color: #15803d; border-radius: 3px; padding: 1px 3px; font-size: 11px; font-weight: 700;}
          .a-weekend {background-color: #f9e0b0;}
          .a-holiday {background-color: #f7c6c7;}
          .a-holiday-optional {background-color: #d6ecff;}
          .a-empty {background: #f8fafc;}
          .a-table tbody tr:hover td {background-color: #f1f5f9 !important;}
          .a-year-select {padding: 4px 8px; border-radius: 4px; border: 1px solid #cbd5e1; font-weight: 400; outline: none; cursor: pointer;}
          .a-footer {display: flex; justify-content: flex-end; margin-top: 12px; gap: 8px;}
          .a-btn {background: #1e293b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; transition: 0.2s;}
          .a-btn:hover {background: #334155;}
        `;
        document.head.appendChild(s);
      }
      if (!document.getElementById("annual-table-body")) {
        const defaultYear = new Date().getFullYear();
        let yearOptions = "";
        for (let y = 2026; y <= 2036; y++) {
          yearOptions += `<option value="${y}" ${y === defaultYear ? 'selected' : ''}>${y}</option>`;
        }
        const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
        const COL_DAY_W = 18, COL_WD_W = 28, COL_SHIFT_W = 38;
        const colgroup = "<colgroup>" + MONTHS.map(() => `<col style="width:${COL_DAY_W}px"><col style="width:${COL_WD_W}px"><col style="width:${COL_SHIFT_W}px">`).join("") + "</colgroup>";
        const monthHeaders = MONTHS.map(m => `<th colspan="3">${m.toUpperCase()}</th>`).join("");
        cardBody.innerHTML = `
          <div class="a-wrapper">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <div class="a-title" id="annual-map-title" style="margin:0;"><span class="a-badge-rh">RH</span> ENQUADRAMENTO ANUAL (EIPs) - ${defaultYear}</div>
              <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700;">
                <span>Ano:</span>
                <select id="annual-year-filter" class="a-year-select" onchange="loadEIPData()">${yearOptions}</select>
              </div>
            </div>
            <div class="a-container">
              <table class="a-table">${colgroup}
                <thead>
                  <tr class="a-month-header">${monthHeaders}</tr>
                </thead>
                <tbody id="annual-table-body">
                  <tr><td colspan="36" style="padding:40px; text-align:center;">⌛ A carregar mapa anual...</td></tr>
                </tbody>
              </table>
            </div>
            <div class="a-footer">
              <button class="a-btn" onclick="exportAnnualMap(event)"><i class="fa-solid fa-file-pdf" style="margin-right: 6px;"></i>Emitir Mapa</button>
            </div>
          </div>`;
      }
      loadEIPData();
    }
    async function loadEIPData() {
      const filterElem = document.getElementById("annual-year-filter");
      const year = filterElem ? parseInt(filterElem.value) : new Date().getFullYear();
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const tableBody = document.getElementById("annual-table-body");
      const titleElem = document.getElementById("annual-map-title");
      if (titleElem) titleElem.innerHTML = `<span class="a-badge-rh">RH</span> ENQUADRAMENTO ANUAL (EIPs) - ${year}`;
      tableBody.innerHTML = `<tr><td colspan="36" style="padding:40px; text-align:center;">⌛ A carregar dados de ${year}...</td></tr>`;
      const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
      const WEEKDAYS = ["DOM","SEG","TER","QUA","QUI","SEX","SÁB"];
      function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
      function getHolidays(y) {
        const fixed = [[1,1],[4,25],[5,1],[6,10],[8,15],[9,7],[10,5],[11,1],[12,1],[12,8],[12,25]];
        const a = y%19, b = Math.floor(y/100), c = y%100, d = Math.floor(b/4), e = b%4;
        const f = Math.floor((b+8)/25), g = Math.floor((b-f+1)/3), h = (19*a+b-d-g+15)%30;
        const i = Math.floor(c/4), k = c%4, l = (32+2*e+2*i-h-k)%7;
        const m = Math.floor((a+11*h+22*l)/451);
        const eMonth = Math.floor((h+l-7*m+114)/31);
        const eDay = ((h+l-7*m+114)%31)+1;
        const easter = new Date(y, eMonth-1, eDay);
        const addD = (dt, n) => { const r = new Date(dt); r.setDate(r.getDate()+n); return r; };
        const mobile = [addD(easter,-2), easter, addD(easter,60)];
        const set = new Set();
        const optionalSet = new Set();
        fixed.forEach(([mo,dy]) => set.add(`${mo}-${dy}`));
        mobile.forEach(dt => set.add(`${dt.getMonth()+1}-${dt.getDate()}`));
        const carnaval = addD(easter, -47);
        optionalSet.add(`${carnaval.getMonth()+1}-${carnaval.getDate()}`);
        return { set, optionalSet };
      }
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_eip_anual?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&order=month,day`,
          { headers: getSupabaseHeaders() }
        );
        const eipData = await res.json();
        if (!eipData || eipData.length === 0) {
          await checkAndSeedEIPYear(year);
          return;
        }
        window._eipCurrentData = {year, days: eipData.map(r => ({month: r.month, day: r.day, team: r.team }))};
        const eipMap = {};
        eipData.forEach(r => {eipMap[`${r.month}-${r.day}`] = r.team;});
        const holidays = getHolidays(year);
        const maxDays = 31;
        const monthDays = MONTHS.map((_, mi) => daysInMonth(year, mi + 1));
        const rowspanInserted = new Array(12).fill(false);
        let rows = "";
        for (let day = 1; day <= maxDays; day++) {
          rows += `<tr>`;
          MONTHS.forEach((_, mi) => {
            const month = mi + 1;
            const isLast = mi === 11;
            const lastClass = isLast ? '' : 'a-last-col';
            const totalDays = monthDays[mi];
            const emptySpan = maxDays - totalDays;
            if (rowspanInserted[mi]) return;
            if (day > totalDays && emptySpan > 0) {
              rowspanInserted[mi] = true;
              rows += `<td colspan="3" rowspan="${emptySpan}" class="${lastClass}" style="background:transparent;"></td>`;
              return;
            }
            const date = new Date(year, mi, day);
            const wd = date.getDay();
            const isWeekend = wd === 0 || wd === 6;
            const isHoliday = holidays.set.has(`${month}-${day}`);
            const isHolidayOpt = holidays.optionalSet.has(`${month}-${day}`);
            const bgCls = isHoliday ? 'a-holiday' : isHolidayOpt ? 'a-holiday-optional' : isWeekend ? 'a-weekend' : '';
            const team = eipMap[`${month}-${day}`] || '';
            const teamCls = team === 'EIP-01' ? 'a-eip01' : team === 'EIP-02' ? 'a-eip02' : '';
            rows += `<td class="a-col-day ${bgCls}">${String(day).padStart(2,'0')}</td>`;
            rows += `<td class="a-col-wd ${bgCls}">${WEEKDAYS[wd]}</td>`;
            rows += `<td class="a-col-shift ${lastClass} ${bgCls}"><span class="${teamCls}">${team}</span></td>`;
          });
          rows += `</tr>`;
        }
        tableBody.innerHTML = rows;
      } catch (err) {
        console.error("Erro no Mapa Anual EIP:", err);
        tableBody.innerHTML = `<tr><td colspan="36" style="color:red; text-align:center;">Erro: ${err.message}</td></tr>`;
      }
    }
    async function exportAnnualMap(event) {
      const btn = event?.target;
      const originalText = btn ? btn.innerText : "";
      if (btn) {
        btn.disabled = true;
        btn.innerText = "⌛ A Gerar Mapa...";
      }
      try {
        const data = window._eipCurrentData;
        if (!data || !data.days || data.days.length === 0) {
          hideLoadingPopup();
          showPopup('popup-danger', "Sem dados para exportar. Carregue o mapa primeiro.");
          return;
        }
        showLoadingPopup(`A gerar mapa de enquadramento anual para as EIPs para ${data.year}...`);
        const response = await fetch("https://cb360-online.vercel.app/api/employees_convert_and_send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({mode: "eip_annual_map", year: data.year, days: data.days, format: "pdf", municipalHoliday: sessionStorage.getItem("municipalHoliday") || "", municipalHolidayName: sessionStorage.getItem("municipalHolidayName") || ""})
        });
        if (!response.ok) throw new Error("Erro na resposta da API");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Enquadramento_EIPs_${data.year}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Mapa de enquadramento anual para as EIPs para ${data.year} gerado com sucesso.`);
        }, 400);
      } catch (error) {
        hideLoadingPopup();
        console.error("Erro ao gerar mapa EIP:", error);
        showPopup('popup-danger', "❌ Erro ao gerar mapa EIP.");
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerText = originalText;
        }
      }
    }
    async function checkAndSeedEIPYear(year) {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const checkRes = await fetch(
        `${SUPABASE_URL}/rest/v1/reg_eip_anual?corp_oper_nr=eq.${corpOperNr}&year=eq.${year}&limit=1`, {
          headers: getSupabaseHeaders()
        }
      );
      const checkData = await checkRes.json();
      if (checkData.length > 0) return;
      const confirmed = await showEIPSeedPopup(year);
      if (!confirmed) return;
      const prevYear = year - 1;
      const prevRes = await fetch(
        `${SUPABASE_URL}/rest/v1/reg_eip_anual?corp_oper_nr=eq.${corpOperNr}&year=eq.${prevYear}&month=eq.12&order=day.desc&limit=4`, {
          headers: getSupabaseHeaders()
        }
      );
      const prevData = await prevRes.json();
      const PATTERN = ["EIP-01", "EIP-01", "EIP-02", "EIP-02"];
      let startPatternIndex = 0;
      if (prevData && prevData.length > 0) {
        const lastDays = prevData.sort((a, b) => b.day - a.day);
        const lastTeam = lastDays[0].team;
        let consecutiveCount = 0;
        for (let i = 0; i < lastDays.length; i++) {
          if (lastDays[i].team === lastTeam) consecutiveCount++;
          else break;
        }
        consecutiveCount = Math.min(consecutiveCount, 2);
        if (lastTeam === "EIP-02") {
          startPatternIndex = consecutiveCount === 1 ? 1 : 2;
        } else {
          startPatternIndex = consecutiveCount === 1 ? 3 : 0;
        }
      }
      const records = [];
      let patternIndex = startPatternIndex;
      for (let month = 1; month <= 12; month++) {
        const daysInMonth = new Date(year, month, 0).getDate();
        for (let day = 1; day <= daysInMonth; day++) {
          records.push({corp_oper_nr: corpOperNr, year: year, month: month, day: day, team: PATTERN[patternIndex % 4]}); patternIndex++;
        }
      }
      const BATCH_SIZE = 500;
      for (let i = 0; i < records.length; i += BATCH_SIZE) {
        const batch = records.slice(i, i + BATCH_SIZE);
        const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_eip_anual`, {
          method: "POST",
          headers: { ...getSupabaseHeaders(), "Prefer": "return=minimal" },
          body: JSON.stringify(batch)
        });
        if (!res.ok) {
          const err = await res.text();
          console.error("Erro ao inserir lote:", err);
          alert("Erro ao gerar enquadramento. Tente novamente.");
          return;
        }
      }
      loadEIPData();
    }
    function showEIPSeedPopup(year) {
      return new Promise((resolve) => {
        const existing = document.getElementById("eip-seed-popup");
        if (existing) existing.remove();
        const overlay = document.createElement("div");
        overlay.id = "eip-seed-popup";
        Object.assign(overlay.style, {
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)", zIndex: 9999,
          display: "flex", alignItems: "center", justifyContent: "center"
        });
        overlay.innerHTML = `
          <div style="background:#fff; border-radius:10px; padding:32px; max-width:420px; width:90%; box-shadow:0 20px 60px rgba(0,0,0,0.3); font-family:'Inter',sans-serif;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:16px;">
              <span style="background:#c62828; color:#fff; padding:2px 7px; border-radius:5px; font-size:10px; font-weight:800;">RH</span>
              <span style="font-size:15px; font-weight:800; color:#1e293b;">ENQUADRAMENTO EIPs</span>
            </div>
            <p style="color:#475569; font-size:13px; line-height:1.6; margin-bottom:8px;">
              Não existem registos de enquadramento para <strong>${year}</strong>.
            </p>
            <p style="color:#475569; font-size:13px; line-height:1.6; margin-bottom:24px;">
              Deseja gerar automaticamente o enquadramento para as EIP para ${year},
              com continuação da sequência de ${year - 1}?
            </p>
            <div style="display:flex; justify-content:flex-end; gap:10px;">
              <button id="eip-seed-no" style="padding:10px 20px; border-radius:6px; border:1px solid #cbd5e1; background:#fff; color:#475569; font-weight:600; font-size:13px; cursor:pointer;">
                Não
              </button>
              <button id="eip-seed-yes" style="padding:10px 20px; border-radius:6px; border:none; background:#1e293b; color:#fff; font-weight:600; font-size:13px; cursor:pointer;">
                ✅ Sim, Gerar
              </button>
            </div>
          </div>`;
        document.body.appendChild(overlay);
        document.getElementById("eip-seed-yes").addEventListener("click", () => {
          overlay.remove();
          resolve(true);
        });
        document.getElementById("eip-seed-no").addEventListener("click", () => {
          overlay.remove();
          resolve(false);
          const filterElem = document.getElementById("annual-year-filter");
          if (filterElem) filterElem.value = new Date().getFullYear();
          loadEIPData();
        });
      });
    }
    document.querySelectorAll(".sidebar-sub-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const access = btn.dataset.access;
        if (access === "Enquadramento EIPs") {
          createEIPAnnualShiftMap();
        }
      });
    });
    /* ================================
    FASE 09 - EMPLOYEE REGISTRATIONS
    =============================== */
    async function createEmployeeRegistration() {
      const cardBody = document.querySelector("#employee-registration .major-card-body");
      if (!cardBody) return;
      if (!document.getElementById("reg-core-css")) {
        const s = document.createElement("style");
        s.id = "reg-core-css";
        s.innerHTML = `
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
          .reg-wrapper {font-family: 'DM Sans', sans-serif; color: #1e293b;}
          .reg-stats {display: flex; gap: 10px; margin-bottom: 20px;}
          .reg-stat-card {flex: 1; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 16px; display: flex; align-items: center; gap: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.04);}
          .reg-stat-icon {width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;}
          .reg-stat-icon.total {background: #eff6ff;}
          .reg-stat-icon.active {background: #f0fdf4;}
          .reg-stat-icon.inactive {background: #fef2f2;}
          .reg-stat-val {font-size: 22px; font-weight: 700; line-height: 1;}
          .reg-stat-lbl {font-size: 11px; color: #94a3b8; font-weight: 500; margin-top: 2px;}
          .reg-form-card {background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05);}
          .reg-form-header {background: #1e293b; padding: 14px 20px; display: flex; align-items: center; gap: 10px;}
          .reg-form-header-title {font-size: 13px; font-weight: 700; color: #fff; letter-spacing: 0.5px; text-transform: uppercase;}
          .reg-form-header-badge {background: rgba(255,255,255,0.15); color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700;}
          .reg-form-body {padding: 20px;}
          .reg-grid {display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px;}
          .reg-field {display: flex; flex-direction: column; gap: 5px;}
          .reg-label {font-size: 11px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;}
          .reg-input, .reg-select {width: 100%; padding: 9px 12px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 13px; font-family: 'DM Sans', sans-serif; color: #1e293b; background: #f8fafc;
                                   outline: none; transition: border-color 0.2s, background 0.2s, box-shadow 0.2s; box-sizing: border-box;}
          .reg-input:focus, .reg-select:focus {border-color: #1e293b; background: #fff; box-shadow: 0 0 0 3px rgba(30,41,59,0.08);}
          .reg-input::placeholder {color: #cbd5e1;}
          .reg-form-footer {display: flex; justify-content: flex-end; gap: 8px; padding: 14px 20px; border-top: 1px solid #f1f5f9; background: #f8fafc;}
          .reg-btn {border: none; padding: 9px 20px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 13px; font-family: 'DM Sans', sans-serif;
                    transition: all 0.2s; display: flex; align-items: center; gap: 6px;}
          .reg-btn-primary {background: #1e293b; color: #fff;}
          .reg-btn-primary:hover {background: #0f172a; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(30,41,59,0.25);}
          .reg-btn-secondary {background: #fff; color: #64748b; border: 1.5px solid #e2e8f0;}
          .reg-btn-secondary:hover {background: #f1f5f9;}
          .reg-btn-edit {background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;}
          .reg-btn-edit:hover {background: #dbeafe;}
          .reg-btn-sm {padding: 5px 12px; font-size: 11px;}
          .reg-table-card {background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.05);}
          .reg-table-header {padding: 14px 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f1f5f9;}
          .reg-table-title {font-size: 13px; font-weight: 700; color: #1e293b; display: flex; align-items: center; gap: 8px; text-transform: uppercase; letter-spacing: 0.5px;}
          .reg-badge-rh {background: #1e293b; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 10px;}
          .reg-search {padding: 7px 12px 7px 34px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 12px; font-family: 'DM Sans', sans-serif; color: #1e293b;
                       background: #f8fafc url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat 10px center; outline: none; transition: border-color 0.2s; width: 220px;}
          .reg-search:focus {border-color: #1e293b; background-color: #fff;}
          .reg-table-wrapper {max-height: 400px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #e2e8f0 transparent;}
          .reg-table {width: 100%; border-collapse: collapse; font-size: 12.5px;}
          .reg-table thead th {position: sticky; top: 0; background: #f8fafc; color: #64748b; padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; 
                               white-space: nowrap; border-bottom: 1px solid #e2e8f0;}
          .reg-table tbody tr {border-bottom: 1px solid #f8fafc; transition: background 0.15s;}
          .reg-table tbody tr:hover {background: #f8fafc;}
          .reg-table tbody td {padding: 10px 14px; color: #334155; vertical-align: middle;}
          .reg-avatar {width: 30px; height: 30px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; color: #fff; 
                       flex-shrink: 0; margin-right: 8px;}
          .reg-name-cell {display: flex; align-items: center;}
          .reg-badge {display: inline-block; padding: 3px 9px; border-radius: 20px; font-size: 10px; font-weight: 700;}
          .reg-badge-active {background: #dcfce7; color: #15803d;}
          .reg-badge-inactive {background: #fee2e2; color: #991b1b;}
          .reg-func-badge {display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; background: #f1f5f9; color: #475569;}
          .reg-empty {padding: 50px; text-align: center; color: #94a3b8; font-size: 13px;}
        `;
        document.head.appendChild(s);
      }
      cardBody.innerHTML = `
        <div class="reg-wrapper">
          <div class="reg-stats" id="reg-stats-bar">
            <div class="reg-stat-card">
              <div class="reg-stat-icon total">👥</div>
              <div>
                <div class="reg-stat-val" id="reg-stat-total">—</div>
                <div class="reg-stat-lbl">Total</div>
              </div>
            </div>
            <div class="reg-stat-card">
              <div class="reg-stat-icon active">✅</div>
              <div>
                <div class="reg-stat-val" id="reg-stat-active" style="color:#16a34a;">—</div>
                <div class="reg-stat-lbl">Ativos</div>
              </div>
            </div>
            <div class="reg-stat-card">
              <div class="reg-stat-icon inactive">🔴</div>
              <div>
                <div class="reg-stat-val" id="reg-stat-inactive" style="color:#dc2626;">—</div>
                <div class="reg-stat-lbl">Inativos</div>
              </div>
            </div>
          </div>
          <div class="reg-form-card">
            <div class="reg-form-header">
              <span class="reg-form-header-badge">RH</span>
              <span class="reg-form-header-title" id="reg-form-title">Novo Funcionário</span>
            </div>
            <div class="reg-form-body">
              <div class="reg-grid">
                <div class="reg-field">
                  <label class="reg-label">Nº Interno</label>
                  <input type="text" id="reg-n-int" class="reg-input" placeholder="Ex: 001">
                </div>
                <div class="reg-field">
                  <label class="reg-label">Nome</label>
                  <input type="text" id="reg-name" class="reg-input" placeholder="Nome completo abreviado">
                </div>
                <div class="reg-field">
                  <label class="reg-label">Função</label>
                  <select id="reg-function" class="reg-select">
                    <option value="">— Selecionar —</option>
                    <option value="Comando">COMANDO</option>
                    <option value="Coordenador">COORDENADOR</option>
                    <option value="Secretariado">SECRETARIADO</option>
                    <option value="TAT">TAT</option>
                    <option value="TAS">TAS</option>
                    <option value="OPTEL">OPTEL</option>
                    <option value="EIP">EIP</option>
                  </select>
                </div>
                <div class="reg-field">
                  <label class="reg-label">Equipa</label>
                  <select id="reg-team" class="reg-select">
                    <option value="">— Selecionar —</option>
                    <option value="Comando">COMANDO</option>
                    <option value="Coordenação">COORDENAÇÃO</option>
                    <option value="Secretariado">SECRETARIADO</option>
                    <optgroup label="Grupos (Configuração de Turnos)" id="reg-team-groups"></optgroup>
                  </select>
                </div>
                <div class="reg-field">
                  <label class="reg-label">Data de Entrada</label>
                  <input type="date" id="reg-entry-date" class="reg-input">
                </div>
                <div class="reg-field">
                  <label class="reg-label">Data de Saída</label>
                  <input type="date" id="reg-exit-date" class="reg-input">
                </div>
              </div>
            </div>
            <div class="reg-form-footer">
              <button class="reg-btn reg-btn-secondary" id="reg-clear-btn">↩ Limpar</button>
              <button class="reg-btn reg-btn-primary" id="reg-save-btn">💾 Guardar</button>
            </div>
          </div>
          <div class="reg-table-card">
            <div class="reg-table-header">
              <div class="reg-table-title">
                <span class="reg-badge-rh">RH</span> Lista de Funcionários
              </div>
              <input type="text" id="reg-search" class="reg-search" placeholder="Pesquisar...">
            </div>
            <div class="reg-table-wrapper">
              <table class="reg-table">
                <thead>
                  <tr>
                    <th style="width:60px;">Nº</th>
                    <th>Nome</th>
                    <th style="width:90px;">Função</th>
                    <th style="width:80px;">Equipa</th>
                    <th style="width:70px;">Estado</th>
                    <th style="width:95px;">Ações</th>
                  </tr>
                </thead>
                <tbody id="reg-table-body">
                  <tr><td colspan="6" class="reg-empty">⌛ A carregar funcionários...</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      setTimeout(() => {
        document.getElementById("reg-entry-date").value = "";
        document.getElementById("reg-exit-date").value = "";
      }, 0);
      /* equipas: os grupos configurados da corporação */
      try { await loadEmployeeGroups(); } catch (e) { console.warn("Cadastro: grupos não carregados:", e.message); }
      const escO = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);
      document.getElementById("reg-team-groups").innerHTML = EMP_GROUPS.map(g => `<option value="grp:${escO(g.code)}">${escO(String(g.title || g.code).toUpperCase())}</option>`).join("");
      document.getElementById("reg-team").addEventListener("change", () => regSyncFunction());
      document.getElementById("reg-save-btn").addEventListener("click", saveEmployee);
      document.getElementById("reg-clear-btn").addEventListener("click", clearRegForm);
      document.getElementById("reg-search").addEventListener("input", filterRegTable);
      await loadEmployees();
    }
    const AVATAR_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#84cc16', '#f97316', '#6366f1'];
    function avatarColor(name) {
      let h = 0;
      for (let i = 0; i < (name || "").length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffffff;
      return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
    }
    let __regEditingNInt = null;
    /* grupo com função numerada: a função é dada pelo grupo (ex.: EP101), não se escolhe */
    function regSyncFunction(currentFunc) {
      const sel = document.getElementById("reg-function"), teamV = document.getElementById("reg-team")?.value || "";
      if (!sel) return;
      const g = teamV.startsWith("grp:") ? EMP_GROUPS.find(x => x.code === teamV.slice(4)) : null;
      sel.querySelector('option[value="__num"]')?.remove();
      if (g && g.numbering === "function") {
        const o = document.createElement("option");
        o.value = "__num";
        o.textContent = currentFunc || `Numerada (${String((g.team_prefixes || [])[0] || g.code).toUpperCase()}…)`;
        sel.appendChild(o);
        sel.value = "__num";
        sel.disabled = true;
      } else {
        sel.disabled = false;
        if (sel.value === "__num") sel.value = "";
      }
    }
    function clearRegForm() {
      __regEditingNInt = null;
      document.getElementById("reg-n-int").value = "";
      document.getElementById("reg-n-int").disabled = false;
      document.getElementById("reg-name").value = "";
      document.getElementById("reg-function").value = "";
      document.getElementById("reg-team").value = "";
      regSyncFunction();
      document.getElementById("reg-entry-date").value = "";
      document.getElementById("reg-exit-date").value = "";
      document.getElementById("reg-save-btn").textContent = "💾 Guardar";
      const title = document.getElementById("reg-form-title");
      if (title) title.textContent = "Novo Funcionário";
      const formHeader = document.querySelector(".reg-form-header");
      if (formHeader) formHeader.style.background = "#1e293b";
    }
    async function loadEmployees() {
      const tbody = document.getElementById("reg-table-body");
      if (!tbody) return;
      tbody.innerHTML = `<tr><td colspan="6" class="reg-empty">⌛ A carregar...</td></tr>`;
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&order=n_int.asc`, {
            headers: getSupabaseHeaders()
          }
        );
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
          tbody.innerHTML = `<tr><td colspan="6" class="reg-empty">Nenhum funcionário registado.</td></tr>`;
          updateRegStats([]);
          return;
        }
        window._regAllEmployees = data;
        renderRegTable(data);
        updateRegStats(data);
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="6" class="reg-empty" style="color:#dc2626;">Erro: ${err.message}</td></tr>`;
      }
    }
    function updateRegStats(data) {
      const today = new Date(); today.setHours(0,0,0,0);
      const total = data.length;
      const active = data.filter(e => !e.exit_date || new Date(e.exit_date.split("T")[0]) >= today).length;
      const inactive = total - active;
      const el = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      el("reg-stat-total", total);
      el("reg-stat-active", active);
      el("reg-stat-inactive", inactive);
    }
    function renderRegTable(data) {
      const tbody = document.getElementById("reg-table-body");
      if (!tbody) return;
      const today = new Date(); today.setHours(0,0,0,0);
      tbody.innerHTML = data.map(emp => {
        const exitDate = emp.exit_date ? new Date(emp.exit_date.split("T")[0]) : null;
        const isActive = !exitDate || exitDate >= today;
        const badge = isActive
          ? `<span class="reg-badge reg-badge-active">Ativo</span>`
          : `<span class="reg-badge reg-badge-inactive">Inativo</span>`;
        const initials = (emp.abv_name || "?").charAt(0).toUpperCase();
        const color = avatarColor(emp.abv_name || "");
        return `
          <tr>
            <td style="font-weight:700; color:#64748b;">${String(emp.n_int).padStart(3,"0")}</td>
            <td>
              <div class="reg-name-cell">
                <span class="reg-avatar" style="background:${color};">${initials}</span>
                <span style="font-weight:600;">${emp.abv_name || "—"}</span>
              </div>
            </td>
            <td><span class="reg-func-badge">${emp.function || "—"}</span></td>
            <td style="color:#64748b; font-size:12px;">${emp.team || "—"}</td>
            <td>${badge}</td>
            <td>
              <button class="reg-btn reg-btn-edit reg-btn-sm" onclick="editEmployee(${emp.n_int})">✏️ Editar</button>
            </td>
          </tr>
        `;
      }).join("");
    }
    function filterRegTable() {
      const q = (document.getElementById("reg-search")?.value || "").toLowerCase();
      const all = window._regAllEmployees || [];
      const filtered = q
        ? all.filter(e => String(e.n_int).includes(q) || (e.abv_name || "").toLowerCase().includes(q) || (e.function || "").toLowerCase().includes(q) || (e.team || "").toLowerCase().includes(q))
        : all;
      renderRegTable(filtered);
    }
    function editEmployee(nInt) {
      const emp = (window._regAllEmployees || []).find(e => e.n_int == nInt);
      if (!emp) return;
      __regEditingNInt = nInt;
      const nIntField = document.getElementById("reg-n-int");
      nIntField.value = String(emp.n_int).padStart(3, "0");
      nIntField.disabled = true;
      document.getElementById("reg-name").value = emp.abv_name || "";
      let funcDisplay = emp.function || "";
      if (funcDisplay === "COM") funcDisplay = "Comando";
      else if (funcDisplay === "CRD") funcDisplay = "Coordenador";
      else if (funcDisplay === "SEC") funcDisplay = "Secretariado";
      document.getElementById("reg-function").value = funcDisplay;
      let teamDisplay = emp.team || "";
      if (teamDisplay === "COM") teamDisplay = "Comando";
      else if (teamDisplay === "CRD") teamDisplay = "Coordenação";
      else if (teamDisplay === "SEC") teamDisplay = "Secretariado";
      else { const g = getGroupByTeam(teamDisplay); if (g) teamDisplay = `grp:${g.code}`; }
      document.getElementById("reg-team").value = teamDisplay;
      regSyncFunction(emp.function || "");
      document.getElementById("reg-entry-date").value = emp.entry_date ? emp.entry_date.split("T")[0] : "";
      document.getElementById("reg-exit-date").value = emp.exit_date ? emp.exit_date.split("T")[0] : "";
      document.getElementById("reg-save-btn").textContent = "💾 Atualizar";
      function calcAntiguidade(entryDateStr) {
        if (!entryDateStr) return null;
        const entry = new Date(entryDateStr.split("T")[0]);
        const today = new Date();
        let years = today.getFullYear() - entry.getFullYear();
        let months = today.getMonth() - entry.getMonth();
        if (months < 0) { years--; months += 12; }
        const parts = [];
        if (years > 0) parts.push(`${years} ano${years !== 1 ? "s" : ""}`);
        if (months > 0) parts.push(`${months} ${months !== 1 ? "meses" : "mês"}`);
        if (parts.length === 0) parts.push("< 1 mês");
        return parts.join(" e ");
      }
      const title = document.getElementById("reg-form-title");
      if (title) {
        const ant = calcAntiguidade(emp.entry_date);
        title.innerHTML = `Editar — ${emp.abv_name}${ant ? `<span style="font-weight:400; opacity:0.65; font-size:13px; margin-left:10px;">⏱ ${ant} DE ANTIGUIDADE.</span>` : ""}`;
      }
      const formHeader = document.querySelector(".reg-form-header");
      if (formHeader) formHeader.style.background = "#7f1d1d";
      const container = document.querySelector("#employee-registration .major-card-body");
      if (container) {
        container.scrollTop = 0;
        container.scrollIntoView({behavior: "smooth", block: "start"});
      }
      const formCard = document.querySelector(".reg-form-card");
      if (formCard) {
        const yOffset = -140;
        const y = formCard.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({top: y, behavior: "smooth"});
      }
    }
    async function saveEmployee() {
      const nInt = document.getElementById("reg-n-int").value.trim();
      const name = document.getElementById("reg-name").value.trim();
      const funcRaw = document.getElementById("reg-function").value;
      const teamRaw = document.getElementById("reg-team").value;
      const entryDate = document.getElementById("reg-entry-date").value;
      const exitDate = document.getElementById("reg-exit-date").value;
      if (!nInt || !name) {
        showPopup('popup-danger', "Nº Interno e Nome são obrigatórios.");
        return;
      }
      if (entryDate && exitDate && new Date(exitDate) < new Date(entryDate)) {
        showPopup('popup-danger', "A Data de Saída não pode ser anterior à Data de Entrada.");
        return;
      }
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const saveBtn = document.getElementById("reg-save-btn");
      saveBtn.disabled = true;
      saveBtn.textContent = "A guardar...";
      try {
        const allRes = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}&select=function,team,n_int,exit_date`, {
            headers: getSupabaseHeaders()
          }
        );
        const allEmps = await allRes.json();
        if (!__regEditingNInt) {
          if (allEmps.some(e => e.n_int == nInt)) {
            showPopup('popup-danger', "Nº interno já existe nesta corporação.");
            saveBtn.disabled = false;
            saveBtn.textContent = "💾 Guardar";
            return;
          }
        }
        /* equipa e função: Comando / Coordenação / Secretariado são fixos; os grupos vêm da Configuração de Turnos
           (numeração: "team" = equipa numerada com o 1.º prefixo; "function" = equipa fixa e função numerada; "none" = equipa fixa) */
        const FUNCTION_MAP = {"Comando": "COM", "Coordenador": "CRD", "Secretariado": "SEC", "TAS": "TAS", "TAT": "TAT", "OPTEL": "OPTEL"};
        const TEAM_MAP = {"Comando": "COM", "Coordenação": "CRD", "Secretariado": "SEC"};
        const empAtual = __regEditingNInt ? allEmps.find(e => e.n_int == __regEditingNInt) : null;
        let func = FUNCTION_MAP[funcRaw] || (funcRaw === "__num" ? "" : funcRaw);
        let team = teamRaw;
        const grp = teamRaw.startsWith("grp:") ? EMP_GROUPS.find(g => g.code === teamRaw.slice(4)) : null;
        if (TEAM_MAP[teamRaw]) {
          team = TEAM_MAP[teamRaw];
        } else if (grp) {
          const prefix = normalizeTeam((grp.team_prefixes || [])[0] || grp.code);
          const esc = v => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const rxNum = new RegExp(`^${esc(prefix)}(\\d+)$`);
          const inGroup = e => getGroupByTeam(e.team) === grp;
          const nextNum = (vals, reuseFree) => {
            const nums = vals.map(v => (String(v || "").toUpperCase().match(rxNum) || [])[1]).filter(Boolean).map(n => parseInt(n, 10));
            if (reuseFree.length) return Math.min(...reuseFree);
            return (nums.length ? Math.max(...nums) : 0) + 1;
          };
          const alreadyIn = empAtual && inGroup(empAtual);
          /* limite de elementos ativos do grupo (só para quem entra agora no grupo) */
          if (!alreadyIn && grp.max_active > 0 && allEmps.filter(e => inGroup(e) && !e.exit_date).length >= grp.max_active) {
            showPopup('popup-danger', `${grp.title} já tem ${grp.max_active} elementos ativos.`);
            saveBtn.disabled = false;
            saveBtn.textContent = __regEditingNInt ? "💾 Atualizar" : "💾 Guardar";
            return;
          }
          if (grp.numbering === "function") {
            team = grp.fixed_team || prefix;
            if (alreadyIn && rxNum.test(String(empAtual.function || "").toUpperCase())) func = empAtual.function;
            else {
              /* reaproveita o número mais baixo de quem já saiu; senão, o seguinte */
              const used = allEmps.filter(e => inGroup(e));
              const free = used.filter(e => e.exit_date).map(e => (String(e.function || "").toUpperCase().match(rxNum) || [])[1]).filter(Boolean).map(n => parseInt(n, 10))
                .filter(n => !used.some(x => !x.exit_date && (String(x.function || "").toUpperCase().match(rxNum) || [])[1] && parseInt(String(x.function).toUpperCase().match(rxNum)[1], 10) === n));
              func = `${prefix}${String(nextNum(used.map(e => e.function), free)).padStart(2, "0")}`;
            }
          } else if (grp.numbering === "none") {
            team = grp.fixed_team || prefix;
          } else {
            team = alreadyIn && rxNum.test(normalizeTeam(empAtual.team)) ? empAtual.team : `${prefix}${String(nextNum(allEmps.map(e => normalizeTeam(e.team)), [])).padStart(2, "0")}`;
          }
        }
        const payload = {n_int: parseInt(nInt, 10), abv_name: name, function: func || null, team: team || null, entry_date: entryDate || null, exit_date: exitDate || null, corp_oper_nr: corpOperNr};
        let res;
        if (__regEditingNInt) {
          res = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees?n_int=eq.${__regEditingNInt}&corp_oper_nr=eq.${corpOperNr}`, {
            method: "PATCH",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
            body: JSON.stringify(payload)
          });
        } else {
          res = await fetch(`${SUPABASE_URL}/rest/v1/reg_employees`, {
            method: "POST",
            headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "return=minimal"},
            body: JSON.stringify(payload)
          });
        }
        if (!res.ok) throw new Error(await res.text());
        showPopup('popup-success', __regEditingNInt ? "Funcionário atualizado!" : "Funcionário registado!");
        clearRegForm();
        await loadEmployees();
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', "Erro: " + err.message);
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = __regEditingNInt ? "💾 Atualizar" : "💾 Guardar";
      }
    }
    document.querySelectorAll(".sidebar-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.access === "Cadastro de Funcionários") {
          createEmployeeRegistration();
        }
      });
    });
    /* ================================
    FASE 10 - DASHBOARD
    =============================== */
    async function createRHDashboard() {
      const cardBody = document.querySelector("#dashboard-rh .major-card-body");
      if (!cardBody) {
        console.error("❌ Card body não encontrado!");
        return;
      }
      if (!document.getElementById("dashboard-core-css")) {
        const s = document.createElement("style");
        s.id = "dashboard-core-css";
        s.innerHTML = `
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
          .dash-title {font-size: 16px; font-weight: 800; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; font-family: 'Inter', sans-serif; color: #1e293b;}
          .dash-badge-rh {font-family: 'Inter', sans-serif;}
          .dash-wrapper {font-family: 'Plus Jakarta Sans', sans-serif; color: #1e293b; background: linear-gradient(135deg, #f0f4ff 0%, #fafbff 60%, #f0f7f4 100%); padding: 24px;
                         border-radius: 16px; min-height: 100%;}
          .dash-filters {display: flex; align-items: center; gap: 12px; margin-bottom: 24px; flex-wrap: wrap;}
          .dash-filter-label {font-size: 18px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;}
          .dash-filter-select {padding: 8px 14px; border: 1.5px solid rgba(99,102,241,0.25); border-radius: 10px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px;
                               font-weight: 600; color: #1e293b; background: rgba(255,255,255,0.85); backdrop-filter: blur(8px); cursor: pointer; outline: none;
                               transition: border-color 0.2s, box-shadow 0.2s; box-shadow: 0 2px 8px rgba(99,102,241,0.08);}
          .dash-filter-select:focus {border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,0.15);}
          .dash-cards {display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px;}
          @media (max-width: 1200px) {.dash-cards {grid-template-columns: repeat(2, 1fr);}}
          @media (max-width: 600px) {.dash-cards {grid-template-columns: 1fr;}}
          .dash-card {position: relative; background: rgba(255, 255, 255, 0.55); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1.5px solid rgba(255, 255, 255, 0.85);
                      border-radius: 20px; padding: 22px 20px 18px; box-shadow: 0 8px 32px rgba(99,102,241,0.08), 0 2px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9); overflow: hidden;
                      transition: transform 0.25s, box-shadow 0.25s;}
          .dash-card:hover {transform: translateY(-4px); box-shadow: 0 16px 40px rgba(99,102,241,0.14), 0 4px 12px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9);}
          .dash-card::before {content: ''; position: absolute; top: -40px; right: -40px; width: 100px; height: 100px; border-radius: 50%; opacity: 0.12;}
          .dash-card-0::before {background: #6366f1;}
          .dash-card-1::before {background: #10b981;}
          .dash-card-2::before {background: #f59e0b;}
          .dash-card-3::before {background: #ec4899;}
          .dash-card-header {display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px;}
          .dash-card-icon-wrap {width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);}
          .dash-card-0 .dash-card-icon-wrap {background: linear-gradient(135deg, #6366f1, #8b5cf6);}
          .dash-card-1 .dash-card-icon-wrap {background: linear-gradient(135deg, #10b981, #059669);}
          .dash-card-2 .dash-card-icon-wrap {background: linear-gradient(135deg, #f59e0b, #d97706);}
          .dash-card-3 .dash-card-icon-wrap {background: linear-gradient(135deg, #ec4899, #db2777);}
          .dash-card-value {font-size: 36px; font-weight: 800; color: #0f172a; line-height: 1; letter-spacing: -1px;}
          .dash-card-label {font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.8px; font-weight: 700; margin-top: 4px;}
          .dash-progress-wrap {margin-top: 16px;}
          .dash-progress-meta {display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;}
          .dash-progress-track {width: 100%; height: 6px; background: rgba(0,0,0,0.07); border-radius: 99px; overflow: hidden;}
          .dash-progress-bar {height: 100%; border-radius: 99px; transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);}
          .dash-card-0 .dash-progress-bar {background: linear-gradient(90deg, #6366f1, #8b5cf6);}
          .dash-card-1 .dash-progress-bar {background: linear-gradient(90deg, #10b981, #34d399);}
          .dash-card-2 .dash-progress-bar {background: linear-gradient(90deg, #f59e0b, #fbbf24);}
          .dash-card-3 .dash-progress-bar {background: linear-gradient(90deg, #ec4899, #f472b6);}
          .dash-charts {display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;}
          @media (max-width: 768px) {.dash-charts {grid-template-columns: 1fr;}}
          .dash-chart-box {background: rgba(255,255,255,0.6); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1.5px solid rgba(255,255,255,0.85); border-radius: 20px;
                           padding: 22px; box-shadow: 0 8px 32px rgba(99,102,241,0.07), inset 0 1px 0 rgba(255,255,255,0.9); min-height: 300px;}
          .dash-chart-title {font-size: 13px; font-weight: 700; color: #1e293b; margin-bottom: 18px; display: flex; align-items: center; gap: 8px;}
          .dash-badge-rh {background: linear-gradient(135deg, #1e293b, #334155); color: #fff; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 700; letter-spacing: 0.5px;}
          .dash-loading {display: inline-block; width: 18px; height: 18px; border: 2px solid rgba(99,102,241,0.2); border-top-color: #6366f1; border-radius: 50%; animation: dash-spin 0.7s linear infinite;
                         vertical-align: middle;}
          @keyframes dash-spin {to{transform: rotate(360deg);}}
          .dash-fade-in {animation: dashFadeIn 0.5s ease forwards; opacity: 0;}
          @keyframes dashFadeIn {from {opacity: 0; transform: translateY(10px);} to {opacity: 1; transform: translateY(0);}}
        `;
        document.head.appendChild(s);
      }
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();
      const monthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
      let monthOptions = monthNames.map((m, i) => `<option value="${i+1}" ${i+1 === currentMonth ? 'selected' : ''}>${m}</option>`).join('');
      const defaultYear = new Date().getFullYear();
      let yearOptions = '';
      for (let y = 2026; y <= 2036; y++) {
        yearOptions += `<option value="${y}" ${y === defaultYear ? 'selected' : ''}>${y}</option>`;
      }
      cardBody.innerHTML = `
        <div class="dash-title"><span class="dash-badge-rh">RH</span> DASHBOARD</div>
        <div class="dash-wrapper">
          <div class="dash-filters">
            <span class="dash-filter-label">
              <span style="position: relative; top: -2px;">🗓</span> Período:</span>
            <select class="dash-filter-select" id="dash-filter-month">${monthOptions}</select>
            <select class="dash-filter-select" id="dash-filter-year">${yearOptions}</select>
          </div>
          <div class="dash-cards">
            <div class="dash-card dash-card-0 dash-fade-in" style="animation-delay:0.05s">
              <div class="dash-card-header">
                <div>
                  <div class="dash-card-value" id="total-employees"><span class="dash-loading"></span></div>
                  <div class="dash-card-label">Total de Funcionários</div>
                </div>
                <div class="dash-card-icon-wrap">👥</div>
              </div>
              <div class="dash-progress-wrap">
                <div class="dash-progress-meta">
                  <span>Headcount</span>
                  <span id="total-employees-pct">—</span>
                    </div>
                <div class="dash-progress-track">
                  <div class="dash-progress-bar" id="total-employees-bar" style="width:0%"></div>
                </div>
              </div>
            </div>
            <div class="dash-card dash-card-1 dash-fade-in" style="animation-delay:0.12s">
              <div class="dash-card-header">
                <div>
                  <div class="dash-card-value" id="active-employees"><span class="dash-loading"></span></div>
                  <div class="dash-card-label">Funcionários Ativos</div>
                </div>
                <div class="dash-card-icon-wrap">✅</div>
              </div>
              <div class="dash-progress-wrap">
                <div class="dash-progress-meta">
                  <span>% do total</span>
                  <span id="active-employees-pct">—</span>
                </div>
                <div class="dash-progress-track">
                  <div class="dash-progress-bar" id="active-employees-bar" style="width:0%"></div>
                </div>
              </div>
            </div>
            <div class="dash-card dash-card-2 dash-fade-in" style="animation-delay:0.19s">
              <div class="dash-card-header">
                <div>
                  <div class="dash-card-value" id="vacation-month"><span class="dash-loading"></span></div>
                  <div class="dash-card-label">Funcionários de Férias Este Mês</div>
                </div>
                <div class="dash-card-icon-wrap">🏖️</div>
              </div>
              <div class="dash-progress-wrap">
                <div class="dash-progress-meta">
                  <span>% do total</span>
                  <span id="vacation-month-pct">—</span>
                </div>
                <div class="dash-progress-track">
                  <div class="dash-progress-bar" id="vacation-month-bar" style="width:0%"></div>
                </div>
              </div>
            </div>
            <div class="dash-card dash-card-3 dash-fade-in" style="animation-delay:0.26s">
              <div class="dash-card-header">
                <div>
                  <div class="dash-card-value" id="subsidy-month"><span class="dash-loading"></span></div>
                  <div class="dash-card-label">Funcionários com Subsídio Turno</div>
                </div>
                <div class="dash-card-icon-wrap">💰</div>
              </div>
              <div class="dash-progress-wrap">
                <div class="dash-progress-meta">
                  <span>% do total</span>
                  <span id="subsidy-month-pct">—</span>
                </div>
                <div class="dash-progress-track">
                  <div class="dash-progress-bar" id="subsidy-month-bar" style="width:0%"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="dash-charts">
            <div class="dash-chart-box dash-fade-in" style="animation-delay:0.33s">
              <div class="dash-chart-title">
                <span class="dash-badge-rh">RH</span> Funcionários por Função
              </div>
              <canvas id="chart-by-team" style="max-height:250px;"></canvas>
            </div>
            <div class="dash-chart-box dash-fade-in" style="animation-delay:0.4s">
              <div class="dash-chart-title">
                <span class="dash-badge-rh">RH</span> Férias por Mês (<span id="chart-year-label">${currentYear}</span>)
              </div>
              <canvas id="chart-vacations" style="max-height:250px;"></canvas>
            </div>
          </div>
        </div>
      `;
      document.getElementById("dash-filter-month").addEventListener("change", loadDashboardData);
      document.getElementById("dash-filter-year").addEventListener("change", loadDashboardData);
      setTimeout(() => {
        const filterMonth = document.getElementById("dash-filter-month");
        const filterYear  = document.getElementById("dash-filter-year");
        if (filterMonth) filterMonth.value = currentMonth;
        if (filterYear)  filterYear.value  = currentYear;
      }, 0);
      await loadDashboardData();
    }
    let _dashChartTeam = null;
    let _dashChartVac = null;
    async function loadDashboardData() {
      const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
      try { await loadEmployeeGroups(); } catch (e) { console.warn("Dashboard: grupos não carregados:", e.message); }
      const filterMonth = document.getElementById("dash-filter-month");
      const filterYear = document.getElementById("dash-filter-year");
      const selectedMonth = filterMonth ? parseInt(filterMonth.value) : new Date().getMonth() + 1;
      const selectedYear = filterYear ? parseInt(filterYear.value) : new Date().getFullYear();
      const monthStr = String(selectedMonth);
      const monthWithZero = selectedMonth < 10 ? `0${selectedMonth}` : String(selectedMonth);
      const yearStr = String(selectedYear);
      if (document.getElementById("chart-year-label"))
        document.getElementById("chart-year-label").textContent = selectedYear;
      ["total-employees","active-employees","vacation-month","subsidy-month"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = '<span class="dash-loading"></span>';
      });
      try {
        const headers = getSupabaseHeaders();
        const [empRes, vacRes, eligRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/reg_employees?corp_oper_nr=eq.${corpOperNr}`, {headers}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_employee_shifts?corp_oper_nr=eq.${corpOperNr}&shift=eq.FE`, {headers}),
          fetch(`${SUPABASE_URL}/rest/v1/reg_eligibility?corp_oper_nr=eq.${corpOperNr}`, {headers})
        ]);
        const employees = await empRes.json();
        const vacations = await vacRes.json();
        const eligibility = await eligRes.json();
        const total = employees.length;
        const active = employees.filter(e => !e.exit_date || new Date(e.exit_date) >= new Date()).length;
        const vacMonth = new Set(
          vacations.filter(v => {
            const vMonth = String(v.month).trim();
            const vYear = String(v.year || "").trim();
            return (vMonth === monthStr || vMonth === monthWithZero) && vYear === yearStr;
          }).map(v => v.n_int)
        ).size;
        const filteredElig = eligibility.filter(e => {
          const eYear = String(e.year).trim();
          const eMonth = String(e.month).trim();
          return eYear === yearStr && (eMonth === monthStr || eMonth === monthWithZero);
        });
        const subsidy = new Set(filteredElig.map(e => String(e.n_int || ""))).size;
        const setCard = (valueId, barId, pctId, value, total) => {
          const el = document.getElementById(valueId);
          if (el) el.textContent = value;
          const pct = total > 0 ? Math.round((value / total) * 100) : 0;
          const barEl = document.getElementById(barId);
          const pctEl = document.getElementById(pctId);
          if (barEl) setTimeout(() => { barEl.style.width = pct + "%"; }, 100);
          if (pctEl) pctEl.textContent = pct + "%";
        };
        setCard("total-employees", "total-employees-bar", "total-employees-pct", total, 50);
        setCard("active-employees", "active-employees-bar", "active-employees-pct", active, total);
        setCard("vacation-month", "vacation-month-bar", "vacation-month-pct", vacMonth, active);
        setCard("subsidy-month", "subsidy-month-bar", "subsidy-month-pct", subsidy, active);
        if (typeof Chart !== 'undefined') {
          if (_dashChartTeam) {_dashChartTeam.destroy(); _dashChartTeam = null;}
          if (_dashChartVac) {_dashChartVac.destroy(); _dashChartVac = null;}
          const today = new Date();
          const teamCounts = {};
          employees.forEach(e => {
            const exitDate = e.exit_date ? new Date(e.exit_date) : null;
            if (!exitDate || exitDate >= today) {
              let team = String(e.function || "Sem Função").trim();
              /* função numerada por um grupo (ex.: EP101) -> nome curto do grupo (equipa fixa ou código) */
              const fg = EMP_GROUPS.find(g => g.numbering === "function" && g._prefixes.some(p => p && normalizeTeam(team).startsWith(p)));
              if (fg) team = fg.fixed_team || fg.code;
              teamCounts[team] = (teamCounts[team] || 0) + 1;
            }
          });
          const teamOrder = ["COM", "CRD", "TAS", "TAT", "OPTEL", ...EMP_GROUPS.filter(g => g.numbering === "function").map(g => g.fixed_team || g.code), "SEC"];
          const sortedTeams = Object.entries(teamCounts).sort((a, b) => {
            const indexA = teamOrder.indexOf(a[0]);
            const indexB = teamOrder.indexOf(b[0]);
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return indexA - indexB;
          });
          const teamLabels = sortedTeams.map(t => t[0]);
          const teamValues = sortedTeams.map(t => t[1]);
          const teamColors = ['rgba(99,102,241,0.85)', 'rgba(16,185,129,0.85)', 'rgba(245,158,11,0.85)', 'rgba(236,72,153,0.85)', 'rgba(59,130,246,0.85)', 'rgba(239,68,68,0.85)'];
          _dashChartTeam = new Chart(
            document.getElementById("chart-by-team"), {
              type: 'bar',
              data: {labels: teamLabels, datasets: [{label: 'Funcionários', data: teamValues, backgroundColor: teamColors, borderRadius: 8, borderSkipped: false}]},
              options: {responsive: true, maintainAspectRatio: false, plugins: {legend: {display: false}},
                        scales: {x: {grid: {display: false}, ticks: {font: {family: 'Plus Jakarta Sans', weight: '600', size: 11}}},
                                 y: {grid: { color: 'rgba(0,0,0,0.05)' }, ticks: {stepSize: 1, font: {family: 'Plus Jakarta Sans', size: 11}}}}}});
          const vacByMonth = Array(12).fill(0);
          vacations
            .filter(v => String(v.year || "") === yearStr)
            .forEach(v => {
            const mesIdx = parseInt(v.month) - 1;
            if (mesIdx >= 0 && mesIdx < 12) {
              vacByMonth[mesIdx]++;
            }
          });
          _dashChartVac = new Chart(
            document.getElementById("chart-vacations"), {
              type: 'line',
              data: {labels: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],
                     datasets: [{label: 'Dias de Férias', data: vacByMonth, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', tension: 0.4, fill: true,
                                 pointBackgroundColor: '#10b981', pointRadius: 5, pointHoverRadius: 7}]},
              options: {responsive: true, maintainAspectRatio: false, plugins: {legend: {display: false}},
                        scales: {x: {grid: {display: false}, ticks: {font: {family: 'Plus Jakarta Sans', weight: '600', size: 11}}},
                                 y: {grid: {color: 'rgba(0,0,0,0.05)'}, ticks: {stepSize: 1, font: {family: 'Plus Jakarta Sans', size: 11}}}}}});}
      } catch (error) {
        console.error("❌ Erro dashboard:", error);
      }
    }
    document.querySelectorAll(".sidebar-sub-submenu-button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const access = btn.dataset.access;
        if (access === "DashBoard RH") {
          createRHDashboard();
        }
      });
    });
