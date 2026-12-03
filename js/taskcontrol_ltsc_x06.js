/* =======================================================================
   GESTÃO OPERACIONAL · CONTROLO DE TAREFAS (CB360)
   Plano de Atividades Diárias: tarefas realizadas / por realizar e quem as fez,
   e os tickets dos elementos (Tomei Conhecimento · Comentar, com push à Mobile).
   Layout igual aos Pedidos de Fardamento (classes ufx-* do FOMIO).
   Precisa do SQL 71 (colunas novas dos tickets + ticket_comments).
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

  const today = lisbonParts();
  const S = {year: today.y, month: today.m, day: today.d, taskFilter: 'todas', ticketFilter: 'abertos', q: '',
             tasks: [], tickets: [], comments: {}, taskTitles: {}, loaded: false, busy: false, open: null};

  /* ----------------------------- estilos (só o que é desta página; o resto vem das ufx-* do FOMIO) ----------------------------- */
  if (!$('task-control-css')) {
    const st = document.createElement('style');
    st.id = 'task-control-css';
    st.textContent = `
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
      #page-task-control .tc-grp {font-size: 11px; font-weight: 800; color: #5b6670;}
      #page-task-control .tc-sub {display: block; font-size: 11px; color: #8a949e; margin-top: 2px;}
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
          <button type="button" class="ufx-kpi" style="--c:#ef6c00" data-tk="abertos"><i><i class="fa-solid fa-ticket"></i></i><div><b id="tcKTk">0</b><small>Tickets por tratar</small></div></button>
        </div>
        <section class="ufx-box">
          <div class="ufx-bh"><span class="ufx-n">1</span>Tarefas <span class="ufx-count" id="tcTaskCount"></span>
            <div class="ufx-tools">
              <div class="ufx-pills" id="tcTaskPills">${[['todas', 'Todas'], ['realizadas', 'Realizadas'], ['nao', 'Não realizadas']]
                .map(([v, t]) => `<button type="button" class="ufx-pill" data-tf="${v}">${t}</button>`).join('')}</div>
              <input type="search" id="tcSearch" class="ufx-search" placeholder="Procurar tarefa ou elemento...">
            </div>
          </div>
          ${table('tcTaskBody', [['Data', 100], ['Hora', 110], ['Tarefa'], ['Grupo', 110], ['Estado', 140], ['Realizada por', 220]])}
        </section>
        <section class="ufx-box">
          <div class="ufx-bh"><span class="ufx-n">2</span>Tickets <span class="ufx-count" id="tcTkCount"></span>
            <div class="ufx-tools">
              <div class="ufx-pills" id="tcTkPills">${[['abertos', 'Por tratar'], ['periodo', 'Do período'], ['fechados', 'Fechados']]
                .map(([v, t]) => `<button type="button" class="ufx-pill" data-tk="${v}">${t}</button>`).join('')}</div>
            </div>
          </div>
          ${table('tcTkBody', [['Data', 130], ['Tarefa', 230], ['Aberto por', 160], ['Descrição'], ['Estado', 190], ['Ações', 250]])}
        </section>
      </div>
      <div class="major-card-footer"><span class="fo-note">* Tomei Conhecimento fecha o ticket · Comentar abre a conversa. O elemento recebe uma notificação na Mobile e pode responder.</span></div>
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
      const [tasks, tkPeriod, tkOpen] = await Promise.all([
        rest(`daily_tasks?select=id,task_date,title,detail,category,start_time,end_time,status,completed_at,completed_by,link&corp_oper_nr=eq.${c}` +
             `&task_date=gte.${a}&task_date=lt.${b}&order=task_date.desc,start_time.asc.nullsfirst,title.asc`),
        /* tickets criados no período (hora de Lisboa ~ UTC: margem de 1h nas pontas chega) */
        rest(`tickets?select=*&corp_oper_nr=eq.${c}&created_at=gte.${a}T00:00:00%2B01:00&created_at=lt.${b}T00:00:00%2B00:00&order=created_at.desc`),
        rest(`tickets?select=*&corp_oper_nr=eq.${c}&closed_at=is.null&order=created_at.desc&limit=500`)
      ]);
      S.tasks = Array.isArray(tasks) ? tasks : [];
      const map = new Map();
      [...(tkPeriod || []), ...(tkOpen || [])].forEach(t => map.set(t.id, t));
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
    if (t.task_date === today.iso && t.end_time && String(t.end_time).slice(0, 5) < today.hm) return {k: 'late', label: 'Em atraso', done: false};
    return {k: 'todo', label: 'Por realizar', done: false};
  }
  const group = link => {
    const l = norm(link), e = !l || l.includes('eip'), p = !l || l.includes('profission');
    return e && p ? 'Todos' : e ? 'EIP' : 'Profissionais';
  };
  const hm = v => v ? String(v).slice(0, 5) : '';
  const closed = t => !!t.closed_at || CLOSED_RE.test(norm(t.status));

  /* ----------------------------- desenhar ----------------------------- */
  function render() {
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
    $('tcKTk').textContent = S.tickets.filter(t => !closed(t)).length;

    /* tarefas */
    const q = norm(S.q);
    const rows = st.filter(({t, s}) => (S.taskFilter === 'todas' || (S.taskFilter === 'realizadas' ? s.done : !s.done))
      && (!q || norm(t.title).includes(q) || norm(t.completed_by).includes(q) || norm(t.category).includes(q)));
    $('tcTaskCount').textContent = `(${rows.length})`;
    $('tcTaskBody').innerHTML = rows.length ? rows.map(({t, s}) => {
      const time = t.start_time && t.end_time ? `${hm(t.start_time)} – ${hm(t.end_time)}` : hm(t.start_time) || hm(t.end_time) || '—';
      const by = s.done ? `${esc(t.completed_by || '—')}${t.completed_at ? `<span class="tc-sub">às ${esc(lisbonParts(new Date(t.completed_at)).hm)}</span>` : ''}` : '<span class="tc-sub">—</span>';
      return `<tr><td>${fmtDate(t.task_date)}</td><td>${esc(time)}</td>
        <td><b>${esc(t.title)}</b>${t.category ? `<span class="tc-sub">${esc(t.category)}</span>` : ''}</td>
        <td><span class="tc-grp">${group(t.link)}</span></td><td><span class="tc-tag ${s.k}">${s.label}</span></td><td>${by}</td></tr>`;
    }).join('') : `<tr><td class="ufx-empty" colspan="6">Sem tarefas ${S.taskFilter === 'todas' ? 'neste período' : 'com este filtro'}.</td></tr>`;

    /* tickets */
    const [a, b] = range();
    const inPeriod = t => { const d = lisbonParts(new Date(t.created_at)).iso; return d >= a && d < b; };
    const tks = S.tickets.filter(t => S.ticketFilter === 'abertos' ? !closed(t) : S.ticketFilter === 'fechados' ? closed(t) && inPeriod(t) : inPeriod(t));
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
        <td>${esc(t.created_by || '—')}${t.created_nint ? `<span class="tc-sub">Nº ${esc(t.created_nint)}</span>` : ''}</td>
        <td><div class="tc-desc">${esc(t.description || '')}</div></td><td>${state}</td><td><div class="tc-acts">${acts}</div></td></tr>`;
    }).join('') : `<tr><td class="ufx-empty" colspan="6">${S.ticketFilter === 'abertos' ? 'Não há tickets por tratar. 👍' : 'Sem tickets neste período.'}</td></tr>`;
  }

  /* ----------------------------- ações ----------------------------- */
  async function acknowledge(id, btn) {
    const t = S.tickets.find(x => x.id === id);
    if (!t || S.busy) return;
    S.busy = true; btn.disabled = true;
    try {
      await rest(`tickets?id=eq.${id}`, {method: 'PATCH', headers: {'Prefer': 'return=minimal'}, body: JSON.stringify({status: 'closed'})});
      const me = sessionStorage.getItem('currentUserDisplay') || sessionStorage.getItem('currentUserName') || 'O Comando';
      push(t.created_nint, `O teu ticket "${String(t.title || '').replace(/^Tarefa:\s*/, '')}" foi visto: Tomei conhecimento · ${me}.`);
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
      `<div class="tc-orig"><small>${esc(t.created_by || 'Elemento')} · ${fmtStamp(t.created_at)}</small>${esc(t.description || '')}</div>` +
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
      push(t.created_nint, `${me}: ${text.length > 160 ? text.slice(0, 157) + '…' : text}`);
      $('tcMText').value = '';
      S.comments[t.id] = (S.comments[t.id] || 0) + 1;
      await drawChat();
      render();
    } catch (e) {
      popup('popup-danger', `Não foi possível enviar o comentário.<br><small>${esc(e.message)}</small>`);
    } finally { S.busy = false; syncCount(); }
  }
  const closeChat = () => { modal.hidden = true; S.open = null; };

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
  });
  $('tcDay').addEventListener('change', e => { S.day = Number(e.target.value) || 0; load(); render(); });
  $('tcSearch').addEventListener('input', e => { S.q = e.target.value; render(); });
  $('tcMClose').addEventListener('click', closeChat);
  $('tcMCancel').addEventListener('click', closeChat);
  modal.addEventListener('click', e => { if (e.target === modal) closeChat(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeChat(); });
  $('tcMText').addEventListener('input', syncCount);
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
