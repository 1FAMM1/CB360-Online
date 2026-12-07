    /* ================= LOGIN ================= */
    const LOGIN_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/auth-login`;
    const submitBtn = document.querySelector(".btn-submit");
    const submitHtml = submitBtn ? submitBtn.innerHTML : "";
    function setLoading(on) {
      if (!submitBtn) return;
      submitBtn.disabled = on;
      if (on) submitBtn.textContent = "A entrar…";
      else submitBtn.innerHTML = submitHtml;
    }
    async function loginUser(user, pass) {
      setLoading(true);
      try {
        const response = await fetch(LOGIN_FUNCTION_URL, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${SUPABASE_ANON_KEY}`},
          body: JSON.stringify({ username: user, password: pass })
        });
        const data = await response.json();
        if (!response.ok) {
          showToast(data.error || "Erro ao validar acesso.", 2500, "error", "Não foi possível entrar");
          setLoading(false);
          return;
        }
        if (!data.token) {
          console.error("❌ Resposta de login sem token:", data);
          showToast("Resposta de login inválida.", 3000, "error", "Erro interno");
          setLoading(false);
          return;
        }
        console.log("LOGIN DEBUG:", { ...data, token: data.token.slice(0, 20) + "..." });
        sessionStorage.setItem("authToken", data.token);
        sessionStorage.setItem("currentUserDisplay", data.full_name);
        sessionStorage.setItem("currentUserName", data.username || user);
        sessionStorage.setItem("currentCorpOperNr", data.corp_oper_nr);
        sessionStorage.setItem("currentNInt", data.n_int);
        sessionStorage.setItem("currentUserRole", data.user_role || "user");
        sessionStorage.setItem("allowedModules", data.allowed_modules || "");
        showToast("A abrir o CB360 Online…", 2000, "success", "Sessão iniciada");
        const corp = data.corp_oper_nr;
        /* o botão fica desativado até a página mudar */
        setTimeout(() => {
          if (corp === "0000") {
            window.location.href = "system_admin.html";
          } else {
            window.location.href = "main.html";
          }
        }, 1500);
      } catch (err) {
        console.error("❌ ERRO LOGIN:", err);
        showToast("Verifique a ligação e tente novamente.", 3000, "error", "Erro ao validar acesso");
        setLoading(false);
      }
    }
    document.getElementById("loginForm").addEventListener("submit", e => {
      e.preventDefault();
      if (submitBtn && submitBtn.disabled) return;
      const user = document.getElementById("username").value.trim();
      const pass = document.getElementById("password").value.trim();
      if (!user || !pass) {
        showToast("Preencha o utilizador e a palavra-passe.", 2000, "error", "Campos em falta");
        return;
      }
      loginUser(user, pass);
    });
    /* olho da palavra-passe: o clique é escutado só no botão (o ícone dentro dele só muda de aspeto) */
    const togglePassword = document.getElementById("togglePassword");
    const toggleBtn = document.querySelector(".toggle-password");
    const passwordInput = document.getElementById("password");
    if (togglePassword && toggleBtn && passwordInput) {
      toggleBtn.addEventListener("click", () => {
        const show = passwordInput.type === "password";
        passwordInput.type = show ? "text" : "password";
        togglePassword.classList.toggle("fa-eye", !show);
        togglePassword.classList.toggle("fa-eye-slash", show);
        passwordInput.focus();
      });
    }
    /* ---------- toast: cartão claro com título e mensagem ---------- */
    const TOAST_ICON_ERR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const TOAST_ICON_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    let toastTimer = 0;
    function hideToast() {
      clearTimeout(toastTimer);
      const t = document.getElementById("toast");
      if (t) t.classList.remove("show");
    }
    function showToast(message, duration = 2000, type = "error", title = "") {
      let toast = document.getElementById("toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        toast.setAttribute("role", "alert");
        toast.innerHTML = '<span class="toast-ico"></span>'
          + '<div class="toast-txt"><b class="toast-title"></b><span class="toast-msg"></span></div>'
          + '<button type="button" class="toast-x" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
          + '<div class="toast-bar"></div>';
        toast.querySelector(".toast-x").addEventListener("click", hideToast);
        document.body.appendChild(toast);
      }
      clearTimeout(toastTimer);
      const ok = type === "success";
      toast.querySelector(".toast-ico").innerHTML = ok ? TOAST_ICON_OK : TOAST_ICON_ERR;
      toast.querySelector(".toast-title").textContent = title || (ok ? "Sessão iniciada" : "Não foi possível entrar");
      toast.querySelector(".toast-msg").textContent = message;
      toast.style.setProperty("--toast-duration", duration + "ms");
      toast.className = "toast";
      void toast.offsetWidth;   /* reinicia a barra de progresso */
      toast.className = "toast show" + (ok ? " success" : "");
      toastTimer = setTimeout(hideToast, duration);
    }
    function updateGreeting() {
      const now = new Date();
      const hour = now.getHours();
      let greetingText = "Boa noite", icon = "bedtime";
      if (hour >= 6 && hour < 12) { greetingText = "Bom dia"; icon = "wb_twilight"; }
      else if (hour >= 12 && hour < 19) { greetingText = "Boa tarde"; icon = "wb_sunny"; }
      const greetingEl = document.getElementById("greetingText");
      const iconEl = document.getElementById("greetingIcon");
      const clockEl = document.getElementById("clock");
      if (greetingEl) greetingEl.textContent = greetingText;
      if (iconEl && iconEl.textContent !== icon) {
        iconEl.textContent = icon;
        iconEl.classList.toggle("night", icon === "bedtime");
      }
      if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString("pt-PT", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        });
      }
    }
    function startClock() {
      updateGreeting();
      const now = new Date();
      setTimeout(() => {
        updateGreeting();
        setInterval(updateGreeting, 1000);
      }, 1000 - now.getMilliseconds());
    }
    startClock();
    const usernameInput = document.getElementById("username");
    if (usernameInput) usernameInput.focus();
    document.getElementById('login-footer-year').textContent = new Date().getFullYear();
