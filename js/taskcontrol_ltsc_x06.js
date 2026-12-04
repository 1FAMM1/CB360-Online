/* =======================================================================
   GESTÃO OPERACIONAL · CONTROLO DE TAREFAS (CB360)
   Plano de Atividades Diárias: tarefas realizadas / por realizar e quem as fez,
   e os tickets dos elementos (Tomei Conhecimento · Comentar, com push à Mobile).
   Layout igual aos Pedidos de Fardamento (classes ufx-* do FOMIO).
   Precisa do SQL 71 (colunas novas dos tickets + ticket_comments) e do SQL 83 (Enviar ticket a quem estava de serviço).
   Gerir Tarefas: edita o plano (daily_task_templates) e acerta o plano de hoje. Precisa do SQL 72.
   ======================================================================= */
(function () {
  const page = document.getElementById('page-task-control');
  if (!page || page.dataset.tcInit === 'true') return;
  page.dataset.tcInit = 'true';
  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const MONTHS_FULL = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const DONE_RE = /^(done|concluida|concluido|completed|complete|finalizada)$/;
  const CLOSED_RE = /closed|fechado|resolved|resolvido|done|concluid/;
  const END_OF_SHIFT = '20:00';   /* fim do turno D */
  const PUSH_API = 'https://cb-360-app.vercel.app/api/sendPush';
  const corp = () => (sessionStorage.getItem('currentCorpOperNr') || '').trim();
  const norm = t => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  /* datas sempre no fuso de Lisboa */
  function lisbonParts(d) {
    const p = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'})
      .formatToParts(d || new Date());
    const g = t => p.find(x => x.type === t).value;
    return {y: +g('year'), m: +g('month'), d: +g('day'), hm: g('hour') + ':' + g('minute'), iso: g('year') + '-' + g('month') + '-' + g('day')};
  }
  const fmtDate = iso => { const [y, m, d] = String(iso || '').slice(0, 10).split('-'); return d ? `${d}/${m}/${y}` : ''; };
  const fmtStamp = ts => { if (!ts) return ''; const p = lisbonParts(new Date(ts)); return `${pad(p.d)}/${pad(p.m)}/${p.y} ${p.hm}`; };

  /* "hoje" é sempre lido na hora (a página pode ficar aberta de um dia para o outro) */
  const today = new Proxy({}, {get: (_, k) => lisbonParts()[k]});
  const S = {year: today.y, month: today.m, day: today.d, taskFilter: 'todas', ticketFilter: 'abertos', q: '',
             tasks: [], tickets: [], comments: {}, taskTitles: {}, loaded: false, busy: false, open: null};

  /* ----------------------------- estilos (só o que é desta página; o resto vem das ufx-* do FOMIO) ----------------------------- */
  if (!$('task-control-css')) {
    const st = document.createElement('style');
    st.id = 'task-control-css';
    st.textContent = `
      #page-task-control .ufx-kpis {grid-template-columns: repeat(5, minmax(0, 1fr));}
      @media (max-width: 1100px) { #page-task-control .ufx-kpis {grid-template-columns: repeat(3, minmax(0, 1fr));} }
      #page-task-control .tc-filters {display: flex; align-items: center; gap: 10px; flex-wrap: wrap; background: #fff; border: 1px solid #e9ecef; border-radius: 12px; padding: 10px 14px;
                      box-shadow: 0 1px 3px rgba(0,0,0,.05);}
      #page-task-control .tc-year {display: inline-flex; align-items: center; gap: 4px; border: 1px solid #d5dbe1; border-radius: 999px; padding: 0 4px; height: 32px;}
      #page-task-control .tc-year b {min-width: 50px; text-align: center; font-size: 15px; color: #2c3e50;}
      #page-task-control .tc-year button {border: 0; background: none; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; color: #5b6670; font-size: 15px;}
      #page-task-control .tc-year button:hover {background: #f1f3f5;}
      #page-task-control .tc-months {display: flex; gap: 4px; flex-wrap: wrap;}
      #page-task-control .tc-months .ufx-pill {padding: 0 11px;}
      #page-task-control .tc-day {height: 30px; border: 1px solid #d5dbe1; border-radius: 999px; padding: 0 10px; font-size: 12px; font-weight: 700; color: #2c3e50; background: #fff; outline: none;}
      #page-task-control .tc-period {margin-left: auto; font-size: 12px; color: #6c757d;}
      #page-task-control .tc-period b {color: #2c3e50;}
      #page-task-control .tc-tag {display: inline-flex; align-items: center; gap: 5px; height: 22px; padding: 0 9px; border-radius: 999px; font-size: 11px; font-weight: 800; letter-spacing: .2px; white-space: nowrap;}
      #page-task-control .tc-tag.ok {background: #e8f5e9; color: #1e7e34;}
      #page-task-control .tc-tag.no {background: #fdecea; color: #b71c1c;}
      #page-task-control .tc-tag.late {background: #fff3e0; color: #b45309;}
      #page-task-control .tc-tag.todo {background: #e3f2fd; color: #1565c0;}
      #page-task-control .tc-tag.open {background: #fff3e0; color: #b45309;}
      #page-task-control .tc-tag.closed {background: #eef1f4; color: #5b6670;}
      #page-task-control .tc-grp, #tcPlan .tc-grp {font-size: 11px; font-weight: 800; color: #5b6670;}
      #page-task-control .tc-sub, #tcPlan .tc-sub {display: block; font-size: 11px; color: #8a949e; margin-top: 2px;}
      #page-task-control .tc-desc {max-width: 420px; white-space: pre-wrap; overflow-wrap: anywhere;}
      .tc-acts {display: flex; gap: 6px; flex-wrap: wrap;}
      .tc-act {display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 11px; border-radius: 8px; border: 1px solid #d5dbe1; background: #fff; color: #2c3e50;
                      font: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap;}
      .tc-act:hover {background: #f5f6f8;}
      .tc-act.ok {background: #2e7d32; border-color: #2e7d32; color: #fff;}
      .tc-act.ok:hover {background: #256b29;}
      .tc-act:disabled {opacity: .5; cursor: default;}
      .tc-act em {font-style: normal; background: #c62828; color: #fff; border-radius: 999px; min-width: 17px; height: 17px; padding: 0 5px; font-size: 10px;
                      display: inline-flex; align-items: center; justify-content: center;}
      /* janela da conversa */
      .tc-modal {position: fixed; inset: 0; z-index: 9000; background: rgba(15,23,42,.55); display: flex; align-items: center; justify-content: center; padding: 20px;}
      .tc-modal[hidden] {display: none;}
      .tc-box {width: min(620px, 100%); max-height: calc(100vh - 40px); background: #fff; border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,.35); display: flex; flex-direction: column; overflow: hidden;
               font-family: inherit;}
      .tc-head {display: flex; align-items: center; gap: 10px; padding: 12px 16px; color: #fff; background: linear-gradient(135deg, #e74c3c, #c0392b); font-size: 13px; font-weight: 700;}
      .tc-head span {flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
      .tc-head button {border: 0; width: 28px; height: 28px; border-radius: 7px; background: rgba(255,255,255,.18); color: #fff; cursor: pointer; font-size: 15px;}
      .tc-body {padding: 14px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; background: #f7f8fa;}
      .tc-orig {background: #fff; border: 1px solid #e3e7eb; border-left: 4px solid #ef6c00; border-radius: 10px; padding: 10px 12px; font-size: 12.5px; color: #2c3e50; white-space: pre-wrap;}
      .tc-orig small, .tc-msg small {display: block; font-size: 10.5px; color: #8a949e; margin-bottom: 4px; font-weight: 700; letter-spacing: .2px;}
      .tc-msg {max-width: 85%; border-radius: 12px; padding: 8px 11px; font-size: 12.5px; white-space: pre-wrap; overflow-wrap: anywhere;}
      .tc-msg.online {align-self: flex-end; background: #2c3e50; color: #fff;}
      .tc-msg.online small {color: rgba(255,255,255,.6);}
      .tc-msg.mobile {align-self: flex-start; background: #fff; border: 1px solid #e3e7eb; color: #2c3e50;}
      .tc-none {text-align: center; font-size: 12px; color: #8a949e; padding: 6px;}
      .tc-foot {padding: 12px 16px; border-top: 1px solid #eef0f2; display: flex; flex-direction: column; gap: 8px;}
      .tc-foot textarea {width: 100%; min-height: 70px; resize: vertical; border: 1px solid #d5dbe1; border-radius: 10px; padding: 8px 10px; font: inherit; font-size: 12.5px; outline: none; box-sizing: border-box;}
      .tc-foot textarea:focus {border-color: #c62828; box-shadow: 0 0 0 2px rgba(198,40,40,.12);}
      .tc-foot .row {display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11px; color: #8a949e;}
      .tc-closed-note {font-size: 12px; color: #5b6670; text-align: center;}
      /* enviar ticket a quem estava de serviço */
      .tc-act.send {border-color: #c62828; color: #c62828;}
      .tc-act.send:hover {background: #fdecea;}
      .tc-act em {font-style: normal; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: #c62828; color: #fff; font-size: 10px; display: inline-flex; align-items: center; justify-content: center;}
      .tc-sinfo {background: #fff; border: 1px solid #e3e7eb; border-left: 4px solid #c62828; border-radius: 10px; padding: 10px 12px; font-size: 12.5px; color: #2c3e50;}
      .tc-sinfo b {display: block; font-size: 13.5px; margin-bottom: 3px;}
      .tc-sinfo span {color: #6c757d; font-size: 12px;}
      .tc-slabel {font-size: 10.5px; font-weight: 800; letter-spacing: .5px; color: #6c757d; text-transform: uppercase;}
      .tc-chips {display: flex; flex-wrap: wrap; gap: 6px;}
      .tc-chip {display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border-radius: 13px; background: #fff; border: 1px solid #d5dbe1; font-size: 12px; color: #2c3e50;}
      .tc-chip b {font-variant-numeric: tabular-nums; color: #c62828;}
      .tc-to {color: #c62828; font-weight: 700;}
      .tc-dlist {display: flex; flex-direction: column; gap: 6px;}
      .tc-dtask {display: flex; align-items: center; gap: 10px; background: #fff; border: 1px solid #e3e7eb; border-radius: 10px; padding: 8px 12px; font-size: 12.5px; color: #2c3e50; cursor: pointer;}
      .tc-dtask input {width: 16px; height: 16px; accent-color: #c62828; flex: none; margin: 0;}
      .tc-dtask .tm {font-variant-numeric: tabular-nums; color: #6c757d; min-width: 92px;}
      .tc-dtask .gr {margin-left: auto; font-size: 11px; color: #6c757d; white-space: nowrap;}
      .tc-dtask.off {opacity: .5;}
      .tc-chip small {color: #6c757d; font-size: 11px;}
      /* ---- Gerir Plano (tarefas-modelo) ---- */
      .tc-box.wide {width: min(980px, 100%);}
      .tc-plan-bar {display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 12px 16px; border-bottom: 1px solid #eef0f2; background: #fff;}
      .tc-plan-bar .ufx-search {margin-left: auto;}
      .tc-plan-list {padding: 0; background: #fff; overflow: auto;}
      .tc-plan-list table {width: 100%;}
      .tc-plan-list tr.off td {opacity: .55;}
      .tc-plan-list tr.off td:last-child {opacity: 1;}
      .tc-wd {display: inline-flex; gap: 3px;}
      .tc-wd i {font-style: normal; width: 19px; height: 19px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
                font-size: 9.5px; font-weight: 800; background: #eef1f4; color: #a4adb6;}
      .tc-wd i.on {background: #c62828; color: #fff;}
      .tc-sw {position: relative; width: 36px; height: 20px; border-radius: 999px; border: 0; background: #cfd5db; cursor: pointer; padding: 0; transition: background .15s; vertical-align: middle;}
      .tc-sw::after {content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(0,0,0,.25); transition: left .15s;}
      .tc-sw.on {background: #2e7d32;}
      .tc-sw.on::after {left: 18px;}
      .tc-sw:disabled {opacity: .5; cursor: default;}
      .tc-act.danger {color: #c62828; border-color: #f0c4c4;}
      .tc-act.danger:hover {background: #fdecea;}
      .tc-act.danger.solid {background: #c62828; border-color: #c62828; color: #fff;}
      .tc-confirm {display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11.5px; font-weight: 700; color: #b71c1c;}
      .tc-form {padding: 16px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px 14px; background: #f7f8fa; overflow-y: auto;}
      .tc-form label, .tc-form .fld {display: flex; flex-direction: column; gap: 5px; font-size: 11px; font-weight: 800; color: #5b6670; letter-spacing: .2px; min-width: 0;}
      .tc-form label > span em, .tc-form .fld > span em {font-style: normal; color: #c62828;}
      .tc-form input[type=text], .tc-form input[type=time], .tc-form input[type=date], .tc-form select, .tc-form textarea {
        height: 34px; border: 1px solid #d5dbe1; border-radius: 9px; padding: 0 10px; font: inherit; font-size: 12.5px; font-weight: 600; color: #2c3e50; background: #fff; outline: none; box-sizing: border-box; width: 100%;}
      .tc-form textarea {height: auto; min-height: 64px; padding: 8px 10px; resize: vertical; font-weight: 500;}
      .tc-form input:focus, .tc-form select:focus, .tc-form textarea:focus {border-color: #c62828; box-shadow: 0 0 0 2px rgba(198,40,40,.12);}
      .tc-form .c6 {grid-column: span 6;} .tc-form .c4 {grid-column: span 4;} .tc-form .c3 {grid-column: span 3;} .tc-form .c2 {grid-column: span 2;}
      .tc-days {display: flex; gap: 5px; flex-wrap: wrap; align-items: center;}
      .tc-days button {width: 38px; height: 34px; border-radius: 9px; border: 1px solid #d5dbe1; background: #fff; font: inherit; font-size: 11.5px; font-weight: 800; color: #5b6670; cursor: pointer;}
      .tc-days button.on {background: #c62828; border-color: #c62828; color: #fff;}
      .tc-days .q {width: auto; padding: 0 9px; height: 26px; border-radius: 999px; font-size: 10.5px; color: #6c757d; background: #f1f3f5; border-color: #f1f3f5;}
      .tc-days .sep {width: 1px; height: 20px; background: #d5dbe1; margin: 0 4px;}
      .tc-seg {display: inline-flex; border: 1px solid #d5dbe1; border-radius: 9px; overflow: hidden; height: 34px; width: 100%;}
      .tc-seg button {flex: 1; border: 0; background: #fff; font: inherit; font-size: 12px; font-weight: 800; color: #5b6670; cursor: pointer; padding: 0 10px;}
      .tc-seg button + button {border-left: 1px solid #d5dbe1;}
      .tc-seg button.on {background: #2c3e50; color: #fff;}
      .tc-check {flex-direction: row !important; align-items: center; gap: 8px !important; font-size: 12px !important; font-weight: 700 !important; color: #2c3e50 !important; cursor: pointer;}
      .tc-check input {width: 16px; height: 16px; accent-color: #c62828; margin: 0;}
      .tc-hint {font-size: 11px; color: #8a949e; font-weight: 500;}
      .tc-err {grid-column: span 6; font-size: 12px; font-weight: 700; color: #b71c1c; background: #fdecea; border-radius: 8px; padding: 8px 10px;}
      /* scroll fino, como nos outros módulos */
      #page-task-control .table-responsive-event, #tcPlan .tc-plan-list, .tc-form, .tc-body, .tc-foot textarea, .tc-form textarea {scrollbar-width: thin; scrollbar-color: #cfd4da transparent;}
      #page-task-control .table-responsive-event::-webkit-scrollbar, #tcPlan .tc-plan-list::-webkit-scrollbar, .tc-form::-webkit-scrollbar, .tc-body::-webkit-scrollbar,
      .tc-foot textarea::-webkit-scrollbar, .tc-form textarea::-webkit-scrollbar {width: 6px; height: 6px;}
      #page-task-control .table-responsive-event::-webkit-scrollbar-thumb, #tcPlan .tc-plan-list::-webkit-scrollbar-thumb, .tc-form::-webkit-scrollbar-thumb, .tc-body::-webkit-scrollbar-thumb,
      .tc-foot textarea::-webkit-scrollbar-thumb, .tc-form textarea::-webkit-scrollbar-thumb {background: #cfd4da; border-radius: 10px;}
      #page-task-control .table-responsive-event::-webkit-scrollbar-track, #tcPlan .tc-plan-list::-webkit-scrollbar-track, .tc-form::-webkit-scrollbar-track, .tc-body::-webkit-scrollbar-track {background: transparent;}
      @media (max-width: 720px) { .tc-form .c4, .tc-form .c3, .tc-form .c2 {grid-column: span 6;} }
    `;
    document.head.appendChild(st);
  }

  /* ----------------------------- página ----------------------------- */
  const table = (bodyId, heads) => `<div class="table-responsive-event fo-h430">
      <table class="fo-utbl"><thead><tr>${heads.map(([t, w]) => `<th${w ? ` style="width:${w}px;"` : ''}>${t}</th>`).join('')}</tr></thead>
        <tbody id="${bodyId}"><tr><td class="ufx-empty" colspan="${heads.length}">A carregar…</td></tr></tbody></table></div>`;
  page.innerHTML = `
    <div class="major-card last-card ufx">
      <div class="major-card-header header-red">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="fo-ico"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        CONTROLO DE TAREFAS
      </div>
      <div class="major-card-body">
        <div class="tc-filters">
          <div class="tc-year"><button type="button" data-y="-1">‹</button><b id="tcYear"></b><button type="button" data-y="1">›</button></div>
          <div class="tc-months" id="tcMonths">${MONTHS.map((m, i) => `<button type="button" class="ufx-pill" data-m="${i + 1}">${m}</button>`).join('')}</div>
          <select class="tc-day" id="tcDay"></select>
          <span class="tc-period" id="tcPeriod"></span>
        </div>
        <div class="ufx-kpis">
          <button type="button" class="ufx-kpi" style="--c:#1565c0" data-tf="todas"><i><i class="fa-solid fa-list-check"></i></i><div><b id="tcKAll">0</b><small>Tarefas no período</small></div></button>
          <button type="button" class="ufx-kpi" style="--c:#2e7d32" data-tf="realizadas"><i><i class="fa-solid fa-circle-check"></i></i><div><b id="tcKDone">0</b><small>Realizadas</small></div></button>
          <button type="button" class="ufx-kpi" style="--c:#c62828" data-tf="nao"><i><i class="fa-solid fa-xmark"></i></i><div><b id="tcKNo">0</b><small>Não realizadas</small></div></button>
          <button type="button" class="ufx-kpi" style="--c:#d39e00" data-tf="atraso"><i><i class="fa-solid fa-clock"></i></i><div><b id="tcKLate">0</b><small>Em atraso</small></div></button>
          <button type="button" class="ufx-kpi" style="--c:#ef6c00" data-tk="abertos"><i><i class="fa-solid fa-ticket"></i></i><div><b id="tcKTk">0</b><small>Tickets por tratar</small></div></button>
        </div>
        <section class="ufx-box">
          <div class="ufx-bh"><span class="ufx-n">1</span>Tarefas <span class="ufx-count" id="tcTaskCount"></span>
            <div class="ufx-tools">
              <div class="ufx-pills" id="tcTaskPills">${[['todas', 'Todas'], ['realizadas', 'Realizadas'], ['atraso', 'Em atraso'], ['nao', 'Não realizadas']]
                .map(([v, t]) => `<button type="button" class="ufx-pill" data-tf="${v}">${t}</button>`).join('')}</div>
              <input type="search" id="tcSearch" class="ufx-search" placeholder="Procurar tarefa ou elemento...">
              <button type="button" class="tc-act send" id="tcDayBtn" title="Escolha um dia para enviar os tickets das tarefas por realizar desse dia"><i class="fa-solid fa-paper-plane"></i>Enviar tickets do dia</button>
              <button type="button" class="tc-act" id="tcPlanBtn"><i class="fa-solid fa-sliders"></i>Gerir Tarefas</button>
            </div>
          </div>
          ${table('tcTaskBody', [['Data', 100], ['Hora', 110], ['Tarefa'], ['Grupo', 110], ['Estado', 140], ['Realizada por', 200], ['Ações', 150]])}
        </section>
        <section class="ufx-box">
          <div class="ufx-bh"><span class="ufx-n">2</span>Tickets <span class="ufx-count" id="tcTkCount"></span>
            <div class="ufx-tools">
              <div class="ufx-pills" id="tcTkPills">${[['abertos', 'Por tratar'], ['periodo', 'Do período'], ['fechados', 'Fechados']]
                .map(([v, t]) => `<button type="button" class="ufx-pill" data-tk="${v}">${t}</button>`).join('')}</div>
            </div>
          </div>
          ${table('tcTkBody', [['Data', 130], ['Tarefa', 230], ['Aberto por', 190], ['Descrição'], ['Estado', 190], ['Ações', 250]])}
        </section>
      </div>
      <div class="major-card-footer"><span class="fo-note">* Enviar ticket / Enviar tickets do dia: um ticket a cada elemento de serviço (turno D) nesse dia, do grupo da tarefa · Tomei Conhecimento fecha o ticket · Comentar abre a conversa. O elemento recebe uma notificação na Mobile e pode responder.</span></div>
    </div>`;

  /* janela da conversa (fica no body para ficar por cima de tudo) */
  let modal = $('tcModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'tcModal'; modal.className = 'tc-modal'; modal.hidden = true;
    modal.innerHTML = `<div class="tc-box" role="dialog" aria-modal="true">
        <div class="tc-head"><i class="fa-solid fa-comments"></i><span id="tcMTitle">Ticket</span><button type="button" id="tcMClose" aria-label="Fechar">✕</button></div>
        <div class="tc-body" id="tcMBody"></div>
        <div class="tc-foot" id="tcMFoot">
          <textarea id="tcMText" maxlength="2000" placeholder="Escreva o comentário para o elemento..."></textarea>
          <div class="row"><span id="tcMCount">0 / 2000</span>
            <div class="tc-acts"><button type="button" class="tc-act" id="tcMCancel">Cancelar</button>
              <button type="button" class="tc-act ok" id="tcMSend" disabled><i class="fa-solid fa-paper-plane"></i>Enviar comentário</button></div></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
  /* janela "Enviar ticket" (a quem estava de serviço nesse dia) */
  let sendBox = $('tcSendModal');
  if (!sendBox) {
    sendBox = document.createElement('div');
    sendBox.id = 'tcSendModal'; sendBox.className = 'tc-modal'; sendBox.hidden = true;
    sendBox.innerHTML = `<div class="tc-box" role="dialog" aria-modal="true">
        <div class="tc-head"><i class="fa-solid fa-paper-plane"></i><span id="tcSTitle">Enviar ticket</span><button type="button" id="tcSClose" aria-label="Fechar">✕</button></div>
        <div class="tc-body" id="tcSBody"></div>
        <div class="tc-foot">
          <textarea id="tcSText" maxlength="2000" placeholder="Mensagem para os elementos..."></textarea>
          <div class="row"><span id="tcSCount">0 / 2000</span>
            <div class="tc-acts"><button type="button" class="tc-act" id="tcSCancel">Cancelar</button>
              <button type="button" class="tc-act ok" id="tcSSend" disabled><i class="fa-solid fa-paper-plane"></i>Enviar ticket</button></div></div>
        </div>
      </div>`;
    document.body.appendChild(sendBox);
  }
  /* janela Gerir Tarefas (o plano: tarefas-modelo que o sistema copia para cada dia às 00:05) */
  let plan = $('tcPlan');
  if (!plan) {
    plan = document.createElement('div');
    plan.id = 'tcPlan'; plan.className = 'tc-modal'; plan.hidden = true;
    plan.innerHTML = `<div class="tc-box wide ufx" role="dialog" aria-modal="true">
        <div class="tc-head"><i class="fa-solid fa-sliders"></i><span id="tcPTitle">Gerir Tarefas · Plano de Atividades Diárias</span><button type="button" id="tcPClose" aria-label="Fechar">✕</button></div>
        <div id="tcPList" style="display:flex; flex-direction:column; min-height:0; flex:1;">
          <div class="tc-plan-bar">
            <button type="button" class="tc-act ok" id="tcPNew"><i class="fa-solid fa-plus"></i>Nova tarefa</button>
            <div class="ufx-pills" id="tcPPills">${[['todas', 'Todas'], ['ativas', 'Ativas'], ['inativas', 'Inativas']]
              .map(([v, t]) => `<button type="button" class="ufx-pill" data-pf="${v}">${t}</button>`).join('')}</div>
            <input type="search" id="tcPSearch" class="ufx-search" placeholder="Procurar tarefa...">
          </div>
          <div class="tc-plan-list">
            <table class="fo-utbl"><thead><tr><th style="width:110px;">Hora</th><th>Tarefa</th><th style="width:190px;">Dias</th><th style="width:105px;">Grupo</th>
              <th style="width:70px;">Ativa</th><th style="width:200px;">Ações</th></tr></thead><tbody id="tcPBody"></tbody></table>
          </div>
          <div class="tc-foot"><span class="tc-hint">O plano de cada dia é criado às 00:05 a partir destas tarefas. Ao gravar, ativar, desativar ou remover, o plano de hoje
            também é acertado, sem mexer nas tarefas já realizadas. O histórico dos dias anteriores fica sempre guardado.</span></div>
        </div>
        <div id="tcPForm" style="display:none; flex-direction:column; min-height:0; flex:1;">
          <div class="tc-form" id="tcFGrid">
            <label class="c4"><span>Tarefa <em>*</em></span><input type="text" id="tcFTitle" maxlength="150" placeholder="Ex.: Limpeza e Manutenção (ABSC 01)"></label>
            <label class="c2"><span>Categoria</span><select id="tcFCat"></select></label>
            <label class="c2"><span>Início</span><input type="time" id="tcFStart"></label>
            <label class="c2"><span>Fim</span><input type="time" id="tcFEnd"></label>
            <label class="c2"><span>Prioridade</span><select id="tcFPr"><option>Normal</option><option>Média</option><option>Alta</option></select></label>
            <div class="c6 fld"><span>Dias da semana <em>*</em></span>
              <div class="tc-days" id="tcFDays">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((d, i) => `<button type="button" data-wd="${i + 1}">${d}</button>`).join('')}
                <span class="sep"></span><button type="button" class="q" data-wq="1,2,3,4,5,6,7">Todos</button><button type="button" class="q" data-wq="1,2,3,4,5">Dias úteis</button>
                <button type="button" class="q" data-wq="6,7">Fim de semana</button><button type="button" class="q" data-wq="">Limpar</button></div></div>
            <div class="c3 fld"><span>Para quem</span>
              <div class="tc-seg" id="tcFGrp"><button type="button" data-g="EIP">EIP</button><button type="button" data-g="Profissional">Profissionais</button><button type="button" data-g="EIP,Profissional">Todos</button></div></div>
            <div class="c3 fld"><span>Período (opcional)</span>
              <div style="display:flex; gap:8px; align-items:center;"><input type="date" id="tcFFrom" title="Válida a partir de"><span class="tc-hint">até</span><input type="date" id="tcFTo" title="Válida até"></div></div>
            <label class="c6"><span>Detalhe / instruções</span><textarea id="tcFDet" maxlength="1000" placeholder="O que fazer, material, local… (aparece na Mobile ao abrir a tarefa)"></textarea></label>
            <label class="c3 tc-check"><input type="checkbox" id="tcFActive" checked>Tarefa ativa</label>
            <label class="c3 tc-check"><input type="checkbox" id="tcFToday" checked>Aplicar também ao plano de hoje</label>
            <div class="tc-err" id="tcFErr" hidden></div>
          </div>
          <div class="tc-foot"><div class="row"><span class="tc-hint" id="tcFInfo"></span>
            <div class="tc-acts"><button type="button" class="tc-act" id="tcFBack"><i class="fa-solid fa-arrow-left"></i>Voltar à lista</button>
              <button type="button" class="tc-act ok" id="tcFSave"><i class="fa-solid fa-floppy-disk"></i>Gravar</button></div></div></div>
        </div>
      </div>`;
    document.body.appendChild(plan);
  }

  /* ----------------------------- supabase ----------------------------- */
  function headers(extra) {
    return {...getSupabaseHeaders(), 'Content-Type': 'application/json', 'Accept': 'application/json', ...(extra || {})};
  }
  async function rest(path, options = {}) {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {...options, headers: headers(options.headers)});
    const text = await r.text();
    let data = null;
    if (text) { try { data = JSON.parse(text); } catch { data = text; } }
    if (!r.ok) throw new Error(data?.message || data?.hint || text || `HTTP ${r.status}`);
    return data;
  }
  /* push à Mobile (o sendPush exige o token da sessão, como no resto do FOMIO) */
  function push(nint, message) {
    const n = Number(nint);
    if (!Number.isFinite(n) || n <= 0) return;
    const tk = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    fetch(PUSH_API, {method: 'POST', headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${tk}`},
                     body: JSON.stringify({recipient_nint: n, tipo: 'aviso', pagina: 'MyTickets', sender_name: 'Tickets', message_text: message})})
      .catch(e => console.warn('[CONTROLO TAREFAS] push:', e));
  }
  function popup(id, msg) { if (typeof showPopup === 'function') showPopup(id, msg); }

  /* período escolhido -> [início, fim] (datas ISO, fim exclusivo) */
  function range() {
    if (S.day) {
      const a = new Date(Date.UTC(S.year, S.month - 1, S.day)), b = new Date(Date.UTC(S.year, S.month - 1, S.day + 1));
      return [a.toISOString().slice(0, 10), b.toISOString().slice(0, 10)];
    }
    return [`${S.year}-${pad(S.month)}-01`, S.month === 12 ? `${S.year + 1}-01-01` : `${S.year}-${pad(S.month + 1)}-01`];
  }

  async function load() {
    if (!corp() || typeof getSupabaseHeaders !== 'function') return;
    const [a, b] = range();
    const c = encodeURIComponent(corp());
    try {
      const [tasks, tkPeriod, tkOpen, tkClosed] = await Promise.all([
        rest(`daily_tasks?select=id,task_date,title,detail,category,start_time,end_time,status,completed_at,completed_by,link&corp_oper_nr=eq.${c}` +
             `&task_date=gte.${a}&task_date=lt.${b}&order=task_date.desc,start_time.asc.nullsfirst,title.asc`),
        /* tickets criados no período (hora de Lisboa ~ UTC: margem de 1h nas pontas chega) */
        rest(`tickets?select=*&corp_oper_nr=eq.${c}&created_at=gte.${a}T00:00:00%2B01:00&created_at=lt.${b}T00:00:00%2B00:00&order=created_at.desc`),
        rest(`tickets?select=*&corp_oper_nr=eq.${c}&closed_at=is.null&order=created_at.desc&limit=500`),
        /* fechados: todos, de qualquer dia (os 500 mais recentes) */
        rest(`tickets?select=*&corp_oper_nr=eq.${c}&closed_at=not.is.null&order=closed_at.desc&limit=500`)
      ]);
      S.tasks = Array.isArray(tasks) ? tasks : [];
      const map = new Map();
      [...(tkPeriod || []), ...(tkOpen || []), ...(tkClosed || [])].forEach(t => map.set(t.id, t));
      S.tickets = [...map.values()].sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
      /* títulos das tarefas dos tickets (podem ser de outros dias) */
      const ids = [...new Set(S.tickets.map(t => t.task_id).filter(Number.isFinite))].filter(id => !S.taskTitles[id]);
      S.tasks.forEach(t => { S.taskTitles[t.id] = t; });
      if (ids.length) {
        const more = await rest(`daily_tasks?select=id,task_date,title,start_time&id=in.(${ids.join(',')})`).catch(() => []);
        (more || []).forEach(t => { S.taskTitles[t.id] = t; });
      }
      /* n.º de comentários por ticket */
      const tkIds = S.tickets.map(t => t.id);
      S.comments = {};
      if (tkIds.length) {
        const cm = await rest(`ticket_comments?select=ticket_id&ticket_id=in.(${tkIds.join(',')})`).catch(() => []);
        (cm || []).forEach(x => { S.comments[x.ticket_id] = (S.comments[x.ticket_id] || 0) + 1; });
      }
      S.loaded = true;
      render();
    } catch (e) {
      console.error('[CONTROLO TAREFAS]', e);
      $('tcTaskBody').innerHTML = `<tr><td class="ufx-empty" colspan="6">Não foi possível carregar: ${esc(e.message)}</td></tr>`;
      $('tcTkBody').innerHTML = '<tr><td class="ufx-empty" colspan="6">—</td></tr>';
    }
  }

  /* ----------------------------- estado de cada tarefa ----------------------------- */
  function taskState(t) {
    if (DONE_RE.test(norm(t.status)) || t.completed_at) return {k: 'ok', label: 'Realizada', done: true};
    if (t.task_date < today.iso) return {k: 'no', label: 'Não realizada', done: false};
    /* hoje, depois do fim do turno D (20:00): o que ficou por fazer conta como não realizada */
    const nowHm = lisbonParts().hm;
    if (t.task_date === today.iso && nowHm >= END_OF_SHIFT && (!t.start_time || hm(t.start_time) < END_OF_SHIFT)) return {k: 'no', label: 'Não realizada', done: false};
    /* em atraso: já passou a hora de fim (ou, sem fim, a de início) e ainda não foi feita */
    const lim = t.end_time || t.start_time;
    if (t.task_date === today.iso && lim && String(lim).slice(0, 5) < lisbonParts().hm) return {k: 'late', label: 'Em atraso', done: false};
    return {k: 'todo', label: 'Por realizar', done: false};
  }
  const group = link => {
    const l = norm(link), e = !l || l.includes('eip'), p = !l || l.includes('profission');
    return e && p ? 'Todos' : e ? 'EIP' : 'Profissionais';
  };
  const hm = v => v ? String(v).slice(0, 5) : '';
  const closed = t => !!t.closed_at || CLOSED_RE.test(norm(t.status));
  /* de minuto a minuto: se alguma tarefa mudou de estado (em atraso, 20:00, mudança de dia), volta a desenhar */
  setInterval(() => {
    if (!S.loaded || !page || !page.offsetParent || S.open) return;
    if (stateSig() !== lastStateSig) render();
  }, 60000);

  /* ----------------------------- desenhar ----------------------------- */
  let lastStateSig = '';
  const stateSig = () => S.tasks.map(t => taskState(t).k).join('');
  function render() {
    lastStateSig = stateSig();
    $('tcYear').textContent = S.year;
    page.querySelectorAll('#tcMonths .ufx-pill').forEach(b => b.classList.toggle('on', Number(b.dataset.m) === S.month));
    const nDays = new Date(S.year, S.month, 0).getDate();
    if (S.day > nDays) S.day = nDays;
    $('tcDay').innerHTML = `<option value="0">Todos os dias</option>` +
      Array.from({length: nDays}, (_, i) => `<option value="${i + 1}"${S.day === i + 1 ? ' selected' : ''}>Dia ${i + 1}</option>`).join('');
    if (!S.day) $('tcDay').value = '0';
    $('tcPeriod').innerHTML = `Período: <b>${S.day ? `${pad(S.day)} de ` : ''}${MONTHS_FULL[S.month - 1]} de ${S.year}</b>`;
    page.querySelectorAll('#tcTaskPills .ufx-pill').forEach(b => b.classList.toggle('on', b.dataset.tf === S.taskFilter));
    page.querySelectorAll('#tcTkPills .ufx-pill').forEach(b => b.classList.toggle('on', b.dataset.tk === S.ticketFilter));
    if (!S.loaded) return;

    /* KPIs */
    const st = S.tasks.map(t => ({t, s: taskState(t)}));
    $('tcKAll').textContent = st.length;
    const nDone = st.filter(x => x.s.done).length;
    $('tcKDone').textContent = st.length ? `${nDone} · ${Math.round(nDone / st.length * 100)}%` : '0';
    $('tcKNo').textContent = st.filter(x => x.s.k === 'no').length;
    $('tcKLate').textContent = st.filter(x => x.s.k === 'late').length;
    $('tcKTk').textContent = S.tickets.filter(t => !closed(t)).length;

    /* tarefas */
    const q = norm(S.q);
    const rows = st.filter(({t, s}) => (S.taskFilter === 'todas' || (S.taskFilter === 'realizadas' ? s.done : S.taskFilter === 'atraso' ? s.k === 'late' : !s.done))
      && (!q || norm(t.title).includes(q) || norm(t.completed_by).includes(q) || norm(t.category).includes(q)));
    $('tcTaskCount').textContent = `(${rows.length})`;
    $('tcTaskBody').innerHTML = rows.length ? rows.map(({t, s}) => {
      const time = t.start_time && t.end_time ? `${hm(t.start_time)} – ${hm(t.end_time)}` : hm(t.start_time) || hm(t.end_time) || '—';
      const by = s.done ? `${esc(t.completed_by || '—')}${t.completed_at ? `<span class="tc-sub">às ${esc(lisbonParts(new Date(t.completed_at)).hm)}</span>` : ''}` : '<span class="tc-sub">—</span>';
      return `<tr><td>${fmtDate(t.task_date)}</td><td>${esc(time)}</td>
        <td><b>${esc(t.title)}</b>${t.category ? `<span class="tc-sub">${esc(t.category)}</span>` : ''}</td>
        <td><span class="tc-grp">${group(t.link)}</span></td><td><span class="tc-tag ${s.k}">${s.label}</span></td><td>${by}</td>
        <td>${s.k === 'no' || s.k === 'late' ? (() => { const n = S.tickets.filter(k => k.recipient_nint && (k.task_id === t.id || (k.task_ids || []).map(Number).includes(t.id))).length;
              return `<button type="button" class="tc-act send" data-send="${t.id}" title="${n ? n + ' ticket(s) já enviado(s) sobre esta tarefa' : 'Enviar ticket a quem estava de serviço'}"><i class="fa-solid fa-paper-plane"></i>Enviar ticket${n ? `<em>${n}</em>` : ''}</button>`; })()
            : '<span class="tc-sub">—</span>'}</td></tr>`;
    }).join('') : `<tr><td class="ufx-empty" colspan="7">Sem tarefas ${S.taskFilter === 'todas' ? 'neste período' : 'com este filtro'}.</td></tr>`;

    /* "Enviar tickets do dia": só com um dia escolhido e tarefas por realizar nesse dia */
    const dayOpen = S.day ? st.filter(x => x.s.k === 'no' || x.s.k === 'late').length : 0;
    $('tcDayBtn').disabled = !dayOpen;
    $('tcDayBtn').title = !S.day ? 'Escolha um dia para enviar os tickets das tarefas por realizar desse dia'
                        : dayOpen ? `Enviar tickets das ${dayOpen} tarefa(s) por realizar deste dia` : 'Não há tarefas por realizar neste dia';

    /* tickets */
    const [a, b] = range();
    const inPeriod = t => { const d = lisbonParts(new Date(t.created_at)).iso; return d >= a && d < b; };
    const tks = S.tickets.filter(t => S.ticketFilter === 'abertos' ? !closed(t) : S.ticketFilter === 'fechados' ? closed(t) : inPeriod(t));
    /* fechados: os mais recentes primeiro (pela data em que foram fechados) */
    if (S.ticketFilter === 'fechados') tks.sort((x, y) => String(y.closed_at || '').localeCompare(String(x.closed_at || '')));
    $('tcTkCount').textContent = `(${tks.length})`;
    $('tcTkBody').innerHTML = tks.length ? tks.map(t => {
      const task = S.taskTitles[t.task_id];
      const taskTxt = task ? `<b>${esc(task.title)}</b><span class="tc-sub">${fmtDate(task.task_date)}${task.start_time ? ' · ' + hm(task.start_time) : ''}</span>`
                           : `<b>${esc(String(t.title || '').replace(/^Tarefa:\s*/, ''))}</b>`;
      const isClosed = closed(t), nc = S.comments[t.id] || 0;
      const state = isClosed ? `<span class="tc-tag closed"><i class="fa-solid fa-check"></i>Fechado</span><span class="tc-sub">${esc(t.closed_by || '')}${t.closed_at ? ' · ' + fmtStamp(t.closed_at) : ''}</span>`
                             : '<span class="tc-tag open"><i class="fa-solid fa-hourglass-half"></i>Por tratar</span>';
      const acts = isClosed
        ? `<button type="button" class="tc-act" data-chat="${t.id}"><i class="fa-solid fa-comments"></i>Ver conversa${nc ? `<em>${nc}</em>` : ''}</button>`
        : `<button type="button" class="tc-act ok" data-ack="${t.id}"><i class="fa-solid fa-check-double"></i>Tomei Conhecimento</button>
           <button type="button" class="tc-act" data-chat="${t.id}"><i class="fa-solid fa-comment"></i>Comentar${nc ? `<em>${nc}</em>` : ''}</button>`;
      return `<tr><td>${fmtStamp(t.created_at)}</td><td>${taskTxt}</td>
        <td>${esc(t.created_by || '—')}${t.recipient_nint ? `<span class="tc-sub"><span class="tc-to">→</span> Para ${esc(t.recipient_name || '')} · Nº ${esc(t.recipient_nint)}</span>`
                                                         : t.created_nint ? `<span class="tc-sub">Nº ${esc(t.created_nint)}</span>` : ''}</td>
        <td><div class="tc-desc">${esc(t.description || '')}</div></td><td>${state}</td><td><div class="tc-acts">${acts}</div></td></tr>`;
    }).join('') : `<tr><td class="ufx-empty" colspan="6">${S.ticketFilter === 'abertos' ? 'Não há tickets por tratar. 👍' : S.ticketFilter === 'fechados' ? 'Ainda não há tickets fechados.' : 'Sem tickets neste período.'}</td></tr>`;
  }

  /* ----------------------------- ações ----------------------------- */
  async function acknowledge(id, btn) {
    const t = S.tickets.find(x => x.id === id);
    if (!t || S.busy) return;
    S.busy = true; btn.disabled = true;
    try {
      await rest(`tickets?id=eq.${id}`, {method: 'PATCH', headers: {'Prefer': 'return=minimal'}, body: JSON.stringify({status: 'closed'})});
      const me = sessionStorage.getItem('currentUserDisplay') || sessionStorage.getItem('currentUserName') || 'O Comando';
      push(t.recipient_nint || t.created_nint, `O ticket "${String(t.title || '').replace(/^Tarefa:\s*/, '')}" foi fechado: Tomei conhecimento · ${me}.`);
      popup('popup-success', 'Ticket fechado. O elemento foi avisado.');
      await load();
    } catch (e) {
      popup('popup-danger', `Não foi possível fechar o ticket.<br><small>${esc(e.message)}</small>`);
    } finally { S.busy = false; btn.disabled = false; }
  }

  async function openChat(id) {
    const t = S.tickets.find(x => x.id === id);
    if (!t) return;
    S.open = t;
    $('tcMTitle').textContent = String(t.title || 'Ticket').replace(/^Tarefa:\s*/, 'Ticket · ');
    $('tcMText').value = ''; syncCount();
    $('tcMFoot').querySelector('textarea').hidden = closed(t);
    $('tcMFoot').querySelector('.row').hidden = closed(t);
    $('tcMBody').innerHTML = '<div class="tc-none">A carregar a conversa…</div>';
    modal.hidden = false;
    if (!closed(t)) setTimeout(() => $('tcMText').focus(), 60);
    await drawChat();
  }
  async function drawChat() {
    const t = S.open;
    if (!t) return;
    let list = [];
    try { list = await rest(`ticket_comments?select=*&ticket_id=eq.${t.id}&order=created_at.asc`) || []; } catch (e) { console.warn(e); }
    $('tcMBody').innerHTML =
      `<div class="tc-orig"><small>${esc(t.created_by || 'Elemento')}${t.recipient_nint ? ` → ${esc(t.recipient_name || 'Nº ' + t.recipient_nint)}` : ''} · ${fmtStamp(t.created_at)}</small>${esc(t.description || '')}</div>` +
      (list.length ? list.map(c => `<div class="tc-msg ${c.origin === 'mobile' ? 'mobile' : 'online'}"><small>${esc(c.author_name || '')} · ${fmtStamp(c.created_at)}</small>${esc(c.body)}</div>`).join('')
                   : '<div class="tc-none">Ainda sem comentários.</div>') +
      (closed(t) ? `<div class="tc-closed-note">Ticket fechado${t.closed_by ? ' por ' + esc(t.closed_by) : ''}${t.closed_at ? ' · ' + fmtStamp(t.closed_at) : ''}.</div>` : '');
    $('tcMBody').scrollTop = $('tcMBody').scrollHeight;
  }
  function syncCount() {
    const v = $('tcMText').value;
    $('tcMCount').textContent = `${v.length} / 2000`;
    $('tcMSend').disabled = S.busy || v.trim().length < 2;
  }
  async function sendComment() {
    const t = S.open, text = $('tcMText').value.trim();
    if (!t || S.busy || text.length < 2) return;
    S.busy = true; syncCount();
    try {
      await rest('ticket_comments', {method: 'POST', headers: {'Prefer': 'return=minimal'},
                                     body: JSON.stringify({ticket_id: t.id, corp_oper_nr: corp(), body: text})});
      const me = sessionStorage.getItem('currentUserDisplay') || sessionStorage.getItem('currentUserName') || 'Comando';
      push(t.recipient_nint || t.created_nint, `${me}: ${text.length > 160 ? text.slice(0, 157) + '…' : text}`);
      $('tcMText').value = '';
      S.comments[t.id] = (S.comments[t.id] || 0) + 1;
      await drawChat();
      render();
    } catch (e) {
      popup('popup-danger', `Não foi possível enviar o comentário.<br><small>${esc(e.message)}</small>`);
    } finally { S.busy = false; syncCount(); }
  }
  const closeChat = () => { modal.hidden = true; S.open = null; };

  /* --------- enviar ticket a quem estava de serviço (turno D) no dia da tarefa (SQL 83) --------- */
  const SEND = {task: null, to: [], busy: false, day: null, ids: new Set(), tasks: [], seq: 0};
  async function rpc(fn, body) {
    return rest(`rpc/${fn}`, {method: 'POST', body: JSON.stringify(body)});
  }
  async function openSend(id) {
    const t = S.tasks.find(x => x.id === id);
    if (!t) return;
    SEND.day = null;
    SEND.task = t; SEND.to = [];
    const time = t.start_time && t.end_time ? `${hm(t.start_time)} – ${hm(t.end_time)}` : hm(t.start_time) || '';
    const s = taskState(t);
    $('tcSTitle').textContent = `Enviar ticket · ${t.title}`;
    $('tcSText').value = `A tarefa "${t.title}" de ${fmtDate(t.task_date)}${time ? ' (' + time + ')' : ''} ficou como "${s.label}". Indica o motivo, por favor.`;
    const draw = chips => {
      $('tcSBody').innerHTML = `<div class="tc-sinfo"><b>${esc(t.title)}</b><span>${fmtDate(t.task_date)}${time ? ' · ' + esc(time) : ''} · ${esc(group(t.link))} · ${esc(s.label)}</span></div>
        <div class="tc-slabel">Recebem (turno D a ${fmtDate(t.task_date)} · ${esc(group(t.link))})</div>${chips}`;
    };
    draw('<div class="tc-none">A procurar quem estava de serviço…</div>');
    sendBox.hidden = false;
    syncSend();
    try {
      SEND.to = await rpc('cb360_task_ticket_recipients', {p_task_id: t.id}) || [];
      draw(SEND.to.length ? `<div class="tc-chips">${SEND.to.map(r => `<span class="tc-chip"><b>${esc(r.n_int)}</b>${esc(r.name)}</span>`).join('')}</div>`
                          : '<div class="tc-none">Não há ninguém com turno D nesse dia neste grupo. Confirme as escalas.</div>');
    } catch (e) {
      draw(`<div class="tc-none">Não foi possível ver quem estava de serviço.<br><small>${esc(e.message)}</small></div>`);
    }
    syncSend();
    setTimeout(() => $('tcSText').focus(), 60);
  }
  function syncSend() {
    const v = $('tcSText').value, max = SEND.day ? 1000 : 2000;
    $('tcSCount').textContent = `${v.length} / ${max}`;
    $('tcSSend').disabled = SEND.busy || !SEND.to.length || (SEND.day ? v.length > max : v.trim().length < 2);
    $('tcSSend').innerHTML = `<i class="fa-solid fa-paper-plane"></i>${SEND.day ? 'Enviar tickets' : 'Enviar ticket'}${SEND.to.length > 1 ? ` a ${SEND.to.length} elementos` : ''}`;
  }
  async function doSend() {
    if (SEND.day) return doSendDay();
    const t = SEND.task, text = $('tcSText').value.trim();
    if (!t || SEND.busy || !SEND.to.length || text.length < 2) return;
    SEND.busy = true; syncSend();
    try {
      const sent = await rpc('cb360_task_ticket_send', {p_task_id: t.id, p_message: text}) || [];
      const st = taskState(t).label;
      sent.forEach(r => push(r.recipient_nint, `${meShort()} enviou um ticket: "${t.title}" de ${ddmm(t.task_date)} ficou como "${st}". Abre "Os meus tickets" para responder.`));
      closeSend();
      popup('popup-success', sent.length ? `Ticket enviado a ${sent.length} elemento${sent.length === 1 ? '' : 's'}.` : 'Não havia ninguém de serviço para receber.');
      await load();
    } catch (e) {
      popup('popup-danger', `Não foi possível enviar o ticket.<br><small>${esc(e.message)}</small>`);
    } finally { SEND.busy = false; syncSend(); }
  }
  /* nome curto de quem envia (primeiro e último nome) e data curta, para as push */
  const meShort = () => { const w = String(sessionStorage.getItem('currentUserDisplay') || sessionStorage.getItem('currentUserName') || '').trim().split(/\s+/).filter(Boolean);
                          return w.length > 1 ? `${w[0]} ${w[w.length - 1]}` : (w[0] || 'O Comando'); };
  const ddmm = iso => fmtDate(iso).slice(0, 5);
  const closeSend = () => { sendBox.hidden = true; SEND.task = null; SEND.to = []; SEND.day = null; $('tcSText').maxLength = 2000; };

  /* ---- o dia todo: um ticket por elemento com as tarefas dele ---- */
  function openSendDay() {
    if (!S.day) return;
    const iso = `${S.year}-${pad(S.month)}-${pad(S.day)}`;
    SEND.task = null; SEND.day = iso; SEND.to = [];
    SEND.tasks = S.tasks.filter(t => String(t.task_date).slice(0, 10) === iso && ['no', 'late'].includes(taskState(t).k))
                        .sort((x, y) => String(x.start_time || '').localeCompare(String(y.start_time || '')));
    SEND.ids = new Set(SEND.tasks.map(t => t.id));
    $('tcSTitle').textContent = `Enviar tickets do dia · ${fmtDate(iso)}`;
    $('tcSText').maxLength = 1000;
    $('tcSText').value = 'Indica o motivo, por favor.';
    sendBox.hidden = false;
    drawDay();
    previewDay();
  }
  function drawDay(chips) {
    const tasks = SEND.tasks.map(t => {
      const time = t.start_time && t.end_time ? `${hm(t.start_time)} – ${hm(t.end_time)}` : hm(t.start_time) || '—';
      const on = SEND.ids.has(t.id);
      return `<label class="tc-dtask${on ? '' : ' off'}"><input type="checkbox" data-dt="${t.id}"${on ? ' checked' : ''}><span class="tm">${esc(time)}</span><b>${esc(t.title)}</b><span class="gr">${esc(group(t.link))} · ${esc(taskState(t).label)}</span></label>`;
    }).join('');
    $('tcSBody').innerHTML = `<div class="tc-slabel">Tarefas por realizar (${SEND.ids.size} de ${SEND.tasks.length} escolhidas)</div><div class="tc-dlist">${tasks}</div>
      <div class="tc-slabel">Recebem (turno D a ${fmtDate(SEND.day)}) · um ticket cada um, só com as tarefas do seu grupo</div>
      <div id="tcSTo">${chips || '<div class="tc-none">A procurar quem estava de serviço…</div>'}</div>
      <div class="tc-slabel">Mensagem no fim do ticket (opcional)</div>`;
    syncSend();
  }
  async function previewDay() {
    const seq = ++SEND.seq;
    SEND.to = [];
    syncSend();
    if (!SEND.ids.size) { $('tcSTo').innerHTML = '<div class="tc-none">Escolha pelo menos uma tarefa.</div>'; return; }
    $('tcSTo').innerHTML = '<div class="tc-none">A procurar quem estava de serviço…</div>';
    try {
      const to = await rpc('cb360_day_tickets_preview', {p_date: SEND.day, p_task_ids: [...SEND.ids]}) || [];
      if (seq !== SEND.seq) return;
      SEND.to = to;
      $('tcSTo').innerHTML = to.length
        ? `<div class="tc-chips">${to.map(r => { const n = (r.task_ids || []).length; return `<span class="tc-chip" title="${esc(r.tasks || '')}"><b>${esc(r.n_int)}</b>${esc(r.name)}<small>· ${n} tarefa${n === 1 ? '' : 's'}</small></span>`; }).join('')}</div>`
        : '<div class="tc-none">Não há ninguém com turno D nesse dia nestes grupos. Confirme as escalas.</div>';
    } catch (e) {
      if (seq !== SEND.seq) return;
      $('tcSTo').innerHTML = `<div class="tc-none">Não foi possível ver quem estava de serviço.<br><small>${esc(e.message)}</small></div>`;
    }
    syncSend();
  }
  async function doSendDay() {
    const note = $('tcSText').value.trim();
    if (SEND.busy || !SEND.to.length || !SEND.ids.size) return;
    SEND.busy = true; syncSend();
    try {
      const sent = await rpc('cb360_day_tickets_send', {p_date: SEND.day, p_task_ids: [...SEND.ids], p_note: note}) || [];
      sent.forEach(r => push(r.recipient_nint, `${meShort()} enviou um ticket com ${r.n_tasks} tarefa${r.n_tasks === 1 ? '' : 's'} de ${ddmm(SEND.day)} por realizar. Abre "Os meus tickets" para responder.`));
      closeSend();
      popup('popup-success', sent.length ? `Enviados ${sent.length} ticket${sent.length === 1 ? '' : 's'} (um por elemento).` : 'Não havia ninguém de serviço para receber.');
      await load();
    } catch (e) {
      popup('popup-danger', `Não foi possível enviar os tickets.<br><small>${esc(e.message)}</small>`);
    } finally { SEND.busy = false; syncSend(); }
  }

  /* ======================= GERIR TAREFAS (tarefas-modelo) ======================= */
  const WD = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const CATS = ['Checklist', 'Formatura', 'Instrução', 'Limpeza', 'Manutenção', 'Treino'];
  const WD_FULL = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  const P = {list: [], filter: 'todas', q: '', edit: null, days: new Set(), grp: 'EIP,Profissional', busy: false, confirm: null, dirty: false};
  const todayIsoDow = () => { const [y, m, d] = today.iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay() || 7; };
  const normLink = l => { const g = group(l); return g === 'Todos' ? 'EIP,Profissional' : g === 'EIP' ? 'EIP' : 'Profissional'; };
  const appliesToday = t => !!t.active && (t.weekdays || []).map(Number).includes(todayIsoDow())
    && (!t.valid_from || today.iso >= String(t.valid_from).slice(0, 10)) && (!t.valid_to || today.iso <= String(t.valid_to).slice(0, 10));
  const showPlanView = v => { $('tcPList').style.display = v === 'list' ? 'flex' : 'none'; $('tcPForm').style.display = v === 'form' ? 'flex' : 'none'; };

  async function openPlan() {
    plan.hidden = false; P.confirm = null; showPlanView('list');
    $('tcPTitle').textContent = 'Gerir Tarefas · Plano de Atividades Diárias';
    $('tcPBody').innerHTML = '<tr><td class="ufx-empty" colspan="6">A carregar…</td></tr>';
    await loadPlan();
  }
  async function loadPlan() {
    try {
      P.list = await rest(`daily_task_templates?select=*&corp_oper_nr=eq.${encodeURIComponent(corp())}&order=start_time.asc.nullsfirst,title.asc`) || [];
      drawPlan();
    } catch (e) {
      $('tcPBody').innerHTML = `<tr><td class="ufx-empty" colspan="6">Não foi possível carregar: ${esc(e.message)}</td></tr>`;
    }
  }
  function drawPlan() {
    plan.querySelectorAll('#tcPPills .ufx-pill').forEach(b => b.classList.toggle('on', b.dataset.pf === P.filter));
    const q = norm(P.q);
    const rows = P.list.filter(t => (P.filter === 'todas' || (P.filter === 'ativas' ? t.active : !t.active))
      && (!q || norm(t.title).includes(q) || norm(t.category).includes(q)));
    $('tcPBody').innerHTML = rows.length ? rows.map(t => {
      const time = t.start_time && t.end_time ? `${hm(t.start_time)} – ${hm(t.end_time)}` : hm(t.start_time) || '—';
      const wds = (t.weekdays || []).map(Number);
      const days = `<span class="tc-wd" title="${esc(wds.map(d => WD_FULL[d - 1]).join(', '))}">${WD.map((d, i) => `<i class="${wds.includes(i + 1) ? 'on' : ''}">${d}</i>`).join('')}</span>`;
      const period = t.valid_from || t.valid_to ? `<span class="tc-sub">${t.valid_from ? 'de ' + fmtDate(t.valid_from) : ''}${t.valid_to ? ' até ' + fmtDate(t.valid_to) : ''}</span>` : '';
      const acts = P.confirm === t.id
        ? `<div class="tc-confirm">Remover?<button type="button" class="tc-act danger solid" data-pdelok="${t.id}">Sim, remover</button><button type="button" class="tc-act" data-pdelno="1">Não</button></div>`
        : `<div class="tc-acts"><button type="button" class="tc-act" data-pedit="${t.id}"><i class="fa-solid fa-pen"></i>Editar</button>
             <button type="button" class="tc-act danger" data-pdel="${t.id}"><i class="fa-solid fa-trash"></i>Remover</button></div>`;
      return `<tr class="${t.active ? '' : 'off'}"><td>${esc(time)}</td>
        <td><b>${esc(t.title)}</b>${t.category || t.priority && t.priority !== 'Normal' ? `<span class="tc-sub">${esc([t.category, t.priority !== 'Normal' ? 'Prioridade ' + t.priority : ''].filter(Boolean).join(' · '))}</span>` : ''}${period}</td>
        <td>${days}</td><td><span class="tc-grp">${group(t.link)}</span></td>
        <td><button type="button" class="tc-sw${t.active ? ' on' : ''}" data-ptog="${t.id}" title="${t.active ? 'Desativar' : 'Ativar'}" aria-label="${t.active ? 'Desativar' : 'Ativar'}"></button></td>
        <td>${acts}</td></tr>`;
    }).join('') : `<tr><td class="ufx-empty" colspan="6">${P.list.length ? 'Sem tarefas com este filtro.' : 'Ainda não há tarefas no plano. Use “Nova tarefa”.'}</td></tr>`;
  }

  /* ---- formulário ---- */
  function openForm(t) {
    P.edit = t || null;
    $('tcPTitle').textContent = t ? `Editar tarefa · ${t.title}` : 'Nova tarefa · Plano de Atividades Diárias';
    $('tcFTitle').value = t?.title || '';
    $('tcFStart').value = hm(t?.start_time);
    $('tcFEnd').value = hm(t?.end_time);
    const pr = t?.priority || 'Normal';
    $('tcFPr').value = ['Normal', 'Média', 'Alta'].includes(pr) ? pr : 'Normal';
    P.days = new Set((t?.weekdays || (t ? [] : [1, 2, 3, 4, 5, 6, 7])).map(Number));
    P.grp = t ? normLink(t.link) : 'EIP,Profissional';
    $('tcFFrom').value = t?.valid_from ? String(t.valid_from).slice(0, 10) : '';
    $('tcFTo').value = t?.valid_to ? String(t.valid_to).slice(0, 10) : '';
    $('tcFDet').value = t?.detail || '';
    $('tcFActive').checked = t ? !!t.active : true;
    $('tcFToday').checked = true;
    /* categorias: as base + as que já existem no plano (para não perder nenhuma) */
    const cats = [...new Set([...CATS, ...P.list.map(x => x.category).filter(Boolean)])].sort((x, y) => x.localeCompare(y, 'pt'));
    $('tcFCat').innerHTML = '<option value="">— Sem categoria —</option>' + cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    $('tcFCat').value = t?.category || '';
    $('tcFErr').hidden = true;
    $('tcFInfo').textContent = t ? `Criada em ${fmtStamp(t.created_at)}` : '';
    drawForm();
    showPlanView('form');
    setTimeout(() => $('tcFTitle').focus(), 60);
  }
  function drawForm() {
    plan.querySelectorAll('#tcFDays [data-wd]').forEach(b => b.classList.toggle('on', P.days.has(Number(b.dataset.wd))));
    plan.querySelectorAll('#tcFGrp button').forEach(b => b.classList.toggle('on', b.dataset.g === P.grp));
  }
  function formError(msg) { $('tcFErr').innerHTML = msg; $('tcFErr').hidden = !msg; }

  /* acerta o plano de HOJE com a tarefa-modelo (nunca mexe em tarefas já realizadas nem em dias anteriores) */
  async function syncToday(t, removed) {
    const c = encodeURIComponent(corp());
    const rows = await rest(`daily_tasks?select=id,status,completed_at,start_time&corp_oper_nr=eq.${c}&template_id=eq.${t.id}&task_date=eq.${today.iso}`) || [];
    const cur = rows[0];
    const done = cur && (DONE_RE.test(norm(cur.status)) || cur.completed_at);
    if (done) return 'feita';
    const should = !removed && appliesToday(t);
    if (cur && !should) {
      await rest(`daily_tasks?id=eq.${cur.id}&completed_at=is.null`, {method: 'DELETE', headers: {'Prefer': 'return=minimal'}});
      return 'removida';
    }
    if (!should) return '';
    const fields = {title: t.title, detail: t.detail || null, category: t.category || null, priority: t.priority || 'Normal',
                    start_time: t.start_time || null, end_time: t.end_time || null, link: t.link};
    if (cur) {
      /* se a hora mudou, volta a avisar (push 10 min antes da nova hora) */
      if (hm(cur.start_time) !== hm(t.start_time)) fields.notified_at = null;
      await rest(`daily_tasks?id=eq.${cur.id}&completed_at=is.null`, {method: 'PATCH', headers: {'Prefer': 'return=minimal'}, body: JSON.stringify(fields)});
      return 'atualizada';
    }
    /* hora já passada: não cria hoje (ficava logo "em atraso" e sem aviso) */
    if (t.start_time && hm(t.start_time) < today.hm) return 'passou';
    await rest('daily_tasks?on_conflict=template_id,task_date', {method: 'POST', headers: {'Prefer': 'resolution=ignore-duplicates,return=minimal'},
      body: JSON.stringify({corp_oper_nr: corp(), template_id: t.id, task_date: today.iso, ...fields})});
    return 'criada';
  }
  const TODAY_MSG = {criada: ' Foi acrescentada ao plano de hoje.', atualizada: ' O plano de hoje foi atualizado.', removida: ' Saiu do plano de hoje.',
                     feita: ' A de hoje já estava realizada e ficou como estava.', passou: ' Hoje já passou a hora, por isso entra a partir do próximo dia.'};
  async function afterChange(msg) {
    popup('popup-success', msg);
    P.dirty = true;
    await loadPlan();
  }

  async function saveForm() {
    if (P.busy) return;
    const title = $('tcFTitle').value.trim().replace(/\s+/g, ' ');
    const start = $('tcFStart').value, end = $('tcFEnd').value, from = $('tcFFrom').value, to = $('tcFTo').value;
    const days = [...P.days].sort((a, b) => a - b);
    if (!title) return formError('Escreva o nome da tarefa.');
    if (!days.length) return formError('Escolha pelo menos um dia da semana.');
    if (start && end && end <= start) return formError('A hora de fim tem de ser depois da hora de início.');
    if (from && to && to < from) return formError('A data “até” tem de ser igual ou depois da data “de”.');
    formError('');
    const body = {title, category: $('tcFCat').value.trim() || null, priority: $('tcFPr').value, weekdays: days,
                  start_time: start || null, end_time: end || null, link: P.grp, valid_from: from || null, valid_to: to || null,
                  detail: $('tcFDet').value.trim() || null, active: $('tcFActive').checked};
    P.busy = true; $('tcFSave').disabled = true;
    try {
      let saved;
      if (P.edit) {
        saved = (await rest(`daily_task_templates?id=eq.${P.edit.id}&corp_oper_nr=eq.${encodeURIComponent(corp())}`,
                            {method: 'PATCH', headers: {'Prefer': 'return=representation'}, body: JSON.stringify(body)}) || [])[0];
      } else {
        saved = (await rest('daily_task_templates', {method: 'POST', headers: {'Prefer': 'return=representation'},
                                                     body: JSON.stringify({...body, corp_oper_nr: corp()})}) || [])[0];
      }
      if (!saved) throw new Error('Sem permissão para gravar.');
      let extra = '';
      if ($('tcFToday').checked) {
        try { extra = TODAY_MSG[await syncToday(saved)] || ''; }
        catch (e) { extra = ' (Não foi possível acertar o plano de hoje.)'; console.warn('[GERIR TAREFAS] hoje:', e); }
      }
      showPlanView('list');
      $('tcPTitle').textContent = 'Gerir Tarefas · Plano de Atividades Diárias';
      await afterChange(`Tarefa ${P.edit ? 'atualizada' : 'criada'}.${extra}`);
    } catch (e) {
      formError(`Não foi possível gravar.<br><small>${esc(e.message)}</small>`);
    } finally { P.busy = false; $('tcFSave').disabled = false; }
  }

  async function toggleTemplate(id, btn) {
    const t = P.list.find(x => x.id === id);
    if (!t || P.busy) return;
    P.busy = true; btn.disabled = true;
    try {
      const saved = (await rest(`daily_task_templates?id=eq.${id}&corp_oper_nr=eq.${encodeURIComponent(corp())}`,
                                {method: 'PATCH', headers: {'Prefer': 'return=representation'}, body: JSON.stringify({active: !t.active})}) || [])[0];
      if (!saved) throw new Error('Sem permissão.');
      let extra = '';
      try { extra = TODAY_MSG[await syncToday(saved)] || ''; } catch (e) { console.warn('[GERIR TAREFAS] hoje:', e); }
      await afterChange(`Tarefa ${saved.active ? 'ativada' : 'desativada'}.${extra}`);
    } catch (e) {
      popup('popup-danger', `Não foi possível alterar.<br><small>${esc(e.message)}</small>`);
    } finally { P.busy = false; btn.disabled = false; }
  }

  async function removeTemplate(id) {
    const t = P.list.find(x => x.id === id);
    if (!t || P.busy) return;
    P.busy = true;
    try {
      let extra = '';
      try { extra = TODAY_MSG[await syncToday(t, true)] || ''; } catch (e) { console.warn('[GERIR TAREFAS] hoje:', e); }
      await rest(`daily_task_templates?id=eq.${id}&corp_oper_nr=eq.${encodeURIComponent(corp())}`, {method: 'DELETE', headers: {'Prefer': 'return=minimal'}});
      P.confirm = null;
      await afterChange(`Tarefa removida do plano. O histórico dos dias anteriores mantém-se.${extra}`);
    } catch (e) {
      popup('popup-danger', `Não foi possível remover.<br><small>${esc(e.message)}</small>`);
    } finally { P.busy = false; }
  }

  function closePlan() {
    plan.hidden = true;
    if (P.dirty) { P.dirty = false; load(); }
  }

  /* ----------------------------- eventos ----------------------------- */
  page.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.y) { S.year += Number(b.dataset.y); load(); render(); return; }
    if (b.dataset.m) { S.month = Number(b.dataset.m); S.day = 0; load(); render(); return; }
    if (b.dataset.tf) { S.taskFilter = b.dataset.tf; render(); return; }
    if (b.dataset.tk) { S.ticketFilter = b.dataset.tk; render(); return; }
    if (b.dataset.ack) { acknowledge(Number(b.dataset.ack), b); return; }
    if (b.dataset.chat) { openChat(Number(b.dataset.chat)); return; }
    if (b.dataset.send) { openSend(Number(b.dataset.send)); return; }
  });
  $('tcDay').addEventListener('change', e => { S.day = Number(e.target.value) || 0; load(); render(); });
  $('tcSearch').addEventListener('input', e => { S.q = e.target.value; render(); });
  $('tcMClose').addEventListener('click', closeChat);
  $('tcMCancel').addEventListener('click', closeChat);
  modal.addEventListener('click', e => { if (e.target === modal) closeChat(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!modal.hidden) closeChat();
    else if (!sendBox.hidden) closeSend();
    else if (!plan.hidden) closePlan();
  });
  /* Gerir Tarefas */
  $('tcPlanBtn').addEventListener('click', openPlan);
  $('tcPClose').addEventListener('click', closePlan);
  plan.addEventListener('click', e => {
    if (e.target === plan) return closePlan();
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'tcPNew') return openForm(null);
    if (b.id === 'tcFBack') { showPlanView('list'); $('tcPTitle').textContent = 'Gerir Tarefas · Plano de Atividades Diárias'; return; }
    if (b.id === 'tcFSave') return saveForm();
    if (b.dataset.pf) { P.filter = b.dataset.pf; return drawPlan(); }
    if (b.dataset.pedit) return openForm(P.list.find(x => x.id === Number(b.dataset.pedit)));
    if (b.dataset.ptog) return toggleTemplate(Number(b.dataset.ptog), b);
    if (b.dataset.pdel) { P.confirm = Number(b.dataset.pdel); return drawPlan(); }
    if (b.dataset.pdelno) { P.confirm = null; return drawPlan(); }
    if (b.dataset.pdelok) return removeTemplate(Number(b.dataset.pdelok));
    if (b.dataset.wd) { const d = Number(b.dataset.wd); P.days.has(d) ? P.days.delete(d) : P.days.add(d); return drawForm(); }
    if (b.dataset.wq !== undefined) { P.days = new Set(b.dataset.wq ? b.dataset.wq.split(',').map(Number) : []); return drawForm(); }
    if (b.dataset.g) { P.grp = b.dataset.g; return drawForm(); }
  });
  $('tcPSearch').addEventListener('input', e => { P.q = e.target.value; drawPlan(); });
  $('tcMText').addEventListener('input', syncCount);
  /* Enviar ticket */
  $('tcSText').addEventListener('input', syncSend);
  $('tcSClose').addEventListener('click', closeSend);
  $('tcSCancel').addEventListener('click', closeSend);
  $('tcSSend').addEventListener('click', doSend);
  sendBox.addEventListener('click', e => { if (e.target === sendBox) closeSend(); });
  sendBox.addEventListener('change', e => {
    const c = e.target.closest('input[data-dt]');
    if (!c) return;
    const id = Number(c.dataset.dt);
    c.checked ? SEND.ids.add(id) : SEND.ids.delete(id);
    const keep = $('tcSTo') ? $('tcSTo').innerHTML : '';
    drawDay(keep);
    previewDay();
  });
  $('tcDayBtn').addEventListener('click', openSendDay);
  $('tcMSend').addEventListener('click', sendComment);

  /* carrega ao abrir a página (e de cada vez que se volta a ela) */
  let wasActive = false;
  const check = () => {
    const active = page.classList.contains('active');
    if (active && !wasActive) load();
    wasActive = active;
  };
  new MutationObserver(check).observe(page, {attributes: true, attributeFilter: ['class']});
  render();
  check();
})();
