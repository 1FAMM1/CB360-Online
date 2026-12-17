    /* =======================================
    FOMIO (CB360)
    ======================================= */
    (() => {
    /* ----------------------------- estilos ----------------------------- */
    if (!document.getElementById('fomio-css')) {
      const css = document.createElement('style');
      css.id = 'fomio-css';
      css.textContent = `
        /* regras vindas dos ficheiros CSS gerais (só usadas neste módulo) */
        /* - de cards_ltsc_x04.css */
        .major-card-header.header-green {background: linear-gradient(135deg, #27ae60, #1e8449); color: #fff; border-bottom: 1px solid #196f3d; padding: 5px 18px; font-size: 12px; font-weight: 600;
                                         letter-spacing: 0.05em; display: flex; align-items: center; gap: 8px; text-shadow: 0 1px 2px rgba(0,0,0,0.25);}
        /* - de containers_ltsc_x04.css */
        .events-shift-item {display: flex; align-items: flex-end; gap: 8px; margin-bottom: 5px;}
        .events-shift-item .major-field {flex-direction: row; align-items: center; gap: 6px;}
        .events-shift-item .major-field label {margin-bottom: 0; white-space: nowrap;}
        /* - regras próprias do módulo */
        .major-card-header > svg.fo-ico {opacity: .9; vertical-align: middle;}
        .major-card-header > svg.fo-ico9 {opacity: .9;}
        .major-card-header.fo-hflex {display: flex; align-items: center; gap: 10px;}
        .major-card-footer > .fo-note {font-size: 11px; color: #222;}
        .major-card-footer > .fo-note.w {color: #fff;}
        #page-fomio > .major-card > .major-card-body {font-family: 'Segoe UI', sans-serif;}
        #page-events > .major-card {margin-bottom: 10px;}
        #page-events .major-card-footer svg {margin-right: 6px; vertical-align: middle;}
        .fo-imr5 {margin-right: 5px;}
        /* fardamento */
        .fo-unif-bar {display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 12px;}
        .fo-unif-bar > label {font-size: 12px; font-weight: 600; color: #495057;}
        .table-responsive-event.fo-h430 {max-height: calc(100vh - 430px); overflow-y: auto;}
        .table-responsive-event.fo-h410 {max-height: calc(100vh - 410px); overflow-y: auto;}
        /* fardamento: layout novo (caixas numeradas, como os Serviços de Voluntariado e o WSMS) */
        .ufx > .major-card-body {background: #efefef; display: flex; flex-direction: column; gap: 10px;}
        .ufx-kpis {display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;}
        .ufx-kpi {background: #fff; border: 1px solid #e9ecef; border-left: 4px solid var(--c); border-radius: 10px; padding: 8px 14px; display: flex; gap: 12px; align-items: center; text-align: left; cursor: pointer; font: inherit;}
        .ufx-kpi:hover {box-shadow: 0 2px 8px rgba(0,0,0,.08);}
        .ufx-kpi i {width: 34px; height: 34px; border-radius: 50%; background: color-mix(in srgb, var(--c) 14%, white); color: var(--c); display: flex; align-items: center; justify-content: center; font-style: normal; font-size: 15px; font-weight: 800;}
        .ufx-kpi b {display: block; font-size: 20px; line-height: 1.1; color: #2c3e50;}
        .ufx-kpi small {font-size: 10.5px; color: #6c757d; text-transform: uppercase; font-weight: 700; letter-spacing: .3px;}
        .ufx-box {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); padding: 10px 14px 12px; min-width: 0;}
        .ufx-bh {display: flex; align-items: center; gap: 9px; font-size: 12.5px; font-weight: 700; color: #2c3e50; margin-bottom: 8px; text-transform: uppercase; letter-spacing: .4px; min-height: 30px;}
        .ufx-n {width: 22px; height: 22px; border-radius: 50%; background: #c62828; color: #fff; font-size: 11.5px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;}
        .ufx-count {color: #8a949e; font-weight: 600;}
        .ufx-tools {margin-left: auto; display: flex; align-items: center; gap: 10px; text-transform: none; letter-spacing: 0;}
        .ufx-pills {display: flex; gap: 6px; flex-wrap: wrap;}
        .ufx-pill {height: 28px; padding: 0 14px; border-radius: 999px; border: 1px solid #d5dbe1; background: #fff; color: #2c3e50; font-size: 12px; font-weight: 700; cursor: pointer;}
        .ufx-pill.on {background: #2c3e50; border-color: #2c3e50; color: #fff;}
        .ufx-search {height: 30px; width: 220px; border: 1px solid #d5dbe1; border-radius: 999px; padding: 0 12px; font-size: 12px; outline: none;}
        .ufx-search:focus, .ufx-in:focus {border-color: #c62828 !important; box-shadow: 0 0 0 2px rgba(198,40,40,.12);}
        .ufx .table-responsive-event {border: 1px solid #e3e7eb; border-radius: 10px; overflow: auto;}
        .ufx .fo-utbl > thead th {background: #f1f3f5; color: #5b6670; border: 0; border-bottom: 1px solid #e3e7eb; padding: 9px 12px; text-align: left; font-size: 11px; font-weight: 800; letter-spacing: .4px;}
        .ufx .fo-utbl > tbody td {border: 0 !important; border-bottom: 1px solid #eef0f2 !important; padding: 8px 12px !important; text-align: left !important; vertical-align: middle; font-size: 12.5px; color: #2c3e50;}
        .ufx .fo-utbl > tbody tr:last-child td {border-bottom: 0 !important;}
        .ufx .fo-utbl > tbody tr:hover td {background: #fafbfc;}
        .ufx .fo-utbl td.ufx-empty {text-align: center !important; color: #6c757d; padding: 18px !important;}
        .ufx-st {display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 700; white-space: nowrap;}
        .ufx-meta {font-size: 10.5px; color: #8a949e; margin-top: 4px; line-height: 1.35;}
        .ufx-acts {display: flex; gap: 6px; flex-wrap: nowrap;}
        .ufx-btn {height: 28px; padding: 0 12px; border-radius: 7px; border: 1px solid transparent; font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap;}
        .ufx-ok {background: #2e7d32; color: #fff;}
        .ufx-ok:hover {background: #256528;}
        .ufx-del {background: #fff; color: #c62828; border-color: #f0b8b3;}
        .ufx-del:hover {background: #fdecea;}
        .ufx-go {background: #1565c0; color: #fff;}
        .ufx-go:hover {background: #0f4f99;}
        .ufx-save {background: #fff; color: #c62828; border-color: #f0b8b3;}
        .ufx-save:hover {background: #c62828; color: #fff;}
        .ufx-add {background: #2e7d32; color: #fff; height: 34px; padding: 0 16px; align-self: end;}
        .ufx-add:hover {background: #256528;}
        .ufx-new {display: grid; grid-template-columns: 90px minmax(0, 2fr) 200px minmax(0, 1fr) auto; gap: 10px; align-items: end;}
        .ufx-f {display: flex; flex-direction: column; gap: 4px; min-width: 0;}
        .ufx-f label {font-size: 11px; font-weight: 700; color: #6c757d; text-transform: uppercase; letter-spacing: .3px; margin: 0;}
        .ufx-in {width: 100%; height: 34px !important; border: 1px solid #d5dbe1 !important; border-radius: 7px !important; padding: 0 10px !important; font-size: 12.5px !important; box-sizing: border-box; background: #fff; outline: none;}
        .ufx-c {text-align: center;}
        .ufx .fo-utbl .ufx-in {height: 30px !important;}
        .ufx-off td {opacity: .55;}
        .ufx-sw {position: relative; display: inline-block; width: 38px; height: 20px;}
        .ufx-sw input {opacity: 0; width: 0; height: 0;}
        .ufx-sw span {position: absolute; inset: 0; background: #ced4da; border-radius: 999px; cursor: pointer; transition: background .15s;}
        .ufx-sw span::before {content: ''; position: absolute; width: 16px; height: 16px; left: 2px; top: 2px; background: #fff; border-radius: 50%; transition: transform .15s; box-shadow: 0 1px 2px rgba(0,0,0,.2);}
        .ufx-sw input:checked + span {background: #2e7d32;}
        .ufx-sw input:checked + span::before {transform: translateX(18px);}
        .fo-utbl {width: 100%; border-collapse: collapse; background: #fff;}
        .fo-utbl > thead {position: sticky; top: 0; z-index: 1;}
        .fo-utbl > thead th {background: #f1f3f5; padding: 10px 5px; border: 1px solid #dee2e6; font-size: 11px; text-transform: uppercase; color: #495057;}
        /* serviços de voluntariado */
        .fo-vin {display: flex !important; flex-direction: row !important; align-items: center; gap: 10px;}
        .fo-vin > label {margin: 0 !important; font-weight: bold; font-size: 13px; white-space: nowrap;}
        .fo-mr10 {margin-right: 10px;}
        /* ===== Escalas de Serviço (layout novo, só estilo; ids e funções iguais) ===== */
        #page-scales > .major-card > .major-card-body {background: #efefef;}
        #page-scales #months-container > div {background: #fff; border: 1px solid #e3e7eb; border-radius: 14px; box-shadow: 0 1px 3px rgba(0,0,0,.05); padding: 12px 16px !important; width: fit-content; margin: 0 auto; gap: 10px !important;}
        #page-scales #months-container > div > div:first-child {margin-bottom: 0 !important;}
        #page-scales #months-container label {font-size: 11px; font-weight: 800 !important; color: #6c757d; text-transform: uppercase; letter-spacing: .4px;}
        #page-scales #months-container select {height: 30px; padding: 0 10px !important; border: 1px solid #c8c8c8 !important; border-radius: 8px !important; font-weight: 700; color: #2c3e50;}
        #page-scales #months-container select:focus {border-color: #c0392b !important; box-shadow: 0 0 0 2px rgba(192,57,43,.12) !important; outline: none;}
        #page-scales #months-container > div > div:last-child {display: grid !important; grid-template-columns: repeat(6, 104px); gap: 6px !important; max-width: none !important; justify-content: center;}
        #page-scales #months-container .btn {width: auto !important; height: 34px !important; margin: 0 !important; border-radius: 999px !important; background: #f4f6f8 !important; color: #2c3e50 !important;
                     border: 1px solid #dfe3e7 !important; box-shadow: none !important; font-size: 12px !important; font-weight: 800 !important; letter-spacing: .3px; transform: none !important;
                     transition: background .15s, border-color .15s, color .15s;}
        #page-scales #months-container .btn:hover {background: #fdf0ee !important; border-color: #e6b3ad !important; color: #b71c1c !important;}
        #page-scales #months-container .btn.active {background: #2c3e50 !important; border-color: #2c3e50 !important; color: #fff !important;}
        #page-scales #table-container > h2:first-child, #page-scales #table-container h2 {background: #fff !important; border: 1px solid #e9ecef; border-radius: 12px; color: #2c3e50; font-size: 14px !important; letter-spacing: .8px;
                     padding: 10px !important; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
        #page-scales .table-container {background: #fff; border: 1px solid #e3e7eb; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); scrollbar-width: thin; scrollbar-color: #e57373 #fbe9e7;}
        #page-scales #table-container table {border-collapse: separate !important; border-spacing: 0;}
        #page-scales #table-container th[style*="rgb(240, 240, 240)"] {background: #f1f3f5 !important; color: #5b6670 !important; font-weight: 800 !important; font-size: 10.5px !important; text-transform: uppercase;}
        #page-scales #table-container th {border-color: #e3e7eb !important;}
        #page-scales #table-container tbody td {border-color: #e9ecef !important;}
      .btn:has(> i.fa-solid) {gap: 6px;}   /* ícone + texto nos botões */
        /* botões: forma nova, cores de origem (ANALIZAR preto, GUARDAR azul, EMITIR vermelho) */
        #page-scales #save-container .btn {height: 34px; border-radius: 8px !important; font-weight: 800 !important; box-shadow: none !important; transform: none !important;}
        #page-scales #analyze-button {background: #2c2c2c !important; color: #fff !important; border: 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important;}
        #page-scales #save-button {background: #3354a1 !important; color: #fff !important; border: 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important;}
        #page-scales #emit-button {background: #dc3545 !important; color: #fff !important; border: 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important;}
        #page-scales #save-container .btn:hover {filter: brightness(1.08);}
        /* Eventos e Serviços de Voluntariado: forma nova, cores de origem (submeter verde, guardar azul) */
        #page-events #evcSubmitBtn {background: #27ae60 !important; color: #fff !important; border: 0 !important; border-radius: 8px !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important; font-weight: 800 !important;}
        #services-save-button, #services-values-save-button {background: #3354a1 !important; color: #fff !important; border: 0 !important;
                     border-radius: 8px !important; box-shadow: 0 1px 3px rgba(0,0,0,.15) !important; font-weight: 800 !important;}
        #page-events #evcSubmitBtn:hover, #services-save-button:hover, #services-values-save-button:hover {filter: brightness(1.06);}
        /* PDF e EXCEL com as cores de origem (vermelho / verde), no formato novo */
        #vsPDFReport, #vsEXCELReport {color: #fff !important; border: 0 !important; border-radius: 8px !important; font-weight: 800 !important;}
        #vsPDFReport {background: #dc3545 !important;} #vsEXCELReport {background: #28a745 !important;}
        #vsPDFReport i, #vsEXCELReport i {color: #fff;}
      `;
      document.head.appendChild(css);
    }
    /* ----------------------------- helpers ----------------------------- */
    const ICONS = {
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path><path d="M16 18h.01"></path>',
      plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
      board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M10 4v16"/><path d="M14 8h3"/><path d="M14 12h3"/><path d="M14 16h3"/>',
      calCheck: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M9 16l2 2 4-4"></path>',
      shirt: '<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path>',
      list: '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>',
      hand: '<path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>',
      megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>'
    };
    /* cls: fo-ico (opacidade + alinhamento) ou fo-ico9 (só opacidade) */
    const ico = (name, cls = 'fo-ico') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="${cls}">${ICONS[name]}</svg>`;
    const fill = (id, html) => { const p = document.getElementById(id); if (p) p.innerHTML = html; return p; };
    /* liga um evento a uma função global, chamada sem argumentos (como os antigos on...="f()") */
    const on = (id, ev, fn) => document.getElementById(id)?.addEventListener(ev, () => window[fn]());
    const note = (text, white) => `<span class="fo-note${white ? ' w' : ''}">${text}</span>`;
    /* tabela de fardamento: cabeçalhos [texto, largura] */
    const unifTable = (bodyId, h, heads) => `<div class="table-responsive-event fo-h${h}">
        <table class="fo-utbl"><thead><tr>${heads.map(([t, w]) => `<th${w ? ` style="width:${w}px;"` : ''}>${t}</th>`).join('')}</tr></thead>
          <tbody id="${bodyId}"></tbody></table></div>`;
    /* campo dos Serviços de Voluntariado em linha: label + controlo */

    /* ----------------------------- páginas ----------------------------- */
    fill('page-fomio', cb360Welcome({title: "BEM-VINDO À GESTÃO OPERACIONAL",
      intro: "A <strong>GESTÃO OPERACIONAL</strong> é o módulo responsável pelas <strong>escalas de serviço</strong>, pelos <strong>eventos e prevenções</strong> e pelos pedidos dos elementos à corporação, do planeamento à emissão.",
      items: [
        ["fa-calendar-days", "Escalas de Serviço", "Escalas mensais da DECIR e das secções, análise antes da emissão, emissão oficial e consulta.", "page-fomio", "Escalas", [["fa-fire-flame-curved", "Escala DECIR", "Escala dos elementos afetos ao DECIR.", "page-scales", "DECIR"], ["fa-1", "Escala 1ª Secção", "Escala mensal da 1ª secção.", "page-scales", "1ª Secção"], ["fa-2", "Escala 2ª Secção", "Escala mensal da 2ª secção.", "page-scales", "2ª Secção"], ["fa-3", "Escala 3ª Secção", "Escala mensal da 3ª secção.", "page-scales", "3ª Secção"], ["fa-4", "Escala 4ª Secção", "Escala mensal da 4ª secção.", "page-scales", "4ª Secção"], ["fa-file-export", "Emissão Escalas", "Escala geral do mês, análise e emissão (emissão só para administradores).", "page-scales", "Emissão Escala"], ["fa-eye", "Consultar Escalas", "Escalas emitidas, só de leitura.", "page-scales", "Consultar Escalas"]]],
        ["fa-calendar-check", "Eventos/Prevenções", "Criação de eventos e disponibilidades dos elementos para cada turno.", "page-fomio", "Eventos", [["fa-calendar-plus", "Criação de Eventos", "Eventos e prevenções, com turnos e vagas.", "page-events", "Criação de Eventos"], ["fa-user-check", "Consultar Disponibilidades", "Disponibilidades dos elementos para cada turno, para aprovar.", "page-event-disp", "Consulta Disponibilidades"]]],
        ["fa-business-time", "Turnos Extra", "Disponibilidades dos elementos para turnos extra: escolha da função e aprovação.", "page-fomio", "Turnos Extra", [["fa-user-check", "Consultar Disponibilidades", "Disponibilidades para turnos extra, por dia, para aprovar com a função.", "page-extras-disp", "Consulta Disponibilidades Extra"]]],
        ["fa-hand-holding-dollar", "Serviços Remunerados", "Registo e consulta dos serviços remunerados do voluntariado e configuração dos valores.", "page-fomio", "Serviços de Voluntariado", [["fa-pen-to-square", "Registo de Serviços", "Registo de cada serviço remunerado.", "volunteer-services-register", "Registo de Serviços"], ["fa-magnifying-glass", "Consulta de Serviços", "Consulta por mês, tipo, local e elemento, com relatórios PDF e Excel.", "volunteer-services-consulting", "Consulta de Serviços"], ["fa-euro-sign", "Configuração de Valores", "Valores por tipo de serviço e local.", "volunteer-services-values", "Configuração de Valores"]]],
        ["fa-bullhorn", "Comunicados", "Comunicados internos aos elementos da corporação.", "page-comunicados", "Comunicados"],
        ["fa-list-check", "Controlo de Tarefas", "Plano de Atividades Diárias: o que foi feito, por quem, o que ficou por fazer e os tickets dos elementos.", "page-task-control", "Controlo de Tarefas"],
        ["fa-truck-fast", "Estados dos Veículos", "Saídas, chegadas e retenções dos veículos, em tempo real.", "page-veic-status", "Estados dos Veículos"],
        ["fa-umbrella-beach", "Pedidos de Férias", "Aprovação dos pedidos de férias do voluntariado.", "page-fomio", "Pedidos de Férias", [["fa-umbrella-beach", "Consultar Pedidos", "Pedidos de férias do voluntariado, por mês, para aprovar ou recusar.", "page-vacations-request", "Consultar Pedidos"]]],
        ["fa-shirt", "Pedidos de Fardamento", "Pedidos de fardamento dos elementos e gestão dos artigos.", "page-fomio", "Pedidos de Fardamento", [["fa-shirt", "Consultar Pedidos", "Pedidos de fardamento dos elementos, para aprovar e entregar.", "page-uniform-orders", "Gestão de Pedidos Fardamento"], ["fa-tags", "Artigos", "Catálogo de artigos de fardamento e tamanhos.", "page-uniform-items", "Artigos de Fardamento"]]]
      ]}));

    /* Escalas: os elementos com id mantêm o estilo no próprio elemento, porque o código mexe-lhes */
    fill('page-scales', `<div class="major-card major-last-card">
        <div class="major-card-header header-red" id="scales-card-header">${ico('calendar')} ESCALAS DE SERVIÇO POR SECÇÃO</div>
        <div class="major-card-body">
          <div id="months-container" style="display: flex; flex-wrap: wrap; gap: 0px; justify-content: center; margin: 0 0 0 0;"></div>
          <div id="table-container" style="margin: 0 20px 0 20px"></div>
        </div>
        <div class="major-card-footer">
          <div id="save-container" style="display:flex; justify-content:flex-end; margin-top: -20px;">
            <button id="analyze-button" class="btn btn-clean" style="font-size: 11px; padding: 10px 25px; display: none"><i class="fa-solid fa-magnifying-glass-chart"></i> ANALIZAR</button>
            <button id="save-button" class="btn btn-add" style="font-size: 11px; padding: 10px 25px; display: none; margin-left: 5px;"><i class="fa-solid fa-floppy-disk"></i> GUARDAR</button>
            <button id="emit-button" class="btn btn-danger" style="font-size: 11px; padding: 10px 25px; display: none; margin-left: 5px;"><i class="fa-solid fa-file-export"></i> EMITIR</button>
          </div>
        </div>
      </div>`);

    /* Eventos */
    fill('page-events', `<div class="major-card">
        <div class="major-card-header header-red">${ico('plus', 'fo-ico9')} <span>CRIAR NOVO EVENTO</span></div>
        <div class="major-card-body">
          <div class="evc">
            <div class="evc-col">
              <section class="evc-card">
                <h5 class="evc-title"><span>1</span>Dados do evento</h5>
                <div class="evc-grid">
                  <label class="evc-f evc-span2">Nome do evento<input type="text" id="eventName" placeholder="Ex: Concerto de Verão"></label>
                  <label class="evc-f">Tipo
                    <select id="eventType">
                      <option value="">Selecione...</option>
                      <option value="PREVENÇÃO">PREVENÇÃO</option>
                      <option value="TRANSPORTE">TRANSPORTE</option>
                      <option value="OUTRO">OUTRO</option>
                    </select>
                  </label>
                  <label class="evc-f evc-span3">Localidade / Morada<input type="text" id="eventLocation" placeholder="Cidade ou recinto"></label>
                  <label class="evc-f">Início<input type="date" id="eventStartDate"></label>
                  <label class="evc-f">Fim<input type="date" id="eventEndDate"></label>
                  <span></span>
                  <label class="evc-f">Operacionais por turno<input type="number" id="operational" min="1" placeholder="Qtd."></label>
                  <label class="evc-f">Valor hora (€)<input type="number" id="valueHour" step="0.50" placeholder="0.00"></label>
                </div>
              </section>
              <section class="evc-card">
                <h5 class="evc-title"><span>2</span>Turnos <small id="turno-count">(0 Inseridos)</small></h5>
                <div class="evc-quick">
                  <span>Gerar um turno por dia, do início ao fim do evento, das</span>
                  <input type="time" id="evcQuickStart" value="09:00"><span>às</span><input type="time" id="evcQuickEnd" value="18:00">
                  <button type="button" class="evc-btn-soft" id="evcGenBtn"><i class="fa-solid fa-bolt"></i> Gerar</button>
                </div>
                <div id="shiftsList" class="evc-shifts"></div>
                <button type="button" class="evc-add" id="evcAddShiftBtn">＋ Adicionar turno</button>
              </section>
            </div>
            <aside class="evc-side">
              <section class="evc-card evc-summary">
                <h5 class="evc-title"><span>3</span>Resumo</h5>
                <div class="evc-sum-name" id="evcSumName">Evento sem nome</div>
                <div class="evc-sum-type" id="evcSumType">—</div>
                <div class="evc-sum-row"><span><i class="fa-solid fa-location-dot"></i> Local</span><b id="evcSumLoc">—</b></div>
                <div class="evc-sum-row"><span><i class="fa-solid fa-calendar-days"></i> Datas</span><b id="evcSumDates">—</b></div>
                <div class="evc-sum-kpis">
                  <div><b id="evcSumShifts">0</b><small>Turnos</small></div>
                  <div><b id="evcSumSlots">0</b><small>Vagas</small></div>
                  <div><b id="evcSumHours">0h</b><small>Horas/pessoa</small></div>
                </div>
                <div class="evc-sum-cost"><span>Custo estimado</span><b id="evcSumCost">0,00 €</b></div>
                <p class="evc-hint"></p>
              </section>
            </aside>
          </div>
        </div>
        <div class="major-card-footer">
          <button class="btn wsms-btn-green" id="evcSubmitBtn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/>
            </svg>
            CRIAR EVENTO
          </button>
        </div>
      </div>`);
    [['eventName', 'input'], ['eventType', 'change'], ['eventLocation', 'input'], ['eventStartDate', 'change'], ['eventEndDate', 'change'],
     ['operational', 'input'], ['valueHour', 'input']].forEach(([id, ev]) => on(id, ev, 'evcUpdateSummary'));
    on('evcGenBtn', 'click', 'evcGenerateShifts');
    on('evcAddShiftBtn', 'click', 'addShift');
    on('evcSubmitBtn', 'click', 'submitEvent');

    fill('page-event-disp', `<div class="major-card">
        <div class="major-card-header header-red fo-hflex">${ico('board', 'fo-ico9')} CONSULTA DE DISPONIBILIDADES</div>
        <div class="major-card-body"><div id="evBoard"></div></div>
        <div class="major-card-footer">${note('* Escolha um evento à esquerda para gerir as disponibilidades de cada turno.')}</div>
      </div>`);

    fill('page-extras-disp', `<div class="major-card">
        <div class="major-card-header header-red fo-hflex">${ico('board', 'fo-ico9')} TURNOS EXTRA · CONSULTA DE DISPONIBILIDADES</div>
        <div class="major-card-body"><div id="exBoard"></div></div>
        <div class="major-card-footer">${note('* Escolha um dia no calendário. Para aprovar, escolha primeiro a função de cada elemento.')}</div>
      </div>`);

    fill('page-vacations-request', `<div class="major-card last-card">
        <div class="major-card-header header-red">${ico('calCheck')} GESTÃO DE FÉRIAS VOLUNTARIADO</div>
        <div class="major-card-body"><div id="vacBoardGO"></div></div>
        <div class="major-card-footer">${note('* Clique num mês para ver os pedidos. Os dias aprovados ficam como FE na escala do voluntariado.', 1)}</div>
      </div>`);

    /* Fardamento */
    fill('page-uniform-orders', `<div class="major-card last-card ufx">
        <div class="major-card-header header-red">${ico('shirt')} PEDIDOS DE FARDAMENTO</div>
        <div class="major-card-body">
          <div class="ufx-kpis">
            <button type="button" class="ufx-kpi" style="--c:#ef6c00" data-uf="Em Aprovação"><i><i class="fa-solid fa-hourglass-half"></i></i><div><b id="ufxKApr">0</b><small>Em aprovação</small></div></button>
            <button type="button" class="ufx-kpi" style="--c:#1565c0" data-uf="Aprovado"><i><i class="fa-solid fa-box"></i></i><div><b id="ufxKEnt">0</b><small>Aprovados por entregar</small></div></button>
            <button type="button" class="ufx-kpi" style="--c:#2e7d32" data-uf="Entregue"><i><i class="fa-solid fa-circle-check"></i></i><div><b id="ufxKDone">0</b><small>Entregues (30 dias)</small></div></button>
            <button type="button" class="ufx-kpi" style="--c:#c62828" data-uf="Rejeitado"><i><i class="fa-solid fa-xmark"></i></i><div><b id="ufxKRej">0</b><small>Rejeitados (30 dias)</small></div></button>
          </div>
          <section class="ufx-box">
            <div class="ufx-bh"><span class="ufx-n">1</span>Pedidos
              <div class="ufx-tools">
                <div class="ufx-pills" id="ufxPills">${[['pendentes', 'Por tratar'], ['Em Aprovação', 'Em aprovação'], ['Aprovado', 'Aprovados'], ['Entregue', 'Entregues'], ['Rejeitado', 'Rejeitados'], ['todos', 'Todos']]
                  .map(([v, t]) => `<button type="button" class="ufx-pill${v === 'pendentes' ? ' on' : ''}" data-uf="${v}">${t}</button>`).join('')}</div>
                <select id="unifStateFilter" hidden>${['pendentes', 'Em Aprovação', 'Aprovado', 'Entregue', 'Rejeitado', 'todos'].map(v => `<option value="${v}">${v}</option>`).join('')}</select>
                <input type="search" id="unifSearch" class="ufx-search" placeholder="Procurar nº ou nome...">
              </div>
            </div>
            ${unifTable('unifOrdersBody', 430, [['Data', 140], ['Nº Int', 70], ['Elemento', 220], ['Artigos'], ['Estado', 150], ['Ações', 200]])}
          </section>
        </div>
        <div class="major-card-footer">${note('* Aprovar · Rejeitar · Marcar como entregue. O elemento recebe uma notificação na Mobile.')}</div>
      </div>`);
    on('unifStateFilter', 'change', 'unifRenderOrders');
    on('unifSearch', 'input', 'unifRenderOrders');
    /* filtros (botões e contadores) mudam o select escondido, que é o que o unifRenderOrders lê */
    document.getElementById('page-uniform-orders')?.addEventListener('click', e => {
      const b = e.target.closest('[data-uf]');
      if (!b) return;
      document.getElementById('unifStateFilter').value = b.dataset.uf;
      document.querySelectorAll('#ufxPills .ufx-pill').forEach(p => p.classList.toggle('on', p.dataset.uf === b.dataset.uf));
      window.unifRenderOrders();
    });
    fill('page-uniform-items', `<div class="major-card last-card ufx">
        <div class="major-card-header header-red">${ico('list')} ARTIGOS DE FARDAMENTO</div>
        <div class="major-card-body">
          <section class="ufx-box">
            <div class="ufx-bh"><span class="ufx-n">1</span>Novo artigo</div>
            <div class="ufx-new">
              <div class="ufx-f"><label for="unifOrder_new">Ordem</label><input type="number" id="unifOrder_new" class="ufx-in ufx-c"></div>
              <div class="ufx-f"><label for="unifLabel_new">Artigo</label><input type="text" id="unifLabel_new" class="ufx-in" placeholder="Ex. Pólo azul" maxlength="80"></div>
              <div class="ufx-f"><label for="unifSize_new">Tamanho</label><select id="unifSize_new" class="ufx-in"><option value="">Sem tamanho</option><option value="letter">Letra (S, M, L…)</option><option value="numeric">Número</option></select></div>
              <div class="ufx-f"><label for="unifBrand_new">Marca</label><input type="text" id="unifBrand_new" class="ufx-in" placeholder="Não Aplicável" maxlength="60"></div>
              <button type="button" class="ufx-btn ufx-add" onclick="unifSaveItem(null)">＋ Adicionar</button>
            </div>
          </section>
          <section class="ufx-box">
            <div class="ufx-bh"><span class="ufx-n">2</span>Artigos <span class="ufx-count" id="ufxItemsCount"></span></div>
            ${unifTable('unifItemsBody', 410, [['Ordem', 80], ['Artigo'], ['Tamanho', 180], ['Marca', 200], ['Ativo', 90], ['', 110]])}
          </section>
        </div>
        <div class="major-card-footer">${note('* Os artigos desativados deixam de aparecer na Mobile; os pedidos antigos não mudam.', 1)}</div>
      </div>`);

    /* Serviços de Voluntariado (layout vsx; os estilos vsx-* são injetados mais abaixo, em vsxInjectCss) */
    const ICO_VS = {truck: '<i class="fa-solid fa-truck-medical"></i>', shield: '<i class="fa-solid fa-shield-halved"></i>'};
    const vf = (id, label, control, cls = '') => `<div class="vsx-f${cls ? ' ' + cls : ''}"><label for="${id}">${label}</label>${control}</div>`;
    const vin2 = (id, attrs = '', cls = '') => `<input ${attrs.includes('type=') ? '' : 'type="text" '}id="${id}" class="vsx-in${cls ? ' ' + cls : ''}"${attrs ? ' ' + attrs : ''}>`;
    const eur = input => `<div class="vsx-eur">${input}</div>`;
    const num = (id, cls = '', ro = false) => `<input type="number" id="${id}" class="vsx-in${cls ? ' ' + cls : ''}" step="0.50" placeholder="0.00"${ro ? ' readonly tabindex="-1"' : ''}>`;
    const saveBtn = id => `<button id="${id}" class="btn btn-add"><i class="fa-solid fa-floppy-disk fo-imr5"></i>GUARDAR</button>`;
    fill('volunteer-services-register', `<div class="major-card last-card">
        <div class="major-card-header header-red">${ico('hand')} REGISTO DE SERVIÇOS VOLUNTARIADO</div>
        <div class="major-card-body">
          <div class="vsx-reg">
            <div class="vsx-col">
              <section class="vsx-box">
                <div class="vsx-box-h"><span class="vsx-n">1</span>Serviço</div>
                <div class="vsx-grid">
                  ${vf('vsDate', 'Data do Serviço', '<input type="date" id="vsDate" class="vsx-in">')}
                  ${vf('vsType', 'Tipo de Serviço', '<select id="vsType" class="vsx-in"><option>Selecione...</option></select>', 'vsx-span2')}
                  <div class="vsx-f vsx-span3" id="container-vsLocal">
                    <label for="vsLocal">Local</label>
                    <div class="vsx-local">
                      <select id="vsLocal" class="vsx-in"><option>Selecione...</option></select>
                      <input type="text" id="vsLocalText" class="vsx-in" placeholder="Escreva o local..." style="display: none;">
                    </div>
                  </div>
                  <div class="vsx-f vsx-span3" id="container-vsOtherLocal" style="display: none;">
                    <label for="vsOtherLocal">Qual?</label>
                    <input type="text" id="vsOtherLocal" class="vsx-in" placeholder="Escreva o local...">
                  </div>
                </div>
              </section>
              <section class="vsx-box">
                <div class="vsx-box-h"><span class="vsx-n">2</span>Valores</div>
                <div class="vsx-groups">
                  <div class="vsx-group" data-vsx-group>
                    <div class="vsx-group-h">${ICO_VS.truck}Transporte de Doentes · INEM · Serviço Geral · Central · EIP</div>
                    <div class="vsx-grid vsx-grid4">
                      ${vf('vsValue', 'Valor do serviço', eur(num('vsValue')))}
                      <div class="vsx-f vsx-span3 vsx-hint">O valor vem da tabela de valores e pode ser ajustado.</div>
                      ${vf('vsQtdSick', 'Doentes extra', vin2('vsQtdSick', 'placeholder="0"', 'vsx-c'))}
                      ${vf('vsSickValue', 'Valor', eur(num('vsSickValue', 'vsx-ro', true)))}
                      ${vf('vsWaitHrs', 'Horas de espera', vin2('vsWaitHrs', 'placeholder="0"', 'vsx-c'))}
                      ${vf('vsWaitHrsValue', 'Valor', eur(num('vsWaitHrsValue', 'vsx-ro', true)))}
                    </div>
                  </div>
                  <div class="vsx-group" data-vsx-group>
                    <div class="vsx-group-h">${ICO_VS.shield}Prevenções</div>
                    <div class="vsx-grid vsx-grid4">
                      ${vf('vsPrevValueHour', 'Valor hora', eur(num('vsPrevValueHour')))}
                      ${vf('vsQtdPrevHours', 'Horas', vin2('vsQtdPrevHours', 'placeholder="0"', 'vsx-c'))}
                      ${vf('vsPrevValue', 'Valor', eur(num('vsPrevValue', 'vsx-ro', true)))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <aside class="vsx-box vsx-side">
              <div class="vsx-box-h"><span class="vsx-n">3</span>Elemento</div>
              <div class="vsx-elem">
                <input type="text" id="vsElementNInt" class="vsx-in vsx-nint" placeholder="Nº" maxlength="3" inputmode="numeric">
                <input type="text" id="vsElementName" class="vsx-in vsx-ro" placeholder="Nome do elemento" readonly tabindex="-1">
              </div>
              <div class="vsx-total">
                <span>Valor a receber</span>
                <div class="vsx-total-v"><input type="number" id="vsElementValue" step="0.50" placeholder="0.00" readonly><b>€</b></div>
              </div>
              <ul class="vsx-steps">
                <li>Escolha a data e o tipo de serviço.</li>
                <li>Confirme os valores e preencha as quantidades.</li>
                <li>Indique o nº interno do elemento e guarde.</li>
              </ul>
            </aside>
          </div>
        </div>
        <div class="major-card-footer">${saveBtn('services-save-button')}</div>
      </div>`);
    /* Nº Int.: só algarismos, no máximo 3 (como o antigo oninput) */
    document.getElementById('vsElementNInt')?.addEventListener('input', function() { this.value = this.value.replace(/[^0-9]/g, '').slice(0, 3); });

    const consSel = (id, label, opt = '') => vf(id, label, `<select id="${id}" class="vsx-in">${opt}</select>`);
    fill('volunteer-services-consulting', `<div class="major-card last-card">
        <div class="major-card-header header-red">${ico('hand')} CONSULTA DE SERVIÇOS VOLUNTARIADO</div>
        <div class="major-card-body">
          <div class="vsx-filters">
            ${consSel('vsConsYear', 'Ano')}
            ${consSel('vsConsMonth', 'Mês')}
            ${consSel('vsConsType', 'Tipo de Serviço', '<option>Todos os Tipos</option>')}
            ${consSel('vsConsLocal', 'Local do Serviço', '<option>Todos os Locais</option>')}
            ${consSel('vsConsElement', 'Elemento', '<option value="todos">Todos os Elementos</option>')}
          </div>
          <div id="services-table-container"></div>
          <div id="services-summary-container" style="display: flex; justify-content: flex-end;"></div>
        </div>
        <div class="major-card-footer">
          <div class="major-field fo-mr10"><div class="fo-vin"><label for="vsReportSelect">Tipo de Relatório</label>
            <select id="vsReportSelect" style="width: 130px; padding: 4px; border: 1px solid #ccc; border-radius: 4px; height: 30px;">
              <option>&nbsp;</option><option>Simplificado</option><option>Detalhado</option><option>Ambos</option></select></div></div>
          <button id="vsPDFReport" class="btn btn-danger" style="margin-right: 5px; opacity: 0.5; cursor: not-allowed;"><i class="fa-solid fa-file-pdf fo-imr5"></i>PDF</button>
          <button id="vsEXCELReport" class="btn btn-success" style="opacity: 0.5; cursor: not-allowed;"><i class="fa-solid fa-file-excel fo-imr5"></i>EXCEL</button>
        </div>
      </div>`);

    fill('volunteer-services-values', `<div class="major-card last-card">
        <div class="major-card-header header-red">${ico('hand')} CONFIGURAÇÃO DE VALORES DE SERVIÇOS VOLUNTARIADO</div>
        <div class="major-card-body">
          <div class="vsx-vals">
            <section class="vsx-box">
              <div class="vsx-box-h">${ICO_VS.truck}Transporte de Doentes · Longo Curso</div>
              <div class="vsx-grid vsx-grid4">
                ${vf('vsLCDesteny', 'Destino', vin2('vsLCDesteny', 'placeholder="Ex.: Lisboa"'), 'vsx-span2')}
                ${vf('vsLCValue', 'Valor', eur(vin2('vsLCValue', 'placeholder="0.00"')), 'vsx-span2')}
                ${vf('vsLCESick', 'Doente extra', eur(vin2('vsLCESick', 'placeholder="0.00"')), 'vsx-span2')}
                ${vf('vsLCEHour', 'Hora de espera', eur(vin2('vsLCEHour', 'placeholder="0.00"')), 'vsx-span2')}
              </div>
            </section>
            <section class="vsx-box">
              <div class="vsx-box-h">${ICO_VS.shield}Prevenções e Outros Serviços</div>
              <div class="vsx-grid vsx-grid4">
                ${vf('vsOType', 'Tipo', vin2('vsOType', 'placeholder="Ex.: INEM, PREVENÇÃO, CENTRAL"'), 'vsx-span4')}
                ${vf('vsOValue', 'Valor / Valor hora', eur(vin2('vsOValue', 'placeholder="0.00"')), 'vsx-span2')}
                <div class="vsx-f vsx-span2 vsx-hint">Nas Prevenções o valor é por hora; nos restantes é por serviço.</div>
              </div>
            </section>
          </div>
          <div class="vsx-box-h vsx-out-h"><i class="fa-solid fa-list-check"></i>Valores configurados</div>
          <div id="sv-values-table-container"></div>
        </div>
        <div class="major-card-footer">${saveBtn('services-values-save-button')}</div>
      </div>`);

    /* Comunicados e Estados dos Veículos */
    fill('page-comunicados', `<div class="major-card major-last-card">
        <div class="major-card-header header-red fo-hflex">${ico('megaphone', 'fo-ico9')} COMUNICADOS</div>
        <div class="major-card-body"><div id="cmBoard"></div></div>
        <div class="major-card-footer">* Os comunicados publicados aparecem no CB360 Mobile, na página Comunicados, só para os elementos da corporação.</div>
      </div>`);
    fill('page-veic-status', `<div class="major-card last-card">
        <div class="major-card-header header-red fo-hflex"><i class="fa-solid fa-tower-broadcast"></i> ESTADO OPERACIONAL DE VEÍCULOS</div>
        <div class="major-card-body"><div id="vslBoard"></div></div>
        <div class="major-card-footer"></div>
      </div>`);
    /* popups deste módulo (antes no main.html): entram antes do #popup-maininfo, como estavam */
    const addPopup = html => {
      const t = document.createElement('template');
      t.innerHTML = html.trim();
      const ref = document.getElementById('popup-maininfo');
      if (ref) ref.before(t.content); else document.body.appendChild(t.content);
    };
    addPopup(`
    <div id="popup-analyze" class="popup-modal">
      <div class="popup-content popup-analyze">
        <div class="popup-header">
          <div class="header-content" style="display: flex; align-items: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle;">
              <circle cx="11" cy="11" r="8" stroke="#ffffff" stroke-width="2"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <h3 style="margin: 0; color: #ffffff; font-size: 13px; font-weight: 850; letter-spacing: 1px;">ANÁLISE DE ESCALA</h3>
          </div>
        </div>
        <div class="popup-body" style="min-height: 100px; max-height: 400px; overflow-y: auto;">
          <ul><li>Mensagem aqui</li></ul>
        </div>
        <div class="popup-footer">
          <button class="popup-btn popup-danger-btn" onclick="closePopup('popup-analyze')">OK</button>
        </div>
      </div>
    </div>
    `);
    addPopup(`
    <div id="popup-analyze-decir" class="popup-modal">
      <div class="popup-content popup-analyze" style="width: 800px; max-width: 90vw;">
        <div class="popup-header">
          <div class="header-content" style="display: flex; align-items: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle;">
              <circle cx="11" cy="11" r="8" stroke="#ffffff" stroke-width="2"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <h3 style="margin: 0; color: #ffffff; font-size: 13px; font-weight: 850; letter-spacing: 1px;">ANÁLISE DE TURNOS DECIR</h3>
          </div>
        </div>
        <div class="popup-body" style="min-height: 100px; max-height: 400px; overflow-y: auto;"></div>
        <div class="popup-footer">
          <button class="popup-btn" style="background-color: #28a745; margin-right: 8px;" onclick="requestDecirElements()"><i class="fa-solid fa-clipboard-list"></i> SOLICITAR</button>
          <button class="popup-btn popup-danger-btn" onclick="closePopup('popup-analyze-decir')"><i class="fa-solid fa-xmark"></i> FECHAR</button>
        </div>
      </div>
    </div>
    `);
    })();
    /* ------------------------- fim da construção ------------------------- */
    /* =======================================================================
    COMUNICADOS (Online)
    ======================================================================= */
    document.addEventListener('click', async function(e) {
      const btn = e.target.closest('[data-page="page-comunicados"]');
      if (btn) await loadComunicados();
    });
    async function loadComunicados() {
      window.cmBoardPanel = window.cmBoardPanel || createComunBoard({root: 'cmBoard'});
      await window.cmBoardPanel.load();
    }
    function createComunBoard(cfg) {
      const BUCKET = 'cb_pdf';
      const MAX_MB = 15;
      const S = {rows: [], q: '', file: null, sending: false, confirmDel: null};
      const root = () => document.getElementById(cfg.root);
      const corp = () => sessionStorage.getItem('currentCorpOperNr');
      const token = () => sessionStorage.getItem('authToken');
      const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
      const encPath = p => p.split('/').map(encodeURIComponent).join('/');
      const pathOf = url => {
        if (!url) return null;
        const m = String(url).match(/\/cb_pdf\/(.+)$/);
        return m ? decodeURIComponent(m[1].split('?')[0]) : (String(url).startsWith('http') ? null : url);
      };
      const fmtDate = d => { if (!d) return '—'; const x = new Date(d); return isNaN(x) ? '—' : x.toLocaleDateString('pt-PT') + ' · ' + x.toLocaleTimeString('pt-PT', {hour: '2-digit', minute: '2-digit'}); };
      const fmtSize = b => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
      const safeName = n => String(n || 'comunicado.pdf').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9._-]+/g, '_').replace(/_+/g, '_').slice(-80);
      const pop = (t, m) => (typeof showPopup === 'function' ? showPopup(t, m) : alert(m));
      (function css() {
        if (document.getElementById('cm-css')) return;
        const st = document.createElement('style');
        st.id = 'cm-css';
        st.textContent = `
      .cm-wrap {display: grid; grid-template-columns: 380px 1fr; gap: 16px; align-items: start;}
      .cm-card {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); overflow: hidden;}
      .cm-card-h {padding: 12px 16px; border-bottom: 1px solid #f1f3f5; background: #fafbfc; font-size: 13px; font-weight: 700; color: #2c3e50; display: flex; align-items: center; gap: 8px;}
      .cm-card-h span.cm-count {margin-left: auto; font-size: 11px; font-weight: 700; background: #eef2f7; color: #45556a; border-radius: 999px; padding: 2px 9px;}
      .cm-form {padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 12px;}
      .cm-lbl {font-size: 11px; font-weight: 700; color: #6c757d; text-transform: uppercase; letter-spacing: .4px; margin-bottom: 5px; display: block;}
      .cm-in {width: 100%; height: 38px; border: 1px solid #dee2e6; border-radius: 8px; padding: 0 11px; font-size: 13px; color: #2c3e50; box-sizing: border-box; font-family: inherit;}
      .cm-in:focus {outline: none; border-color: #c62828; box-shadow: 0 0 0 3px rgba(198,40,40,.12);}
      .cm-drop {border: 2px dashed #d5dbe1; border-radius: 10px; padding: 22px 14px; text-align: center; color: #6c757d; font-size: 12.5px; cursor: pointer !important; transition: all .15s; background: #fcfcfd;}
      .cm-drop * {cursor: pointer !important;}
      .cm-drop:hover, .cm-drop.over {border-color: #c62828; background: #fff6f6; color: #c62828;}
      .cm-drop .cm-ico {font-size: 28px; display: block; margin-bottom: 6px;}
      .cm-drop b {color: #2c3e50;}
      .cm-file {display: flex; align-items: center; gap: 10px; border: 1px solid #e9ecef; border-radius: 10px; padding: 9px 11px; background: #fff;}
      .cm-file .cm-pdf {width: 34px; height: 34px; border-radius: 8px; background: #fdecea; color: #c62828; font-size: 10px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0;}
      .cm-file .cm-fn {flex: 1; min-width: 0;}
      .cm-file .cm-fn b {display: block; font-size: 12.5px; color: #2c3e50; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
      .cm-file .cm-fn small {font-size: 11px; color: #8a949e;}
      .cm-x {border: 0; background: #f1f3f5; color: #6c757d; width: 26px; height: 26px; border-radius: 6px; cursor: pointer; font-size: 13px;}
      .cm-x:hover {background: #fdecea; color: #c62828;}
      .cm-check {display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: #2c3e50; cursor: pointer;}
      .cm-check input {width: 15px; height: 15px; accent-color: #c62828; margin: 0; cursor: pointer !important;}
      .cm-send {height: 40px; border: 0; border-radius: 8px; background: linear-gradient(to right, #8b0000, #c62828); color: #fff; font-weight: 700; font-size: 13px; letter-spacing: .3px; cursor: pointer; box-shadow: 0 2px 6px rgba(198,40,40,.25);}
      .cm-send:hover {filter: brightness(1.07);}
      .cm-send:disabled {opacity: .55; cursor: default; filter: none;}
      .cm-hint {font-size: 11px; color: #8a949e; line-height: 1.4;}
      .cm-tools {padding: 10px 16px; border-bottom: 1px solid #f1f3f5;}
      .cm-list {max-height: calc(100vh - 400px); min-height: 200px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #cfd4da transparent;}
      .cm-list::-webkit-scrollbar {width: 5px;}
      .cm-list::-webkit-scrollbar-thumb {background: #cfd4da; border-radius: 10px;}
      .cm-row {display: flex; align-items: center; gap: 12px; padding: 9px 16px;}
      .cm-row + .cm-row {border-top: 1px solid #f4f5f7;}
      .cm-row:hover {background: #fafbfc;}
      .cm-row .cm-pdf {width: 32px; height: 32px; border-radius: 8px; background: #fdecea; color: #c62828; font-size: 10px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0;}
      .cm-row .cm-t {flex: 1; min-width: 0;}
      .cm-row .cm-t b {display: block; font-size: 13px; color: #2c3e50; line-height: 1.25;}
      .cm-row .cm-t small {font-size: 11px; color: #8a949e;}
      .cm-new {font-size: 10px; font-weight: 800; color: #2e7d32; background: #e8f5e9; border-radius: 999px; padding: 1px 7px; margin-left: 6px; vertical-align: 1px;}
      .cm-a {border: 1px solid #dee2e6; background: #fff; border-radius: 7px; height: 28px; padding: 0 10px; font-size: 12px; font-weight: 600; color: #2c3e50; cursor: pointer; flex-shrink: 0;}
      .cm-a:hover {border-color: #2c3e50;}
      .cm-a.del {color: #c62828; border-color: #f1c0c0; background: #fff5f5;}
      .cm-a.del:hover {background: #ffe9e9;}
      .cm-a.del.sure {background: #c62828; color: #fff; border-color: #c62828;}
      .cm-empty {padding: 40px 16px; text-align: center; color: #8a949e; font-size: 13px;}
      @media (max-width: 1100px) {.cm-wrap {grid-template-columns: 1fr;} .cm-list {max-height: none;}}`;
        document.head.appendChild(st);
      })();
      async function load() {
        const el = root(); if (!el) return;
        if (!el.dataset.ready) { el.innerHTML = shell(); bindForm(); el.dataset.ready = '1'; }
        const list = el.querySelector('.cm-list');
        list.innerHTML = '<div class="cm-empty">A carregar comunicados…</div>';
        try {
          const r = await fetch(`${SUPABASE_URL}/rest/v1/serv_comun?select=*&corp_oper_nr=eq.${corp()}&order=created_at.desc`, {headers: getSupabaseHeaders()});
          if (!r.ok) throw new Error('HTTP ' + r.status);
          S.rows = await r.json();
        } catch (e) {
          console.error('Erro ao carregar comunicados:', e);
          S.rows = [];
          list.innerHTML = '<div class="cm-empty">Erro ao carregar comunicados.</div>';
          return;
        }
        renderList();
      }
      function shell() {
        return `
        <div class="cm-wrap">
          <div class="cm-card">
            <div class="cm-card-h"><i class="fa-solid fa-paper-plane"></i> Novo comunicado</div>
            <div class="cm-form">
              <div><label class="cm-lbl" for="cmTitle">Título</label>
                <input id="cmTitle" class="cm-in" maxlength="120" placeholder="Ex.: Ordem de Serviço n.º 12/2026"></div>
              <div><span class="cm-lbl">Ficheiro PDF</span>
                <div class="cm-filebox"></div>
                <input id="cmFile" type="file" accept="application/pdf,.pdf" style="display:none"></div>
              <label class="cm-check"><input id="cmNotify" type="checkbox" checked> Notificar todos os elementos (push)</label>
              <button type="button" class="cm-send" id="cmSend">Publicar comunicado</button>
              <div class="cm-hint">O PDF fica guardado de forma privada e só é visível para os elementos da corporação, na página Comunicados do CB360 Mobile. Máximo ${MAX_MB} MB.</div>
            </div>
          </div>
          <div class="cm-card">
            <div class="cm-card-h"><i class="fa-solid fa-file-lines"></i> Comunicados publicados <span class="cm-count">0</span></div>
            <div class="cm-tools"><input class="cm-in cm-q" placeholder="Procurar comunicado…"></div>
            <div class="cm-list"></div>
          </div>
        </div>`;
      }
      function renderFile() {
        const box = root().querySelector('.cm-filebox');
        if (!S.file) {
          box.innerHTML = `<div class="cm-drop"><span class="cm-ico"><i class="fa-solid fa-paperclip"></i></span><b>Arraste o PDF para aqui</b><br>ou clique para escolher</div>`;
          const d = box.querySelector('.cm-drop');
          d.onclick = () => root().querySelector('#cmFile').click();
          d.ondragover = ev => { ev.preventDefault(); d.classList.add('over'); };
          d.ondragleave = () => d.classList.remove('over');
          d.ondrop = ev => { ev.preventDefault(); d.classList.remove('over'); pick(ev.dataTransfer.files[0]); };
        } else {
          box.innerHTML = `<div class="cm-file"><span class="cm-pdf">PDF</span><span class="cm-fn"><b>${esc(S.file.name)}</b><small>${fmtSize(S.file.size)}</small></span><button type="button" class="cm-x" title="Remover"><i class="fa-solid fa-xmark"></i></button></div>`;
          box.querySelector('.cm-x').onclick = () => { S.file = null; root().querySelector('#cmFile').value = ''; renderFile(); };
        }
      }
      function pick(f) {
        if (!f) return;
        const isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
        if (!isPdf) return pop('popup-danger', 'Só é possível publicar ficheiros PDF.');
        if (f.size > MAX_MB * 1048576) return pop('popup-danger', `O PDF tem ${fmtSize(f.size)}. O máximo é ${MAX_MB} MB.`);
        S.file = f;
        const t = root().querySelector('#cmTitle');
        if (!t.value.trim()) t.value = f.name.replace(/\.pdf$/i, '').replace(/[_]+/g, ' ').trim();
        renderFile();
      }
      function bindForm() {
        const el = root();
        renderFile();
        el.querySelector('#cmFile').onchange = ev => pick(ev.target.files[0]);
        el.querySelector('#cmSend').onclick = publish;
        el.querySelector('.cm-q').oninput = ev => { S.q = ev.target.value.trim().toLowerCase(); renderList(); };
      }
      function renderList() {
        const el = root();
        el.querySelector('.cm-count').textContent = S.rows.length;
        const list = el.querySelector('.cm-list');
        const rows = S.rows.filter(r => !S.q || String(r.comun_title || '').toLowerCase().includes(S.q));
        if (!rows.length) { list.innerHTML = `<div class="cm-empty">${S.rows.length ? 'Nenhum comunicado corresponde à pesquisa.' : 'Ainda não há comunicados publicados.'}</div>`; return; }
        const week = Date.now() - 7 * 864e5;
        list.innerHTML = rows.map((r, i) => {
          const k = S.rows.indexOf(r);
          const isNew = r.created_at && new Date(r.created_at).getTime() > week;
          return `<div class="cm-row">
            <span class="cm-pdf">PDF</span>
            <span class="cm-t"><b>${esc(r.comun_title || 'Comunicado')}${isNew ? '<span class="cm-new">NOVO</span>' : ''}</b><small>${fmtDate(r.created_at)}</small></span>
            <button type="button" class="cm-a" data-view="${k}"><i class="fa-solid fa-eye"></i> Ver</button>
            <button type="button" class="cm-a del ${S.confirmDel === k ? 'sure' : ''}" data-del="${k}">${S.confirmDel === k ? 'Confirmar?' : '<i class="fa-solid fa-trash-can"></i>'}</button>
          </div>`;
        }).join('');
        list.querySelectorAll('[data-view]').forEach(b => b.onclick = () => view(S.rows[+b.dataset.view], b));
        list.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
          const k = +b.dataset.del;
          if (S.confirmDel !== k) { S.confirmDel = k; renderList(); setTimeout(() => { if (S.confirmDel === k) { S.confirmDel = null; renderList(); } }, 4000); return; }
          S.confirmDel = null; remove(S.rows[k]);
        });
      }
      async function view(r, btn) {
        const path = pathOf(r.comun_url);
        const w = window.open('', '_blank');
        if (btn) { btn.disabled = true; btn.textContent = '…'; }
        try {
          let blobUrl = null;
          if (path) {
            const res = await fetch(`${SUPABASE_URL}/storage/v1/object/authenticated/${BUCKET}/${encPath(path)}`, {headers: {apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token()}`}});
            if (!res.ok) throw new Error('HTTP ' + res.status);
            blobUrl = URL.createObjectURL(new Blob([await res.arrayBuffer()], {type: 'application/pdf'}));
            setTimeout(() => URL.revokeObjectURL(blobUrl), 120000);
          } else {
            blobUrl = r.comun_url;
          }
          if (w) w.location.href = blobUrl; else window.open(blobUrl, '_blank');
        } catch (e) {
          if (w) w.close();
          console.error('Erro ao abrir PDF:', e);
          pop('popup-danger', 'Não foi possível abrir o PDF.');
        } finally {
          if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-eye"></i> Ver'; }
        }
      }
      async function publish() {
        if (S.sending) return;
        const el = root();
        const title = el.querySelector('#cmTitle').value.trim();
        const notify = el.querySelector('#cmNotify').checked;
        if (!title) return pop('popup-danger', 'Indique o título do comunicado.');
        if (!S.file) return pop('popup-danger', 'Escolha o ficheiro PDF.');
        const c = corp();
        if (!c || !token()) return pop('popup-danger', 'Sessão inválida. Volte a iniciar sessão.');
        const btn = el.querySelector('#cmSend');
        S.sending = true; btn.disabled = true; btn.textContent = 'A publicar…';
        const path = `${c}/${Date.now()}_${safeName(S.file.name.replace(/\.pdf$/i, '')) || 'comunicado'}.pdf`;
        let uploaded = false;
        try {
          const up = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${encPath(path)}`, {
            method: 'POST',
            headers: {apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token()}`, 'Content-Type': 'application/pdf', 'x-upsert': 'false'},
            body: S.file
          });
          if (!up.ok) throw new Error('Upload: ' + (await up.text()));
          uploaded = true;
          const ins = await fetch(`${SUPABASE_URL}/rest/v1/serv_comun`, {
            method: 'POST', headers: getSupabaseHeaders(),
            body: JSON.stringify({corp_oper_nr: c, comun_title: title, comun_url: path, created_at: new Date().toISOString()})
          });
          if (!ins.ok) throw new Error('Registo: ' + (await ins.text()));
          if (notify) notifyAll(c, title);
          pop('popup-success', notify ? 'Comunicado publicado e elementos notificados!' : 'Comunicado publicado!');
          S.file = null; el.querySelector('#cmTitle').value = ''; el.querySelector('#cmFile').value = '';
          renderFile();
          await load();
        } catch (e) {
          console.error('Erro ao publicar comunicado:', e);
          if (uploaded) {   /* não deixa ficheiros órfãos no Storage */
            fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${encPath(path)}`, {method: 'DELETE', headers: {apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token()}`}}).catch(() => {});
          }
          pop('popup-danger', 'Não foi possível publicar o comunicado.');
        } finally {
          S.sending = false; btn.disabled = false; btn.textContent = 'Publicar comunicado';
        }
      }
      async function notifyAll(c, title) {
        const msg = `📄 Novo comunicado: "${title}". Consulte na área de Comunicados.`;
        try {
          const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?corp_oper_nr=eq.${c}&elem_state=eq.true&select=n_int`, {headers: getSupabaseHeaders()});
          const users = r.ok ? await r.json() : [];
          if (users.length) {
            const now = new Date().toISOString();
            fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {method: 'POST', headers: getSupabaseHeaders(),
              body: JSON.stringify(users.map(u => ({n_int: u.n_int, corp_oper_nr: c, title: 'COMUNICADOS', message: msg, is_read: false, created_at: now})))
            }).catch(e => console.error('Erro notificações:', e));
          }
          fetch('https://cb-360-app.vercel.app/api/sendPush', {method: 'POST', headers: cb360PushHeaders(),
            body: JSON.stringify({recipient_nint: 'geral', tipo: 'aviso', pagina: 'Comunic', sender_name: 'CB360 Online', message_text: msg})
          }).catch(e => console.error('Erro Push:', e));
        } catch (e) {
          console.error('Erro ao notificar elementos:', e);
        }
      }
      async function remove(r) {
        const path = pathOf(r.comun_url);
        try {
          const del = await fetch(`${SUPABASE_URL}/rest/v1/serv_comun?corp_oper_nr=eq.${corp()}&comun_url=eq.${encodeURIComponent(r.comun_url)}`, {
            method: 'DELETE', headers: {...getSupabaseHeaders(), Prefer: 'return=representation'}
          });
          if (!del.ok) throw new Error(await del.text());
          const gone = await del.json();
          if (!gone.length) throw new Error('Sem permissão para eliminar (0 linhas).');
          if (path) {
            fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${encPath(path)}`, {method: 'DELETE', headers: {apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token()}`}})
              .catch(e => console.error('Erro ao apagar ficheiro:', e));
          }
          pop('popup-success', 'Comunicado eliminado.');
          await load();
        } catch (e) {
          console.error('Erro ao eliminar comunicado:', e);
          pop('popup-danger', 'Não foi possível eliminar o comunicado.');
        }
      }
      return {load};
    }
    /* =======================================================================
    ESTADOS DOS VEÍCULOS (Online)
    ======================================================================= */
    const VSL_POLL_MS = 10000;
    const VSL_POLL_OPEN_MS = 3000;
    const VSL_POLL_RT_MS = 300000;   /* com o sinal ligado, a leitura é só reserva */
    const vslRtOk = () => VSL.rtHub ? VSL.rtHub.ok() : VSL.rt.ok;
    const VSL_ACTIONS = {'Saída Und.': {label: 'Saída do Quartel', color: '#e53935', icon: 'fa-truck-fast', state: 'out'}, 'Chegada TO': {label: 'Chegada ao TO', color: '#0282fa', icon: 'fa-location-dot', state: 'to'},
                         'Saída TO': {label: 'Saída do TO', color: '#ef8f00', icon: 'fa-arrow-rotate-left', state: 'back'}, 'Chegada Und.': {label: 'Chegada ao Quartel', color: '#2e7d32', icon: 'fa-warehouse', state: 'home'},
                         'Retido por Falta de Macas': {label: 'Retido · Falta de Macas', color: '#4b5563', icon: 'fa-ban', state: 'held'}, 'Retido por Aguarda Triagem': {label: 'Retido · Aguarda Triagem', color: '#4b5563', icon: 'fa-ban', state: 'held'},
                         'Fim de Retenção': {label: 'Fim de Retenção', color: '#00897b', icon: 'fa-circle-check', state: 'to'}, 'INOP': {label: 'Inoperacional', color: '#c62828', icon: 'fa-screwdriver-wrench', state: 'inop'},
                         'Em Parque (manual)': {label: 'Em Parque', color: '#2e7d32', icon: 'fa-warehouse', state: 'home'}, 'Em Serviço (manual)': {label: 'Em Serviço', color: '#ef8f00', icon: 'fa-truck-fast', state: 'out'}
                        };
    const VSL = {date: null, vehicle: 'todos', rows: [], unread: [], timer: null, lastMaxId: 0, titleTimer: null, baseTitle: document.title, rt: {client: null, ch: null, ok: false, retry: null, deb: null}};
    const vslEsc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
    const vslCorp = () => sessionStorage.getItem('currentCorpOperNr');
    const vslAct = a => VSL_ACTIONS[a] || {label: a, color: '#6b7280', icon: 'fa-circle-info', state: 'other'};
    const vslPad = n => String(n).padStart(2, '0');
    const vslToday = () => { const d = new Date(); return `${d.getFullYear()}-${vslPad(d.getMonth() + 1)}-${vslPad(d.getDate())}`; };
    const vslTime = iso => { const d = new Date(iso); return `${vslPad(d.getHours())}:${vslPad(d.getMinutes())}`; };
    const vslPump = m => m ? `${vslPad(Math.floor(m / 60))}h${vslPad(m % 60)}m` : '';
    const vslSince = iso => { const m = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000)); return `${Math.floor(m / 60)}h${vslPad(m % 60)}`; };
    const vslPageVisible = () => { const p = document.getElementById('page-veic-status'); return !!(p && getComputedStyle(p).display !== 'none' && p.getClientRects().length > 0); };
    /* ---------- estilo ---------- */
    (function vslCss() {
      if (document.getElementById('vsl-css')) return;
      const st = document.createElement('style');
      st.id = 'vsl-css';
      st.textContent = `
      .vsl {display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 16px; align-items: start;}
      .vsl-card {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); overflow: hidden;}
      .vsl-head {min-height: 53px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 10px 14px; border-bottom: 1px solid #eef0f3; background: #fafbfc;}
      .vsl-head h4 {margin: 0; font-size: 14px; color: #2c3e50; display: flex; align-items: center; gap: 8px;}
      .vsl-head .vsl-new {background: #c62828; color: #fff; border-radius: 999px; font-size: 11px; font-weight: 700; padding: 2px 9px;}
      .vsl-head .vsl-f {margin-left: auto; display: flex; gap: 8px; align-items: center;}
      .vsl-head input, .vsl-head select {height: 32px; border: 1px solid #dee2e6; border-radius: 8px; padding: 0 9px; font-size: 12.5px; color: #2c3e50; background: #fff; font-family: inherit;}
      .vsl-head .vsl-today {height: 32px; border: 1px solid #dee2e6; background: #fff; border-radius: 8px; padding: 0 12px; font-size: 12px; font-weight: 600; cursor: pointer;}
      .vsl-feed {height: calc(100vh - 500px - var(--vslc, 0px)); min-height: 430px; box-sizing: border-box; overflow-y: auto; padding: 14px 16px; background: #f6f7f9; display: flex; flex-direction: column; gap: 8px;
                 scrollbar-width: thin; scrollbar-color: #cfd4da transparent;}
      .vsl-feed::-webkit-scrollbar {width: 6px;} .vsl-feed::-webkit-scrollbar-thumb {background: #cfd4da; border-radius: 10px;}
      .vsl-msg {display: flex; gap: 10px; align-items: flex-start; max-width: 640px;}
      .vsl-av {width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 15px; flex-shrink: 0; box-shadow: 0 2px 5px rgba(0,0,0,.15);}
      .vsl-bubble {background: #fff; border: 1px solid #e9ecef; border-radius: 4px 12px 12px 12px; padding: 8px 12px; box-shadow: 0 1px 2px rgba(0,0,0,.04); min-width: 0;}
      .vsl-msg.old {opacity: .5; transition: opacity .15s;} .vsl-msg.old:hover {opacity: 1;}
      .vsl-msg.unread .vsl-bubble {border-color: #f5c2c0; box-shadow: 0 0 0 3px rgba(198,40,40,.10);}
      .vsl-l1 {display: flex; align-items: center; gap: 8px; flex-wrap: wrap;}
      .vsl-l1 b {font-size: 13.5px; color: #1f2d3a; letter-spacing: .2px;}
      .vsl-pill {font-size: 11px; font-weight: 700; padding: 2px 9px; border-radius: 999px; color: #fff;}
      .vsl-tag-new {font-size: 9.5px; font-weight: 800; color: #c62828; letter-spacing: .5px;}
      .vsl-l2 {display: flex; flex-wrap: wrap; gap: 6px 12px; margin-top: 4px; font-size: 11.5px; color: #6c757d;}
      .vsl-l2 .chip {background: #f1f3f5; border-radius: 6px; padding: 1px 7px; color: #2c3e50; font-weight: 600;}
      .vsl-day {align-self: center; font-size: 11px; font-weight: 700; color: #6c757d; background: #e9ecef; border-radius: 999px; padding: 3px 12px; margin: 4px 0;}
      .vsl-empty {margin: auto; text-align: center; color: #8a949e; font-size: 13px;}
      .vsl-empty i {display: block; font-size: 30px; color: #cfd4da; margin-bottom: 8px;}
      .vsl-side-h {height: 53px; box-sizing: border-box; display: flex; align-items: center; gap: 8px; padding: 0 14px; border-bottom: 1px solid #eef0f3; background: #fafbfc; font-size: 13px; font-weight: 700; color: #2c3e50;}
      .vsl-veh {display: flex; align-items: center; gap: 10px; padding: 8px 14px; border-bottom: 1px solid #f4f5f7; cursor: pointer;}
      .vsl-veh:hover {background: #fafbfc;}
      .vsl-veh.sel {background: #fff5f5;}
      .vsl-veh b {font-size: 12.5px; color: #2c3e50; min-width: 74px;}
      .vsl-veh .st {font-size: 10.5px; font-weight: 700; border-radius: 999px; padding: 2px 8px; color: #fff; white-space: nowrap;}
      .vsl-veh small {margin-left: auto; color: #8a949e; font-size: 11px; white-space: nowrap;}
      .vsl-veh {flex-wrap: wrap;}
      .vsl-veh.ovd {background: #fff5f5;}
      .vsl-ovd {flex-basis: 100%; display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; color: #c62828; white-space: nowrap;}
      .vsl-ovd .sil {margin-left: auto; color: #8a949e; font-weight: 600;}
      .vsl-veh:not(.ovd) .vsl-ovd {color: #8a949e;}
      .vsl-ovd button {margin-left: auto; border: 1px solid #f5c2c0; background: #fff; color: #c62828; border-radius: 6px; padding: 2px 8px; font-size: 10.5px; font-weight: 700; cursor: pointer; font-family: inherit; white-space: nowrap; flex-shrink: 0;}
      .vsl-ovd button:hover {background: #c62828; color: #fff;}
      .vsl-side-list {height: calc(100vh - 500px - var(--vslc, 0px)); min-height: 430px; box-sizing: border-box; overflow-y: auto; scrollbar-width: thin;}
      .vsl-hidden {display: none;}
      .vsl-cards {display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; margin-bottom: 14px;}
      .vsl-vcard {background: #fff; border: 0; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.12); text-align: center; cursor: pointer; padding: 0; font-family: inherit; display: flex; flex-direction: column; transition: transform .12s, box-shadow .12s;}
      .vsl-vcard:hover {transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,.15);}
      .vsl-vcard .h {background: var(--s); color: #fff; font-size: 10px; font-weight: 800; letter-spacing: .6px; padding: 4px 0; text-transform: uppercase;}
      .vsl-vcard .ic {font-size: 22px; line-height: 1; margin-top: 8px;}
      .vsl-vcard .cd {font-size: 14px; font-weight: 700; color: #1f2933; margin: 3px 0 1px; letter-spacing: .3px;}
      .vsl-vcard .lt {font-size: 10.5px; color: #8a949e; padding: 0 6px 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
      .vsl-vcard.inop .cd {color: #7a3b3b;}
      .vsl-vcard.inop {background: #fdf3f3;}
      .vsl-vcard.ovd {box-shadow: 0 0 0 2px #c62828, 0 1px 3px rgba(0,0,0,.12);}
      .vsl-vcard.ovd .lt {color: #c62828; font-weight: 700;}
      .vsl-modal {position: fixed; inset: 0; z-index: 3000; background: rgba(0,0,0,.4); display: flex; align-items: center; justify-content: center; padding: 20px;}
      .vsl-modal-box {background: #fff; border-radius: 12px; width: 100%; max-width: 360px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,.25);}
      .vsl-modal-h {background: linear-gradient(to right, #8b0000, #c62828); color: #fff; padding: 12px 16px; font-weight: 700; font-size: 14px; display: flex; align-items: center; gap: 8px;}
      .vsl-modal-b {padding: 14px 16px; display: flex; flex-direction: column; gap: 8px;}
      .vsl-opt {display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: 1px solid #e5e7eb; border-radius: 9px; cursor: pointer; font-size: 13px; font-weight: 600; color: #2c3e50;}
      .vsl-opt input {accent-color: #c62828;}
      .vsl-opt .dot {width: 10px; height: 10px; border-radius: 50%;}
      .vsl-opt.on {border-color: #c62828; background: #fff5f5;}
      .vsl-modal-f {display: flex; gap: 8px; justify-content: flex-end; padding: 12px 16px; background: #fafbfc; border-top: 1px solid #eef0f3;}
      .vsl-modal-f button {border: 0; border-radius: 8px; padding: 8px 16px; font-weight: 700; font-size: 12.5px; cursor: pointer; font-family: inherit;}
      .vsl-modal-f .ok {background: #2e7d32; color: #fff;}
      .vsl-modal-f .cancel {background: #eef0f3; color: #2c3e50;}
      @media (max-width: 1100px) {.vsl {grid-template-columns: 1fr;}}`;
      document.head.appendChild(st);
    })();
    /* ---------- tabela escondida usada pelo createBlinker (uma linha por mensagem por ler) ---------- */
    function vslEnsureHiddenTable() {
      if (document.getElementById('vsl-unread-tbody')) return;
      const t = document.createElement('table');
      t.className = 'vsl-hidden';
      t.innerHTML = '<tbody id="vsl-unread-tbody"></tbody>';
      document.body.appendChild(t);
    }
    vslEnsureHiddenTable();
    let vehicleStatusBlinker = null;
    /* ---------- leitura de 10 em 10 s (corre sempre, mesmo com a página fechada) ---------- */
    async function vslPoll() {
      const corp = vslCorp();
      if (!corp || !document.querySelector('[data-page="page-veic-status"]')) return;
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/vehicle_status_log?select=id,vehicle,action,created_at&corp_oper_nr=eq.${corp}&is_read=eq.false&order=id.asc&limit=200`, {headers: getSupabaseHeaders()});
        if (!r.ok) return;
        VSL.unread = await r.json();
        const tb = document.getElementById('vsl-unread-tbody');
        if (tb) tb.innerHTML = VSL.unread.map(x => `<tr><td>${x.id}</td></tr>`).join('');
        vslTitle(VSL.unread.length);
        /* com a página aberta, recarrega sempre (apanha também os que outra sessão já marcou como lidos) */
        if (vslPageVisible()) await vslLoad(true);
      } catch (e) {
        console.warn('Estados dos veículos:', e);
      }
    }
    function vslTitle(n) {
      clearInterval(VSL.titleTimer); VSL.titleTimer = null;
      if (!n) { document.title = VSL.baseTitle; return; }
      let on = false;
      VSL.titleTimer = setInterval(() => { on = !on; document.title = on ? `🔴 ${n} estado${n > 1 ? 's' : ''} novo${n > 1 ? 's' : ''} · CB360` : VSL.baseTitle; }, 1000);
    }
    function vslStart() {
      if (VSL.timer) return;
      if (!vehicleStatusBlinker && typeof createBlinker === 'function') {
        vehicleStatusBlinker = createBlinker({pageId: 'page-veic-status', tableId: 'vsl-unread-tbody', blinkClass: 'blink-veic-status-js', primaryColor: '#343A40', blinkColor: '#DC3545'});
      }
      const tick = async () => {
        await vslPoll();
        VSL.timer = setTimeout(tick, vslRtOk() ? VSL_POLL_RT_MS : (vslPageVisible() ? VSL_POLL_OPEN_MS : VSL_POLL_MS));
      };
      VSL.timer = -1;
      tick();
      vslRealtime();
    }
    /* ---------- tempo real: sinal "mudou" enviado pela base de dados (SQL 41) ---------- */
    function vslRealtimeKick() {
      clearTimeout(VSL.rt.deb);
      VSL.rt.deb = setTimeout(() => vslPoll(), 300);
    }
    async function vslRtConnect() {
      const rt = VSL.rt;
      clearTimeout(rt.retry);
      try {
        if (!rt.client) rt.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {accessToken: async () => sessionStorage.getItem('authToken')});
        if (rt.ch) { const old = rt.ch; rt.ch = null; try { await rt.client.removeChannel(old); } catch (_) {} }
        const ch = rt.client.channel(`cb360-estados-${String(vslCorp() || '').padStart(4, '0')}`)
          .on('broadcast', {event: 'mudou'}, vslRealtimeKick)
          .subscribe(st => {
            if (rt.ch !== ch) return;
            if (st === 'SUBSCRIBED') { rt.ok = true; vslRealtimeKick(); return; }
            rt.ok = false;
            rt.retry = setTimeout(vslRtConnect, 5000);
          });
        rt.ch = ch;
      } catch (e) {
        console.warn('Estados dos veículos (tempo real):', e);
        rt.ok = false;
        rt.retry = setTimeout(vslRtConnect, 15000);
      }
    }
    function vslRealtime() {
      /* ligação partilhada do mainloader (cb360RT): uma só ligação para todo o Online */
      if (window.cb360RT) { VSL.rtHub = window.cb360RT.on('estados', vslRealtimeKick); return; }
      const go = () => {
        vslRtConnect();
        setInterval(() => {
          const rt = VSL.rt;
          if (rt.client && (!rt.ch || rt.ch.state !== 'joined' || !rt.client.realtime.isConnected())) { rt.ok = false; vslRtConnect(); }
        }, 30000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) vslRealtimeKick(); });
      };
      if (typeof SUPABASE_ANON_KEY === 'undefined') { console.warn('Estados dos veículos: SUPABASE_ANON_KEY não existe, fica a atualização de 3 / 10 s.'); return; }
      if (window.supabase && window.supabase.createClient) return go();
      const sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.js';
      sc.onload = go;
      sc.onerror = () => console.warn('Estados dos veículos: biblioteca do Supabase não carregou, fica a atualização de 3 / 10 s.');
      document.head.appendChild(sc);
    }
    document.addEventListener('DOMContentLoaded', () => setTimeout(vslStart, 1500));
    if (document.readyState !== 'loading') setTimeout(vslStart, 1500);
    /* ---------- abrir a página ---------- */
    document.addEventListener('click', e => {
      if (e.target.closest('[data-page="page-veic-status"]')) setTimeout(() => vslLoad(false), 50);
    });
    async function vslLoad(silent) {
      const root = document.getElementById('vslBoard'); if (!root) return;
      if (!root.dataset.ready) { vslShell(root); root.dataset.ready = '1'; }
      if (!VSL.date) { VSL.date = vslToday(); root.querySelector('#vslDate').value = VSL.date; }
      const corp = vslCorp();
      const from = new Date(VSL.date + 'T00:00:00'), to = new Date(VSL.date + 'T00:00:00'); to.setDate(to.getDate() + 1);
      try {
        const [r1, r2, r3] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/vehicle_status_log?select=*&corp_oper_nr=eq.${corp}&created_at=gte.${from.toISOString()}&created_at=lt.${to.toISOString()}&order=created_at.asc&limit=1000`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/vehicle_status?select=vehicle,current_status,is_inop&corp_oper_nr=eq.${corp}`, {headers: getSupabaseHeaders()}),
          fetch(`${SUPABASE_URL}/rest/v1/rpc/cb360_vehicle_overdue_mine`, {method: 'POST', headers: getSupabaseHeaders(), body: '{}'}).catch(() => null)
        ]);
        if (!r1.ok) throw new Error('HTTP ' + r1.status);
        VSL.rows = await r1.json();
        VSL.fleet = r2.ok ? await r2.json() : [];
        VSL.overdue = {};
        if (r3 && r3.ok) (await r3.json()).forEach(o => { VSL.overdue[o.vehicle] = o; });
        if (!silent || !VSL.oldIds) VSL.oldIds = new Set(VSL.rows.filter(x => x.is_read).map(x => x.id));
      } catch (e) {
        if (!silent) root.querySelector('.vsl-feed').innerHTML = '<div class="vsl-empty"><i class="fa-solid fa-triangle-exclamation"></i>Não foi possível carregar os estados.</div>';
        return;
      }
      VSL.lastMaxId = Math.max(VSL.lastMaxId, ...VSL.rows.map(x => x.id), 0);
      vslRender();
      vslMarkRead();
    }
    function vslShell(root) {
      root.innerHTML = `
        <div class="vsl-cards" id="vslCards"></div>
        <div class="vsl">
          <div class="vsl-card">
            <div class="vsl-head">
              <h4><i class="fa-solid fa-tower-broadcast" style="color:#c62828;"></i>Atualizações de estado <span class="vsl-new" id="vslNew" style="display:none;"></span></h4>
              <div class="vsl-f">
                <select id="vslVeh"><option value="todos">Todos os veículos</option></select>
                <input type="date" id="vslDate">
                <button type="button" class="vsl-today" id="vslToday">Hoje</button>
              </div>
            </div>
            <div class="vsl-feed" id="vslFeed"></div>
          </div>
          <div class="vsl-card">
            <div class="vsl-side-h"><i class="fa-solid fa-truck-medical" style="color:#c62828; margin-right:6px;"></i>Onde estão agora</div>
            <div class="vsl-side-list" id="vslFleet"></div>
          </div>
        </div>`;
      root.querySelector('#vslDate').onchange = ev => { VSL.date = ev.target.value || vslToday(); vslLoad(false); };
      root.querySelector('#vslToday').onclick = () => { VSL.date = vslToday(); root.querySelector('#vslDate').value = VSL.date; vslLoad(false); };
      root.querySelector('#vslVeh').onchange = ev => { VSL.vehicle = ev.target.value; vslRender(); };
    }
    function vslRender() {
      const root = document.getElementById('vslBoard'); if (!root) return;
      const feed = root.querySelector('#vslFeed');
      const nearBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight < 80;
      const sel = root.querySelector('#vslVeh');
      const vehs = [...new Set([...VSL.rows.map(x => x.vehicle), ...(VSL.fleet || []).map(x => x.vehicle)])].filter(Boolean).sort();
      const cur = VSL.vehicle;
      const opts = '<option value="todos">Todos os veículos</option>' + vehs.map(v => `<option value="${vslEsc(v)}">${vslEsc(v)}</option>`).join('');
      if (sel.dataset.opts !== opts) { sel.innerHTML = opts; sel.dataset.opts = opts; }
      sel.value = vehs.includes(cur) ? cur : 'todos';
      VSL.vehicle = sel.value;
      /* mensagens */
      const rows = VSL.rows.filter(x => VSL.vehicle === 'todos' || x.vehicle === VSL.vehicle);
      const unreadIds = new Set(VSL.unread.map(x => x.id));
      const nNew = rows.filter(x => !x.is_read || unreadIds.has(x.id)).length;
      const badge = root.querySelector('#vslNew');
      badge.style.display = nNew ? '' : 'none';
      badge.textContent = `${nNew} nova${nNew > 1 ? 's' : ''}`;
      if (!rows.length) {
        feed.innerHTML = `<div class="vsl-empty"><i class="fa-regular fa-comments"></i>Sem atualizações ${VSL.date === vslToday() ? 'hoje' : 'neste dia'}${VSL.vehicle !== 'todos' ? ' para ' + vslEsc(VSL.vehicle) : ''}.</div>`;
      } else {
        const d = new Date(VSL.date + 'T12:00:00');
        feed.innerHTML = `<div class="vsl-day">${d.toLocaleDateString('pt-PT', {weekday: 'long', day: '2-digit', month: 'long'})}</div>` + rows.map(x => {
          const a = vslAct(x.action);
          const isNew = !x.is_read;
          const extra = [
            x.km ? `<span class="chip"><i class="fa-solid fa-road" style="margin-right:4px;"></i>${vslEsc(x.km)} km</span>` : '',
            x.pump_minutes ? `<span class="chip"><i class="fa-solid fa-faucet-drip" style="margin-right:4px;"></i>Bomba ${vslPump(x.pump_minutes)}</span>` : ''
          ].join('');
          return `<div class="vsl-msg ${isNew ? 'unread' : ''} ${VSL.oldIds && VSL.oldIds.has(x.id) ? 'old' : ''}">
            <div class="vsl-av" style="background:${a.color}"><i class="fa-solid ${a.icon}"></i></div>
            <div class="vsl-bubble">
              <div class="vsl-l1"><b>${vslEsc(x.vehicle)}</b><span class="vsl-pill" style="background:${a.color}">${vslEsc(a.label)}</span>${isNew ? '<span class="vsl-tag-new">NOVO</span>' : ''}</div>
              <div class="vsl-l2"><span><i class="fa-regular fa-clock" style="margin-right:4px;"></i>${vslTime(x.created_at)}</span>${extra}${x.sent_by_name || x.sent_by ? `<span>por ${vslEsc(x.sent_by_name || 'Nº ' + x.sent_by)}</span>` : ''}${x.read_at ? `<span title="Lida às ${vslTime(x.read_at)}"><i class="fa-solid fa-check-double" style="color:#2e7d32;"></i></span>` : ''}</div>
            </div>
          </div>`;
        }).join('');
        if (nearBottom || !feed.dataset.scrolled) { feed.scrollTop = feed.scrollHeight; feed.dataset.scrolled = '1'; }
      }
      const last = {};
      VSL.rows.forEach(x => { last[x.vehicle] = x; });
      const fleet = root.querySelector('#vslFleet');
      const list = vehs.map(v => {
        const f = (VSL.fleet || []).find(y => y.vehicle === v) || {};
        const l = last[v];
        let txt, col;
        if (f.is_inop) { txt = 'INOP'; col = '#c62828'; }
        else if (l) { const a = vslAct(l.action); txt = a.state === 'home' ? 'Em Parque' : a.label; col = a.state === 'home' ? '#2e7d32' : a.color; }
        else if (f.current_status === 'Em Serviço') { txt = 'Em Serviço'; col = '#ef8f00'; }
        else { txt = 'Em Parque'; col = '#2e7d32'; }
        const o = (VSL.overdue || {})[v];
        const ovd = o ? `<div class="vsl-ovd"><i class="fa-solid fa-triangle-exclamation"></i>Sem estado há ${vslSince(o.last_at)}` +
                        (o.silenced ? `<span class="sil"><i class="fa-solid fa-bell-slash" style="margin-right:4px;"></i>Operação prolongada</span>`
                                    : `<button type="button" data-sil="${vslEsc(v)}" title="Calar os avisos desta viatura até enviar o próximo estado"><i class="fa-solid fa-bell-slash" style="margin-right:4px;"></i>Operação prolongada</button>`) + `</div>` : '';
        return `<div class="vsl-veh ${VSL.vehicle === v ? 'sel' : ''} ${o && !o.silenced ? 'ovd' : ''}" data-veh="${vslEsc(v)}"><b>${vslEsc(v)}</b><span class="st" style="background:${col}">${vslEsc(txt)}</span><small>${l ? vslTime(l.created_at) : ''}</small>${ovd}</div>`;
      });
      fleet.innerHTML = list.length ? list.join('') : '<div class="vsl-empty" style="padding:20px;">Sem veículos.</div>';
      vslRenderCards(root);
      fleet.querySelectorAll('[data-sil]').forEach(b => b.onclick = async ev => {
        ev.stopPropagation();
        b.disabled = true;
        try {
          const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cb360_vehicle_silence`, {method: 'POST', headers: getSupabaseHeaders(), body: JSON.stringify({p_vehicle: b.dataset.sil})});
          if (!r.ok) throw new Error('HTTP ' + r.status);
          if (VSL.overdue[b.dataset.sil]) VSL.overdue[b.dataset.sil].silenced = true;
          vslRender();
        } catch (e) {
          console.warn('Silenciar aviso:', e);
          b.disabled = false;
        }
      });
      fleet.querySelectorAll('[data-veh]').forEach(el => el.onclick = () => {
        VSL.vehicle = VSL.vehicle === el.dataset.veh ? 'todos' : el.dataset.veh;
        root.querySelector('#vslVeh').value = VSL.vehicle;
        vslRender();
      });
    }
    /* ---------- cartões das viaturas (o antigo Sitop. Veículos, agora aqui) ---------- */
    const VSL_TYPE_ORDER = {'VCOT': 1, 'VCOC': 2, 'VTTP': 3, 'VLCI': 4, 'VFCI': 5, 'VECI': 6, 'VRCI': 7, 'VUCI': 8, 'VSAT': 9, 'VSAE': 10, 'VTTU': 11, 'VTTF': 12, 'VTTR': 13,
                            'VALE': 14, 'VOPE': 15, 'VETA': 16, 'VE30': 17, 'VE32': 18, 'VP00': 19, 'ABSC': 20, 'ABCI': 21, 'ABTM': 22, 'ABTD': 23, 'VDTD': 24, 'ATRL': 25};
    const VSL_AMB = ['ABSC', 'ABCI', 'ABTM', 'ABTD', 'VDTD'];
    function vslVehicleKind(code) {
      const t = String(code).split('-')[0];
      if (VSL_AMB.includes(t)) return {cls: 't-amb', icon: '<i class="fa-solid fa-truck-medical"></i>'};
      if (t.startsWith('V')) return {cls: 't-fire', icon: '<i class="fa-solid fa-fire"></i>'};
      return {cls: 't-other', icon: '<i class="fa-solid fa-car"></i>'};
    }
    function vslSortVehicles(list) {
      return [...list].sort((a, b) => {
        const [ta, na] = a.split('-'), [tb, nb] = b.split('-');
        const oa = VSL_TYPE_ORDER[ta] || 999, ob = VSL_TYPE_ORDER[tb] || 999;
        return oa === ob ? (parseInt(na, 10) || 0) - (parseInt(nb, 10) || 0) : oa - ob;
      });
    }
    function vslRenderCards(root) {
      const box = root.querySelector('#vslCards'); if (!box) return;
      const fleet = VSL.fleet || [];
      const last = {};
      if (VSL.date === vslToday()) VSL.rows.forEach(x => { last[x.vehicle] = x; });
      const html = vslSortVehicles(fleet.map(f => f.vehicle).filter(Boolean)).map(v => {
        const f = fleet.find(y => y.vehicle === v) || {};
        const k = vslVehicleKind(v);
        const o = (VSL.overdue || {})[v];
        const l = last[v];
        const st = f.is_inop ? 'inop' : (f.current_status === 'Em Serviço' ? 'serv' : 'park');
        const col = {inop: '#c62828', serv: '#ef8f00', park: '#2e7d32'}[st];
        const lab = {inop: 'INOP', serv: 'Em Serviço', park: 'Em Parque'}[st];
        const sub = o && !o.silenced ? `Sem estado há ${vslSince(o.last_at)}`
                  : l ? `${vslAct(l.action).label} · ${vslTime(l.created_at)}`
                  : (st === 'inop' ? 'Inoperacional' : 'Sem estados hoje');
        return `<button type="button" class="vsl-vcard ${st} ${o && !o.silenced ? 'ovd' : ''}" style="--s:${col}" data-card="${vslEsc(v)}" title="Alterar estado de ${vslEsc(v)}"><span class="h">${lab}</span><span class="ic">${k.icon}</span><span class="cd">${vslEsc(v)}</span><span class="lt">${vslEsc(sub)}</span></button>`;
      }).join('');
      if (box.dataset.html !== html) {
        box.innerHTML = html;
        box.dataset.html = html;
        box.querySelectorAll('[data-card]').forEach(b => b.onclick = () => vslOpenStatusModal(b.dataset.card));
      }
      root.style.setProperty('--vslc', (box.offsetHeight ? box.offsetHeight + 14 : 0) + 'px');
    }
    /* ---------- alterar estado à mão (substitui o antigo "Vehicle Operational Status") ---------- */
    function vslOpenStatusModal(vehicle) {
      const f = (VSL.fleet || []).find(y => y.vehicle === vehicle) || {};
      const cur = f.is_inop ? 'INOP' : (f.current_status === 'Em Serviço' ? 'Em Serviço (manual)' : 'Em Parque (manual)');
      const opts = [['Em Parque (manual)', 'Em Parque', '#2e7d32'], ['Em Serviço (manual)', 'Em Serviço', '#ef8f00'], ['INOP', 'Inoperacional (INOP)', '#c62828']];
      const m = document.createElement('div');
      m.className = 'vsl-modal';
      m.innerHTML = `<div class="vsl-modal-box">
          <div class="vsl-modal-h"><i class="fa-solid fa-pen-to-square"></i>Estado de ${vslEsc(vehicle)}</div>
          <div class="vsl-modal-b">${opts.map(([k, t, c]) => `<label class="vsl-opt ${k === cur ? 'on' : ''}"><input type="radio" name="vslSt" value="${k}" ${k === cur ? 'checked' : ''}><span class="dot" style="background:${c}"></span>${t}</label>`).join('')}</div>
          <div class="vsl-modal-f"><button type="button" class="cancel">Cancelar</button><button type="button" class="ok">Guardar</button></div>
        </div>`;
      document.body.appendChild(m);
      const close = () => m.remove();
      m.onclick = ev => { if (ev.target === m) close(); };
      m.querySelectorAll('input[name="vslSt"]').forEach(r => r.onchange = () => m.querySelectorAll('.vsl-opt').forEach(l => l.classList.toggle('on', l.contains(r) && r.checked)));
      m.querySelector('.cancel').onclick = close;
      m.querySelector('.ok').onclick = async () => {
        const val = (m.querySelector('input[name="vslSt"]:checked') || {}).value;
        if (!val || val === cur) return close();
        const btn = m.querySelector('.ok');
        btn.disabled = true; btn.textContent = 'A guardar...';
        try {
          await vslSaveManualStatus(vehicle, val);
          close();
          if (typeof showPopup === 'function') showPopup('popup-success', `${vehicle}: estado alterado para "${vslAct(val).label}".`);
          vslLoad(true);
        } catch (e) {
          console.error('Alterar estado:', e);
          btn.disabled = false; btn.textContent = 'Guardar';
          if (typeof showPopup === 'function') showPopup('popup-danger', 'Não foi possível alterar o estado: ' + e.message);
        }
      };
    }
    async function vslSaveManualStatus(vehicle, val) {
      const corp = vslCorp();
      const body = val === 'INOP' ? {is_inop: true, current_status: 'Inoperacional'}
                 : val === 'Em Serviço (manual)' ? {is_inop: false, current_status: 'Em Serviço'}
                 : {is_inop: false, current_status: 'Disponível'};
      const r = await fetch(`${SUPABASE_URL}/rest/v1/vehicle_status?vehicle=eq.${encodeURIComponent(vehicle)}&corp_oper_nr=eq.${corp}`, {
        method: 'PATCH', headers: {...getSupabaseHeaders(), Prefer: 'return=representation'}, body: JSON.stringify(body)
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const upd = await r.json().catch(() => []);
      if (!Array.isArray(upd) || !upd.length) throw new Error('viatura não encontrada');
      /* registo no chat (já entra como lido: foi o próprio Online a fazer a alteração) */
      const nint = sessionStorage.getItem('currentNInt') || '';
      const ins = await fetch(`${SUPABASE_URL}/rest/v1/vehicle_status_log`, {
        method: 'POST', headers: {...getSupabaseHeaders(), Prefer: 'return=representation'},
        body: JSON.stringify({corp_oper_nr: corp, vehicle, action: val, sent_by: nint, sent_by_name: 'CB360 Online', is_read: false})
      }).catch(() => null);
      try {
        const row = ins && ins.ok ? (await ins.json())[0] : null;
        if (row && row.id) await fetch(`${SUPABASE_URL}/rest/v1/vehicle_status_log?id=eq.${row.id}`, {
          method: 'PATCH', headers: getSupabaseHeaders(), body: JSON.stringify({is_read: true, read_at: new Date().toISOString(), read_by: nint})
        });
      } catch (e) {}
    }
    async function vslMarkRead() {
      if (!vslPageVisible()) return;
      const ids = VSL.rows.filter(x => !x.is_read).map(x => x.id);
      if (!ids.length) return;
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/vehicle_status_log?corp_oper_nr=eq.${vslCorp()}&id=in.(${ids.join(',')})&is_read=eq.false`, {
          method: 'PATCH', headers: getSupabaseHeaders(),
          body: JSON.stringify({is_read: true, read_at: new Date().toISOString(), read_by: sessionStorage.getItem('currentNInt') || null})
        });
        if (!r.ok) return;
        setTimeout(() => { VSL.rows.forEach(x => { if (ids.includes(x.id)) { x.is_read = true; x.read_at = new Date().toISOString(); } }); VSL.unread = VSL.unread.filter(x => !ids.includes(x.id));
                           const tb = document.getElementById('vsl-unread-tbody'); if (tb) tb.innerHTML = VSL.unread.map(x => `<tr><td>${x.id}</td></tr>`).join('');
                           vslTitle(VSL.unread.length); if (vslPageVisible()) vslRender(); }, 8000);
      } catch (e) { console.warn('Marcar lidas:', e); }
    }
    /* Notificações push (sendPush): o servidor exige o token da sessão */
    function cb360PushHeaders() {
      const tk = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
      return {'Content-Type': 'application/json', 'Authorization': `Bearer ${tk}`};
    }
    function createFOMIOMonthButtons(containerId, tableContainerId, year) {
      const container = $(containerId);
      if (!container) return;
      const analyzeBtn = $("analyze-button");
      const saveBtn = $("save-button");
      const emitBtn = $("emit-button");
      container.innerHTML = "";
      if (emitBtn) emitBtn.style.marginTop = "20px";
      if (analyzeBtn) analyzeBtn.style.marginTop = "20px";
      const mainWrapper = document.createElement("div");
      Object.assign(mainWrapper.style, {display:"flex",flexDirection:"column",alignItems:"center",gap:"0px"});
      const yearContainer = document.createElement("div");
      Object.assign(yearContainer.style, {marginBottom:"10px",display:"flex",alignItems:"center",gap:"8px"});
      const yearLabel = document.createElement("label"); yearLabel.textContent = "Ano:"; yearLabel.style.fontWeight = "bold";
      const yearSelect = document.createElement("select"); yearSelect.id = "year-selector";
      Object.assign(yearSelect.style, {padding:"6px 10px",borderRadius:"4px",border:"1px solid #ccc",cursor:"pointer"});
      const targetYear = parseInt(year || yearAtual, 10);
      for (let y=2025; y<=2035; y++) {
        const opt = document.createElement("option"); opt.value=y; opt.textContent=y;
        if (y===targetYear) opt.selected=true;
        yearSelect.appendChild(opt);
      }
      yearSelect.value = targetYear;
      yearContainer.append(yearLabel, yearSelect);
      const monthsWrapper = document.createElement("div");
      Object.assign(monthsWrapper.style, {display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"3px",maxWidth:"800px"});
      const toggleButtons = (showSave, showEmit, showAnalyze = false) => {
        if (analyzeBtn) analyzeBtn.style.display = showAnalyze ? "inline-block" : "none";
        if (saveBtn) saveBtn.style.display = showSave ? "inline-block" : "none";
        /* EMITIR só para administradores (o botão só aparece depois de confirmado) */
        if (emitBtn) {
          emitBtn.style.display = "none";
          if (showEmit) fomioIsAdmin().then(ok => { if (ok && currentSection === "Emissão Escala") emitBtn.style.display = "inline-block"; });
        }
      };
      const DECIR_HIDDEN_MONTHS = [0, 1, 2, 3, 10, 11];
      MONTH_NAMES_PT.forEach((month, index) => {
        const btn = document.createElement("button");
        btn.textContent = month; btn.className = "btn btn-add";
        Object.assign(btn.style, {fontSize:"14px",fontWeight:"bold",width:"110px",height:"40px",borderRadius:"4px",margin:"2px"});
        if (currentSection === "DECIR" && DECIR_HIDDEN_MONTHS.includes(index)) {
          btn.style.display = "none";
        }
        btn.addEventListener("click", async () => {
          const selectedYear = parseInt(yearSelect.value, 10);
          const tableContainer = $(tableContainerId);
          if (btn.classList.contains("active")) {
            btn.classList.remove("active"); tableContainer.innerHTML = ""; toggleButtons(false, false); return;
          }
          if (currentSection === "DECIR" && BLOCKED_MONTHS_DECIR.includes(index)) {
            showPopup('popup-danger', `Durante o mês de ${month}, não existe DECIR. Salvo prolongamento ou antecipação declarados pela ANEPC.`); return;
          }
          monthsWrapper.querySelectorAll(".btn.btn-add").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          if (currentSection === "Emissão Escala") toggleButtons(true, true, true);
          else if (currentSection === "DECIR") toggleButtons(true, false, true);
          else if (currentSection === "Consultar Escalas") toggleButtons(false, false, false);
          else toggleButtons(true, false, false);
          const data = await loadSectionData(selectedYear, index + 1);
          createMonthTable(tableContainerId, selectedYear, index + 1, data);          
        });
        monthsWrapper.appendChild(btn);
      });
      yearSelect.addEventListener("change", () => {
        createFOMIOMonthButtons(containerId, tableContainerId, parseInt(yearSelect.value, 10));
        const tc = $(tableContainerId); if (tc) tc.innerHTML = "";
        if (saveBtn) saveBtn.style.display = "none";
        if (emitBtn) emitBtn.style.display = "none";
      });
      mainWrapper.append(yearContainer, monthsWrapper);
      container.appendChild(mainWrapper);
      setTimeout(() => { yearSelect.value = targetYear; }, 0);
    }
    /* ─── STATE (FOMIO) ──────────────────────────────────────── */
    let currentSection  = "1ª Secção";
    let currentTableData = [];
    const yearAtual = new Date().getFullYear();
    /* ─── COR DA CÉLULA (FOMIO) ──────────────────────────────── */
    function updateCellColor(td, value, date) {
      value = value.toUpperCase();
      if (CELL_COLORS[value]) {td.style.background = CELL_COLORS[value].background; td.style.color = CELL_COLORS[value].color; return;}
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      td.style.background = isWeekend ? WEEKEND_COLOR : (value === "" ? "transparent" : "#fff");
      td.style.color = "#000";
    }
    function applyDayBackground(td, d, month, holidays) {
      const date = new Date(td._year ?? 0, month - 1, d);
      const holiday = holidays?.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
      if (holiday) {td.style.background = holiday.optional ? "#2ecc71" : "#ffcccc"; td.style.color = holiday.optional ? "#fff" : "#000";}
      else if (date.getDay() === 0 || date.getDay() === 6) {td.style.background = WEEKEND_COLOR; td.style.color = "#000";}
      else {td.style.background = "transparent"; td.style.color = "#000";}
    }
    /* ─── CÁLCULOS DE TOTAIS (FOMIO) ────────────────────────── */
    function computeTotalValue(value, isDecir, isRow = false) {
      if (!value) return 0;
      if (isDecir) {
        if (["ED","EN","EP"].includes(value)) return 1;
        if (value === "ET") return 2;
      } else {
        if (["PN","EP","N"].includes(value)) return 1;
        if (value === "PT") return isRow ? 2 : 1;
      }
      return 0;
    }
    function applyTotalCellStyle(cell, total, isDecir, threshold = 4) {
      if (cell.parentElement.classList.contains("totals-row")) return;
      if (isDecir) {cell.style.background = "#f0f0f0"; cell.style.color = "#000";}
      else {cell.style.background = total >= threshold ? "green" : "red"; cell.style.color = "white";}
    }
    function calculateVolunteersRowTotal(tr, section, daysInMonth) {
      let total = 0;
      for (let d = 1; d <= daysInMonth; d++) {
        const td = tr.querySelector(`.day-cell-${d}, .fixed-day-cell-${d}`);
        if (td && td.style.display !== "none") total += computeTotalValue(td.textContent.toUpperCase().trim(), section === "DECIR", true);
      }
      const tdTotal = tr.cells[tr.cells.length - 1];
      tdTotal.textContent = total;
      applyTotalCellStyle(tdTotal, total, section === "DECIR");
      return total;
    }
    function calculateColumnTotals(tbody, section, daysInMonth) {
      const totalsRow = tbody.querySelector(".totals-row");
      if (!totalsRow) return;
      for (let d = 1; d <= daysInMonth; d++) {
        let dayTotal = 0;
        tbody.querySelectorAll("tr:not(.totals-row):not(.fixed-row)").forEach(tr => {
          const td = tr.querySelector(`.day-cell-${d}, .fixed-day-cell-${d}`);
          if (td && td.style.display !== "none") dayTotal += computeTotalValue(td.textContent.toUpperCase().trim(), section === "DECIR", false);
        });
        const totalCell = totalsRow.querySelector(`.total-day-${d}`);
        if (totalCell) {totalCell.textContent = dayTotal; totalCell.style.fontWeight = "bold"; applyTotalCellStyle(totalCell, dayTotal, section === "DECIR");}
      }
    }
    /* ─── LINHAS DE RESUMO ML / MP / TAS (FOMIO) ────────────── */
    function makeSummaryRow(tbody, className, label, bgLabel, bgCell, colPrefix) {
      let row = tbody.querySelector(`.${className}`);
      if (!row) {
        row = document.createElement("tr");
        row.className = className;
        const tdLabel = document.createElement("td");
        tdLabel.textContent = label; tdLabel.colSpan = 3;
        tdLabel.style.cssText = COMMON_TDLABEL_STYLE + `background:${bgLabel};`;
        if (className === "mp-noite-row") tdLabel.style.color = "#eee";
        if (className === "tas-row") tdLabel.style.fontWeight = "bold";
        row.appendChild(tdLabel);
        for (let d = 1; d <= 31; d++) {
          const td = document.createElement("td");
          td.className = `${colPrefix}-${d}`; td.style.cssText = COMMON_TD_STYLE; td.style.background = bgCell;
          row.appendChild(td);
        }
        const tdEmpty = document.createElement("td");
        tdEmpty.style.border = "none"; tdEmpty.style.background = "#ebebebd9";
        row.appendChild(tdEmpty);
        tbody.appendChild(row);
      }
      return row;
    }
    function showHideCells(row, prefix, daysInMonth) {
      for (let d = 1; d <= 31; d++) row.querySelector(`.${prefix}-${d}`).style.display = d <= daysInMonth ? "" : "none";
    }
    function createMLRow(tbody, daysInMonth) {
      const row = makeSummaryRow(tbody, "ml-row", "Motoristas de Ligeiros", "#c8e6c9", "#c8e6c990", "ml");
      showHideCells(row, "ml", daysInMonth);
    }
    function createTASRows(tbody, daysInMonth) {
      const row = makeSummaryRow(tbody, "tas-row", "Tripulantes de Ambulância de Socorro (TAS)", "#b5e4b5", "#b5e4b550", "tas");
      showHideCells(row, "tas", daysInMonth);
    }
    function createMPRows(tbody, daysInMonth, section) {
      if (section === "DECIR") {
        const mpDay = makeSummaryRow(tbody, "mp-dia-row",   "Motoristas de Pesados Turno ED", "#fde8a3", "#fde8a390", "mp-dia");
        const mpNight = makeSummaryRow(tbody, "mp-noite-row", "Motoristas de Pesados Turno EN", "#466c9a", "#466c9a50", "mp-noite");
        showHideCells(mpDay, "mp-dia",   daysInMonth);
        showHideCells(mpNight, "mp-noite", daysInMonth);
      } else {
        const row = makeSummaryRow(tbody, "mp-row", "Motoristas de Pesados", "#fde8a3", "#fde8a390", "mp");
        showHideCells(row, "mp", daysInMonth);
      }
    }
    function createElementsDayNightRows(tbody, daysInMonth) {
      const elementsDay = makeSummaryRow(tbody, "elem-dia-row", "Elementos Turno ED", "#b6fcb6", "#b6fcb690", "elem-dia");
      const elementsNight = makeSummaryRow(tbody, "elem-noite-row", "Elementos Turno EN", "#1e3a8a", "#1e3a8a50", "elem-noite");
      const nightLabel = elementsNight.querySelector("td");
      if (nightLabel) nightLabel.style.color = "#fff";
      showHideCells(elementsDay, "elem-dia", daysInMonth);
      showHideCells(elementsNight, "elem-noite", daysInMonth);
    }
    function calculateElementsDayNightTotals(tbody, daysInMonth) {
      const dayRow = tbody.querySelector(".elem-dia-row");
      const nightRow = tbody.querySelector(".elem-noite-row");
      if (!dayRow || !nightRow) return;
      for (let d = 1; d <= daysInMonth; d++) {
        let day = 0, night = 0;
        tbody.querySelectorAll("tr:not(.totals-row):not(.mp-dia-row):not(.mp-noite-row):not(.elem-dia-row):not(.elem-noite-row):not(.fixed-row)").forEach(tr => {
          const td = tr.querySelector(`.day-cell-${d}`);
          if (!td || td.style.display === "none") return;
          const v = td.textContent.toUpperCase().trim();
          if (v === "ED" || v === "ET") day++;
          if (v === "EN" || v === "ET") night++;
        });
        const cDay = dayRow.querySelector(`.elem-dia-${d}`);
        if (cDay) {cDay.textContent = day; cDay.style.fontWeight = "bold";}
        const cNight = nightRow.querySelector(`.elem-noite-${d}`);
        if (cNight) {cNight.textContent = night; cNight.style.fontWeight = "bold";}
      }
    }
    function calculateSummaryRow(tbody, daysInMonth, data, rowClass, cellPrefix, filterFn, valueFn) {
      const row = tbody.querySelector(`.${rowClass}`);
      if (!row) return;
      for (let d = 1; d <= daysInMonth; d++) {
        let count = 0;
        tbody.querySelectorAll(`tr:not(.totals-row):not(.${rowClass}):not(.fixed-row)`).forEach(tr => {
          const nInt = parseInt(tr.getAttribute("data-nint"), 10);
          const person = data.find(item => parseInt(item.n_int, 10) === nInt);
          if (!person || !filterFn(person)) return;
          const td = tr.querySelector(`.day-cell-${d}`);
          if (td && td.style.display !== "none") count += valueFn(td.textContent.toUpperCase().trim());
        });
        const cell = row.querySelector(`.${cellPrefix}-${d}`);
        if (cell) {cell.textContent = count; cell.style.fontWeight = "bold";}
      }
    }
    function calculateMLTotals(tbody, daysInMonth, data) {
      calculateSummaryRow(tbody, daysInMonth, data, "ml-row", "ml", p => p.ML === true, v => ["PD","PN","PT","EP"].includes(v) ? 1 : 0);
    }
    function calculateTASTotals(tbody, daysInMonth, data) {
      calculateSummaryRow(tbody, daysInMonth, data, "tas-row", "tas", p => p.TAS === true, v => ["PD","PN","PT","EP"].includes(v) ? 1 : 0);
    }
    function calculateMPTotals(tbody, daysInMonth, data, section) {
      if (section === "DECIR") {
        const mpDay = tbody.querySelector(".mp-dia-row");
        const mpNight = tbody.querySelector(".mp-noite-row");
        if (!mpDay || !mpNight) return;
        for (let d = 1; d <= daysInMonth; d++) {
          let day = 0, night = 0;
          tbody.querySelectorAll("tr:not(.totals-row):not(.mp-dia-row):not(.mp-noite-row):not(.fixed-row)").forEach(tr => {
            const nInt = parseInt(tr.getAttribute("data-nint"), 10);
            const person = data.find(item => parseInt(item.n_int, 10) === nInt);
            if (!person?.MP) return;
            const td = tr.querySelector(`.day-cell-${d}`);
            if (!td || td.style.display === "none") return;
            const v = td.textContent.toUpperCase().trim();
            if (v === "ED") day++; else if (v === "EN") night++; else if (v === "ET") {day++; night++;}
          });
          const cDay = mpDay.querySelector(`.mp-dia-${d}`);
          if (cDay) { cDay.textContent = day; cDay.style.fontWeight = "bold";}
          const cNight = mpNight.querySelector(`.mp-noite-${d}`);
          if (cNight) { cNight.textContent = night; cNight.style.fontWeight = "bold";}
        }
      } else {
        calculateSummaryRow(tbody, daysInMonth, data, "mp-row", "mp", p => p.MP === true, v => ["PD","PN","PT","EP"].includes(v) ? 1 : 0);
      }
    }
    /* ─── LINHA DE TOTAIS (FOMIO) ────────────────────────────── */
    function createTotalsRow(tbody, daysInMonth) {
      let totalsRow = tbody.querySelector(".totals-row");
      if (!totalsRow) {
        totalsRow = document.createElement("tr");
        totalsRow.className = "totals-row";
        const tdLabel = document.createElement("td");
        tdLabel.textContent = "Total de Elementos"; tdLabel.colSpan = 3;
        tdLabel.style.cssText = COMMON_TDLABEL_STYLE + "background:#993333;color:#eee;";
        totalsRow.appendChild(tdLabel);
        for (let d = 1; d <= 31; d++) {
          const td = document.createElement("td");
          td.className = `total-day-${d}`; td.style.cssText = COMMON_TD_STYLE; td.style.background = "#99333350";
          totalsRow.appendChild(td);
        }
        const tdEmpty = document.createElement("td");
        tdEmpty.style.border = "none"; tdEmpty.style.background = "#ebebebd9";
        totalsRow.appendChild(tdEmpty);
        tbody.appendChild(totalsRow);
      }
      for (let d = 1; d <= 31; d++) totalsRow.querySelector(`.total-day-${d}`).style.display = d <= daysInMonth ? "" : "none";
    }
    /* ─── VERIFICAÇÃO DE CONFLITOS (FOMIO) ───────────────────── */
    async function hasConflict(params, values) {
      const valueQuery = Array.isArray(values) ? `in.(${values.join(",")})` : `eq.${values}`;
      const query = Object.entries(params).map(([k,v]) => `${k}=eq.${v}`).join("&");
      const resp = await fetch(`${SUPABASE_URL}/rest/v1/reg_serv?select=value&${query}&value=${valueQuery}`, {headers: getSupabaseHeaders()});
      if (!resp.ok) throw new Error(`Erro ao verificar conflito: ${resp.status}`);
      return (await resp.json()).length > 0;
    }
    async function checkConflict(section, n_int, year, month, day, newValue) {
      try {
        const value = newValue.toUpperCase();
        const params = { n_int, year, month, day, corp_oper_nr: getCorpId() };
        if (section === "DECIR" && ["EN","ET"].includes(value) && await hasConflict(params, "PN")) return CONFLICT_MESSAGES.DECIR_TO_PIQUETE;
        if (section !== "DECIR" && value === "PN" && await hasConflict({...params, section:"DECIR"}, ["EN","ET"])) return CONFLICT_MESSAGES.PIQUETE_TO_DECIR;    
        if (["PN","ED","EN","ET"].includes(value)) {
          const corpOperNr = getCorpId();
          if (["ED","ET"].includes(value)) {
            const respD = await fetch(
              `${SUPABASE_URL}/rest/v1/reg_employee_shifts?n_int=eq.${n_int}&year=eq.${year}&month=eq.${month}&day=eq.${day}&shift=eq.D&corp_oper_nr=eq.${corpOperNr}`,
              { headers: getSupabaseHeaders() }
            );
            if (respD.ok && (await respD.json()).length > 0)
              return "Este elemento está escalado como funcionário durante o dia neste dia.";
          }
          if (["EN","ET","PN"].includes(value)) {
            const respN = await fetch(
              `${SUPABASE_URL}/rest/v1/reg_employee_shifts?n_int=eq.${n_int}&year=eq.${year}&month=eq.${month}&day=eq.${day}&shift=eq.N&corp_oper_nr=eq.${corpOperNr}`,
              { headers: getSupabaseHeaders() }
            );
            if (respN.ok && (await respN.json()).length > 0)
              return "Este elemento está escalado como funcionário durante a noite neste dia.";
          }
        }    
        return null;
      } catch (err) {
        console.error("Erro ao verificar conflitos:", err);
        return null;
      }
    }
    /* ─── NAVEGAÇÃO POR TECLADO (FOMIO) ─────────────────────── */
    function handleKeyNav(e, td, tr) {
      const cells = Array.from(tr.querySelectorAll("td")).filter(c => c.contentEditable === "true");
      const idx = cells.indexOf(td);
      const dirs = {ArrowRight: [cells, idx+1], ArrowLeft: [cells, idx-1]};
      if (dirs[e.key]) {
        const [arr, i] = dirs[e.key];
        if (arr[i]) {e.preventDefault(); arr[i].focus();}
        return;
      }
      const sibling = e.key === "ArrowUp" ? tr.previousElementSibling : e.key === "ArrowDown" ? tr.nextElementSibling : null;
      if (sibling) {
        const sibCells = Array.from(sibling.querySelectorAll("td")).filter(c => c.contentEditable === "true");
        if (sibCells[idx]) {e.preventDefault(); sibCells[idx].focus();}
      }
    }
    function selectAllOnFocus(td) {
      td.addEventListener("focus", () => {
        const range = document.createRange(); range.selectNodeContents(td);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      });
    }
    /* ─── FUNDO DE CÉLULA (FOMIO) ────────────────────────────── */
    function getCellBg(d, month, holidays) {
      const date = new Date(0, month - 1, d);
      const holiday = holidays?.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
      if (holiday) return {bg: holiday.optional ? "#2ecc71" : "#ffcccc", color: holiday.optional ? "#fff" : "#000"};
      if (date.getDay() === 0 || date.getDay() === 6) return {bg: WEEKEND_COLOR, color: "#000"};
      return { bg: "transparent", color: "#000" };
    }
    /* ─── CÉLULA DE DIA — LINHA NORMAL (FOMIO) ───────────────── */
    function createDayCellWithListeners(d, tr, year, month, savedMap, section, daysInMonth, calculateVolunteersRowTotal, calculateColumnTotals, holidays) {
      const td = document.createElement("td");
      td.className = `day-cell-${d}`;
      td.contentEditable = section !== "Consultar Escalas";
      td.style.cssText = COMMON_TD_STYLE; td.style.fontWeight = "bold";
      const dateObj = new Date(year, month - 1, d);
      const holiday = holidays?.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
      const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
      const setInitialColor = () => {
        if (holiday) {td.style.background = holiday.optional ? "#2ecc71" : "#ffcccc"; td.style.color = holiday.optional ? "#fff" : "#000";}
        else if (isWeekend) {td.style.background = WEEKEND_COLOR; td.style.color = "#000";}
        else {td.style.background = "transparent"; td.style.color = "#000";}
      ;}
      setInitialColor();
      selectAllOnFocus(td);
      td.addEventListener("input", async () => {
        let value = td.textContent.toUpperCase().slice(0, 2);
        if (td.textContent !== value) {
          const sel = window.getSelection(); td.textContent = value;
          if (td.firstChild) sel.collapse(td.firstChild, value.length);
        }
        const n_int = parseInt(tr.getAttribute("data-nint"), 10);
        const conflictMsg = await checkConflict(section, n_int, year, month, d, value);
        if (conflictMsg) {
          showPopup('popup-danger', conflictMsg); td.textContent = ""; setInitialColor();
          calculateVolunteersRowTotal(tr, section, daysInMonth);
          calculateColumnTotals(tr.parentElement, section, daysInMonth);
          return;
        }
        value.trim() === "" ? setInitialColor() : updateCellColor(td, value, dateObj);
        calculateVolunteersRowTotal(tr, section, daysInMonth);
        calculateColumnTotals(tr.parentElement, section, daysInMonth);
        calculateMLTotals(tr.parentElement, daysInMonth, currentTableData);
        calculateMPTotals(tr.parentElement, daysInMonth, currentTableData, section);
        calculateTASTotals(tr.parentElement, daysInMonth, currentTableData);
        if (section === "DECIR") {
          calculateElementsDayNightTotals(tr.parentElement, daysInMonth);
        }
        if (value.length === 2) {const next = td.nextElementSibling; if (next?.contentEditable === "true") next.focus();}
      });
      td.addEventListener("keydown", e => handleKeyNav(e, td, tr));
      td.addEventListener("blur", () => {savedMap[`${String(parseInt(tr.getAttribute("data-nint"),10)).padStart(3,"0")}_${d}`] = td.textContent.toUpperCase().slice(0,2);});
      return td;
    }
    /* ─── CÉLULA DE DIA — LINHA FIXA (FOMIO) ────────────────── */
    function createFixedDayCellWithListeners(d, fixedRow, year, month, savedMap, nIntStr, daysInMonth, calculateVolunteersRowTotal, calculateColumnTotals, holidays) {
      const td = document.createElement("td");
      td.className = `fixed-day-cell-${d}`;
      td.contentEditable = currentSection !== "Consultar Escalas";
      td.style.cssText = COMMON_TD_STYLE; td.style.fontWeight = "bold";
      const date = new Date(year, month - 1, d);
      const holiday = holidays?.find(h => h.date.getDate() === d && h.date.getMonth() === month - 1);
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const val = (savedMap[`${nIntStr}_${d}`] || "").toUpperCase();
      td.textContent = val;
      if (currentSection === "Emissão Escala" && ["ED","EN","ET","EP"].includes(val)) {
        td.contentEditable = "false";
        td.style.cursor = "not-allowed";
        td.style.opacity = "0.8";
      } else if (currentSection === "Emissão Escala") {
        td.contentEditable = "true";
        td.style.cursor = "";
        td.style.opacity = "";
      }
      const setFixedColor = v => {
        if (v) {updateCellColor(td, v, date); return;}
        if (holiday) {td.style.background = holiday.optional ? "#2ecc71" : "#ffcccc"; td.style.color = holiday.optional ? "#fff" : "#000";}
        else if (isWeekend) {td.style.background = WEEKEND_COLOR; td.style.color = "#000";}
        else {td.style.background = "transparent"; td.style.color = "#000";}
      };
      setFixedColor(val);
      selectAllOnFocus(td);
      td.addEventListener("input", () => {
        let value = td.textContent.toUpperCase().slice(0, 1);
        if (td.textContent !== value) td.textContent = value;
        value.trim() === "" ? setFixedColor("") : updateCellColor(td, value, date);
        calculateVolunteersRowTotal(fixedRow, currentSection, daysInMonth);
        calculateColumnTotals(fixedRow.parentElement, currentSection, daysInMonth);
        const cells = Array.from(fixedRow.querySelectorAll("td")).filter(c => c.contentEditable === "true");
        const idx = cells.indexOf(td);
        if (value.length === 1 && cells[idx + 1]) cells[idx + 1].focus();
      });
      td.addEventListener("blur", () => {savedMap[`${nIntStr}_${d}`] = td.textContent.toUpperCase().slice(0,1);});
      td.addEventListener("keydown", e => handleKeyNav(e, td, fixedRow));
      return td;
    }
    /* ─── ESTRUTURA DA TABELA (FOMIO) ────────────────────────── */
    function createTableHeaders(container, year, month, section) {
      const h2 = document.createElement("h2");
      h2.textContent = "ESCALA DE SERVIÇO"; h2.style.cssText = SCALES_TITLE_MAIN_STYLE;
      container.appendChild(h2);
      if (section !== "Emissão Escala" && section !== "Consultar Escalas") {
        const h3 = document.createElement("h3");
        h3.textContent = section ? section.toUpperCase() : ""; h3.style.cssText = SCALES_TITLE_SUB_STYLE;
        container.appendChild(h3);
      }
      const h3m = document.createElement("h3");
      h3m.textContent = `${MONTH_NAMES_UPPER[month-1]} ${year}`; h3m.style.cssText = TITLE_MONTHYEAR_STYLE;
      container.appendChild(h3m);
    }
    function createTableWrapper(container) {
      let wrapper = container.querySelector(".table-container");
      if (!wrapper) {wrapper = document.createElement("div"); wrapper.className = "table-container"; container.appendChild(wrapper);}
      wrapper.innerHTML = "";
      Object.assign(wrapper.style, {position:"relative", maxHeight:"75vh", height:"450px", overflowY:"auto"});
      return wrapper;
    }
    function createTableStructure(wrapper) {
      const table = document.createElement("table");
      table.className = "month-table"; table.style.width = "100%"; table.style.borderCollapse = "separated";
      const thead = document.createElement("thead");
      const trWeekdays = document.createElement("tr");
      ["NI","Nome","Catg."].forEach((h,i) => {
        const th = document.createElement("th"); th.textContent = h; th.rowSpan = 2; th.style.cssText = COMMON_TH_STYLE;
        th.style.width = i===0?"50px":i===1?"150px":"50px";
        trWeekdays.appendChild(th);
      });
      for (let d=1; d<=31; d++) {
        const th = document.createElement("th"); th.className = `day-header-${d}`; th.style.cssText = COMMON_TH_STYLE;
        trWeekdays.appendChild(th);
      }
      const thTotal = document.createElement("th"); thTotal.textContent = "TOTAL"; thTotal.rowSpan = 2; thTotal.style.cssText = COMMON_THTOTAL_STYLE;
      trWeekdays.appendChild(thTotal);
      thead.appendChild(trWeekdays);
      const trNumbers = document.createElement("tr");
      for (let d=1; d<=31; d++) {
        const th = document.createElement("th"); th.className = `day-number-${d}`; th.textContent = d; th.style.cssText = COMMON_TH_STYLE;
        trNumbers.appendChild(th);
      }
      thead.appendChild(trNumbers);
      table.appendChild(thead);
      table.appendChild(document.createElement("tbody"));
      wrapper.appendChild(table);
      return table;
    }
    /* ─── HEADERS DE DIA (FOMIO) ─────────────────────────────── */
    function updateScalesDayHeaders(table, year, month, daysInMonth, holidays) {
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
    /* ─── LINHAS FIXAS (FOMIO) ───────────────────────────────── */
    function createFixedRows(tbody, data, savedMap, year, month, daysInMonth, section, calculateVolunteersRowTotal, calculateColumnTotals, holidays) {
      const ofopeItems = data.filter(p => p.is_ofope).slice(0, 6);
      const fixedRowsData = [{idx: 0, text: savedMap[`fixed_0_text`] || "OFOPE", isHeader: true}];
      for (let i = 0; i < 6; i++) {
        fixedRowsData.push({idx: i + 1, item: ofopeItems[i] || null});
      }
      fixedRowsData.push({idx: 7, text: savedMap[`fixed_3_text`] || "CORPO ATIVO", isHeader: true});
      fixedRowsData.forEach(rowInfo => {
        let fixedRow = tbody.querySelector(`tr.fixed-row[data-fixed="${rowInfo.idx}"]`);
        if (!fixedRow) {
          fixedRow = document.createElement("tr");
          fixedRow.className = "fixed-row"; fixedRow.setAttribute("data-fixed", rowInfo.idx);
          if (rowInfo.isHeader) {
            const td = document.createElement("td");
            td.colSpan = 3+31+1; td.style.cssText = COMMON_TDSPECIAL_STYLE; td.textContent = rowInfo.text;
            fixedRow.appendChild(td);
          } else {
            const item = rowInfo.item;
            ["NI","Nome","Catg."].forEach(f => {
              const td = document.createElement("td"); td.style.cssText = COMMON_TD_STYLE;
              if (item) td.textContent = f==="NI" ? String(item.n_int).padStart(3,"0") : f==="Nome" ? item.abv_name : item.patent_abv||"";
              fixedRow.appendChild(td);
            });
            const nIntStr = item ? String(item.n_int).padStart(3,"0") : "000";
            for (let d=1; d<=31; d++) {
              const td = createFixedDayCellWithListeners(d, fixedRow, year, month, savedMap, nIntStr, daysInMonth, calculateVolunteersRowTotal, calculateColumnTotals, holidays);
              if (d > daysInMonth) td.style.display = "none";
              fixedRow.appendChild(td);
            }
            const tdTotal = document.createElement("td"); tdTotal.className="fixed-total-cell"; tdTotal.style.cssText=COMMON_TDTOTAL_STYLE;
            fixedRow.appendChild(tdTotal);
          }
          tbody.appendChild(fixedRow);
          if (!rowInfo.isHeader) calculateVolunteersRowTotal(fixedRow, section, daysInMonth);
        }
        if (!rowInfo.isHeader && !rowInfo.item) fixedRow.style.display = "none";
        else fixedRow.style.display = "";
      });
    }
    /* ─── LINHAS DE DADOS (FOMIO) ────────────────────────────── */
    function createDataRows(tbody, data, savedMap, year, month, daysInMonth, section, calculateVolunteersRowTotal, calculateColumnTotals, holidays) {
      const isEscalaSection = section === "Emissão Escala" || section === "Consultar Escalas";
      data.forEach((item) => {
        if (isEscalaSection && item.is_ofope) return;
        const nIntStr = String(item.n_int).padStart(3,"0");
        let tr = tbody.querySelector(`tr[data-nint="${nIntStr}"]`);
        if (!tr) {
          tr = document.createElement("tr"); tr.setAttribute("data-nint", nIntStr);
          ["NI","Nome","Catg."].forEach(f => {
            const td = document.createElement("td"); td.style.cssText = COMMON_TD_STYLE;
            td.textContent = f==="NI" ? nIntStr : f==="Nome" ? item.abv_name : item.patent_abv||"";
            tr.appendChild(td);
          });
          for (let d=1; d<=31; d++) tr.appendChild(createDayCellWithListeners(d, tr, year, month, savedMap, section, daysInMonth, calculateVolunteersRowTotal, calculateColumnTotals, holidays));
          const tdTotal = document.createElement("td"); tdTotal.className="total-cell"; tdTotal.style.cssText=COMMON_TDTOTAL_STYLE;
          tr.appendChild(tdTotal);
          tbody.appendChild(tr);
        }
        for (let d=1; d<=31; d++) {
          const td = tr.querySelector(`.day-cell-${d}`);
          if (!td) continue;
          td.style.display = d <= daysInMonth ? "" : "none";
          if (d <= daysInMonth) {
            const date = new Date(year, month-1, d);
            const cellValue = (savedMap[`${nIntStr}_${d}`] || "").toUpperCase();
            td.textContent = cellValue;
            if (section === "Consultar Escalas") {
              td.contentEditable = "false";
              td.style.cursor = "not-allowed";
              td.style.opacity = "1";
            } else if (isEscalaSection && ["ED","EN","ET","EP"].includes(cellValue)) {
              td.contentEditable = "false";
              td.style.cursor = "not-allowed";
              td.style.opacity = "0.8";
            } else if (isEscalaSection) {
              td.contentEditable = "true";
              td.style.cursor = "";
              td.style.opacity = "";
            }
            if (cellValue.trim() === "") {
              const holiday = holidays?.find(h => h.date.getDate()===d && h.date.getMonth()===month-1);
              const isWeekend = date.getDay()===0 || date.getDay()===6;
              if (holiday) {td.style.background=holiday.optional?"#2ecc71":"#ffcccc"; td.style.color=holiday.optional?"#fff":"#000";}
              else if (isWeekend) {td.style.background=WEEKEND_COLOR; td.style.color="#000";}
              else {td.style.background="transparent"; td.style.color="#000";}
            } else {updateCellColor(td, cellValue, date);}
          }
        }
        calculateVolunteersRowTotal(tr, section, daysInMonth);
      });
    }
    /* ─── ESTADO DA ESCALA DO MÊS (reg_serv_scales_status) ─────
       GUARDAR (qualquer secção) -> is_validated = false (cria a linha do mês se não existir;
                                    se o mês já estava emitido, a base de dados mantém-no emitido)
       EMITIR (Emissão Escalas)  -> is_validated = true, com data/hora e quem emitiu
       O mobile e a "Consultar Escalas" só mostram o mês depois de emitido. */
    async function setServScaleStatus(year, month, validated) {
      const row = {corp_oper_nr: String(getCorpId()), year: Number(year), month: Number(month), is_validated: !!validated,
                   validated_at: validated ? new Date().toISOString() : null,
                   validated_by: validated ? (sessionStorage.getItem("currentUserDisplay") || sessionStorage.getItem("currentUserName") || null) : null};
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_serv_scales_status?on_conflict=corp_oper_nr,year,month`, {
        method: "POST",
        headers: {...getSupabaseHeaders(), "Content-Type": "application/json", "Prefer": "resolution=merge-duplicates,return=minimal"},
        body: JSON.stringify(row)
      });
      if (!res.ok) throw new Error(`Estado da escala não atualizado (${res.status}): ${await res.text()}`);
    }
    async function isServScaleValidated(year, month) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_serv_scales_status?select=is_validated&corp_oper_nr=eq.${encodeURIComponent(getCorpId())}&year=eq.${Number(year)}&month=eq.${Number(month)}&limit=1`,
                              {headers: getSupabaseHeaders()});
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return Array.isArray(data) && data.length > 0 && data[0].is_validated === true;
    }
    /* ─── FUNÇÃO PRINCIPAL DA TABELA (FOMIO) ─────────────────── */
    async function createMonthTable(containerId, year, month, data) {
      currentTableData = data;
      const container = $(containerId);
      if (!container) return;
      /* tudo o que vem do Supabase é lido ANTES de mexer na tabela; depois a tabela é desenhada de uma só vez.
         Antes: a tabela apagava-se (e esbatia), aparecia o título, depois os dias, depois a escala (por partes e a piscar). */
      const my = createMonthTable.seq = (createMonthTable.seq || 0) + 1;
      const sectionToLoad = currentSection === "Consultar Escalas" ? "Emissão Escala" : currentSection;
      let ok = true, err = false;
      const [validated, savedMap] = await Promise.all([
        currentSection === "Consultar Escalas" ? isServScaleValidated(year, month).catch(e => { console.error("Estado da escala:", e); err = true; return false; }) : true,
        loadSavedData(sectionToLoad, year, month)
      ]);
      ok = !!validated;
      if (my !== createMonthTable.seq) return;   /* entretanto foi pedido outro mês */
      container.style.transition = "";
      container.style.opacity = "1";
      container.innerHTML = "";
      /* Consultar Escalas: só mostra o mês depois de emitido */
      if (currentSection === "Consultar Escalas" && !ok) {
        const nome = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][month - 1] || "";
        container.innerHTML = `<div style="margin:10px auto;max-width:560px;background:#fff;border:1px solid #e9ecef;border-radius:12px;padding:18px 20px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.05);">
          <div style="font-size:13px;font-weight:800;color:#2c3e50;letter-spacing:.4px;text-transform:uppercase;margin-bottom:6px;">ℹ️ Informação</div>
          <div style="font-size:13px;color:#5b6670;">${err ? "Não foi possível verificar a emissão da escala. Tente novamente mais tarde." : `A escala de ${nome} ${year} ainda não foi emitida.`}</div></div>`;
        return;
      }
      createTableHeaders(container, year, month, currentSection);
      const wrapper = createTableWrapper(container);
      const table = createTableStructure(wrapper);
      const daysInMonth = new Date(year, month, 0).getDate();
      const holidays = getPortugalHolidays(year);
      updateScalesDayHeaders(table, year, month, daysInMonth, holidays);
      const tbody = table.querySelector("tbody");
      const isEscala = currentSection === "Emissão Escala" || currentSection === "Consultar Escalas";
      if (isEscala) createFixedRows(tbody, data, savedMap, year, month, daysInMonth, currentSection, calculateVolunteersRowTotal, calculateColumnTotals, holidays);
      createDataRows(tbody, data, savedMap, year, month, daysInMonth, currentSection, calculateVolunteersRowTotal, calculateColumnTotals, holidays);
      if (currentSection === "DECIR") {
        createElementsDayNightRows(tbody, daysInMonth);
        calculateElementsDayNightTotals(tbody, daysInMonth);  }
      const needsMP = ["DECIR","1ª Secção","2ª Secção","Emissão Escala"].includes(currentSection);
      const needsTAS = ["1ª Secção","2ª Secção","Emissão Escala"].includes(currentSection);
      if (needsMP) createMPRows(tbody, daysInMonth, currentSection);
      if (needsTAS) createTASRows(tbody, daysInMonth);
      if (currentSection === "Emissão Escala") createMLRow(tbody, daysInMonth);
      if (needsMP) calculateMPTotals(tbody, daysInMonth, data, currentSection);
      if (needsTAS) calculateTASTotals(tbody, daysInMonth, data);
      if (currentSection === "Emissão Escala") {
        calculateMLTotals(tbody, daysInMonth, data);
        calculateMPTotals(tbody, daysInMonth, data, currentSection);
        calculateTASTotals(tbody, daysInMonth, data);
      }
      createTotalsRow(tbody, daysInMonth);
      calculateColumnTotals(tbody, currentSection, daysInMonth);
      handleLegend(containerId); 
      container.style.opacity = "1";
    }
    /* ─── LEGENDA (FOMIO) ────────────────────────────────────── */
    function createLegendScale(containerId, legendItems) {
      const container = $(containerId);
      if (!container) return;
      container.querySelector(".legend-scale")?.remove();
      const wrapper = document.createElement("div");
      wrapper.className = "legend-scale";
      wrapper.style.cssText = "display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:10px;";
      legendItems.forEach(item => {
        const cell = document.createElement("div");
        cell.style.cssText = "display:flex;align-items:center;";
        const tdCode = document.createElement("span");
        tdCode.textContent = item.code;
        tdCode.style.cssText = "border:1px solid #ccc;font-weight:bold;padding:4px 6px;width:40px;height:31px;white-space:nowrap;text-align:center;box-sizing:border-box;";
        updateCellColor(tdCode, item.code, new Date());
        const tdDesc = document.createElement("span");
        tdDesc.textContent = item.desc;
        tdDesc.style.cssText = "border:1px solid #ccc;background:#fff;padding:4px 6px;width:120px;text-align:left;font-size:13px;white-space:nowrap;border-left:0;box-sizing:border-box;";
        cell.append(tdCode, tdDesc);
        wrapper.appendChild(cell);
      });
      container.appendChild(wrapper);
    }
    function handleLegend(containerId) {
      const items = currentSection === "DECIR" ? DECIR_LEGEND
        : (currentSection === "Emissão Escala" || currentSection === "Consultar Escalas") ? ESCALA_LEGEND.concat(ECIN_EXTRA)
        : ESCALA_LEGEND;
      createLegendScale(containerId, items);
    }
    /* ─── LOADERS (FOMIO) ────────────────────────────────────── */
    async function loadSetionData(secao, year, month) {
      try {
        const data = await supabaseFetch(
          `reg_elems?select=n_int,abv_name,patent_abv,MP,TAS,elem_state,inactive_from,is_ofope&section=eq.${secao}&corp_oper_nr=eq.${getCorpId()}&n_int=lt.900`
        );
        const firstOfMonth = new Date(year, month - 1, 1);
        return data
          .filter(item => {
            if (!item.inactive_from && item.elem_state) return true;
            if (!item.inactive_from) return false;
            return new Date(item.inactive_from) > firstOfMonth;
          })
          .sort((a, b) => parseInt(a.n_int, 10) - parseInt(b.n_int, 10));
      } catch (err) {
        console.error(err); return [];
      }
    }
    async function loadDecirData(year, month) {
      try {
        const data = await supabaseFetch(
          `reg_elems?select=n_int,abv_name,patent_abv,MP,elem_state,inactive_from,is_ofope&corp_oper_nr=eq.${getCorpId()}`
        );
        const firstOfMonth = new Date(year, month - 1, 1);
        return data
          .filter(item => {
          const n = parseInt(item.n_int, 10);
          if (n <= 8) return false;
          if (n >= 400 && n < 700) return false;
          if (n >= 800) return false;
          if (!item.inactive_from && item.elem_state) return true;
          if (!item.inactive_from) return false;
          return new Date(item.inactive_from) > firstOfMonth;
        })
          .sort((a, b) => {
          const n1 = parseInt(a.n_int, 10);
          const n2 = parseInt(b.n_int, 10);
          const isDecir1 = n1 >= 700 && n1 < 800;
          const isDecir2 = n2 >= 700 && n2 < 800;
          if (isDecir1 && !isDecir2) return -1;
          if (!isDecir1 && isDecir2) return 1;
          return n1 - n2;
        });
      } catch (err) {
        console.error(err); return [];
      }
    }
    async function loadAllSectionsData(year, month) {
      try {
        const data = await supabaseFetch(
          `reg_elems?select=n_int,abv_name,patent_abv,section,MP,TAS,ML,elem_state,inactive_from,is_ofope&corp_oper_nr=eq.${getCorpId()}&n_int=gte.003&n_int=lt.900`
        );
        const firstOfMonth = new Date(year, month - 1, 1);
        const seen = new Set();
        return data
          .filter(item => {
            const n = parseInt(item.n_int, 10);
            if (seen.has(n)) return false;
            seen.add(n);
            if (!item.inactive_from && item.elem_state) return true;
            if (!item.inactive_from) return false;
            return new Date(item.inactive_from) > firstOfMonth;
          })
          .sort((a, b) => parseInt(a.n_int, 10) - parseInt(b.n_int, 10));
      } catch (err) {
        console.error(err); return [];
      }
    }
    async function loadSectionData(year, month) {
      switch (currentSection) {
        case "Emissão Escala": case "Consultar Escalas": return loadAllSectionsData(year, month);
        case "DECIR": return loadDecirData(year, month);
        default: return loadSetionData(currentSection, year, month);
      }
    }
    async function loadSavedData(section, year, month) {
      try {
        const corp = getCorpId();
        let query = `reg_serv?select=n_int,day,value&corp_oper_nr=eq.${corp}&year=eq.${year}&month=eq.${month}`;
        if (section !== "Emissão Escala") query += `&section=eq.${section}`;
        const data = await supabaseFetch(query);
        return data.reduce((map, item) => {
          const key = `${String(item.n_int).padStart(3,'0')}_${item.day}`;
          if (section === "Emissão Escala" && map[key]) map[key] = "EP";
          else if (map[key]) map[key] += `/${item.value}`;
          else map[key] = item.value;
          return map;
        }, {});
      } catch (err) { console.error(err); return {}; }
    }
    /* ─── SIDEBAR HANDLERS (FOMIO) ───────────────────────────── */
    document.querySelectorAll('.sidebar-sub-submenu-button').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page, access = btn.dataset.access;
        if (page === "page-scales") {
          const header = $("scales-card-header");
          if (header) {
            const iconSvg = `
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
                <path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path>
              </svg>`;
            const headerText = access === "Emissão Escala" ? "EMISSÃO DE ESCALAS"
                             : access === "Consultar Escalas" ? "CONSULTA DE ESCALAS"
                             : `ESCALA DE SERVIÇO ${access.toUpperCase()}`;
            header.innerHTML = `${iconSvg} ${headerText}`;
          }
        }
      });
    });
    function initSidebarSecaoButtons() {
      document.querySelectorAll(".sidebar-sub-submenu-button").forEach(btn => {
        btn.addEventListener("click", async () => {
          currentSection = btn.getAttribute("data-access");
          createFOMIOMonthButtons("months-container", "table-container", yearAtual);
          $("table-container").innerHTML = "";
          document.querySelectorAll(".btn.btn-add").forEach(b => b.classList.remove("active"));
          const saveButton = $("save-button"), emitButton = $("emit-button"), analyzeButton = $("analyze-button");
          if (saveButton) saveButton.style.display = "none";
          if (emitButton) emitButton.style.display = "none";
          if (analyzeButton) analyzeButton.style.display = "none";
        });
      });
    }
    /* ─── INIT (FOMIO) ───────────────────────────────────────── */
    document.addEventListener("DOMContentLoaded", () => {
      createFOMIOMonthButtons("months-container", "table-container", yearAtual);
      initSidebarSecaoButtons();
      initSaveButton();
      const emitBtn = $("emit-button");
      if (emitBtn) emitBtn.addEventListener("click", () => {if (currentSection === "Emissão Escala") initScaleEmission();});
      const analyzeBtn = $("analyze-button");
      if (analyzeBtn) analyzeBtn.addEventListener("click", () => {
        if (currentSection === "Emissão Escala") analyzeSchedule();
        else if (currentSection === "DECIR") analyzeDecirSchedule();
      });
    });
    function getActiveMonthIndex() {
      const container = document.querySelector("#months-container, #months-container-scales");
      if (!container) return null;
      const activeBtn = container.querySelector(".btn.btn-add.active");
      if (!activeBtn) return null;
      return Array.from(container.querySelectorAll(".btn.btn-add")).indexOf(activeBtn) + 1;
    }
    async function fetchSavedData(section, year, month) {
      const corp = getCorpId();
      const base = `reg_serv?year=eq.${year}&month=eq.${month}&corp_oper_nr=eq.${corp}`;
      const url = section === "Emissão Escala"
        ? `${SUPABASE_URL}/rest/v1/${base}&select=n_int,day,value,section`
        : `${SUPABASE_URL}/rest/v1/${base}&select=n_int,day,value&section=eq.${section}`;
      const response = await fetch(url, { headers: getSupabaseHeaders() });
      if (!response.ok) throw new Error("Erro ao carregar dados do mês.");
      return (await response.json()).reduce((map, {n_int, day, value, section:sec}) => {
        map[`${n_int}_${day}`] = section === "Emissão Escala" ? {value, section:sec} : value;
        return map;
      }, {});
    }
    async function opsCheckResponses(responses, label) {
      for (const r of [].concat(responses)) {
        if (r && !r.ok) {
          const t = await r.text().catch(() => "");
          let msg = t;
          try { msg = JSON.parse(t).message || t; } catch (e) {}
          throw new Error(`${label}: ${msg || r.status}`);
        }
      }
    }
    async function saveChanges({toInsert, toUpdate, toDelete, section, year, month}) {
      const corp = getCorpId();
      const requests = [];
      if (toInsert.length) {
        requests.push(fetch(`${SUPABASE_URL}/rest/v1/reg_serv`, {
          method:"POST", headers:{...getSupabaseHeaders(),"Content-Type":"application/json","Prefer":"return=minimal"},
          body: JSON.stringify(toInsert.map(item => ({section:item.section||section, n_int:item.n_int, abv_name:item.abv_name, year, month, day:item.day, value:item.value, corp_oper_nr:corp})))
        }));
      }
      const makeFilter = item => `section=eq.${item.section||section}&n_int=eq.${item.n_int}&year=eq.${year}&month=eq.${month}&day=eq.${item.day}&corp_oper_nr=eq.${corp}`;
      toUpdate.forEach(item => requests.push(fetch(`${SUPABASE_URL}/rest/v1/reg_serv?${makeFilter(item)}`, {
        method:"PATCH", headers:{...getSupabaseHeaders(),"Content-Type":"application/json"}, body:JSON.stringify({value:item.value})
      })));
      toDelete.forEach(item => requests.push(fetch(`${SUPABASE_URL}/rest/v1/reg_serv?${makeFilter(item)}`, {
        method:"DELETE", headers:getSupabaseHeaders()
      })));
      if (requests.length > 0) {
        const responses = await Promise.all(requests);
        await opsCheckResponses(responses, "Erro ao gravar escala");
      }
    }
    function diffTableChanges(table, savedMap) {
      const toInsert=[], toUpdate=[], toDelete=[];
      table.querySelectorAll("tr").forEach(row => {
        const cells = row.querySelectorAll("td");
        const n_int = parseInt(cells[0]?.textContent, 10);
        if (isNaN(n_int)) return;
        const abv_name = cells[1]?.textContent;
        for (let d=3; d<cells.length-1; d++) {
          const value = cells[d].textContent.toUpperCase().slice(0,2).trim();
          const day = d-2, key = `${n_int}_${day}`, existingVal = savedMap[key];
          if (existingVal) {
            if (!value) toDelete.push({n_int, day});
            else if (existingVal.toUpperCase() !== value) toUpdate.push({n_int, day, value});
          } else if (value) toInsert.push({n_int, abv_name, day, value});
        }
      });
      return {toInsert, toUpdate, toDelete};
    }
    function diffFixedRowsChanges(table, savedMap) {
      const toInsert = [], toUpdate = [], toDelete = [];
      const PROTECTED = ["ED", "EN", "ET", "EP"];
      table.querySelectorAll("tr.fixed-row").forEach(row => {
        const fixedId = parseInt(row.getAttribute("data-fixed"), 10);
        if (!(fixedId >= 1 && fixedId <= 6) || row.cells.length < 10) return;
        if (row.style.display === "none") return;
        const n_int = parseInt(row.cells[0]?.textContent.trim(), 10);
        if (!n_int) return;
        const abv_name = row.cells[1]?.textContent.trim() || "FIXO";
        for (let d = 3; d < row.cells.length - 1; d++) {
          const cellText = row.cells[d]?.textContent.trim().toUpperCase();
          if (PROTECTED.includes(cellText)) continue;
          const value = cellText.slice(0, 1).trim();
          const day = d - 2, key = `${n_int}_${day}`, existingVal = savedMap[key];
          const existingValue = typeof existingVal === 'object' ? existingVal?.value : existingVal;
          const existingSection = typeof existingVal === 'object' ? existingVal?.section : "Emissão Escala";
          if (existingValue) {
            if (!value) toDelete.push({n_int, day, section: existingSection});
            else if (existingValue.toUpperCase() !== value) toUpdate.push({n_int, day, value, section: existingSection});
          } else if (value) {
            toInsert.push({n_int, abv_name, day, value, section: "Emissão Escala"});
          }
        }
      });
      const normalRows = table.querySelectorAll("tr:not(.fixed-row):not(.totals-row):not(.mp-dia-row):not(.mp-noite-row):not(.mp-row):not(.tas-row)");
      normalRows.forEach(row => {
        const cells = row.querySelectorAll("td");
        const n_int = parseInt(cells[0]?.textContent, 10);
        if (isNaN(n_int)) return;
        const abv_name = cells[1]?.textContent;
        const person = typeof currentTableData !== 'undefined' ? currentTableData.find(item => parseInt(item.n_int, 10) === n_int) : null;
        const elemSection = person?.section || "Emissão Escala";
        for (let d = 3; d < cells.length - 1; d++) {
          const cellText = cells[d]?.textContent.trim().toUpperCase();
          let value = cellText.slice(0, 2).trim();
          const day = d - 2, key = `${n_int}_${day}`, existingVal = savedMap[key];
          const existingValue = typeof existingVal === 'object' ? existingVal?.value : existingVal;
          const existingSection = typeof existingVal === 'object' ? existingVal?.section : elemSection;
          let saveSection = existingSection;
          if (value === "EP") {
            value = "ED";
            saveSection = "DECIR";
          }
          if (existingValue) {
            if (!value) toDelete.push({n_int, day, section: saveSection});
            else if (existingValue.toUpperCase() !== value) toUpdate.push({n_int, day, value, section: saveSection});
          } else if (value) {
            toInsert.push({n_int, abv_name, day, value, section: saveSection});
          }
        }
      });
      return {toInsert, toUpdate, toDelete};
    }
    function analyzeSchedule() {
      const tbody = document.querySelector(".month-table tbody");
      if (!tbody) {
        showPopup('popup-danger', "Nenhuma escala carregada.");
        return;
      }
      const selectedYear = parseInt($("year-selector")?.value, 10);
      const monthIndex = getActiveMonthIndex();
      if (!monthIndex) {
        showPopup('popup-danger', "Nenhum mês selecionado.");
        return;
      }
      const daysInMonth = new Date(selectedYear, monthIndex, 0).getDate();
      const issues = [];
      for (let d = 1; d <= daysInMonth; d++) {
        const dayIssues = [];
        let mpCount = 0;
        const mpNints = new Set();
        tbody.querySelectorAll("tr:not(.fixed-row):not(.totals-row):not(.mp-row):not(.mp-dia-row):not(.mp-noite-row):not(.tas-row):not(.ml-row)").forEach(tr => {
          const nInt = parseInt(tr.getAttribute("data-nint"), 10);
          const person = currentTableData.find(p => parseInt(p.n_int, 10) === nInt);
          if (!person?.MP) return;
          const td = tr.querySelector(`.day-cell-${d}`);
          if (!td || td.style.display === "none") return;
          const v = td.textContent.toUpperCase().trim();
          if (["PD","PN","PT","EP"].includes(v)) {mpCount++; mpNints.add(nInt);}
        });
        const mpSurplus = Math.max(0, mpCount - 1);
        let tasCount = 0;
        const tasNints = new Set();
        tbody.querySelectorAll("tr:not(.fixed-row):not(.totals-row):not(.mp-row):not(.mp-dia-row):not(.mp-noite-row):not(.tas-row):not(.ml-row)").forEach(tr => {
          const nInt = parseInt(tr.getAttribute("data-nint"), 10);
          const person = currentTableData.find(p => parseInt(p.n_int, 10) === nInt);
          if (!person?.TAS) return;
          const td = tr.querySelector(`.day-cell-${d}`);
          if (!td || td.style.display === "none") return;
          const v = td.textContent.toUpperCase().trim();
          if (["PD","PN","PT","EP"].includes(v)) {tasCount++; tasNints.add(nInt);}
        });
        const tasSurplus = Math.max(0, tasCount - 1);
        let mlCount = 0;
        tbody.querySelectorAll("tr:not(.fixed-row):not(.totals-row):not(.mp-row):not(.mp-dia-row):not(.mp-noite-row):not(.tas-row):not(.ml-row)").forEach(tr => {
          const nInt = parseInt(tr.getAttribute("data-nint"), 10);
          const person = currentTableData.find(p => parseInt(p.n_int, 10) === nInt);
          if (!person?.ML) return;
          if (mpNints.has(nInt)) return;
          if (tasNints.has(nInt)) return;
          const td = tr.querySelector(`.day-cell-${d}`);
          if (!td || td.style.display === "none") return;
          const v = td.textContent.toUpperCase().trim();
          if (["PD","PN","PT","EP"].includes(v)) mlCount++;
        });
        const mlTotal = mlCount + mpSurplus + tasSurplus;
        if (mpCount < 1) dayIssues.push(`Pesados: ${mpCount}/1`);
        if (mlTotal < 2) dayIssues.push(`Ligeiros: ${mlTotal}/2`);
        if (tasCount < 1) dayIssues.push(`TAS: ${tasCount}/1`);
        if (dayIssues.length > 0) issues.push(`Dia ${d}: ${dayIssues.join(" | ")}`);
      }
      if (issues.length === 0) {
        showPopup('popup-success', "<i class='fa-solid fa-circle-check'></i> Todos os dias têm a dotação mínima assegurada.");
      } else {
        showPopup('popup-analyze', "<b><i class='fa-solid fa-triangle-exclamation'></i> Dias com dotação insuficiente:</b>" + "<div style='max-height:200px; overflow-y:auto; margin: 10px 0; font-weight: bold;'>" + issues.join("<br>") + "</div>" +
                  "<small>ℹ️ A análise é efetuada com base nas diferenciações registadas para cada elemento e nas dotações mínimas necessárias ao funcionamento da Grelha Municipal e demais necessidades operacionais do Corpo de Bombeiros.</small>"
                 );
      }
    }
    async function analyzeDecirSchedule() {
      const tbody = document.querySelector(".month-table tbody");
      if (!tbody) {
        showPopup('popup-danger', "Nenhuma escala carregada.");
        return;
      }
      const selectedYear = parseInt($("year-selector")?.value, 10);
      const monthIndex = getActiveMonthIndex();
      if (!monthIndex) {
        showPopup('popup-danger', "Nenhum mês selecionado.");
        return;
      }
      let mode = '1_ecin';
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/decir_mode?corp_oper_nr=eq.${getCorpId()}&select=mode`, {
          headers: getSupabaseHeaders()
        });
        const modeData = await resp.json();
        if (modeData.length > 0) mode = modeData[0].mode;
      } catch (err) {console.error("Erro ao carregar modo DECIR:", err);}
      const DECIR_MODES = {'1_ecin': {minMP: 1, minTotal: 5, minChiefs: 1}, '1_ecin_1_elac': {minMP: 2, minTotal: 7, minChiefs: 2}, 'brigada': {minMP: 3, minTotal: 12, minChiefs: 3}};
      const CHIEFS = ["B2C", "B1C", "SCH", "CH"];
      const CHIEFS_LABEL = {"CH": "Chefe", "SCH": "Subchefe", "B1C": "Bombeiro(a) 1ª", "B2C": "Bombeiro(a) 2ª"};
      const limits = DECIR_MODES[mode] || DECIR_MODES['1_ecin'];
      const minBBs = limits.minTotal - limits.minMP;
      const daysInMonth = new Date(selectedYear, monthIndex, 0).getDate();
      const startDay = monthIndex === 5 ? 15 : 1;
      const endDay = monthIndex === 10 ? 15 : daysInMonth;
      const issuesAbsents = [];
      const issuesChiefs = [];
      for (let d = startDay; d <= endDay; d++) {
        let mpDayCount = 0, mpNightCount = 0, totalDayCount = 0, totalNightCount = 0;
        const dayPatents = [], nightPatents = [];
        tbody.querySelectorAll("tr:not(.totals-row):not(.mp-dia-row):not(.mp-noite-row):not(.elem-dia-row):not(.elem-noite-row):not(.fixed-row)").forEach(tr => {
          const nInt = parseInt(tr.getAttribute("data-nint"), 10);
          const person = currentTableData.find(p => parseInt(p.n_int, 10) === nInt);
          if (!person) return;
          const td = tr.querySelector(`.day-cell-${d}`);
          if (!td || td.style.display === "none") return;
          const v = td.textContent.toUpperCase().trim();
          const isDay = (v === "ED" || v === "ET");
          const isNight = (v === "EN" || v === "ET");
          if (isDay) {totalDayCount++; dayPatents.push(person.patent_abv || "");}
          if (isNight) {totalNightCount++; nightPatents.push(person.patent_abv || "");}
          if (person.MP) {
            if (v === "ED") mpDayCount++;
            else if (v === "EN") mpNightCount++;
            else if (v === "ET") {mpDayCount++; mpNightCount++;}
          }
        });
        const red = (txt) => `<span style="color: #ff4d4d;">${txt}</span>`;
        const styleED = `<span style="color: #DAA520;">Turno ED</span>`;
        const styleEN = `<span style="color: #4A90E2;">Turno EN</span>`;
        const checkChiefs = (patents, totalCount) => {
          const msgs = [];
          if (totalCount < limits.minTotal) return msgs;
          const chiefsCount = patents.filter(p => CHIEFS.includes(p.toUpperCase())).length;
          const allB3C = chiefsCount === 0;
          const modeLabel = {'1_ecin': '1 ECIN', '1_ecin_1_elac': '1 ECIN + 1 ELAC', 'brigada': 'Brigada'}[mode];
          if (allB3C) {
            msgs.push(red(`todos os elementos são B3C, deve conter pelo menos ${limits.minChiefs} graduado(s) (Chefe, Subchefe, Bombeiro(a) 1ª ou Bombeiro(a) 2ª).`));
          } else if (chiefsCount < limits.minChiefs) {
            const absents = limits.minChiefs - chiefsCount;
            const chiefAbv = patents.find(p => CHIEFS.includes(p.toUpperCase())) || "";
            const chiefLabel = CHIEFS_LABEL[chiefAbv.toUpperCase()] || chiefAbv;
            msgs.push(red(`o modo ativo é ${modeLabel}, tem apenas como graduado ${chiefsCount} ${chiefLabel}, deve conter pelo menos mais ${absents} graduado(s) (Chefe, Subchefe, Bombeiro(a) 1ª ou no mínimo Bombeiro(a) 2ª).`));
          }
          return msgs;
        };
        let dayED_absents = [], dayED_chiefs = [], dayEN_absents = [], dayEN_chiefs = [];
        let absentMP_D = 0;
        if (mpDayCount < limits.minMP) {absentMP_D = limits.minMP - mpDayCount; dayED_absents.push(`MP: ${red(absentMP_D)}`);}
        if (totalDayCount < limits.minTotal) {
          const openPositionsD = limits.minTotal - totalDayCount;
          const absentBBsD = openPositionsD - absentMP_D;
          if (absentBBsD > 0) dayED_absents.push(`BBs: ${red(absentBBsD)}`);
        } else if (totalDayCount > limits.minTotal) {
          dayED_absents.push(red(`${totalDayCount - limits.minTotal} BBs em excesso`));
        }
        dayED_chiefs.push(...checkChiefs(dayPatents, totalDayCount));
        let absentMP_N = 0;
        if (mpNightCount < limits.minMP) {absentMP_N = limits.minMP - mpNightCount; dayEN_absents.push(`MP: ${red(absentMP_N)}`);}
        if (totalNightCount < limits.minTotal) {
          const openPositionsN = limits.minTotal - totalNightCount;
          const absentBBsN = openPositionsN - absentMP_N;
          if (absentBBsN > 0) dayEN_absents.push(`BBs: ${red(absentBBsN)}`);
        } else if (totalNightCount > limits.minTotal) {
          dayEN_absents.push(red(`${totalNightCount - limits.minTotal} BBs em excesso`));
        }
        dayEN_chiefs.push(...checkChiefs(nightPatents, totalNightCount));
        if (dayED_absents.length > 0) issuesAbsents.push(`Dia ${d}: ${styleED} ${dayED_absents.join(" | ")}`);
        if (dayEN_absents.length > 0) issuesAbsents.push(`Dia ${d}: ${styleEN} ${dayEN_absents.join(" | ")}`);
        if (dayED_chiefs.length > 0) issuesChiefs.push(`Dia ${d}: ${styleED} ${dayED_chiefs.join(" | ")}`);
        if (dayEN_chiefs.length > 0) issuesChiefs.push(`Dia ${d}: ${styleEN} ${dayEN_chiefs.join(" | ")}`);
      }
      const modeLabel = {'1_ecin': '1 ECIN', '1_ecin_1_elac': '1 ECIN + 1 ELAC', 'brigada': 'Brigada'}[mode] || mode;
      if (issuesAbsents.length === 0 && issuesChiefs.length === 0) {
        showPopup('popup-success', `<i class="fa-solid fa-circle-check"></i> Dotação mínima assegurada para <b>${modeLabel}</b>.`);
      } else {
        const popupDecir = document.getElementById('popup-analyze-decir');
        if (popupDecir) {
          const absentsSection = issuesAbsents.length > 0
            ? `<b><i class="fa-solid fa-ban"></i> Turnos por Preencher / Excessos:</b><br>${issuesAbsents.join("<br>")}`
            : "";
          const chiefsSection = issuesChiefs.length > 0
            ? `<br><br><b><i class="fa-solid fa-ban"></i> Turnos sem Graduados:</b><br>${issuesChiefs.join("<br>")}<br><br><small><i class="fa-solid fa-circle-info"></i> A alteração aos graduados é facultativa mas aconselhável.</small>`
            : "";
          popupDecir.querySelector('.popup-body').innerHTML = `
            <ul style="list-style:none; padding:0; margin:0;">
              <li><span style="font-size:20px;">•</span> <b><i class="fa-solid fa-triangle-exclamation"></i> Turnos DECIR por Preencher e/ou Turnos com excessos. (${modeLabel})</b></li>
              <li style="margin-left: 14px;"><small>Dotação: ${limits.minMP} Motoristas + ${minBBs} Bombeiros (Total: ${limits.minTotal} Elementos.)</small></li>
              <li>
                <div style='max-height:200px; overflow-y:auto; margin: 10px 0; font-weight: bold;'>
                  <div id="decir-absents-section">${absentsSection}</div>
                  <div id="decir-chiefs-section">${chiefsSection}</div>
                </div>
              </li>
              <li><small>ℹ️ A análise verifica as dotações mínimas por turno (Dia/Noite) de acordo com o modo DECIR configurado. Separando Motoristas de Pesados e Bombeiros.</small></li>
            </ul>`;
          popupDecir.classList.add('show');
          opsGetDecirDispMails(); // pré-carrega para a cópia ser imediata
        }
      }
    }
    /* ===== Emails para onde se enviam as disponibilidades DECIR (Emails Config. → decir_disp_mail_*) ===== */
    let opsDecirDispMailsCache = null;
    async function opsGetDecirDispMails() {
      if (opsDecirDispMailsCache) return opsDecirDispMailsCache;
      try {
        const corpNr = sessionStorage.getItem("currentCorpOperNr");
        const res = await fetch(`${SUPABASE_URL}/rest/v1/mails_config?corp_oper_nr=eq.${corpNr}&category=in.(decir_disp_mail_to,decir_disp_mail_cc)&select=category,value`, {headers: getSupabaseHeaders()});
        if (!res.ok) throw new Error(await res.text());
        const rows = await res.json();
        const val = (cat) => String(rows.find(r => r.category === cat)?.value || "").split(",").map(e => e.trim()).filter(Boolean).join(", ");
        opsDecirDispMailsCache = {to: val("decir_disp_mail_to"), cc: val("decir_disp_mail_cc")};
        return opsDecirDispMailsCache;
      } catch (err) {
        console.warn("Não foi possível obter os emails das disponibilidades DECIR:", err);
        return {to: "", cc: ""};
      }
    }
    async function requestDecirElements() {
      const selectedYear = parseInt($("year-selector")?.value, 10);
      const monthIndex = getActiveMonthIndex();
      const nameMonth = MONTH_NAMES_PT[monthIndex - 1];
      const divIssues = document.querySelector('#decir-absents-section');
      if (!divIssues) return;
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = divIssues.innerHTML;
      tempDiv.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
      let lines = tempDiv.innerText.split('\n').filter(line => line.trim() !== "");
      let finalLines = [];
      lines.forEach(line => {
        const parts = line.split(':');
        if (parts.length < 2) return;
        const diaLabel = parts[0].trim();
        const restOfLine = parts.slice(1).join(':');
        const isED = restOfLine.toUpperCase().includes('ED');
        const isEN = restOfLine.toUpperCase().includes('EN');
        const issues = restOfLine.split('|')
          .map(i => i.trim())
          .filter(i => i !== "" && !i.toLowerCase().includes('excesso'));
        if (issues.length === 0) return;
        const clearText = (text) => {
          return text
            .replace(/Turno|ED|EN/gi, "")
            .replace(/Motoristas (de )?Pesados/gi, "MP")
            .replace(/Elementos|Elems\.?|Elems/gi, "BBs")
            .replace(/:\s*(\d+)/g, ": *$1*")
            .replace(/\s+/g, " ")
            .trim();
        };
        const cleanedIssues = issues.map(clearText).join(' | ');
        if (isED) {
          finalLines.push(`${diaLabel}: Turno ED ${cleanedIssues}`);
        } else if (isEN) {
          finalLines.push(`${diaLabel}: Turno EN ${cleanedIssues}`);
        }
      });
      let message = `*🚨INFORMAÇÃO🚨*\n\n`;
      message += `*Turnos DECIR por Preencher - ${nameMonth} ${selectedYear}*\n\n`;
      message += `${finalLines.join('\n')}\n\n`;
      const dispMails = await opsGetDecirDispMails();
      if (dispMails.to) message += `As disponibilidades devem ser remetidas para ${dispMails.to}${dispMails.cc ? ` com conhecimento de ${dispMails.cc}` : ""}.\n`;
      message += `Obrigado pela vossa colaboração!`;
      navigator.clipboard.writeText(message).then(() => {
        closePopup('popup-analyze-decir');
        showPopup('popup-success', "Mensagem criada e copiada! Pode colar no WhatsApp.");
      }).catch(() => {
        showPopup('popup-danger', 'Erro ao copiar.');
      });
    }
    function initSaveButton() {
      const saveBtn = $("save-button");
      if (!saveBtn) return;
      saveBtn.style.marginTop = "20px";
      saveBtn.addEventListener("click", async () => {
        const table = document.querySelector(".month-table tbody");
        if (!table) return;
        const selectedYear = parseInt($("year-selector")?.value, 10);
        if (!selectedYear) throw new Error("Year selector não encontrado");
        saveBtn.disabled = true; 
        saveBtn.textContent = "A guardar...";
        try {
          const monthIndex = getActiveMonthIndex();
          if (!monthIndex) throw new Error("Nenhum mês selecionado.");
          if (currentSection === "Emissão Escala") {
            const PROTECTED = ["ED", "EN", "ET", "EP"];
            table.querySelectorAll("tr.fixed-row").forEach(tr => {
              tr.querySelectorAll('td[class*="fixed-day-cell-"]').forEach(td => {
                if (PROTECTED.includes(td.textContent.trim().toUpperCase())) {
                  td.setAttribute('data-original-val', td.textContent);
                  td.textContent = "";
                }
              });
            });
          }
          const savedMap = await fetchSavedData(currentSection, selectedYear, monthIndex);
          const changes = currentSection === "Emissão Escala" ? diffFixedRowsChanges(table, savedMap) : diffTableChanges(table, savedMap);
          await saveChanges({...changes, section:currentSection, year:selectedYear, month:monthIndex});
          /* o mês fica "por emitir" (se já estava emitido, continua emitido) */
          try { await setServScaleStatus(selectedYear, monthIndex, false); } catch (e) { console.error(e); }
          showPopup('popup-success', "Escala gravada com sucesso!");
        } catch (err) {
          console.error(err); 
          showPopup('popup-danger', "Erro ao salvar a tabela: " + err.message);
        } finally {
          table.querySelectorAll("tr.fixed-row td[data-original-val]").forEach(td => {
            td.textContent = td.getAttribute('data-original-val');
            td.removeAttribute('data-original-val');
          });
          saveBtn.disabled = false;
          saveBtn.innerHTML = "<i class='fa-solid fa-floppy-disk'></i> GUARDAR";
        }
      });
    }
    /* administrador = reg_elems.user_role "admin" (ou "superadmin"); lido uma vez por sessão da página */
    let fomioAdminP = null;
    function fomioIsAdmin() {
      if (fomioAdminP) return fomioAdminP;
      const corp = sessionStorage.getItem("currentCorpOperNr"), nInt = sessionStorage.getItem("currentNInt");
      if (!corp || !nInt) return Promise.resolve(false);
      fomioAdminP = fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=user_role&n_int=eq.${encodeURIComponent(nInt)}&corp_oper_nr=eq.${encodeURIComponent(corp)}&limit=1`, {headers: getSupabaseHeaders()})
        .then(r => r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))
        .then(rows => ["admin", "superadmin"].includes(String(rows?.[0]?.user_role || "").trim().toLowerCase()))
        .catch(err => { console.warn("Perfil do utilizador (EMITIR):", err); fomioAdminP = null; return false; });
      return fomioAdminP;
    }
    async function initScaleEmission() {
      if (!(await fomioIsAdmin())) {
        showPopup('popup-danger', "Só os administradores podem emitir a escala.");
        return;
      }
      const table = document.querySelector(".month-table tbody");
      if (!table) return;
      const saveBtn = $("save-button-emissao");
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "⌛ A processar...";
      }
      try {
        const selectedYear = parseInt($("year-selector")?.value, 10);
        const monthIndex = getActiveMonthIndex();
        if (!selectedYear || !monthIndex) {
          throw new Error("Ano ou Mês não selecionado.");
        }
        const corp_oper_nr = getCorpId();
        const nomeMes = MONTH_NAMES_PT[parseInt(monthIndex) - 1];
        showLoadingPopup(`A gerar escala de serviço de ${nomeMes} ${selectedYear}...`);
        /* ───────── ESTADO: EMITIDA (o mobile e a Consultar Escalas passam a mostrar o mês) ───────── */
        await setServScaleStatus(selectedYear, monthIndex, true);
        /* ───────── NOTIFICAÇÕES ───────── */
        try {
          const respUsers = await fetch(
            `${SUPABASE_URL}/rest/v1/reg_elems?corp_oper_nr=eq.${corp_oper_nr}&elem_state=eq.true&select=n_int`,
            {headers: getSupabaseHeaders()
            }
          );
          const activeUsers = await respUsers.json();
          if (activeUsers.length > 0) {
            const now = new Date().toISOString();
            const msgNotif = `📅 A escala de Serviço para ${nomeMes}/${selectedYear} foi emitida. Consulta a área "Escalas"!`;
            await fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {
              method: 'POST',
              headers: getSupabaseHeaders(),
              body: JSON.stringify(
                activeUsers.map(u => ({n_int: u.n_int, corp_oper_nr, title: "Escala Emitida", message: msgNotif, is_read: false, created_at: now}))
              )
            });
            fetch('https://cb-360-app.vercel.app/api/sendPush', {
              method: 'POST',
              headers: cb360PushHeaders(),
              body: JSON.stringify({recipient_nint: 'geral', tipo: 'aviso', pagina: 'ScalesView', sender_name: 'CB360 Online', message_text: msgNotif})
            }).catch(err => console.error('Erro Push:', err));
          }
        } catch (errNotif) {
          console.error("Erro Notificações:", errNotif);
        }
        /* ───────── EXPORT ───────── */
        await exportScheduleToExcel(table, selectedYear, monthIndex);
        setTimeout(() => {
          hideLoadingPopup();
          showPopup('popup-info', `Escala de serviço para ${nomeMes} ${selectedYear} gerada com sucesso.`);
        }, 400);
      } catch (err) {
        console.error(err);
        hideLoadingPopup();
        showPopup('popup-danger', "Erro ao emitir escala: " + err.message);
      } finally {
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = "Guardar Emissão";
        }
      }
    }
    async function exportScheduleToExcel(tbody, year, month) {
      const PROTECTED = ["ED", "EN", "ET", "EP"];
      const fileName = `Escala FOMIO ${MONTH_NAMES_PT[month-1]} ${year}`;
      const daysInMonth = new Date(year, month, 0).getDate();
      const table = tbody.parentElement;
      const holidays = getPortugalHolidays(year);
      const mesIdx = month - 1;
      const holidayDays = holidays.filter(h => !h.optional && h.date.getMonth()===mesIdx).map(h => h.date.getDate());
      const optionalDays = holidays.filter(h => h.optional && h.date.getMonth()===mesIdx).map(h => h.date.getDate());
      const weekdays = [];
      for (let d=1; d<=daysInMonth; d++) weekdays.push(table.querySelector(`.day-header-${d}`)?.textContent.trim() || "");
      const fixedRows = [];
      tbody.querySelectorAll("tr.fixed-row").forEach(tr => {
        if (tr.cells.length <= 1) return;
        const rowData = {ni:tr.cells[0].textContent.trim(), nome:tr.cells[1].textContent.trim(), catg:tr.cells[2].textContent.trim(), days:{}};
        for (let d=1; d<=daysInMonth; d++) {
          const val = tr.querySelector(`.fixed-day-cell-${d}`)?.textContent.trim() || "";
          rowData.days[d] = val;
        }
        fixedRows.push(rowData);
      });
      const normalRows = [];
      tbody.querySelectorAll("tr:not(.fixed-row):not(.totals-row):not(.mp-dia-row):not(.mp-noite-row):not(.mp-row):not(.tas-row):not(.ml-row)").forEach(tr => {
        const cells = tr.querySelectorAll("td");
        if (cells.length < 3) return;
        const rowData = {ni:cells[0].textContent.trim(), nome:cells[1].textContent.trim(), catg:cells[2].textContent.trim(), days:{}};
        for (let d=1; d<=daysInMonth; d++) {
          const cell = tr.querySelector(`.day-cell-${d}`);
          rowData.days[d] = (cell && cell.style.display !== 'none') ? cell.textContent.trim() : "";
        }
        normalRows.push(rowData);
      });
      const payload = {year, month, monthName:MONTH_NAMES_PT[month-1], fileName, daysInMonth, weekdays, fixedRows, normalRows, holidayDays, optionalDays};
      try {
        const response = await fetch('https://cb360-online.vercel.app/api/scales_convert', {
          method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(`Erro ao gerar o PDF da escala (${response.status}).`);
        const url = URL.createObjectURL(await response.blob());
        const a = document.createElement("a"); a.href=url; a.download=`${fileName}.pdf`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Erro PDF:", error);
        throw error;
      }
    }
    /* =======================================
    EVENTS
    ======================================= */
    document.addEventListener('click', async function(e) {
      const btn = e.target.closest('.sidebar-sub-submenu-button');
      if (btn && btn.getAttribute('data-page') === 'page-event-disp') {
        await loadEvents();
      }
    });
    /* ============ CRIAR EVENTO: estilo do formulário ============ */
    (function evcInjectCss() {
      if (document.getElementById('evc-css')) return;
      const css = `
      .evc {display: grid; grid-template-columns: 1fr 320px; gap: 14px; align-items: start;}
      .evc-col {display: flex; flex-direction: column; gap: 14px; min-width: 0;}
      .evc-card {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; padding: 14px 16px 16px; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
      .evc-title {margin: 0 0 12px; font-size: 13px; font-weight: 700; color: #2c3e50; display: flex; align-items: center; gap: 8px; text-transform: uppercase; letter-spacing: .4px;}
      .evc-title > span {width: 22px; height: 22px; border-radius: 50%; background: #c62828; color: #fff; font-size: 12px; display: inline-flex; align-items: center; justify-content: center;}
      .evc-title small {font-size: 11px; color: #1565c0; font-weight: 700; text-transform: none; letter-spacing: 0; margin-left: auto;}
      .evc-grid {display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 12px;}
      .evc-span2 {grid-column: span 2;} .evc-span3 {grid-column: span 3;}
      .evc-f {display: flex; flex-direction: column; gap: 5px; font-size: 11.5px; font-weight: 600; color: #6c757d;}
      .evc-f input, .evc-f select, .evc-quick input, .evc-shift input {height: 36px; border: 1px solid #dee2e6; border-radius: 8px; padding: 0 10px; font-size: 13px; color: #2c3e50; background: #fff; box-sizing: border-box; width: 100%; font-family: inherit;}
      .evc-f input:focus, .evc-f select:focus, .evc-quick input:focus, .evc-shift input:focus {outline: none; border-color: #c62828; box-shadow: 0 0 0 3px rgba(198,40,40,.12);}
      .evc-quick {display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 12px; background: #f8f9fa; border: 1px dashed #dee2e6; border-radius: 10px; font-size: 12px; color: #6c757d; margin-bottom: 12px;}
      .evc-quick input {width: 130px; height: 32px;}
      .evc-btn-soft {height: 32px; border: 0; border-radius: 8px; padding: 0 14px; background: #2c3e50; color: #fff; font-weight: 700; font-size: 12px; cursor: pointer;}
      .evc-btn-soft:hover {background: #1f2d3a;}
      .evc-shifts {display: flex; flex-direction: column; gap: 8px; max-height: 130px; overflow-y: auto;}
      .evc-shift {display: grid; grid-template-columns: 28px 1.4fr 1fr 1fr 32px; gap: 8px; align-items: center; padding: 8px 10px; border: 1px solid #e9ecef; border-radius: 10px; background: #fff;}
      .evc-shift .evc-n {width: 24px; height: 24px; border-radius: 50%; background: #eef2f7; color: #45556a; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center;}
      .evc-shift input {height: 32px;}
      .evc-shift .evc-del {width: 30px; height: 30px; border: 1px solid #f1c0c0; background: #fff5f5; color: #c62828; border-radius: 8px; cursor: pointer; font-size: 12px;}
      .evc-shift .evc-del:hover {background: #ffe9e9;}
      .evc-empty {padding: 16px; text-align: center; font-size: 12.5px; color: #9aa3ab; border: 1px dashed #e1e5e9; border-radius: 10px;}
      .evc-add {margin-top: 10px; width: 100%; height: 38px; border: 1.5px dashed #c62828; background: #fff; color: #c62828; border-radius: 10px; font-weight: 700; font-size: 12.5px; cursor: pointer;}
      .evc-add:hover {background: #fdf1f1;}
      .evc-side {position: sticky; top: 10px;}
      .evc-summary {border-top: 4px solid #c62828;}
      .evc-sum-name {font-size: 16px; font-weight: 700; color: #2c3e50; word-break: break-word;}
      .evc-sum-type {display: inline-block; margin: 6px 0 10px; font-size: 10.5px; font-weight: 700; letter-spacing: .4px; padding: 3px 9px; border-radius: 999px; background: #eef2f7; color: #45556a;}
      .evc-sum-row {display: flex; justify-content: space-between; gap: 10px; font-size: 12px; color: #6c757d; padding: 6px 0; border-top: 1px solid #f1f3f5;}
      .evc-sum-row b {color: #2c3e50; text-align: right;}
      .evc-sum-kpis {display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 10px 0;}
      .evc-sum-kpis div {background: #f8f9fa; border-radius: 8px; padding: 8px 4px; text-align: center;}
      .evc-sum-kpis b {display: block; font-size: 18px; color: #2c3e50;}
      .evc-sum-kpis small {font-size: 10px; color: #6c757d; text-transform: uppercase; letter-spacing: .3px;}
      .evc-sum-cost {display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; margin-bottom: -10px; background: #e8f5e9; border-radius: 8px; font-size: 12px; color: #2e7d32; font-weight: 600;}
      .evc-sum-cost b {font-size: 17px;}
      .evc-hint {margin: 10px 0 0; font-size: 11px; color: #8a949e; line-height: 1.4;}
      @media (max-width: 1100px) {.evc {grid-template-columns: 1fr;} .evc-side {position: static;}}
      `;
      const st = document.createElement('style');
      st.id = 'evc-css';
      st.textContent = css;
      document.head.appendChild(st);
    })();
    /* ============ ADD SHIFT ============= */
    function addShift(date = '', start = '', end = '') {
      const container = document.getElementById('shiftsList');
      container.querySelector('.evc-empty')?.remove();
      const div = document.createElement('div');
      div.className = 'events-shift-item evc-shift';
      div.innerHTML = `
        <span class="evc-n"></span>
        <input type="date" class="shift-date" value="${date}" title="Data" onchange="evcUpdateSummary()">
        <input type="time" class="shift-start-time" value="${start}" title="Início" onchange="evcUpdateSummary()">
        <input type="time" class="shift-end-time" value="${end}" title="Fim" onchange="evcUpdateSummary()">
        <button type="button" class="evc-del" onclick="removeShift(this)" title="Remover turno"><i class="fa-solid fa-xmark"></i></button>
      `;
      container.appendChild(div);
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
      updateCounter();
    }
    function updateCounter() {
      const items = document.querySelectorAll('.events-shift-item');
      items.forEach((it, i) => { const n = it.querySelector('.evc-n'); if (n) n.textContent = i + 1; });
      const cnt = document.getElementById('turno-count');
      if (cnt) cnt.innerText = `(${items.length} Inseridos)`;
      const list = document.getElementById('shiftsList');
      if (list && !items.length && !list.querySelector('.evc-empty')) list.innerHTML = '<div class="evc-empty">Ainda não há turnos. Gere um por dia ou adicione à mão.</div>';
      evcUpdateSummary();
    }
    /* =========== REMOVE SHIFT =========== */
    function removeShift(btn) {
      btn.closest('.events-shift-item').remove();
      updateCounter();
    }
    /* ===== GERAR UM TURNO POR DIA (do início ao fim do evento) ===== */
    function evcGenerateShifts() {
      const s = document.getElementById('eventStartDate').value, e = document.getElementById('eventEndDate').value || s;
      const hs = document.getElementById('evcQuickStart').value, he = document.getElementById('evcQuickEnd').value;
      if (!s) return showPopup('popup-danger', 'Indique primeiro a data de início do evento.');
      if (!hs || !he) return showPopup('popup-danger', 'Indique a hora de início e de fim dos turnos.');
      if (e < s) return showPopup('popup-danger', 'A data de fim é anterior à data de início.');
      const d = new Date(s + 'T12:00:00'), end = new Date(e + 'T12:00:00');
      let n = 0;
      while (d <= end && n < 62) {
        const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        addShift(iso, hs, he);
        d.setDate(d.getDate() + 1); n++;
      }
    }
    /* ============ RESUMO (lado direito) ============ */
    function evcUpdateSummary() {
      const $ = id => document.getElementById(id);
      if (!$('evcSumName')) return;
      const fmt = v => v ? v.split('-').reverse().join('/') : '';
      const name = $('eventName').value.trim(), type = $('eventType').value, loc = $('eventLocation').value.trim();
      const s = $('eventStartDate').value, e = $('eventEndDate').value;
      const ops = parseInt($('operational').value) || 0, vh = parseFloat($('valueHour').value) || 0;
      let shifts = 0, hours = 0;
      document.querySelectorAll('.events-shift-item').forEach(it => {
        const a = it.querySelector('.shift-start-time').value, b = it.querySelector('.shift-end-time').value;
        if (!it.querySelector('.shift-date').value || !a || !b) return;
        shifts++;
        const [ah, am] = a.split(':').map(Number), [bh, bm] = b.split(':').map(Number);
        let m = (bh * 60 + bm) - (ah * 60 + am);
        if (m <= 0) m += 24 * 60;                 /* turno que passa a meia-noite */
        hours += m / 60;
      });
      $('evcSumName').textContent = name || 'Evento sem nome';
      $('evcSumType').textContent = type || '—';
      $('evcSumLoc').textContent = loc || '—';
      $('evcSumDates').textContent = s ? (e && e !== s ? `${fmt(s)} → ${fmt(e)}` : fmt(s)) : '—';
      $('evcSumShifts').textContent = shifts;
      $('evcSumSlots').textContent = shifts * ops;
      $('evcSumHours').textContent = (Math.round(hours * 10) / 10).toString().replace('.', ',') + 'h';
      $('evcSumCost').textContent = (hours * ops * vh).toLocaleString('pt-PT', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €';
    }
    /* ============ CLEAR FORM ============ */
    function clearEventsForm() {
      document.querySelectorAll('#page-events .evc-f input').forEach(i => i.value = '');
      document.getElementById('eventType').value = '';
      document.getElementById('shiftsList').innerHTML = '';
      updateCounter();
    }
    document.addEventListener('DOMContentLoaded', () => { if (document.getElementById('shiftsList')) updateCounter(); });
    /* =========== SUBMIT EVENT =========== */
    async function submitEvent() {
      const eventName = document.getElementById('eventName').value.trim();
      const eventType = document.getElementById('eventType').value;
      const location = document.getElementById('eventLocation').value.trim();
      const startDate = document.getElementById('eventStartDate').value;
      const endDate = document.getElementById('eventEndDate').value;
      const operational = parseInt(document.getElementById('operational').value);
      const valueHour = parseFloat(document.getElementById('valueHour').value);
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      if (!eventName || !eventType || !location || !startDate || !endDate || isNaN(operational) || isNaN(valueHour)) {
        showPopup('popup-danger', "Preencha todos os campos corretamente!"); 
        return;
      }
      const shifts = [...document.querySelectorAll('.events-shift-item')].map(item => ({
        event_shift_date : item.querySelector('.shift-date').value, 
        event_shift : `${item.querySelector('.shift-start-time').value}-${item.querySelector('.shift-end-time').value}`, 
        nec_oper : operational
      })).filter(t => t.event_shift_date && t.event_shift !== "-");
      if (shifts.length === 0) {
        showPopup('popup-danger', "Adicione pelo menos um turno completo!");
        return;
      }
      try {
        const headers = getSupabaseHeaders();
        const respCheck = await fetch(
          `${SUPABASE_URL}/rest/v1/event_list?event=eq.${encodeURIComponent(eventName)}&corp_oper_nr=eq.${corp_oper_nr}`, {
            headers
          }
        );
        const existingEvents = await respCheck.json();
        if (existingEvents.length > 0) { 
          showPopup('popup-danger', `O evento "${eventName}" já existe na sua corporação!`);
          return;
        }
        const respEvent = await fetch(`${SUPABASE_URL}/rest/v1/event_list`, {
          method : 'POST',
          headers,
          body : JSON.stringify({event: eventName, event_type: eventType, corp_oper_nr, date_start: startDate, date_end: endDate, value: valueHour, location, is_ended: false})
        });       
        if (!respEvent.ok) throw new Error("Erro ao criar cabeçalho do evento");        

        const shiftResponses = await Promise.all(shifts.map(shift => fetch(`${SUPABASE_URL}/rest/v1/event_shifts`, {
          method : 'POST',
          headers,
          body : JSON.stringify({event: eventName, event_shift_date: shift.event_shift_date, event_shift: shift.event_shift, nec_oper: shift.nec_oper, act_oper: 0, corp_oper_nr})
        })));
        await opsCheckResponses(shiftResponses, "Evento criado, mas falharam os turnos");
        try {
          const respUsers  = await fetch(
            `${SUPABASE_URL}/rest/v1/reg_elems?corp_oper_nr=eq.${corp_oper_nr}&elem_state=eq.true&select=n_int`, {
              headers
            }
          );
          const activeUsers = await respUsers.json();          
          if (activeUsers.length > 0) {
            const now           = new Date().toISOString();
            const notifications = activeUsers.map(u => ({n_int : u.n_int, corp_oper_nr, title : "EVENTOS", message : `📢 Novo evento: "${eventName}". Inscrições abertas na área de eventos!`,
                                                         is_read : false, created_at : now}));
            await fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {
              method : 'POST',
              headers,
              body : JSON.stringify(notifications)
            });
            try {
              fetch('https://cb-360-app.vercel.app/api/sendPush', {
                method : 'POST',
                headers: cb360PushHeaders(),
                body : JSON.stringify({recipient_nint: 'geral', tipo: 'aviso', pagina: 'Events', sender_name: 'CB360 Online', message_text: `📢 Novo evento: "${eventName}". Inscrições abertas!`})
              }).catch(e => console.error('Erro Push:', e));   /* não espera pelo envio */
            } catch (errPush) {
              console.error('Erro ao enviar push notifications:', errPush);
            }
          }
        } catch (errNotif) {
          console.error("Erro ao notificar elementos:", errNotif);
        }
        showPopup('popup-success', "Evento criado e operacionais notificados com sucesso!");
        clearEventsForm();
        if (typeof loadEvents === "function") loadEvents();
      } catch(e) { 
        console.error("Erro no submitEvent:", e);
        showPopup('popup-danger', "Erro ao criar evento.");
      }
    }
    /* ========== HELPERS ========== */    
    function formatDateDisplay(dateStr) {
      if (!dateStr) return '---';
      const parts = dateStr.split('-');
      return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : dateStr;
    }
    function getEventsStatusClass(state) {
      if (state === 'Aprovado') return 'bg-aprovado';
      if (state === 'Não Aprovado') return 'bg-rejeitado';
      if (state === 'Em Aprovação') return 'bg-pendente';
      return 'bg-default';
    }
    function badgeEventsStyle(cssClass) {
      const map = {'bg-aprovado' : 'background:#2e7d32;', 'bg-rejeitado': 'background:#e53935;', 'bg-pendente' : 'background:#7f0000;', 'bg-default' : 'background:#6c757d;'};
      return (map[cssClass] || map['bg-default']) +
        'padding:3px 8px;border-radius:10px;color:#fff;font-weight:bold;font-size:10px;display:inline-block;min-width:80px;text-align:center;';
    }
    /* ========== LOADING EVENT ===========
       painel novo (createEventsBoard, mais abaixo neste ficheiro) */
    async function loadEvents() {
      window.evBoardPanel = window.evBoardPanel || createEventsBoard({root: 'evBoard'});
      await window.evBoardPanel.load();
    }
    /* =========== DELETE EVENT =========== */
    async function deleteFullEvent(eventName) {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      const confirmation = confirm(`Deseja eliminar o evento "${eventName}"?`);
      if (!confirmation) return;

      try {
        const headers = getSupabaseHeaders();
        const filter = `event=eq.${encodeURIComponent(eventName)}&corp_oper_nr=eq.${corp_oper_nr}`;        
        const delResponses = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/event_list?${filter}`, {method: 'DELETE', headers}),
          fetch(`${SUPABASE_URL}/rest/v1/event_shifts?${filter}`, {method: 'DELETE', headers}),
          fetch(`${SUPABASE_URL}/rest/v1/event_disp?${filter}`, {method: 'DELETE', headers})
        ]);
        await opsCheckResponses(delResponses, "Erro ao eliminar evento");
        showPopup('popup-success', "Eliminado com sucesso.");
        loadEvents();
      } catch (e) {
        console.error(e);
        showPopup('popup-danger', e.message || "Erro ao eliminar evento.");
      }
    }
    /* =====================================================================
       CONSULTA DE DISPONIBILIDADES (layout novo)
       Eventos em cartões à esquerda; à direita o evento escolhido com os turnos,
       as vagas (aprovados / necessários) e quem se disponibilizou, com ✓ / ✕.
       Usa o estilo base do painel de férias (classes vb-*, que estão no mainconfig).
       ===================================================================== */
    (function evbInjectCss() {
      if (document.getElementById('evb-css')) return;
      const css = `
      .evb-layout {display: grid; grid-template-columns: 340px 1fr; gap: 14px; align-items: start;}
      .evb-list {display: flex; flex-direction: column; gap: 9px; max-height: calc(100vh - 370px); overflow-y: auto; overflow-x: hidden; padding: 9px 10px 4px 2px;}
      .evb-ev {position: relative; background: #fff; border: 1px solid #e9ecef; border-radius: 10px; padding: 8px 12px 7px; cursor: pointer; transition: transform .12s ease, box-shadow .12s ease, border-color .12s ease; border-left: 4px solid var(--c, #adb5bd);}
      .evb-ev:hover {transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,.08);}
      .evb-ev.sel {border-color: #c62828; border-left-color: #c62828; box-shadow: 0 0 0 2px rgba(198,40,40,.18);}
      .evb-ev.ended {opacity: .6;}
      .evb-ev-top {display: flex; align-items: center; gap: 8px;}
      .evb-ev-name {font-weight: 700; font-size: 13px; color: #2c3e50; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
      .evb-type {font-size: 10px; font-weight: 700; letter-spacing: .4px; padding: 2px 8px; border-radius: 999px; background: #eef2f7; color: #45556a; white-space: nowrap;}
      .evb-ev-meta {font-size: 11.5px; color: #6c757d; margin-top: 3px; display: flex; flex-wrap: wrap; gap: 2px 10px;}
      .evb-bar {height: 5px; border-radius: 3px; background: #f1f3f5; overflow: hidden; margin-top: 6px;}
      .evb-bar span {display: block; height: 100%; background: linear-gradient(90deg, #66bb6a, #2e7d32); border-radius: 3px;}
      .evb-bar.full span {background: linear-gradient(90deg, #42a5f5, #1565c0);}
      .evb-ev-foot {display: flex; justify-content: space-between; font-size: 11px; color: #6c757d; margin-top: 3px;}
      .evb-pend {position: absolute; top: -7px; right: -7px; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; background: #f39c12; color: #fff; font-size: 11.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(243,156,18,.45);}
      .evb-detail {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.05); display: flex; flex-direction: column; max-height: calc(100vh - 370px); min-height: 300px;}
      .evb-dhead {padding: 14px 16px; border-bottom: 1px solid #e9ecef; background: #fafbfc; display: flex; align-items: flex-start; gap: 12px; flex-wrap: wrap;}
      .evb-dhead h4 {margin: 0; font-size: 16px; color: #2c3e50;}
      .evb-dinfo {display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 12px; color: #6c757d; margin-top: 5px;}
      .evb-dinfo b {color: #2c3e50;}
      .evb-dact {margin-left: auto; display: flex; gap: 8px; align-items: center;}
      .evb-del {border: 1px solid #f1c0c0; background: #fff5f5; color: #c62828; border-radius: 8px; height: 32px; padding: 0 12px; font-size: 12px; font-weight: 700; cursor: pointer;}
      .evb-del:hover {background: #ffe9e9;}
      .evb-days {padding: 10px 16px 14px; display: flex; flex-direction: column; gap: 12px; flex: 1; min-height: 0; overflow-y: auto;}
      /* ===== turnos: um por linha (hora · escalados · contador) + faixa "por decidir" ===== */
      .evb-rows {display: flex; flex-direction: column; gap: 8px;}
      .evb-row {border: 1px solid #e9ecef; border-radius: 10px; overflow: hidden; background: #fff;}
      .evb-row-top {display: grid; grid-template-columns: 130px 1fr auto; align-items: center; gap: 14px; padding: 9px 14px;}
      .evb-row-time b {display: block; font-size: 14px; color: #2c3e50;}
      .evb-row-time small {font-size: 11px; color: #8a949e;}
      .evb-slots {display: flex; gap: 6px; flex-wrap: wrap; min-width: 0;}
      .evb-slot {display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 6px 0 4px; border-radius: 15px; background: #e8f5e9; color: #1b5e20; font-size: 12px; font-weight: 600; max-width: 100%;}
      .evb-slot > i {width: 22px; height: 22px; border-radius: 50%; background: #2e7d32; color: #fff; font-size: 9.5px; font-style: normal; display: flex; align-items: center; justify-content: center; flex-shrink: 0;}
      .evb-slot > span {white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
      .evb-slot .vb-btn.evb-x {width: 20px; height: 20px; border-radius: 50%; background: transparent; color: #2e7d32; font-size: 11px; margin-left: 2px;}
      .evb-slot .vb-btn.evb-x:hover {background: #c8e6c9; color: #c62828;}
      .evb-slot.empty {background: #fff; border: 1.5px dashed #cfd4da; color: #9aa3ab; padding: 0 12px; font-weight: 500;}
      .evb-count {font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap;}
      .evb-count.ok {background: #e3f2fd; color: #1565c0;} .evb-count.low {background: #fff3e0; color: #e65100;} .evb-count.zero {background: #fdecea; color: #c62828;}
      .evb-cand {background: #fffaf2; border-top: 1px solid #f6e7cf; padding: 6px 14px 8px;}
      .evb-cand-lb {font-size: 10.5px; font-weight: 700; color: #b26a00; text-transform: uppercase; letter-spacing: .5px; margin: 2px 0 4px;}
      .evb-p {display: flex; align-items: center; gap: 10px; padding: 4px 0;}
      .evb-p + .evb-p {border-top: 1px solid #f6efe3;}
      .evb-p .evb-pname small .evb-warn {color: #c62828; font-weight: 700;}
      .evb-p .evb-note {font-size: 11px; color: #8a949e; white-space: nowrap;}
      .evb-p .vb-btn.evb-b {width: auto; height: 26px; padding: 0 10px; border-radius: 7px; font-size: 11.5px; gap: 5px;}
      .evb-p .vb-btn.evb-b.ok {background: #2e7d32;}
      .evb-p .vb-btn.evb-b.no {background: #fff; color: #c62828; border: 1px solid #f1c0c0;}
      .evb-p .vb-btn.evb-b[disabled] {opacity: .35; cursor: not-allowed;}
      .evb-p .vb-btn.evb-b + .vb-btn.evb-b {margin-left: 6px;}
      .evb-rfoot {font-size: 11px; color: #8a949e; padding: 5px 14px 7px; border-top: 1px solid #f6f7f8;}
      .evb-rfoot button {border: 0; background: none; color: #45556a; text-decoration: underline; cursor: pointer; font-size: 11px; padding: 0;}
      .evb-rlist {padding: 0 14px 6px;}
      .evb-rlist .evb-p {opacity: .75;}
      @media (max-width: 1300px) {.evb-row-top {grid-template-columns: 110px 1fr; } .evb-row-top .evb-count {grid-column: 1 / -1; justify-self: start;}}
      .evb-day-title {font-size: 12px; font-weight: 700; color: #8b0000; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;}
      .evb-day-title::after {content: ""; flex: 1; height: 1px; background: #f1f3f5;}
      .evb-shifts {display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 10px; align-items: start; }
      .evb-shift {border: 1px solid #e9ecef; border-radius: 10px; overflow: hidden; background: #fff;}
      .evb-shift-head {display: flex; align-items: center; gap: 10px; padding: 6px 12px; background: #f8f9fa; border-bottom: 1px solid #f1f3f5;}
      .evb-time {font-weight: 700; font-size: 13px; color: #2c3e50;}
      .evb-vagas {margin-left: auto; font-size: 11.5px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #e8f5e9; color: #2e7d32; white-space: nowrap;}
      .evb-vagas.low {background: #fff3e0; color: #e65100;}
      .evb-vagas.full {background: #e3f2fd; color: #1565c0;}
      .evb-shift .evb-bar {margin: 0; border-radius: 0; height: 4px;}
      .evb-people {padding: 2px 0;}
      .evb-person {display: flex; align-items: center; gap: 8px; padding: 4px 12px;}
      .evb-person + .evb-person {border-top: 1px solid #f6f7f8;}
      .evb-days, .evb-list {scrollbar-width: thin; scrollbar-color: #cfd4da transparent;}
      .evb-days::-webkit-scrollbar, .evb-list::-webkit-scrollbar {width: 5px;}
      .evb-days::-webkit-scrollbar-track, .evb-list::-webkit-scrollbar-track {background: transparent;}
      .evb-days::-webkit-scrollbar-thumb, .evb-list::-webkit-scrollbar-thumb {background: #cfd4da; border-radius: 10px;}
      .evb-days::-webkit-scrollbar-thumb:hover, .evb-list::-webkit-scrollbar-thumb:hover {background: #adb5bd;}
      .evb-avatar {width: 26px; height: 26px; border-radius: 50%; background: #eef2f7; color: #45556a; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0;}
      .evb-pname {flex: 1; min-width: 0;}
      .evb-pname b {display: block; font-size: 12.5px; color: #2c3e50; line-height: 1.2;}
      .evb-pname small {display: block; font-size: 10.5px; line-height: 1.2; color: #8a949e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
      .evb-person.dim {opacity: .5;}
      .evb-person .vb-state {font-size: 10.5px; padding: 2px 8px; flex-shrink: 0;}
      .evb-person .vb-btn {flex-shrink: 0;}
      .evb-person .vb-btn {width: 25px; height: 25px; font-size: 12.5px;}
      .evb-person .vb-btn + .vb-btn {margin-left: 4px;}
      .evb-none {padding: 10px 12px; font-size: 12px; color: #9aa3ab; font-style: italic;}
      .evb-empty {padding: 40px 20px; text-align: center; color: #8a949e;}
      @media (max-width: 1100px) {.evb-layout {grid-template-columns: 1fr;} .evb-list {max-height: none;}}
      `;
      const st = document.createElement('style');
      st.id = 'evb-css';
      st.textContent = css;
      document.head.appendChild(st);
    })();

    function createEventsBoard(cfg) {
      /* cfg: {root} */
      const S = {events: [], shifts: [], disps: [], elems: {}, sel: null, filter: 'next', q: '', loaded: false};
      const ST = {'Em Aprovação': 'p', 'Aprovado': 'a', 'Não Aprovado': 'r'};
      const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      const corp = () => sessionStorage.getItem('currentCorpOperNr');
      const root = () => document.getElementById(cfg.root);
      const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
      const fmt = d => { if (!d) return '—'; const [y, m, dd] = String(d).slice(0, 10).split('-'); return `${dd}/${m}/${y}`; };
      const WD = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
      const fmtDay = d => { const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number); return `${WD[new Date(y, m - 1, dd).getDay()]}, ${String(dd).padStart(2, '0')}/${String(m).padStart(2, '0')}`; };
      const initials = n => String(n || '?').split(/\s+/).filter(Boolean).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
      const typeColor = t => ({'PREVENÇÃO': '#c62828', 'TRANSPORTE': '#1565c0', 'OUTRO': '#6d4c41'}[String(t || '').toUpperCase()] || '#607d8b');
      function phase(ev) {
        const t = today(), s = String(ev.date_start || '').slice(0, 10), e = String(ev.date_end || ev.date_start || '').slice(0, 10);
        if (ev.is_ended === true || (e && e < t)) return 'ended';
        if (s && s <= t) return 'now';
        return 'next';
      }
      const shiftsOf = name => S.shifts.filter(s => s.event === name);
      const dispsOf = name => S.disps.filter(d => d.event === name);
      const shiftKey = (date, time) => `${String(date).slice(0, 10)}|${time}`;
      function eventStats(name) {
        const sh = shiftsOf(name);
        const nec = sh.reduce((t, s) => t + (parseInt(s.nec_oper) || 0), 0);
        const act = sh.reduce((t, s) => t + Math.min(parseInt(s.act_oper) || 0, parseInt(s.nec_oper) || 0), 0);
        const pend = dispsOf(name).filter(d => ST[d.shift_state] === 'p').length;
        return {nec, act, pend, shifts: sh.length};
      }

      async function load() {
        const el = root(); if (!el) return;
        if (!S.loaded) el.innerHTML = '<div class="vb-loading">A carregar eventos...</div>';
        const c = corp(), h = {headers: getSupabaseHeaders()};
        try {
          const [rE, rS, rD] = await Promise.all([
            fetch(`${SUPABASE_URL}/rest/v1/event_list?corp_oper_nr=eq.${c}&order=date_start.desc`, h),
            fetch(`${SUPABASE_URL}/rest/v1/event_shifts?corp_oper_nr=eq.${c}&order=event_shift_date.asc,event_shift.asc`, h),
            fetch(`${SUPABASE_URL}/rest/v1/event_disp?corp_oper_nr=eq.${c}&order=event_shift_date.asc,event_shift.asc`, h)
          ]);
          if (!rE.ok || !rS.ok || !rD.ok) throw new Error('Erro ao ler eventos');
          [S.events, S.shifts, S.disps] = await Promise.all([rE.json(), rS.json(), rD.json()]);
          const missing = [...new Set(S.disps.map(d => d.n_int))].filter(n => !S.elems[n]);
          if (missing.length) {
            const rEl = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int,full_name,abv_name,patent&corp_oper_nr=eq.${c}&n_int=in.(${missing.join(',')})`, h);
            if (rEl.ok) (await rEl.json()).forEach(e => { S.elems[e.n_int] = e; S.elems[String(parseInt(e.n_int, 10))] = e; });
          }
          if (!S.sel || !S.events.some(e => e.event === S.sel)) {
            const vis = visibleEvents();
            const first = vis.find(e => eventStats(e.event).pend) || vis[0] || S.events[0];
            S.sel = first ? first.event : null;
          }
          S.loaded = true;
          render();
        } catch (e) {
          console.error('Painel de eventos:', e);
          el.innerHTML = '<div class="vb-empty" style="color:#c62828;">Erro ao carregar os eventos.</div>';
        }
      }
      function visibleEvents() {
        const q = S.q.trim().toLowerCase();
        let list = S.events.filter(e => (S.filter === 'all' || phase(e) === S.filter || (S.filter === 'next' && phase(e) === 'now')) &&
          (!q || String(e.event).toLowerCase().includes(q) || String(e.location || '').toLowerCase().includes(q)));
        if (S.filter === 'next') list = list.slice().sort((a, b) => String(a.date_start).localeCompare(String(b.date_start)));
        return list;
      }
      function render() {
        const el = root(); if (!el) return;
        const active = S.events.filter(e => phase(e) !== 'ended').map(e => e.event);
        const pend = S.disps.filter(d => active.includes(d.event) && ST[d.shift_state] === 'p').length;
        const open = S.shifts.filter(s => active.includes(s.event) && (parseInt(s.act_oper) || 0) < (parseInt(s.nec_oper) || 0)).length;
        const appr = S.disps.filter(d => active.includes(d.event) && ST[d.shift_state] === 'a').length;
        const kpi = (c, ico, n, label) => `<div class="vb-kpi" style="--c:${c}"><div class="vb-kpi-ico">${ico}</div><div><b>${n}</b><small>${label}</small></div></div>`;
        const chip = (k, label) => `<button type="button" class="vb-chip ${S.filter === k ? 'on' : ''}" data-f="${k}">${label}</button>`;
        const list = visibleEvents();
        el.innerHTML = `
          <div class="vb">
            <div class="vb-toolbar">
              <div class="vb-chips">${chip('next', 'Próximos e a decorrer')}${chip('ended', 'Terminados')}${chip('all', 'Todos')}</div>
              <input type="text" class="vb-search" placeholder="Procurar evento ou local…" value="${esc(S.q)}">
            </div>
            <div class="vb-kpis">
              ${kpi('#c62828', '<i class="fa-solid fa-bullhorn"></i>', active.length, 'Eventos ativos')}
              ${kpi('#ef6c00', '<i class="fa-solid fa-hourglass-half"></i>', pend, 'Disponibilidades por tratar')}
              ${kpi('#1565c0', '<i class="fa-solid fa-puzzle-piece"></i>', open, 'Turnos com vagas')}
              ${kpi('#2e7d32', '<i class="fa-solid fa-check"></i>', appr, 'Operacionais aprovados')}
            </div>
            <div class="evb-layout">
              <div class="evb-list">${list.length ? list.map(evCard).join('') : '<div class="evb-empty">Sem eventos para mostrar.</div>'}</div>
              <div class="evb-detail">${detail()}</div>
            </div>
          </div>`;
        el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { S.filter = b.dataset.f; const v = visibleEvents(); if (!v.some(e => e.event === S.sel)) S.sel = v[0] ? v[0].event : S.sel; render(); });
        el.querySelectorAll('.evb-ev').forEach(b => b.onclick = () => { S.sel = b.dataset.ev; render(); });
        const search = el.querySelector('.vb-search');
        search.oninput = () => { S.q = search.value; const pos = search.selectionStart; render(); const s2 = root().querySelector('.vb-search'); s2.focus(); s2.setSelectionRange(pos, pos); };
        el.querySelectorAll('.vb-btn[data-id]').forEach(b => b.onclick = () => setState(Number(b.dataset.id), b.dataset.s, b));
        el.querySelectorAll('.evb-rtoggle').forEach(b => b.onclick = () => {   /* mostrar / esconder os não aprovados do turno */
          const list = b.closest('.evb-rfoot').nextElementSibling;
          list.hidden = !list.hidden;
          b.textContent = list.hidden ? 'mostrar' : 'esconder';
        });
        const del = el.querySelector('.evb-del');
        if (del) del.onclick = () => typeof deleteFullEvent === 'function' && deleteFullEvent(S.sel);
      }
      function evCard(ev) {
        const st = eventStats(ev.event), ph = phase(ev), pct = st.nec ? Math.round(st.act / st.nec * 100) : 0;
        const dates = String(ev.date_start).slice(0, 10) === String(ev.date_end).slice(0, 10) || !ev.date_end ? fmt(ev.date_start) : `${fmt(ev.date_start)} → ${fmt(ev.date_end)}`;
        return `<div class="evb-ev ${S.sel === ev.event ? 'sel' : ''} ${ph === 'ended' ? 'ended' : ''}" data-ev="${esc(ev.event)}" style="--c:${typeColor(ev.event_type)}">
          ${st.pend ? `<span class="evb-pend" title="${st.pend} por tratar">${st.pend}</span>` : ''}
          <div class="evb-ev-top"><span class="evb-ev-name" title="${esc(ev.event)}">${esc(ev.event)}</span><span class="evb-type">${esc(ev.event_type || '—')}</span></div>
          <div class="evb-ev-meta"><span><i class="fa-solid fa-calendar-days"></i> ${dates}</span>${ev.location ? `<span><i class="fa-solid fa-location-dot"></i> ${esc(ev.location)}</span>` : ''}${ph === 'now' ? '<span style="color:#2e7d32;font-weight:700;">● A decorrer</span>' : ''}</div>
          <div class="evb-bar ${st.nec && st.act >= st.nec ? 'full' : ''}"><span style="width:${pct}%"></span></div>
          <div class="evb-ev-foot"><span>${st.shifts} turno${st.shifts === 1 ? '' : 's'}</span><span>${st.act}/${st.nec} vagas preenchidas</span></div>
        </div>`;
      }
      function detail() {
        const ev = S.events.find(e => e.event === S.sel);
        if (!ev) return '<div class="evb-empty">Escolha um evento.</div>';
        const st = eventStats(ev.event);
        const sh = shiftsOf(ev.event), ds = dispsOf(ev.event);
        const byDay = {};
        sh.forEach(s => { const d = String(s.event_shift_date).slice(0, 10); (byDay[d] = byDay[d] || []).push(s); });
        ds.forEach(d => { const k = String(d.event_shift_date).slice(0, 10); if (!byDay[k]) byDay[k] = []; if (!byDay[k].some(s => s.event_shift === d.event_shift)) byDay[k].push({event_shift_date: k, event_shift: d.event_shift, nec_oper: 0, act_oper: 0, _orphan: true}); });
        const days = Object.keys(byDay).sort();
        const head = `<div class="evb-dhead">
            <div>
              <h4>${esc(ev.event)}</h4>
              <div class="evb-dinfo">
                <span>Tipo: <b>${esc(ev.event_type || '—')}</b></span>
                <span>Local: <b>${esc(ev.location || '—')}</b></span>
                <span>Datas: <b>${fmt(ev.date_start)}${ev.date_end && String(ev.date_end).slice(0, 10) !== String(ev.date_start).slice(0, 10) ? ' → ' + fmt(ev.date_end) : ''}</b></span>
                ${ev.value != null ? `<span>Valor/hora: <b>${Number(ev.value).toFixed(2)} €</b></span>` : ''}
                <span>Preenchidos: <b>${st.act} de ${st.nec}</b></span>
                ${st.pend ? `<span style="color:#b26a00;font-weight:700;">${st.pend} por decidir</span>` : ''}
              </div>
            </div>
            <div class="evb-dact"><button type="button" class="evb-del" title="Eliminar o evento, os turnos e as disponibilidades"><i class="fa-solid fa-trash-can"></i> Eliminar evento</button></div>
          </div>`;
        if (!days.length) return head + '<div class="evb-empty">Este evento ainda não tem turnos.</div>';
        return head + `<div class="evb-days">${days.map(d => `
            <div>
              <div class="evb-day-title">${fmtDay(d)}</div>
              <div class="evb-rows">${byDay[d].sort((a, b) => String(a.event_shift).localeCompare(String(b.event_shift))).map(s => shiftCard(ev.event, d, s)).join('')}</div>
            </div>`).join('')}</div>`;
      }
      /* "16:00-22:00" → minutos de início/fim (fim depois da meia-noite passa para o dia seguinte) e duração */
      function shiftSpan(day, txt) {
        const m = String(txt || '').match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
        if (!m) return null;
        const base = Date.parse(String(day).slice(0, 10) + 'T00:00:00') / 60000;
        const s0 = base + (+m[1]) * 60 + (+m[2]);
        let e0 = base + (+m[3]) * 60 + (+m[4]);
        if (e0 <= s0) e0 += 1440;
        return {start: s0, end: e0, mins: e0 - s0};
      }
      const durTxt = mins => { const h = Math.floor(mins / 60), mm = mins % 60; return mm ? `${h} h ${mm} min` : `${h} h`; };
      /* outro turno já aprovado da mesma pessoa que se sobrepõe a este (em qualquer evento) */
      function overlapOf(d) {
        const me = shiftSpan(d.event_shift_date, d.event_shift);
        if (!me) return null;
        const n = String(parseInt(d.n_int, 10));
        return S.disps.find(o => o.id !== d.id && String(parseInt(o.n_int, 10)) === n && ST[o.shift_state] === 'a' && (() => {
          const x = shiftSpan(o.event_shift_date, o.event_shift);
          return x && x.start < me.end && me.start < x.end;
        })()) || null;
      }
      /* um turno por linha: hora e duração · escalados (pastilhas, com × para retirar) e vagas livres · contador;
         em baixo, a faixa "por decidir" com Aprovar/Recusar; os não aprovados ficam escondidos numa linha */
      function shiftCard(name, day, s) {
        const act = parseInt(s.act_oper) || 0, nec = parseInt(s.nec_oper) || 0, full = nec > 0 && act >= nec;
        const people = S.disps.filter(d => d.event === name && String(d.event_shift_date).slice(0, 10) === day && d.event_shift === s.event_shift);
        const elemOf = d => S.elems[d.n_int] || S.elems[String(parseInt(d.n_int, 10))] || {};
        const appr = people.filter(d => ST[d.shift_state] === 'a');
        const pend = people.filter(d => (ST[d.shift_state] || 'p') === 'p');
        const refused = people.filter(d => ST[d.shift_state] === 'r');
        const span = shiftSpan(day, s.event_shift);
        const free = Math.max(0, nec - appr.length);
        const cnt = !nec ? '' : full ? `<span class="evb-count ok">Completo · ${act} de ${nec}</span>`
          : `<span class="evb-count ${act ? 'low' : 'zero'}">${act} de ${nec} · falta${nec - act === 1 ? '' : 'm'} ${nec - act}</span>`;
        const slots = appr.map(d => { const e = elemOf(d), nm = e.abv_name || e.full_name || 'Nº ' + d.n_int;
            return `<span class="evb-slot" title="${esc((e.full_name || nm) + ' · Nº ' + d.n_int)}"><i>${esc(initials(e.full_name || d.n_int))}</i><span>${esc(nm)}</span>` +
              `<button type="button" class="vb-btn evb-x" data-id="${d.id}" data-s="Não Aprovado" title="Retirar do turno (passa a Não aprovado)"><i class="fa-solid fa-xmark"></i></button></span>`; }).join('')
          + (free ? `<span class="evb-slot empty">+ ${free} vaga${free === 1 ? '' : 's'}</span>` : '');
        const person = (d, kind) => {
          const e = elemOf(d), ov = kind !== 'r' ? overlapOf(d) : null;
          const warn = ov ? ` · <span class="evb-warn" title="${esc(ov.event)}">⚠ já aprovado ${esc(ov.event_shift)}${ov.event !== name ? ' (' + esc(ov.event) + ')' : ''}</span>` : '';
          const block = full && kind !== 'a';
          return `<div class="evb-p">
              <span class="evb-avatar">${esc(initials(e.full_name || d.n_int))}</span>
              <span class="evb-pname"><b>${esc(e.full_name || 'Nº ' + d.n_int)}</b><small>Nº ${esc(d.n_int)}${e.patent ? ' · ' + esc(e.patent) : ''}${warn}</small></span>
              ${block ? '<span class="evb-note">Turno completo</span>' : ''}
              <button type="button" class="vb-btn evb-b ok" data-id="${d.id}" data-s="Aprovado" ${block ? 'disabled' : ''}><i class="fa-solid fa-check"></i> Aprovar</button>
              ${kind === 'r' ? '' : `<button type="button" class="vb-btn evb-b no" data-id="${d.id}" data-s="Não Aprovado"><i class="fa-solid fa-xmark"></i> Recusar</button>`}
            </div>`;
        };
        const cand = pend.length ? `<div class="evb-cand"><div class="evb-cand-lb">Disponíveis por decidir (${pend.length})</div>${pend.map(d => person(d, 'p')).join('')}</div>` : '';
        const rfoot = refused.length ? `<div class="evb-rfoot">${refused.length} não aprovado${refused.length === 1 ? '' : 's'}: ${refused.map(d => esc(elemOf(d).abv_name || elemOf(d).full_name || 'Nº ' + d.n_int)).join(', ')} · <button type="button" class="evb-rtoggle">mostrar</button></div>
            <div class="evb-rlist" hidden>${refused.map(d => person(d, 'r')).join('')}</div>` : '';
        const none = !people.length ? '<div class="evb-rfoot"><span class="evb-none" style="padding:0;">Ninguém se disponibilizou ainda.</span></div>' : '';
        return `<div class="evb-row">
          <div class="evb-row-top">
            <div class="evb-row-time"><b>${esc(String(s.event_shift).replace('-', ' – '))}</b><small>${span ? durTxt(span.mins) : ''}</small></div>
            <div class="evb-slots">${slots || (nec ? '' : '<span class="evb-none" style="padding:0;">Sem vagas definidas</span>')}</div>
            ${cnt}
          </div>${cand}${rfoot}${none}
        </div>`;
      }
      /* mesma lógica da versão anterior: vagas, estado, notificação, push e contagem de aprovados no turno */
      async function setState(id, newState, btn) {
        const d = S.disps.find(x => Number(x.id) === id);
        if (!d || d.shift_state === newState) return;
        const c = corp(), oldState = d.shift_state;
        const shiftUrl = `${SUPABASE_URL}/rest/v1/event_shifts?event=eq.${encodeURIComponent(d.event)}&event_shift_date=eq.${String(d.event_shift_date).slice(0, 10)}&event_shift=eq.${encodeURIComponent(d.event_shift)}&corp_oper_nr=eq.${c}`;
        root().querySelectorAll(`.vb-btn[data-id="${id}"]`).forEach(b => b.classList.add('busy'));
        try {
          if (newState === 'Aprovado') {
            const r = await fetch(shiftUrl, {headers: getSupabaseHeaders()});
            const s = await r.json();
            if (s.length && (parseInt(s[0].act_oper) || 0) >= (parseInt(s[0].nec_oper) || 0)) {
              showPopup('popup-danger', 'Atenção: este turno já atingiu o limite de vagas!');
              return;
            }
          }
          const rUp = await fetch(`${SUPABASE_URL}/rest/v1/event_disp?id=eq.${id}`, {method: 'PATCH', headers: getSupabaseHeaders(), body: JSON.stringify({shift_state: newState})});
          if (!rUp.ok) throw new Error('Erro ao atualizar o estado da disponibilidade');
          const inc = newState === 'Aprovado' && oldState !== 'Aprovado' ? 1 : (newState !== 'Aprovado' && oldState === 'Aprovado' ? -1 : 0);
          if (inc) {
            const rGet = await fetch(shiftUrl, {headers: getSupabaseHeaders()});
            const cur = await rGet.json();
            if (cur.length) {
              await fetch(`${SUPABASE_URL}/rest/v1/event_shifts?id=eq.${cur[0].id}`, {method: 'PATCH', headers: getSupabaseHeaders(), body: JSON.stringify({act_oper: Math.max(0, (parseInt(cur[0].act_oper) || 0) + inc)})});
            }
          }
          const msg = newState === 'Aprovado'
            ? `✅ A tua disponibilidade para o evento "${d.event}" (${fmt(d.event_shift_date)}) foi APROVADA.`
            : `❌ A tua disponibilidade para o evento "${d.event}" (${fmt(d.event_shift_date)}) não foi aprovada.`;
          fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {method: 'POST', headers: getSupabaseHeaders(),
            body: JSON.stringify({n_int: d.n_int, corp_oper_nr: c, title: 'Eventos', message: msg, is_read: false, created_at: new Date().toISOString()})}).catch(e => console.error('Erro notificação:', e));
          try {
            fetch('https://cb-360-app.vercel.app/api/sendPush', {method: 'POST', headers: cb360PushHeaders(),
              body: JSON.stringify({recipient_nint: d.n_int, tipo: 'aviso', pagina: 'Events', sender_name: 'CB360 Online', message_text: msg})}).catch(e => console.error('Erro Push:', e));
          } catch (e) { console.error('Erro ao enviar push:', e); }
        } catch (e) {
          console.error('Erro ao mudar o estado:', e);
          showPopup('popup-danger', 'Ocorreu um erro ao processar o estado ou a notificação.');
        } finally {
          await load();
        }
      }
      return {load, select(name) { S.sel = name; }};
    }
    /* =======================================
    TURNOS EXTRA (reg_extras, value EX) — SQL 132
    O elemento marca a disponibilidade na Mobile; aqui o Comando escolhe a função e aprova ou recusa.
    Sem vagas. Estados: Em Aprovação / Aprovado / Não Aprovado.
    ======================================= */
    const EXB_FUNCTIONS = ['EIP', 'Transporte de Doentes', 'Serviço Geral', 'OPTEL', 'INEM', 'Outro'];
    (function exbInjectCss() {
      if (document.getElementById('exb-css')) return;
      const css = `
      .exb-layout {display: grid; grid-template-columns: 330px 1fr; gap: 14px; align-items: start;}
      .exb-cal {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; padding: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
      .exb-cal-head {display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;}
      .exb-cal-head b {font-size: 14px; color: #2c3e50;}
      .exb-cal-head button {border: 1px solid #e3e6ea; background: #fff; border-radius: 8px; width: 30px; height: 28px; cursor: pointer; font-size: 15px; color: #45556a;}
      .exb-cal-head button:hover {background: #f4f6f8;}
      .exb-grid {display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center;}
      .exb-wd {font-size: 10.5px; font-weight: 700; color: #8a949e; padding: 2px 0;}
      .exb-day {border-radius: 8px; padding: 5px 0 4px; background: #f8f9fa; font-size: 12px; font-weight: 600; color: #2c3e50; cursor: pointer; border: 2px solid transparent; min-height: 38px; box-sizing: border-box;}
      .exb-day:hover {border-color: #e0e3e7;}
      .exb-day.we {background: #fdf6e9;} .exb-day.hol {background: #fbe3e4;}
      .exb-day.sel {border-color: #c62828; background: #fdecea;}
      .exb-day.today {box-shadow: inset 0 0 0 1px #c62828;}
      .exb-day.none {color: #b0b7be;}
      .exb-day small {display: block; font-size: 9.5px; font-weight: 700; line-height: 1.2; min-height: 11px;}
      .exb-day small .p {color: #e65100;} .exb-day small .a {color: #2e7d32;}
      .exb-legend {font-size: 10.5px; color: #6c757d; margin-top: 8px; display: flex; gap: 12px; flex-wrap: wrap;}
      .exb-detail {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.05); display: flex; flex-direction: column; max-height: calc(100vh - 370px); min-height: 300px;}
      .exb-dhead {padding: 12px 16px; border-bottom: 1px solid #e9ecef; background: #fafbfc;}
      .exb-dhead h4 {margin: 0; font-size: 16px; color: #2c3e50;}
      .exb-dhead div {font-size: 12px; color: #6c757d; margin-top: 4px;}
      .exb-body {padding: 6px 16px 14px; overflow-y: auto; flex: 1; min-height: 0; scrollbar-width: thin; scrollbar-color: #cfd4da transparent;}
      .exb-lb {font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; margin: 10px 0 4px;}
      .exb-lb.a {color: #2e7d32;} .exb-lb.p {color: #b26a00;} .exb-lb.r {color: #8a949e;}
      .exb-p {display: flex; align-items: center; gap: 10px; padding: 6px 0; border-top: 1px solid #f3f4f6;}
      .exb-p.r {opacity: .75;}
      .exb-p .exb-fn {height: 28px; border: 1px solid #c8c8c8; border-radius: 6px; font-size: 12px; padding: 0 6px; width: 180px; background: #fff;}
      .exb-p .exb-fn:focus, .exb-p .exb-note:focus {outline: none; border-color: #c0392b; box-shadow: 0 0 0 3px rgba(192,57,43,.18);}
      .exb-p .exb-note {height: 28px; border: 1px solid #c8c8c8; border-radius: 6px; font-size: 12px; padding: 0 8px; width: 160px; box-sizing: border-box;}
      .exb-tag {font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #e8f5e9; color: #1b5e20; white-space: nowrap; max-width: 260px; overflow: hidden; text-overflow: ellipsis;}
      .exb-p .vb-btn.exb-b {width: auto; height: 28px; padding: 0 11px; border-radius: 7px; font-size: 11.5px; gap: 5px; flex-shrink: 0;}
      .exb-p .vb-btn.exb-b.ok {background: #2e7d32;}
      .exb-p .vb-btn.exb-b.no {background: #fff; color: #c62828; border: 1px solid #f1c0c0;}
      .exb-none {padding: 30px 10px; text-align: center; color: #9aa3ab; font-size: 12.5px;}
      @media (max-width: 1150px) {.exb-layout {grid-template-columns: 1fr;} .exb-detail {max-height: none;}}
      `;
      const st = document.createElement('style');
      st.id = 'exb-css';
      st.textContent = css;
      document.head.appendChild(st);
    })();
    function createExtrasBoard(cfg) {
      /* cfg: {root} */
      const now = new Date();
      const S = {year: now.getFullYear(), month: now.getMonth() + 1, day: null, rows: [], elems: {}, loaded: false};
      const ST = {'Em Aprovação': 'p', 'Aprovado': 'a', 'Não Aprovado': 'r'};
      const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
      const WDL = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
      const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
      const corp = () => sessionStorage.getItem('currentCorpOperNr');
      const root = () => document.getElementById(cfg.root);
      const initials = n => String(n || '?').split(/\s+/).filter(Boolean).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
      const elemOf = r => S.elems[String(parseInt(r.n_int, 10))] || {};
      const keyOf = r => `n_int=eq.${parseInt(r.n_int, 10)}&corp_oper_nr=eq.${encodeURIComponent(corp())}&year=eq.${r.year}&month=eq.${r.month}&day=eq.${r.day}&value=eq.EX`;
      function holidays(year, month) {
        const fixed = [[1, 1, 'Ano Novo'], [4, 25, 'Dia da Liberdade'], [5, 1, 'Dia do Trabalhador'], [6, 10, 'Dia de Portugal'], [8, 15, 'Assunção de Nossa Senhora'], [10, 5, 'Implantação da República'],
                       [11, 1, 'Todos os Santos'], [12, 1, 'Restauração da Independência'], [12, 8, 'Imaculada Conceição'], [12, 25, 'Natal']];
        const list = fixed.map(([m, d, n]) => ({date: new Date(year, m - 1, d, 12), name: n}));
        const [mm, dd] = (sessionStorage.getItem('municipalHoliday') || '').split('-').map(Number);
        if (mm && dd) list.push({date: new Date(year, mm - 1, dd, 12), name: sessionStorage.getItem('municipalHolidayName') || 'Feriado Municipal'});
        const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
        const easter = new Date(year, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1, 12);
        const plus = n => { const x = new Date(easter); x.setDate(x.getDate() + n); return x; };
        list.push({date: plus(-2), name: 'Sexta-feira Santa'}, {date: easter, name: 'Páscoa'}, {date: plus(60), name: 'Corpo de Deus'});
        const map = new Map();
        list.forEach(x => { if (x.date.getMonth() === month - 1) map.set(x.date.getDate(), x.name); });
        return map;
      }
      async function load() {
        const el = root(); if (!el) return;
        if (!S.loaded) el.innerHTML = '<div class="vb-loading">A carregar turnos extra...</div>';
        const c = corp(), h = {headers: getSupabaseHeaders()};
        try {
          const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_extras?select=n_int,abv_name,day,month,year,state,extra_function,extra_function_note,decided_by,decided_at&corp_oper_nr=eq.${c}&value=eq.EX&year=eq.${S.year}&month=eq.${S.month}&order=day.asc,n_int.asc`, h);
          if (!r.ok) throw new Error(await r.text());
          S.rows = (await r.json()).map(x => ({...x, day: Number(x.day), month: Number(x.month), year: Number(x.year), state: x.state || 'Em Aprovação'}));
          const missing = [...new Set(S.rows.map(x => String(parseInt(x.n_int, 10))))].filter(n => !S.elems[n]);
          if (missing.length) {
            const pads = [...new Set(missing.flatMap(n => [n, n.padStart(3, '0')]))];
            const re = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int,full_name,abv_name,patent&corp_oper_nr=eq.${c}&n_int=in.(${pads.join(',')})`, h);
            if (re.ok) (await re.json()).forEach(e => { S.elems[String(parseInt(e.n_int, 10))] = e; });
          }
          if (!S.day || !S.rows.some(x => x.day === S.day)) {
            const pend = S.rows.find(x => ST[x.state] === 'p');
            const isNow = S.year === now.getFullYear() && S.month === now.getMonth() + 1;
            S.day = pend ? pend.day : (S.rows[0] ? S.rows[0].day : (isNow ? now.getDate() : 1));
          }
          S.loaded = true;
          render();
        } catch (e) {
          console.error('Turnos extra:', e);
          el.innerHTML = '<div class="vb-empty" style="color:#c62828;">Erro ao carregar os turnos extra.</div>';
        }
      }
      function render() {
        const el = root(); if (!el) return;
        const y = S.year, m = S.month, nDays = new Date(y, m, 0).getDate(), hol = holidays(y, m);
        const pend = S.rows.filter(x => ST[x.state] === 'p').length, appr = S.rows.filter(x => ST[x.state] === 'a').length;
        const days = new Set(S.rows.map(x => x.day)).size;
        const kpi = (c, ico, n, label) => `<div class="vb-kpi" style="--c:${c}"><div class="vb-kpi-ico">${ico}</div><div><b>${n}</b><small>${label}</small></div></div>`;
        const first = new Date(y, m - 1, 1).getDay(), offset = (first + 6) % 7;   /* semana a começar à segunda */
        const isToday = d => y === now.getFullYear() && m === now.getMonth() + 1 && d === now.getDate();
        let cells = '';
        for (let i = 0; i < offset; i++) cells += '<div></div>';
        for (let d = 1; d <= nDays; d++) {
          const list = S.rows.filter(x => x.day === d), p = list.filter(x => ST[x.state] === 'p').length, a = list.filter(x => ST[x.state] === 'a').length;
          const wd = new Date(y, m - 1, d).getDay(), cls = hol.has(d) ? 'hol' : (wd === 0 || wd === 6 ? 'we' : '');
          cells += `<div class="exb-day ${cls} ${S.day === d ? 'sel' : ''} ${isToday(d) ? 'today' : ''} ${list.length ? '' : 'none'}" data-d="${d}" title="${esc(hol.get(d) || '')}">${d}
            <small>${p ? `<span class="p">${p}●</span> ` : ''}${a ? `<span class="a">${a}✓</span>` : ''}</small></div>`;
        }
        el.innerHTML = `
          <div class="vb">
            <div class="vb-kpis">
              ${kpi('#ef6c00', '<i class="fa-solid fa-hourglass-half"></i>', pend, `Por decidir em ${MONTHS[m - 1].toLowerCase()}`)}
              ${kpi('#2e7d32', '<i class="fa-solid fa-check"></i>', appr, 'Turnos extra aprovados')}
              ${kpi('#1565c0', '<i class="fa-solid fa-calendar-day"></i>', days, 'Dias com disponibilidades')}
            </div>
            <div class="exb-layout">
              <div class="exb-cal">
                <div class="exb-cal-head"><button type="button" data-mv="-1" title="Mês anterior">‹</button><b>${MONTHS[m - 1]} ${y}</b><button type="button" data-mv="1" title="Mês seguinte">›</button></div>
                <div class="exb-grid">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map(w => `<div class="exb-wd">${w}</div>`).join('')}${cells}</div>
                <div class="exb-legend"><span><b style="color:#e65100">●</b> por decidir</span><span><b style="color:#2e7d32">✓</b> aprovados</span></div>
              </div>
              <div class="exb-detail">${detail(hol)}</div>
            </div>
          </div>`;
        el.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => {
          S.month += Number(b.dataset.mv);
          if (S.month < 1) { S.month = 12; S.year--; } else if (S.month > 12) { S.month = 1; S.year++; }
          S.day = null; S.loaded = false; load();
        });
        el.querySelectorAll('.exb-day[data-d]').forEach(b => b.onclick = () => { S.day = Number(b.dataset.d); render(); });
        el.querySelectorAll('.exb-fn').forEach(s => s.onchange = () => {
          const note = s.parentElement.querySelector('.exb-note');
          if (note) note.hidden = s.value !== 'Outro';
          if (s.value) s.style.borderColor = '';
        });
        el.querySelectorAll('.vb-btn[data-k]').forEach(b => b.onclick = () => act(b));
      }
      function detail(hol) {
        const d = S.day, y = S.year, m = S.month;
        const list = S.rows.filter(x => x.day === d);
        const dateTxt = `${WDL[new Date(y, m - 1, d).getDay()]}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
        const appr = list.filter(x => ST[x.state] === 'a'), pend = list.filter(x => ST[x.state] === 'p'), ref = list.filter(x => ST[x.state] === 'r');
        const head = `<div class="exb-dhead"><h4>Turnos Extra · ${dateTxt}${hol.has(d) ? ` <span style="font-size:12px;color:#c62828;">(${esc(hol.get(d))})</span>` : ''}</h4>
          <div>${list.length} disponíve${list.length === 1 ? 'l' : 'is'}${appr.length ? ` · <b style="color:#2e7d32">${appr.length} aprovado${appr.length === 1 ? '' : 's'}</b>` : ''}${pend.length ? ` · <b style="color:#b26a00">${pend.length} por decidir</b>` : ''}</div></div>`;
        if (!list.length) return head + '<div class="exb-none">Ninguém se disponibilizou para turno extra neste dia.</div>';
        const who = r => { const e = elemOf(r);
          return `<span class="evb-avatar">${esc(initials(e.full_name || r.abv_name || r.n_int))}</span>
            <span class="evb-pname"><b>${esc(e.full_name || r.abv_name || 'Nº ' + r.n_int)}</b><small>Nº ${esc(r.n_int)}${e.patent ? ' · ' + esc(e.patent) : ''}</small></span>`; };
        const fnLabel = r => r.extra_function === 'Outro' && r.extra_function_note ? `Outro: ${r.extra_function_note}` : (r.extra_function || '—');
        const picker = r => `<select class="exb-fn" data-n="${esc(r.n_int)}"><option value="">— Função —</option>${EXB_FUNCTIONS.map(f => `<option value="${esc(f)}">${esc(f)}</option>`).join('')}</select>
            <input type="text" class="exb-note" maxlength="120" placeholder="Qual? (opcional)" hidden>`;
        const btns = (r, withNo) => `<button type="button" class="vb-btn exb-b ok" data-k="a" data-n="${esc(r.n_int)}"><i class="fa-solid fa-check"></i> Aprovar</button>` +
            (withNo ? `<button type="button" class="vb-btn exb-b no" data-k="r" data-n="${esc(r.n_int)}"><i class="fa-solid fa-xmark"></i> Recusar</button>` : '');
        let html = '';
        if (appr.length) html += `<div class="exb-lb a">Aprovados (${appr.length})</div>` + appr.map(r => `<div class="exb-p">${who(r)}
            <span class="exb-tag" title="${esc(fnLabel(r))}">${esc(fnLabel(r))}</span>
            <button type="button" class="vb-btn exb-b no" data-k="r" data-n="${esc(r.n_int)}" title="Retirar (passa a Não aprovado)"><i class="fa-solid fa-xmark"></i> Retirar</button></div>`).join('');
        if (pend.length) html += `<div class="exb-lb p">Disponíveis por decidir (${pend.length})</div>` + pend.map(r => `<div class="exb-p">${who(r)}${picker(r)}${btns(r, true)}</div>`).join('');
        if (ref.length) html += `<div class="exb-lb r">Não aprovados (${ref.length})</div>` + ref.map(r => `<div class="exb-p r">${who(r)}${picker(r)}${btns(r, false)}</div>`).join('');
        return head + `<div class="exb-body">${html}</div>`;
      }
      async function act(btn) {
        const n = btn.dataset.n, k = btn.dataset.k;
        const r = S.rows.find(x => x.day === S.day && String(x.n_int) === String(n));
        if (!r) return;
        const row = btn.closest('.exb-p');
        let body;
        if (k === 'a') {
          const sel = row.querySelector('.exb-fn');
          const fn = sel ? sel.value : '';
          if (!fn) {
            if (sel) { sel.style.borderColor = '#c62828'; sel.focus(); }
            showPopup('popup-danger', 'Escolha a função antes de aprovar.');
            return;
          }
          const note = fn === 'Outro' ? (row.querySelector('.exb-note')?.value || '').trim() : '';
          body = {state: 'Aprovado', extra_function: fn, extra_function_note: note || null};
        } else {
          body = {state: 'Não Aprovado', extra_function: null, extra_function_note: null};
        }
        body.decided_by = sessionStorage.getItem('currentNInt') || null;
        row.querySelectorAll('.vb-btn').forEach(b => b.classList.add('busy'));
        try {
          const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_extras?${keyOf(r)}`, {method: 'PATCH', headers: {...getSupabaseHeaders(), 'Content-Type': 'application/json', Prefer: 'return=representation'}, body: JSON.stringify(body)});
          if (!res.ok) { let msg = ''; try { msg = (await res.json()).message || ''; } catch (_) {} throw new Error(msg || `HTTP ${res.status}`); }
          const upd = await res.json();
          if (!Array.isArray(upd) || !upd.length) throw new Error('A disponibilidade já não existe (o elemento pode tê-la retirado).');
          const dt = `${String(r.day).padStart(2, '0')}/${String(r.month).padStart(2, '0')}/${r.year}`;
          const fnTxt = body.extra_function ? ` · Função: ${body.extra_function === 'Outro' && body.extra_function_note ? 'Outro (' + body.extra_function_note + ')' : body.extra_function}` : '';
          const msg = k === 'a' ? `✅ O teu turno extra de ${dt} foi APROVADO${fnTxt}.` : `❌ A tua disponibilidade para turno extra de ${dt} não foi aprovada.`;
          fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {method: 'POST', headers: getSupabaseHeaders(),
            body: JSON.stringify({n_int: r.n_int, corp_oper_nr: corp(), title: 'Turnos Extra', message: msg, is_read: false, created_at: new Date().toISOString()})}).catch(e => console.error('Erro notificação:', e));
          fetch('https://cb-360-app.vercel.app/api/sendPush', {method: 'POST', headers: cb360PushHeaders(),
            body: JSON.stringify({recipient_nint: parseInt(r.n_int, 10), tipo: 'aviso', pagina: 'ExtDisp', sender_name: 'CB360 Online', message_text: msg})}).catch(e => console.error('Erro Push:', e));
        } catch (e) {
          console.error('Turnos extra:', e);
          showPopup('popup-danger', `Não foi possível gravar: ${e.message}`);
        } finally {
          await load();
        }
      }
      return {load};
    }
    document.addEventListener('click', async function(e) {
      const btn = e.target.closest('.sidebar-sub-submenu-button');
      if (btn && btn.getAttribute('data-page') === 'page-extras-disp') {
        window.exBoardPanel = window.exBoardPanel || createExtrasBoard({root: 'exBoard'});
        await window.exBoardPanel.load();
      }
    });
    /* =======================================
    VACATIONS
    ======================================= */
    /* abre o painel novo (createVacBoard, no mainconfig) ao entrar na página */
    document.addEventListener('click', async function(e) {
      const btn = e.target.closest('.sidebar-sub-submenu-button');
      if (btn && btn.getAttribute('data-page') === 'page-vacations-request') {
        window.vacBoardGOPanel = window.vacBoardGOPanel || createVacBoard({
          root: 'vacBoardGO',
          type: 'Voluntariado',
          badgeId: id => `badge-${id}`,
          setState: (id, state, year, month) => updateVacatState(id, state, year, month),
          chief: {opinion: (row, favorable) => vacatChiefOpinion(row, favorable)}   /* parecer do chefe de secção (SQL 58) */
        });
        await window.vacBoardGOPanel.load();
      }
    });
    /* ====== EMAIL DAS FÉRIAS DO VOLUNTARIADO (SQL 62) ======
       stage: 'pedido' | 'parecer' | 'decisao'. Corre em segundo plano: quem chama não espera.
       A base de dados devolve numa só ida os destinatários (PARA/CC), os dados do pedido e da corporação;
       o email sai pela API send_email. keepalive: o envio termina mesmo que se mude de página ou feche a app. */
    function cb360VacatMail(id, stage, supaUrl, supaHeaders, mailHeaders, onData) {
      (async () => {
        try {
          const r = await fetch(`${supaUrl}/rest/v1/rpc/cb360_vacat_mail`, {
            method: 'POST', headers: supaHeaders, keepalive: true, body: JSON.stringify({p_id: id, p_stage: stage})
          });
          if (!r.ok) return;
          const d = await r.json();
          if (d && onData) { try { onData(d); } catch (e) { console.warn(e); } }
          if (!d || !Array.isArray(d.to) || !d.to.length) return;
          const q = d.req || {}, c = d.corp || {};
          const M = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
          const e = v => String(v ?? '').replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
          const ds = String(q.day || '').split(',').map(x => parseInt(x, 10)).filter(x => !isNaN(x)).sort((a, b) => a - b), rg = [];
          for (let i = 0; i < ds.length; i++) { let j = i; while (j + 1 < ds.length && ds[j + 1] === ds[j] + 1) j++; rg.push(i === j ? `${ds[i]}` : `${ds[i]} a ${ds[j]}`); i = j; }
          const per = `${M[(q.month || 1) - 1]} de ${q.year}`, name = q.full_name || q.abv_name || `Nº ${q.n_int}`;
          const who = `<strong>${e(name)}</strong> (Nº ${e(q.n_int)}${q.section ? `, ${e(q.section)}` : ''})`;
          const h = new Date().getHours(), greet = h < 13 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite';
          const fav = q.chief_opinion === 'Favorável';
          const dt = q.chief_at ? new Date(q.chief_at).toLocaleDateString('pt-PT') : '';
          let subject, lead;
          if (stage === 'pedido') {
            subject = `Pedido de Férias (Voluntariado) - ${name} - ${per}`;
            lead = q.state === 'Aguarda Parecer'
              ? `Informa-se que ${who} apresentou um pedido de férias de voluntariado, que aguarda o parecer do chefe de secção.`
              : `Informa-se que ${who}${q.by_chief ? ', chefe de secção,' : ''} apresentou um pedido de férias de voluntariado, para decisão do Comando.`;
          } else if (stage === 'parecer') {
            subject = `Parecer ${fav ? 'Favorável' : 'Desfavorável'} - Férias de ${name} - ${per}`;
            lead = `O chefe de secção <strong>${e(q.chief_name || '')}</strong> deu parecer <strong>${fav ? 'favorável' : 'desfavorável'}</strong> ao pedido de férias de voluntariado de ${who}. O pedido segue para decisão do Comando.`;
          } else {
            const ok = q.state === 'Aprovadas';
            subject = `Férias ${ok ? 'Aprovadas' : 'Recusadas'} - ${name} - ${per}`;
            lead = `Informa-se que o Comando <strong>${ok ? 'aprovou' : 'recusou'}</strong> o pedido de férias de voluntariado de ${who}.${ok ? ' Os dias ficam registados como FE na escala do voluntariado.' : ''}`;
          }
          const row = (k, v) => `<tr><td style="padding:6px 14px 6px 0;color:#64748b;white-space:nowrap;vertical-align:top;">${k}</td><td style="padding:6px 0;"><strong>${v}</strong></td></tr>`;
          const body = `${greet},<br><br>${lead}<br><br>
            <table style="border-collapse:collapse;font-size:14px;">
              ${row('Elemento', `${e(name)} · Nº ${e(q.n_int)}${q.patent ? ' · ' + e(q.patent) : ''}`)}
              ${q.section ? row('Secção', e(q.section)) : ''}
              ${row('Período', e(per))}
              ${row('Dias', `${e(rg.join(', '))} (${ds.length} dia${ds.length === 1 ? '' : 's'})`)}
              ${q.chief_opinion ? row('Parecer do chefe', `${fav ? 'Favorável' : 'Desfavorável'}${q.chief_name ? ' · ' + e(q.chief_name) : ''}${dt ? ' · ' + dt : ''}`) : ''}
              ${row('Estado', e(q.state))}
            </table><br>
            Com os melhores cumprimentos,<br>
            <span style="font-family:Arial;font-size:10px;color:gray;">Este email foi processado automaticamente por: CB360</span>`;
          await fetch('https://cb360-online.vercel.app/api/send_email', {
            method: 'POST', headers: mailHeaders, keepalive: true,
            body: JSON.stringify({recipients: d.to, ccRecipients: d.cc || [], bccRecipients: [], emailSubject: subject, emailBody: body.replace(/\n\s*/g, ''),
                                  title: c.cb_name || '', subtitle: 'Gestão de Férias · Voluntariado', logoUrl: c.logo_url || '', corpName: c.cb_name || '',
                                  corpAddress: c.corp_address || '', corpCp: c.corp_cp || '', corpLocalitie: c.corp_localitie || '',
                                  corpPhoneMobile: c.corp_phone_mobile || '', corpPhoneLandline: c.corp_phone_landline || '', corpEmail: c.corp_email || ''})
          });
        } catch (err) { console.warn('Email das férias:', err); }
      })();
    }
    /* ====== PARECER DO CHEFE DE SECÇÃO ======
       favorável ou desfavorável -> 'Em Aprovação': segue sempre para o Comando decidir (SQL 61). O elemento é avisado nos dois casos (aviso gravado pela BD, push daqui). */
    async function vacatChiefOpinion(row, favorable) {
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cb360_vacat_chief_opinion`, {
          method: 'POST', headers: getSupabaseHeaders(), body: JSON.stringify({p_id: row.id, p_favorable: !!favorable})
        });
        if (!r.ok) {
          let msg = ''; try { msg = (await r.json()).message || ''; } catch (e) {}
          throw new Error(msg || 'Não foi possível gravar o parecer.');
        }
        const [res] = await r.json();
        const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
        const when = `${MONTHS[(res?.month || row.month) - 1] || row.month} de ${res?.year || row.year}`;
        const msgNotif = favorable
          ? `O chefe de secção deu parecer favorável às tuas férias de voluntariado de ${when}. O pedido segue para validação do Comando. 👍`
          : `O chefe de secção deu parecer desfavorável às tuas férias de voluntariado de ${when}. A decisão final é do Comando.`;
        const nInt = res?.n_int ?? row.n_int;   /* o aviso (sino) é gravado pela base de dados (SQL 59); aqui só a push */
        try {
          fetch('https://cb-360-app.vercel.app/api/sendPush', {
            method: 'POST', headers: cb360PushHeaders(),
            body: JSON.stringify({recipient_nint: Number(nInt), tipo: 'aviso', pagina: 'SolVacat', sender_name: "Gestão de Férias", message_text: msgNotif})
          }).catch(e => console.error('Erro Push:', e));
        } catch (e) { console.error("Erro no Push de férias:", e); }
        cb360VacatMail(row.id, 'parecer', SUPABASE_URL, getSupabaseHeaders(), cb360PushHeaders());   /* email: Comando, CC elemento + secção */
        showPopup('popup-success', favorable ? 'Parecer favorável registado. O pedido segue para o Comando.' : 'Parecer desfavorável registado. O pedido segue para o Comando.');
      } catch (err) {
        console.error('Parecer do chefe de secção:', err);
        showPopup('popup-danger', err.message || String(err));
      }
    }
    /* ====== UPDATE VACATIONS STATE ====== */
    async function updateVacatState(id, newState, year, month) {
      try {
        const badge = document.getElementById(`badge-${id}`);
        const oldState = badge ? badge.textContent.trim() : "";
        if (oldState === newState) return;
        const respPed = await fetch(`${SUPABASE_URL}/rest/v1/ped_vacat?id=eq.${id}`, {
          headers: getSupabaseHeaders()
        });
        const [request] = await respPed.json();
        const res = await fetch(`${SUPABASE_URL}/rest/v1/ped_vacat?id=eq.${id}`, {
          method: 'PATCH',
          headers: getSupabaseHeaders(),
          body: JSON.stringify({ state: newState })
        });
        if (res.ok) {
          if (newState === 'Aprovadas') {
            await deleteDaysOnVacation(request);
            await recordDaysOnVacation(request);
          } else if (oldState === 'Aprovadas' && newState !== 'Aprovadas') {
            await deleteDaysOnVacation(request);
          }
          const MONTH_NAMES_PT_VACT = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
          const monthName = MONTH_NAMES_PT_VACT[parseInt(month) - 1] || month;
          const msgNotif = newState === 'Aprovadas'
            ? `As tuas férias de voluntariado para ${monthName} de ${year} foram aprovadas! ✅` 
            : newState === 'Recusadas'
            ? `As tuas férias de voluntariado para ${monthName} de ${year} foram recusadas. ❌`
            : `O teu pedido de férias de voluntariado para ${monthName} de ${year} foi colocado como: ${newState}.`;
          await fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {
            method: 'POST',
            headers: getSupabaseHeaders(),
            body: JSON.stringify({n_int: request.n_int, corp_oper_nr: request.corp_oper_nr, title: "Gestão de Férias", message: msgNotif, is_read: false, created_at: new Date().toISOString()})
          });
          try {
            fetch('https://cb-360-app.vercel.app/api/sendPush', {
              method: 'POST',
              headers: cb360PushHeaders(),
              body: JSON.stringify({recipient_nint: Number(request.n_int), tipo: 'aviso', pagina: 'SolVacat', sender_name: "Gestão de Férias", message_text: msgNotif})
            }).catch(e => console.error('Erro Push:', e));   /* não espera pelo envio */
          } catch (e) {
            console.error("Erro no Push de férias:", e);
          }
          if (newState === 'Aprovadas' || newState === 'Recusadas') {
            /* email: elemento, CC secção + chefe · e o(s) chefe(s) da secção recebem também aviso (sino) + push (SQL 63) */
            cb360VacatMail(id, 'decisao', SUPABASE_URL, getSupabaseHeaders(), cb360PushHeaders(), d => {
              const q = d.req || {}, who = q.abv_name || q.full_name || `Nº ${q.n_int}`;
              const msgChief = `O Comando ${newState === 'Aprovadas' ? 'aprovou' : 'recusou'} as férias de voluntariado de ${who} (${monthName} de ${year}).`;
              (d.chief_nints || []).forEach(cn => {
                fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {
                  method: 'POST', headers: getSupabaseHeaders(),
                  body: JSON.stringify({n_int: cn, corp_oper_nr: request.corp_oper_nr, title: "Gestão de Férias", message: msgChief, is_read: false, created_at: new Date().toISOString()})
                }).catch(e => console.warn('Aviso ao chefe:', e));
                fetch('https://cb-360-app.vercel.app/api/sendPush', {
                  method: 'POST', headers: cb360PushHeaders(),
                  body: JSON.stringify({recipient_nint: Number(cn), tipo: 'aviso', pagina: 'VacatParecer', sender_name: "Gestão de Férias", message_text: msgChief})
                }).catch(e => console.warn('Push ao chefe:', e));
              });
            });
          }
          if (badge) {
            const cls = getVacatiosStatusClass(newState);
            badge.textContent = newState;
            badge.setAttribute('style', badgeStyle(cls));
          }
          if (oldState === "Em Aprovação") {
            const counterSpan = document.getElementById(`pending-count-${year}-${month}`);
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
        console.error("Erro no fluxo updateVacatState:", err);
        showPopup('popup-danger', "Erro ao processar alteração: " + (err.message || err));
      }
    }
    /* ========== SAVE VACATIONS ========== */
    async function recordDaysOnVacation(request) {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      const respElem = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?n_int=eq.${request.n_int}&corp_oper_nr=eq.${corp_oper_nr}`, {
        headers: getSupabaseHeaders()
      });
      if (!respElem.ok) throw new Error("Erro ao ler o elemento.");
      const [elem] = await respElem.json();
      if (!elem) throw new Error("Elemento não encontrado.");
      const listaDias = request.day.split(',').map(d => d.trim());    
      const promises = listaDias.map(dia => fetch(`${SUPABASE_URL}/rest/v1/reg_serv`, {
          method: 'POST',
          headers: getSupabaseHeaders(),
          body: JSON.stringify({n_int: request.n_int, section: elem.section, abv_name: elem.abv_name, year: request.year, month: request.month, day: parseInt(dia), value: "FE", corp_oper_nr: corp_oper_nr})
        })
      );
      const responses = await Promise.all(promises);
      await opsCheckResponses(responses, "Erro ao gravar os dias de férias na escala");
    }    
    /* ========= DELETE VACATIONS ========= */
    async function deleteDaysOnVacation(request) {
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      const query = `n_int=eq.${request.n_int}&year=eq.${request.year}&month=eq.${request.month}&value=eq.FE&corp_oper_nr=eq.${corp_oper_nr}`;      
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reg_serv?${query}`, {
        method: 'DELETE',
        headers: getSupabaseHeaders()
      });
      await opsCheckResponses(res, "Erro ao apagar os dias de férias da escala");
    }
    function formatDaysGrouped(daysString) {
      const days = daysString.split(',').map(Number).sort((a, b) => a - b);
      let groups = [], start = days[0], end = start;
      for (let i = 1; i <= days.length; i++) {
        if (days[i] === end + 1) { end = days[i]; } 
        else {
          groups.push(start === end ? String(start).padStart(2,'0') : `${String(start).padStart(2,'0')} a ${String(end).padStart(2,'0')}`);
          start = days[i]; end = start;
        }
      }
      return groups.join(', ');
    }
    function getVacatiosStatusClass(state) {
      const s = state ? state.trim() : '';      
      if (s === 'Aprovadas' || s === 'Aprovado') return 'bg-approved';
      if (s === 'Recusadas' || s === 'Não Aprovado' || s === 'Rejeitado') return 'bg-rejected';
      return 'bg-pending';
    }
    function badgeStyle(cls) {
      if (cls === 'bg-approved') {
        return 'background: #2e7d32; color:#fff; padding: 3px 6px;border-radius: 50px;';
      }
      if (cls === 'bg-rejected') {
        return 'background: #e53935; color:#fff; padding: 3px 6px;border-radius: 50px;';
      }
      return 'background: #f39c12; color:#fff; padding: 3px 6px;border-radius: 50px;';
    }
    /* =======================================
    PEDIDOS DE FARDAMENTO
    (colar no fomioprogramatics, a seguir à secção VACATIONS)
    Pedidos: tabela uniform_orders (feitos na Mobile, página SolFardam)
    Artigos: tabela uniform_items (lista que a Mobile mostra)
    ======================================= */
    let unifOrdersCache = [];
    let unifElemMap = {};
    let unifItemsCache = [];
    const UNIF_TH = 'padding: 6px 5px; border: 1px solid #dee2e6; text-align: center; font-size: 12px; color: #333;';
    function unifEsc(v) {
      return String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    }
    function unifCorp() {
      const c = sessionStorage.getItem('currentCorpOperNr');
      return c ? c.padStart(4, "0") : null;
    }
    function unifFmtDate(iso) {
      if (!iso) return "";
      const d = new Date(iso);
      return d.toLocaleDateString('pt-PT', {day: '2-digit', month: '2-digit', year: 'numeric'}) + ' ' +
             d.toLocaleTimeString('pt-PT', {hour: '2-digit', minute: '2-digit'});
    }
    function unifBadge(state) {
      const c = {"Em Aprovação": ['#fff3e0', '#ef6c00'], "Aprovado": ['#e3f2fd', '#1565c0'], "Entregue": ['#e8f5e9', '#2e7d32'], "Rejeitado": ['#fdecea', '#c62828']}[state] || ['#eceff1', '#455a64'];
      return `<span class="ufx-st" style="background:${c[0]}; color:${c[1]};">${unifEsc(state)}</span>`;
    }
    /* espera que a página acabe de abrir (o clearFormFields da página corre no frame seguinte e limpava as linhas já desenhadas) */
    const unifAfterOpen = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
    /* contadores do topo dos pedidos */
    function unifKpis() {
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      const d30 = Date.now() - 30 * 864e5, recent = o => new Date(o.delivery_date || o.approved_date || o.order_date).getTime() >= d30;
      set('ufxKApr', unifOrdersCache.filter(o => o.status === 'Em Aprovação').length);
      set('ufxKEnt', unifOrdersCache.filter(o => o.status === 'Aprovado').length);
      set('ufxKDone', unifOrdersCache.filter(o => o.status === 'Entregue' && recent(o)).length);
      set('ufxKRej', unifOrdersCache.filter(o => o.status === 'Rejeitado' && recent(o)).length);
    }
    document.addEventListener('click', async function(e) {
      const btn = e.target.closest('.sidebar-sub-submenu-button');
      if (!btn) return;
      const page = btn.getAttribute('data-page');
      if (page === 'page-uniform-orders') await unifLoadOrders();
      if (page === 'page-uniform-items') await unifLoadItems();
    });
    /* ========== PEDIDOS: CARREGAR ========== */
    async function unifLoadOrders() {
      const tbody = document.getElementById('unifOrdersBody');
      const corp = unifCorp();
      if (!tbody || !corp) return;
      tbody.innerHTML = `<tr><td colspan="6" class="ufx-empty">A carregar pedidos...</td></tr>`;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/uniform_orders?select=id,n_int,items,notes,status,order_date,approved_date,delivery_date,delivery_n_int&corp_oper_nr=eq.${corp}&order=order_date.desc&limit=500`, {
          headers: getSupabaseHeaders()
        });
        if (!res.ok) throw new Error(await res.text());
        unifOrdersCache = await res.json();
        await unifAfterOpen();
        const nInts = [...new Set(unifOrdersCache.flatMap(o => [o.n_int, o.delivery_n_int]).filter(v => v !== null && v !== undefined && v !== ""))];
        unifElemMap = {};
        if (nInts.length) {
          const rElems = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?corp_oper_nr=eq.${corp}&n_int=in.(${nInts.join(',')})&select=n_int,full_name,abv_name,patent`, {
            headers: getSupabaseHeaders()
          });
          if (rElems.ok) (await rElems.json()).forEach(e => unifElemMap[String(e.n_int)] = e);
        }
        unifRenderOrders();
        unifKpis();
      } catch (err) {
        console.error("Erro ao carregar pedidos de fardamento:", err);
        tbody.innerHTML = `<tr><td colspan="6" class="ufx-empty" style="color:#c62828 !important;">Erro ao carregar os pedidos.</td></tr>`;
      }
    }
    /* ========== PEDIDOS: DESENHAR (com filtro) ========== */
    function unifRenderOrders() {
      const tbody = document.getElementById('unifOrdersBody');
      if (!tbody) return;
      const filter = document.getElementById('unifStateFilter')?.value || 'pendentes';
      const search = (document.getElementById('unifSearch')?.value || '').trim().toLowerCase();
      const rows = unifOrdersCache.filter(o => {
        if (filter === 'pendentes' && !['Em Aprovação', 'Aprovado'].includes(o.status)) return false;
        if (!['pendentes', 'todos'].includes(filter) && o.status !== filter) return false;
        if (search) {
          const el = unifElemMap[String(o.n_int)] || {};
          if (!String(o.n_int).includes(search) && !String(el.full_name || '').toLowerCase().includes(search)) return false;
        }
        return true;
      });
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="ufx-empty">Sem pedidos para mostrar.</td></tr>`;
        return;
      }
      tbody.innerHTML = rows.map(o => {
        const el = unifElemMap[String(o.n_int)] || {};
        const items = (o.items || []).map(i =>
          `<div>${unifEsc(i.quantity)}x <b>${unifEsc(i.articleLabel || i.article)}</b>${i.size && i.size !== 'N/A' ? ' · Tam. ' + unifEsc(i.size) : ''}${i.brand && i.brand !== 'Não Aplicável' ? ' · ' + unifEsc(i.brand) : ''}</div>`
        ).join('');
        const notes = o.notes ? `<div style="color:#8a949e; font-style:italic; margin-top:3px;">"${unifEsc(o.notes)}"</div>` : '';
        const meta = [];
        if (o.approved_date) meta.push(`Aprovado ${unifFmtDate(o.approved_date)}`);
        if (o.delivery_date) {
          const who = unifElemMap[String(o.delivery_n_int)];
          meta.push(`Entregue ${unifFmtDate(o.delivery_date)}${o.delivery_n_int ? ' por ' + unifEsc(who?.abv_name || who?.full_name || 'Nº ' + o.delivery_n_int) : ''}`);
        }
        let actions = '—';
        if (o.status === 'Em Aprovação') {
          actions = `<button title="Aprovar" onclick="unifSetState(${o.id}, 'Aprovado')" class="ufx-btn ufx-ok"><i class="fa-solid fa-check"></i> Aprovar</button>
                     <button title="Rejeitar" onclick="unifSetState(${o.id}, 'Rejeitado')" class="ufx-btn ufx-del"><i class="fa-solid fa-xmark"></i> Rejeitar</button>`;
        } else if (o.status === 'Aprovado') {
          actions = `<button title="Marcar como entregue" onclick="unifSetState(${o.id}, 'Entregue')" class="ufx-btn ufx-go"><i class="fa-solid fa-box"></i> Entregue</button>
                     <button title="Rejeitar" onclick="unifSetState(${o.id}, 'Rejeitado')" class="ufx-btn ufx-del"><i class="fa-solid fa-xmark"></i> Rejeitar</button>`;
        }
        return `
          <tr>
            <td>${unifFmtDate(o.order_date)}</td>
            <td><b>${unifEsc(o.n_int)}</b></td>
            <td>${el.patent ? `<span style="color:#8a949e;">${unifEsc(el.patent)}</span> ` : ''}${unifEsc(el.full_name || '')}</td>
            <td>${items}${notes}</td>
            <td>${unifBadge(o.status)}${meta.length ? `<div class="ufx-meta">${meta.join('<br>')}</div>` : ''}</td>
            <td><div class="ufx-acts">${actions}</div></td>
          </tr>`;
      }).join('');
    }
    /* ========== PEDIDOS: MUDAR ESTADO ========== */
    async function unifSetState(id, newState) {
      const order = unifOrdersCache.find(o => o.id === id);
      if (!order || order.status === newState) return;
      const now = new Date().toISOString();
      const patch = {status: newState};
      if (newState === 'Aprovado') patch.approved_date = now;
      if (newState === 'Entregue') {
        patch.delivery_date = now;
        patch.delivery_n_int = sessionStorage.getItem('currentNInt') || null;
        if (!order.approved_date) patch.approved_date = now;
      }
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/uniform_orders?id=eq.${id}`, {
          method: 'PATCH',
          headers: {...getSupabaseHeaders(), 'Prefer': 'return=representation'},
          body: JSON.stringify(patch)
        });
        if (!res.ok) throw new Error(await res.text());
        const [updated] = await res.json();
        if (!updated) throw new Error("Sem permissão para alterar este pedido.");
        Object.assign(order, updated);
        unifRenderOrders();
        unifKpis();
        const msg = newState === 'Aprovado' ? 'O teu pedido de fardamento foi aprovado! ✅'
                  : newState === 'Entregue' ? 'O teu pedido de fardamento foi marcado como entregue. 📦'
                  : 'O teu pedido de fardamento foi rejeitado. ❌';
        fetch(`${SUPABASE_URL}/rest/v1/user_notifications`, {
          method: 'POST',
          headers: getSupabaseHeaders(),
          body: JSON.stringify({n_int: order.n_int, corp_oper_nr: unifCorp(), title: "Pedidos de Fardamento", message: msg, is_read: false, created_at: now})
        }).catch(e => console.error('Erro notificação:', e));
        fetch('https://cb-360-app.vercel.app/api/sendPush', {
          method: 'POST',
          headers: cb360PushHeaders(),
          body: JSON.stringify({recipient_nint: Number(order.n_int), tipo: 'aviso', pagina: 'SolFardam', sender_name: "Pedidos de Fardamento", message_text: msg})
        }).catch(e => console.error('Erro Push:', e));   /* não espera pelo envio */
        showPopup('popup-success', `Pedido marcado como ${newState}.`);
      } catch (err) {
        console.error("Erro ao mudar estado do pedido:", err);
        showPopup('popup-danger', "Erro ao alterar o pedido: " + (err.message || err));
      }
    }
    /* ========== ARTIGOS: CARREGAR ========== */
    async function unifLoadItems() {
      const tbody = document.getElementById('unifItemsBody');
      const corp = unifCorp();
      if (!tbody || !corp) return;
      tbody.innerHTML = `<tr><td colspan="6" class="ufx-empty">A carregar artigos...</td></tr>`;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/uniform_items?select=id,code,label,size_type,brand,sort_order,active&corp_oper_nr=eq.${corp}&order=sort_order.asc,label.asc`, {
          headers: getSupabaseHeaders()
        });
        if (!res.ok) throw new Error(await res.text());
        unifItemsCache = await res.json();
        await unifAfterOpen();
        unifRenderItems();
      } catch (err) {
        console.error("Erro ao carregar artigos:", err);
        tbody.innerHTML = `<tr><td colspan="6" class="ufx-empty" style="color:#c62828 !important;">Erro ao carregar os artigos.</td></tr>`;
      }
    }
    function unifItemRowHTML(it) {
      const key = it.id;
      const sizeSel = v => `<select id="unifSize_${key}" class="ufx-in">
          <option value="" ${!v ? 'selected' : ''}>Sem tamanho</option>
          <option value="letter" ${v === 'letter' ? 'selected' : ''}>Letra (S, M, L…)</option>
          <option value="numeric" ${v === 'numeric' ? 'selected' : ''}>Número</option>
        </select>`;
      return `
        <tr class="${it.active ? '' : 'ufx-off'}">
          <td><input type="number" id="unifOrder_${key}" value="${it.sort_order ?? 0}" class="ufx-in ufx-c"></td>
          <td><input type="text" id="unifLabel_${key}" value="${unifEsc(it.label)}" maxlength="80" class="ufx-in"></td>
          <td>${sizeSel(it.size_type)}</td>
          <td><input type="text" id="unifBrand_${key}" value="${unifEsc(it.brand || '')}" placeholder="Não Aplicável" maxlength="60" class="ufx-in"></td>
          <td><label class="ufx-sw" title="Ativo na Mobile"><input type="checkbox" id="unifActive_${key}" ${it.active ? 'checked' : ''}><span></span></label></td>
          <td><button onclick="unifSaveItem(${it.id})" class="ufx-btn ufx-save">Guardar</button></td>
        </tr>`;
    }
    function unifRenderItems() {
      const tbody = document.getElementById('unifItemsBody');
      if (!tbody) return;
      /* linha "novo artigo" (caixa 1): limpa e sugere a ordem seguinte */
      const nextOrder = unifItemsCache.reduce((m, x) => Math.max(m, x.sort_order || 0), 0) + 1;
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      set('unifOrder_new', nextOrder); set('unifLabel_new', ''); set('unifSize_new', ''); set('unifBrand_new', '');
      const cnt = document.getElementById('ufxItemsCount');
      if (cnt) cnt.textContent = `(${unifItemsCache.filter(x => x.active).length} ativos de ${unifItemsCache.length})`;
      tbody.innerHTML = unifItemsCache.length ? unifItemsCache.map(unifItemRowHTML).join('') : '<tr><td colspan="6" class="ufx-empty">Ainda não há artigos. Crie o primeiro na caixa de cima.</td></tr>';
    }
    /* ========== ARTIGOS: GRAVAR (novo ou existente) ========== */
    function unifMakeCode(label) {
      let base = label.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40) || 'artigo';
      let code = base, n = 2;
      while (unifItemsCache.some(x => x.code === code)) code = `${base}_${n++}`;
      return code;
    }
    async function unifSaveItem(id) {
      const key = id === null ? 'new' : id;
      const label = (document.getElementById(`unifLabel_${key}`)?.value || '').trim();
      const sizeType = document.getElementById(`unifSize_${key}`)?.value || null;
      const brand = (document.getElementById(`unifBrand_${key}`)?.value || '').trim() || null;
      const sortOrder = parseInt(document.getElementById(`unifOrder_${key}`)?.value, 10) || 0;
      if (!label) return showPopup('popup-danger', "Indique o nome do artigo.");
      const dup = unifItemsCache.find(x => x.id !== id && x.label.trim().toLowerCase() === label.toLowerCase());
      if (dup) return showPopup('popup-danger', `Já existe um artigo com o nome "${dup.label}".`);
      const body = {label, size_type: sizeType || null, brand, sort_order: sortOrder};
      try {
        let res;
        if (id === null) {
          body.corp_oper_nr = unifCorp();
          body.code = unifMakeCode(label);
          body.active = true;
          res = await fetch(`${SUPABASE_URL}/rest/v1/uniform_items`, {
            method: 'POST',
            headers: {...getSupabaseHeaders(), 'Prefer': 'return=representation'},
            body: JSON.stringify(body)
          });
        } else {
          body.active = !!document.getElementById(`unifActive_${key}`)?.checked;
          res = await fetch(`${SUPABASE_URL}/rest/v1/uniform_items?id=eq.${id}`, {
            method: 'PATCH',
            headers: {...getSupabaseHeaders(), 'Prefer': 'return=representation'},
            body: JSON.stringify(body)
          });
        }
        if (!res.ok) throw new Error(await res.text());
        const [saved] = await res.json();
        if (!saved) throw new Error("Sem permissão para gravar artigos.");
        showPopup('popup-success', id === null ? "Artigo adicionado." : "Artigo guardado.");
        await unifLoadItems();
      } catch (err) {
        console.error("Erro ao gravar artigo:", err);
        showPopup('popup-danger', "Erro ao gravar o artigo: " + (err.message || err));
      }
    }
    /* =======================================
    SERVIÇOS VOLUNTARIADO
    ======================================= */
    /* ============= ESTILO (layout novo) ============= */
    (function vsxInjectCss() {
      const old = document.getElementById('vsx-css'); if (old) old.remove();
      const st = document.createElement('style');
      st.id = 'vsx-css';
      st.textContent = `
      .vsx-reg {display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 14px 16px; align-items: stretch;}
      .vsx-col {display: contents;}
      .vsx-col > .vsx-box:first-child {grid-column: 1 / -1;}
      .vsx-box {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); padding: 14px 16px 16px;}
      .vsx-box-h {display: flex; align-items: center; gap: 9px; font-size: 13px; font-weight: 700; color: #2c3e50; margin-bottom: 12px; text-transform: uppercase; letter-spacing: .4px;}
      .vsx-box-h i {color: #c62828;}
      .vsx-out-h {margin: 18px 0 10px;}
      .vsx-n {width: 22px; height: 22px; border-radius: 50%; background: #c62828; color: #fff; font-size: 11.5px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;}
      .vsx-grid {display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px;}
      .vsx-grid4 {grid-template-columns: repeat(4, minmax(0, 1fr));}
      .vsx-span2 {grid-column: span 2;} .vsx-span3 {grid-column: span 3;} .vsx-span4 {grid-column: span 4;}
      .vsx-f {display: flex; flex-direction: column; gap: 5px; min-width: 0;}
      .vsx-f label {font-size: 11px; font-weight: 700; color: #6c757d; text-transform: uppercase; letter-spacing: .3px; margin: 0;}
      .vsx-in {width: 100% !important; height: 38px !important; border: 1px solid #dee2e6 !important; border-radius: 8px !important; padding: 0 11px !important; font-size: 13px !important; color: #2c3e50; background: #fff; box-sizing: border-box; font-family: inherit;}
      .vsx-in:focus {outline: none; border-color: #c62828 !important; box-shadow: 0 0 0 3px rgba(198,40,40,.12);}
      .vsx-in.vsx-c {text-align: center;}
      .vsx-in.vsx-ro, .vsx-in[readonly] {background: #f6f7f9; color: #45556a; font-weight: 600;}
      .vsx-in:disabled {background: #f3f4f6; opacity: 1 !important; color: #b0b7bf; cursor: not-allowed;}
      .vsx-eur {position: relative;}
      .vsx-eur .vsx-in {padding-right: 26px !important; text-align: right;}
      .vsx-eur::after {content: '€'; position: absolute; right: 10px; top: 50%; transform: translateY(-50%); font-size: 12px; font-weight: 700; color: #8a949e; pointer-events: none;}
      .vsx-local {display: flex; gap: 10px;}
      .vsx-hint {justify-content: flex-end; font-size: 11.5px; color: #8a949e; padding-bottom: 10px;}
      .vsx-groups {display: flex; flex-direction: column; gap: 12px;}
      .vsx-group {border: 1px solid #eef0f3; border-radius: 10px; padding: 12px 14px; background: #fcfcfd; transition: opacity .2s, filter .2s;}
      .vsx-group.off {opacity: .45; filter: grayscale(.6);}
      .vsx-group-h {display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; color: #45556a; margin-bottom: 10px;}
      .vsx-group-h i {color: #c62828; width: 16px; text-align: center;}
      .vsx-side {position: sticky; top: 10px;}
      .vsx-elem {display: grid; grid-template-columns: 70px 1fr; gap: 8px;}
      .vsx-in.vsx-nint {text-align: center; font-weight: 700; font-size: 15px !important;}
      .vsx-total {margin-top: 16px; border-radius: 12px; padding: 14px 16px; background: #f6f7f9; border: 1px dashed #d5dbe1; transition: all .2s;}
      .vsx-total span {font-size: 11px; font-weight: 700; color: #6c757d; text-transform: uppercase; letter-spacing: .4px;}
      .vsx-total-v {display: flex; align-items: baseline; gap: 6px; margin-top: 4px;}
      .vsx-total-v input {border: 0 !important; background: transparent !important; width: 100% !important; font-size: 34px !important; font-weight: 800; color: #b0b7bf; padding: 0 !important; height: auto !important; box-shadow: none !important; font-family: inherit;}
      .vsx-total-v b {font-size: 20px; color: #b0b7bf;}
      .vsx-total.on {background: linear-gradient(135deg, #e8f5e9, #f4fbf4); border: 1px solid #a5d6a7;}
      .vsx-total.on input, .vsx-total.on b {color: #1b5e20;}
      .vsx-steps {margin: 14px 0 0; padding: 0 0 0 18px; font-size: 11.5px; color: #8a949e; line-height: 1.7;}
      .vsx-vals {display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px;}
      .vsx-filters {display: flex; flex-wrap: wrap; gap: 10px; padding: 12px 14px; background: #fafbfc; border: 1px solid #eef0f3; border-radius: 12px; margin-bottom: 14px;}
      .vsx-filters .vsx-f {flex: 1 1 140px;}
      .vsx-filters .vsx-in {height: 34px !important;}
      /* tabelas */
      .vsx-tw {max-height: 460px; overflow: auto; border: 1px solid #e9ecef; border-radius: 12px; background: #fff; scrollbar-width: thin; scrollbar-color: #cfd4da transparent; position: relative; isolation: isolate;}
      .vsx-tw::-webkit-scrollbar {width: 6px; height: 6px;}
      .vsx-tw::-webkit-scrollbar-thumb {background: #cfd4da; border-radius: 10px;}
      .vsx-t {width: 100%; border-collapse: separate; border-spacing: 0; font-size: 12.5px; color: #2c3e50;}
      .vsx-t thead th {position: sticky; top: 0; z-index: 2; background: #f6f7f9; color: #6c757d; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; padding: 10px; text-align: left; border-bottom: 1px solid #e9ecef; white-space: nowrap;}
      .vsx-t tbody td {padding: 9px 10px; border-bottom: 1px solid #f1f3f5; vertical-align: middle;}
      .vsx-t tbody tr:hover td {background: #fafbfc;}
      .vsx-t .r {text-align: right; white-space: nowrap;} .vsx-t .c {text-align: center;}
      .vsx-t .muted {color: #b0b7bf;}
      .vsx-date b {display: block; font-size: 13px;} .vsx-date small {color: #8a949e; font-size: 11px;}
      .vsx-type {display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 10.5px; font-weight: 700; letter-spacing: .3px; background: #eef2f7; color: #45556a; white-space: nowrap;}
      .vsx-type.t-transp {background: #e3f2fd; color: #1565c0;} .vsx-type.t-prev {background: #fff3e0; color: #e65100;}
      .vsx-type.t-inem {background: #fdecea; color: #c62828;} .vsx-type.t-eip {background: #ede7f6; color: #5e35b1;}
      .vsx-loc {display: block; font-size: 11.5px; color: #8a949e; margin-top: 3px;}
      .vsx-calc {font-size: 11.5px; color: #6c757d; white-space: nowrap;} .vsx-calc b {color: #2c3e50;}
      .vsx-who b {display: block;} .vsx-who small {color: #8a949e; font-size: 11px;}
      .vsx-amount {font-weight: 800; font-size: 13.5px; color: #1b5e20; white-space: nowrap; text-align: right;}
      .vsx-act {white-space: nowrap; text-align: center;}
      .vsx-ib {border: 1px solid #dee2e6; background: #fff; width: 30px; height: 28px; border-radius: 7px; cursor: pointer; color: #45556a; font-size: 12px;}
      .vsx-ib:hover {border-color: #2c3e50; color: #2c3e50;}
      .vsx-ib.del {color: #c62828; border-color: #f1c0c0; background: #fff5f5;}
      .vsx-ib.del:hover {background: #ffe9e9;}
      .vsx-ib + .vsx-ib {margin-left: 5px;}
      .vsx-empty {padding: 36px 16px !important; text-align: center; color: #8a949e;}
      /* resumo */
      .vsx-sum {display: flex; flex-wrap: wrap; align-items: stretch; gap: 12px; width: 100%; margin-top: 14px;}
      .vsx-kpi {flex: 0 0 auto; min-width: 170px; background: #fff; border: 1px solid #e9ecef; border-left: 4px solid var(--c); border-radius: 10px; padding: 10px 14px; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
      .vsx-kpi small {display: block; font-size: 10.5px; font-weight: 700; color: #6c757d; text-transform: uppercase; letter-spacing: .4px;}
      .vsx-kpi b {display: block; font-size: 22px; color: #1f2d3a; margin-top: 2px;}
      .vsx-sum-r {margin-left: auto; display: flex; flex-direction: column; align-items: flex-end; justify-content: center; gap: 8px;}
      .vsx-upd {font-size: 11px; color: #6c757d;} .vsx-upd b {color: #2c3e50;} .vsx-upd .by {color: #c62828;}
      #validation-card.vsx-valid {margin: 0 !important; border: 1px solid #e9ecef; border-radius: 10px; overflow: hidden; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.05);}
      #validation-card .major-card-header {padding: 6px 12px !important; font-size: 11px !important; border-radius: 0 !important;}
      .vsx-valid-b {display: flex; align-items: center; gap: 12px; padding: 9px 12px;}
      .vsx-valid-b label {display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; margin: 0;}
      .vsx-valid-b input {width: 16px; height: 16px; cursor: pointer; margin: 0;}
      .vsx-valid-b .ok {color: #2e7d32;} .vsx-valid-b .ko {color: #c62828;}
      .vsx-btn {border: 0; border-radius: 8px; height: 34px; padding: 0 16px; font-weight: 700; font-size: 12.5px; cursor: pointer; color: #fff; display: inline-flex; align-items: center; gap: 8px;}
      .vsx-btn.blue {background: #2c3e50;} .vsx-btn.blue:hover {background: #1f2d3a;}
      .vsx-btn.green {background: #2e7d32;} .vsx-btn.green:hover {background: #1b5e20;}
      .vsx-btn:disabled {opacity: .55; cursor: not-allowed;}
      @media (max-width: 1150px) {.vsx-reg {grid-template-columns: 1fr;} .vsx-side {position: static;} .vsx-vals {grid-template-columns: 1fr;}}
      `;
      document.head.appendChild(st);
    })();
    function vsxRefreshGroups() {
      document.querySelectorAll('[data-vsx-group]').forEach(g => {
        const inputs = [...g.querySelectorAll('input')];
        g.classList.toggle('off', inputs.length > 0 && inputs.every(i => i.disabled));
      });
    }
    function vsxTypeClass(t) {
      const n = (t || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      if (n.includes('transporte')) return 't-transp';
      if (n.includes('prevenc')) return 't-prev';
      if (n.includes('inem')) return 't-inem';
      if (n.includes('eip')) return 't-eip';
      return '';
    }
    function vsxEsc(v) {return String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));}
    /* ============= INSERÇÃO ============= */
    let vsValuesCache = [];
    async function loadVsValuesCache() {
      const corpOperNr = sessionStorage.getItem('currentCorpOperNr');
      if (!corpOperNr) return;
      try {
        const url = `${SUPABASE_URL}/rest/v1/reg_volunteer_services_values?corp_oper_nr=eq.${corpOperNr}&select=*`;
        const response = await fetch(url, {
          method: 'GET',
          headers: getSupabaseHeaders()
        });
        if (!response.ok) return;
        vsValuesCache = await response.json();
        populateVsTypeSelect();
        populateVsLocalSelect();
      } catch (err) {
        console.error('Erro ao carregar valores:', err);
      }
    }
    const transportFields = ['vsValue', 'vsQtdSick', 'vsSickValue', 'vsWaitHrs', 'vsWaitHrsValue'];
    const transportValueOnly = ['vsValue'];
    const transportExtraFields = ['vsQtdSick', 'vsSickValue', 'vsWaitHrs', 'vsWaitHrsValue'];
    const prevFields = ['vsPrevValueHour', 'vsQtdPrevHours', 'vsPrevValue'];
    function setFieldsState(fieldIds, disabled) {
      fieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.disabled = disabled;
        el.style.opacity = '';
        el.style.pointerEvents = disabled ? 'none' : '';
        if (disabled) el.value = '';
      });
    }
    function clearFields(fieldIds) {
      fieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = '';
      });
    }
    const typeChangeClearFields = ['vsLocal', 'vsValue', 'vsQtdSick', 'vsSickValue', 'vsWaitHrs', 'vsWaitHrsValue', 'vsPrevValueHour', 'vsQtdPrevHours', 'vsPrevValue', 'vsElementValue', 'vsElementNInt', 'vsElementName'];
    function handleVsTypeChange() {
      clearFields(typeChangeClearFields);
      const typeValue = document.getElementById('vsType').value;
      const typeNormalized = normalizeText(typeValue);
      const containerLocal = document.getElementById('container-vsLocal');
      const localSelect = document.getElementById('vsLocal');
      const localText = document.getElementById('vsLocalText');
      if (containerLocal) {
        if (typeNormalized === 'transporte de doentes') {
          containerLocal.style.display = '';
          localSelect.style.display = 'block';
          localText.style.display = 'none';
          localText.value = '';
        }
        else if (typeNormalized === 'prevencao' || typeNormalized === 'outro') {
          containerLocal.style.display = '';
          localSelect.style.display = 'none';
          localText.style.display = 'block';
          localSelect.value = ''; 
        }
        else {
          containerLocal.style.display = 'none';
          localSelect.value = '';
          localText.value = '';
        }
      }
      switch (typeValue) {
        case 'PREVENÇÃO':
        case 'OUTRO':
          setFieldsState(transportFields, true);
          setFieldsState(prevFields, false);
          break;
        case 'TRANSPORTE DE DOENTES':
          setFieldsState(transportFields, false);
          setFieldsState(prevFields, true);
          break;
        case 'SERVIÇO GERAL':
        case 'CENTRAL':
        case 'EIP':
        case 'INEM':
        case 'REMOÇÃO DE CADÁVER':
          setFieldsState(transportValueOnly, false);
          setFieldsState(transportExtraFields, true);
          setFieldsState(prevFields, true);
          break;
        default:
          setFieldsState(transportFields, true);
          setFieldsState(prevFields, true);
          break;
      }
      vsxRefreshGroups();
      calculateGlobalTotal();
    }
    function normalizeText(text) {
      return (text || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }
    function applyRules() {
      const typeRaw = document.getElementById('vsType').value;
      const type = normalizeText(typeRaw);
      const localRaw = document.getElementById('vsLocal').value;
      const local = normalizeText(localRaw);
      const vsValue = document.getElementById('vsValue');
      const vsPrevValueHour = document.getElementById('vsPrevValueHour');
      const containerOtherLocal = document.getElementById('container-vsOtherLocal');
      const vsOtherLocal = document.getElementById('vsOtherLocal');
      vsValue.value = '';
      vsPrevValueHour.value = '';
      containerOtherLocal.style.display = 'none';
      vsOtherLocal.value = '';
      if (type === 'transporte de doentes') {
        if (localRaw === 'Outro') {
          containerOtherLocal.style.display = 'flex';
        } else {
          const match = vsValuesCache.find(item => item.type === 'TRANSPORTE DE DOENTES' && normalizeText(item.desteny) === local);
          if (match) {
            vsValue.value = match.value || '';
            document.getElementById('vsQtdSick')._extraSickRate = parseFloat(match.extra_sick) || 0;
            document.getElementById('vsWaitHrs')._extraHourRate = parseFloat(match.extra_hour) || 0;
          }
        }
      }
      else if (type === 'prevencao') {
        const match = vsValuesCache.find(item => normalizeText(item.type) === 'prevencao');
        if (match) vsPrevValueHour.value = match.value || '';
      }
      else if (type !== '') {
        const match = vsValuesCache.find(item => normalizeText(item.type) === type);
        if (match) vsValue.value = match.value || '';
      }
      calculateGlobalTotal();
    }
    function populateVsTypeSelect() {
      const vsType = document.getElementById('vsType');
      if (!vsType) return;
      const allTypes = [...new Set(vsValuesCache.map(item => item.type).filter(Boolean))].sort();
      vsType.innerHTML = `
        <option value="">Selecione...</option>
        ${allTypes.map(t => `<option value="${t}">${t}</option>`).join('')}
      `;
    }
    function populateVsLocalSelect() {
      const vsLocal = document.getElementById('vsLocal');
      if (!vsLocal) return;
      const destinos = vsValuesCache
      .filter(item => item.type === 'TRANSPORTE DE DOENTES' && item.desteny && item.desteny.trim() !== '-')
      .map(item => item.desteny);
      const uniqueDestinos = [...new Set(destinos)].sort();
      vsLocal.innerHTML = `
        <option value="">Selecione...</option>
        ${uniqueDestinos.map(d => `<option value="${d}">${d}</option>`).join('')}
      `;
    }
    function calculateSickValue() {
      const qtd = parseFloat(document.getElementById('vsQtdSick').value) || 0;
      const rate = document.getElementById('vsQtdSick')._extraSickRate || 5;
      document.getElementById('vsSickValue').value = qtd * rate;
      calculateGlobalTotal();
    }
    function calculateWaitHrsValue() {
      const hrs = parseFloat(document.getElementById('vsWaitHrs').value) || 0;
      const rate = document.getElementById('vsWaitHrs')._extraHourRate || 3;
      document.getElementById('vsWaitHrsValue').value = hrs * rate;
      calculateGlobalTotal();
    }
    function calculatePrevValue() {
      const valHour = parseFloat(document.getElementById('vsPrevValueHour').value) || 0;
      const qtdHours = parseFloat(document.getElementById('vsQtdPrevHours').value) || 0;
      document.getElementById('vsPrevValue').value = (valHour * qtdHours);
      calculateGlobalTotal();
    }
    function calculateGlobalTotal() {
      const vBase = parseFloat(document.getElementById('vsValue').value) || 0;
      const vSick = parseFloat(document.getElementById('vsSickValue').value) || 0;
      const vWait = parseFloat(document.getElementById('vsWaitHrsValue').value) || 0;
      const vPrev = parseFloat(document.getElementById('vsPrevValue').value) || 0;
      const total = vBase + vSick + vWait + vPrev;
      const globalField = document.getElementById('vsElementValue');
      if (globalField) {
        globalField.value = total > 0 ? total.toFixed(2) : '';
        globalField.closest('.vsx-total')?.classList.toggle('on', total > 0);
      }
    }
    async function fetchElementName() {
      const n_int = document.getElementById('vsElementNInt').value.trim();
      const corp_oper_nr = sessionStorage.getItem('currentCorpOperNr');
      const nameField = document.getElementById('vsElementName');
      nameField.value = '';
      if (!n_int || !corp_oper_nr) return;
      if (n_int.length < 3) return;
      try {
        const url = `${SUPABASE_URL}/rest/v1/reg_elems?n_int=eq.${n_int}&corp_oper_nr=eq.${corp_oper_nr}&select=abv_name`;
        const response = await fetch(url, {
          method: 'GET',
          headers: getSupabaseHeaders()
        });
        if (!response.ok) return;
        const data = await response.json();
        if (data.length > 0) {
          nameField.value = data[0].abv_name;
        } else {
          showPopup('popup-danger', `Elemento com Nº ${n_int} não existe na base de dados.`);
          document.getElementById('vsElementNInt').value = '';
        }
      } catch (err) {console.error('Erro de rede:', err);}
    }
    let vsLoggedUserNameCache = null;
    async function getVsLoggedUserName() {
      if (vsLoggedUserNameCache) return vsLoggedUserNameCache;
      const nInt = sessionStorage.getItem('currentNInt');
      const corpNr = sessionStorage.getItem('currentCorpOperNr');
      // 1) Procura em reg_elems pelo n_int + corp_oper_nr da sessão
      if (nInt && corpNr) {
        try {
          const url = `${SUPABASE_URL}/rest/v1/reg_elems?select=abv_name&n_int=eq.${encodeURIComponent(nInt)}&corp_oper_nr=eq.${encodeURIComponent(corpNr)}&limit=1`;
          const response = await fetch(url, {method: 'GET', headers: getSupabaseHeaders()});
          if (response.ok) {
            const data = await response.json();
            if (data[0]?.abv_name) vsLoggedUserNameCache = data[0].abv_name;
            else console.warn('[updated_by] reg_elems sem resultado para', nInt, corpNr);
          } else {
            console.warn('[updated_by] reg_elems respondeu', response.status, await response.text());
          }
        } catch (err) {
          console.warn('[updated_by] Erro ao consultar reg_elems:', err);
        }
      }
      // 2) Assinatura do OPTEL (mesma função usada noutros módulos)
      if (!vsLoggedUserNameCache && typeof getOptelSignature === 'function') {
        try {
          const sig = await getOptelSignature();
          if (sig) vsLoggedUserNameCache = String(sig).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        } catch (e) {
          console.warn('Erro ao obter assinatura do OPTEL:', e);
        }
      }
      // 3) Último recurso: nome completo guardado na sessão
      if (!vsLoggedUserNameCache) {
        vsLoggedUserNameCache = sessionStorage.getItem('currentUserDisplay')
                             || sessionStorage.getItem('currentUserName')
                             || null;
      }
      return vsLoggedUserNameCache;
    }
    function debounce(fn, delay) {
      let timeout;
      return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
      };
    }
    async function saveVolunteerService() {
      const serviceDate = document.getElementById('vsDate').value;
      const serviceType = document.getElementById('vsType').value;
      const nInt = document.getElementById('vsElementNInt').value;
      const abvName = document.getElementById('vsElementName').value;
      const globalValue = document.getElementById('vsElementValue').value;
      const typeNormalized = normalizeText(serviceType);
      const valSelect = document.getElementById('vsLocal').value;
      const valText = document.getElementById('vsLocalText').value;
      const valOther = document.getElementById('vsOtherLocal').value;
      let finalLocal = valSelect === 'Outro' ? valOther : (valSelect || valText);
      if (!serviceDate || !serviceType || !nInt || !abvName) {
        showPopup('popup-danger', 'Falta preencher campos obrigatórios.');
        return;
      }
      if (typeNormalized === 'transporte de doentes' && !finalLocal) {
        showPopup('popup-danger', 'Para este serviço, o Local é obrigatório.');
        return;
      }
      const internalServices = ['CENTRAL', 'EIP', 'SERVIÇO GERAL', 'INEM'];
      if (internalServices.includes(serviceType)) {
        finalLocal = 'Quartel Sede';
      }
      const payload = {service_date: serviceDate, service_type: serviceType, service_local: finalLocal || null, service_type_global_value: document.getElementById('vsValue').value || null,
                       service_sicks: document.getElementById('vsQtdSick').value || null, service_sicks_value: document.getElementById('vsSickValue').value || null,
                       service_whait_hours: document.getElementById('vsWaitHrs').value || null, service_whait_hours_value: document.getElementById('vsWaitHrsValue').value || null,
                       prev_value_hour: document.getElementById('vsPrevValueHour').value || null, prev_total_hours: document.getElementById('vsQtdPrevHours').value || null,
                       prev_global_value: document.getElementById('vsPrevValue').value || null, n_int: nInt, abv_name: abvName, global_value: globalValue,
                       corp_oper_nr: sessionStorage.getItem('currentCorpOperNr'),
                       updated_at: new Date().toISOString(),
                       updated_by: await getVsLoggedUserName()};
      const btn = document.getElementById('services-save-button');
      const originalText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-hourglass-half"></i> A guardar...';
      try {
        const checkUrl = `${SUPABASE_URL}/rest/v1/reg_volunteer_services?service_date=eq.${payload.service_date}&service_type=eq.${encodeURIComponent(payload.service_type)}&n_int=eq.${payload.n_int}&corp_oper_nr=eq.${payload.corp_oper_nr}&select=id`;
        const checkRes = await fetch(checkUrl, {headers: getSupabaseHeaders()});
        const existing = await checkRes.json();
        if (existing.length > 0) {
          showPopup('popup-danger', 'Já existe um registo idêntico para este elemento.');
          btn.disabled = false;
          btn.innerHTML = originalText;
          return;
        }
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_volunteer_services`, {
          method: 'POST',
          headers: getSupabaseHeaders({returnRepresentation: true}),
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw await response.json();
        showPopup('popup-success', `Serviço de voluntariado guardado com sucesso, no elemento ${payload.abv_name}!`);
        clearVolunteerForm();
        handleVsTypeChange();
      } catch (err) {
        console.error(err);
        showPopup('popup-danger', 'Erro ao guardar serviço.');
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalText;
      }
    }
    function clearVolunteerForm() {
      const ids = ['vsDate', 'vsType', 'vsLocal', 'vsValue', 'vsQtdSick', 'vsSickValue', 'vsWaitHrs', 'vsWaitHrsValue', 'vsPrevValueHour',
                   'vsQtdPrevHours', 'vsPrevValue', 'vsElementNInt', 'vsElementName', 'vsElementValue'];
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = '';
        if (id === 'vsElementValue') el.closest('.vsx-total')?.classList.remove('on');
      });
      document.getElementById('vsLocalText').value = '';
      document.getElementById('vsLocalText').style.display = 'none';
      document.getElementById('vsOtherLocal').value = '';
      document.getElementById('container-vsOtherLocal').style.display = 'none';
    }
    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('services-save-button')?.addEventListener('click', saveVolunteerService);
      loadVsValuesCache();
      const vsType = document.getElementById('vsType');
      const vsLocal = document.getElementById('vsLocal');
      if (vsType) {
        vsType.addEventListener('change', () => {handleVsTypeChange(); applyRules();});
        handleVsTypeChange();
      }
      vsLocal?.addEventListener('change', applyRules);
      document.getElementById('vsQtdSick')?.addEventListener('input', calculateSickValue);
      document.getElementById('vsWaitHrs')?.addEventListener('input', calculateWaitHrsValue);
      document.getElementById('vsPrevValueHour')?.addEventListener('input', calculatePrevValue);
      document.getElementById('vsQtdPrevHours')?.addEventListener('input', calculatePrevValue);
      document.getElementById('vsValue')?.addEventListener('input', calculateGlobalTotal);
      document.getElementById('vsElementNInt')?.addEventListener('input', debounce(fetchElementName, 10));
    });
    /* =========== VISULIZAÇÃO ============ */
    let currentVolunteerData = [];
    const container = document.getElementById('services-table-container');
    if (!document.getElementById('hide-scrollbar-style')) {
      const style = document.createElement('style');
      style.id = 'hide-scrollbar-style';
      style.innerHTML = `
      `;
      document.head.appendChild(style);
    }
    const tableHTML = `
      <div class="vsx-tw">
        <table class="vsx-t">
          <thead>
            <tr>
              <th>Data</th>
              <th>Serviço / Local</th>
              <th class="r">Valor serviço</th>
              <th class="r">Prevenção</th>
              <th class="r">Doentes extra</th>
              <th class="r">Horas espera</th>
              <th>Elemento</th>
              <th class="r">A receber</th>
              <th class="c">Ações</th>
            </tr>
          </thead>
          <tbody id="table-body"></tbody>
        </table>
      </div>
    `;
    function vsFormatDate(dataISO) {
      if (!dataISO) return '';
      const [year, month, day] = String(dataISO).slice(0, 10).split('-');
      return `${day}/${month}/${year}`;
    }
    function vsFormatDateTime(iso) {
      if (!iso) return '';
      const d = new Date(iso);
      if (isNaN(d)) return '';
      return d.toLocaleString('pt-PT', {
        timeZone: 'Europe/Lisbon',
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }).replace(',', '');
    }
    async function getUniqueServiceTypes() {
      const url = `${SUPABASE_URL}/rest/v1/reg_volunteer_services_values?select=type`;
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: getSupabaseHeaders()
        });
        if (!response.ok) throw new Error('Erro ao carregar tipos');
        const data = await response.json();
        return [...new Set(data.map(item => item.type))]
          .filter(t => t && String(t).trim() !== '')
          .sort();
      } catch (error) {
        console.error("Erro na busca de tipos:", error);
        return [];
      }
    }
    async function loadVolunteerServicesTable() {
      const container = document.getElementById('services-table-container');
      const yearEl = document.getElementById('vsConsYear');
      const monthEl = document.getElementById('vsConsMonth');
      const typeEl = document.getElementById('vsConsType');
      const elementEl = document.getElementById('vsConsElement');
      const localEl = document.getElementById('vsConsLocal');
      if (!container || !yearEl || !monthEl || !typeEl) return;
      // Liga os botões Editar/Eliminar uma única vez (event delegation)
      if (!container.dataset.actionsBound) {
        container.addEventListener('click', onVsTableActionClick);
        container.dataset.actionsBound = '1';
      }
      const type = typeEl.value;
      const selectedYear = yearEl.value;
      const selectedMonth = monthEl.value;
      const selectedElement = elementEl ? elementEl.value : 'todos';
      const selectedLocal = localEl ? localEl.value : 'todos';
      const corpOperNr = sessionStorage.getItem('currentCorpOperNr');
      document.getElementById('vsReportSelect').value = '';
      const pdfBtn = document.getElementById('vsPDFReport');
      const excelBtn = document.getElementById('vsEXCELReport');
      const setButtonsState = (disabled) => {
        [pdfBtn, excelBtn].forEach(btn => {
          if (btn) {
            btn.disabled = disabled;
            btn.style.opacity = disabled ? '0.5' : '1';
            btn.style.cursor  = disabled ? 'not-allowed' : 'pointer';
          }
        });
      };
      setButtonsState(true);
      if (!document.getElementById('table-body')) {
        container.innerHTML = tableHTML;
      }
      const tableBody = document.getElementById('table-body');
      tableBody.style.opacity = "0.5";
      let dateFilter = "";
      if (selectedMonth === "todos") {
        dateFilter = `&service_date=gte.${selectedYear}-01-01&service_date=lte.${selectedYear}-12-31`;
      } else {
        const lastDay = new Date(selectedYear, parseInt(selectedMonth), 0).getDate();
        dateFilter = `&service_date=gte.${selectedYear}-${selectedMonth}-01&service_date=lte.${selectedYear}-${selectedMonth}-${lastDay}`;
      }
      let typeFilter = (type !== "todos") ? `&service_type=eq.${encodeURIComponent(type)}` : "";
      let elementFilter = (selectedElement !== "todos") ? `&n_int=eq.${encodeURIComponent(selectedElement)}` : "";
      let localFilter = (selectedLocal !== "todos") ? `&service_local=eq.${encodeURIComponent(selectedLocal)}` : "";
      try {
        const url = `${SUPABASE_URL}/rest/v1/reg_volunteer_services?corp_oper_nr=eq.${corpOperNr}${dateFilter}${typeFilter}${elementFilter}${localFilter}&order=service_date.asc`;
        const response = await fetch(url, {
          method: 'GET',
          headers: getSupabaseHeaders()
        });
        if (!response.ok) throw new Error('Erro na resposta do servidor');
        const data = await response.json();
        currentVolunteerData = data;
        tableBody.style.opacity = "1";
        tableBody.innerHTML = '';
        if (data.length === 0) {
          tableBody.innerHTML = '<tr><td colspan="9" class="vsx-empty">Nenhum serviço registado com estes filtros.</td></tr>';
          updateSummary(0, 0);
          return;
        }
        setButtonsState(false);
        const WD = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        tableBody.innerHTML = data.map(item => {
          const d = item.service_date ? new Date(String(item.service_date).slice(0, 10) + 'T12:00') : null;
          const prev = vsToNum(item.prev_global_value) ? `<span class="vsx-calc">${vsFmtEur(item.prev_value_hour)} × <b>${item.prev_total_hours || 0} h</b></span><br><b>${vsFmtEur(item.prev_global_value)}</b>` : '<span class="muted">—</span>';
          const sick = vsToNum(item.service_sicks_value) ? `<span class="vsx-calc"><b>${item.service_sicks || 0}</b> doente(s)</span><br><b>${vsFmtEur(item.service_sicks_value)}</b>` : '<span class="muted">—</span>';
          const wait = vsToNum(item.service_whait_hours_value) ? `<span class="vsx-calc"><b>${item.service_whait_hours || 0} h</b></span><br><b>${vsFmtEur(item.service_whait_hours_value)}</b>` : '<span class="muted">—</span>';
          return `
            <tr>
              <td class="vsx-date"><b>${vsFormatDate(item.service_date)}</b><small>${d && !isNaN(d) ? WD[d.getDay()] : ''}</small></td>
              <td><span class="vsx-type ${vsxTypeClass(item.service_type)}">${vsxEsc(item.service_type || '—')}</span>${item.service_local ? `<span class="vsx-loc"><i class="fa-solid fa-location-dot"></i> ${vsxEsc(item.service_local)}</span>` : ''}</td>
              <td class="r">${vsToNum(item.service_type_global_value) ? vsFmtEur(item.service_type_global_value) : '<span class="muted">—</span>'}</td>
              <td class="r">${prev}</td>
              <td class="r">${sick}</td>
              <td class="r">${wait}</td>
              <td class="vsx-who"><b>${vsxEsc(item.abv_name || '')}</b><small>${item.n_int ? 'Nº ' + vsxEsc(item.n_int) : ''}</small></td>
              <td class="vsx-amount">${vsFmtEur(item.global_value, '0,00')}</td>
              <td class="vsx-act">
                <button class="vsx-ib vs-btn-edit" data-id="${item.id}" title="Editar"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="vsx-ib del vs-btn-delete" data-id="${item.id}" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
              </td>
            </tr>
          `;
        }).join('');
        const total = data.reduce((sum, item) => sum + vsToNum(item.global_value), 0);
        const lastItem = data.reduce((last, item) => {
          if (!item.updated_at) return last;
          return (!last || new Date(item.updated_at) > new Date(last.updated_at)) ? item : last;
        }, null);
        updateSummary(total, data.length, lastItem?.updated_at || null, lastItem?.updated_by || null);
      } catch (err) {
        tableBody.style.opacity = "1";
        console.error('Erro:', err);
        tableBody.innerHTML = '<tr><td colspan="9" class="vsx-empty" style="color:#c62828;">Erro ao carregar os serviços. Tente novamente.</td></tr>';
      }
    }

    /* =========== AÇÕES: EDITAR / ELIMINAR ============ */
    function onVsTableActionClick(e) {
      const editBtn = e.target.closest('.vs-btn-edit');
      const delBtn = e.target.closest('.vs-btn-delete');
      if (editBtn) openVsEditModal(editBtn.dataset.id);
      if (delBtn) deleteVolunteerService(delBtn.dataset.id);
    }
    function vsToNum(v) {
      if (v === null || v === undefined || v === '') return 0;
      return parseFloat(String(v).replace(',', '.')) || 0;
    }
    function vsFmtEur(v, empty = '-') {
      const n = vsToNum(v);
      if (!n) return `${empty} €`;
      return `${n.toFixed(2).replace('.', ',')} €`;
    }
    function ensureVsEditModal() {
      const existingModal = document.getElementById('vsEditModal');
      if (existingModal) {
        if (document.getElementById('vsEditLocal')) return; // já é o modal novo
        existingModal.remove();                            // modal antigo no HTML: remove
      }
      const inp = `width: 100%; padding: 4px; border: 1px solid #ccc; border-radius: 4px; height: 30px; box-sizing: border-box; font-size: 12px;`;
      const ro  = `${inp} background: #f1f1f1; font-weight: bold;`;
      const lbl = `display: block; margin: 0 0 4px 0; font-weight: bold; font-size: 12px; white-space: nowrap;`;
      const sec = `grid-column: 1 / -1; margin-top: 6px; padding: 4px 8px; background-color: #2b6ca3; color: white; font-weight: bold; font-size: 11px; border-radius: 3px;`;
      const modal = document.createElement('div');
      modal.id = 'vsEditModal';
      modal.style.cssText = 'display: none; position: fixed; inset: 0; background: rgba(0,0,0,.45); align-items: center; justify-content: center; z-index: 9999;';
      modal.innerHTML = `
        <div class="major-card" style="width: 640px; max-width: 95vw; max-height: 90vh; overflow-y: auto; margin: 0;">
          <div class="major-card-header header-red" style="display: flex; align-items: center; justify-content: space-between;">
            <span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="opacity:.9; vertical-align: middle;">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
              </svg>
              EDITAR SERVIÇO
            </span>
            <span id="vsEditClose" title="Fechar" style="cursor: pointer; font-size: 18px; line-height: 1; padding: 0 4px;"><i class="fa-solid fa-xmark"></i></span>
          </div>
          <div class="major-card-body">
            <input type="hidden" id="vsEditId">
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 12px;">
              <div style="grid-column: 1 / -1;">
                <label style="${lbl}">Elemento</label>
                <input type="text" id="vsEditElement" readonly style="${ro}">
              </div>
              <div>
                <label for="vsEditDate" style="${lbl}">Data do Serviço</label>
                <input type="date" id="vsEditDate" style="${inp}">
              </div>
              <div>
                <label for="vsEditType" style="${lbl}">Tipo de Serviço</label>
                <select id="vsEditType" style="${inp}"></select>
              </div>
              <div>
                <label for="vsEditLocal" style="${lbl}">Local do Serviço</label>
                <input type="text" id="vsEditLocal" style="${inp}">
              </div>
              <div>
                <label for="vsEditServiceValue" style="${lbl}">Valor do Serviço (€)</label>
                <input type="number" step="0.01" min="0" id="vsEditServiceValue" class="vs-recalc" style="${inp}">
              </div>

              <div style="${sec}">PREVENÇÕES</div>
              <div>
                <label for="vsEditPrevValueHour" style="${lbl}">Valor/Hora (€)</label>
                <input type="number" step="0.01" min="0" id="vsEditPrevValueHour" class="vs-recalc" style="${inp}">
              </div>
              <div>
                <label for="vsEditPrevHours" style="${lbl}">Qtd. Horas</label>
                <input type="number" step="0.5" min="0" id="vsEditPrevHours" class="vs-recalc" style="${inp}">
              </div>
              <div>
                <label style="${lbl}">Total (€)</label>
                <input type="text" id="vsEditPrevTotal" readonly style="${ro}">
              </div>

              <div style="${sec}">TRANSPORTE DE DOENTES</div>
              <div>
                <label for="vsEditSicks" style="${lbl}">Doentes Extra - Qtd.</label>
                <input type="number" step="1" min="0" id="vsEditSicks" style="${inp}">
              </div>
              <div style="grid-column: span 2;">
                <label for="vsEditSicksValue" style="${lbl}">Doentes Extra - Valor (€)</label>
                <input type="number" step="0.01" min="0" id="vsEditSicksValue" class="vs-recalc" style="${inp}">
              </div>
              <div>
                <label for="vsEditWaitHours" style="${lbl}">Horas Espera - Qtd.</label>
                <input type="number" step="0.5" min="0" id="vsEditWaitHours" style="${inp}">
              </div>
              <div style="grid-column: span 2;">
                <label for="vsEditWaitValue" style="${lbl}">Horas Espera - Valor (€)</label>
                <input type="number" step="0.01" min="0" id="vsEditWaitValue" class="vs-recalc" style="${inp}">
              </div>

              <div style="grid-column: 1 / -1; display: flex; justify-content: flex-end; margin-top: 6px;">
                <div style="border: 1px solid #aaa; border-radius: 4px; overflow: hidden; display: flex; height: 28px; align-items: center;">
                  <div style="padding: 0 12px; background-color: #2b6ca3; color: white; font-weight: bold; font-size: 12px; border-right: 1px solid #aaa; line-height: 28px;">
                    Valor Global a Receber
                  </div>
                  <div id="vsEditGlobal" style="padding: 0 15px; background-color: white; color: darkred; font-weight: bold; font-size: 14px; min-width: 100px; text-align: right; line-height: 28px;">
                    0.00 €
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="major-card-footer" style="display: flex; justify-content: flex-end; gap: 5px;">
            <button id="vsEditCancel" class="btn btn-danger"><i class="fa-solid fa-ban" style="margin-right: 5px;"></i>Cancelar</button>
            <button id="vsEditSave" class="btn btn-success"><i class="fa-solid fa-floppy-disk" style="margin-right: 5px;"></i>Gravar</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('vsEditClose').onclick = closeVsEditModal;
      document.getElementById('vsEditCancel').onclick = closeVsEditModal;
      document.getElementById('vsEditSave').onclick = saveVsEdit;
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVsEditModal(); });
      modal.querySelectorAll('.vs-recalc').forEach(el => el.addEventListener('input', recalcVsEdit));
    }
    function recalcVsEdit() {
      const val = id => vsToNum(document.getElementById(id).value);
      const prevTotal = val('vsEditPrevValueHour') * val('vsEditPrevHours');
      const global = val('vsEditServiceValue') + prevTotal + val('vsEditSicksValue') + val('vsEditWaitValue');
      document.getElementById('vsEditPrevTotal').value = prevTotal.toFixed(2);
      document.getElementById('vsEditGlobal').textContent = `${global.toFixed(2).replace('.', ',')} €`;
      return { prevTotal, global };
    }
    async function openVsEditModal(id) {
      const item = currentVolunteerData.find(r => String(r.id) === String(id));
      if (!item) {
        showPopup('popup-danger', "Registo não encontrado. Atualize a tabela.");
        return;
      }
      ensureVsEditModal();
      const typeSel = document.getElementById('vsEditType');
      const types = await getUniqueServiceTypes();
      if (item.service_type && !types.includes(item.service_type)) types.push(item.service_type);
      typeSel.innerHTML = types.map(t => `<option value="${t}">${t}</option>`).join('');
      const set = (elId, v) => document.getElementById(elId).value = (v ?? '');
      set('vsEditId', item.id);
      set('vsEditElement', `${item.n_int || ''} - ${item.abv_name || ''}`);
      set('vsEditDate', item.service_date);
      set('vsEditType', item.service_type);
      set('vsEditLocal', item.service_local);
      set('vsEditServiceValue', item.service_type_global_value);
      set('vsEditPrevValueHour', item.prev_value_hour);
      set('vsEditPrevHours', item.prev_total_hours);
      set('vsEditSicks', item.service_sicks);
      set('vsEditSicksValue', item.service_sicks_value);
      set('vsEditWaitHours', item.service_whait_hours);
      set('vsEditWaitValue', item.service_whait_hours_value);
      recalcVsEdit();
      document.getElementById('vsEditModal').style.display = 'flex';
    }
    function closeVsEditModal() {
      const modal = document.getElementById('vsEditModal');
      if (modal) modal.style.display = 'none';
    }
    async function saveVsEdit() {
      const id = document.getElementById('vsEditId').value;
      const date = document.getElementById('vsEditDate').value;
      const type = document.getElementById('vsEditType').value;
      if (!date || !type) {
        showPopup('popup-danger', "Preencha a data e o tipo de serviço.");
        return;
      }
      const numOrNull = elId => {
        const v = document.getElementById(elId).value;
        return v === '' ? null : vsToNum(v);
      };
      const money = elId => {
        const v = document.getElementById(elId).value;
        return v === '' ? null : vsToNum(v).toFixed(2);
      };
      const { prevTotal, global } = recalcVsEdit();
      const payload = {
        service_date: date,
        service_type: type,
        service_local: document.getElementById('vsEditLocal').value.trim(),
        service_type_global_value: money('vsEditServiceValue'),
        prev_value_hour: money('vsEditPrevValueHour'),
        prev_total_hours: numOrNull('vsEditPrevHours'),
        prev_global_value: prevTotal ? prevTotal.toFixed(2) : null,
        service_sicks: numOrNull('vsEditSicks'),
        service_sicks_value: money('vsEditSicksValue'),
        service_whait_hours: numOrNull('vsEditWaitHours'),
        service_whait_hours_value: money('vsEditWaitValue'),
        global_value: global.toFixed(2),
        updated_at: new Date().toISOString(),
        updated_by: await getVsLoggedUserName()
      };
      const btn = document.getElementById('vsEditSave');
      btn.disabled = true;
      btn.style.opacity = '0.5';
      try {
        const url = `${SUPABASE_URL}/rest/v1/reg_volunteer_services?id=eq.${encodeURIComponent(id)}`;
        const response = await fetch(url, {
          method: 'PATCH',
          headers: { ...getSupabaseHeaders(), 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(await response.text());
        closeVsEditModal();
        showPopup('popup-success', "Serviço atualizado com sucesso!");
        loadVolunteerServicesTable();
      } catch (err) {
        console.error("Erro ao gravar serviço:", err);
        showPopup('popup-danger', "Erro ao gravar: " + err.message);
      } finally {
        btn.disabled = false;
        btn.style.opacity = '1';
      }
    }
    async function deleteVolunteerService(id) {
      const item = currentVolunteerData.find(r => String(r.id) === String(id));
      const desc = item ? `\n\n${vsFormatDate(item.service_date)} | ${item.service_type || ''} | ${item.abv_name || ''}` : '';
      if (!confirm(`Tem a certeza que pretende eliminar este serviço?${desc}`)) return;
      try {
        const url = `${SUPABASE_URL}/rest/v1/reg_volunteer_services?id=eq.${encodeURIComponent(id)}`;
        const response = await fetch(url, {
          method: 'DELETE',
          headers: { ...getSupabaseHeaders(), 'Prefer': 'return=minimal' }
        });
        if (!response.ok) throw new Error(await response.text());
        showPopup('popup-success', "Serviço eliminado.");
        loadVolunteerServicesTable();
      } catch (err) {
        console.error("Erro ao eliminar serviço:", err);
        showPopup('popup-danger', "Erro ao eliminar: " + err.message);
      }
    }

    async function updateSummary(total, count, lastUpdate = null, lastUpdateBy = null) {
      const summaryContainer = document.getElementById('services-summary-container');
      if (!summaryContainer) return;
      const displayCount = count || 0;
      const displayTotal = typeof total === 'number' ? total.toFixed(2).replace('.', ',') : '0,00';
      summaryContainer.style.display = "flex";
      summaryContainer.style.flexDirection = "column";
      summaryContainer.innerHTML = `
        <div class="vsx-sum">
          <div class="vsx-kpi" style="--c:#2c3e50"><small>Serviços</small><b>${displayCount}</b></div>
          <div class="vsx-kpi" style="--c:#2e7d32"><small>Valor global</small><b>${displayTotal} €</b></div>
          <div class="vsx-sum-r">
            <div id="validation-card" class="vsx-valid" style="display: none;">
              <div class="major-card-header header-red">
                <i class="fa-solid fa-stamp" style="margin-right: 6px;"></i>VALIDAÇÃO DO COMANDO
              </div>
              <div class="vsx-valid-b">
                <label class="ok"><input type="checkbox" id="vsValidado">Validado</label>
                <label class="ko"><input type="checkbox" id="vsNaoValidado">Não validado</label>
                <button id="btnConfirmarValidacao" class="vsx-btn blue">OK</button>
              </div>
            </div>
            <div id="direct-send-container" style="display: none;">
              <button id="btnEnviarVoluntario" class="vsx-btn green"><i class="fa-solid fa-paper-plane"></i>ENVIAR PARA VALIDAÇÃO</button>
            </div>
            ${lastUpdate ? `<div class="vsx-upd"><i class="fa-solid fa-clock-rotate-left" style="margin-right: 4px;"></i>Última atualização: <b>${vsFormatDateTime(lastUpdate)}</b>${lastUpdateBy ? ` · <b class="by">${vsxEsc(lastUpdateBy)}</b>` : ''}</div>` : ''}
          </div>
        </div>
      `;
      const cbV = document.getElementById('vsValidado');
      const cbN = document.getElementById('vsNaoValidado');
      const btnOk = document.getElementById('btnConfirmarValidacao');
      const validationCard = document.getElementById('validation-card');
      const directSendContainer = document.getElementById('direct-send-container');
      const btnEnviar = document.getElementById('btnEnviarVoluntario');
      try {
        const nInt = sessionStorage.getItem("currentNInt");
        const corpNr = sessionStorage.getItem("currentCorpOperNr");
        const url = `${SUPABASE_URL}/rest/v1/reg_elems?select=patent&n_int=eq.${nInt}&corp_oper_nr=eq.${corpNr}&limit=1`;
        const response = await fetch(url, {
          method: 'GET',
          headers: getSupabaseHeaders()
        });
        if (response.ok) {
          const data = await response.json();
          const patente = data[0]?.patent?.toLowerCase() || '';
          if (patente.includes('comandante')) {
            validationCard.style.display = 'block';
          } else if (patente.includes('bombeiro')) {
            directSendContainer.style.display = 'block';
          }
        }
      } catch (err) {
        console.warn("Erro ao verificar patente:", err);
      }
      if (cbV && cbN) {
        [cbV, cbN].forEach(cb => {
          cb.addEventListener('change', () => {
            const header = document.querySelector('#validation-card .major-card-header');
            if (cb.checked) {
              if (cb === cbV) {
                cbN.checked = false;
                header.classList.remove('header-red');
                header.classList.add('header-green');
              } else {
                cbV.checked = false;
                header.classList.remove('header-green');
                header.classList.add('header-red');
              }
            } else {
              if (!cbV.checked && !cbN.checked) {
                header.classList.remove('header-green');
                header.classList.add('header-red');
              }
            }
          });
        });
        btnOk.onclick = () => confirmValidation(cbV, cbN, btnOk);
      }
      if (btnEnviar) {
        btnEnviar.onclick = () => {
          if(typeof confirmValidation === 'function') {
            confirmValidation(null, null, btnEnviar);
          }
        };
      }
    }
    /* ===== Destinatários (Centro de Dados → Emails Config.): volunt_verify / volunt_valid / volunt_invalid ===== */
    async function vsGetMailRecipients(corpNr, prefix) {
      const cats = [`${prefix}_mail_to`, `${prefix}_mail_cc`, `${prefix}_mail_bcc`];
      const res = await fetch(`${SUPABASE_URL}/rest/v1/mails_config?corp_oper_nr=eq.${corpNr}&category=in.(${cats.join(",")})&select=category,value`, {headers: getSupabaseHeaders()});
      if (!res.ok) throw new Error("Não foi possível obter os destinatários (Emails Config.).");
      const rows = await res.json();
      const val = (cat) => String(rows.find(r => r.category === cat)?.value || "").split(",").map(e => e.trim()).filter(Boolean).join(", ");
      const out = {to: val(cats[0]), cc: val(cats[1]), bcc: val(cats[2])};
      if (!out.to) throw new Error("Configure os destinatários em Centro de Dados → Emails Config. → Voluntariado.");
      if (!out.cc) delete out.cc;
      if (!out.bcc) delete out.bcc;
      return out;
    }
    async function confirmValidation(cbV, cbN, btn) {
      const isDirectSend = !cbV || !cbN;
      const selected = isDirectSend ? "SEND" : (cbV.checked ? "SIM" : cbN.checked ? "NÃO" : null);
      if (!isDirectSend && !selected) {
        showPopup('popup-danger', "Por favor selecione Validado ou Não Validado.");
        return;
      }
      if (!isDirectSend) {
        cbV.disabled = true;
        cbN.disabled = true;
      }
      btn.disabled = true;
      btn.style.opacity = '0.5';
      btn.style.cursor = 'not-allowed';
      const corpNr = sessionStorage.getItem("currentCorpOperNr");
      const greeting = getGreeting();
      const commanderName = await getCommanderName(corpNr);
      const MONTHS_PT = ['', 'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
      const now = new Date();
      const reportYear = document.getElementById('vsConsYear')?.value || now.getFullYear();
      const reportMonthValue = document.getElementById('vsConsMonth')?.value || String(now.getMonth() + 1).padStart(2, '0');
      const periodText = reportMonthValue === 'todos'
        ? `no ano de ${reportYear}`
        : `no mês de ${MONTHS_PT[parseInt(reportMonthValue)]} de ${reportYear}`;
      let optelName = '';
      try {
        optelName = getOptelName();
      } catch (e) {
        console.warn("Não foi possível obter o OPTEL:", e);
      }
      if (!optelName) optelName = sessionStorage.getItem("currentUserName") || "";
      const emailValidated = {
        cat: "volunt_valid",
        subject: "Validação de Serviços Remunerados - Voluntariado",
        body: `${greeting}<br><br>
               Foi validado o formulário de serviços remunerados efetuados por elementos em regime de voluntariado.<br><br>Proceda à sua impressão em CB360 Online.<br><br>
               Com os melhores cumprimentos,<br><br>
               O Comandante,<br>
               ${commanderName}`};
      const emailNotValidated = {
        cat: "volunt_invalid",
        subject: "Inconsistências - Serviços Remunerados - Voluntariado",
        body: `${greeting}<br><br>
               O formulário de serviços remunerados efetuados por elementos em regime de voluntariado contém inconsistências.<br><br>Proceda à sua correção.<br><br>
               Com os melhores cumprimentos,<br><br>
               O Comandante,<br>
               ${commanderName}`};
      const EmailForVerification = {
        cat: "volunt_verify",
        subject: "Novo Mapa de Serviços para Validação - Voluntariado",
        body: `${greeting}<br><br>
               Venho através do presente remeter para validação o relatório de serviços de voluntariado efetuados ${periodText}.<br><br>
               Por favor aceda ao CB360 Online para validar os dados.<br><br>
               Com os melhores cumprimentos,<br><br>
               O OPTEL,<br>
               ${optelName}`};
      let emailData;
      if (isDirectSend) {
        emailData = EmailForVerification;
      } else {
        emailData = selected === "SIM" ? emailValidated : emailNotValidated;
      }
      try {
        btn.textContent = "A enviar...";
        const {cat, ...mailContent} = emailData;
        const recipients = await vsGetMailRecipients(corpNr, cat);
        const response = await fetch("https://cb360-online.vercel.app/api/prevpay_convert_and_send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({action: "send-email", ...recipients, ...mailContent})
        });
        const result = await response.json();
        if (response.ok) {
          showPopup('popup-success', isDirectSend ? "Enviado para o Comando com sucesso!" : "Email de validação enviado!");
          if (isDirectSend) btn.textContent = "ENVIADO";
        } else {
          throw new Error(result.error);
        }
      } catch (err) {
        console.error("Erro:", err);
        showPopup('popup-danger', "Erro ao enviar: " + err.message);
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
        btn.textContent = isDirectSend ? "ENVIAR PARA VALIDAÇÃO" : "OK";
        if (!isDirectSend) {
          cbV.disabled = false;
          cbN.disabled = false;
        }
      }
    }
    async function initializeFilters() {
      const yearSelect = document.getElementById('vsConsYear');
      const monthSelect = document.getElementById('vsConsMonth');
      const typeSelect = document.getElementById('vsConsType');
      const elementSelect = document.getElementById('vsConsElement');
      const localSelect = document.getElementById('vsConsLocal');
      if (!yearSelect || !monthSelect) return;
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
      let yearsHTML = '';
      for (let year = 2026; year <= 2036; year++) {
        yearsHTML += `<option value="${year}">${year}</option>`;
      }
      yearSelect.innerHTML = yearsHTML;
      const months = [{val: 'todos', name: 'Todos os Meses'}, {val: '01', name: 'Janeiro'}, {val: '02', name: 'Fevereiro'}, {val: '03', name: 'Março'}, 
                      {val: '04', name: 'Abril'}, {val: '05', name: 'Maio'}, {val: '06', name: 'Junho'}, {val: '07', name: 'Julho'}, {val: '08', name: 'Agosto'}, 
                      {val: '09', name: 'Setembro'}, {val: '10', name: 'Outubro'}, {val: '11', name: 'Novembro'}, {val: '12', name: 'Dezembro'}];
      monthSelect.innerHTML = months.map(m => `<option value="${m.val}">${m.name}</option>`).join('');
      yearSelect.value = currentYear;
      monthSelect.value = currentMonth;
      async function refreshDynamicFilters() {
        const year = yearSelect.value;
        const month = monthSelect.value;
        const corpNr = sessionStorage.getItem("currentCorpOperNr");
        if (typeSelect) typeSelect.innerHTML = '<option value="todos">A carregar...</option>';
        if (elementSelect) elementSelect.innerHTML = '<option value="todos">A carregar...</option>';
        if (localSelect) localSelect.innerHTML = '<option value="todos">A carregar...</option>';
        let dateFilter;
        if (month === 'todos') {
          dateFilter = `service_date=gte.${year}-01-01&service_date=lt.${parseInt(year) + 1}-01-01`;
        } else {
          let nextMonth = parseInt(month) + 1;
          let nextYear = parseInt(year);
          if (nextMonth > 12) {nextMonth = 1; nextYear++;}
          dateFilter = `service_date=gte.${year}-${month}-01&service_date=lt.${nextYear}-${String(nextMonth).padStart(2, '0')}-01`;
        }
        try {
          const url = `${SUPABASE_URL}/rest/v1/reg_volunteer_services?select=n_int,abv_name,service_type,service_local&corp_oper_nr=eq.${corpNr}&${dateFilter}&order=n_int.asc`;
          const response = await fetch(url, {
            method: 'GET',
            headers: getSupabaseHeaders()
          });
          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Status: ${response.status} - ${errorText}`);
          }
          const data = await response.json();
          if (!data || data.length === 0) {
            if (elementSelect) elementSelect.innerHTML = '<option value="todos">Sem elementos (período vazio)</option>';
            if (typeSelect) typeSelect.innerHTML = '<option value="todos">Sem serviços (período vazio)</option>';
            if (localSelect) localSelect.innerHTML = '<option value="todos">Sem locais (período vazio)</option>';
            return;
          }
          const uniqueElements = [...new Map(data.map(e => [e.n_int, e])).values()];
          elementSelect.innerHTML = '<option value="todos">Todos os Elementos</option>' + uniqueElements.map(e => `<option value="${e.n_int}">${e.n_int} - ${e.abv_name}</option>`).join('');
          const uniqueTypes = [...new Set(data.map(e => e.service_type))].filter(Boolean).sort();
          typeSelect.innerHTML = '<option value="todos">Todos os Tipos</option>' + uniqueTypes.map(t => `<option value="${t}">${t}</option>`).join('');
          if (localSelect) {
            const uniqueLocals = [...new Set(data.map(e => (e.service_local || '').trim()))].filter(Boolean).sort((a, b) => a.localeCompare(b, 'pt'));
            localSelect.innerHTML = '<option value="todos">Todos os Locais</option>' + uniqueLocals.map(l => `<option value="${l.replace(/"/g, '&quot;')}">${l}</option>`).join('');
          }
        } catch (err) {
          console.error("ERRO CRÍTICO FILTROS:", err);
          if (elementSelect) elementSelect.innerHTML = '<option value="todos">Erro de Conexão</option>';
          if (typeSelect) typeSelect.innerHTML = '<option value="todos">Erro de Conexão</option>';
          if (localSelect) localSelect.innerHTML = '<option value="todos">Erro de Conexão</option>';
        }
      }
      const onMasterChange = async () => {
        await refreshDynamicFilters();
        loadVolunteerServicesTable();
      };
      yearSelect.onchange = onMasterChange;
      monthSelect.onchange = onMasterChange;
      if (typeSelect) typeSelect.onchange = loadVolunteerServicesTable;
      if (elementSelect) elementSelect.onchange = loadVolunteerServicesTable;
      if (localSelect) localSelect.onchange = loadVolunteerServicesTable;
      await refreshDynamicFilters();
      loadVolunteerServicesTable();
    }
    /* ============= EMISSÃO DE RELATÓRIOS ============== */
    function setVsReportButtonsState(disabled) {
      ['vsPDFReport', 'vsEXCELReport'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
          btn.disabled = disabled;
          btn.style.opacity = disabled ? '0.5' : '1';
          btn.style.cursor = disabled ? 'not-allowed' : 'pointer';
        }
      });
    }
    async function generateVolunteerReport(format) {
      const EXTENDED_MONTHS = ['', 'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
      const year = document.getElementById('vsConsYear').value;
      const monthValue = document.getElementById('vsConsMonth').value;
      const reportType = document.getElementById('vsReportSelect').value;
      if (!reportType || reportType.trim() === "") {
        showPopup('popup-danger', 'Selecione o Tipo de Relatório.');
        return;
      }
      if (!currentVolunteerData || currentVolunteerData.length === 0) {
        showPopup('popup-danger', 'Não existem serviços para emitir.');
        return;
      }
      const monthName = monthValue === 'todos' ? 'Anual' : (EXTENDED_MONTHS[parseInt(monthValue)] || 'Mes');
      const typesToGenerate = reportType === 'Ambos' ? ['Simplificado', 'Detalhado'] : [reportType];
      const globalTotal = currentVolunteerData.reduce((sum, item) => sum + vsToNum(item.global_value), 0);
      setVsReportButtonsState(true); // bloqueia só durante a geração
      try {
        for (const type of typesToGenerate) {
          let rows;
          if (type === 'Detalhado') {
            rows = [...currentVolunteerData];
          } else {
            const grouped = {};
            currentVolunteerData.forEach(item => {
              const key = item.n_int;
              if (!grouped[key]) {
                grouped[key] = {n_int: item.n_int, abv_name: item.abv_name, total: 0};
              }
              grouped[key].total += vsToNum(item.global_value);
            });
            rows = Object.values(grouped);
          }
          rows.sort((a, b) => (parseInt(a.n_int) || 0) - (parseInt(b.n_int) || 0));
          const tipoFicheiro = format === 'pdf' ? 'PDF' : 'EXCEL';
          showLoadingPopup(`A gerar relatório ${type} em ${tipoFicheiro}...`);
          try {
            const response = await fetch('https://cb360-online.vercel.app/api/prevpay_convert_and_send', {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify({action: 'generate-report', rows, year, month: monthValue, format, globalTotal, reportType: type})
            });
            if (!response.ok) throw new Error(`Falha na API`);
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            const reportSuffix = type.toLowerCase();
            const extension = format === 'pdf' ? 'pdf' : 'xlsx';
            a.download = `pagamento_${reportSuffix}_${monthName}_${year}.${extension}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            if (reportType === 'Ambos' && type === 'Simplificado') {
              await new Promise(resolve => setTimeout(resolve, 1500));
            }
          } catch (e) {
            console.error("Erro:", e);
            showPopup('popup-danger', `Erro ao gerar ${type}: ` + e.message);
            break;
          }
        }
      } finally {
        hideLoadingPopup();
        setVsReportButtonsState(!currentVolunteerData || currentVolunteerData.length === 0);
      }
    }
    document.getElementById('vsPDFReport').addEventListener('click', async function () {
      await generateVolunteerReport('pdf');
    });
    document.getElementById('vsEXCELReport').addEventListener('click', async function () {
      await generateVolunteerReport('excel');
    });
    /* ====== CONFIGURAÇÃO DE VALORES ===== */
    let currentEditingValueId = null;
    async function saveVolunteerServiceValue() {
      const btn = document.getElementById('services-values-save-button');
      const lcDesteny = document.getElementById('vsLCDesteny').value.trim();
      const lcValue = document.getElementById('vsLCValue').value.trim();
      const lcESick = document.getElementById('vsLCESick').value.trim();
      const lcEHour = document.getElementById('vsLCEHour').value.trim();
      const oType = document.getElementById('vsOType').value.trim();
      const oValue = document.getElementById('vsOValue').value.trim();
      const corpOperNr = sessionStorage.getItem('currentCorpOperNr');
      if (lcDesteny && oType) {
        showPopup('popup-danger', 'Preencha apenas um lado: Longo Curso OU Prevenções/Outros.');
        return;
      }
      if (!lcDesteny && !oType) {
        showPopup('popup-danger', 'Por favor preencha pelo menos um dos campos.');
        return;
      }
      let payload = {};
      if (lcDesteny) {
        if (!lcValue) {
          showPopup('popup-danger', 'Por favor preencha o Valor do Longo Curso.');
          return;
        }
        payload = {type: 'TRANSPORTE DE DOENTES', desteny: lcDesteny, value: lcValue, extra_sick: lcESick || null, extra_hour: lcEHour || null, corp_oper_nr: corpOperNr};
      } else {
        if (!oValue) {
          showPopup('popup-danger', 'Por favor preencha o Valor/Hora.');
          return;
        }
        payload = {type: oType, value: oValue, desteny: null, extra_sick: null, extra_hour: null, corp_oper_nr: corpOperNr};
      }
      const originalText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 5px;"></i>A processar...';
      try {
        let response;
        if (currentEditingValueId) {
          response = await fetch(`${SUPABASE_URL}/rest/v1/reg_volunteer_services_values?id=eq.${currentEditingValueId}`, {
            method: 'PATCH',
            headers: getSupabaseHeaders({returnRepresentation: true}),
            body: JSON.stringify(payload)
          });
        } else {
          const checkUrl = `${SUPABASE_URL}/rest/v1/reg_volunteer_services_values?type=eq.${encodeURIComponent(payload.type)}&desteny=eq.${payload.desteny ?? ''}&corp_oper_nr=eq.${payload.corp_oper_nr}&select=id`;
          const checkRes = await fetch(checkUrl, {headers: getSupabaseHeaders()});
          const existing = await checkRes.json();
          if (existing.length > 0) {
            showPopup('popup-danger', 'Já existe um registo para este tipo e destino.');
            btn.disabled = false;
            btn.innerHTML = originalText;
            return;
          }
          response = await fetch(`${SUPABASE_URL}/rest/v1/reg_volunteer_services_values`, {
            method: 'POST',
            headers: getSupabaseHeaders({returnRepresentation: true}),
            body: JSON.stringify(payload)
          });
        }
        if (!response.ok) throw await response.json();
        showPopup('popup-success', currentEditingValueId ? 'Registo atualizado!' : 'Valor guardado com sucesso!');
        clearServiceValuesForm();
      } catch (err) {
        console.error('Erro:', err);
        showPopup('popup-danger', 'Erro ao processar o pedido.');
        btn.innerHTML = originalText;
      } finally {
        btn.disabled = false;
      }
    }
    function editServiceValue(itemJson) {
      const item = JSON.parse(decodeURIComponent(itemJson));
      currentEditingValueId = item.id;
      ['vsLCDesteny', 'vsLCValue', 'vsLCESick', 'vsLCEHour', 'vsOType', 'vsOValue'].forEach(id => document.getElementById(id).value = '');
      if (item.type === 'TRANSPORTE DE DOENTES') {
        document.getElementById('vsLCDesteny').value = item.desteny || '';
        document.getElementById('vsLCValue').value = item.value || '';
        document.getElementById('vsLCESick').value = item.extra_sick || '';
        document.getElementById('vsLCEHour').value = item.extra_hour || '';
      } else {
        document.getElementById('vsOType').value = item.type || '';
        document.getElementById('vsOValue').value = item.value || '';
      }
      const btn = document.getElementById('services-values-save-button');
      btn.innerHTML = '<i class="fa-solid fa-pen-to-square" style="margin-right: 5px;"></i>Atualizar';
      btn.classList.remove('btn-add');
      btn.classList.add('btn-danger');
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
    const svValuesTableHTML = `
      <div class="vsx-tw" style="max-height: 400px;">
        <table class="vsx-t">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Destino</th>
              <th class="r">Valor</th>
              <th class="r">Doente extra</th>
              <th class="r">Hora de espera</th>
              <th class="c">Ações</th>
            </tr>
          </thead>
          <tbody id="sv-values-table-body">
            <tr><td colspan="6" class="vsx-empty">A carregar...</td></tr>
          </tbody>
        </table>
      </div>
    `;
    async function loadServiceValuesTable() {
      const container = document.getElementById('sv-values-table-container');
      if (!container) return;
      if (!document.getElementById('sv-values-table-body')) {
        container.innerHTML = svValuesTableHTML;
      }
      const tbody = document.getElementById('sv-values-table-body');
      const corpOperNr = sessionStorage.getItem('currentCorpOperNr');
      tbody.style.opacity = '0.5';
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_volunteer_services_values?corp_oper_nr=eq.${corpOperNr}&order=type.asc,desteny.asc`, {
          headers: getSupabaseHeaders()
        });
        const data = await response.json();
        tbody.style.opacity = '1';
        if (data.length === 0) {
          tbody.innerHTML = '<tr><td colspan="6" class="vsx-empty">Ainda não há valores configurados.</td></tr>';
          return;
        }
        const eur = v => (v !== null && v !== undefined && v !== '' && vsToNum(v)) ? vsFmtEur(v) : '<span class="muted">—</span>';
        const isPrev = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes('prevenc');
        tbody.innerHTML = data.map(item => {
          const itemData = encodeURIComponent(JSON.stringify(item));
          return `
            <tr>
              <td><span class="vsx-type ${vsxTypeClass(item.type)}">${vsxEsc(item.type || '')}</span></td>
              <td>${item.desteny && item.desteny.trim() !== '-' ? vsxEsc(item.desteny) : '<span class="muted">—</span>'}</td>
              <td class="r"><b>${eur(item.value)}</b>${isPrev(item.type) && vsToNum(item.value) ? ' <small style="color:#8a949e;">/ hora</small>' : ''}</td>
              <td class="r">${eur(item.extra_sick)}</td>
              <td class="r">${eur(item.extra_hour)}</td>
              <td class="vsx-act">
                <button onclick="editServiceValue('${itemData}')" class="vsx-ib" title="Editar"><i class="fa-solid fa-pen-to-square"></i></button>
                <button onclick="deleteServiceValue(${item.id})" class="vsx-ib del" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
              </td>
            </tr>
          `;
        }).join('');
      } catch (err) {
        tbody.style.opacity = '1';
        tbody.innerHTML = '<tr><td colspan="6" class="vsx-empty" style="color:#c62828;">Erro ao carregar os valores.</td></tr>';
      }
    }
    async function deleteServiceValue(id) {
      if (!confirm('Tem a certeza que pretende eliminar este registo?')) return;
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/reg_volunteer_services_values?id=eq.${id}`, {
          method: 'DELETE',
          headers: getSupabaseHeaders()
        });
        if (!response.ok) throw new Error();
        showPopup('popup-success', 'Registo eliminado!');
        loadServiceValuesTable();
      } catch (err) {
        showPopup('popup-danger', 'Erro ao eliminar.');
      }
    }
    function clearServiceValuesForm() {
      currentEditingValueId = null; 
      ['vsLCDesteny', 'vsLCValue', 'vsLCESick', 'vsLCEHour', 'vsOType', 'vsOValue'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const btn = document.getElementById('services-values-save-button');
      if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-floppy-disk" style="margin-right: 5px;"></i>Guardar';
        btn.classList.remove('btn-danger');
        btn.classList.add('btn-add'); 
      }
      loadServiceValuesTable();
    }
    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('services-values-save-button')?.addEventListener('click', saveVolunteerServiceValue);
      loadServiceValuesTable();
    });
