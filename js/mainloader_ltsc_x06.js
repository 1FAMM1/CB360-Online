/* =======================================
    MEMÓRIA PARTILHADA (2 min) PARA DADOS QUE QUASE NUNCA MUDAM
    - Leituras (GET) aos dados da corporação, aos emails configurados e aos elementos ficam guardadas 2 minutos:
      abrir 10 páginas/escalas seguidas faz 1 pedido de cada (antes: 1 por página, ou 1 por pessoa).
    - Se ESTE PC gravar/alterar/apagar numa destas tabelas, a memória dessa tabela apaga-se logo (próxima leitura vem fresca).
    - Noutro PC, uma alteração chega aqui no máximo 2 minutos depois.
    ======================================= */
    (() => {
      if (window.cb360RefCache) return;
      const TABLES = /\/rest\/v1\/(corporation_data|mails_config|reg_elems)\?/;
      const TTL = 120000, MAX = 300;
      const mem = new Map();   /* url -> {t, p: Promise<{status, headers, body}>} */
      const orig = window.fetch.bind(window);
      const tableOf = u => (String(u).match(/\/rest\/v1\/([\w]+)/) || [])[1];
      window.fetch = function (input, init = {}) {
        const url = typeof input === 'string' ? input : input?.url || String(input);
        const method = String(init.method || (typeof input === 'object' && input?.method) || 'GET').toUpperCase();
        if (method !== 'GET' && method !== 'HEAD') {
          const t = tableOf(url);
          if (t) for (const k of mem.keys()) if (tableOf(k) === t) mem.delete(k);
          return orig(input, init);
        }
        const h = init.headers || {};
        const special = (h.Prefer || h.prefer || h.Range || h.range) || method === 'HEAD';
        if (!TABLES.test(url) || special || typeof input !== 'string') return orig(input, init);
        const hit = mem.get(url);
        if (!hit || Date.now() - hit.t > TTL) {
          const p = orig(input, init).then(async r => {
            const x = {status: r.status, headers: [...r.headers.entries()], body: await r.text()};
            if (!r.ok) mem.delete(url);   /* erros não ficam guardados */
            return x;
          }).catch(e => { mem.delete(url); throw e; });
          mem.set(url, {t: Date.now(), p});
          if (mem.size > MAX) mem.delete(mem.keys().next().value);
        }
        return mem.get(url)?.p.then(x => new Response(x.body, {status: x.status, headers: x.headers})) ?? orig(input, init);
      };
      window.cb360RefCache = {clear: () => mem.clear()};
    })();
    /* =======================================
    PÁGINAS DE ENTRADA DOS MÓDULOS (modelo único)
    - cb360Welcome({title, intro, items, label}) devolve o cartão "BEM-VINDO" com a apresentação e as funções em cartões.
      items: [[ícone FA, título, descrição, data-page, data-access, sub?], ...]
      (data-page '' também serve: botões do menu sem página própria)
    - Clicar numa função abre a mesma opção do menu lateral (só se o utilizador a tiver no menu).
    - Funções com submenu (sub = lista no mesmo formato): o cartão abre o submenu do menu lateral e mostra,
      nesta mesma página, os cartões das opções desse submenu (com "Voltar").
    ======================================= */
    (() => {
      if (window.cb360Welcome) return;
      const css = document.createElement('style');
      css.id = 'cbw-css';
      css.textContent = `
        .cbw-intro {margin: 0 0 14px; font-size: 14px; line-height: 1.6; color: #2c3e50;}
        .cbw-title {display: flex; align-items: center; gap: 9px; margin: 0 0 10px; font-size: 13px; font-weight: 800; color: #2c3e50; letter-spacing: .4px; text-transform: uppercase;}
        .cbw-title::before {content: ''; width: 4px; height: 16px; border-radius: 3px; background: #c62828;}
        .cbw-grid {display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 8px;}
        .cbw-item {display: flex; gap: 12px; align-items: flex-start; background: #fff; border: 1px solid #e9ecef; border-radius: 10px; padding: 10px 12px;
                   transition: border-color .15s, box-shadow .15s;}
        .cbw-item[data-page], .cbw-item[data-sub] {cursor: pointer;}
        .cbw-item[data-page]:hover, .cbw-item[data-sub]:hover {border-color: #c62828; box-shadow: 0 2px 8px rgba(0,0,0,.08);}
        .cbw-item.cbw-off {cursor: default; opacity: .5;}
        .cbw-item.cbw-off:hover {border-color: #e9ecef; box-shadow: none;}
        .cbw-item.cbw-hide {display: none;}
        .cbw-ico {flex: 0 0 34px; height: 34px; border-radius: 9px; background: #eef1f4; color: #2c3e50; display: flex; align-items: center; justify-content: center; font-size: 15px;}
        .cbw-item b {display: block; font-size: 13px; color: #2c3e50; margin-bottom: 2px;}
        .cbw-item span {display: block; font-size: 12px; color: #6c757d; line-height: 1.4;}
        .cbw-subhead {display: flex; align-items: center; gap: 12px; margin: 0 0 10px;}
        .cbw-subhead .cbw-title {margin: 0;}
        .cbw-back {height: 30px; padding: 0 12px; border: 1px solid #d0d5da; border-radius: 8px; background: #fff; color: #2c3e50; font-size: 12px; font-weight: 700; cursor: pointer;
                   display: inline-flex; align-items: center; gap: 6px;}
        .cbw-back:hover {border-color: #c62828; color: #c62828;}
      `;
      document.head.appendChild(css);
      const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
      const link = (page, access) => page != null ? ` data-page="${esc(page)}" data-access="${esc(access || '')}"` : '';
      const card = ([ico, t, d, page, access, sub], k) => `<div class="cbw-item"${link(page, access)}${sub ? ` data-sub="${k}"` : ''}>
              <div class="cbw-ico"><i class="fa-solid ${ico}"></i></div><div><b>${t}</b><span>${d}</span></div></div>`;
      window.cb360Welcome = ({title, intro, items, label = 'Funcionalidades'}) => `<div class="major-card major-last-card">
          <div class="major-card-header">${title}</div>
          <div class="major-card-body cbw-root">
            <div class="cbw-view" data-v="main">
              <p class="cbw-intro">${intro}</p>
              <div class="cbw-title">${label}</div>
              <div class="cbw-grid">${items.map(card).join('')}</div>
            </div>
            ${items.map(([ico, t, d, , , sub], k) => sub ? `<div class="cbw-view" data-v="${k}" hidden>
              <div class="cbw-subhead"><button type="button" class="cbw-back"><i class="fa-solid fa-arrow-left"></i>Voltar</button><div class="cbw-title">${t}</div></div>
              <p class="cbw-intro">${d}</p>
              <div class="cbw-grid">${sub.map(x => card(x)).join('')}</div>
            </div>` : '').join('')}
          </div>
          <div class="major-card-footer"></div>
        </div>`;
      /* botão do menu correspondente ao cartão: pela página + acesso; se não houver, pelo acesso + nome do botão */
      const menuBtn = el => {
        const acc = CSS.escape(el.dataset.access || '');
        const b = document.querySelector(`.sidebar [data-page="${CSS.escape(el.dataset.page)}"][data-access="${acc}"]`);
        if (b) return b;
        const name = (el.querySelector('b')?.textContent || '').trim().toLowerCase();
        return [...document.querySelectorAll(`.sidebar [data-access="${acc}"]`)].find(x => x.textContent.trim().toLowerCase() === name) || null;
      };
      const canSee = btn => {
        if (!btn || btn.style.display === 'none' || btn.disabled) return false;
        for (let n = btn.parentElement; n && !n.classList.contains('sidebar'); n = n.parentElement) {
          if ((n.classList.contains('submenu') || n.classList.contains('sub-submenu')) && n.previousElementSibling &&
              (n.previousElementSibling.style.display === 'none' || n.previousElementSibling.disabled)) return false;
        }
        return true;
      };
      /* ---------- PÁGINA INICIAL (Menu Principal) ---------- */
      const homeCss = document.createElement('style');
      homeCss.id = 'cbh-css';
      homeCss.textContent = `
        .cbh-hero {display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; margin: 0 0 18px; padding: 20px 24px;
                   border-radius: 12px; color: #fff; background: linear-gradient(120deg, #2c3e50 0%, #34495e 60%, #3d566e 100%); box-shadow: 0 4px 14px rgba(44,62,80,.18);}
        .cbh-hello {font-size: 22px; font-weight: 800; letter-spacing: .2px;}
        .cbh-date {margin-top: 4px; font-size: 13px; opacity: .8;}
        .cbh-tag {display: flex; align-items: center; gap: 12px; max-width: 520px; font-size: 13px; line-height: 1.5; opacity: .92;}
        .cbh-tag i {flex: 0 0 auto; font-size: 26px; color: #ff8a80;}
        .cbh-intro {margin: 0 0 18px; max-width: 1100px; font-size: 14px; line-height: 1.65; color: #2c3e50;}
        .cbh-wait .cbw-grid {visibility: hidden;}
        .cbh .cbw-grid {grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 10px; margin-bottom: 22px;}
        .cbh .cbw-item {padding: 14px 16px; align-items: center;}
        .cbh .cbw-ico {flex-basis: 42px; height: 42px; border-radius: 11px; background: #fdecea; color: #c62828; font-size: 18px;}
        .cbh .cbw-item b {font-size: 14px;}
        .cbh-pillars {display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; padding-top: 16px; border-top: 1px solid #e3e6ea;}
        .cbh-pillar {display: flex; gap: 10px; align-items: flex-start;}
        .cbh-pillar i {flex: 0 0 auto; width: 20px; margin-top: 2px; color: #c62828; text-align: center;}
        .cbh-pillar b {display: block; font-size: 12.5px; color: #2c3e50;}
        .cbh-pillar span {display: block; font-size: 12px; color: #6c757d; line-height: 1.45;}
      `;
      document.head.appendChild(homeCss);
      const HOME_MODS = [
        ["fa-euro-sign", "Gestão DECIR", "Escalas, registos de turnos, pagamentos e ficheiros oficiais da ANEPC dos elementos do DECIR.", "page-decir", "Gestão DECIR"],
        ["fa-fire", "Gestão Operacional", "Escalas de serviço, eventos e prevenções, serviços remunerados, comunicados e estados dos veículos.", "page-fomio", "Gestão Operacional"],
        ["fa-users", "Recursos Humanos", "Escalas mensais, horas extra, registos individuais, férias e processamento salarial.", "page-employees", "Recursos Humanos"],
        ["fa-file-medical", "Registos INEM", "Verbetes INEM: registo e consulta dos serviços das equipas INEM.", "inem-entries", "Verbetes INEM"],
        ["fa-phone-volume", "SALOC 360", "Sala de Operações: PPI, recusas e inoperacionalidades, documentação, ocorrências e alarmes.", "page-saloc", "SALOC"],
        ["fa-comment-dots", "Comunicações WSMS", "Mensagens operacionais com formato único, enviadas automaticamente às entidades.", "page-wsms", "Comunicação WSMS"],
        ["fa-gears", "Utilitários", "Níveis EPE e PPI, FNI, relatórios de ocorrência e notificações às equipas.", "page-utilities", "Utilitários"],
        ["fa-database", "Data Center", "Dados da corporação, elementos, veículos, acessos e configuração de emails.", "page-data", "Data Center"],
        ["fa-tv", "Painel Digital", "Informação operacional em ecrã: lançamento do painel e controlo remoto do que é apresentado.", "page-panel", "Painel Digital"],
        ["fa-comments", "Chat Interno", "Conversas da Central com os elementos, saídas INEM e quem leu cada uma.", "page-central-chat", "Chat Interno"]
      ];
      const HOME_PILLARS = [
        ["fa-bolt", "Tempo real", "Ocorrências, indisponibilidades e notificações atualizam sozinhas em todos os postos."],
        ["fa-layer-group", "Tudo num só sistema", "Da escala ao pagamento, do alarme ao relatório: os dados são inseridos uma vez."],
        ["fa-mobile-screen", "Online e Mobile", "O CB360 Mobile leva escalas, pedidos e notificações a cada elemento."],
        ["fa-shield-halved", "Dados protegidos", "Cada corporação vê apenas os seus dados; cada utilizador, apenas o que lhe foi atribuído."]
      ];
      const hello = () => {
        const h = new Date().getHours();
        const n = (sessionStorage.getItem('currentUserDisplay') || '').trim().split(/\s+/).filter(Boolean);
        const name = n.length > 1 ? `${n[0]} ${n[n.length - 1]}` : (n[0] || '');
        return `${h < 6 ? 'Boa noite' : h < 13 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite'}${name ? `, ${esc(name)}` : ''}`;
      };
      const renderHome = () => {
        const pg = document.getElementById('page-main');
        if (!pg || pg.querySelector('.cbh')) return;
        pg.innerHTML = `<div class="major-card major-last-card">
          <div class="major-card-header">BEM-VINDO AO SISTEMA CB360 ONLINE</div>
          <div class="major-card-body cbw-root cbh cbh-wait">
            <div class="cbw-view" data-v="main">
              <div class="cbh-hero">
                <div><div class="cbh-hello">${hello()}</div>
                  <div class="cbh-date">${new Date().toLocaleDateString('pt-PT', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}).replace(/^./, c => c.toUpperCase())}</div></div>
                <div class="cbh-tag"><i class="fa-solid fa-fire-flame-curved"></i>
                  <span>Transição digital ao serviço da proteção e socorro.</span></div>
              </div>
              <p class="cbh-intro">O <strong>CB360 Online</strong> é a plataforma de gestão integrada do Corpo de Bombeiros, concebida para apoiar o comando, a Sala de Operações e os serviços administrativos.
                Reúne num único sistema a <strong>atividade operacional</strong>, as <strong>escalas e os recursos humanos</strong>, o <strong>DECIR</strong>, os <strong>registos INEM</strong> e as <strong>comunicações</strong>:
                cada informação é registada uma única vez, fica disponível em tempo real para quem dela precisa e os relatórios e ficheiros oficiais são gerados automaticamente.
                Com controlo rigoroso de acessos e total rastreabilidade, apoia a tomada de decisão do comando e liberta os operacionais para o que realmente importa: <strong>o socorro</strong>.</p>
              <div class="cbw-title">Módulos</div>
              <div class="cbw-grid">${HOME_MODS.map(card).join('')}</div>
              <div class="cbh-pillars">${HOME_PILLARS.map(([i, t, d]) => `<div class="cbh-pillar"><i class="fa-solid ${i}"></i><div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div>
            </div>
            ${HOME_MODS.map(([, t, d, , , sub], k) => sub ? `<div class="cbw-view" data-v="${k}" hidden>
              <div class="cbw-title">${t}</div>
              <p class="cbh-intro">${d}</p>
              <div class="cbw-grid">${sub.map(x => card(x)).join('')}</div>
            </div>` : '').join('')}
          </div>
          <div class="major-card-footer"></div>
        </div>`;
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderHome); else renderHome();
      const show = (root, v) => root.querySelectorAll(':scope > .cbw-view').forEach(x => { x.hidden = x.dataset.v !== String(v); });
      /* cartão com sub-lista: fica ativo se o utilizador vir o botão do submenu OU alguma das opções dele */
      const subItems = el => [...(el.closest('.cbw-root')?.querySelectorAll(`:scope > .cbw-view[data-v="${el.dataset.sub}"] .cbw-item[data-page]`) || [])];
      const allowed = el => canSee(menuBtn(el)) || (el.dataset.sub != null && subItems(el).some(x => canSee(menuBtn(x))));
      /* só aparecem as funções que a corporação tem (allowed_modules) E a que o utilizador tem acesso (igual ao menu) */
      const corpHas = el => {
        const mods = window.cb360CorpModules;
        if (!Array.isArray(mods) || !mods.length) return true;
        const has = x => !x.dataset.access || mods.includes(x.dataset.access);
        return has(el) || (el.dataset.sub != null && subItems(el).some(has));
      };
      const sync = () => {
        document.querySelectorAll('.cbw-item[data-page]').forEach(el => el.classList.toggle('cbw-hide', !corpHas(el) || !allowed(el)));
        const h = document.querySelector('#page-main .cbh');
        if (h) { h.classList.remove('cbh-wait'); const t = h.querySelector('.cbh-hello'); if (t) t.innerHTML = hello(); }
      };
      window.cb360WelcomeSync = sync;   /* chamado também quando os acessos do utilizador ficam aplicados */
      document.addEventListener('click', e => {
        const sb = e.target.closest('.sidebar [data-page]');
        if (sb) {
          setTimeout(() => {
            sync();
            /* no menu: botão de submenu da mesma página -> mostra os cartões desse submenu; botão do módulo -> página inicial */
            const root = document.querySelector('.page.active .cbw-root');
            if (!root) return;
            const it = [...root.querySelectorAll('.cbw-view[data-v="main"] .cbw-item[data-sub]')].find(x => menuBtn(x) === sb);
            show(root, it && sb.classList.contains('active') ? it.dataset.sub : 'main');
          }, 0);
          return;
        }
        const back = e.target.closest('.cbw-back');
        if (back) { show(back.closest('.cbw-root'), 'main'); return; }
        const it = e.target.closest('.cbw-item');
        if (!it || it.classList.contains('cbw-off')) return;
        const btn = it.dataset.page != null ? menuBtn(it) : null;
        if (it.dataset.sub != null) {
          if (btn && canSee(btn) && btn.dataset.page === it.dataset.page && !btn.classList.contains('active')) btn.click();   /* abre o submenu do lado esquerdo */
          show(it.closest('.cbw-root'), it.dataset.sub);
          return;
        }
        if (canSee(btn)) btn.click();
      });
    })();
    /* =======================================
    LOAD MAIN DATA · VERSÃO AGORA (aprovações: qualquer admin ativo)
    ======================================= */
    document.addEventListener('DOMContentLoaded', async () => {      
      const currentUser = sessionStorage.getItem("currentUserName") || "";
      const currentUserDisplay = sessionStorage.getItem("currentUserDisplay");
      const authNameEl = document.getElementById('authName');
      if (authNameEl) authNameEl.textContent = currentUserDisplay || "";
      /* ===================== VERIFICAÇÃO DE VALIDADE ===================== */
      async function checkUserValidity() {
        try {
          const nInt = sessionStorage.getItem("currentNInt");
          const corpNr = sessionStorage.getItem("currentCorpOperNr");
          if (!nInt || !corpNr) {
            window.location.href = "index.html";
            return false;
          }
          const headers = getSupabaseHeaders();
          const urlReg = `${SUPABASE_URL}/rest/v1/reg_elems?n_int=eq.${nInt}&corp_oper_nr=eq.${corpNr}&select=full_name,elem_state,acess`;
          const respReg = await fetch(urlReg, { headers });
          const dataReg = await respReg.json();
          if (!dataReg || dataReg.length === 0) {
            console.error(`❌ Acesso Negado: O utilizador ${nInt} não existe na corporação ${corpNr}`);
            alert("Erro: Utilizador ou Corporação inválidos para este acesso.");
            window.location.href = "index.html";
            return false;
          }
          const userReg = dataReg[0];
          const officialName = userReg.full_name;
          const urlUsers = `${SUPABASE_URL}/rest/v1/users?n_int=eq.${encodeURIComponent(nInt)}&corp_oper_nr=eq.${corpNr}&select=validate`;;
          const respUsers = await fetch(urlUsers, {headers});
          const dataUsers = await respUsers.json();
          if (dataUsers && dataUsers.length > 0) {
            const validade = dataUsers[0].validate;
            if (validade) {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const expireDate = new Date(validade);
              expireDate.setHours(0, 0, 0, 0);
              if (expireDate < today) {
                alert(`❌ CONTA EXPIRADA (${corpNr})\nO seu acesso terminou a ${expireDate.toLocaleDateString()}.`);
                window.location.href = "index.html";
                return false;
              }
            }
          }
          sessionStorage.setItem("allowedModules", userReg.acess || "");
          return true;
        } catch (error) {
          console.error("Erro crítico no login/validação:", error);
          return false;
        }
      }
      /* ====================== SINCRONIZAÇÃO SIDEBAR ====================== */
      function updateSidebarAccess(allowedModules, userAccesses = []) {
        const sidebarButtons = document.querySelectorAll(".sidebar-menu-button, .sidebar-submenu-button, .sidebar-sub-submenu-button");
        sidebarButtons.forEach(btn => {
          const access = btn.dataset.access;
          const visible = access && allowedModules.includes(access) && userAccesses.includes(access);
          btn.style.display = visible ? "block" : "none";
        });
      }
      /* ===================== BLOQUEIA SIDEBAR COMPLETAMENTE ===================== */
      function blockAllSidebar() {
        const sidebarButtons = document.querySelectorAll(".sidebar-menu-button, .sidebar-submenu-button, .sidebar-sub-submenu-button");
        sidebarButtons.forEach(btn => {
          btn.style.opacity = "0.4";
          btn.style.cursor = "not-allowed";
          btn.style.pointerEvents = "none";
          btn.style.filter = "grayscale(100%)";
          btn.disabled = true;
          if (!btn.dataset.blocked && !btn.querySelector('.blocked-icon')) {
            const lockIcon = document.createElement('span');
            lockIcon.className = 'blocked-icon';
            lockIcon.textContent = ' 🔒';
            lockIcon.style.marginLeft = '5px';
            btn.appendChild(lockIcon);
          }
          if (!btn.dataset.blocked) {
            btn.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              alert("❌ Acesso negado: você não tem permissões registadas.");
            }, true);
            btn.dataset.blocked = "true";
          }
        });
      }
      /* ======================= LOAD COPORATION DATA ====================== */
      async function loadCorporationHeader() {
        try {
          const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
          const response = await fetch(
            `${SUPABASE_URL}/rest/v1/corporation_data?select=corporation,logo_url,corp_oper_nr,allowed_modules,municipal_holiday,municipal_holiday_name&corp_oper_nr=eq.${corpOperNr}`, { 
              headers: getSupabaseHeaders() 
            }
          );
          const data = await response.json();
          if (data && data.length > 0) {
            const corp = data[0];
            const titleEl = document.querySelector('.header-title');
            const logoEl = document.querySelector('.cb-logo img');
            const nrEl = document.querySelector('.header-nr');
            if (titleEl) titleEl.textContent = corp.corporation;
            if (logoEl && corp.logo_url) logoEl.src = corp.logo_url;
            if (nrEl) nrEl.textContent = corp.corp_oper_nr;    
            const allowedModulesString = corp.allowed_modules || "";
            sessionStorage.setItem("allowedModules", allowedModulesString);
            sessionStorage.setItem("municipalHoliday", corp.municipal_holiday || "");
            sessionStorage.setItem("municipalHolidayName", corp.municipal_holiday_name || "Feriado Municipal");
            return allowedModulesString.split(",").filter(m => m.trim());
          }
          return [];
        } catch (error) {
          console.error("Erro ao carregar header da corporação:", error);
          return [];
        }
      }
      /* ========== USER ACCESSES =========== */
      async function loadUserAccessesSafe(nInt, corpOperNr) {
        if (!nInt || !corpOperNr) {
          return {acess: [], corpOperNr};
        }    
        const corpOperNrString = String(corpOperNr).trim();    
        try {
          const url = `${SUPABASE_URL}/rest/v1/reg_elems?select=acess,section,corp_oper_nr&n_int=eq.${encodeURIComponent(nInt)}&corp_oper_nr=eq.${corpOperNrString}`;
          const response = await fetch(url, { headers: getSupabaseHeaders() });
          if (!response.ok) throw new Error("Erro ao buscar dados do usuário");
          const data = await response.json();
          const correctRecords = data.filter(record => {
            const recordCorpNr = String(record.corp_oper_nr).trim();
            return recordCorpNr === corpOperNrString;
          });    
          if (!correctRecords.length) {
            console.warn(`❌ Nenhum acesso encontrado para o nº ${nInt} na corporação ${corpOperNrString}`);
            return { acess: [], corpOperNr: corpOperNrString };
          }
          const firstRecord = correctRecords[0];
          const accesses = firstRecord.acess?.split(",").map(a => a.trim()).filter(a => a) || [];
          return { acess: accesses, corpOperNr: corpOperNrString };
        } catch (err) {
          console.error("❌ ERRO:", err);
          return { acess: [], corpOperNr: corpOperNrString };
        }
      }
      /* ========== BLOCK ELEMENTS =========== */
      function blockIfNoAccess(el, accesses, userCorpOperNr) {
        const requiredAccess = el.getAttribute('data-access');
        const currentCorpOperNr = sessionStorage.getItem("currentCorpOperNr");
        if (!requiredAccess) return;
        if (currentCorpOperNr !== userCorpOperNr) {
          el.disabled = true;
          el.style.opacity = 0.5;
          el.style.cursor = "not-allowed";
          if (!el.dataset.accessListener) {
            el.addEventListener('click', e => {
              e.preventDefault();
              e.stopPropagation();
              alert(`❌ Acesso negado: corporação não corresponde.`);
            });
            el.dataset.accessListener = "true";
          }
          return;
        }
        if (!accesses.includes(requiredAccess)) {
          el.disabled = true;
          el.style.opacity = 0.5;
          el.style.cursor = "not-allowed";
          if (!el.dataset.accessListener) {
            el.addEventListener('click', e => {
              e.preventDefault();
              e.stopPropagation();
              alert(`❌ Acesso negado: você não tem permissão para "${requiredAccess}".`);
            });
            el.dataset.accessListener = "true";
          }
        }
      }
      /* ========== APPLY ACCESSES =========== */
      function applyAccessesSafe(accessesObj) {
        const { acess: accesses, corpOperNr: userCorpOperNr } = accessesObj;
        if (!accesses || accesses.length === 0) {
          document.querySelectorAll('[data-access]').forEach(el => {
            el.disabled = true;
            el.style.opacity = 0.5;
            el.style.cursor = "not-allowed";
            if (!el.dataset.accessListener) {
              el.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                alert(`❌ Acesso negado: você não tem permissões registadas.`);
              });
              el.dataset.accessListener = "true";
            }
          });          
          return false;
        }
        document.querySelectorAll('[data-access]').forEach(el => blockIfNoAccess(el, accesses, userCorpOperNr));
        return true;
      }
      /* ================= FLUXO CORRETO ================= */
      const allowedModules = await loadCorporationHeader();
      window.cb360CorpModules = allowedModules.map(m => m.trim()).filter(Boolean);
      const currentFullName = sessionStorage.getItem("currentUserDisplay");
      const currentCorpOperNr = sessionStorage.getItem("currentCorpOperNr");
      const isValid = await checkUserValidity(currentFullName);
      const accessResult = await loadUserAccessesSafe(sessionStorage.getItem("currentNInt"), currentCorpOperNr);
      const userHasAccess = isValid && applyAccessesSafe(accessResult);
      if (userHasAccess) {
        updateSidebarAccess(allowedModules, accessResult.acess);
        window.cb360WelcomeSync?.();
        cb360ShowPendingApprovals();
      } else {
        blockAllSidebar();
        window.cb360WelcomeSync?.();
      }
      await loadNotifications();
      startNotifPolling();
      initNotifDropdown();
      generateAccessCheckboxes();   /* a tabela dos elementos (Data Center) carrega ao abrir o painel, já não no login */
      /* ============== LOGOUT ============== */
      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          sessionStorage.removeItem("currentUserName");
          sessionStorage.removeItem("currentUserDisplay");
          sessionStorage.removeItem("currentUserCorpNr");
          sessionStorage.removeItem("currentUserPatent");
          window.location.replace("index.html");
        });
      }
    });
    /* =======================================
    TEMPO REAL PARTILHADO (cb360RT)
    - Uma só ligação ao Supabase Realtime para todo o Online (antes cada módulo abria a sua).
    - A base de dados manda um sinal vazio "mudou" para o canal "cb360-<nome>-<corporação>" quando a tabela muda
      (SQL 41 estados, 50 aprovações, 53 ocorrências / indisponibilidades / notificações). O sinal não leva dados:
      quem o recebe volta a ler a lista pelas regras de acesso de sempre (RLS).
    - cb360RT.on('nome', fn): fn corre quando chega o sinal, quando a ligação (re)liga (para apanhar o que se perdeu)
      e quando o operador volta à janela depois de 30 s fora. Devolve {ok()}: true enquanto o canal está ligado.
      Com ok() = false, cada módulo mantém a sua leitura periódica de reserva.
    - Biblioteca com versão fixa (não muda sozinha quando sai uma versão nova).
    ======================================= */
    window.cb360RT = window.cb360RT || (() => {
      const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.js';
      const subs = new Map();
      let libP = null, client = null, hiddenAt = 0;
      const corp = () => String(sessionStorage.getItem('currentCorpOperNr') || '').padStart(4, '0');
      function lib() {
        if (window.supabase?.createClient) return Promise.resolve(window.supabase);
        if (typeof SUPABASE_ANON_KEY === 'undefined') return Promise.reject(new Error('SUPABASE_ANON_KEY não existe'));
        return libP || (libP = new Promise((res, rej) => {
          const sc = document.createElement('script');
          sc.src = LIB;
          sc.onload = () => window.supabase?.createClient ? res(window.supabase) : rej(new Error('biblioteca do Supabase sem createClient'));
          sc.onerror = () => { libP = null; sc.remove(); rej(new Error('biblioteca do Supabase não carregou')); };
          document.head.appendChild(sc);
        }));
      }
      async function getClient() {
        if (client) return client;
        const sb = await lib();
        return client || (client = sb.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {accessToken: async () => sessionStorage.getItem('authToken')}));
      }
      function fire(s) {
        clearTimeout(s.deb);
        s.deb = setTimeout(() => s.fns.forEach(fn => { try { fn(); } catch (e) { console.warn('[tempo real]', s.topic, e); } }), 300);
      }
      async function connect(s) {
        if (s.busy) return;
        s.busy = true;
        clearTimeout(s.retry);
        try {
          const c = await getClient();
          if (s.ch) { const old = s.ch; s.ch = null; try { await c.removeChannel(old); } catch (_) {} }
          const ch = c.channel(s.topic)
            .on('broadcast', {event: 'mudou'}, () => fire(s))
            .subscribe(st => {
              if (s.ch !== ch) return;
              s.busy = false;
              if (st === 'SUBSCRIBED') { s.ok = true; fire(s); return; }
              s.ok = false;
              clearTimeout(s.retry);
              s.retry = setTimeout(() => connect(s), 5000);
            });
          s.ch = ch;
        } catch (e) {
          console.warn('[tempo real]', s.topic, e.message || e);
          s.ok = false;
          s.busy = false;
          s.retry = setTimeout(() => connect(s), 15000);
        }
      }
      function on(name, fn) {
        const topic = `cb360-${name}-${corp()}`;
        let s = subs.get(topic);
        if (!s) { s = {topic, fns: new Set(), ch: null, ok: false, busy: false, retry: null, deb: null}; subs.set(topic, s); connect(s); }
        s.fns.add(fn);
        return {ok: () => s.ok};
      }
      /* vigia: canal caído ou ligação perdida (PC a dormir, rede) -> volta a ligar */
      setInterval(() => {
        if (!client) return;
        const up = client.realtime.isConnected();
        subs.forEach(s => { if (!s.busy && (!up || !s.ch || s.ch.state !== 'joined')) { s.ok = false; connect(s); } });
      }, 30000);
      /* voltar à janela depois de 30 s fora: atualiza tudo (pode ter perdido sinais enquanto o PC dormia) */
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) { hiddenAt = Date.now(); return; }
        if (hiddenAt && Date.now() - hiddenAt > 30000) subs.forEach(fire);
        hiddenAt = 0;
      });
      return {on, client: getClient};
    })();
    /* =======================================
    PEDIDOS EM APROVAÇÃO
    - Ao abrir a main: popup com o número de pedidos "Em Aprovação" de cada área.
    - Depois, com a main aberta: aviso no canto (desaparece sozinho) sempre que entra um pedido novo.
      A base de dados manda um sinal vazio para o canal "cb360-aprov-<corporação>" (SQL 50) e a página
      volta a contar; se o número subiu, mostra o aviso. Sem o sinal ligado, volta a contar de 60 em 60 s (rede).
    - Só para administradores ativos. CB360_APPROVER_PATENTS limita aos postos de Comando
      (null = qualquer administrador ativo, para testes).
    - Cada área só aparece a quem tem essa página no menu. Clicar abre a página.
    ======================================= */
    const CB360_APPROVER_PATENTS = null;   /* TESTE: qualquer admin ativo. Só o Comando: ['COM', '2COM', 'ACOM'] */
    const PA = {areas: [], last: null, deb: null, poll: null};
    function paCorp() { return String(sessionStorage.getItem('currentCorpOperNr') || '').padStart(4, '0'); }
    /* reg_extras tem dia/mês/ano em colunas: só do dia de hoje em diante */
    function paFromToday() {
      const d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1;
      return `&or=(year.gt.${y},and(year.eq.${y},month.gt.${m}),and(year.eq.${y},month.eq.${m},day.gte.${d.getDate()}))`;
    }
    function paToday() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
    function paAllAreas() {
      const corp = paCorp(), pend = encodeURIComponent('Em Aprovação');
      return [
        {key: 'vol', label: 'Férias Voluntariado', icon: '🏖️', page: 'page-vacations-request', access: 'Consultar Pedidos', unit: ['pedido', 'pedidos'],
         query: () => `ped_vacat?corp_oper_nr=eq.${corp}&vacation_type=eq.Voluntariado&state=eq.${pend}`},
        {key: 'pro', label: 'Férias Profissional', icon: '🏖️', page: 'page-vacations-request-rh', access: 'Pedidos de Férias RH', unit: ['pedido', 'pedidos'],
         query: () => `ped_vacat?corp_oper_nr=eq.${corp}&vacation_type=eq.Profissional&state=eq.${pend}`},
        {key: 'evt', label: 'Turnos de Eventos', icon: '🗓️', page: 'page-event-disp', access: 'Consulta Disponibilidades', unit: ['disponibilidade', 'disponibilidades'],
         query: async () => `event_disp?corp_oper_nr=eq.${corp}&shift_state=eq.${pend}&event_shift_date=gte.${paToday()}${await paEndedEvents(corp)}`},
        {key: 'ext', label: 'Turnos Extra', icon: '⏱️', page: 'page-extras-disp', access: 'Consulta Disponibilidades Extra', unit: ['disponibilidade', 'disponibilidades'],
         query: () => `reg_extras?corp_oper_nr=eq.${corp}&value=eq.EX&state=eq.${pend}${paFromToday()}`},
        {key: 'uni', label: 'Pedidos de Fardamento', icon: '👕', page: 'page-uniform-orders', access: 'Gestão de Pedidos Fardamento', unit: ['pedido', 'pedidos'],
         query: () => `uniform_orders?corp_oper_nr=eq.${corp}&status=eq.${pend}`}
      ];
    }
    /* eventos encerrados antes do tempo (is_ended) não contam, mesmo com turnos futuros */
    async function paEndedEvents(corp) {
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/event_list?corp_oper_nr=eq.${corp}&is_ended=eq.true&select=event`, {headers: getSupabaseHeaders()});
        if (!r.ok) return '';
        const names = [...new Set((await r.json()).map(e => e.event).filter(Boolean))];
        if (!names.length) return '';
        return `&event=not.in.(${names.map(n => encodeURIComponent(`"${String(n).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`)).join(',')})`;
      } catch (e) { return ''; }
    }
    /* chefe de secção (SQL 58/59): pedidos de férias do voluntariado da sua secção por dar parecer */
    function paChiefArea() {
      return {key: 'chief', label: 'Parecer de Férias (Voluntariado)', icon: '📝', page: 'page-vacations-request', access: 'Consultar Pedidos',
              unit: ['pedido', 'pedidos'], pendLabel: 'por dar parecer',
              count: async () => {
                const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cb360_vacat_chief_list`, {method: 'POST', headers: getSupabaseHeaders(), body: JSON.stringify({p_year: new Date().getFullYear()})});
                if (!r.ok) return null;
                return (await r.json()).filter(x => x.state === 'Aguarda Parecer').length;
              }};
    }
    async function paIsChief() {
      const corp = sessionStorage.getItem('currentCorpOperNr'), nInt = sessionStorage.getItem('currentNInt');
      if (!corp || !nInt) return false;
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=is_section_chief,elem_state&n_int=eq.${encodeURIComponent(nInt)}&corp_oper_nr=eq.${corp}&limit=1`, {headers: getSupabaseHeaders()});
        if (!r.ok) return false;
        const u = (await r.json())[0];
        return !!(u && u.is_section_chief && u.elem_state !== false);
      } catch (e) { return false; }
    }
    function paMenuBtn(a) { return document.querySelector(`.sidebar [data-page="${a.page}"][data-access="${a.access}"]`); }
    /* o botão do menu (e os menus acima dele) tem de estar visível para este utilizador */
    function paCanSee(btn) {
      if (!btn || btn.style.display === 'none' || btn.disabled) return false;
      for (let n = btn.parentElement; n && !n.classList.contains('sidebar'); n = n.parentElement) {
        if (n.classList.contains('submenu') || n.classList.contains('sub-submenu')) {
          const t = n.previousElementSibling;
          if (t && (t.style.display === 'none' || t.disabled)) return false;
        }
      }
      return true;
    }
    async function paIsApprover() {
      const corp = sessionStorage.getItem('currentCorpOperNr'), nInt = sessionStorage.getItem('currentNInt');
      if (!corp || !nInt) return false;
      try {
        const ru = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=user_role,elem_state,patent_abv&n_int=eq.${encodeURIComponent(nInt)}&corp_oper_nr=eq.${corp}&limit=1`, {headers: getSupabaseHeaders()});
        if (!ru.ok) return false;
        const u = (await ru.json())[0];
        if (!u || u.user_role !== 'admin' || u.elem_state !== true) return false;
        return !CB360_APPROVER_PATENTS || CB360_APPROVER_PATENTS.includes(String(u.patent_abv || '').trim().toUpperCase());
      } catch (e) { return false; }
    }
    /* só o número (HEAD + count), sem trazer dados; null se falhar */
    async function paCount(a) {
      if (a.count) { try { return await a.count(); } catch (e) { return null; } }
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/${await a.query()}&select=id`, {method: 'HEAD', headers: {...getSupabaseHeaders(), 'Prefer': 'count=exact'}});
        if (!r.ok) return null;
        const n = parseInt((r.headers.get('content-range') || '').split('/')[1], 10);
        return Number.isFinite(n) ? n : null;
      } catch (e) { return null; }
    }
    function paOpen(page, access) { document.querySelector(`.sidebar [data-page="${page}"][data-access="${access}"]`)?.click(); }
    function paCss() {
      if (document.getElementById('pa-css')) return;
      const css = document.createElement('style');
      css.id = 'pa-css';
      css.textContent = `
        #popup-info li.pa-title {list-style: none; margin-bottom: 8px;}
        #popup-info li.pa-item {list-style: none; display: flex; justify-content: space-between; gap: 16px; padding: 7px 10px; margin: 4px 0;
          border-radius: 6px; background: #fff3e0; border-left: 4px solid #ef6c00; cursor: pointer; transition: background .12s ease;}
        #popup-info li.pa-item:hover {background: #ffe0b2;}
        #popup-info li.pa-item b {color: #ef6c00; white-space: nowrap;}
        #pa-toasts {position: fixed; top: 84px; right: 18px; z-index: 99990; display: flex; flex-direction: column; gap: 8px; pointer-events: none;}
        .pa-toast {pointer-events: auto; width: 300px; display: flex; align-items: flex-start; gap: 10px; padding: 11px 14px 11px 12px; border-radius: 10px; cursor: pointer;
          background: #fff; color: #2c3e50; border: 1px solid #f1d3b5; border-left: 5px solid #ef6c00; box-shadow: 0 10px 28px rgba(0,0,0,.22), 0 2px 6px rgba(0,0,0,.12);
          font-family: 'Segoe UI', sans-serif; animation: paIn .25s ease-out; position: relative; overflow: hidden;}
        .pa-toast.out {animation: paOut .3s ease-in forwards;}
        .pa-toast .pa-ico {font-size: 20px; line-height: 1;}
        .pa-toast .pa-txt {flex: 1; min-width: 0;}
        .pa-toast .pa-txt b {display: block; font-size: 13px; color: #ef6c00; margin-bottom: 2px;}
        .pa-toast .pa-txt span {display: block; font-size: 12.5px; line-height: 1.35;}
        .pa-toast .pa-x {font-size: 15px; color: #9aa3ab; line-height: 1; padding: 0 2px;}
        .pa-toast .pa-bar {position: absolute; left: 0; bottom: 0; height: 3px; background: #ef6c00; opacity: .55; animation: paBar linear forwards;}
        @keyframes paIn {from {opacity: 0; transform: translateX(30px);} to {opacity: 1; transform: none;}}
        @keyframes paOut {to {opacity: 0; transform: translateX(30px);}}
        @keyframes paBar {from {width: 100%;} to {width: 0;}}
      `;
      document.head.appendChild(css);
    }
    function paShowPopup(items) {
      const modal = document.getElementById('popup-info');
      const ul = modal?.querySelector('.popup-body ul');
      if (!ul) return;
      const total = items.reduce((s, a) => s + a.n, 0);
      ul.innerHTML = `<li class="pa-title">Tem ${total} ${total === 1 ? 'registo' : 'registos'} à espera de decisão:</li>` +
        items.map(a => `<li class="pa-item" data-page="${a.page}" data-access="${a.access}" title="Abrir ${a.label}">
            <span>${a.label}</span><b>${a.n} ${a.n === 1 ? a.unit[0] : a.unit[1]}</b></li>`).join('');
      ul.onclick = e => {
        const li = e.target.closest('li.pa-item');
        if (!li) return;
        closePopup('popup-info');
        ul.onclick = null;
        paOpen(li.dataset.page, li.dataset.access);
      };
      showPopup('popup-info');
      modal.querySelector('.popup-btn')?.addEventListener('click', () => { ul.onclick = null; }, {once: true});
    }
    /* aviso no canto: desaparece ao fim de 8 s (ou ao clicar no ✕); clicar no resto abre a página */
    function paToast(a, diff, total) {
      paCss();
      let box = document.getElementById('pa-toasts');
      if (!box) { box = document.createElement('div'); box.id = 'pa-toasts'; document.body.appendChild(box); }
      const MS = 8000;
      const t = document.createElement('div');
      t.className = 'pa-toast';
      t.title = `Abrir ${a.label}`;
      t.innerHTML = `<div class="pa-ico">${a.icon}</div>
        <div class="pa-txt"><b>${diff === 1 ? (a.unit[0] === 'pedido' ? 'Novo pedido' : 'Nova disponibilidade') : `${diff} ${a.unit[1] === 'pedidos' ? 'novos pedidos' : 'novas disponibilidades'}`}</b>
        <span>${a.label} · ${total} ${a.pendLabel || 'em aprovação'}</span></div>
        <div class="pa-x" title="Fechar">✕</div><div class="pa-bar" style="animation-duration:${MS}ms"></div>`;
      const close = () => { if (t.classList.contains('out')) return; t.classList.add('out'); setTimeout(() => t.remove(), 300); };
      t.addEventListener('click', e => { if (!e.target.closest('.pa-x')) paOpen(a.page, a.access); close(); });
      box.appendChild(t);
      while (box.children.length > 4) box.firstElementChild.remove();
      setTimeout(close, MS);
    }
    /* volta a contar; avisa das áreas em que o número subiu */
    async function paRecheck() {
      if (!PA.areas.length || !PA.last) return;
      const counts = await Promise.all(PA.areas.map(paCount));
      PA.areas.forEach((a, i) => {
        const n = counts[i];
        if (n === null) return;
        const before = PA.last[a.key];
        if (typeof before === 'number' && n > before) paToast(a, n - before, n);
        PA.last[a.key] = n;
      });
    }
    function paKick() { clearTimeout(PA.deb); PA.deb = setTimeout(paRecheck, 600); }
    async function cb360ShowPendingApprovals() {
      const [approver, chief] = await Promise.all([paIsApprover(), paIsChief()]);
      PA.areas = [...(approver ? paAllAreas() : []), ...(chief ? [paChiefArea()] : [])].filter(a => paCanSee(paMenuBtn(a)));
      if (!PA.areas.length) return;
      paCss();
      const counts = await Promise.all(PA.areas.map(paCount));
      PA.last = {};
      PA.areas.forEach((a, i) => { PA.last[a.key] = counts[i]; });
      const items = PA.areas.map((a, i) => ({...a, n: counts[i] || 0})).filter(a => a.n > 0);
      if (items.length) paShowPopup(items);
      /* a partir daqui: avisos de pedidos novos, pelo sinal "mudou" (SQL 50). Sem sinal ligado, volta a contar de 60 em 60 s;
         com sinal ligado, só de 10 em 10 min por segurança. Voltar à janela já é tratado pelo cb360RT. */
      const rt = window.cb360RT?.on('aprov', paKick);
      const tick = () => { if (!document.hidden || !rt?.ok()) paRecheck(); PA.poll = setTimeout(tick, rt?.ok() ? 600000 : 60000); };
      PA.poll = setTimeout(tick, rt ? 600000 : 60000);
    }
    /* =======================================
    MAIN SIDEBAR AND PANEL SIDEBAR
    ======================================= */
    document.addEventListener("DOMContentLoaded", () => {
      const sidebar = document.querySelector(".sidebar");
      if (!sidebar) return;
      const pages = document.querySelectorAll(".page");
      const specialAvos = ["page-main", "page-utilities", "page-data"];
      function showPageAndResetScroll(pageId) {
        if (!pageId) return;
        pages.forEach(p => {
          p.classList.remove("active");
          p.style.display = "none";
        });
        const page = document.getElementById(pageId);
        if (!page) return;
        page.style.display = "block";
        page.classList.add("active");
        requestAnimationFrame(() => {
          const main = document.querySelector(".main-content");
          if (main) main.scrollTop = 0;
          page.scrollTop = 0;
          window.scrollTo(0, 0);
          if (typeof clearFormFields === "function") clearFormFields(page);
          if (pageId === "volunteer-services-consulting") {
            if (typeof initializeFilters === "function") initializeFilters();
          }
          if (document.getElementById("panel-sendMails")) {
            loadMailAddresses("ro");
          }
          if (pageId === "page-cb360-redund") {
            if (document.getElementById('cb360-incident-wrapper')) {
              closeCb360Incident();
            } else if (typeof setDateFilter === "function") {
              const tbody = document.getElementById('cb360-table-body');
              if (tbody) tbody.innerHTML = `<tr>...A carregar...</tr>`;
              setDateFilter('day');
            }
          }
        });
      }
      function closeSubmenuRecursive(menu) {
        if (!menu) return;
        menu.style.display = "none";
        menu.querySelectorAll(
          ".sidebar-submenu-button, .sidebar-sub-submenu-button, .submenu-toggle, .sub-submenu-toggle"
        ).forEach(b => b.classList.remove("active"));
        menu.querySelectorAll(".submenu, .sub-submenu").forEach(sub => closeSubmenuRecursive(sub));
      }
      function deactivateSiblings(button) {
        let container = null;
        let selector = "";
        if (button.classList.contains("sidebar-menu-button")) {
          container = sidebar;
          selector = ".sidebar-menu-button";
        } else if (
          button.classList.contains("sidebar-submenu-button") ||
          button.classList.contains("sub-submenu-toggle")
        ) {
          container = button.closest(".submenu, .sub-submenu");
          selector = ".sidebar-submenu-button";
        } else if (button.classList.contains("sidebar-sub-submenu-button")) {
          container = button.closest(".sub-submenu");
          selector = ".sidebar-sub-submenu-button";
        }
        if (!container) return;
        Array.from(container.querySelectorAll(selector)).forEach(sib => {
          if (sib !== button) {
            sib.classList.remove("active");
            const next = sib.nextElementSibling;
            if (next && (next.classList.contains("submenu") || next.classList.contains("sub-submenu"))) {
              closeSubmenuRecursive(next);
            }
          }
        });
      }
      function openParentHierarchy(button) {
        let node = button.parentElement;
        while (node && node !== document.body) {
          if (node.classList && (node.classList.contains("submenu") || node.classList.contains("sub-submenu"))) {
            const toggle = node.previousElementSibling;
            if (toggle) toggle.classList.add("active");
            node.style.display = "flex";
          }
          node = node.parentElement;
        }
      }
      function clickWhenExists(selector, container = document, callback) {
        const button = container.querySelector(selector);
        if (button) {
          button.click();
          if (typeof callback === "function") callback();
          return true;
        }
        return false;
      }
      function navigateToPage(button) {
        if (!button) return;
        const isToggle = button.classList.contains("submenu-toggle") || button.classList.contains("sub-submenu-toggle");
        const hasPage = button.getAttribute("data-page")?.trim() !== "";
        const pageId = button.getAttribute("data-page");
        if (pageId === "page-panel-launch") {
          /* SQL 66: pede ao Supabase a chave do painel da própria corporação (cria na 1ª vez) e abre o painel com ela.
             A janela abre já (antes da resposta) para o browser não a bloquear como popup. */
          /* produção = qualquer domínio publicado (cb360.pt, cb360-online.vercel.app…); só o StackBlitz usa /painel sem .html */
          const isProduction = !/webcontainer|stackblitz/i.test(window.location.hostname);
          const painelPath = isProduction ? "/painel.html" : "/painel";
          const win = window.open("about:blank", "_blank");
          (async () => {
            try {
              const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cb360_painel_key`, {method: "POST", headers: getSupabaseHeaders(), body: "{}"});
              if (!r.ok) throw new Error(`HTTP ${r.status}`);
              const row = (await r.json())[0];
              if (!row || !row.panel_key) throw new Error("sem chave");
              const url = `${painelPath}?corp=${encodeURIComponent(row.corp_oper_nr)}&k=${encodeURIComponent(row.panel_key)}`;
              if (win) win.location.href = url; else window.open(url, "_blank");
            } catch (e) {
              console.error("[PAINEL] Não foi possível obter a chave do painel:", e);
              if (win) win.close();
              alert("Não foi possível abrir o Painel Digital. Tente novamente.");
            }
          })();
          return;
        }
        if (isToggle) {
          deactivateSiblings(button);
          openParentHierarchy(button);
          const nextMenu = button.nextElementSibling;
          if (nextMenu && (nextMenu.classList.contains("submenu") || nextMenu.classList.contains("sub-submenu"))) {
            if (nextMenu.style.display === "flex") {
              closeSubmenuRecursive(nextMenu);
              button.classList.remove("active");
            } else {
              nextMenu.style.display = "flex";
              button.classList.add("active");
            }
          }
          if (hasPage) showPageAndResetScroll(pageId);
          return;
        }
        if (!isToggle && button.classList.contains("sidebar-menu-button") && specialAvos.includes(pageId)) {
          button.classList.add("active");
          sidebar.querySelectorAll(".sidebar-menu-button").forEach(b => {
            if (b !== button) {
              b.classList.remove("active");
              const nextMenu = b.nextElementSibling;
              if (nextMenu && (nextMenu.classList.contains("submenu") || nextMenu.classList.contains("sub-submenu"))) {
                closeSubmenuRecursive(nextMenu);
              }
            }
          });
          openParentHierarchy(button);
          if (hasPage) showPageAndResetScroll(pageId);
        } else {
          deactivateSiblings(button);
          button.classList.add("active");
          openParentHierarchy(button);
          if (hasPage) showPageAndResetScroll(pageId);
        }
        if (pageId === "page-utilities") {
          const page = document.getElementById("page-utilities");
          if (page) {
            const interval = setInterval(() => {
              if (clickWhenExists(".panel-sidebar-menu-button[data-panel=\"epe\"]", page, () => {
              if (typeof loadVehiclesFromsessionStorage === "function") loadVehiclesFromsessionStorage();
                if (typeof loadInfosFromSupabase === "function") loadInfosFromSupabase();
                if (typeof loadRoutesFromSupabase === "function") loadRoutesFromSupabase();
                if (typeof loadCMAsFromSupabase === "function") loadCMAsFromSupabase();
                if (typeof loadElemsButtons === "function") loadElemsButtons();
                if (typeof loadNoHospFromSupabase === "function") loadNoHospFromSupabase();
                if (typeof loadocrReportsFromSupabase === "function") loadocrReportsFromSupabase();
                })) {
                clearInterval(interval);
              }
            }, 50);
          }
        }
        if (pageId === "page-data") {
          const page = document.getElementById("page-data");
          if (page) {
            const interval = setInterval(() => {
              if (clickWhenExists(".panel-sidebar-menu-button[data-panel=\"assoc\"]", page)) {
                clearInterval(interval);
              }
            }, 50);
          }
        }
        if (pageId === "page-plandir") {
          const page = document.getElementById("page-plandir");
          if (page) {
            const interval = setInterval(() => {
              if (clickWhenExists(".panel-sidebar-menu-button[onclick*=\"showPanelCard('plandir-d')\"]", page)) {
                clearInterval(interval);
              }
            }, 50);
          }
        }
        const onclickAttr = button.getAttribute("onclick");
        if (onclickAttr) {
          try {
            new Function(onclickAttr)();
          } catch (err) {
            console.warn("Erro onclick:", err);
          }
        }
      }
      sidebar.addEventListener("click", e => {
        const clicked = e.target.closest("button");
        if (!clicked || !sidebar.contains(clicked)) return;
        e.preventDefault();
        navigateToPage(clicked);
      });
      const initialActive = sidebar.querySelector("button.active");
      if (initialActive) navigateToPage(initialActive);
    });
    /* =======================================
    SIDEBAR BLINKER
    ======================================= */
    function createBlinker({pageId, tableId, blinkClass, primaryColor = "#343A40", blinkColor = "#DC3545"}) {
      let discoveryInterval = null;
      let discoveryObserver = null;
      let currentlyBlinkingTargets = [];
      function ensureBlinkStyle() {
        if (document.getElementById(`${blinkClass}-style`)) return;
        const style = document.createElement("style");
        style.id = `${blinkClass}-style`;
        style.textContent = `
          .${blinkClass} {
            animation: ${blinkClass}-anim 0.9s infinite;
          }
          @keyframes ${blinkClass}-anim {
            0% { background-color: ${primaryColor}; }
            50% { background-color: ${blinkColor}; }
            100% { background-color: ${primaryColor}; }
          }
        `;
        document.head.appendChild(style);
      }
      function isVisible(el) {
        return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
      }
      function findSubmenuButton() {
        return document.querySelector(`.sidebar-submenu-button[data-page="${pageId}"]`);
      }
      function findParentToggle() {
        const sidebar = document.querySelector(".sidebar");
        if (!sidebar) return null;
        const tops = sidebar.querySelectorAll(".sidebar-menu-button");
        for (const t of tops) {
          const next = t.nextElementSibling;
          if (next && (next.classList.contains("submenu") || next.classList.contains("sub-submenu"))) {
            if (next.querySelector(`button[data-page="${pageId}"]`)) return t;
          }
        }
        return null;
      }
      function startBlinkOnTargets(targets) {
        stopBlinking();
        ensureBlinkStyle();
        targets.forEach(el => el && el.classList.add(blinkClass));
        currentlyBlinkingTargets = targets.filter(Boolean);
      }
      function stopBlinking() {
        currentlyBlinkingTargets.forEach(el => el?.classList.remove(blinkClass));
        currentlyBlinkingTargets = [];
      }
      function decideAndStartBlink() {
        const btn = findSubmenuButton();
        if (btn && isVisible(btn)) {
          startBlinkOnTargets([btn]);
          return true;
        }
        const parentToggle = findParentToggle();
        if (parentToggle) {
          startBlinkOnTargets([parentToggle]);
          return true;
        }
        return false;
      }
      function startDiscovery() {
        if (discoveryInterval || discoveryObserver) return;
        if (decideAndStartBlink()) return;
        discoveryInterval = setInterval(() => {
          if (decideAndStartBlink()) {
            clearInterval(discoveryInterval);
            discoveryInterval = null;
          }
        }, 400);
        const sidebar = document.querySelector(".sidebar");
        if (!sidebar) return;
        discoveryObserver = new MutationObserver(() => {
          if (decideAndStartBlink() && discoveryInterval) {
            clearInterval(discoveryInterval);
            discoveryInterval = null;
          }
        });
        discoveryObserver.observe(sidebar, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['style', 'class']
        });
      }
      function stopDiscovery() {
        if (discoveryInterval) {
          clearInterval(discoveryInterval);
          discoveryInterval = null;
        }
        if (discoveryObserver) {
          discoveryObserver.disconnect();
          discoveryObserver = null;
        }
      }
      function startBlinkingSidebarButton() {
        if (!decideAndStartBlink()) startDiscovery();
      }

      function stopBlinkingSidebarButton() {
        stopBlinking();
        stopDiscovery();
      }
      async function tableHasData() {
        const tbody = document.getElementById(tableId);
        if (!tbody) return false;
        return Array.from(tbody.rows).some(row => !row.querySelector('td[colspan]'));
      }
      async function updateSidebarButtonBlinking() {
        try {
          if (await tableHasData()) {
            startBlinkingSidebarButton();
          } else {
            stopBlinkingSidebarButton();
          }
        } catch (err) {
          console.error("updateSidebarButtonBlinking erro:", err);
        }
      }
      setTimeout(updateSidebarButtonBlinking, 100);
      setInterval(updateSidebarButtonBlinking, 1000);
      return {
        start: startBlinkingSidebarButton,
        stop: stopBlinkingSidebarButton,
        update: updateSidebarButtonBlinking
      };
    }
    const veícIndispBlinker = createBlinker({
      pageId: "page-indisp",
      tableId: "active-unavailability-tbody",
      blinkClass: "blink-indisp-js",
      primaryColor: "#343A40",
      blinkColor: "#DC3545"
    });
    const occurrencesBlinker = createBlinker({
      pageId: "page-active_occurrences",
      tableId: "active-occurrences-tbody",
      blinkClass: "blink-active-occ-js",
      primaryColor: "#343A40",
      blinkColor: "#DC3545"
    });
    /* =======================================
    DATE CONFIGURATION
    ======================================= */
    function padNumber(num) {
      return String(num).padStart(2, '0');
    }
    function getCurrentDateStr() {
      const d = new Date();
      return `${d.getFullYear()}-${padNumber(d.getMonth()+1)}-${padNumber(d.getDate())}`;
    }
    function formatWSMSGDH(dateStr, timeStr) {
      if (!dateStr || !timeStr) return '';
      const date = new Date(dateStr + 'T' + timeStr);
      const day = padNumber(date.getDate());
      const hours = padNumber(date.getHours());
      const minutes = padNumber(date.getMinutes());
      const monthNames = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
      const month = monthNames[date.getMonth()];
      const year = String(date.getFullYear()).slice(-2);
      return `${day} *${hours}${minutes}* ${month}${year}`;
    }
    /* =======================================
    DATA LOADING FIELDS
    ======================================= */
    /* ============= VEHICLES ============= */
    /* a lista de veículos era pedida 4 vezes ao entrar (uma por caixa de escolha): agora 1 pedido, partilhado durante 60 s */
    let vehiclesListP = null, vehiclesListT = 0;
    async function fetchVehiclesFromSupabase() {
      if (!vehiclesListP || Date.now() - vehiclesListT > 60000) {
        vehiclesListT = Date.now();
        vehiclesListP = fetchVehiclesFromSupabaseNow();
      }
      const list = await vehiclesListP;
      if (!list) { vehiclesListP = null; return []; }   /* falhou: lista vazia e o próximo pede outra vez */
      return list.slice();
    }
    async function fetchVehiclesFromSupabaseNow() {
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/vehicle_status?select=vehicle`, {
          headers: getSupabaseHeaders()
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const vehicles = await response.json();
        return vehicles.map(vehicle => vehicle.vehicle);
      } catch (error) {
        console.error('Erro ao carregar veículos do Supabase:', error);
        return null;   /* antes: fallbackVehicles, que não existe em lado nenhum (dava erro) */
      }
    }
    async function populateSingleVehicleSelect(select) {
      let vehicles = await fetchVehiclesFromSupabase();
      vehicles.sort((a, b) => a.localeCompare(b, 'pt', {
        sensitivity: 'base'
      }));
      select.innerHTML = '<option value=""></option>';
      vehicles.forEach(vehicle => {
        const option = document.createElement('option');
        option.value = vehicle;
        option.textContent = vehicle;
        select.appendChild(option);
      });
    }
    async function populateIndependentVehicleSelect() {
      const selectId = 'new_vehicle_unavailable';
      const select = document.getElementById(selectId);
      if (!select) return console.warn(`Select com id "${selectId}" não encontrado.`);
      const vehicles = await fetchVehiclesFromSupabase();
      vehicles.sort((a, b) => a.localeCompare(b, 'pt', {
        sensitivity: 'base'
      }));
      select.innerHTML = '<option value=""></option>';
      vehicles.forEach(vehicle => {
        const option = document.createElement('option');
        option.value = vehicle;
        option.textContent = vehicle;
        select.appendChild(option);
      });
    }
    document.addEventListener('DOMContentLoaded', async () => {
      await populateIndependentVehicleSelect();
    });
    async function populateSitopVehicleSelect() {
      const selectId = 'sitop_veíc';
      const select = document.getElementById(selectId);
      if (!select) return console.warn(`Select com id "${selectId}" não encontrado.`);
      const vehicles = await fetchVehiclesFromSupabase();
      vehicles.sort((a, b) => a.localeCompare(b, 'pt', {
        sensitivity: 'base'
      }));
      select.innerHTML = '<option value=""></option>';
      vehicles.forEach(vehicle => {
        const option = document.createElement('option');
        option.value = vehicle;
        option.textContent = vehicle;
        select.appendChild(option);
      });
    }
    document.addEventListener('DOMContentLoaded', async () => {
      await populateSitopVehicleSelect();
    });
    /* ===== OCCORRNECE DESCRIPTIONS ====== */
    async function fetchClassOccorrById(classId) {
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/class_occorr?select=occorr_descr&class_occorr=eq.${encodeURIComponent(classId)}`, {
          headers: getSupabaseHeaders()
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        return data.length > 0 ? data[0].occorr_descr : '';
      } catch (error) {
        console.error("Erro ao buscar descrição da classe:", error);
        return '';
      }
    }
    /* a caixa é criada pelo wsmsprogramatics (depois deste ficheiro), por isso escuta-se no documento */
    {
      document.addEventListener('input', async (e) => {
        if (e.target.id !== 'class_occorr_input') return;
        const classId = e.target.value.trim();
        const descrInput = document.getElementById('occorr_descr_input');
        if (!classId) {
          descrInput.value = '';
          return;
        }
        const descr = await fetchClassOccorrById(classId);
        descrInput.value = descr;
      });
    }
    /* ============= DISTRICTS ============ */
    let cachedDistricts = null;
    async function fetchDistrictsFromSupabase() {
      if (cachedDistricts) return cachedDistricts;
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/districts_select?select=id,district`, {
          headers: getSupabaseHeaders()
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const districts = await resp.json();
        cachedDistricts = districts.map(d => ({
          id: d.id,
          name: d.district
        }));
        return cachedDistricts;
      } catch (e) {
        console.error("Erro ao buscar distritos:", e);
        return fallbackDistricts || [];
      }
    }
    let cachedCorpDistrictId;
    async function getCorpDefaultDistrictId(districts) {
      if (cachedCorpDistrictId !== undefined) return cachedCorpDistrictId;
      cachedCorpDistrictId = null;
      try {
        const corpOperNr = sessionStorage.getItem("currentCorpOperNr");
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/corporation_data?corp_oper_nr=eq.${corpOperNr}&select=corp_district&limit=1`, {headers: getSupabaseHeaders()});
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const name = (await resp.json())[0]?.corp_district || "";
        const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        cachedCorpDistrictId = districts.find(d => norm(d.name) === norm(name))?.id ?? null;
      } catch (e) {
        console.warn("Não foi possível obter o distrito da corporação:", e);
      }
      return cachedCorpDistrictId;
    }
    async function populateAllDistrictSelects(defaultDistrictId = null) {
      const districtSelects = document.querySelectorAll('[id*="district_select"]');
      if (districtSelects.length === 0) {
        return console.warn("Nenhum select de distritos encontrado");
      }
      const districts = await fetchDistrictsFromSupabase();
      if (defaultDistrictId === null) defaultDistrictId = await getCorpDefaultDistrictId(districts);
      const defaultDistrict = districts.find(d => d.id === defaultDistrictId);
      const otherDistricts = districts
        .filter(d => d.id !== defaultDistrictId)
        .sort((a, b) => a.name.localeCompare(b.name, 'pt', {sensitivity: 'base'}));
      // Com distrito da corporação: aparece em 1.º e fica escolhido. Sem ele: lista alfabética com opção vazia.
      const orderedDistricts = defaultDistrict ? [defaultDistrict, ...otherDistricts] : otherDistricts;
      districtSelects.forEach(sel => {
        sel.innerHTML = defaultDistrict ? '' : '<option value=""></option>';
        orderedDistricts.forEach(d => {
          const option = document.createElement('option');
          option.value = String(d.id);
          option.textContent = d.name;
          sel.appendChild(option);
        });
        sel.value = defaultDistrict ? String(defaultDistrict.id) : "";
      });
    }
    /* ============= COUNCILS ============= */
    const cachedCouncilsByDistrict = {};
    async function fetchCouncilsByDistrict(districtId) {
      if (!districtId) return [];
      if (cachedCouncilsByDistrict[districtId]) return cachedCouncilsByDistrict[districtId];
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/councils_select?select=id,council&district_id=eq.${districtId}`, {
          headers: getSupabaseHeaders()
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const councils = await resp.json();
        const mapped = councils.map(c => ({
          id: c.id,
          name: c.council
        }));
        cachedCouncilsByDistrict[districtId] = mapped;
        return mapped;
      } catch (e) {
        console.error("Erro ao buscar concelhos:", e);
        return fallbackCouncils[districtId] || [];
      }
    }
    async function populateCouncilSelectByDistrict(districtId, triggerSelectId = null) {
      let councilSelects;
      if (triggerSelectId) {
        const councilSelectId = triggerSelectId.replace('district', 'council');
        const specificSelect = document.getElementById(councilSelectId);
        councilSelects = specificSelect ? [specificSelect] : [];
      } else {
        councilSelects = document.querySelectorAll('[id*="council_select"]');
      }
      if (councilSelects.length === 0) return;
      const councils = await fetchCouncilsByDistrict(districtId);
      councilSelects.forEach(sel => {
        sel.innerHTML = '';
        const emptyOption = document.createElement('option');
        emptyOption.value = '';
        emptyOption.textContent = '';
        sel.appendChild(emptyOption);
        const parishSelectId = sel.id.replace('council', 'parish');
        const parishSelect = document.getElementById(parishSelectId);
        if (parishSelect) {
          parishSelect.innerHTML = '';
        }
        if (!councils.length) return;
        const orderedC = councils.sort((a, b) => a.name.localeCompare(b.name, 'pt', {
          sensitivity: 'base'
        }));
        orderedC.forEach(c => {
          const option = document.createElement('option');
          option.value = String(c.id);
          option.textContent = c.name;
          sel.appendChild(option);
        });
      });
    }
    /* ============= PARISHES ============= */
    async function fetchParishesByCouncil(councilId) {
      if (!councilId) return [];
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/parishes_select?select=parish&council_id=eq.${councilId}`, {
          headers: getSupabaseHeaders()
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const parishes = await resp.json();
        return parishes.map(p => p.parish);
      } catch (e) {
        console.error("Erro ao buscar freguesias:", e);
        return fallbackParishes[councilId] || [];
      }
    }
    async function populateParishesByCouncil(councilId, triggerSelectId, targetParish = null) {
      const parishSelectId = triggerSelectId.replace('council', 'parish');
      const parishSelect = document.getElementById(parishSelectId);
      if (!parishSelect) return;  
      const parishes = (await fetchParishesByCouncil(councilId))
        .sort((a, b) => a.localeCompare(b, 'pt', {
        sensitivity: 'base'
      }));    
      parishSelect.innerHTML = '';
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = '';
      parishSelect.appendChild(defaultOption);
      parishes.forEach(p => {
        const option = document.createElement('option');
        option.value = p;
        option.textContent = p;
        parishSelect.appendChild(option);
      });
      if (targetParish) {
        const normalize = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        const cleanTarget = normalize(targetParish);    
        const found = [...parishSelect.options].find(o => {
          if (!o.value) return false;
          const optText = normalize(o.text);
          return optText === cleanTarget || optText.includes(cleanTarget) || cleanTarget.includes(optText);
        });    
        if (found) {
          parishSelect.value = found.value;
          parishSelect.dispatchEvent(new Event('change'));
        } else {
          parishSelect.value = '';
          parishSelect.dispatchEvent(new Event('change'));
          console.warn("Freguesia do Nominatim não encontrada na base de dados oficial. Campo deixado em branco para evitar erros:", targetParish);
        }
      }
    }
    function setupHierarchicalSelects() {
      document.querySelectorAll('[id*="district_select"]').forEach(districtSelect => {
        districtSelect.addEventListener('change', async (e) => {
          const districtId = e.target.value;
          await populateCouncilSelectByDistrict(districtId, e.target.id);
        });
      });
      document.querySelectorAll('[id*="council_select"]').forEach(councilSelect => {
        councilSelect.addEventListener('change', async (e) => {
          const councilId = e.target.value;
          if (!councilId) {
            const parishSelectId = e.target.id.replace('council', 'parish');
            const parishSelect = document.getElementById(parishSelectId);
            if (parishSelect) {
              parishSelect.innerHTML = '';
            }
            return;
          }
          await populateParishesByCouncil(councilId, e.target.id);
        });
      });
    }
    document.addEventListener('DOMContentLoaded', async () => {
      await populateAllDistrictSelects();
      setupHierarchicalSelects();
      const districtSelects = document.querySelectorAll('[id*="district_select"]');
      for (const select of districtSelects) {
        await populateCouncilSelectByDistrict(select.value, select.id);
      }
    });
    function initializeNewSelectGroup(containerSelector) {
      const container = document.querySelector(containerSelector);
      if (!container) return;
      const districtSelects = container.querySelectorAll('[id*="district_select"]');
      const councilSelects = container.querySelectorAll('[id*="council_select"]');
      districtSelects.forEach(select => {
        select.addEventListener('change', async (e) => {
          const districtId = e.target.value;
          await populateCouncilSelectByDistrict(districtId, e.target.id);
        });
      });
      councilSelects.forEach(select => {
        select.addEventListener('change', async (e) => {
          const councilId = e.target.value;
          if (!councilId) {
            const parishSelectId = e.target.id.replace('council', 'parish');
            const parishSelect = document.getElementById(parishSelectId);
            if (parishSelect) parishSelect.innerHTML = '';
            return;
          }
          await populateParishesByCouncil(councilId, e.target.id);
        });
      });
      districtSelects.forEach(async (select) => {
        await populateAllDistrictSelects();
        await populateCouncilSelectByDistrict(select.value, select.id);
      });
    }
    /* ============= VICTIMS ============== */
    async function fetchVictimOptions(category) {
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/static_options?select=value&category=eq.${category}`, {
          headers: getSupabaseHeaders()
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        return data.map(d => d.value).filter(v => v);
      } catch (e) {
        console.error(`Erro ao buscar opções de ${category}:`, e);
        return [];
      }
    }
    async function populateSingleVictimSelect(select, category) {
      const options = await fetchVictimOptions(category);
      select.innerHTML = '<option value=""></option>';
      options.forEach(opt => {
        const optionEl = document.createElement('option');
        optionEl.value = opt;
        optionEl.textContent = opt;
        select.appendChild(optionEl);
      });
    }
    /* ======== GLOBAL PARAMETRES ========= */
    async function fetchGlobalOptions(category) {
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/static_options?select=value&category=eq.${category}`, {
          headers: getSupabaseHeaders()
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        return data.map(d => d.value).filter(v => v);
      } catch (e) {
        console.error(`Erro ao buscar opções de ${category}:`, e);
        return [];
      }
    }
        async function populateGlobalSelects() {
      const globalFields = [{id: 'alert_type', category: 'alert_type'}, {id: 'alert_source', category: 'alert_source'}, {id: 'channel_maneuver', category: 'channel_maneuver'},
                            {id: 'ppi_type', category: 'ppi_type'}, {id: 'solicitation_type', category: 'solicitation_type'}, {id: 'solicitation_motive', category: 'solicitation_motive'},
                            {id: 'solicitation_shift', category: 'solicitation_shift'}, {id: 'new_reason_unavailability', category: 'reason_unavailability'}, {id: 'new_unavailability_local', category: 'local_unavailability'},
                            {id: 'state_municipality_grid', category: 'municipality_grid'}, {id: 'cma_type_01', category: 'cma_type'}, {id: 'cma_type_02', category: 'cma_type'}, {id: 'cma_type_03', category: 'cma_type'},
                            {id: 'cma_type_04', category: 'cma_type'}, {id: 'cma_type_05', category: 'cma_type'}, {id: 'cma_type_06', category: 'cma_type'}, {id: 'win_patent', category: 'patent_choice'},
                            {id: 'service_refusal_type', category: 'refusal_type'}, {id: 'service_refusal_motive', category: 'refusal_motive'}, {id: 'reason_for_ineinop', category: 'refusal_motive'},
                            {id: 'refusals_year_filter', category: 'refusal_year_filter'}, {id: 'ineinop_year_filter', category: 'refusal_year_filter'}, {id: 'refusal_month_filter', category: 'refusal_month_filter'},
                            {id: 'refusal_year_filter', category: 'refusal_year_filter'}, {id: 'sitop_type_failure', category: 'sitop_failure_type'},
                            {id: 'moa_cb', category: 'moa_cb_choose'}, {id: 'moa_device_type', category: 'moa_device'}, {id: 'moa_epe_type', category: 'moa_epe_state'},
                            {id: 'moa_eco_sit', category: 'moa_situation'}, {id: 'moa_oco_sit', category: 'moa_situation'}, {id: 'moa_era_sit', category: 'moa_situation'},
                            {id: 'moa_eob_sit', category: 'moa_situation'}, {id: 'moa_mef_sit', category: 'moa_mef_val'},
                            {id: 'moa_eco_pront', category: 'moa_pertime'}, {id: 'moa_ned_pront', category: 'moa_formnot'}, {id: 'moa_oco_pront', category: 'moa_pertime'},
                            {id: 'moa_era_pront', category: 'moa_pertime'}, {id: 'moa_eob_pront', category: 'moa_pertime'}, {id: 'moa_rsc_pront', category: 'moa_optref'}];
      const categories = [...new Set(globalFields.map(f => f.category))];
      let byCategory = {};
      try {
        const resp = await fetch(`${SUPABASE_URL}/rest/v1/static_options?select=category,value&category=in.(${categories.join(',')})&order=id`, {
          headers: getSupabaseHeaders()
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        (await resp.json()).forEach(r => {
          if (!r.value) return;
          (byCategory[r.category] ||= []).push(r.value);
        });
      } catch (e) {
        console.error("Erro ao buscar opções globais:", e);
      }
      for (const field of globalFields) {
        const select = document.getElementById(field.id);
        if (!select) continue;
        select.innerHTML = '<option value=""></option>';
        (byCategory[field.category] || []).forEach(opt => {
          const optionEl = document.createElement('option');
          optionEl.value = opt;
          optionEl.textContent = opt;
          select.appendChild(optionEl);
        });
      }
    }
    document.addEventListener('DOMContentLoaded', populateGlobalSelects);
    /* =======================================
    POPUPS
    ======================================= */
    /* =========== SISTEMA DE POPUPS MODERNO =========== */
    function showPopup(id, mensagem, clearFields = false) {
      const modal = document.getElementById(id);
      if (!modal) return;
      const ul = modal.querySelector('.popup-body ul');
      if (ul && mensagem) {
        if (Array.isArray(mensagem)) {
          ul.innerHTML = mensagem.map(m => `<li style="list-style:none;">• ${m}</li>`).join('');
        } else {
          ul.innerHTML = `<li>${mensagem}</li>`;
        }
      }
      modal.classList.add('show');
      setTimeout(() => {
        modal.focus();
      }, 50);
      const okBtn = modal.querySelector('.popup-btn');
      if (okBtn) {
        okBtn.onclick = () => {
          closePopup(id);
          if (clearFields) clearFormFields();
        };
      }
    }
    function showbreve() {
      showPopup('popup-maininfo', `Este módulo estará brevemente disponível no CB360.`);
    }
    function closePopup(id) {
      const modal = document.getElementById(id);
      if (modal) modal.classList.remove('show');
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const activeModal = document.querySelector('.popup-modal.show');
        if (activeModal) {
          e.preventDefault();
          const okBtn = activeModal.querySelector('.popup-btn');
          if (okBtn) okBtn.click();
        }
      }
    });
    document.getElementById('footer-year').textContent = new Date().getFullYear();
    /* ==================================== */    
    /* ============ TEMP POPUP ============ */    
    /* ==================================== */
    function showTempWarning(message) {
      const modal = document.getElementById("popup-temp-modal");
      if (!modal) return;
      const textElem = modal.querySelector("p");
      if (textElem) textElem.innerHTML = message;
      modal.classList.add("show");
      modal.focus();
    }    
    function setupTempPopup() {
      const modal = document.getElementById("popup-temp-modal");
      const okBtn = document.getElementById("popup-temp-ok-btn");
      if (!modal || !okBtn) return;  
      okBtn.onclick = () => {
        modal.classList.remove("show");
        const mainButton = document.querySelector('[data-page="page-main"]');
        if (mainButton) {
          mainButton.click();
        }
      };  
      modal.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          okBtn.click();
        }
      });  
      modal.addEventListener("transitionend", () => {
        if (modal.classList.contains("show")) {
          modal.focus();
        }
      });
    }
    setupTempPopup();    
    /* ==================================== */
    /* ==================================== */    
    /* ==================================== */
    /* =======================================
    GENERIC FUNCTIONS
    ======================================= */    
    /* ========== GENERIC CLEAR =========== */   
    /* Limpa os campos SÓ da página indicada (por defeito, a página aberta) — antes limpava o documento todo,
       o que estragava os filtros das outras páginas.
       Os selects de ano/mês (filtros que cada página põe no período atual) e os que têm data-keep não são tocados:
       a limpeza corria logo a seguir à página os escolher e voltava-os à 1.ª opção. */
    function clearFormFields(root) {
      const scope = (root && root.querySelectorAll) ? root : (document.querySelector('.page.active') || document);
      const keepSel = s => s.dataset.keep !== undefined || /(year|month)/i.test(`${s.id} ${s.name || ''}`);
      const today = getCurrentDateStr();
      scope.querySelectorAll('input[type="text"], input[type="time"]').forEach(i => i.value = '');
      scope.querySelectorAll('select').forEach(s => { if (!keepSel(s)) s.selectedIndex = 0; });
      scope.querySelectorAll('input[type="date"]').forEach(i => i.value = today);
      scope.querySelectorAll('textarea').forEach(t => t.value = '');
      scope.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
      setTimeout(() => {
        const parishSelect = document.getElementById('parish_select');
        if (parishSelect) {
          parishSelect.innerHTML = '';
        }
      }, 10);
    }
    /* ============= VEHICLES ============= */
    /* ====== GENERIC MAIL GREETINGS ====== */
    function getGreeting(customDate) {
      const now = customDate ? new Date(customDate) : new Date();
      const hour = now.getHours();
      if (hour >= 6 && hour < 12) {
        return "Bom dia,";
      } else if (hour >= 12 && hour < 20) {
        return "Boa tarde,";
      } else {
        return "Boa noite,";
      }
    }   
    /* ====== GENERIC COMMANDER LOAD ====== */
    async function getCommanderName(corpOperNr) {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/reg_elems?select=abv_name&corp_oper_nr=eq.${corpOperNr}&patent=eq.Comandante&type_quad=eq.QCOM`, {
            headers: getSupabaseHeaders()
          }
        );
        if (!res.ok) throw new Error("Erro ao buscar o comandante");
        const data = await res.json();
        return data[0]?.abv_name || "Comandante";
      } catch (err) {
        console.error(err);
        return "Comandante";
      }
    }
    function createTableWrapper(container) {
      let wrapper = container.querySelector(".table-container");
      if (!wrapper) {wrapper = document.createElement("div"); wrapper.className = "table-container"; container.appendChild(wrapper);}
      wrapper.innerHTML = "";
      Object.assign(wrapper.style, {position:"relative", maxHeight:"75vh", height:"450px", overflowY:"auto"});
      return wrapper;
    }
    /* =======================================
    CONSTANTES
    ======================================= */
    /* ─── CONSTANTES PARTILHADAS (DECIR + FOMIO) ────────────── */
    const MONTH_NAMES_PT = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
    const MONTH_NAMES_UPPER = MONTH_NAMES_PT.map(m => m.toUpperCase());
    const DECIR_MONTH_NAMES = ["Maio","Junho","Julho","Agosto","Setembro","Outubro"];
    const BLOCKED_MONTHS_DEFAULT = [0,1,2,3,10,11];
    /* ─── CONSTANTES FOMIO (SCALES) ─────────────────────────── */
    const SCALES_TITLE_MAIN_STYLE = "text-align:center;margin-top:10px;background:#ffcccc;padding:8px;font-weight:bold;font-size:18px;";
    const SCALES_TITLE_SUB_STYLE = "text-align:center;margin-bottom:5px;margin-top:-15px;font-size:14px;background:#ffcccc;padding:6px;";
    const TITLE_MONTHYEAR_STYLE = "text-align:center;margin-bottom:-15px;font-size:14px;font-weight:bold;background:#ffffcc;padding:6px;";
    const COMMON_TH_STYLE = "border:1px solid #ccc;border-top:0;border-left:0;width:35px;padding:2px;font-size:11px;text-align:center;background:#f0f0f0;";
    const COMMON_THTOTAL_STYLE = "border:1px solid #ccc;border-top:0;border-left:0;padding:2px;text-align:center;font-size:10px;width:30px;";
    const COMMON_TD_STYLE = "border:1px solid #ccc;border-top:0;border-left:0;padding:4px;text-align:center;font-size:13px;width:35px;";
    const COMMON_TDSPECIAL_STYLE = "font-weight:bold;font-size:15px;background:#2b284f;color:#cfcfcf;height:12px;line-height:12px;";
    const COMMON_TDTOTAL_STYLE = "border:1px solid #ccc;border-top:0;border-left:0;padding:4px;width:30px;text-align:center;font-weight:bold;";
    const COMMON_TDLABEL_STYLE = "border:1px solid #ccc;border-top:0;border-bottom:0;border-left:0;padding:4px;width:30px;text-align:center;font-weight:bold;";
    const TABLE_STYLE = "margin-top:10px;border-collapse:separate;border-spacing:0 5px;font-size:12px;text-align:center;margin-left:auto;margin-right:auto;";
    const TD_CODE_STYLE = "border:1px solid #ccc;font-weight:bold;padding:4px 6px;width:40px;white-space:nowrap;";
    const TD_DESC_STYLE = "border:1px solid #ccc;background:#fff;padding:4px 6px;width:110px;text-align:left;font-size:13px;white-space:nowrap;border-left:0;";
    const TD_SPACER_STYLE = "width:5px;";
    const MAX_COLS_PER_ROW = 30;
    const WEEKEND_COLOR = "#f9e0b0";
    const BLOCKED_MONTHS_DECIR = [0,1,2,3,10,11];
    const CELL_COLORS = {PD:{background:"#2fc41a",color:"#fff"}, PN:{background:"#add8e6",color:"#000"}, PT:{background:"#183b7a",color:"#fff"},
                         BX:{background:"#ed1111",color:"#fff"}, LC:{background:"#ed1111",color:"#fff"}, FO:{background:"#b3b3b3",color:"#000"}, 
                         FE:{background:"#995520",color:"#fff"}, FD:{background:"#519294",color:"#fff"}, FN:{background:"#4f1969",color:"#fff"}, 
                         ED:{background:"#b6fcb6",color:"#000"}, EN:{background:"#1e3a8a",color:"#fff"}, ET:{background:"#006400",color:"#fff"}, 
                         EP:{background:"#ff9800",color:"#000"}, N: {background:"#383838",color:"#fff"}};
    const CONFLICT_MESSAGES = {DECIR_TO_PIQUETE: "Elemento já escalado para serviço de Piquete, selecione apenas ED ou solicite ao Chefe de Secção a remoção do elemento do serviço de Piquete!",
                               PIQUETE_TO_DECIR: "Elemento já escalado para serviço de DECIR, selecione outro dia ou solicite ao responsável pela escala de DECIR a remoção do elemento do serviço de DECIR!"};
    const DECIR_LEGEND  = [{code:"ED",desc:"ECIN Dia"},{code:"EN",desc:"ECIN Noite"},{code:"ET",desc:"ECIN 24 Hrs."}];
    const ESCALA_LEGEND = [/*{code:"PD",desc:"Piquete Dia"}*/,{code:"PN",desc:"Piquete Noite"},/*{code:"PT",desc:"Piquete 24 Hrs."}*/,{code:"BX",desc:"Baixa"},
                           {code:"LC",desc:"Licença"},{code:"FE",desc:"Férias"},{code:"FO",desc:"Formação"},/*{code:"FD",desc:"Estágio Dia"},{code:"FN",desc:"Estágio Noite"}*/,];
    const ECIN_EXTRA = [{code:"ED",desc:"ECIN Dia"},{code:"EN",desc:"ECIN Noite"},{code:"ET",desc:"ECIN 24 Hrs."},{code:"EP",desc:"ECIN D\\Piquete N"}];    
    /* ─── HELPERS PARTILHADOS ────────────────────────────────── */
    const $ = id => document.getElementById(id);
    const parseCurrency = txt => !txt ? 0 : parseFloat(txt.replace('€','').replace(/\s/g,'').replace(/\./g,'').replace(',','.')) || 0;
    const parseVal = id => parseFloat(($( id)?.value||"0").replace(",",".")) || 0;
    const formatCurrency = v => new Intl.NumberFormat('pt-PT',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2}).format(v);
    const formatNumber = v => new Intl.NumberFormat('pt-PT',{minimumFractionDigits:0,maximumFractionDigits:0}).format(v);
    const getCorpId = () => sessionStorage.getItem('currentCorpOperNr');
    async function supabaseFetch(path, opts = {}) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {headers: getSupabaseHeaders(), ...opts});
      if (!res.ok) throw new Error(await res.text() || `HTTP ${res.status}`);
      return res.json();
    }
    function atNoonLocal(y, mIndex, d) {
      return new Date(y, mIndex, d, 12, 0, 0, 0);
    }
    function addDays(baseDate, days) {
      const d = new Date(baseDate);
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() + days);
      return d;
    }
    function getPortugalHolidays(year) {
      const fixed = [{month:1,day:1,name:"Ano Novo"},{month:4,day:25,name:"Dia da Liberdade"},{month:5,day:1,name:"Dia do Trabalhador"},
                     {month:6,day:10,name:"Dia de Portugal"},{month:8,day:15,name:"Assunção de Nossa Senhora"},
                     {month:10,day:5,name:"Implantação da República"},{month:11,day:1,name:"Todos os Santos"},{month:12,day:1,name:"Restauração da Independência"},
                     {month:12,day:8,name:"Imaculada Conceição"},{month:12,day:25,name:"Natal"}];
      const mh = (sessionStorage.getItem("municipalHoliday") || "").split("-").map(Number);
      if (mh.length === 2 && mh[0] && mh[1]) {
        fixed.push({month: mh[0], day: mh[1], name: sessionStorage.getItem("municipalHolidayName") || "Feriado Municipal"});
      }
      const a=year%19, b=Math.floor(year/100), c=year%100, d=Math.floor(b/4), e=b%4;
      const f=Math.floor((b+8)/25), g=Math.floor((b-f+1)/3), h=(19*a+b-d-g+15)%30;
      const i=Math.floor(c/4), k=c%4, l=(32+2*e+2*i-h-k)%7, m=Math.floor((a+11*h+22*l)/451);
      const month=Math.floor((h+l-7*m+114)/31), day=((h+l-7*m+114)%31)+1;
      const easter = atNoonLocal(year, month-1, day);
      const mobile = [{date:addDays(easter,-47),name:"Carnaval",optional:true},{date:addDays(easter,-2),name:"Sexta-feira Santa",optional:false},
                      {date:easter,name:"Páscoa",optional:false},{date:addDays(easter,60),name:"Corpo de Deus",optional:false}];
      return [...fixed.map(h => ({date:atNoonLocal(year,h.month-1,h.day),name:h.name,optional:false})), ...mobile];
    }
    function decirMakeWrapper(container) {
      let wrapper = container.querySelector(".table-container");
      if (!wrapper) {wrapper = document.createElement("div"); wrapper.className = "table-container"; container.appendChild(wrapper);}
      wrapper.innerHTML = "";
      Object.assign(wrapper.style, {position:"relative", maxHeight:"75vh", height:"500px", overflowY:"auto"});
      return wrapper;
    }
    function makeTh(txt, cssExtra = "", style = {}) {
      const th = document.createElement("th");
      th.innerHTML = txt;
      th.style.cssText = COMMON_TH_STYLE + cssExtra;
      Object.assign(th.style, style);
      return th;
    }
    function makeTd(txt = "", cssExtra = "") {
      const td = document.createElement("td");
      td.textContent = txt;
      td.style.cssText = COMMON_TD_STYLE + cssExtra;
      return td;
    }
    function makeTitle(text, bg = "#3ac55b") {
      const h = document.createElement("h3");
      h.textContent = text;
      Object.assign(h.style, {textAlign: "center", margin: "20px 0 -15px 0", background: bg, height: "30px", borderRadius: "3px", lineHeight: "30px", padding: "0 8px"});
      return h;
    }    
    /* =========================
    POPUP EMIT
    ========================= */
    function showLoadingPopup(message) {
      document.getElementById("loading-popup")?.remove();
      document.getElementById("loading-overlay")?.remove();
      const overlay = document.createElement("div");
      overlay.id = "loading-overlay";
      overlay.style.cssText = `position: fixed; inset: 0; background: rgba(15,23,42,0.55); backdrop-filter: blur(6px); z-index: 10000; animation: fadeIn 0.25s ease;`;
      const popup = document.createElement("div");
      popup.id = "loading-popup";
      popup.style.cssText = `position: fixed; top: 50%; left: 50%; transform: translate(-50%,-50%); background: #0f172a; padding: 36px 40px; border-radius: 18px;
                             box-shadow: 0 25px 60px rgba(0,0,0,0.4); z-index: 10000; text-align: center; min-width: 400px; max-width: 90%; 
                             font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; animation: popupIn 0.25s ease;`;
      const spinner = document.createElement("div");
      spinner.style.cssText = `width: 52px; height: 52px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.12); border-top: 4px solid #38bdf8; margin: 0 auto 22px;
                               animation: spin 0.8s linear infinite;`;
      const text = document.createElement("p");
      text.id = "loading-popup-text";
      text.textContent = message;
      text.style.cssText = `font-size: 17px; font-weight: 600; color: #e2e8f0; margin: 0 0 18px;`;
      const progressBar = document.createElement("div");
      progressBar.id = "loading-progress-bar";
      progressBar.style.cssText = `width: 100%; height: 5px; background: rgba(255,255,255,0.1); border-radius: 999px; overflow: hidden;`;
      const progressFill = document.createElement("div");
      progressFill.id = "loading-progress-fill";
      progressFill.style.cssText = `width: 0%; height: 100%; background: linear-gradient(90deg,#38bdf8,#6366f1); border-radius: 999px; transition: width 0.35s ease;`;
      progressBar.appendChild(progressFill);
      popup.appendChild(spinner);
      popup.appendChild(text);
      popup.appendChild(progressBar);
      document.body.appendChild(overlay);
      document.body.appendChild(popup);
      if (!document.getElementById("popup-animations")) {
        const style = document.createElement("style");
        style.id = "popup-animations";
        style.textContent = `@keyframes spin {to {transform: rotate(360deg);}}
                             @keyframes popupIn {from {opacity: 0; transform: translate(-50%,-45%) scale(0.98);} to {opacity: 1; transform: translate(-50%,-50%) scale(1);}}
                             @keyframes fadeIn {from {opacity: 0;} to {opacity: 1;}}`;
        document.head.appendChild(style);
      }
    }
    function updateLoadingPopup(message, progress = null) {
      const text = document.getElementById("loading-popup-text");
      if (text) text.textContent = message;
      if (progress !== null) { const fill = document.getElementById("loading-progress-fill"); if (fill) fill.style.width = `${progress}%`; }
    }
    function hideLoadingPopup() {
      const duration = 0;
      ["loading-popup", "loading-overlay"].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.animation = id === "loading-popup"
          ? "popupFadeOut 0.3s ease-out"
          : "overlayFadeOut 0.3s ease-out";
        setTimeout(() => el.remove(), duration);
      });
    }
    /* =====================================================================
    PAINEL DE FÉRIAS (layout novo) — usado pela Gestão Operacional (Voluntariado)
    e pelos Recursos Humanos (Profissional). Colar UMA vez no js (antes das secções
    VACATIONS e PEDIDOS DE FÉRIAS PROFISSIONAIS).
    Cada página cria o seu painel com createVacBoard({...}); aprovar/recusar continua
    a ser feito pelas funções que já existem (updateVacatState / rhvUpdateState).
    ===================================================================== */
    (function vbInjectCss() {
      const old = document.getElementById('vb-css');
      if (old && old.dataset.v === '3') return;
      if (old) old.remove();
      const css = `
      .vb {font-size: 13px; color: #2c3e50;}
      .vb-toolbar {display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 14px;}
      .vb-year {display: inline-flex; align-items: center; border: 1px solid #dee2e6; border-radius: 8px; overflow: hidden; background: #fff;}
      .vb-year button {border: 0; background: #fff; width: 30px; height: 32px; cursor: pointer; font-size: 16px; color: #8b0000;}
      .vb-year button:hover {background: #f8eaea;}
      .vb-year span {min-width: 54px; text-align: center; font-weight: 700; font-size: 14px;}
      .vb-chips {display: inline-flex; gap: 6px; flex-wrap: wrap;}
      .vb-chip {border: 1px solid #dee2e6; background: #fff; border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 600; color: #495057; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;}
      .vb-chip i {width: 8px; height: 8px; border-radius: 50%; display: inline-block;}
      .vb-chip.on {background: #2c3e50; color: #fff; border-color: #2c3e50;}
      .vb-search {margin-left: auto; height: 32px; border: 1px solid #dee2e6; border-radius: 8px; padding: 0 10px; font-size: 12.5px; min-width: 220px;}
      .vb-kpis {display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-bottom: 14px;}
      .vb-kpi {background: #fff; border: 1px solid #e9ecef; border-radius: 10px; padding: 12px 14px; display: flex; align-items: center; gap: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.05); border-left: 4px solid var(--c);}
      .vb-kpi-ico {width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: color-mix(in srgb, var(--c) 14%, #fff); color: var(--c); font-size: 17px; flex-shrink: 0;}
      .vb-kpi b {display: block; font-size: 22px; line-height: 1.1; color: #1f2d3a;}
      .vb-kpi small {font-size: 11px; color: #6c757d; text-transform: uppercase; letter-spacing: .4px; font-weight: 600;}
      .vb-months {display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 16px;}
      .vb-month {position: relative; background: #fff; border: 1px solid #e9ecef; border-radius: 10px; padding: 10px 10px 9px; cursor: pointer; text-align: left; transition: transform .12s ease, box-shadow .12s ease, border-color .12s ease;}
      .vb-month:hover {transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,.08);}
      .vb-month.empty {opacity: .5;}
      .vb-month.sel {border-color: #c62828; box-shadow: 0 0 0 2px rgba(198,40,40,.18);}
      .vb-month .vb-mname {font-weight: 700; font-size: 13px; color: #2c3e50;}
      .vb-month .vb-mcount {font-size: 11px; color: #6c757d; margin-top: 2px;}
      .vb-month .vb-mbar {display: flex; height: 5px; border-radius: 3px; overflow: hidden; margin-top: 7px; background: #f1f3f5;}
      .vb-month .vb-mbar span {display: block; height: 100%;}
      .vb-month .vb-pend {position: absolute; top: -7px; right: -7px; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; background: #f39c12; color: #fff; font-size: 11.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(243,156,18,.45);}
      .vb-panel {background: #fff; border: 1px solid #e9ecef; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.05); height: 385px; display: flex; flex-direction: column;}
      .vb-panel-head {display: flex; align-items: center; flex-wrap: wrap; gap: 10px; padding: 12px 16px; border-bottom: 1px solid #e9ecef; background: #fafbfc;}
      .vb-panel-head h4 {margin: 0; font-size: 15px; color: #2c3e50;}
      .vb-panel-head .vb-sub {font-size: 12px; color: #6c757d;}
      .vb-legend {margin-left: auto; display: flex; flex-wrap: wrap; gap: 10px; font-size: 11px; color: #6c757d;}
      .vb-legend span {display: inline-flex; align-items: center; gap: 5px;}
      .vb-legend i {width: 12px; height: 12px; border-radius: 3px; display: inline-block;}
      .vb-panel-head {flex-shrink: 0;}
      .vb-scroll {overflow: auto; position: relative; isolation: isolate; flex: 1; min-height: 0; scrollbar-width: thin; scrollbar-color: #cfd4da transparent;}
      .vb-scroll::-webkit-scrollbar {width: 6px; height: 6px;}
      .vb-scroll::-webkit-scrollbar-track {background: transparent;}
      .vb-scroll::-webkit-scrollbar-thumb {background: #cfd4da; border-radius: 10px;}
      .vb-scroll::-webkit-scrollbar-thumb:hover {background: #adb5bd;}
      .vb-total td {position: sticky; bottom: 0; z-index: 1;}
      .vb-total .vb-who {z-index: 2;}
      .vb-grid {border-collapse: separate; border-spacing: 0; width: 100%; box-sizing: border-box;}
      .vb-grid th, .vb-grid td {border-bottom: 1px solid #f1f3f5; padding: 0;}
      .vb-grid thead th {position: sticky; top: 0; background: #fff; font-size: 10px; color: #6c757d; font-weight: 700; text-transform: uppercase; z-index: 1;}
      .vb-grid .vb-who {text-align: left; padding: 7px 14px 7px 16px; width: 1%; min-width: 190px; position: sticky; left: 0; background: #fff; z-index: 2; box-shadow: 1px 0 0 #f1f3f5;}
      .vb-grid thead .vb-who {z-index: 3;}
      .vb-who .vb-name {font-weight: 700; font-size: 12.5px; color: #2c3e50; white-space: nowrap;}
      .vb-who .vb-meta {font-size: 11px; color: #8a949e; white-space: nowrap;}
      .vb-who .vb-days {font-size: 11.5px; font-weight: 700; color: #2c3e50; margin-top: 2px; white-space: nowrap;}
      .vb-who .vb-days small {font-weight: 500; color: #8a949e;}
      .vb-day {min-width: 22px; text-align: center; height: 34px;}
      .vb-grid thead .vb-day {height: 38px; line-height: 1.15;}
      .vb-grid thead .vb-day b {display: block; font-size: 11px; color: #2c3e50;}
      .vb-day.we {background: rgba(240, 200, 120, .22);}
      .vb-day.hol {background: rgba(247, 198, 199, .55);}
      .vb-grid thead .vb-day.we, .vb-total .vb-day.we {background: #fcf3e1;}
      .vb-grid thead .vb-day.hol, .vb-total .vb-day.hol {background: #fbe0e0;}
      .vb-grid thead th {box-shadow: 0 1px 0 #e9ecef;}
      .vb-total td {box-shadow: 0 -1px 0 #e9ecef;}
      .vb-cell {display: block; margin: 0 auto; width: 18px; height: 18px; border-radius: 5px;}
      .vb-cell.p {background: linear-gradient(135deg, #ffb74d, #ef6c00);}
      .vb-cell.a {background: linear-gradient(135deg, #66bb6a, #2e7d32);}
      .vb-cell.w {background: linear-gradient(135deg, #b39ddb, #5e35b1);}
      .vb-cell.r {background: repeating-linear-gradient(45deg, #ef9a9a 0 3px, #e53935 3px 6px); opacity: .75;}
      /* Férias Profissionais: fim de semana / feriado dentro do período (não conta) — mesma cor, esbatido e tracejado */
      .vb-cell.gap {opacity: .4; box-shadow: none;}
      .vb-cell.gap.p {background: repeating-linear-gradient(45deg, rgba(255,255,255,.85) 0 2px, transparent 2px 5px), linear-gradient(135deg, #ffb74d, #ef6c00);}
      .vb-cell.gap.a {background: repeating-linear-gradient(45deg, rgba(255,255,255,.85) 0 2px, transparent 2px 5px), linear-gradient(135deg, #66bb6a, #2e7d32);}
      .vb-cell.gap.w {background: repeating-linear-gradient(45deg, rgba(255,255,255,.85) 0 2px, transparent 2px 5px), linear-gradient(135deg, #b39ddb, #5e35b1);}
      .vb-cell.gap.r {background: repeating-linear-gradient(45deg, rgba(255,255,255,.85) 0 2px, transparent 2px 5px), linear-gradient(135deg, #ef9a9a, #e53935); opacity: .3;}
      .vb-state {display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; white-space: nowrap;}
      .vb-state.p {background: #fff3e0; color: #e65100;}
      .vb-state.a {background: #e8f5e9; color: #2e7d32;}
      .vb-state.r {background: #ffebee; color: #c62828;}
      .vb-state.w {background: #ede7f6; color: #5e35b1;}
      .vb-op {margin-top: 4px; font-size: 10.5px; font-weight: 600; white-space: nowrap;}
      .vb-op.pos {color: #2e7d32;} .vb-op.neg {color: #c62828;}
      .vb-note {display: inline-block; min-width: 170px; max-width: 200px; white-space: normal; font-size: 11px; font-weight: 600; line-height: 1.3; color: #5e35b1;}
      .vb-note.neg {color: #c62828;}
      .vb-btn.op {width: auto; padding: 0 9px; font-size: 11.5px; gap: 5px;}
      .vb-grid .vb-act {padding: 6px 14px; white-space: nowrap; text-align: center; width: 1%; min-width: 100px; box-sizing: border-box;}
      .vb-act .vb-btn + .vb-btn {margin-left: 6px;}
      .vb-btn {border: 0; border-radius: 6px; width: 30px; height: 28px; padding: 0; font-size: 14px; font-weight: 700; cursor: pointer; color: #fff; display: inline-flex; align-items: center; justify-content: center;}
      .vb-btn.ok {background: #2e7d32;} .vb-btn.ok:hover {background: #1b5e20;}
      .vb-btn.no {background: #e53935;} .vb-btn.no:hover {background: #b71c1c;}
      .vb-btn:disabled {opacity: .35; cursor: default;}
      .vb-btn.busy {opacity: .6; pointer-events: none;}
      .vb-grid tr.vb-saving td {opacity: .55; transition: opacity .15s;}
      .vb-grid tr.vb-saving td.vb-act {opacity: 1;}
      .vb-spin {display: inline-block; width: 18px; height: 18px; border: 2.5px solid #e0e0e0; border-top-color: #c62828; border-radius: 50%; animation: vbspin .7s linear infinite; vertical-align: middle;}
      @keyframes vbspin {to {transform: rotate(360deg);}}
      .vb-total td {background: #fafbfc; border-top: 2px solid #e9ecef;}
      .vb-total .vb-who {background: #fafbfc; font-size: 11px; font-weight: 700; color: #6c757d; text-transform: uppercase;}
      .vb-tot {font-size: 11px; font-weight: 700; color: #6c757d;}
      .vb-tot.hot {display: inline-block; min-width: 18px; border-radius: 4px; background: #c62828; color: #fff;}
      .vb-empty {padding: 30px; text-align: center; color: #8a949e;}
      .vb-loading {padding: 30px; text-align: center; color: #8a949e;}
      @media (max-width: 1100px) {.vb-months {grid-template-columns: repeat(4, 1fr);} .vb-kpis {grid-template-columns: repeat(2, 1fr);}}
      `;
      const st = document.createElement('style');
      st.id = 'vb-css';
      st.dataset.v = '3';
      st.textContent = css;
      document.head.appendChild(st);
    })();
    function createVacBoard(cfg) {
      const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
      const WD = ['D','S','T','Q','Q','S','S'];
      const ST = {'Em Aprovação': 'p', 'Aprovadas': 'a', 'Recusadas': 'r', 'Aguarda Parecer': 'w'};
      const ST_LABEL = {p: 'Em aprovação', a: 'Aprovadas', r: 'Recusadas', w: 'Aguarda parecer'};
      /* PARECER DO CHEFE DE SECÇÃO (só quando cfg.chief existe = Voluntariado; SQL 58)
         - chefe de secção (não admin): vê só os pedidos da sua secção e dá parecer aos que aguardam
         - restantes (Comando/admin): aguarda parecer -> sem opções; depois do parecer (favorável ou desfavorável) -> aprovar/recusar (SQL 61) */
      const sameN = (a, b) => String(a ?? '').replace(/^0+/, '') === String(b ?? '').replace(/^0+/, '');
      const chiefOnly = () => !!(cfg.chief && S.me && S.me.is_section_chief && S.me.user_role !== 'admin');
      const elemOf = x => S.elems[x.n_int] || S.elems[String(parseInt(x.n_int, 10))] || {};
      const myChiefRow = x => !!(cfg.chief && S.me && S.me.is_section_chief && S.me.section && elemOf(x).section === S.me.section && !sameN(x.n_int, S.me.n_int));
      const actionable = x => { const k = stKey(x); return k === 'w' ? myChiefRow(x) : (k === 'p' && !chiefOnly()); };
      const now = new Date();
      const S = {year: now.getFullYear(), month: null, filter: 'all', q: '', rows: [], elems: {}, loaded: false, me: null};
      const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      const days = r => String(r.day || '').split(',').map(d => parseInt(d, 10)).filter(d => !isNaN(d)).sort((a, b) => a - b);
      const stKey = r => ST[r.state] || 'p';
      function groupDays(list) {
        const out = []; let s = null, e = null;
        list.forEach(d => { if (s === null) { s = e = d; } else if (d === e + 1) { e = d; } else { out.push(s === e ? `${s}` : `${s}–${e}`); s = e = d; } });
        if (s !== null) out.push(s === e ? `${s}` : `${s}–${e}`);
        return out.join(', ');
      }
      function holidays(year, month) {
        const fixed = [[1,1,'Ano Novo'],[4,25,'Dia da Liberdade'],[5,1,'Dia do Trabalhador'],[6,10,'Dia de Portugal'],[8,15,'Assunção de N. Senhora'],[10,5,'Implantação da República'],
                       [11,1,'Todos os Santos'],[12,1,'Restauração da Independência'],[12,8,'Imaculada Conceição'],[12,25,'Natal']];
        const list = fixed.map(([m, d, n]) => ({date: new Date(year, m - 1, d, 12), name: n}));
        const [mm, dd] = (sessionStorage.getItem('municipalHoliday') || '').split('-').map(Number);
        if (mm && dd) list.push({date: new Date(year, mm - 1, dd, 12), name: sessionStorage.getItem('municipalHolidayName') || 'Feriado Municipal'});
        const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
        const easter = new Date(year, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1, 12);
        const plus = n => { const x = new Date(easter); x.setDate(x.getDate() + n); return x; };
        list.push({date: plus(-47), name: 'Carnaval (facultativo)'}, {date: plus(-2), name: 'Sexta-feira Santa'}, {date: easter, name: 'Páscoa'}, {date: plus(60), name: 'Corpo de Deus'});
        const map = new Map();
        list.forEach(x => { if (x.date.getMonth() === month - 1) map.set(x.date.getDate(), x.name); });
        return map;
      }
      const root = () => document.getElementById(cfg.root);
      async function load() {
        const el = root(); if (!el) return;
        /* com o painel já à vista (ex.: mudar de ano), fica o que está até chegarem os dados novos: não desaparece */
        const board = el.querySelector('.vb');
        if (!board) el.innerHTML = '<div class="vb-loading">A carregar pedidos...</div>';
        else board.style.cursor = 'progress';
        const corp = sessionStorage.getItem('currentCorpOperNr');
        try {
          if (cfg.chief && !S.me) {
            const rm = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int,section,is_section_chief,user_role&corp_oper_nr=eq.${corp}&n_int=eq.${encodeURIComponent(sessionStorage.getItem('currentNInt') || '')}&limit=1`, {headers: getSupabaseHeaders()});
            S.me = rm.ok ? ((await rm.json())[0] || {}) : {};
          }
          const r = await fetch(`${SUPABASE_URL}/rest/v1/ped_vacat?select=id,n_int,year,month,day,state${cfg.chief ? ',chief_opinion,chief_name,chief_at' : ''}&corp_oper_nr=eq.${corp}&vacation_type=eq.${encodeURIComponent(cfg.type)}&year=eq.${S.year}&order=month.asc,n_int.asc`, {headers: getSupabaseHeaders()});
          if (!r.ok) throw new Error(await r.text());
          S.rows = (await r.json()).map(x => ({...x, id: Number(x.id), year: Number(x.year), month: Number(x.month)}));
          const missing = [...new Set(S.rows.map(x => x.n_int))].filter(n => !S.elems[n]);
          if (missing.length) {
            const re = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int,full_name,abv_name,patent${cfg.chief ? ',section' : ''}&corp_oper_nr=eq.${corp}&n_int=in.(${missing.join(',')})`, {headers: getSupabaseHeaders()});
            if (re.ok) (await re.json()).forEach(e => { S.elems[e.n_int] = e; S.elems[String(parseInt(e.n_int, 10))] = e; });
          }
          if (chiefOnly()) S.rows = S.rows.filter(myChiefRow);   /* chefe: só a sua secção */
          if (S.month === null) {
            const pend = S.rows.find(actionable) || S.rows[0];
            S.month = pend ? pend.month : (S.year === now.getFullYear() ? now.getMonth() + 1 : 1);
          }
          S.loaded = true;
          render();
        } catch (e) {
          console.error('Painel de férias:', e);
          el.innerHTML = '<div class="vb-empty" style="color:#c62828;">Erro ao carregar os pedidos.</div>';
        }
      }
      function visibleRows(list) {
        const q = S.q.trim().toLowerCase();
        return list.filter(x => (S.filter === 'all' || stKey(x) === S.filter) &&
          (!q || String(x.n_int).includes(q) || String(S.elems[x.n_int]?.full_name || '').toLowerCase().includes(q)));
      }
      function render() {
        const el = root(); if (!el) return;
        const keepR = el.querySelector('.vb') ? vbSaveScroll(el) : null;
        const sameMonth = S._key === `${S.year}-${S.month}`;
        S._key = `${S.year}-${S.month}`;
        const all = S.rows;
        const cnt = k => all.filter(x => stKey(x) === k).length;
        const totalDays = all.filter(x => stKey(x) !== 'r').reduce((s, x) => s + days(x).length, 0);
        const byMonth = m => all.filter(x => x.month === m);
        const kpi = (c, ico, n, label) => `<div class="vb-kpi" style="--c:${c}"><div class="vb-kpi-ico">${ico}</div><div><b>${n}</b><small>${label}</small></div></div>`;
        const chip = (k, label, color) => `<button type="button" class="vb-chip ${S.filter === k ? 'on' : ''}" data-f="${k}">${color ? `<i style="background:${color}"></i>` : ''}${label}</button>`;
        el.innerHTML = `
          <div class="vb">
            <div class="vb-toolbar">
              <div class="vb-year"><button type="button" data-y="-1" title="Ano anterior">‹</button><span>${S.year}</span><button type="button" data-y="1" title="Ano seguinte">›</button></div>
              <div class="vb-chips">${chip('all', 'Todos')}${cfg.chief ? chip('w', 'Aguarda parecer', '#5e35b1') : ''}${chip('p', 'Em aprovação', '#ef6c00')}${chip('a', 'Aprovadas', '#2e7d32')}${chip('r', 'Recusadas', '#e53935')}</div>
              <input type="text" class="vb-search" placeholder="Procurar nº ou nome…" value="${esc(S.q)}">
            </div>
            <div class="vb-kpis">
              ${cfg.chief ? kpi('#5e35b1', '✎', cnt('w'), 'Aguarda parecer') : ''}
              ${kpi('#ef6c00', '⏳', cnt('p'), 'Em aprovação')}
              ${kpi('#2e7d32', '✓', cnt('a'), 'Aprovadas')}
              ${kpi('#e53935', '✕', cnt('r'), 'Recusadas')}
              ${kpi('#1565c0', '📅', totalDays, `Dias pedidos em ${S.year}`)}
            </div>
            <div class="vb-months">
              ${MONTHS.map((n, i) => {
                const m = i + 1, list = byMonth(m), p = list.filter(actionable).length, w = list.filter(x => stKey(x) === 'w').length;
                const a = list.filter(x => stKey(x) === 'a').length, r = list.filter(x => stKey(x) === 'r').length, t = list.length || 1;
                return `<div class="vb-month ${list.length ? '' : 'empty'} ${S.month === m ? 'sel' : ''}" data-m="${m}">
                  ${p ? `<span class="vb-pend" title="${p} por tratar">${p}</span>` : ''}
                  <div class="vb-mname">${n}</div>
                  <div class="vb-mcount">${list.length ? `${list.length} pedido${list.length > 1 ? 's' : ''}` : 'Sem pedidos'}</div>
                  <div class="vb-mbar">${list.length ? `<span style="width:${a / t * 100}%;background:#2e7d32"></span><span style="width:${(list.filter(x => stKey(x) === 'p').length) / t * 100}%;background:#ef6c00"></span><span style="width:${w / t * 100}%;background:#5e35b1"></span><span style="width:${r / t * 100}%;background:#e53935"></span>` : ''}</div>
                </div>`;
              }).join('')}
            </div>
            <div class="vb-panel">${panel()}</div>
          </div>`;
        el.querySelectorAll('[data-y]').forEach(b => b.onclick = () => { S.year += Number(b.dataset.y); S.month = null; S.loaded = false; load(); });
        /* mudar de filtro ou de mês só troca o que muda (painel de baixo), em vez de redesenhar tudo */
        const repanel = () => { const p = el.querySelector('.vb-panel'); p.innerHTML = panel(); bindPanel(); };
        el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
          S.filter = b.dataset.f;
          el.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x.dataset.f === S.filter));
          repanel();
        });
        el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
          S.month = Number(b.dataset.m);
          S._key = `${S.year}-${S.month}`;
          el.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('sel', Number(x.dataset.m) === S.month));
          repanel();
        });
        const search = el.querySelector('.vb-search');
        search.oninput = () => { S.q = search.value; repanel(); };
        bindPanel();
        if (keepR) vbRestoreScroll(el, sameMonth ? keepR : keepR.filter(x => !x.sel));
      }
      function panel() {
        const m = S.month, y = S.year;
        const list = visibleRows(S.rows.filter(x => x.month === m));
        const nDays = new Date(y, m, 0).getDate();
        const hol = holidays(y, m);
        const cols = Array.from({length: nDays}, (_, i) => i + 1);
        const cls = d => { const wd = new Date(y, m - 1, d).getDay(); return hol.has(d) ? 'hol' : (wd === 0 || wd === 6 ? 'we' : ''); };
        const head = `<div class="vb-panel-head">
            <h4>${MONTHS[m - 1]} ${y}</h4>
            <span class="vb-sub">${list.length} pedido${list.length === 1 ? '' : 's'}${S.filter !== 'all' ? ` · ${ST_LABEL[S.filter].toLowerCase()}` : ''}</span>
            <div class="vb-legend">
              ${cfg.chief ? '<span><i style="background:linear-gradient(135deg,#b39ddb,#5e35b1)"></i>Aguarda parecer</span>' : ''}
              <span><i style="background:linear-gradient(135deg,#ffb74d,#ef6c00)"></i>Em aprovação</span>
              <span><i style="background:linear-gradient(135deg,#66bb6a,#2e7d32)"></i>Aprovada</span>
              <span><i style="background:repeating-linear-gradient(45deg,#ef9a9a 0 3px,#e53935 3px 6px)"></i>Recusada</span>
              <span><i style="background:rgba(240,200,120,.5)"></i>Fim de semana</span>
              <span><i style="background:rgba(247,198,199,.9)"></i>Feriado</span>
            </div>
          </div>`;
        if (!list.length) return head + `<div class="vb-empty">Sem pedidos ${S.filter !== 'all' || S.q ? 'com estes filtros ' : ''}em ${MONTHS[m - 1].toLowerCase()}.</div>`;
        const perDay = {};
        list.filter(x => stKey(x) !== 'r').forEach(x => days(x).forEach(d => { perDay[d] = (perDay[d] || 0) + 1; }));
        const limit = cfg.overlapLimit || 0;
        const thead = `<tr><th class="vb-who">Elemento</th>${cols.map(d => `<th class="vb-day ${cls(d)}" title="${esc(hol.get(d) || '')}"><b>${d}</b>${WD[new Date(y, m - 1, d).getDay()]}</th>`).join('')}<th style="padding:0 10px; width:1%;">Estado</th><th class="vb-act">Ações</th></tr>`;
        const body = list.map(x => {
          const e = elemOf(x), k = stKey(x), ds = new Set(days(x));
          /* profissionais: fins de semana e feriados entre o primeiro e o último dia do período (não contam como férias) */
          const isProf = cfg.type === 'Profissional', lo = Math.min(...ds), hi = Math.max(...ds);
          const gap = d => isProf && !ds.has(d) && d > lo && d < hi && !!cls(d);
          const dt = x.chief_at ? new Date(x.chief_at).toLocaleDateString('pt-PT', {day: '2-digit', month: '2-digit'}) : '';
          const op = cfg.chief && x.chief_opinion ? `<div class="vb-op ${x.chief_opinion === 'Favorável' ? 'pos' : 'neg'}">Parecer ${x.chief_opinion === 'Favorável' ? 'favorável' : 'desfavorável'}${x.chief_name ? ' · ' + esc(x.chief_name) : ''}${dt ? ' · ' + dt : ''}</div>` : '';
          let acts = `<button type="button" class="vb-btn ok" data-id="${x.id}" data-s="Aprovadas" title="Aprovar" ${k === 'a' ? 'disabled' : ''}>✓</button>
              <button type="button" class="vb-btn no" data-id="${x.id}" data-s="Recusadas" title="Recusar" ${k === 'r' ? 'disabled' : ''}>✕</button>`;
          if (cfg.chief) {
            if (k === 'w') acts = myChiefRow(x)
              ? `<button type="button" class="vb-btn ok op" data-op="1" data-id="${x.id}" title="Parecer favorável">✓ Favorável</button>
                 <button type="button" class="vb-btn no op" data-op="0" data-id="${x.id}" title="Parecer desfavorável">✕ Desfavorável</button>`
              : '<span class="vb-note">Aguarda parecer do chefe de secção</span>';
            else if (chiefOnly()) acts = k === 'p' ? '<span class="vb-note" style="color:#6c757d">Com o Comando para validação</span>' : '';
          }
          return `<tr>
            <td class="vb-who"><div class="vb-name">${esc(e.full_name || 'Nº ' + x.n_int)}</div><div class="vb-meta">Nº ${esc(x.n_int)}${e.patent ? ' · ' + esc(e.patent) : ''}</div>
              <div class="vb-days">${groupDays([...ds])} <small>· ${ds.size} ${isProf ? (ds.size === 1 ? 'dia útil' : 'dias úteis') : (ds.size === 1 ? 'dia' : 'dias')}</small></div></td>
            ${cols.map(d => `<td class="vb-day ${cls(d)}">${ds.has(d) ? `<span class="vb-cell ${k}" title="${d}/${m} · ${ST_LABEL[k]}"></span>`
              : gap(d) ? `<span class="vb-cell ${k} gap" title="${d}/${m} · ${esc(hol.get(d) || 'Fim de semana')}: não conta como férias"></span>` : ''}</td>`).join('')}
            <td style="padding:4px 10px; text-align:center; width:1%;"><span class="vb-state ${k}" id="${cfg.badgeId(x.id)}">${esc(x.state)}</span>${op}</td>
            <td class="vb-act">${acts}</td>
          </tr>`;
        }).join('');
        const total = `<tr class="vb-total"><td class="vb-who">Por dia</td>${cols.map(d => {
            const n = perDay[d] || 0;
            return `<td class="vb-day ${cls(d)}">${n ? `<span class="vb-tot ${limit && n > limit ? 'hot' : ''}" title="${n} de férias neste dia">${n}</span>` : ''}</td>`;
          }).join('')}<td colspan="2"></td></tr>`;
        return head + `<div class="vb-scroll"><table class="vb-grid"><thead>${thead}</thead><tbody>${body}${total}</tbody></table></div>`;
      }
      function vbSaveScroll(el) {
        const list = [];
        const inner = el.querySelector('.vb-scroll');
        if (inner) list.push({sel: '.vb-scroll', top: inner.scrollTop, left: inner.scrollLeft});
        for (let p = el.parentElement; p; p = p.parentElement) {
          if (p.scrollTop || p.scrollLeft) list.push({node: p, top: p.scrollTop, left: p.scrollLeft});
        }
        list.push({win: true, top: window.scrollY, left: window.scrollX});
        return list;
      }
      function vbRestoreScroll(el, list) {
        const apply = () => list.forEach(x => {
          if (x.win) { window.scrollTo(x.left, x.top); return; }
          const n = x.sel ? el.querySelector(x.sel) : x.node;
          if (n) { n.scrollTop = x.top; n.scrollLeft = x.left; }
        });
        apply();
        requestAnimationFrame(apply);
      }
      function bindPanel() {
        const el = root(); if (!el) return;
        el.querySelectorAll('.vb-btn[data-id]').forEach(b => b.onclick = async () => {
          const id = Number(b.dataset.id), row = S.rows.find(x => x.id === id);
          if (!row) return;
          const tr = b.closest('tr');
          if (tr) { tr.classList.add('vb-saving'); const act = tr.querySelector('.vb-act'); if (act) act.innerHTML = '<span class="vb-spin"></span>'; }
          if (b.dataset.op != null) {   /* parecer do chefe de secção */
            try { await cfg.chief.opinion(row, b.dataset.op === '1'); } finally { load(); }
            return;
          }
          try { await cfg.setState(id, b.dataset.s, row.year, row.month); }
          finally {
            const badge = document.getElementById(cfg.badgeId(id));
            const txt = badge ? badge.textContent.trim() : '';
            if (ST[txt]) row.state = txt;
            render();
            load();
          }
        });
      }
      return {load, reset() { S.loaded = false; S.month = null; }};
    }

    /* =======================================
    AJUSTE DAS TABELAS AO ECRÃ
    - As zonas com scroll que têm tabelas passam a crescer até ao espaço livre entre o sítio onde começam e o rodapé
      (descontando tudo o que vem a seguir no mesmo cartão: legendas, totais, rodapé com os botões).
    - Mede a tabela inteira e tira só o que o cartão passa do rodapé (não conta espaço vazio do cartão).
    - Ajusta logo antes do ecrã ser pintado (sem esticar e depois encolher ao mudar de mês).
    - Se o cartão ou a tabela mudarem de tamanho depois (grupos que abrem, botões que aparecem, legendas), volta a ajustar. O cartão perde a margem de baixo.
    - Só crescem até à última linha: se a tabela for mais pequena, fica do tamanho dela.
    - Vale para todas as páginas (SALOC, RH, FOMIO, DECIR...). Para excluir uma zona: data-no-fit no elemento.
    ======================================= */
    (() => {
      const MIN_H = 250, GAP = 12;
      let raf = 0, busy = false;
      const st = document.createElement('style');
      st.textContent = '.major-card.fit-card{margin-bottom:0 !important;} .main-content .table-container{transition-property:opacity,background-color,box-shadow,border-color !important;}';
      (document.head || document.documentElement).appendChild(st);
      let roRaf = 0;
      const ro = window.ResizeObserver ? new ResizeObserver(() => { if (busy || roRaf) return; roRaf = requestAnimationFrame(() => { roRaf = 0; if (!busy) fitTables(); }); }) : null;
      const isScrollY = el => { const o = getComputedStyle(el).overflowY; return o === 'auto' || o === 'scroll'; };
      function fitTables() {
        raf = 0;
        const main = document.querySelector('.main-content');
        const page = main && main.querySelector('.page.active');
        if (!page) return;
        const mr = main.getBoundingClientRect();
        const padB = parseFloat(getComputedStyle(main).paddingBottom) || 0;
        const foot = document.querySelector('.status-bar');
        const limit = Math.min(mr.bottom - padB, foot ? foot.getBoundingClientRect().top : Infinity);
        busy = true;
        page.querySelectorAll('table').forEach(t => {
          let el = t.parentElement;
          while (el && el !== page && !isScrollY(el)) el = el.parentElement;
          if (!el || el === page || el.dataset.noFit !== undefined || el.dataset.fitDone === '1') return;
          if (el.closest('.popup-modal, .modal, [role="dialog"]')) return;
          el.dataset.fitDone = '1';
          el.style.transitionProperty = 'opacity, background-color, box-shadow, border-color';
          if (!el.getClientRects().length) return;   /* escondida */
          if (!t.dataset.fitObs) { t.dataset.fitObs = '1'; ro?.observe(t); }   /* linhas que aparecem/desaparecem (ex.: grupos que abrem) */
          const card = el.closest('.major-card');
          if (card && !card.classList.contains('fit-card')) { card.classList.add('fit-card'); ro?.observe(card); }
          /* mede a tabela inteira (sem limite) e vê quanto o cartão passa do rodapé; tira só isso.
             Assim não conta espaço vazio do cartão (ex.: altura mínima) e o resultado é sempre o mesmo, sem ir crescendo aos poucos */
          const st0 = el.scrollTop, mst0 = main.scrollTop;
          el.style.height = 'auto';
          el.style.maxHeight = 'none';
          const natural = el.getBoundingClientRect().height;
          const over = (card || el).getBoundingClientRect().bottom + main.scrollTop + GAP - limit;   /* como se a página estivesse no topo */
          el.style.maxHeight = `${Math.max(Math.min(MIN_H, Math.ceil(natural)), Math.floor(natural - over))}px`;
          el.scrollTop = st0;
          if (main.scrollTop !== mst0) main.scrollTop = mst0;
        });
        page.querySelectorAll('[data-fit-done]').forEach(e => { delete e.dataset.fitDone; });
        busy = false;
      }
      const schedule = () => { if (busy || raf) return; raf = requestAnimationFrame(() => setTimeout(fitTables, 60)); };
      const now = () => { if (!busy) fitTables(); schedule(); };
      window.addEventListener('resize', schedule);
      document.addEventListener('click', e => { if (e.target.closest('.sidebar, [data-page]')) setTimeout(schedule, 120); }, true);
      /* reajusta quando aparece conteúdo novo na página (tabela, legenda, totais...), mas não ao escrever nas células */
      const startObs = () => new MutationObserver(muts => {
        for (const m of muts) {
          if (m.type === 'attributes') { if (m.target.classList?.contains('page')) return now(); continue; }
          const t = m.target;
          if (t.nodeType !== 1 || t.closest('td, th, .popup-modal')) continue;
          if (!t.closest('.main-content')) continue;
          if ([...m.addedNodes, ...m.removedNodes].some(n => n.nodeType === 1)) return now();
        }
      }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class']});
      if (document.body) startObs(); else document.addEventListener('DOMContentLoaded', startObs);
      window.cb360FitTables = schedule;
    })();
    /* =======================================
    HISTÓRICO DO BROWSER (Voltar / Avançar)
    Cada página aberta pelo menu lateral ou pelos cartões fica no histórico do browser:
    o Voltar do browser (ou do rato) volta à página anterior do CB360 em vez de sair para o login.
    ======================================= */
    document.addEventListener('DOMContentLoaded', () => {
      const btns = () => [...document.querySelectorAll('.sidebar [data-page]')];
      let replaying = false;
      try {
        if (!history.state || typeof history.state.cb360 !== 'number') {
          history.replaceState({cb360: btns().findIndex(b => b.dataset.page === 'page-main')}, '');
        }
      } catch (_) {}
      /* clique no menu (ou num cartão, que clica o botão do menu): nova entrada no histórico */
      document.addEventListener('click', e => {
        if (replaying) return;
        const b = e.target.closest('.sidebar [data-page]');
        if (!b) return;
        const i = btns().indexOf(b);
        if (i < 0 || history.state?.cb360 === i) return;
        setTimeout(() => { try { history.pushState({cb360: i}, ''); } catch (_) {} }, 0);
      }, true);
      /* Voltar / Avançar: abre os submenus pais que estiverem fechados e clica o botão dessa página */
      window.addEventListener('popstate', e => {
        const i = e.state?.cb360;
        const b = typeof i === 'number' ? btns()[i] : null;
        if (!b) return;
        replaying = true;
        try {
          const chain = [];
          for (let n = b.parentElement; n && !n.classList.contains('sidebar'); n = n.parentElement) {
            if ((n.classList.contains('submenu') || n.classList.contains('sub-submenu')) && n.previousElementSibling) chain.unshift(n.previousElementSibling);
          }
          chain.forEach(t => {
            const menu = t.nextElementSibling;
            if (!t.classList.contains('active') || (menu && getComputedStyle(menu).display === 'none')) t.click();
          });
          b.click();
        } finally {
          replaying = false;
        }
      });
    });
