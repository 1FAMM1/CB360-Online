    /* =======================================
    INITIAL CONFIG
    ======================================= */
    const SUPABASE_URL = 'https://rjkbodfqsvckvnhjwmhg.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqa2JvZGZxc3Zja3ZuaGp3bWhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgxNjM3NjQsImV4cCI6MjA2MzczOTc2NH0.jX5OPZkz1JSSwrahCoFzqGYw8tYkgE8isbn12uP43-0';
    function getSupabaseHeaders(options = {}) {
      const corp = sessionStorage.getItem("currentCorpOperNr"); 
      const nint = sessionStorage.getItem("currentNInt");
      const token = sessionStorage.getItem("authToken");
      const headers = {        
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'x-my-corpo': corp,
        'x-my-nint': nint,
      };
      if (options.returnRepresentation) {        
        headers['Prefer'] = 'return=representation';
      }
      return headers;
    }
    /* =======================================
    AUTOLOGOUT AUTOMÁTICO
    ======================================= */
    /* O token é base64url (pode ter "-" e "_" e não traz "="): o atob direto falhava nesses casos,
       caía no catch e a sessão nunca terminava — a página ficava aberta só a dar erros. */
    function cb360TokenExp(token) {
      const b64 = String(token || "").split('.')[1] || "";
      const std = b64.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(std + '==='.slice((std.length + 3) % 4)));
      return Number(payload.exp) || 0;
    }
    let cb360LoggingOut = false;
    function cb360EndSession() {
      if (cb360LoggingOut) return;
      cb360LoggingOut = true;
      sessionStorage.clear();
      window.location.href = "index.html";
    }
    function checkSessionExpiration() {
      const token = sessionStorage.getItem("authToken");
      if (!token) return;
      try {
        if (Math.floor(Date.now() / 1000) >= cb360TokenExp(token)) cb360EndSession();
      } catch (e) {
        /* token ilegível = sessão inválida: termina em vez de ficar a dar erros */
        console.error("Token da sessão inválido, a terminar sessão:", e);
        cb360EndSession();
      }
    }
    checkSessionExpiration();
    setInterval(checkSessionExpiration, 60000);
    /* com o separador em segundo plano ou o computador suspenso, o temporizador atrasa-se:
       verifica também ao voltar à página */
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkSessionExpiration(); });
    window.addEventListener("focus", checkSessionExpiration);
    /* se a base de dados responder 401 (token expirado ou recusado), confirma logo a sessão */
    (function () {
      const _fetch = window.fetch;
      window.fetch = function (input, init) {
        return _fetch.call(this, input, init).then(res => {
          try {
            const url = typeof input === "string" ? input : (input && input.url) || "";
            if (res.status === 401 && url.indexOf(SUPABASE_URL) === 0 && !/\/auth\/v1\//.test(url) && sessionStorage.getItem("authToken")) {
              /* a base de dados diz que o token expirou: termina já, mesmo que o relógio deste computador ainda não o diga */
              res.clone().text().then(txt => {
                let expired = /JWT expired|PGRST301|PGRST303/i.test(txt);
                try { if (!expired) expired = Math.floor(Date.now() / 1000) >= cb360TokenExp(sessionStorage.getItem("authToken")) - 5; } catch (_) { expired = true; }
                if (expired) cb360EndSession();
              }).catch(() => {});
            }
          } catch (_) {}
          return res;
        });
      };
    })();
    /* =======================================
    BIBLIOTECAS SÓ QUANDO SÃO PRECISAS
    - XLSX (exportar listagem de ocorrências) e PDF-LIB (folhas de ponto do RH) já não carregam
      no arranque: são pedidas na primeira vez que se usam e ficam em memória.
    ======================================= */
    const CB360_LIBS = {
      xlsx:   {url: 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js', ready: () => !!window.XLSX},
      pdflib: {url: 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js', ready: () => !!window.PDFLib}
    };
    const cb360LibPromises = {};
    function cb360LoadLib(name) {
      const lib = CB360_LIBS[name];
      if (!lib) return Promise.reject(new Error(`Biblioteca desconhecida: ${name}`));
      if (lib.ready()) return Promise.resolve();
      if (!cb360LibPromises[name]) {
        cb360LibPromises[name] = new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = lib.url;
          s.onload = () => lib.ready() ? resolve() : reject(new Error(`Biblioteca ${name} não ficou disponível`));
          s.onerror = () => { delete cb360LibPromises[name]; s.remove(); reject(new Error(`Não foi possível carregar a biblioteca ${name}`)); };
          document.head.appendChild(s);
        });
      }
      return cb360LibPromises[name];
    }
