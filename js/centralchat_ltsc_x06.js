/* =======================================================================
   COMUNICAÇÃO WSMS · CHAT CENTRAL (CB360)
   Os OPTEL com o acesso "Chat Central" leem e respondem às conversas da Central (9999).
   O elemento vê sempre só "Central"; aqui aparece quem escreveu cada mensagem.
   Saídas INEM: cada saída enviada pelo WSMS, quem leu, quem não leu, e reenviar a push a quem não leu.
   Ícone no topo (ao lado do sino) com as mensagens por ler; só aparece a quem tem o acesso.
   Precisa do SQL 84 (Central 9999 e saídas INEM) e do SQL 85 (funções do Chat Central).
   ======================================================================= */
(function () {
  const page = document.getElementById('page-central-chat');
  if (!page || page.dataset.ccInit === 'true') return;
  page.dataset.ccInit = 'true';
  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  const norm = t => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const PUSH_API = 'https://cb-360-app.vercel.app/api/sendPush';
  const corp = () => (sessionStorage.getItem('currentCorpOperNr') || '').trim();
  const safeUrl = u => /^https:\/\//i.test(String(u || '')) ? String(u) : '';
  const TRIAGE = {P0: ['#000'], P1: ['#e53935'], P2: ['#fb8c00', '#fdd835'], P3: ['#fdd835', '#43a047', '#1e88e5'], P4: ['#43a047', '#1e88e5'], P5: ['#d0d0d0']};
  const TRIAGE_TXT = {P0: '#000', P1: '#c62828', P2: '#ef6c00', P3: '#b8860b', P4: '#2e7d32', P5: '#6c757d'};

  /* horas sempre no fuso de Lisboa */
  function lisbon(d) {
    const p = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'})
      .formatToParts(d);
    const g = t => p.find(x => x.type === t).value;
    return {iso: `${g('year')}-${g('month')}-${g('day')}`, hm: `${g('hour')}:${g('minute')}`, dm: `${g('day')}/${g('month')}`};
  }
  const when = ts => {
    if (!ts) return '';
    const a = lisbon(new Date(ts)), now = lisbon(new Date()), y = lisbon(new Date(Date.now() - 864e5));
    return a.iso === now.iso ? a.hm : a.iso === y.iso ? `ontem ${a.hm}` : `${a.dm} ${a.hm}`;
  };
  const dayLabel = ts => {
    const a = lisbon(new Date(ts)), now = lisbon(new Date()), y = lisbon(new Date(Date.now() - 864e5));
    return a.iso === now.iso ? 'Hoje' : a.iso === y.iso ? 'Ontem' : a.dm;
  };

  /* ----------------------------- estilos ----------------------------- */
  if (!document.getElementById('cc-style')) {
    const st = document.createElement('style');
    st.id = 'cc-style';
    st.textContent = `
      #page-central-chat .cc-wrap {display: grid; grid-template-columns: 310px minmax(0, 1fr); height: calc(100vh - 300px); min-height: 480px;}
      #page-central-chat .cc-side {border-right: 1px solid #e3e6ea; display: flex; flex-direction: column; min-height: 0; background: #fafbfc;}
      #page-central-chat .cc-list, #page-central-chat .cc-msgs, #page-central-chat .cc-pane, #page-central-chat .cc-comp textarea {scrollbar-width: thin; scrollbar-color: #C82333 #f0f0f0;}
      #page-central-chat .cc-list::-webkit-scrollbar, #page-central-chat .cc-msgs::-webkit-scrollbar, #page-central-chat .cc-pane::-webkit-scrollbar, #page-central-chat .cc-comp textarea::-webkit-scrollbar {width: 6px;}
      #page-central-chat .cc-list::-webkit-scrollbar-thumb, #page-central-chat .cc-msgs::-webkit-scrollbar-thumb, #page-central-chat .cc-pane::-webkit-scrollbar-thumb, #page-central-chat .cc-comp textarea::-webkit-scrollbar-thumb {background: #C82333; border-radius: 3px;}
      #page-central-chat .cc-list::-webkit-scrollbar-track, #page-central-chat .cc-msgs::-webkit-scrollbar-track, #page-central-chat .cc-pane::-webkit-scrollbar-track, #page-central-chat .cc-comp textarea::-webkit-scrollbar-track {background: #f0f0f0;}
      /* igual aos outros cards do WSMS (Ocorrências em Curso, Indisponibilidades, SMS Pré-Hospitalar…): card #efefef e footer #ddd */
      #page-central-chat > .wsms-card {background: #efefef;}
      #page-central-chat > .wsms-card > .wsms-card-footer {background: #ddd; justify-content: space-between; align-items: center; gap: 12px;}
      #page-central-chat .cc-wrap {background: #fff;}
      #page-central-chat .cc-foot {font-size: 11.5px; color: #6c757d;}
      #page-central-chat svg.bi {margin-right: 6px; vertical-align: middle;}
      #page-central-chat .cc-tabs {display: flex; gap: 6px; padding: 10px 10px 6px;}
      #page-central-chat .cc-tab {flex: 1; border: 1px solid #d5dbe1; background: #fff; border-radius: 999px; height: 30px; font-size: 12px; font-weight: 600; color: #5b6670; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;}
      #page-central-chat .cc-tab.on {background: #c62828; border-color: #c62828; color: #fff;}
      #page-central-chat .cc-tab em {font-style: normal; background: #fff; color: #c62828; border-radius: 999px; padding: 0 6px; font-size: 10px; line-height: 16px;}
      #page-central-chat .cc-tab:not(.on) em {background: #c62828; color: #fff;}
      #page-central-chat .cc-search {margin: 0 10px 8px; height: 32px; border: 1px solid #d5dbe1; border-radius: 8px; padding: 0 10px; font-size: 12.5px;}
      #page-central-chat .cc-list {flex: 1; overflow-y: auto; min-height: 0;}
      #page-central-chat .cc-it {display: flex; gap: 10px; align-items: center; padding: 9px 12px; border-bottom: 1px solid #eef0f2; cursor: pointer;}
      #page-central-chat .cc-it:hover {background: #f1f3f5;}
      #page-central-chat .cc-it.on {background: #fff; box-shadow: inset 3px 0 0 #c62828;}
      #page-central-chat .cc-av {width: 34px; height: 34px; border-radius: 50%; background: #e9ecef; color: #2c3e50; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex: none;}
      #page-central-chat .cc-it-b {flex: 1; min-width: 0;}
      #page-central-chat .cc-it-t {display: flex; gap: 6px; align-items: baseline;}
      #page-central-chat .cc-it-t b {font-size: 12.5px; color: #2c3e50; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
      #page-central-chat .cc-it-t small {font-size: 10.5px; color: #8a949c; flex: none;}
      #page-central-chat .cc-it-s {font-size: 11.5px; color: #6c757d; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: flex; gap: 6px; align-items: center;}
      #page-central-chat .cc-it-s span {flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;}
      #page-central-chat .cc-badge {background: #c62828; color: #fff; border-radius: 999px; font-size: 10px; font-weight: 700; min-width: 18px; height: 18px; padding: 0 5px; display: inline-flex; align-items: center; justify-content: center; flex: none;}
      #page-central-chat .cc-new {color: #1565c0; font-size: 11.5px;}
      #page-central-chat .cc-reads {font-size: 11px; font-weight: 600;}
      #page-central-chat .cc-reads.all {color: #2e7d32;} #page-central-chat .cc-reads.part {color: #b26a00;} #page-central-chat .cc-reads.none {color: #c62828;}
      #page-central-chat .cc-empty {padding: 30px 16px; text-align: center; color: #8a949c; font-size: 12.5px;}
      #page-central-chat .cc-main {display: flex; flex-direction: column; min-height: 0; min-width: 0;}
      #page-central-chat .cc-head {display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-bottom: 1px solid #e3e6ea;}
      #page-central-chat .cc-head b {font-size: 14px; color: #2c3e50;}
      #page-central-chat .cc-head small {color: #6c757d; font-size: 11.5px;}
      #page-central-chat .cc-msgs {flex: 1; overflow-y: auto; padding: 14px 18px; background: #f4f6f8; display: flex; flex-direction: column; gap: 6px; min-height: 0;}
      #page-central-chat .cc-day {align-self: center; background: #e3e6ea; color: #5b6670; font-size: 10.5px; font-weight: 700; border-radius: 999px; padding: 2px 10px; margin: 6px 0;}
      #page-central-chat .cc-m {max-width: 70%; padding: 7px 10px 5px; border-radius: 10px; font-size: 12.5px; line-height: 1.45; background: #fff; border: 1px solid #e3e6ea; align-self: flex-start; white-space: pre-wrap; overflow-wrap: anywhere;}
      #page-central-chat .cc-m.me {align-self: flex-end; background: #fdecea; border-color: #f5c6c2;}
      #page-central-chat .cc-m .cc-meta {display: flex; justify-content: flex-end; gap: 6px; align-items: center; font-size: 10.5px; color: #8a949c; margin-top: 3px; white-space: nowrap;}
      #page-central-chat .cc-m .cc-by {color: #a33; font-weight: 600;}
      #page-central-chat .cc-tick {font-size: 11px; letter-spacing: -3px; color: #8a949c;} #page-central-chat .cc-tick.read {color: #1e88e5;}
      #page-central-chat .cc-m img {max-width: 240px; max-height: 240px; border-radius: 8px; display: block;}
      #page-central-chat .cc-m audio {max-width: 260px; display: block;}
      #page-central-chat .cc-m.del {color: #8a949c; font-style: italic;}
      #page-central-chat .cc-inem {white-space: normal; min-width: 280px;}
      #page-central-chat .cc-inem-h {display: flex; align-items: center; gap: 6px; font-weight: 700; color: #c62828; margin-bottom: 4px;}
      #page-central-chat .cc-inem-h i.t {font-style: normal; background: #fff3cd; color: #8a6d00; border-radius: 4px; font-size: 10px; padding: 0 5px;}
      #page-central-chat .cc-inem-r {display: grid; grid-template-columns: 92px 1fr; gap: 6px; font-size: 12px; padding: 1px 0;}
      #page-central-chat .cc-inem-r span {color: #8a949c;}
      #page-central-chat .cc-dots {display: inline-flex; gap: 3px; margin-left: 6px; vertical-align: middle;}
      #page-central-chat .cc-dots i {width: 10px; height: 10px; border-radius: 50%; display: inline-block;}
      #page-central-chat .cc-comp {display: flex; gap: 8px; padding: 10px 14px; border-top: 1px solid #e3e6ea; align-items: flex-end;}
      #page-central-chat .cc-comp textarea {flex: 1; resize: none; height: 40px; max-height: 120px; border: 1px solid #d5dbe1; border-radius: 10px; padding: 9px 12px; font: inherit; font-size: 12.5px;}
      #page-central-chat .cc-btn {height: 34px; border: 0; border-radius: 8px; padding: 0 14px; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; background: #c62828; color: #fff;}
      #page-central-chat .cc-btn.sec {background: #fff; color: #2c3e50; border: 1px solid #d5dbe1;}
      #page-central-chat .cc-btn:disabled {opacity: .55; cursor: default;}
      #page-central-chat .cc-note {font-size: 11px; color: #6c757d; padding: 0 14px 8px;}
      #page-central-chat .cc-pane {flex: 1; overflow-y: auto; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px; min-height: 0;}
      #page-central-chat .cc-box {border: 1px solid #e3e6ea; border-radius: 10px; padding: 12px 14px; background: #fff;}
      #page-central-chat .cc-box h4 {margin: 0 0 8px; font-size: 12.5px; color: #2c3e50;}
      #page-central-chat .cc-who {display: flex; align-items: center; gap: 10px; padding: 6px 0; border-bottom: 1px solid #f1f3f5; font-size: 12.5px;}
      #page-central-chat .cc-who:last-child {border-bottom: 0;}
      #page-central-chat .cc-who .cc-av {width: 28px; height: 28px; font-size: 10px;}
      #page-central-chat .cc-who .st {margin-left: auto; font-size: 11.5px; font-weight: 600; text-align: right;}
      #page-central-chat .cc-who .st.ok {color: #2e7d32;} #page-central-chat .cc-who .st.wait {color: #b26a00;}
      #page-central-chat .cc-who .st small {display: block; font-weight: 400; color: #8a949c;}
      #page-central-chat .cc-av.ok {background: #e8f5e9; color: #1b5e20;} #page-central-chat .cc-av.wait {background: #fff3e0; color: #8a4b00;}
    `;
    document.head.appendChild(st);
  }

  /* ----------------------------- página ----------------------------- */
  page.innerHTML = `
    <div class="wsms-card">
      <div class="wsms-card-header"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>CHAT CENTRAL</span></div>
      <div class="cc-wrap">
        <aside class="cc-side">
          <div class="cc-tabs">
            <button type="button" class="cc-tab on" data-tab="chat">Conversas <em id="ccUnread" hidden>0</em></button>
            <button type="button" class="cc-tab" data-tab="inem">Saídas INEM</button>
          </div>
          <input type="search" class="cc-search" id="ccSearch" placeholder="Procurar nº ou nome" autocomplete="off">
          <div class="cc-list" id="ccList"><div class="cc-empty">A carregar…</div></div>
        </aside>
        <section class="cc-main" id="ccMain"><div class="cc-empty" style="margin:auto">Escolha uma conversa à esquerda.</div></section>
      </div>
      <div class="wsms-card-footer"><span class="cc-foot">Atualiza sozinho de 10 em 10 segundos · conversas e saídas INEM dos últimos 30 dias</span>
        <button class="btn wsms-btn-green" id="ccReload" type="button"><svg class="bi" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>ATUALIZAR</button></div>
    </div>`;

  const S = {tab: 'chat', convs: [], elems: [], open: null, msgs: [], inem: [], openInem: null, q: '', busy: false, allowed: null, lastSig: ''};

  /* ----------------------------- supabase ----------------------------- */
  async function rpc(fn, body) {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {method: 'POST', headers: {...getSupabaseHeaders(), 'Content-Type': 'application/json'}, body: JSON.stringify(body || {})});
    const text = await r.text();
    let data = null;
    if (text) { try { data = JSON.parse(text); } catch { data = text; } }
    if (!r.ok) throw new Error(data?.message || text || `HTTP ${r.status}`);
    return data;
  }
  async function loadElems() {
    if (S.elems.length) return;
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int,abv_name,full_name,type_quad&corp_oper_nr=eq.${encodeURIComponent(corp())}&elem_state=is.true&order=n_int`,
                            {headers: getSupabaseHeaders()});
      const rows = r.ok ? await r.json() : [];
      S.elems = rows.filter(e => e.type_quad && String(e.n_int).replace(/^0+/, '') !== '9999')
                    .map(e => ({n_int: String(e.n_int), name: (e.abv_name || '').trim() || e.full_name || String(e.n_int)}));
    } catch (e) { console.warn('[CHAT CENTRAL] elementos:', e); }
  }
  /* push à Mobile como "Central": ao tocar abre a conversa com a Central */
  async function push(nint, text) {
    const tk = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    try {
      const r = await fetch(PUSH_API, {method: 'POST', headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${tk}`},
                                       body: JSON.stringify({recipient_nint: Number(nint), sender_name: 'Central', chat_as: 'central', message_text: text})});
      if (!r.ok) return false;
      const j = await r.json().catch(() => ({}));
      return Number(j.total_enviados || 0) > 0;
    } catch (e) { console.warn('[CHAT CENTRAL] push:', e); return false; }
  }
  const popup = (id, msg) => { if (typeof showPopup === 'function') showPopup(id, msg); };

  /* ----------------------------- lista à esquerda ----------------------------- */
  const short = n => String(n || '').replace(/^0+/, '') || '0';
  const lastText = c => c.last_type === 'inem' ? '🚨 Saída INEM' : c.last_type === 'image' ? '📷 Foto' : c.last_type === 'audio' ? '🎤 Áudio' : c.last_type === 'file' ? '📎 Ficheiro' : (c.last_text || '');
  function groupInem(rows) {
    const map = new Map();
    for (const r of rows) {
      const k = `${r.created_at}|${r.sent_by_nint || ''}`;
      if (!map.has(k)) map.set(k, {key: k, created_at: r.created_at, payload: r.payload || {}, by: r.sent_by_name || r.sent_by_nint || '', byN: r.sent_by_nint || '', to: []});
      map.get(k).to.push(r);
    }
    return [...map.values()];
  }
  function renderList() {
    const list = $('ccList');
    const q = norm(S.q);
    const unread = S.convs.reduce((a, c) => a + (c.unread || 0), 0);
    const u = $('ccUnread');
    u.hidden = !unread; u.textContent = unread;
    if (S.tab === 'chat') {
      const hit = x => !q || norm(`${x.n_int} ${x.name}`).includes(q);
      const convs = S.convs.filter(hit);
      const have = new Set(S.convs.map(c => short(c.n_int)));
      const extra = q ? S.elems.filter(e => !have.has(short(e.n_int)) && hit(e)).slice(0, 8) : [];
      if (!convs.length && !extra.length) {
        list.innerHTML = `<div class="cc-empty">${q ? 'Nenhum elemento encontrado.' : 'Ainda não há conversas com a Central.<br>Procure um elemento para começar.'}</div>`;
        return;
      }
      list.innerHTML = convs.map(c => `
        <div class="cc-it${S.open === short(c.n_int) ? ' on' : ''}" data-n="${esc(short(c.n_int))}">
          <div class="cc-av">${esc(short(c.n_int))}</div>
          <div class="cc-it-b"><div class="cc-it-t"><b>${esc(c.name)}</b><small>${esc(when(c.last_at))}</small></div>
            <div class="cc-it-s"><span>${c.last_from_central ? 'Central: ' : ''}${esc(lastText(c))}</span>${c.unread ? `<em class="cc-badge">${c.unread}</em>` : ''}</div></div>
        </div>`).join('') + extra.map(e => `
        <div class="cc-it${S.open === short(e.n_int) ? ' on' : ''}" data-n="${esc(short(e.n_int))}">
          <div class="cc-av">${esc(short(e.n_int))}</div>
          <div class="cc-it-b"><div class="cc-it-t"><b>${esc(e.name)}</b></div><div class="cc-it-s cc-new"><span>Nova conversa</span></div></div>
        </div>`).join('');
      return;
    }
    const groups = groupInem(S.inem).filter(g => !q || norm(`${g.payload.codu} ${g.payload.local} ${g.to.map(t => t.recipient_name + ' ' + t.recipient_nint).join(' ')}`).includes(q));
    if (!groups.length) {
      list.innerHTML = `<div class="cc-empty">${q ? 'Nenhuma saída encontrada.' : 'Sem saídas INEM nos últimos 30 dias.'}</div>`;
      return;
    }
    list.innerHTML = groups.map(g => {
      const read = g.to.filter(t => t.read_at).length, n = g.to.length;
      const cls = read === n ? 'all' : read ? 'part' : 'none';
      const p = g.payload;
      return `
        <div class="cc-it${S.openInem === g.key ? ' on' : ''}" data-g="${esc(g.key)}">
          <div class="cc-av" style="background:#fdecea;color:#c62828">🚨</div>
          <div class="cc-it-b"><div class="cc-it-t"><b>${esc(p.tipo || 'INEM')}${p.codu ? ' · ' + esc(p.codu) : ''}${p.teste ? ' · TESTE' : ''}</b><small>${esc(when(g.created_at))}</small></div>
            <div class="cc-it-s"><span>${esc([String(p.local || '').split(' - ').pop(), p.prioridade ? 'P' + String(p.prioridade).replace(/^P/, '') : ''].filter(Boolean).join(' · '))}</span>
              <em class="cc-reads ${cls}">${read === n ? '✓✓' : '✓'} ${read} de ${n}</em></div></div>
        </div>`;
    }).join('');
  }

  /* ----------------------------- conversa ----------------------------- */
  function inemCard(m) {
    const p = m.payload || {};
    const tri = String(p.prioridade || '').toUpperCase();
    const rows = [['Nr. CODU', p.codu], ['Hora Alerta', p.hora], ['Local', p.local], ['Ponto Ref.', p.ref], ['Vítima', p.vitima], ['Situação', p.situacao]]
      .filter(([, v]) => v).map(([l, v]) => `<div class="cc-inem-r"><span>${l}</span><div>${esc(v)}</div></div>`).join('');
    const triRow = tri ? `<div class="cc-inem-r"><span>Triagem</span><div><b style="color:${TRIAGE_TXT[tri] || '#2c3e50'}">PRIORIDADE ${esc(tri.replace(/^P/, ''))}</b><span class="cc-dots">${(TRIAGE[tri] || []).map(c => `<i style="background:${c}"></i>`).join('')}</span></div></div>` : '';
    const obs = p.obs ? `<div class="cc-inem-r"><span>Observações</span><div>${esc(p.obs)}</div></div>` : '';
    const gps = safeUrl(p.gps) ? `<div class="cc-inem-r"><span>GPS</span><div><a href="${esc(safeUrl(p.gps))}" target="_blank" rel="noopener">Abrir no mapa</a></div></div>` : '';
    if (!rows && !triRow) return esc(m.message || '');
    return `<div class="cc-inem-h">🚨 ${p.tipo === 'INEM-Reserva' ? 'SERVIÇO INEM-RESERVA' : 'SERVIÇO INEM'}${p.teste ? '<i class="t">TESTE</i>' : ''}</div>${rows}${triRow}${obs}${gps}`;
  }
  function body(m) {
    if (m.deleted) return 'Mensagem apagada';
    const url = safeUrl(m.file_url);
    switch (m.message_type) {
      case 'inem': return inemCard(m);
      case 'image': return url ? `<a href="${esc(url)}" target="_blank" rel="noopener"><img src="${esc(url)}" alt="Foto"></a>${m.message ? esc(m.message) : ''}` : '📷 Foto';
      case 'audio': return url ? `<audio controls preload="none" src="${esc(url)}"></audio>` : '🎤 Áudio';
      case 'file': return url ? `📎 <a href="${esc(url)}" target="_blank" rel="noopener">${esc(m.file_name || 'Ficheiro')}</a>` : '📎 Ficheiro';
      default: return esc(m.message || '');
    }
  }
  function renderChat(keepScroll) {
    const main = $('ccMain');
    const n = S.open;
    const c = S.convs.find(x => short(x.n_int) === n) || S.elems.find(x => short(x.n_int) === n) || {name: n};
    let box = $('ccMsgs');
    const atBottom = box ? box.scrollHeight - box.scrollTop - box.clientHeight < 60 : true;
    if (!box || main.dataset.view !== `chat:${n}`) {
      main.dataset.view = `chat:${n}`;
      main.innerHTML = `
        <div class="cc-head"><div class="cc-av">${esc(n)}</div><div><b>${esc(c.name)}</b><br><small>O elemento vê as mensagens como "Central".</small></div></div>
        <div class="cc-msgs" id="ccMsgs"></div>
        <div class="cc-comp"><textarea id="ccText" maxlength="4000" placeholder="Escrever como Central…"></textarea>
          <button type="button" class="cc-btn" id="ccSend"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Enviar</button></div>
        <div class="cc-note">Enter envia · Shift+Enter muda de linha. O elemento recebe uma push "Central".</div>`;
      box = $('ccMsgs');
      $('ccText').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
      $('ccSend').addEventListener('click', send);
    }
    let lastDay = '';
    box.innerHTML = S.msgs.length ? S.msgs.map(m => {
      const d = dayLabel(m.created_at);
      const sep = d !== lastDay ? `<div class="cc-day">${esc(d)}</div>` : '';
      lastDay = d;
      const me = m.from_central;
      const meta = me
        ? `<span class="cc-by">${esc(m.sent_by_name || (m.sent_by_nint ? 'Nº ' + m.sent_by_nint : 'Central'))}</span><span>${esc(lisbon(new Date(m.created_at)).hm)}</span><span class="cc-tick${m.read_at ? ' read' : ''}" title="${m.read_at ? 'Lida às ' + esc(when(m.read_at)) : 'Enviada'}">${m.read_at ? '✓✓' : '✓'}</span>`
        : `<span>${esc(lisbon(new Date(m.created_at)).hm)}</span>`;
      return `${sep}<div class="cc-m${me ? ' me' : ''}${m.message_type === 'inem' && !m.deleted ? ' cc-inem' : ''}${m.deleted ? ' del' : ''}">${body(m)}<div class="cc-meta">${meta}</div></div>`;
    }).join('') : '<div class="cc-empty" style="margin:auto">Sem mensagens. Escreva a primeira em baixo.</div>';
    if (!keepScroll || atBottom) box.scrollTop = box.scrollHeight;
  }
  async function openChat(n, quiet) {
    S.open = n; S.openInem = null;
    if (!quiet) { S.msgs = []; S.lastSig = ''; }
    renderList();
    try {
      const rows = await rpc('cb360_chat_central_messages', {p_nint: n, p_limit: 200}) || [];
      if (S.open !== n) return;
      const sig = rows.map(r => `${r.id}:${r.read_at ? 1 : 0}:${r.deleted ? 1 : 0}`).join(',');
      const changed = sig !== S.lastSig;
      S.msgs = rows; S.lastSig = sig;
      if (changed || !quiet) renderChat(quiet);
      const conv = S.convs.find(x => short(x.n_int) === n);
      if (rows.some(r => !r.from_central && !r.read_at) || conv?.unread) {
        await rpc('cb360_chat_central_mark_read', {p_nint: n});
        if (conv) conv.unread = 0;
        renderList();
        refreshBadge();
      }
    } catch (e) {
      console.error('[CHAT CENTRAL] mensagens:', e);
      if (!quiet) $('ccMain').innerHTML = '<div class="cc-empty" style="margin:auto">Não foi possível abrir a conversa.</div>';
    }
  }
  async function send() {
    const ta = $('ccText'), btn = $('ccSend');
    const text = (ta?.value || '').trim();
    if (!text || S.busy || !S.open) return;
    S.busy = true; btn.disabled = true;
    const n = S.open;
    try {
      const row = (await rpc('cb360_chat_central_send', {p_nint: n, p_text: text}) || [])[0];
      ta.value = '';
      /* aparece logo na conversa; a push e a atualização seguem por trás (a push pode levar uns segundos) */
      if (row?.id && S.open === n) {
        S.msgs.push({id: row.id, from_central: true, message: text, message_type: 'text', sent_by_nint: sessionStorage.getItem('currentNInt') || '',
                     sent_by_name: 'Eu', read_at: null, created_at: row.created_at || new Date().toISOString(), deleted: false});
        renderChat(false);
      }
      S.busy = false; btn.disabled = false; ta.focus();
      if (row?.id) push(n, text.length > 120 ? text.slice(0, 117) + '…' : text)
        .then(ok => ok && rpc('cb360_chat_central_push_sent', {p_ids: [row.id]})).catch(() => {});
      loadConvs().then(() => { renderList(); if (S.open === n) openChat(n, true); }).catch(() => {});
    } catch (e) {
      console.error('[CHAT CENTRAL] enviar:', e);
      popup('popup-danger', 'Não foi possível enviar a mensagem.');
    } finally {
      S.busy = false; btn.disabled = false; ta?.focus();
    }
  }

  /* ----------------------------- saída INEM ----------------------------- */
  function renderInem() {
    const main = $('ccMain');
    const g = groupInem(S.inem).find(x => x.key === S.openInem);
    if (!g) { main.dataset.view = ''; main.innerHTML = '<div class="cc-empty" style="margin:auto">Escolha uma saída à esquerda.</div>'; return; }
    main.dataset.view = `inem:${g.key}`;
    const read = g.to.filter(t => t.read_at).length;
    const missing = g.to.filter(t => !t.read_at);
    main.innerHTML = `
      <div class="cc-head"><div class="cc-av" style="background:#fdecea;color:#c62828">🚨</div>
        <div><b>${esc(g.payload.tipo || 'INEM')}${g.payload.codu ? ' · CODU ' + esc(g.payload.codu) : ''}</b><br>
        <small>Enviada ${esc(when(g.created_at))}${g.byN ? ' por ' + esc(g.byN) + (g.by && g.by !== g.byN ? ' ' + esc(g.by) : '') : ''} · ${read} de ${g.to.length} leram</small></div></div>
      <div class="cc-pane">
        <div class="cc-m cc-inem" style="max-width:520px;align-self:stretch">${inemCard({payload: g.payload, message: ''})}</div>
        <div class="cc-box"><h4>Quem recebeu</h4>
          ${g.to.map(t => `
            <div class="cc-who"><div class="cc-av ${t.read_at ? 'ok' : 'wait'}">${esc(short(t.recipient_nint))}</div><span>${esc(t.recipient_name || t.recipient_nint)}</span>
              <div class="st ${t.read_at ? 'ok' : 'wait'}">${t.read_at ? `✓✓ lida ${esc(when(t.read_at))}` : '✓ por ler'}
                <small>${t.push_sent_at ? 'push enviada ' + esc(when(t.push_sent_at)) : 'push não enviada'}</small></div></div>`).join('')}
          ${missing.length ? `<div style="margin-top:10px"><button type="button" class="cc-btn sec" id="ccRepush">🔔 Reenviar push a quem não leu (${missing.length})</button></div>` : ''}
        </div>
      </div>`;
    $('ccRepush')?.addEventListener('click', () => repush(g));
  }
  async function repush(g) {
    const btn = $('ccRepush');
    if (!btn || S.busy) return;
    S.busy = true; btn.disabled = true;
    const p = g.payload;
    const txt = `🚨 Lembrete: ${p.tipo === 'INEM-Reserva' ? 'Serviço INEM-Reserva' : 'Serviço INEM'}${p.prioridade ? ' · Prioridade ' + String(p.prioridade).replace(/^P/, '') : ''}${p.local ? ' · ' + String(p.local).split(' - ').pop() : ''}. Abre o chat da Central para ver os detalhes.`;
    const missing = g.to.filter(t => !t.read_at);
    const ok = [];
    await Promise.all(missing.map(async t => { if (await push(t.recipient_nint, (p.teste ? '[TESTE] ' : '') + txt)) ok.push(t.message_id); }));
    if (ok.length) await rpc('cb360_chat_central_push_sent', {p_ids: ok}).catch(() => {});
    popup(ok.length ? 'popup-success' : 'popup-danger', ok.length ? `Push reenviada a ${ok.length} elemento${ok.length === 1 ? '' : 's'}.` : 'Não foi possível reenviar a push.');
    S.busy = false;
    await loadInem();
    renderInem();
  }

  /* ----------------------------- carregar ----------------------------- */
  async function loadConvs() {
    S.convs = await rpc('cb360_chat_central_conversations') || [];
  }
  async function loadInem() {
    S.inem = await rpc('cb360_chat_central_inem', {p_days: 30}) || [];
  }
  async function load(quiet) {
    if (!corp() || typeof getSupabaseHeaders !== 'function') return;
    try {
      await Promise.all([loadConvs(), loadInem(), loadElems()]);
      renderList();
      if (S.tab === 'chat' && S.open) await openChat(S.open, true);
      if (S.tab === 'inem' && S.openInem && !S.busy) renderInem();
      refreshBadge();
    } catch (e) {
      console.error('[CHAT CENTRAL]', e);
      if (!quiet) $('ccList').innerHTML = `<div class="cc-empty">${/acesso/i.test(e.message) ? 'Sem acesso ao Chat Central.' : 'Não foi possível carregar o Chat Central.'}</div>`;
    }
  }

  /* ----------------------------- eventos ----------------------------- */
  page.querySelector('.cc-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (!b || b.dataset.tab === S.tab) return;
    S.tab = b.dataset.tab;
    page.querySelectorAll('.cc-tab').forEach(x => x.classList.toggle('on', x === b));
    $('ccSearch').placeholder = S.tab === 'chat' ? 'Procurar nº ou nome' : 'Procurar CODU, local ou elemento';
    $('ccMain').dataset.view = '';
    $('ccMain').innerHTML = `<div class="cc-empty" style="margin:auto">${S.tab === 'chat' ? 'Escolha uma conversa à esquerda.' : 'Escolha uma saída à esquerda.'}</div>`;
    S.open = null; S.openInem = null;
    renderList();
  });
  $('ccReload').addEventListener('click', () => load(false));
  $('ccSearch').addEventListener('input', e => { S.q = e.target.value; renderList(); });
  $('ccList').addEventListener('click', e => {
    const it = e.target.closest('.cc-it');
    if (!it) return;
    if (it.dataset.n) openChat(it.dataset.n);
    else if (it.dataset.g) { S.openInem = it.dataset.g; S.open = null; renderList(); renderInem(); }
  });

  /* carrega ao abrir a página e atualiza de 10 em 10 s enquanto está aberta */
  let wasActive = false, timer = 0;
  const check = () => {
    const active = page.classList.contains('active');
    if (active && !wasActive) { load(false); clearInterval(timer); timer = setInterval(() => { if (!document.hidden) load(true); }, 10000); }
    if (!active && wasActive) clearInterval(timer);
    wasActive = active;
  };
  new MutationObserver(check).observe(page, {attributes: true, attributeFilter: ['class']});

  /* ----------------------------- ícone no topo ----------------------------- */
  const topBtn = $('centralChatBtn'), topBadge = $('centralChatBadge');
  /* o ícone começa escondido no HTML; mostra-se logo com o último estado conhecido (sem piscar ao fazer F5) e depois confirma-se no Supabase */
  function showTop(n) {
    if (!topBtn) return;
    topBtn.style.display = '';
    topBadge.style.display = n ? '' : 'none';
    topBadge.textContent = n > 99 ? '99+' : n;
    topBtn.classList.toggle('has-notif', n > 0);
    topBtn.title = n ? `Chat Central · ${n} por ler` : 'Chat Central';
  }
  try { const c = sessionStorage.getItem('cbCentralChat'); if (c != null && c !== 'no') showTop(Number(c) || 0); } catch {}
  async function refreshBadge() {
    if (!topBtn || S.allowed === false || !corp() || typeof getSupabaseHeaders !== 'function') return;
    try {
      const n = Number(await rpc('cb360_chat_central_unread')) || 0;
      S.allowed = true;
      showTop(n);
      try { sessionStorage.setItem('cbCentralChat', String(n)); } catch {}
    } catch (e) {
      if (/acesso/i.test(e.message)) {   /* sem o acesso: o ícone não aparece */
        S.allowed = false; topBtn.style.display = 'none';
        try { sessionStorage.setItem('cbCentralChat', 'no'); } catch {}
      }
    }
  }
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      const b = document.querySelector('.sidebar [data-page="page-central-chat"]');
      if (b && !b.disabled) b.click();
    });
    setTimeout(refreshBadge, 300);
    setInterval(() => { if (!document.hidden) refreshBadge(); }, 30000);
  }
  check();
})();
