    /* =======================================================================
    CHAT INTERNO (CB360)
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
      if (!document.getElementById('cc-material-icons')) {
        const l = document.createElement('link');
        l.id = 'cc-material-icons'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/icon?family=Material+Icons';
        document.head.appendChild(l);
      }
      if (!document.getElementById('cc-style')) {
        const st = document.createElement('style');
        st.id = 'cc-style';
        st.textContent = `
          #page-central-chat .cc-wrap {display: grid; grid-template-columns: 310px minmax(0, 1fr); height: calc(100vh - 215px); min-height: 480px;}   /* ocupa o ecrã até ao rodapé */
          #page-central-chat .cc-side {border-right: 1px solid #e3e6ea; display: flex; flex-direction: column; min-height: 0; background: #fafbfc;}
          #page-central-chat .cc-list, #page-central-chat .cc-msgs, #page-central-chat .cc-pane, #page-central-chat .cc-comp textarea {scrollbar-width: thin; scrollbar-color: #C82333 #f0f0f0;}
          #page-central-chat .cc-list::-webkit-scrollbar, #page-central-chat .cc-msgs::-webkit-scrollbar, #page-central-chat .cc-pane::-webkit-scrollbar, #page-central-chat .cc-comp textarea::-webkit-scrollbar {width: 6px;}
          #page-central-chat .cc-list::-webkit-scrollbar-thumb, #page-central-chat .cc-msgs::-webkit-scrollbar-thumb, #page-central-chat .cc-pane::-webkit-scrollbar-thumb, #page-central-chat .cc-comp textarea::-webkit-scrollbar-thumb {background: #C82333; border-radius: 3px;}
          #page-central-chat .cc-list::-webkit-scrollbar-track, #page-central-chat .cc-msgs::-webkit-scrollbar-track, #page-central-chat .cc-pane::-webkit-scrollbar-track, #page-central-chat .cc-comp textarea::-webkit-scrollbar-track {background: #f0f0f0;}
          #page-central-chat > .wsms-card > .wsms-card-footer {justify-content: space-between; align-items: center; gap: 12px;}   /* o resto é o footer padrão do WSMS */
          #page-central-chat .cc-foot {font-size: 11px; color: #222; margin-left: auto;}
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
          #page-central-chat .cc-sep {padding: 8px 12px 4px; font-size: 10.5px; font-weight: 700; color: #8a949c; text-transform: uppercase; letter-spacing: .05em; border-bottom: 1px solid #eef0f2; background: #f4f6f8;}
          #page-central-chat .cc-new {color: #1565c0; font-size: 11.5px;}
          #page-central-chat .cc-reads {font-size: 11px; font-weight: 600;}
          #page-central-chat .cc-ack {font-size: 11px; font-weight: 700; color: #2e7d32; font-style: normal; white-space: nowrap; display: inline-flex; align-items: center; gap: 1px; flex: none;}
          #page-central-chat .cc-ack .material-icons {font-size: 13px;}
          #page-central-chat .cc-ackd {color: #2e7d32; font-weight: 700; display: inline-flex; align-items: center; gap: 2px;}
          #page-central-chat .cc-ackd .material-icons {font-size: 13px;}
          #page-central-chat .cc-who .st.ack {color: #1b5e20;}
          #page-central-chat .cc-who .st .material-icons {font-size: 14px; vertical-align: -3px;}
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
          #page-central-chat .cc-tick {font-size: 16px !important; line-height: 1; color: #9aa3ab; display: inline-flex;} #page-central-chat .cc-tick.read {color: #0aa5e8;}
          #page-central-chat .cc-m img {max-width: 240px; max-height: 240px; border-radius: 8px; display: block;}
          #page-central-chat .cc-m a[data-ccf] > img {cursor: zoom-in;}
          /* fotos em grande (visualizador) */
          #ccLb {position: fixed; inset: 0; z-index: 99995; background: rgba(12,14,18,.94); display: flex; flex-direction: column; color: #fff; font-family: inherit; user-select: none;}
          #ccLb[hidden] {display: none;}
          #ccLb .lb-top {display: flex; align-items: center; gap: 12px; padding: 10px 16px; background: rgba(0,0,0,.35);}
          #ccLb .lb-who {flex: 1; min-width: 0; line-height: 1.25;}
          #ccLb .lb-who b {display: block; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
          #ccLb .lb-who small {font-size: 12px; color: #c9ced6;}
          #ccLb .lb-n {font-size: 13px; color: #c9ced6; font-weight: 600;}
          #ccLb .lb-top button, #ccLb .lb-top a {background: none; border: 0; color: #fff; cursor: pointer; width: 38px; height: 38px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; text-decoration: none;}
          #ccLb .lb-top button:hover, #ccLb .lb-top a:hover {background: rgba(255,255,255,.14);}
          #ccLb .lb-stage {flex: 1; min-height: 0; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden;}
          #ccLb .lb-stage img {max-width: calc(100% - 140px); max-height: calc(100% - 24px); object-fit: contain; border-radius: 4px; box-shadow: 0 8px 40px rgba(0,0,0,.5); cursor: zoom-in;}
          #ccLb.zoom .lb-stage {overflow: auto; display: block; text-align: center;}
          #ccLb.zoom .lb-stage img {max-width: none; max-height: none; cursor: zoom-out; margin: 12px auto;}
          #ccLb .lb-nav {position: absolute; top: 50%; transform: translateY(-50%); width: 52px; height: 52px; border-radius: 50%; border: 0; background: rgba(255,255,255,.12); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 2;}
          #ccLb .lb-nav:hover {background: rgba(255,255,255,.25);}
          #ccLb .lb-nav[disabled] {opacity: .25; cursor: default;}
          #ccLb .lb-nav .material-icons {font-size: 32px;}
          #ccLb .lb-prev {left: 16px;} #ccLb .lb-next {right: 16px;}
          #ccLb .lb-cap {padding: 10px 16px 16px; text-align: center; font-size: 14px; color: #e9ecef; white-space: pre-wrap; max-height: 20vh; overflow: auto;}
          #ccLb .lb-cap:empty {display: none;}
          #ccLb .lb-load {position: absolute; color: #c9ced6; font-size: 13px;}
          #page-central-chat .cc-m audio {max-width: 260px; display: block;}
          /* vídeo, velocidade do áudio, menções, sondagens e mensagem fixada */
          #page-central-chat .cc-m video {max-width: 320px; max-height: 260px; border-radius: 8px; display: block; background: #000;}
          /* áudio como na Mobile/WhatsApp: play, ondas (as ouvidas a azul, com a bolinha), tempo, velocidade e a foto de quem enviou com o micro */
          #page-central-chat .cc-aud {display: flex; align-items: center; gap: 8px; width: 290px; max-width: 100%; white-space: normal;}
          #page-central-chat .cc-aud audio {display: none;}
          #page-central-chat .cc-aplay {flex: none; width: 34px; height: 34px; border: 0; background: none; padding: 0; cursor: pointer; color: #5b6670; display: flex; align-items: center; justify-content: center;}
          #page-central-chat .cc-aplay .material-icons {font-size: 32px;}
          #page-central-chat .cc-aplay:hover {color: #c62828;}
          #page-central-chat .cc-aw-col {flex: none; width: 170px; display: flex; flex-direction: column; gap: 2px;}
          #page-central-chat .cc-aw {position: relative; height: 28px; width: 170px; cursor: pointer;}
          #page-central-chat .cc-aw-bars {position: absolute; left: 0; top: 0; height: 100%; width: 170px; display: flex; align-items: center; gap: 2px;}
          #page-central-chat .cc-aw-bars i {flex: 1; min-width: 2px; border-radius: 2px; background: #8a949c; opacity: .45;}
          #page-central-chat .cc-aw-play {position: absolute; left: 0; top: 0; bottom: 0; width: 0; overflow: hidden; transition: width .1s linear;}
          #page-central-chat .cc-aw-play .cc-aw-bars i {background: #34b7f1; opacity: 1;}
          #page-central-chat .cc-aw-dot {position: absolute; top: 50%; left: var(--p, 0%); width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: #34b7f1; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: left .1s linear;}
          #page-central-chat .cc-aw-i {display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #8a949c;}
          #page-central-chat .cc-atime {font-variant-numeric: tabular-nums;}
          #page-central-chat .cc-aw-av {position: relative; flex: none; width: 40px; height: 40px; margin-left: 6px;}
          #page-central-chat .cc-aw-av .cc-av {width: 40px; height: 40px;}
          #page-central-chat .cc-aw-mic {position: absolute; left: -7px; bottom: -3px; font-size: 18px !important; color: #34b7f1;}
          #page-central-chat .cc-speed {border: 1px solid rgba(0,0,0,.12); background: #fff; border-radius: 999px; font-size: 11px; font-weight: 800; padding: 2px 8px; cursor: pointer; color: #2c3e50; min-width: 38px;}
          #page-central-chat .cc-ment {color: #1565c0; font-weight: 700;}
          #page-central-chat .cc-m.me .cc-ment {color: #0d47a1;}
          #page-central-chat .cc-poll {min-width: 250px; max-width: 330px; white-space: normal;}
          #page-central-chat .cc-poll-q {font-weight: 800; display: flex; gap: 6px; align-items: flex-start; margin-bottom: 2px;}
          #page-central-chat .cc-poll-q .material-icons {font-size: 18px; color: #c62828;}
          #page-central-chat .cc-poll-s {font-size: 11px; color: #6c757d; margin-bottom: 6px;}
          #page-central-chat .cc-popt {position: relative; display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; border: 1px solid #dfe3e7; background: #fff; border-radius: 8px; padding: 7px 10px; margin: 4px 0; font: inherit; font-size: 12.5px; color: #2c3e50; cursor: pointer; overflow: hidden;}
          #page-central-chat .cc-popt:hover {border-color: #c62828;}
          #page-central-chat .cc-popt.mine {border-color: #43a047;}
          #page-central-chat .cc-popt .pb {position: absolute; left: 0; top: 0; bottom: 0; background: rgba(76,175,80,.18); transition: width .25s;}
          #page-central-chat .cc-popt .material-icons {font-size: 17px; position: relative; color: #6c757d;}
          #page-central-chat .cc-popt.mine .material-icons {color: #2e7d32;}
          #page-central-chat .cc-popt .pt {position: relative; flex: 1;}
          #page-central-chat .cc-popt .pc {position: relative; font-weight: 800; font-size: 12px;}
          #page-central-chat .cc-poll-t {font-size: 11px; color: #6c757d; margin-top: 4px;}
          #page-central-chat .cc-pin {display: flex; align-items: center; gap: 8px; padding: 7px 16px; background: #fff8e1; border-bottom: 1px solid #ffe082; color: #7a5b00; font-size: 12.5px; cursor: pointer;}
          #page-central-chat .cc-pin[hidden] {display: none;}
          #page-central-chat .cc-pin .material-icons {font-size: 17px;}
          #page-central-chat .cc-pin span.t {flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
          #page-central-chat .cc-pin button {border: 0; background: none; color: inherit; cursor: pointer; display: inline-flex; padding: 2px; border-radius: 50%;}
          #page-central-chat .cc-pin button:hover {background: rgba(0,0,0,.06);}
          #page-central-chat .cc-row.cc-pinned .cc-m {box-shadow: 0 0 0 2px rgba(255,193,7,.55);}
          #page-central-chat .cc-mb {position: absolute; left: 14px; bottom: 66px; z-index: 9; background: #fff; border: 1px solid #e3e6ea; border-radius: 10px; box-shadow: 0 8px 28px rgba(0,0,0,.16); max-height: 240px; overflow-y: auto; min-width: 260px;}
          #page-central-chat .cc-mb[hidden] {display: none;}
          #page-central-chat .cc-mb div {display: flex; align-items: center; gap: 8px; padding: 7px 12px; font-size: 12.5px; cursor: pointer;}
          #page-central-chat .cc-mb div.sel, #page-central-chat .cc-mb div:hover {background: #fdf6f5;}
          #page-central-chat .cc-mb small {margin-left: auto; color: #8a949c;}
          #ccLb .lb-pdf {flex: 1; min-height: 0; width: 100%; border: 0; background: #525659;}
          #ccLb .lb-pdf[hidden] {display: none;}
          #page-central-chat .cc-m.del {color: #8a949c; font-style: italic;}
          #page-central-chat .cc-inem {white-space: normal; min-width: 280px;}
          #page-central-chat .cc-inem-h {display: flex; align-items: center; gap: 6px; font-weight: 700; color: #c62828; margin-bottom: 4px;}
          #page-central-chat .cc-inem-h i.t {font-style: normal; background: #fff3cd; color: #8a6d00; border-radius: 4px; font-size: 10px; padding: 0 5px;}
          #page-central-chat .cc-inem-r {display: grid; grid-template-columns: 92px 1fr; gap: 6px; font-size: 12px; padding: 1px 0;}
          #page-central-chat .cc-inem-r span {color: #8a949c;}
          #page-central-chat .cc-dots {display: inline-flex; gap: 3px; margin-left: 6px; vertical-align: middle;}
          #page-central-chat .cc-dots i {width: 10px; height: 10px; border-radius: 50%; display: inline-block;}
          #page-central-chat .cc-row {display: flex; align-items: flex-start; gap: 4px; max-width: 100%; align-self: stretch;}
          #page-central-chat .cc-row.me {flex-direction: row-reverse;}
          #page-central-chat .cc-row .cc-m {align-self: auto;}
          #page-central-chat .cc-row .cc-m {max-width: 70%;}
          #page-central-chat .cc-row.cc-flash .cc-m {box-shadow: 0 0 0 3px rgba(198,40,40,.35);}
          #page-central-chat .cc-acts {display: flex; gap: 2px; opacity: 0; transition: opacity .15s; position: relative; align-self: center;}
          #page-central-chat .cc-row:hover .cc-acts, #page-central-chat .cc-acts:focus-within {opacity: 1;}
          #page-central-chat .cc-acts > button {border: 0; background: #fff; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; font-size: 13px; color: #5b6670; box-shadow: 0 1px 3px rgba(0,0,0,.15);}
          #page-central-chat .cc-acts > button:hover {background: #f1f3f5;}
          #page-central-chat .cc-picker, #page-central-chat .cc-confirm {position: absolute; bottom: 30px; right: 0; z-index: 5; background: #fff; border-radius: 999px; box-shadow: 0 4px 14px rgba(0,0,0,.18); padding: 4px 6px; display: flex; gap: 2px; white-space: nowrap; align-items: center; font-size: 12px;}
          #page-central-chat .cc-row:not(.me) .cc-picker, #page-central-chat .cc-row:not(.me) .cc-confirm {right: auto; left: 0;}
          #page-central-chat .cc-picker button {border: 0; background: none; font-size: 18px; cursor: pointer; padding: 2px 4px; border-radius: 6px;}
          #page-central-chat .cc-picker button:hover {background: #f1f3f5;}
          #page-central-chat .cc-confirm {border-radius: 10px; padding: 6px 10px; gap: 6px;}
          #page-central-chat .cc-confirm button {border: 0; border-radius: 6px; padding: 3px 8px; cursor: pointer; font-size: 11.5px; font-weight: 700;}
          #page-central-chat .cc-confirm .y {background: #c62828; color: #fff;} #page-central-chat .cc-confirm .n {background: #e9ecef;}
          #page-central-chat .cc-reacts {display: flex; gap: 4px; flex-wrap: wrap; margin-top: 4px;}
          #page-central-chat .cc-react {border: 1px solid #e3e6ea; background: #fff; border-radius: 999px; padding: 0 6px; font-size: 13px; cursor: pointer; line-height: 20px;}
          #page-central-chat .cc-react.mine {border-color: #c62828; background: #fdecea;}
          #page-central-chat .cc-react small {font-size: 10px; margin-left: 2px; color: #5b6670;}
          #page-central-chat .cc-quote {border-left: 3px solid #c62828; background: rgba(0,0,0,.04); border-radius: 6px; padding: 4px 8px; margin-bottom: 5px; cursor: pointer; display: flex; flex-direction: column; font-size: 11.5px; white-space: normal;}
          #page-central-chat .cc-quote b {color: #c62828; font-size: 11px;} #page-central-chat .cc-quote span {color: #5b6670; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;}
          #page-central-chat .cc-cap {margin-top: 4px;}
          #page-central-chat .cc-file {display: inline-flex; gap: 6px; align-items: center; background: rgba(0,0,0,.05); padding: 6px 10px; border-radius: 8px; color: #2c3e50; text-decoration: none; font-weight: 600;}
          #page-central-chat .cc-prev {max-height: 140px; object-fit: contain; margin-bottom: 6px;}
          #page-central-chat img.cc-broken {display: none;}
          #page-central-chat .cc-main {position: relative;}
          #page-central-chat .cc-drop {position: absolute; inset: 60px 10px 10px; border: 2px dashed #c62828; border-radius: 12px; background: rgba(253,236,234,.92); display: flex; align-items: center; justify-content: center; font-weight: 700; color: #c62828; z-index: 6; pointer-events: none;}
          /* respostas rápidas */
          #page-central-chat .cc-qr {position: absolute; left: 14px; right: 14px; bottom: 66px; z-index: 8; background: #fff; border: 1px solid #e3e6ea; border-radius: 12px; box-shadow: 0 8px 28px rgba(0,0,0,.16); display: flex; flex-direction: column; max-height: 300px;}
          #page-central-chat .cc-qr[hidden] {display: none;}
          #page-central-chat .cc-qr-h {display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-bottom: 1px solid #eef0f2; font-size: 11px; font-weight: 700; color: #5b6670; text-transform: uppercase; letter-spacing: .04em;}
          #page-central-chat .cc-qr-h span {flex: 1;}
          #page-central-chat .cc-qr-h small {text-transform: none; letter-spacing: 0; font-weight: 500; color: #8a949c;}
          #page-central-chat .cc-qr-l {overflow-y: auto; min-height: 0; flex: 1;}
          #page-central-chat .cc-qr-it {display: flex; align-items: center; gap: 6px; padding: 0 6px 0 12px; border-bottom: 1px solid #f4f5f7;}
          #page-central-chat .cc-qr-it:last-child {border-bottom: 0;}
          #page-central-chat .cc-qr-it.sel, #page-central-chat .cc-qr-it:hover {background: #fdf6f5;}
          #page-central-chat .cc-qr-it > button.t {flex: 1; min-width: 0; text-align: left; border: 0; background: none; padding: 9px 0; font: inherit; font-size: 12.5px; color: #2c3e50; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
          #page-central-chat .cc-qr-it > button.e, #page-central-chat .cc-qr-h button {border: 0; background: none; width: 28px; height: 28px; border-radius: 50%; color: #8a949c; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none;}
          #page-central-chat .cc-qr-it > button.e:hover, #page-central-chat .cc-qr-h button:hover {background: #eceff2; color: #c62828;}
          #page-central-chat .cc-qr-it > button.e .material-icons, #page-central-chat .cc-qr-h button .material-icons {font-size: 18px;}
          #page-central-chat .cc-qr-f {border-top: 1px solid #eef0f2; padding: 6px 12px; display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #8a949c;}
          #page-central-chat .cc-qr-f button {border: 0; background: none; color: #c62828; font-weight: 700; font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;}
          #page-central-chat .cc-qr-f button .material-icons {font-size: 16px;}
          #page-central-chat .cc-comp .cc-ico.on {background: #fdecea; color: #c62828; border-color: #f1b9b3;}
          #page-central-chat .cc-qm-row {display: flex; align-items: center; gap: 4px; padding: 4px 8px; border-bottom: 1px solid #f1f3f5;}
          #page-central-chat .cc-qm-row:last-child {border-bottom: 0;}
          #page-central-chat .cc-qm-row input {flex: 1; min-width: 0; height: 32px; border: 1px solid transparent; border-radius: 6px; padding: 0 8px; font: inherit; font-size: 12.5px; color: #2c3e50; background: none;}
          #page-central-chat .cc-qm-row input:hover {border-color: #e3e6ea;}
          #page-central-chat .cc-qm-row input:focus {outline: none; border-color: #c0392b; background: #fff; box-shadow: 0 0 0 2px rgba(192,57,43,.12);}
          #page-central-chat .cc-qm-row button {border: 0; background: none; width: 28px; height: 28px; border-radius: 50%; color: #8a949c; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none;}
          #page-central-chat .cc-qm-row button:hover:not([disabled]) {background: #eceff2; color: #2c3e50;}
          #page-central-chat .cc-qm-row button.d:hover {color: #c62828;}
          #page-central-chat .cc-qm-row button[disabled] {opacity: .3; cursor: default;}
          #page-central-chat .cc-qm-row button .material-icons {font-size: 18px;}
          #page-central-chat .cc-qm-add {display: flex; gap: 8px;}
          #page-central-chat .cc-qm-add input {flex: 1;}
          #page-central-chat .cc-replybar {display: flex; align-items: center; gap: 10px; margin: 8px 14px 0; padding: 6px 10px; border-left: 3px solid #c62828; background: #f4f6f8; border-radius: 6px; font-size: 12px;}
          #page-central-chat .cc-replybar div {flex: 1; min-width: 0; display: flex; flex-direction: column;} #page-central-chat .cc-replybar b {color: #c62828; font-size: 11.5px;}
          #page-central-chat .cc-replybar span {color: #5b6670; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
          #page-central-chat .cc-replybar button, #page-central-chat .cc-chip button {border: 0; background: none; cursor: pointer; color: #8a949c; font-size: 13px;}
          #page-central-chat .cc-files {display: flex; gap: 8px; flex-wrap: wrap; padding: 8px 14px 0;}
          #page-central-chat .cc-chip {display: flex; align-items: center; gap: 6px; border: 1px solid #e3e6ea; border-radius: 8px; padding: 4px 6px; background: #fff; max-width: 220px; font-size: 11.5px;}
          #page-central-chat .cc-chip img {width: 34px; height: 34px; object-fit: cover; border-radius: 6px;}
          #page-central-chat .cc-chip em {font-style: normal; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; min-width: 0;}
          #page-central-chat .cc-ico {border: 1px solid #d5dbe1; background: #fff; width: 38px; height: 38px; border-radius: 10px; cursor: pointer; font-size: 16px; flex: none;}
          #page-central-chat .cc-ico:hover {background: #f1f3f5;}
          #page-central-chat .cc-rec {display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-top: 1px solid #e3e6ea; font-size: 12.5px;}
          #page-central-chat .cc-rec b {color: #c62828; min-width: 34px;}
          #page-central-chat .cc-rec .cc-btn.sec {margin-left: auto;}
          #page-central-chat .cc-rec-dot {width: 10px; height: 10px; border-radius: 50%; background: #e53935; animation: ccPulse 1s infinite;}
          @keyframes ccPulse {50% {opacity: .3;}}
          #page-central-chat [hidden] {display: none !important;}
          #page-central-chat .cc-est {margin: auto; width: 100%; max-width: 500px; padding: 24px 16px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px;}
          #page-central-chat .cc-est-ic {width: 64px; height: 64px; border-radius: 50%; background: #fdecea; color: #c62828; display: flex; align-items: center; justify-content: center; margin-bottom: 8px;}
          #page-central-chat .cc-est-ic .material-icons {font-size: 30px;}
          #page-central-chat .cc-est-t {font-size: 15px; font-weight: 600; color: #2c3e50; margin: 0;}
          #page-central-chat .cc-est-s {font-size: 12.5px; color: #6c757d; margin: 0 0 10px; line-height: 1.5; max-width: 360px;}
          #page-central-chat .cc-est-m {display: flex; gap: 8px; width: 100%;}
          #page-central-chat .cc-est-k {flex: 1; min-width: 0; background: #f4f6f8; border-radius: 8px; padding: 10px 14px; text-align: left;}
          #page-central-chat .cc-est-k[data-go] {cursor: pointer;}
          #page-central-chat .cc-est-k[data-go]:hover {background: #e9ecef;}
          #page-central-chat .cc-est-k b {display: block; font-size: 22px; font-weight: 600; color: #2c3e50; line-height: 1.2;}
          #page-central-chat .cc-est-k span {font-size: 12px; color: #6c757d;}
          #page-central-chat .cc-est-k.hot {background: #fdecea;}
          #page-central-chat .cc-est-k.hot[data-go]:hover {background: #fbdcd8;}
          #page-central-chat .cc-est-k.hot b, #page-central-chat .cc-est-k.hot span {color: #c62828;}
          #page-central-chat .cc-est-h {font-size: 11px; color: #8a949c; margin: 14px 0 0;}
          #page-central-chat .cc-est-h kbd {font: inherit; font-size: 10.5px; border: 1px solid #d5dbe1; border-radius: 4px; padding: 0 5px; background: #fff;}
          #page-central-chat .cc-est-k.ok b, #page-central-chat .cc-est-k.ok span {color: #2e7d32;}
          #page-central-chat .cc-est-f {display: flex; gap: 16px; margin-top: 12px; font-size: 12px; color: #6c757d; flex-wrap: wrap; justify-content: center;}
          #page-central-chat .cc-est-f span {display: inline-flex; align-items: center; gap: 4px;}
          #page-central-chat .cc-est-f .material-icons {font-size: 16px; color: #8a949c;}
          #page-central-chat .cc-est-f kbd {font: inherit; font-size: 10.5px; border: 1px solid #d5dbe1; border-radius: 4px; padding: 0 5px; background: #fff;}
          #page-central-chat .cc-av.big {width: 64px; height: 64px; font-size: 18px; margin-bottom: 8px;}
          #page-central-chat .cc-typ {color: #1fa855; font-style: italic;}
          #page-central-chat .cc-m.cc-typing {display: inline-flex; align-items: center; gap: 3px; padding: 7px 10px; line-height: 1;}
          #page-central-chat .cc-m.cc-typing i {width: 5px; height: 5px; flex: none; border-radius: 50%; background: #8a949c; opacity: .45; animation: ccTypingDot 1.2s infinite ease-in-out;}
          #page-central-chat .cc-m.cc-typing i:nth-child(2) {animation-delay: .2s;} #page-central-chat .cc-m.cc-typing i:nth-child(3) {animation-delay: .4s;}
          @keyframes ccTypingDot {0%, 60%, 100% {transform: translateY(0); opacity: .45;} 30% {transform: translateY(-3px); opacity: 1;}}
          #page-central-chat .cc-search:focus, #page-central-chat .cc-comp textarea:focus, #page-central-chat .cc-period input:focus {outline: none; border-color: #c0392b; box-shadow: 0 0 0 2px rgba(192,57,43,.12);}
          #page-central-chat .material-icons {font-size: 20px; line-height: 1; vertical-align: middle;}
          #page-central-chat .cc-ico .material-icons {font-size: 21px; color: #5b6670;}
          #page-central-chat .cc-ico {display: inline-flex; align-items: center; justify-content: center;}
          #page-central-chat .cc-btn .material-icons {font-size: 17px;}
          #page-central-chat .cc-acts > button {display: inline-flex; align-items: center; justify-content: center;}
          #page-central-chat .cc-acts .material-icons {font-size: 16px;}
          #page-central-chat .cc-replybar .material-icons, #page-central-chat .cc-chip .material-icons {font-size: 16px;}
          #page-central-chat .cc-period {border-top: 1px solid #e3e6ea; padding: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: #fafbfc;}
          #page-central-chat .cc-period label {display: flex; flex-direction: column; gap: 3px; font-size: 10.5px; font-weight: 700; color: #5b6670; text-transform: uppercase; letter-spacing: .04em;}
          #page-central-chat .cc-period input {height: 32px; border: 1px solid #d5dbe1; border-radius: 8px; padding: 0 8px; font: inherit; font-size: 12.5px; text-transform: none; letter-spacing: 0; font-weight: 400; color: #2c3e50;}
          #page-central-chat .cc-period small {grid-column: 1 / -1; font-size: 11px; color: #8a949c;}
          #page-central-chat .cc-anon {margin-top: 6px; font-size: 11px; color: #8a949c; font-style: italic;}
          #page-central-chat .cc-comp {display: flex; gap: 8px; padding: 10px 14px; border-top: 1px solid #e3e6ea; align-items: center;}
          #page-central-chat .cc-comp .cc-ico, #page-central-chat .cc-comp .cc-btn {height: 40px; flex: none;}
          #page-central-chat .cc-comp .cc-ico {width: 40px;}
          #page-central-chat .cc-av.ph {background: none; overflow: hidden; padding: 0;}
          #page-central-chat .cc-av img {width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;}
          #page-central-chat .cc-comp textarea {flex: 1; resize: none; box-sizing: border-box; height: 40px; max-height: 160px; overflow-y: auto; border: 1px solid #d5dbe1; border-radius: 10px; padding: 9px 12px; font: inherit; font-size: 12.5px; line-height: 20px;}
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
          #page-central-chat .cc-av.grp {background: linear-gradient(135deg, #455a64, #263238); color: #fff;}
          #page-central-chat .cc-av.grp .material-icons {font-size: 19px;}
          #page-central-chat .cc-av.big.grp .material-icons {font-size: 32px;}
          #page-central-chat .cc-from {font-size: 11.5px; font-weight: 700; color: #c62828; margin-bottom: 2px; white-space: normal;}
          /* comunidades (SQL 106) */
          #page-central-chat .cc-av.com {background: linear-gradient(135deg, #c62828, #7f0000); color: #fff; border-radius: 10px;}
          #page-central-chat .cc-av.com .material-icons {font-size: 19px;}
          #page-central-chat .cc-it.cc-com {background: #fbf4f3;}
          #page-central-chat .cc-it.cc-com.on {background: #fdecea;}
          #page-central-chat .cc-it.cc-sub {padding-left: 30px; position: relative;}
          #page-central-chat .cc-it.cc-sub::before {content: ''; position: absolute; left: 18px; top: 0; bottom: 0; border-left: 2px solid #f1d4d0;}
          #page-central-chat .cc-it.cc-sub .cc-av {width: 30px; height: 30px;}
          #page-central-chat .cc-it.cc-out {opacity: .55; cursor: default;}
          #page-central-chat .cc-it.cc-out:hover {background: none;}
          #page-central-chat .cc-gm-ta {min-height: 54px; border: 1px solid #d5dbe1; border-radius: 8px; padding: 7px 10px; font: inherit; font-size: 12.5px; color: #2c3e50; resize: vertical; width: 100%; box-sizing: border-box;}
          #page-central-chat .cc-gm-ta:focus {outline: none; border-color: #c0392b; box-shadow: 0 0 0 2px rgba(192,57,43,.12);}
          #page-central-chat .cc-gm-it.dis {opacity: .5; cursor: default;}
          #page-central-chat .cc-head .cc-head-acts {margin-left: auto; display: flex; align-items: center; gap: 6px;}
          #page-central-chat .cc-head .cc-ico {border: 0; background: none; width: 34px; height: 34px; border-radius: 50%; cursor: pointer; color: #5b6670; display: inline-flex; align-items: center; justify-content: center;}
          #page-central-chat .cc-head .cc-ico:hover, #page-central-chat .cc-head .cc-ico.on {background: #f1f3f5; color: #c62828;}
          /* procurar na conversa */
          #page-central-chat .cc-find {display: flex; align-items: center; gap: 6px; padding: 6px 16px; border-bottom: 1px solid #e3e6ea; background: #fafbfc;}
          #page-central-chat .cc-find[hidden] {display: none;}
          #page-central-chat .cc-find input {flex: 1; min-width: 0; height: 32px; border: 1px solid #d5dbe1; border-radius: 8px; padding: 0 10px; font: inherit; font-size: 12.5px; color: #2c3e50;}
          #page-central-chat .cc-find input:focus {outline: none; border-color: #c0392b; box-shadow: 0 0 0 2px rgba(192,57,43,.12);}
          #page-central-chat .cc-find .cc-find-n {font-size: 12px; color: #6c757d; min-width: 64px; text-align: right; white-space: nowrap;}
          #page-central-chat .cc-find button {border: 0; background: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; color: #5b6670; display: inline-flex; align-items: center; justify-content: center;}
          #page-central-chat .cc-find button:hover:not([disabled]) {background: #eceff2;}
          #page-central-chat .cc-find button[disabled] {opacity: .35; cursor: default;}
          #page-central-chat .cc-m mark {background: #ffe58a; color: inherit; border-radius: 2px; padding: 0 1px;}
          #page-central-chat .cc-row.cc-hit-cur .cc-m {box-shadow: 0 0 0 3px rgba(240,173,0,.6);}
          /* reencaminhar */
          #page-central-chat .cc-fwd {display: flex; align-items: center; gap: 3px; font-size: 11px; font-style: italic; color: #8a949c; margin-bottom: 3px;}
          #page-central-chat .cc-fwd .material-icons {font-size: 14px;}
          #page-central-chat .cc-fw-prev {background: #f6f7f9; border: 1px solid #e3e6ea; border-left: 3px solid #c62828; border-radius: 8px; padding: 8px 10px; font-size: 12.5px; color: #2c3e50; white-space: pre-wrap; max-height: 90px; overflow: auto;}
          #page-central-chat .cc-gm-sec {padding: 6px 10px; font-size: 10.5px; font-weight: 700; color: #5b6670; text-transform: uppercase; letter-spacing: .04em; background: #fafbfc; border-bottom: 1px solid #f1f3f5;}
          #page-central-chat .cc-tyn {font-size: 11px; font-weight: 700; color: #c62828; margin-right: 4px;}
          #page-central-chat .cc-gm-ov {position: absolute; inset: 0; z-index: 20; background: rgba(0,0,0,.35); display: flex; align-items: center; justify-content: center; padding: 16px;}
          /* administradores de grupo e grupos de avisos (SQL 104) */
          #page-central-chat .cc-gm-it .cc-adm {margin-left: auto; display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 700; color: #8a949c; border: 1px solid #e3e6ea; border-radius: 999px; padding: 2px 8px 2px 4px; cursor: pointer; user-select: none; background: #fff;}
          #page-central-chat .cc-gm-it .cc-adm input {width: 13px; height: 13px;}
          #page-central-chat .cc-gm-it .cc-adm.on {color: #c62828; border-color: #f1b9b3; background: #fdecea;}
          #page-central-chat .cc-gm-it .cc-adm.off {visibility: hidden;}
          #page-central-chat .cc-gm-it small {margin-left: 8px;}
          #page-central-chat .cc-gm-sw {display: flex; align-items: flex-start; gap: 10px; padding: 9px 10px; border: 1px solid #e3e6ea; border-radius: 8px; cursor: pointer; background: #fafbfc;}
          #page-central-chat .cc-gm-sw input {accent-color: #c62828; width: 16px; height: 16px; margin-top: 1px;}
          #page-central-chat .cc-gm-sw b {display: block; font-size: 12.5px; color: #2c3e50;}
          #page-central-chat .cc-gm-sw span {font-size: 11.5px; color: #6c757d;}
          #page-central-chat .cc-tag {display: inline-flex; align-items: center; gap: 2px; font-size: 10px; font-weight: 800; letter-spacing: .03em; text-transform: uppercase; color: #8a6d00; background: #fff3cd; border-radius: 4px; padding: 0 5px; vertical-align: 1px;}
          #page-central-chat .cc-tag .material-icons {font-size: 12px;}
          #page-central-chat .cc-gm {background: #fff; border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,.25); width: 100%; max-width: 460px; max-height: 100%; display: flex; flex-direction: column; overflow: hidden;}
          #page-central-chat .cc-gm-h {display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid #eef0f2;}
          #page-central-chat .cc-gm-h::before {content: ''; width: 4px; height: 16px; border-radius: 3px; background: #c62828; flex: none;}
          #page-central-chat .cc-gm-h b {flex: 1; font-size: 13.5px; color: #2c3e50;}
          #page-central-chat .cc-gm-b {padding: 12px 16px; display: flex; flex-direction: column; gap: 8px; min-height: 0; flex: 1;}
          #page-central-chat .cc-gm-b label.l {font-size: 10.5px; font-weight: 700; color: #5b6670; text-transform: uppercase; letter-spacing: .04em;}
          #page-central-chat .cc-gm-b input[type="text"], #page-central-chat .cc-gm-b input[type="search"] {height: 34px; border: 1px solid #d5dbe1; border-radius: 8px; padding: 0 10px; font: inherit; font-size: 12.5px; color: #2c3e50; width: 100%; box-sizing: border-box;}
          #page-central-chat .cc-gm-b input:focus {outline: none; border-color: #c0392b; box-shadow: 0 0 0 2px rgba(192,57,43,.12);}
          #page-central-chat .cc-gm-list {border: 1px solid #e3e6ea; border-radius: 8px; overflow-y: auto; max-height: 320px; min-height: 120px;}
          #page-central-chat .cc-gm-it {display: flex; align-items: center; gap: 10px; padding: 6px 10px; border-bottom: 1px solid #f1f3f5; font-size: 12.5px; cursor: pointer;}
          #page-central-chat .cc-gm-it:last-child {border-bottom: 0;}
          #page-central-chat .cc-gm-it:hover {background: #fdf6f5;}
          #page-central-chat .cc-gm-it input {accent-color: #c62828; width: 16px; height: 16px;}
          #page-central-chat .cc-gm-it .cc-av {width: 28px; height: 28px; font-size: 10px;}
          #page-central-chat .cc-gm-it small {margin-left: auto; color: #8a949c;}
          #page-central-chat .cc-gm-n {font-size: 11.5px; color: #6c757d;}
          #page-central-chat .cc-gm-f {display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-top: 1px solid #eef0f2;}
          #page-central-chat .cc-gm-f .cc-gm-del {margin-right: auto; border: 0; background: none; color: #c62828; font-weight: 700; font-size: 12px; cursor: pointer;}
          /* editar, estrela e histórico (SQL 113) */
          #page-central-chat .cc-m .cc-meta {flex-wrap: wrap;}
          #page-central-chat .cc-edt {flex-basis: 100%; text-align: right; font-style: italic; font-size: 10px; color: #9aa3ab; margin-top: -1px;}
          #page-central-chat .cc-star {font-size: 14px !important; color: #f5b301;}
          #page-central-chat .cc-acts > button.on {color: #f5b301;}
          #page-central-chat .cc-editbar {display: flex; align-items: center; gap: 10px; margin: 8px 14px 0; padding: 6px 10px; border-left: 3px solid #f5b301; background: #fff8e1; border-radius: 6px; font-size: 12px;}
          #page-central-chat .cc-editbar[hidden] {display: none;}
          #page-central-chat .cc-editbar div {flex: 1; min-width: 0; display: flex; flex-direction: column;}
          #page-central-chat .cc-editbar b {color: #8a6d00; font-size: 11.5px;}
          #page-central-chat .cc-editbar span {color: #5b6670; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
          #page-central-chat .cc-editbar button {border: 0; background: none; cursor: pointer; color: #8a949c;}
          #page-central-chat .cc-editbar .material-icons {font-size: 16px;}
          #page-central-chat .cc-older {align-self: center; border: 1px solid #d5dbe1; background: #fff; color: #5b6670; border-radius: 999px; padding: 4px 14px; font: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; margin: 2px 0 6px;}
          #page-central-chat .cc-older:hover {color: #c62828; border-color: #c62828;}
          #page-central-chat .cc-older .material-icons {font-size: 16px;}
          /* filtros da lista */
          #page-central-chat .cc-filt {display: flex; gap: 5px; padding: 0 10px 8px; overflow-x: auto; scrollbar-width: none; scroll-behavior: smooth;}   /* uma linha; desliza com a roda do rato */
          #page-central-chat .cc-filt::-webkit-scrollbar {display: none;}
          #page-central-chat .cc-fwrap {display: flex; align-items: center; gap: 4px; margin: 0 10px 8px;}   /* ‹ filtros › : as setas ficam fora da linha, nada passa por baixo */
          #page-central-chat .cc-fwrap[hidden] {display: none;}
          #page-central-chat .cc-fwrap .cc-filt {flex: 1; min-width: 0; padding: 0; margin: 0;}
          #page-central-chat .cc-fnav {flex: none; width: 24px; height: 24px; border-radius: 50%; border: 1px solid #d5dbe1; background: #fff; padding: 0; cursor: pointer; color: #5b6670; display: inline-flex; align-items: center; justify-content: center;}
          #page-central-chat .cc-fnav .material-icons {font-size: 18px;}
          #page-central-chat .cc-fnav:hover:not(:disabled) {border-color: #c62828; color: #c62828;}
          #page-central-chat .cc-fnav:disabled {opacity: .35; cursor: default;}
          #page-central-chat .cc-srow {display: flex; gap: 6px; align-items: center; margin: 0 10px 8px; position: relative;}
          #page-central-chat .cc-srow .cc-search {margin: 0; flex: 1; min-width: 0;}
          #page-central-chat .cc-srow[data-tab="inem"] .cc-add {display: none;}
          #page-central-chat .cc-add {flex: none; width: 32px; height: 32px; border-radius: 50%; border: 1px solid #d5dbe1; background: #fff; color: #c62828; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; padding: 0;}
          #page-central-chat .cc-add:hover, #page-central-chat .cc-add.on {background: #c62828; border-color: #c62828; color: #fff;}
          #page-central-chat .cc-add .material-icons {font-size: 21px;}
          #page-central-chat .cc-add-menu {position: absolute; right: 0; top: 38px; z-index: 12; background: #fff; border: 1px solid #e3e6ea; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.16); padding: 4px 0; min-width: 200px; display: flex; flex-direction: column;}
          #page-central-chat .cc-add-menu[hidden] {display: none;}
          #page-central-chat .cc-add-menu button {display: flex; align-items: center; gap: 10px; border: 0; background: none; padding: 9px 14px; font: inherit; font-size: 12.5px; color: #2c3e50; cursor: pointer; text-align: left;}
          #page-central-chat .cc-add-menu button:hover {background: #fdf6f5;}
          #page-central-chat .cc-add-menu .material-icons {font-size: 18px; color: #c62828;}
          #page-central-chat .cc-filt[hidden] {display: none;}
          #page-central-chat .cc-fc {flex: none; display: inline-flex; align-items: center; gap: 4px; border: 1px solid #d5dbe1; background: #fff; border-radius: 999px; height: 26px; padding: 0 9px; font: inherit; font-size: 11px; font-weight: 600; color: #5b6670; cursor: pointer; white-space: nowrap;}
          #page-central-chat .cc-fc .material-icons {font-size: 15px;}
          #page-central-chat .cc-fc:hover {border-color: #c62828; color: #c62828;}
          #page-central-chat .cc-fc.on {background: #c62828; border-color: #c62828; color: #fff;}
          #page-central-chat .cc-fc em {font-style: normal; background: #c62828; color: #fff; border-radius: 999px; padding: 0 5px; font-size: 10px; line-height: 15px;}
          #page-central-chat .cc-fc.on em {background: #fff; color: #c62828;}
          #page-central-chat .cc-fr-ico {font-size: 14px !important; vertical-align: -3px; color: #8a949c;}
          /* fixar e arquivar conversas (no browser) */
          #page-central-chat .cc-it {position: relative;}
          #page-central-chat .cc-it-m {position: absolute; right: 6px; top: 50%; transform: translateY(-50%); border: 0; background: #fff; width: 26px; height: 26px; border-radius: 50%; color: #5b6670; cursor: pointer; display: none; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0,0,0,.15);}
          #page-central-chat .cc-it:hover .cc-it-m, #page-central-chat .cc-it-m.open {display: inline-flex;}
          #page-central-chat .cc-it-m .material-icons {font-size: 17px;}
          #page-central-chat .cc-pin-ico {font-size: 13px !important; color: #8a949c; transform: rotate(45deg);}
          #page-central-chat .cc-cm {position: absolute; right: 8px; top: calc(50% + 14px); z-index: 9; background: #fff; border: 1px solid #e3e6ea; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.16); padding: 4px 0; min-width: 190px; display: flex; flex-direction: column;}
          #page-central-chat .cc-cm button {display: flex; align-items: center; gap: 10px; border: 0; background: none; padding: 8px 14px; font: inherit; font-size: 12.5px; color: #2c3e50; cursor: pointer; text-align: left;}
          #page-central-chat .cc-cm button:hover {background: #fdf6f5;}
          #page-central-chat .cc-cm .material-icons {font-size: 18px; color: #c62828;}
          #page-central-chat .cc-arch-row {display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-bottom: 1px solid #eef0f2; cursor: pointer; font-size: 12.5px; font-weight: 700; color: #5b6670; background: #fafbfc;}
          #page-central-chat .cc-arch-row:hover {background: #f1f3f5;}
          #page-central-chat .cc-arch-row .material-icons {font-size: 19px; color: #8a949c;}
          #page-central-chat .cc-arch-row span {flex: 1;}
          /* localização (SQL 116): mapa OpenStreetMap + "Abrir no mapa"; pedido de localização */
          #page-central-chat .cc-loc {width: 260px; max-width: 100%; white-space: normal;}
          #page-central-chat .cc-loc-map {position: relative; display: block; width: 100%; height: 140px; border-radius: 8px; overflow: hidden; background: #dfe6ea;}
          #page-central-chat .cc-loc-map img {position: absolute; width: 256px; height: 256px; max-width: none;}
          #page-central-chat .cc-loc-pin {position: absolute; left: 50%; top: 50%; transform: translate(-50%, -100%); font-size: 32px !important; color: #e53935; text-shadow: 0 2px 4px rgba(0,0,0,.35);}
          #page-central-chat .cc-loc-osm {position: absolute; right: 4px; bottom: 2px; font-size: 9px; color: #333; background: rgba(255,255,255,.75); padding: 0 4px; border-radius: 3px;}
          #page-central-chat .cc-loc-i {display: flex; justify-content: space-between; gap: 8px; margin-top: 5px; font-size: 11.5px;}
          #page-central-chat .cc-loc-i a {color: #c62828; font-weight: 700;}
          #page-central-chat .fmt-code {font-family: ui-monospace, Menlo, Consolas, monospace; font-size: .92em; background: rgba(127,127,127,.18); padding: 0 4px; border-radius: 4px;}
          #page-central-chat .cc-ct {width: 250px; max-width: 100%; white-space: normal; display: flex; align-items: center; gap: 10px;}
          #page-central-chat .cc-ct-av {width: 42px; height: 42px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; background: #607d8b;}
          #page-central-chat .cc-ct b {display: block;}
          #page-central-chat .cc-ct small {display: block; opacity: .8; font-size: 12px;}
          #page-central-chat .cc-ct a {color: inherit; font-weight: 700;}
          #page-central-chat .cc-locreq {display: inline-flex; align-items: center; gap: 6px; font-weight: 700;}
          #page-central-chat .cc-locreq .material-icons {color: #e53935; font-size: 18px;}
          /* links: clicáveis e com pré-visualização */
          #page-central-chat .cc-m a.cc-link {color: #1565c0; word-break: break-all;}
          #page-central-chat .cc-lp {display: block; margin-top: 6px; border-radius: 8px; overflow: hidden; background: rgba(0,0,0,.05); border: 1px solid rgba(0,0,0,.06); text-decoration: none; color: inherit; max-width: 320px; white-space: normal;}
          #page-central-chat .cc-lp:empty {display: none;}
          #page-central-chat .cc-lp img {display: block; width: 100%; max-height: 150px; object-fit: cover;}
          #page-central-chat .cc-lp div {padding: 6px 9px 8px; display: flex; flex-direction: column; gap: 2px;}
          #page-central-chat .cc-lp b {font-size: 12.5px; color: #2c3e50;}
          #page-central-chat .cc-lp span {font-size: 11.5px; color: #5b6670; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;}
          #page-central-chat .cc-lp small {font-size: 10.5px; color: #8a949c;}
          /* info da mensagem (quem leu) */
          #page-central-chat .cc-mi-sec {display: flex; align-items: center; gap: 6px; padding: 8px 2px 4px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .04em; color: #8a949c; border-top: 1px solid #f1f3f5;}
          #page-central-chat .cc-mi-sec:first-child {border-top: 0;}
          #page-central-chat .cc-mi-sec .material-icons {font-size: 16px;}
          #page-central-chat .cc-mi-sec.read .material-icons {color: #34b7f1;}
          #page-central-chat .cc-mi-it {display: flex; align-items: center; gap: 10px; padding: 4px 2px; font-size: 12.5px; color: #2c3e50;}
          #page-central-chat .cc-mi-it .cc-av {width: 28px; height: 28px; font-size: 10px;}
          #page-central-chat .cc-mi-it span {flex: 1; min-width: 0;}
          #page-central-chat .cc-mi-it small {color: #8a949c; font-variant-numeric: tabular-nums;}
          /* sondagens como na Mobile: fotos de quem votou e "Ver votos" */
          #page-central-chat .cc-poll .cc-popt {display: block; border: 0; background: none; padding: 6px 0 2px; margin: 0; border-radius: 0;}
          #page-central-chat .cc-poll .cc-popt:hover .pt {color: #c62828;}
          #page-central-chat .cc-poll .cc-popt .pr {display: flex; align-items: center; gap: 8px;}
          #page-central-chat .cc-poll .cc-popt .pr > .material-icons {font-size: 18px; flex: none;}
          #page-central-chat .cc-poll .cc-popt .pt {flex: 1; min-width: 0;}
          #page-central-chat .cc-poll .cc-popt .pc {flex: none; min-width: 12px; text-align: right;}
          #page-central-chat .cc-pavs {display: flex; flex: none;}
          #page-central-chat .cc-pavs .cc-av {width: 20px; height: 20px; font-size: 8px; margin-left: -6px; box-shadow: 0 0 0 1.5px #fff;}
          #page-central-chat .cc-m.me .cc-pavs .cc-av {box-shadow: 0 0 0 1.5px #fdecea;}
          #page-central-chat .cc-pavs .cc-av:first-child {margin-left: 0;}
          #page-central-chat .cc-av.cen {background: #c62828; color: #fff;}
          #page-central-chat .cc-ptrack {height: 5px; border-radius: 3px; background: rgba(0,0,0,.08); margin: 4px 0 0 26px; overflow: hidden;}
          #page-central-chat .cc-ptrack i {display: block; height: 100%; border-radius: 3px; background: #43a047; transition: width .25s;}
          #page-central-chat .cc-poll-foot {margin-top: 6px; padding-top: 4px; border-top: 1px solid rgba(0,0,0,.08); text-align: center; white-space: normal;}
          #page-central-chat .cc-poll-see {border: 0; background: none; font: inherit; font-size: 12px; font-weight: 800; color: #c62828; cursor: pointer; padding: 4px 8px;}
          #page-central-chat .cc-pv-opt {display: flex; justify-content: space-between; gap: 10px; padding: 10px 2px 4px; font-weight: 700; font-size: 12.5px; color: #2c3e50; border-top: 1px solid #f1f3f5;}
          #page-central-chat .cc-pv-opt:first-child {border-top: 0;}
          #page-central-chat .cc-pv-opt small {color: #8a949c; font-weight: 600; white-space: nowrap;}
          #page-central-chat .cc-pv-it {display: flex; align-items: center; gap: 10px; padding: 4px 2px; font-size: 12.5px; color: #2c3e50;}
          #page-central-chat .cc-pv-it .cc-av {width: 28px; height: 28px; font-size: 10px;}
          #page-central-chat .cc-pv-none {padding: 2px 2px 6px; font-size: 12px; color: #8a949c;}
        `;
        document.head.appendChild(st);
      }
      page.classList.add('wsms-pg');
      page.innerHTML = `
        <div class="wsms-card">
          <div class="wsms-card-header"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>CHAT INTERNO</span>
          </div>
          <div class="cc-wrap">
            <aside class="cc-side">
              <div class="cc-tabs">
                <button type="button" class="cc-tab on" data-tab="chat">Conversas <em id="ccUnread" hidden>0</em></button>
                <button type="button" class="cc-tab" data-tab="inem">Saídas INEM</button>
                <button type="button" class="cc-tab" data-tab="req">Pedidos <em id="ccReqN" hidden>0</em></button>
              </div>
              <div class="cc-srow">
                <input type="search" class="cc-search" id="ccSearch" placeholder="Procurar nº ou nome" autocomplete="off">
                <button type="button" class="cc-add" id="ccAdd" title="Novo grupo ou comunidade"><span class="material-icons">add</span></button>
                <div class="cc-add-menu" id="ccAddMenu" hidden>
                  <button type="button" data-newgrp="1"><span class="material-icons">group_add</span>Novo grupo</button>
                  <button type="button" data-newcom="1"><span class="material-icons">diversity_3</span>Nova comunidade</button>
                </div>
              </div>
              <div class="cc-fwrap" id="ccFwrap">
                <button type="button" class="cc-fnav l" id="ccFl" title="Anteriores" disabled><span class="material-icons">chevron_left</span></button>
                <div class="cc-filt" id="ccFilt"></div>
                <button type="button" class="cc-fnav r" id="ccFr" title="Seguintes"><span class="material-icons">chevron_right</span></button>
              </div>
              <div class="cc-list" id="ccList"><div class="cc-empty">A carregar…</div></div>
              <div class="cc-period" id="ccPeriod" hidden>
                <label>De<input type="date" id="ccFrom"></label><label>Até<input type="date" id="ccTo"></label>
                <small>Com mais de 30 dias, as saídas aparecem anonimizadas. Máximo 1 ano.</small>
              </div>
            </aside>
            <section class="cc-main" id="ccMain"></section>
          </div>
          <div class="wsms-card-footer"><span class="cc-foot">
            <button class="btn wsms-btn-green" id="ccReload" type="button"><svg class="bi" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>ATUALIZAR</button></span></div>
        </div>
      `;
      const S = {reqs: [], reqF: 'todo', tab: 'chat', convs: [], elems: [], open: null, msgs: [], inem: [], openInem: null, q: '', busy: false, allowed: null, lastSig: '', reply: null, files: [], fileUrls: [], rec: null,
                 groups: [], gunread: {}, filt: '', found: null, older: [], hasMore: false, edit: null, showArch: false};
      const PAGE_FIRST = 200, PAGE_OLDER = 100;
      /* grupos do chat (SQL 93/95): a Central fala nos grupos de que é membro; S.open = 'g<id>' */
      const isG = n => /^g\d+$/.test(String(n || ''));
      const gOf = n => S.groups.find(g => g.ref === n) || null;
      const avG = (cls = '') => `<div class="cc-av grp${cls ? ' ' + cls : ''}"><span class="material-icons">groups</span></div>`;
      const avC = (cls = '') => `<div class="cc-av com${cls ? ' ' + cls : ''}"><span class="material-icons">diversity_3</span></div>`;
      const comOf = ref => (S.comms || []).find(c => c.announce_ref === ref) || null;   /* grupo de avisos -> comunidade */
      const comById = id => (S.comms || []).find(c => String(c.id) === String(id)) || null;
      const gMembers = g => (g && Array.isArray(g.members) ? g.members.length : 0);
      async function loadGroups() {
        const [gs, un, cs] = await Promise.all([rpc('cb360_chat_groups_mine', {p_as_central: true}), rpc('cb360_chat_unread_shared', {p_as_central: true}),
                                                rpc('cb360_chat_communities_mine', {p_as_central: true}).catch(() => [])]);
        S.groups = gs || [];
        S.comms = cs || [];
        S.gunread = {};
        (un || []).forEach(r => { S.gunread[r.chat] = r.unread || 0; });
      }
      async function rpc(fn, body) {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {method: 'POST', headers: {...getSupabaseHeaders(), 'Content-Type': 'application/json'}, body: JSON.stringify(body || {})});
        const text = await r.text();
        let data = null;
        if (text) {try {data = JSON.parse(text);} catch {data = text;}}
        if (!r.ok) throw new Error(data?.message || text || `HTTP ${r.status}`);
        return data;
      }
      async function loadElems() {
        if (S.elems.length) return;
        try {
          const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_elems?select=n_int,abv_name,full_name,type_quad,photo_url&corp_oper_nr=eq.${encodeURIComponent(corp())}&or=(elem_state.is.true,allow_inactive_access.is.true)&order=n_int`, {
            headers: getSupabaseHeaders()
          });
          const rows = r.ok ? await r.json() : [];
          S.elems = rows.filter(e => e.type_quad && String(e.n_int).replace(/^0+/, '') !== '9999')
            .map(e => ({n_int: String(e.n_int), name: (e.abv_name || '').trim() || e.full_name || String(e.n_int), photo: e.photo_url || ''}));
          S.photos = new Map(rows.map(e => [short(e.n_int), e.photo_url || '']));
        } catch (e) {console.warn('[CHAT INTERNO] elementos:', e);}
      }
      async function push(nint, text, mentions) {
        const tk = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
        try {
          const r = await fetch(PUSH_API, {
            method: 'POST', headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${tk}`},
            body: JSON.stringify({recipient_nint: isG(nint) ? String(nint) : Number(nint), sender_name: 'Central', chat_as: 'central', message_text: text, mentions: mentions && mentions.length ? mentions : undefined})});
          if (!r.ok) return false;
          const j = await r.json().catch(() => ({}));
          return Number(j.total_enviados || 0) > 0;
        } catch (e) {console.warn('[CHAT INTERNO] push:', e); return false;}
      }
      const popup = (id, msg) => {if (typeof showPopup === 'function') showPopup(id, msg);};
      const short = n => String(n || '').replace(/^0+/, '') || '0';
      const photoCache = new Map();
      function photoBlob(path) {
        if (photoCache.has(path)) return photoCache.get(path);
        const p = /^https?:\/\//i.test(path) ? Promise.resolve(path) : (async () => {
          const r = await fetch(`${SUPABASE_URL}/storage/v1/object/authenticated/elem-photos/${path}`, {
            headers: getSupabaseHeaders()
          });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return URL.createObjectURL(await r.blob());
        })();
        photoCache.set(path, p);
        p.catch(() => photoCache.delete(path));
        return p;
      }
      function av(nint, cls = '') {
        const n = short(nint), ph = (S.photos && S.photos.get(n)) || '';
        return `<div class="cc-av${cls ? ' ' + cls : ''}"${ph ? ` data-ph="${esc(ph)}"` : ''}>${esc(n)}</div>`;
      }
      function hydratePhotos(root) {
        (root || page).querySelectorAll('.cc-av[data-ph]').forEach(el => {
          const ph = el.dataset.ph;
          el.removeAttribute('data-ph');
          photoBlob(ph).then(u => { el.innerHTML = `<img src="${u}" alt="">`; el.classList.add('ph'); }).catch(() => {});
        });
      }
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
      function firstName() {
        const n = (sessionStorage.getItem('currentUserName') || '').trim().split(/\s+/)[0] || '';
        return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : '';
      }
      function greeting() {
        const h = Number(lisbon(new Date()).hm.slice(0, 2));
        return h < 12 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite';
      }
      function showEmpty() {
        const main = $('ccMain');
        const today = lisbon(new Date()).iso;
        const unread = S.convs.reduce((a, c) => a + (c.unread || 0), 0) + Object.values(S.gunread).reduce((a, n) => a + (n || 0), 0);
        const convsToday = S.convs.filter(c => c.last_at && lisbon(new Date(c.last_at)).iso === today).length;
        const inemToday = S.inemToday == null ? '–' : groupInem(S.inemToday).length;
        const sig = 'empty:' + [greeting(), corp(), unread, convsToday, inemToday].join('|');
        if (main.dataset.view === sig) return;   /* nada mudou: não redesenha */
        main.dataset.view = sig;
        main.innerHTML = `
          <div class="cc-est">
            <div class="cc-est-ic">${MI('forum')}</div>
            <p class="cc-est-t">${greeting()}, SALOC ${esc(corp())}</p>
            <p class="cc-est-s">Escolha uma conversa na lista ou procure um elemento para começar uma nova.</p>
            <div class="cc-est-m">
              <div class="cc-est-k${unread ? ' hot' : ''}"${unread ? ' data-go="unread" title="Abrir a primeira conversa por ler"' : ''}><b>${unread}</b><span>por ler</span></div>
              <div class="cc-est-k"><b>${convsToday}</b><span>conversa${convsToday === 1 ? '' : 's'} hoje</span></div>
              <div class="cc-est-k" data-go="inem" title="Ver as saídas INEM"><b>${inemToday}</b><span>saída${inemToday === 1 ? '' : 's'} INEM hoje</span></div>
            </div>
            <p class="cc-est-h"><kbd>Ctrl</kbd> + <kbd>Enter</kbd> envia a mensagem</p>
          </div>
        `;
      }
      function showEmptyInem() {
        const main = $('ccMain');
        const gs = groupInem(S.inem);
        const total = gs.length;
        const allRead = gs.filter(g => g.to.every(t => t.read_at)).length;
        const missing = total - allRead;
        const from = $('ccFrom').value, to = $('ccTo').value;
        const fmt = iso => iso ? iso.split('-').reverse().join('/') : '';
        const sig = 'einem:' + [total, allRead, S.inem.length, from, to].join('|');
        if (main.dataset.view === sig) return;   /* nada mudou: não redesenha */
        main.dataset.view = sig;
        main.innerHTML = `
          <div class="cc-est">
            <div class="cc-est-ic">${MI('local_hospital')}</div>
            <p class="cc-est-t">${total ? `${total} saída${total === 1 ? '' : 's'} neste período` : 'Sem saídas neste período'}</p>
            <p class="cc-est-s">${from === to ? fmt(from) : `${fmt(from)} a ${fmt(to)}`}</p>
            ${total ? `<div class="cc-est-m">
              <div class="cc-est-k${missing ? '' : ' ok'}"><b>${allRead}</b><span>lidas por todos</span></div>
              <div class="cc-est-k${missing ? ' hot' : ''}"><b>${missing}</b><span>com leituras em falta</span></div>
              <div class="cc-est-k"><b>${S.inem.length}</b><span>destinatários</span></div>
            </div>` : ''}
            <p class="cc-est-h">${total ? 'Escolha uma saída na lista para ver os detalhes e quem já a leu.' : 'Pode alterar o período em baixo, à esquerda.'}</p>
          </div>
        `;
      }
      /* ===== FIXAR / ARQUIVAR CONVERSAS: guardado neste browser, por corporação (como na Mobile, por aparelho) ===== */
      const CV_KEY = () => `cb360.cc.conv.${corp()}`;
      function convStore() {
        try { const v = JSON.parse(localStorage.getItem(CV_KEY()) || '{}'); return {pins: Array.isArray(v.pins) ? v.pins : [], arch: Array.isArray(v.arch) ? v.arch : []}; }
        catch { return {pins: [], arch: []}; }
      }
      function convSave(v) { try { localStorage.setItem(CV_KEY(), JSON.stringify(v)); } catch {} }
      function convToggle(ref, what) {
        const v = convStore();
        const key = what === 'pin' ? 'pins' : 'arch', other = what === 'pin' ? 'arch' : 'pins';
        if (v[key].includes(ref)) v[key] = v[key].filter(x => x !== ref);
        else { if (key === 'pins' && v.pins.length >= 5) { popup('popup-danger', 'No máximo 5 conversas fixadas.'); return; } v[key].unshift(ref); v[other] = v[other].filter(x => x !== ref); }
        convSave(v);
        renderList();
      }
      function convMenu(btn) {
        page.querySelectorAll('.cc-cm').forEach(x => x.remove());
        page.querySelectorAll('.cc-it-m.open').forEach(x => x.classList.remove('open'));
        const ref = btn.dataset.cm, v = convStore(), it = btn.closest('.cc-it');
        const m = document.createElement('div');
        m.className = 'cc-cm';
        const arch = v.arch.includes(ref);
        m.innerHTML = (arch ? '' : `<button type="button" data-do="pin">${MI('push_pin')}${v.pins.includes(ref) ? 'Desafixar conversa' : 'Fixar conversa'}</button>`)
          + `<button type="button" data-do="arch">${MI(arch ? 'unarchive' : 'archive')}${arch ? 'Desarquivar conversa' : 'Arquivar conversa'}</button>`;
        it.appendChild(m);
        btn.classList.add('open');
        m.addEventListener('click', e => {
          e.stopPropagation();
          const b = e.target.closest('[data-do]');
          if (!b) return;
          m.remove();
          convToggle(ref, b.dataset.do);
        });
      }
      document.addEventListener('click', e => {
        if (!e.target.closest('#page-central-chat .cc-cm, #page-central-chat .cc-it-m')) {
          page.querySelectorAll('.cc-cm').forEach(x => x.remove());
          page.querySelectorAll('.cc-it-m.open').forEach(x => x.classList.remove('open'));
        }
      });
      /* ===== FILTROS DA LISTA (SQL 113): não lidas na lista; o resto pesquisa nas conversas da Central e nos seus grupos ===== */
      const FILTS = [['unread', 'mark_chat_unread', 'Não lidas'], ['starred', 'star', 'Com estrela'], ['image', 'photo', 'Fotos'], ['video', 'videocam', 'Vídeos'],
                     ['document', 'description', 'Documentos'], ['link', 'link', 'Links'], ['audio', 'mic', 'Áudios'], ['poll', 'poll', 'Sondagens']];
      function drawFilt() {
        const box = $('ccFilt');
        if (!box) return;
        const unread = S.convs.reduce((a, c) => a + (c.unread ? 1 : 0), 0) + Object.values(S.gunread).filter(n => n > 0).length;
        const sig = S.filt + '|' + unread;
        if (box.dataset.sig === sig) return;
        box.dataset.sig = sig;
        box.innerHTML = FILTS.map(([k, ic, t]) => `<button type="button" class="cc-fc${S.filt === k ? ' on' : ''}" data-f="${k}">${MI(ic)}${t}${k === 'unread' && unread ? `<em>${unread}</em>` : ''}</button>`).join('');
        requestAnimationFrame(() => box.dispatchEvent(new Event('scroll')));   /* acerta as setas */
      }
      async function setFilt(k) {
        S.filt = S.filt === k ? '' : k;
        S.found = null;
        renderList();
        if (S.filt && S.filt !== 'unread') await loadFound();
      }
      async function loadFound() {
        const k = S.filt;
        if (!k || k === 'unread') return;
        try { const rows = await rpc('cb360_chat_central_find', {p_type: k, p_limit: 150}) || []; if (S.filt === k) { S.found = rows; renderList(); } }
        catch (e) { console.error('[CHAT INTERNO] filtro:', e); if (S.filt === k) { S.found = []; renderList(); popup('popup-danger', 'Não foi possível aplicar o filtro.'); } }
      }
      function renderFound(list, q) {
        if (S.found == null) { list.innerHTML = '<div class="cc-empty">A procurar…</div>'; return; }
        const nameOf = r => isG(r) ? ((gOf(r) || {}).name || (S.comms || []).find(c => c.announce_ref === r)?.name || 'Grupo') : elemName(r);
        const ic = {image: 'photo', audio: 'mic', poll: 'poll', file: 'description', text: 'chat'};
        const txt = m => m.message_type === 'image' ? 'Foto' : m.message_type === 'audio' ? 'Áudio' : m.message_type === 'poll' ? (m.message || 'Sondagem')
          : m.message_type === 'file' ? (m.file_name || 'Ficheiro') : m.message_type === 'inem' ? 'Saída INEM' : (m.message || '');
        const rows = S.found.filter(m => !q || norm(`${nameOf(m.chat_ref)} ${m.sender_name || ''} ${txt(m)}`).includes(q));
        const label = (FILTS.find(f => f[0] === S.filt) || [])[2] || '';
        if (!rows.length) { list.innerHTML = `<div class="cc-empty">Sem resultados em «${esc(label)}».</div>`; return; }
        list.innerHTML = rows.map(m => {
          const vid = m.message_type === 'file' && /\.(mp4|m4v|mov|webm|3gp|3gpp|mkv)$/i.test(m.file_name || '');
          return `
          <div class="cc-it" data-n="${esc(m.chat_ref)}" data-msg="${m.id}">
            ${isG(m.chat_ref) ? avG() : av(m.chat_ref)}
            <div class="cc-it-b"><div class="cc-it-t"><b>${esc(nameOf(m.chat_ref))}</b><small>${esc(when(m.created_at))}</small></div>
              <div class="cc-it-s"><span>${MI(vid ? 'videocam' : ic[m.message_type] || 'chat').replace('material-icons', 'material-icons cc-fr-ico')} ${m.from_central ? 'Central: ' : isG(m.chat_ref) ? esc(m.sender_name || '') + ': ' : ''}${esc(txt(m))}</span></div></div>
          </div>`;
        }).join('');
      }

      /* ===================== PEDIDOS DE MATERIAL (SQL 139) =====================
         Os elementos pedem na Mobile (chaves e rádios); aqui a Central entrega (nº de cada rádio), devolve item a item, recusa ou deixa nota.
         Estado: pendente → entregue → parcial → devolvido | recusado. Cada ação avisa quem pediu (push que abre a página Pedidos). */
      if (!document.getElementById('cc-req-style')) {
        const st = document.createElement('style');
        st.id = 'cc-req-style';
        st.textContent = `
          #page-central-chat .cc-srow[data-tab="req"] .cc-add {display: none;}
          #page-central-chat .cc-rq-f {display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 10px; cursor: pointer; font-size: 13px; font-weight: 700; color: #374151; margin: 2px 6px;}
          #page-central-chat .cc-rq-f:hover {background: #f5f5f5;}
          #page-central-chat .cc-rq-f.on {background: #fdecec; color: #c62828;}
          #page-central-chat .cc-rq-f .material-icons {font-size: 19px;}
          #page-central-chat .cc-rq-f em {margin-left: auto; font-style: normal; background: #eee; color: #444; border-radius: 10px; padding: 1px 8px; font-size: 11.5px;}
          #page-central-chat .cc-rq-f.on em {background: #c62828; color: #fff;}
          #page-central-chat .cc-rq-wrap {flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 12px;}
          #page-central-chat .cc-rq {border: 1px solid #e5e7eb; border-left: 5px solid #eab308; border-radius: 12px; padding: 12px 14px; display: flex; gap: 12px; background: #fff;}
          #page-central-chat .cc-rq.entregue {border-left-color: #16a34a;} #page-central-chat .cc-rq.parcial {border-left-color: #f97316;}
          #page-central-chat .cc-rq.devolvido {border-left-color: #6366f1; opacity: .8;} #page-central-chat .cc-rq.recusado {border-left-color: #dc2626; opacity: .8;}
          #page-central-chat .cc-rq-b {flex: 1; min-width: 0;}
          #page-central-chat .cc-rq-who {font-weight: 800; font-size: 14px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;}
          #page-central-chat .cc-rq-st {font-size: 10.5px; font-weight: 800; padding: 2px 8px; border-radius: 10px; letter-spacing: .3px;}
          #page-central-chat .st-pendente {background: #fff4d6; color: #a16207;} #page-central-chat .st-entregue {background: #dcfce7; color: #166534;}
          #page-central-chat .st-parcial {background: #ffedd5; color: #c2410c;} #page-central-chat .st-devolvido {background: #e0e7ff; color: #3730a3;}
          #page-central-chat .st-recusado {background: #fee2e2; color: #991b1b;}
          #page-central-chat .cc-rq-w2 {font-size: 12px; color: #6b7280; margin-top: 2px;}
          #page-central-chat .cc-rq-lines {font-size: 13.5px; margin-top: 6px;}
          #page-central-chat .cc-rq-items {display: flex; flex-direction: column; gap: 5px; margin-top: 8px;}
          #page-central-chat .cc-rq-it {display: flex; align-items: center; gap: 10px; font-size: 13px; background: #f9fafb; border-radius: 8px; padding: 6px 10px;}
          #page-central-chat .cc-rq-it .material-icons {font-size: 18px; color: #6b7280;}
          #page-central-chat .cc-rq-it > b {min-width: 150px;}
          #page-central-chat .cc-rq-it .d b {font-weight: 700; color: #374151;}
          #page-central-chat .cc-rq-st2 {display: flex; flex-direction: column; gap: 3px;}
          #page-central-chat .cc-rq-st2 .lb {display: inline-block; min-width: 92px; font-weight: 800; font-size: 11.5px;}
          #page-central-chat .cc-rq-st2 .lb.out {color: #166534;} #page-central-chat .cc-rq-st2 .lb.back {color: #3730a3;}
          #page-central-chat .cc-rq-it .d {color: #6b7280; font-size: 12px;} #page-central-chat .cc-rq-it .ok {color: #166534; font-weight: 700; font-size: 12px;}
          #page-central-chat .cc-rq-btn {border: 1px solid #4f46e5; color: #3730a3; background: #fff; border-radius: 8px; padding: 5px 11px; font-size: 12px; font-weight: 700; cursor: pointer;}
          #page-central-chat .cc-rq-btn:hover {background: #eef2ff;}
          #page-central-chat .cc-rq-btn.g {border-color: #16a34a; color: #166534;} #page-central-chat .cc-rq-btn.g:hover {background: #f0fdf4;}
          #page-central-chat .cc-rq-btn.r {border-color: #dc2626; color: #991b1b;} #page-central-chat .cc-rq-btn.r:hover {background: #fef2f2;}
          #page-central-chat .cc-rq-btn.n {border-color: #9ca3af; color: #374151;} #page-central-chat .cc-rq-btn.n:hover {background: #f5f5f5;}
          #page-central-chat .cc-rq-it .cc-rq-btn {margin-left: auto;}
          #page-central-chat .cc-rq-acts {display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap;}
          #page-central-chat .cc-rq-note {margin-top: 8px; font-size: 12.5px; background: #f0f6ff; border-left: 3px solid #2b6ecb; border-radius: 6px; padding: 6px 9px;}
          #page-central-chat .cc-rq-f2 {display: flex; align-items: center; gap: 10px; margin-bottom: 10px; font-size: 13px;}
          #page-central-chat .cc-rq-f2 label {width: 140px; font-weight: 700;}
          #page-central-chat .cc-rq-f2 input, #page-central-chat .cc-rq-ta {flex: 1; border: 1px solid #d1d5db; border-radius: 8px; padding: 8px 10px; font-size: 14px; font-family: inherit;}
          #page-central-chat .cc-rq-ta {width: 100%; min-height: 80px; resize: vertical;}
          #page-central-chat .cc-rq-bar {display: flex; justify-content: flex-end; margin-bottom: -4px;}
          #page-central-chat .cc-rq-bar .material-icons, #page-central-chat .cc-rq-btn .material-icons {font-size: 16px; vertical-align: -3px;}
          #page-central-chat .cc-kt {width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px;}
          #page-central-chat .cc-kt th {text-align: left; font-size: 11px; color: #6b7280; text-transform: uppercase; padding: 6px 8px; border-bottom: 1px solid #eee;}
          #page-central-chat .cc-kt td {padding: 7px 8px; border-bottom: 1px solid #f3f4f6;}
          #page-central-chat .cc-kt tr.g td {background: #f9fafb; font-weight: 800; font-size: 11.5px; color: #c62828; text-transform: uppercase;}
          #page-central-chat .cc-kt tr.off td:not(:last-child) {color: #9ca3af;}
          #page-central-chat .cc-kt input[type=text] {width: 100%; border: 1px solid #d1d5db; border-radius: 6px; padding: 5px 7px; font-size: 13px;}
          #page-central-chat .cc-kt .ib {border: 0; background: none; cursor: pointer; color: #6b7280; padding: 2px;}
          #page-central-chat .cc-kt .ib:hover {color: #c62828;} #page-central-chat .cc-kt .ib:disabled {opacity: .3; cursor: default;}
          #page-central-chat .cc-kadd {display: flex; gap: 8px;}
          #page-central-chat .cc-kadd input {border: 1px solid #d1d5db; border-radius: 8px; padding: 8px 10px; font-size: 13px;}
          #page-central-chat .cc-sw {position: relative; width: 36px; height: 20px; display: inline-block;}
          #page-central-chat .cc-sw input {opacity: 0; width: 0; height: 0;}
          #page-central-chat .cc-sw span {position: absolute; inset: 0; background: #d1d5db; border-radius: 20px; cursor: pointer; transition: .2s;}
          #page-central-chat .cc-sw span:before {content: ''; position: absolute; width: 16px; height: 16px; left: 2px; top: 2px; background: #fff; border-radius: 50%; transition: .2s;}
          #page-central-chat .cc-sw input:checked + span {background: #16a34a;} #page-central-chat .cc-sw input:checked + span:before {transform: translateX(16px);}
          #page-central-chat .cc-dv-t {display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 800; color: #374151; text-transform: uppercase; letter-spacing: .3px; margin: 4px 0 8px;}
          #page-central-chat .cc-dv-t .material-icons {font-size: 17px; color: #6b7280;}
          #page-central-chat .cc-dv-t i {font-style: normal; font-weight: 600; text-transform: none; letter-spacing: 0; color: #9ca3af;}
          #page-central-chat .cc-dv-keys {display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px;}
          #page-central-chat .cc-dv-keys span {background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; border-radius: 8px; padding: 4px 9px; font-size: 12.5px; font-weight: 700;}
          #page-central-chat .cc-dv-nums {display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px;}
          #page-central-chat .cc-dv-nums label {display: flex; align-items: center; gap: 6px;}
          #page-central-chat .cc-dv-nums b {width: 22px; height: 22px; border-radius: 50%; background: #f3f4f6; color: #374151; font-size: 11.5px; display: flex; align-items: center; justify-content: center; flex: none;}
          #page-central-chat .cc-dv-nums input {width: 100%; min-width: 0; border: 1px solid #d1d5db; border-radius: 8px; padding: 7px 9px; font-size: 14px; font-weight: 700;}
          #page-central-chat .cc-gm-b {scrollbar-width: thin; scrollbar-color: #C82333 #f0f0f0;}
          #page-central-chat .cc-rq-mf {display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; background: #f9fafb;}
        `;
        document.head.appendChild(st);
      }
      const RQ_STATUS = {pendente: 'PENDENTE', entregue: 'ENTREGUE', parcial: 'PARCIALMENTE DEVOLVIDO', devolvido: 'DEVOLVIDO', recusado: 'RECUSADO'};
      const RQ_ICON = {chave: 'vpn_key', siresp: 'settings_input_antenna', manobra: 'radio'};
      const RQ_NUMBERED = {siresp: 'SIRESP', manobra: 'Manobra'};   /* tipos em que a Central indica o nº de cada unidade ao entregar */
      const rqItemName = it => it.kind === 'chave' ? `Chave ${it.label}` : RQ_NUMBERED[it.kind] ? `${RQ_NUMBERED[it.kind]} nº ${it.label}` : `${it.kind} ${it.label}`;
      const rqOut = q => (q.reg_material_request_items || []).filter(i => !i.returned_at);
      const n3 = n => String(short(n)).padStart(3, '0');   /* nº interno com 3 dígitos (050) */
      /* "205 F. Martins": nº com 3 dígitos + nome (elementos da corporação) */
      const who = n => { if (!n) return ''; const e = S.elems.find(x => short(x.n_int) === short(n)); return `${n3(n)}${e ? ' ' + e.name : ''}`; };
      /* nome do elemento (abv_name de reg_elems, como no resto do chat); o requester_name gravado pela Mobile é o username e fica só de recurso */
      const rqName = q => (S.elems.find(e => short(e.n_int) === short(q.n_int)) || {}).name || q.requester_name || '';
      const RQ_FILTERS = [
        {k: 'todo', label: 'Por tratar', icon: 'pending_actions', test: q => q.status === 'pendente' || rqOut(q).length > 0},
        {k: 'pendente', label: 'Pendentes', icon: 'hourglass_top', test: q => q.status === 'pendente'},
        {k: 'fora', label: 'Com material fora', icon: 'outbox', test: q => rqOut(q).length > 0},
        {k: 'todos', label: 'Todos (últimos 30 dias)', icon: 'list', test: () => true}
      ];
      async function loadReqs() {
        if (!corp()) return;
        const since = new Date(Date.now() - 30 * 864e5).toISOString();
        const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_material_requests?select=*,reg_material_request_items(*)&corp_oper_nr=eq.${encodeURIComponent(corp())}`
          + `&or=(status.in.(pendente,entregue,parcial),created_at.gte.${encodeURIComponent(since)})&order=created_at.desc&limit=300`, {headers: getSupabaseHeaders()});
        if (!r.ok) throw new Error('HTTP ' + r.status);
        S.reqs = await r.json();
        const pend = S.reqs.filter(q => q.status === 'pendente').length, n = $('ccReqN');
        if (n) { n.hidden = !pend; n.textContent = pend; }
      }
      function renderReq() {
        const q = norm(S.q);
        $('ccList').innerHTML = RQ_FILTERS.map(f => `<div class="cc-rq-f${S.reqF === f.k ? ' on' : ''}" data-rqf="${f.k}">${MI(f.icon)}<span>${esc(f.label)}</span><em>${S.reqs.filter(f.test).length}</em></div>`).join('');
        const F = RQ_FILTERS.find(f => f.k === S.reqF) || RQ_FILTERS[0];
        const hit = x => !q || norm(`${x.n_int} ${rqName(x)} ${(x.lines || []).map(l => l.label).join(' ')} ${(x.reg_material_request_items || []).map(i => i.label).join(' ')}`).includes(q);
        const rows = S.reqs.filter(F.test).filter(hit);
        const main = $('ccMain');
        main.dataset.view = 'req';
        const keep = main.querySelector('.cc-rq-wrap')?.scrollTop || 0;
        main.innerHTML = `<div class="cc-rq-wrap"><div class="cc-rq-bar"><button type="button" class="cc-rq-btn n" data-rqkeys="1">${MI('vpn_key')} Gerir chaves</button></div>${rows.length ? rows.map(rqCard).join('') : `<div class="cc-empty" style="margin:auto">${q ? 'Nenhum pedido encontrado.' : 'Não há pedidos nesta lista.'}</div>`}</div>`;
        main.querySelector('.cc-rq-wrap').scrollTop = keep;
        hydratePhotos(main);
      }
      function rqCard(q) {
        const items = (q.reg_material_request_items || []).slice().sort((a, b) => a.id - b.id), out = items.filter(i => !i.returned_at);
        const keys = (q.lines || []).filter(l => l.kind === 'chave').map(l => esc(l.label));
        const qty = (q.lines || []).filter(l => l.kind !== 'chave').map(l => `<b>${esc(l.label)}:</b> ${esc(l.qty)}`);
        const info = [`Pedido ${esc(when(q.created_at))}`, q.delivered_at ? `entregue ${esc(when(q.delivered_at))}${q.delivered_by ? ' por ' + esc(who(q.delivered_by)) : ''}` : '',
                      q.status === 'parcial' && out.length ? `Falta: ${out.map(i => esc(rqItemName(i))).join(', ')}` : '',
                      q.refused_at ? `recusado ${esc(when(q.refused_at))}` : ''].filter(Boolean).join(' · ');
        return `<div class="cc-rq ${esc(q.status)}" data-rq="${q.id}">${av(q.n_int)}<div class="cc-rq-b">
          <div class="cc-rq-who">${esc(n3(q.n_int))} · ${esc(rqName(q) || 'Elemento')} <span class="cc-rq-st st-${esc(q.status)}">${RQ_STATUS[q.status] || esc(q.status)}</span></div>
          <div class="cc-rq-w2">${info}</div>
          ${q.status === 'pendente' || !items.length ? `<div class="cc-rq-lines">${keys.length ? `<b>Chaves:</b> ${keys.join(', ')}` : ''}${keys.length && qty.length ? ' · ' : ''}${qty.join(' · ')}</div>` : ''}
          ${items.length ? `<div class="cc-rq-items">${items.map(it => `<div class="cc-rq-it">${MI(RQ_ICON[it.kind] || 'inventory_2')}<b>${esc(rqItemName(it))}</b>${it.returned_at
            /* entregue: quem entregou (Central) e quem recebeu (quem pediu) · devolvido: quem devolveu (quem tinha recebido) e quem recebeu (Central) */
            ? `<div class="cc-rq-st2"><span class="d"><span class="lb out">Entregue</span>${esc(when(it.delivered_at))}${it.delivered_by ? ' por <b>' + esc(who(it.delivered_by)) + '</b>' : ''} · Recebeu: <b>${esc(who(q.n_int))}</b></span>
                 <span class="d"><span class="lb back">✔ Devolvido</span>${esc(when(it.returned_at))} · Devolveu: <b>${esc(who(q.n_int))}</b> · Recebido por: <b>${esc(who(it.returned_by) || '—')}</b></span></div>`
            : `<div class="cc-rq-st2"><span class="d"><span class="lb out">Entregue</span>${esc(when(it.delivered_at))}${it.delivered_by ? ' por <b>' + esc(who(it.delivered_by)) + '</b>' : ''} · Recebeu: <b>${esc(who(q.n_int))}</b></span></div><button type="button" class="cc-rq-btn" data-rqa="ret" data-item="${it.id}" title="Marcar este item como devolvido">${MI('check')} Devolvido</button>`}</div>`).join('')}</div>` : ''}
          ${q.refuse_motive ? `<div class="cc-rq-note"><b>Recusado:</b> ${esc(q.refuse_motive)}</div>` : ''}
          ${q.note ? `<div class="cc-rq-note">${esc(q.note)}</div>` : ''}
          <div class="cc-rq-acts">${q.status === 'pendente' ? `<button type="button" class="cc-rq-btn g" data-rqa="deliver">${MI('check')} Entregar</button><button type="button" class="cc-rq-btn r" data-rqa="refuse">Recusar…</button>` : ''}
            ${out.length > 1 ? `<button type="button" class="cc-rq-btn" data-rqa="retall" title="Marcar todos os itens como devolvidos">${MI('done_all')} Tudo devolvido</button>` : ''}
            <button type="button" class="cc-rq-btn n" data-rqa="note">${q.note ? 'Editar nota' : 'Nota'}</button></div>
        </div></div>`;
      }
      function rqModal(title, color, bodyHtml, okLabel, onOk) {
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.innerHTML = `<div class="cc-gm"><div class="cc-gm-h" style="background:${color};color:#fff"><b style="color:#fff">${title}</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
          <div class="cc-gm-b" style="overflow-y:auto;padding:16px">${bodyHtml}</div>
          <div class="cc-rq-mf"><button type="button" class="cc-rq-btn n" data-x="1">Cancelar</button><button type="button" class="cc-rq-btn g" data-ok="1" style="background:${color};color:#fff;border-color:${color}">${okLabel}</button></div></div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        ov.addEventListener('click', async e => {
          if (e.target === ov || e.target.closest('[data-x]')) return ov.remove();
          const ok = e.target.closest('[data-ok]');
          if (!ok || ok.disabled) return;
          ok.disabled = true;
          try { if (await onOk(ov) !== false) ov.remove(); }
          catch (err) { popup('popup-danger', esc(err.message || 'Não foi possível concluir.')); }
          finally { ok.disabled = false; }
        });
        setTimeout(() => ov.querySelector('input,textarea')?.focus(), 30);
        return ov;
      }
      /* aviso a quem pediu: abre a página Pedidos na Mobile */
      function rqPush(q, text) {
        const tk = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
        fetch(PUSH_API, {method: 'POST', headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${tk}`},
          body: JSON.stringify({recipient_nint: Number(short(q.n_int)), tipo: 'aviso', sender_name: 'Pedidos · Central', message_text: text, pagina: 'Pedidos'})})
          .catch(e => console.warn('[PEDIDOS] push:', e));
      }
      async function rqAfter(q, text) {
        if (text) rqPush(q, text);
        await loadReqs();
        renderList();
      }
      function rqDeliver(q) {
        const keys = (q.lines || []).filter(l => l.kind === 'chave');
        const numbered = (q.lines || []).filter(l => RQ_NUMBERED[l.kind]);
        /* compacto: chaves em etiquetas; rádios com os campos lado a lado (3 por linha) */
        let html = keys.length ? `<div class="cc-dv-t">${MI('vpn_key')}Chaves <i>· ${keys.length}</i></div><div class="cc-dv-keys">${keys.map(l => `<span>✔ ${esc(l.label)}</span>`).join('')}</div>` : '';
        numbered.forEach(l => {
          const n = Math.min(20, Number(l.qty) || 0);
          if (!n) return;
          html += `<div class="cc-dv-t">${MI(RQ_ICON[l.kind] || 'inventory_2')}${esc(l.label)} <i>· ${n} · indique o nº de cada um</i></div><div class="cc-dv-nums">`
            + Array.from({length: n}, (_, i) => `<label><b>${i + 1}</b><input type="text" maxlength="20" data-kind="${esc(l.kind)}" placeholder="nº"></label>`).join('') + '</div>';
        });
        html += `<div style="font-size:11.5px;color:#6b7280;margin-top:4px">${numbered.length ? 'Todos os números são obrigatórios. ' : ''}Fica registado com data e hora.</div>`;
        const dov = rqModal(`ENTREGAR PEDIDO · ${esc(n3(q.n_int))} ${esc(rqName(q))}`, '#16a34a', html, 'Confirmar entrega', async ov => {
          /* todos os rádios pedidos têm de ter o nº (pediu 3 → 3 números), sem números repetidos no mesmo tipo */
          const inputs = [...ov.querySelectorAll('input[data-kind]')];
          inputs.forEach(i => { i.style.borderColor = ''; i.style.background = ''; });
          const empty = inputs.filter(i => !i.value.trim());
          const mark = list => list.forEach(i => { i.style.borderColor = '#dc2626'; i.style.background = '#fef2f2'; });
          if (empty.length) { mark(empty); empty[0].focus(); popup('popup-danger', `Indique o nº de todos os rádios (${empty.length === 1 ? 'falta 1' : `faltam ${empty.length}`}).`); return false; }
          const dup = inputs.filter((i, k) => inputs.some((j, m) => m < k && j.dataset.kind === i.dataset.kind && j.value.trim().toLowerCase() === i.value.trim().toLowerCase()));
          if (dup.length) { mark(dup); dup[0].focus(); popup('popup-danger', `O rádio nº ${esc(dup[0].value.trim())} está repetido.`); return false; }
          const items = keys.map(l => ({kind: 'chave', label: l.label})).concat(inputs.map(i => ({kind: i.dataset.kind, label: i.value.trim()})));
          if (!items.length) { popup('popup-danger', 'Nada para entregar.'); return false; }
          await rpc('cb360_matreq_deliver', {p_id: q.id, p_items: items, p_by: myNint()});
          await rqAfter(q, `Pedido entregue: ${items.map(rqItemName).join(', ')}.`);
        });
        dov.querySelector('.cc-gm').style.maxWidth = '600px';
      }
      function rqRefuse(q) {
        rqModal(`RECUSAR PEDIDO · ${esc(n3(q.n_int))} ${esc(rqName(q))}`, '#dc2626',
          '<label style="font-weight:700;font-size:13px">Motivo</label><textarea class="cc-rq-ta" maxlength="200" placeholder="Ex.: Sem rádios disponíveis"></textarea>', 'Recusar', async ov => {
          const m = ov.querySelector('textarea').value.trim();
          if (!m) { popup('popup-danger', 'Indique o motivo da recusa.'); return false; }
          await rpc('cb360_matreq_refuse', {p_id: q.id, p_motive: m, p_by: myNint()});
          await rqAfter(q, `Pedido recusado: ${m}`);
        });
      }
      function rqNote(q) {
        rqModal(`NOTA · ${esc(n3(q.n_int))} ${esc(rqName(q))}`, '#2b6ecb',
          `<textarea class="cc-rq-ta" maxlength="300" placeholder="Ex.: Pode levantar na Central.">${esc(q.note || '')}</textarea><div style="font-size:11.5px;color:#6b7280;margin-top:6px">Quem pediu vê a nota na Mobile. Em branco apaga a nota.</div>`, 'Guardar', async ov => {
          const n = ov.querySelector('textarea').value.trim();
          await rpc('cb360_matreq_note', {p_id: q.id, p_note: n, p_by: myNint()});
          await rqAfter(q, n ? `Nota da Central: ${n}` : '');
        });
      }
      async function rqReturn(q, ids) {
        try {
          await rpc('cb360_matreq_return', {p_item_ids: ids, p_by: myNint()});
          const names = (q.reg_material_request_items || []).filter(i => ids.includes(i.id)).map(rqItemName);
          await rqAfter(q, `Devolução registada: ${names.join(', ')}.`);
        } catch (e) { popup('popup-danger', esc(e.message || 'Não foi possível registar a devolução.')); }
      }
      /* ---------- Gerir chaves (SQL 142): as chaves além dos veículos, por grupo ---------- */
      let rqKeys = [];
      const keysApi = (q, opt = {}) => fetch(`${SUPABASE_URL}/rest/v1/reg_material_keys${q}`, {...opt, headers: {...getSupabaseHeaders(), 'Content-Type': 'application/json', Prefer: 'return=minimal'}})
        .then(async r => { if (!r.ok) { const tx = await r.text(); throw new Error(/duplicate|23505/i.test(tx) ? 'Já existe uma chave com esse nome.' : tx || 'HTTP ' + r.status); } });
      async function loadKeys() {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/reg_material_keys?select=*&corp_oper_nr=eq.${encodeURIComponent(corp())}&order=group_name.asc,sort_order.asc,name.asc`, {headers: getSupabaseHeaders()});
        if (!r.ok) throw new Error('HTTP ' + r.status);
        rqKeys = await r.json();
      }
      function keysTable(ov) {
        const box = ov.querySelector('#ccKeys');
        if (!rqKeys.length) { box.innerHTML = '<div class="cc-gm-n" style="padding:14px 0">Ainda não há chaves além dos veículos.</div>'; return; }
        const groups = [...new Set(rqKeys.map(k => k.group_name))];
        box.innerHTML = `<table class="cc-kt"><tr><th>Chave</th><th>Grupo</th><th>Ativa</th><th></th></tr>${groups.map(g => {
          const ks = rqKeys.filter(k => k.group_name === g);
          return `<tr class="g"><td colspan="4">${esc(g)}</td></tr>` + ks.map((k, i) => `<tr class="${k.active ? '' : 'off'}" data-k="${k.id}">
            <td>${esc(k.name)}</td><td>${esc(k.group_name)}</td>
            <td><label class="cc-sw"><input type="checkbox" data-kact="tog"${k.active ? ' checked' : ''}><span></span></label></td>
            <td style="white-space:nowrap;text-align:right"><button type="button" class="ib" data-kact="edit" title="Mudar nome ou grupo">${MI('edit')}</button><button type="button" class="ib" data-kact="up" title="Subir"${i ? '' : ' disabled'}>${MI('arrow_upward')}</button></td></tr>`).join('');
        }).join('')}</table>`;
      }
      async function openKeys() {
        const ov = rqModal('GERIR CHAVES (além dos veículos)', '#2b6ecb',
          `<div class="cc-kadd"><input type="text" id="ccKName" maxlength="40" placeholder="Nome da chave (ex.: Arrecadação)" style="flex:1"><input type="text" id="ccKGroup" maxlength="30" value="Instalações" list="ccKGroups" style="width:150px" title="Grupo"><datalist id="ccKGroups"></datalist>
            <button type="button" class="cc-rq-btn g" id="ccKAdd" style="background:#16a34a;color:#fff;border-color:#16a34a">+ Juntar</button></div>
           <div id="ccKeys"><div class="cc-gm-n">A carregar…</div></div>
           <div style="font-size:11.5px;color:#6b7280;margin-top:10px">As chaves dos veículos aparecem sozinhas (Estados dos Veículos). Desativar esconde a chave na Mobile sem apagar os pedidos antigos.</div>`, 'Fechar', () => true);
        ov.querySelector('[data-x].cc-rq-btn')?.remove();   /* só um botão: Fechar */
        const refresh = async () => {
          try { await loadKeys(); } catch (e) { ov.querySelector('#ccKeys').innerHTML = '<div class="cc-gm-n">Não foi possível carregar as chaves.</div>'; return; }
          ov.querySelector('#ccKGroups').innerHTML = [...new Set(rqKeys.map(k => k.group_name).concat('Instalações'))].map(g => `<option value="${esc(g)}">`).join('');
          keysTable(ov);
        };
        const run = async fn => { try { await fn(); await refresh(); } catch (e) { popup('popup-danger', esc(e.message || 'Não foi possível gravar.')); } };
        ov.querySelector('#ccKAdd').onclick = () => run(async () => {
          const name = ov.querySelector('#ccKName').value.trim(), group = ov.querySelector('#ccKGroup').value.trim() || 'Instalações';
          if (!name) throw new Error('Escreva o nome da chave.');
          const last = Math.max(0, ...rqKeys.filter(k => k.group_name === group).map(k => k.sort_order || 0));
          await keysApi('', {method: 'POST', body: JSON.stringify({corp_oper_nr: corp(), name, group_name: group, sort_order: last + 1})});
          ov.querySelector('#ccKName').value = '';
          ov.querySelector('#ccKName').focus();
        });
        ov.querySelector('#ccKName').addEventListener('keydown', e => { if (e.key === 'Enter') ov.querySelector('#ccKAdd').click(); });
        ov.querySelector('#ccKeys').addEventListener('click', e => {
          const b = e.target.closest('[data-kact]');
          if (!b) return;
          const k = rqKeys.find(x => String(x.id) === b.closest('[data-k]')?.dataset.k);
          if (!k) return;
          const a = b.dataset.kact;
          if (a === 'tog') run(() => keysApi(`?id=eq.${k.id}`, {method: 'PATCH', body: JSON.stringify({active: b.checked})}));
          else if (a === 'up') {
            const ks = rqKeys.filter(x => x.group_name === k.group_name), i = ks.indexOf(k);
            if (i < 1) return;
            run(async () => {   /* renumera o grupo (1, 2, 3…) com a chave trocada com a de cima */
              [ks[i - 1], ks[i]] = [ks[i], ks[i - 1]];
              await Promise.all(ks.map((x, n) => keysApi(`?id=eq.${x.id}`, {method: 'PATCH', body: JSON.stringify({sort_order: n + 1})})));
            });
          } else if (a === 'edit') {
            const tr = b.closest('tr');
            tr.children[0].innerHTML = `<input type="text" maxlength="40" value="${esc(k.name)}">`;
            tr.children[1].innerHTML = `<input type="text" maxlength="30" value="${esc(k.group_name)}" list="ccKGroups">`;
            tr.children[3].innerHTML = `<button type="button" class="cc-rq-btn g" data-kact="save">Guardar</button>`;
            tr.children[0].querySelector('input').focus();
          } else if (a === 'save') {
            const tr = b.closest('tr'), name = tr.children[0].querySelector('input').value.trim(), group = tr.children[1].querySelector('input').value.trim() || 'Instalações';
            if (!name) return popup('popup-danger', 'Escreva o nome da chave.');
            run(() => keysApi(`?id=eq.${k.id}`, {method: 'PATCH', body: JSON.stringify({name, group_name: group})}));
          }
        });
        refresh();
      }
      $('ccList').addEventListener('click', e => {
        const f = e.target.closest('[data-rqf]');
        if (!f || S.tab !== 'req') return;
        S.reqF = f.dataset.rqf;
        renderList();
      });
      $('ccMain').addEventListener('click', e => {
        if (S.tab === 'req' && e.target.closest('[data-rqkeys]')) return openKeys();
        const b = e.target.closest('[data-rqa]');
        if (!b || S.tab !== 'req') return;
        const q = S.reqs.find(x => String(x.id) === b.closest('[data-rq]')?.dataset.rq);
        if (!q) return;
        const a = b.dataset.rqa;
        if (a === 'deliver') rqDeliver(q);
        else if (a === 'refuse') rqRefuse(q);
        else if (a === 'note') rqNote(q);
        else if (a === 'ret') rqReturn(q, [Number(b.dataset.item)]);
        else if (a === 'retall') rqReturn(q, rqOut(q).map(i => i.id));
      });
      /* pedido novo: popup no canto (como as mensagens do chat) + som; clicar abre o separador Pedidos.
         Tempo real (SQL 140): a base de dados manda o sinal "mudou" para "cb360-pedidos-<corporação>" e o Online volta a ler. */
      const rqSeen = {ready: false, ids: new Set()};
      function rqToast(q) {
        ccToastCss();
        let box = document.getElementById('pa-toasts');
        if (!box) { box = document.createElement('div'); box.id = 'pa-toasts'; document.body.appendChild(box); }
        const MS = 10000, n = short(q.n_int);
        const keys = (q.lines || []).filter(l => l.kind === 'chave').map(l => l.label), qty = (q.lines || []).filter(l => l.kind !== 'chave').map(l => `${l.label}: ${l.qty}`);
        const t = document.createElement('div');
        t.className = 'cc-toast';
        t.title = 'Abrir os Pedidos no Chat Interno';
        t.innerHTML = `<div class="cc-t-av">${esc(n3(n))}</div>
          <div class="cc-t-txt"><b>📋 Pedido · ${esc(n3(n))} ${esc(rqName(q))}</b><span>${esc([keys.length ? 'Chaves: ' + keys.join(', ') : '', qty.join(' · ')].filter(Boolean).join(' · '))}</span><small>Pedidos · ${esc(when(q.created_at))}</small></div>
          <div class="cc-t-x" title="Fechar">✕</div><div class="cc-t-bar" style="animation-duration:${MS}ms"></div>`;
        const ph = S.photos && S.photos.get(n);
        if (ph) photoBlob(ph).then(u => { t.querySelector('.cc-t-av').innerHTML = `<img src="${u}" alt="">`; }).catch(() => {});
        const close = () => { if (t.classList.contains('out')) return; t.classList.add('out'); setTimeout(() => t.remove(), 300); };
        t.addEventListener('click', e => {
          if (!e.target.closest('.cc-t-x')) {
            const b = document.querySelector('.sidebar [data-page="page-central-chat"]');
            if (b && !b.disabled) b.click();
            S.reqF = 'pendente';
            if (S.tab !== 'req') page.querySelector('.cc-tab[data-tab="req"]')?.click(); else renderList();
          }
          close();
        });
        box.appendChild(t);
        while (box.children.length > 4) box.firstElementChild.remove();
        setTimeout(close, MS);
        beep();
      }
      async function rqCheck() {
        if (!corp() || S.allowed === false) return;
        try {
          await loadReqs();
          const fresh = S.reqs.filter(q => q.status === 'pendente' && !rqSeen.ids.has(q.id));
          fresh.forEach(q => rqSeen.ids.add(q.id));
          if (rqSeen.ready) fresh.slice(0, 4).reverse().forEach(rqToast);
          rqSeen.ready = true;
          if (page.classList.contains('active') && S.tab === 'req' && !page.querySelector('.cc-gm-ov')) renderList();
        } catch (e) { console.warn('[PEDIDOS]', e); }
      }
      let rqRT = null;
      setTimeout(() => { rqCheck(); if (window.cb360RT) rqRT = window.cb360RT.on('pedidos', rqCheck); }, 1200);
      /* verificação de segurança a cada 20 s, mesmo com o tempo real ligado (se um sinal se perder, o popup aparece na mesma) */
      setInterval(() => { if (corp() && !document.hidden && S.allowed !== false && !page.querySelector('.cc-gm-ov')) rqCheck(); }, 20000);
      function renderList() {
        setTimeout(() => hydratePhotos($('ccList')), 0);
        const list = $('ccList');
        const q = norm(S.q);
        const unread = S.convs.reduce((a, c) => a + (c.unread || 0), 0) + Object.values(S.gunread).reduce((a, n) => a + (n || 0), 0);
        const u = $('ccUnread');
        u.hidden = !unread; u.textContent = unread;
        if (S.tab === 'req') return renderReq();
        if (S.tab === 'chat' && !S.open) showEmpty();
        else if (S.tab === 'inem' && !S.openInem) showEmptyInem();
        if (S.tab === 'chat') {
          drawFilt();
          if (S.filt && S.filt !== 'unread') return renderFound(list, q);
          const CV = convStore(), only = S.filt === 'unread';
          const isPin = r => CV.pins.includes(r), isArch = r => CV.arch.includes(r);
          const menuBtn = r => `<button type="button" class="cc-it-m" data-cm="${esc(r)}" title="Opções da conversa">${MI('more_vert')}</button>`;
          const pinIco = r => isPin(r) ? `<span class="material-icons cc-pin-ico" title="Fixada">push_pin</span>` : '';
          const hit = x => !q || norm(`${x.n_int} ${x.name}`).includes(q);
          const convs = S.convs.filter(c => hit(c) && (!only || c.unread));
          const have = new Set(S.convs.map(c => short(c.n_int)));
          const extra = only ? [] : S.elems.filter(e => !have.has(short(e.n_int)) && hit(e));
          const gl = S.groups.filter(g => !g.community_id && !g.is_announce && (!q || norm(g.name).includes(q)) && (!only || S.gunread[g.ref]));
          const gRow = (g, sub) => {
            const ty = gTypers(g.ref), un = S.gunread[g.ref] || 0;
            return `
            <div class="cc-it${sub ? ' cc-sub' : ''}${S.open === g.ref ? ' on' : ''}" data-n="${esc(g.ref)}">
              ${avG()}
              <div class="cc-it-b"><div class="cc-it-t"><b>${esc(g.name)}</b>${sub ? '' : pinIco(g.ref)}</div>
                <div class="cc-it-s">${ty ? `<span class="cc-typ">${esc(ty)} a escrever…</span>` : `<span>${g.only_admins_write ? `<i class="cc-tag">${MI('campaign')}Avisos</i> ` : ''}${gMembers(g)} membros</span>`}${un ? `<em class="cc-badge">${un}</em>` : ''}</div></div>
              ${sub ? '' : menuBtn(g.ref)}
            </div>`;
          };
          /* comunidades: a linha da comunidade abre os avisos; por baixo, os grupos (os outros aparecem esbatidos) */
          const cl = (S.comms || []).filter(c => (!q || norm(c.name + ' ' + (c.groups || []).map(x => x.name).join(' ')).includes(q))
                                                && (!only || S.gunread[c.announce_ref] || (c.groups || []).some(x => S.gunread[x.ref])));
          const cBlock = c => {
            const un = S.gunread[c.announce_ref] || 0, gs = c.groups || [];
            return `
            <div class="cc-it cc-com${S.open === c.announce_ref ? ' on' : ''}" data-n="${esc(c.announce_ref)}">
              ${avC()}
              <div class="cc-it-b"><div class="cc-it-t"><b>${esc(c.name)}</b>${pinIco(c.announce_ref)}</div>
                <div class="cc-it-s"><span><i class="cc-tag">${MI('campaign')}Avisos</i> ${gs.length} grupo${gs.length === 1 ? '' : 's'} · ${c.members} membros</span>${un ? `<em class="cc-badge">${un}</em>` : ''}</div></div>
              ${menuBtn(c.announce_ref)}
            </div>` + gs.map(x => {
              const g = S.groups.find(y => y.ref === x.ref);
              return g ? gRow(g, true) : `
            <div class="cc-it cc-sub cc-out" title="A Central não é membro deste grupo">
              ${avG()}
              <div class="cc-it-b"><div class="cc-it-t"><b>${esc(x.name)}</b></div><div class="cc-it-s"><span>${x.members} membros · não é membro</span></div></div>
            </div>`;
            }).join('');
          };
          const cRow = c => `
            <div class="cc-it${S.open === short(c.n_int) ? ' on' : ''}" data-n="${esc(short(c.n_int))}">
              ${av(c.n_int)}
              <div class="cc-it-b"><div class="cc-it-t"><b>${esc(c.name)}</b>${pinIco(short(c.n_int))}<small>${esc(when(c.last_at))}</small></div>
                <div class="cc-it-s">${TY.who.has(short(c.n_int)) ? '<span class="cc-typ">a escrever…</span>' : `<span>${c.last_from_central ? 'Central: ' : ''}${esc(lastText(c))}</span>`}${c.unread ? `<em class="cc-badge">${c.unread}</em>` : ''}</div></div>
              ${menuBtn(short(c.n_int))}
            </div>`;
          /* cada conversa como {ref, html}: as fixadas sobem, as arquivadas saem para "Arquivadas" */
          const items = [
            ...convs.map(c => ({ref: short(c.n_int), sec: '', html: cRow(c)})),
            ...cl.map(c => ({ref: c.announce_ref, sec: 'Comunidades', html: cBlock(c)})),
            ...gl.map(g => ({ref: g.ref, sec: 'Grupos', html: gRow(g)}))];
          const pinned = CV.pins.map(r => items.find(x => x.ref === r)).filter(x => x && !isArch(x.ref));
          const arch = items.filter(x => isArch(x.ref));
          const rest = items.filter(x => !isPin(x.ref) && !isArch(x.ref));
          const archUnread = arch.reduce((a, x) => a + ((S.convs.find(c => short(c.n_int) === x.ref) || {}).unread || S.gunread[x.ref] || 0), 0);
          if (!items.length && !extra.length) {
            list.innerHTML = `<div class="cc-empty">${only ? 'Não há conversas por ler.' : q ? 'Nenhum elemento encontrado.' : 'Ainda não há conversas com a Central.<br>Procure um elemento para começar.'}</div>`;
            return;
          }
          let html = '';
          if (pinned.length) html += `<div class="cc-sep">Fixadas</div>` + pinned.map(x => x.html).join('');
          let sec = null;
          rest.forEach(x => {
            if (x.sec !== sec) { if (x.sec) html += `<div class="cc-sep">${x.sec}</div>`; else if (pinned.length) html += `<div class="cc-sep">Conversas</div>`; sec = x.sec; }
            html += x.html;
          });
          if (extra.length) html += `<div class="cc-sep">${items.length ? 'Outros elementos' : 'Elementos'}</div>` + extra.map(e => `
            <div class="cc-it${S.open === short(e.n_int) ? ' on' : ''}" data-n="${esc(short(e.n_int))}">
              ${av(e.n_int)}
              <div class="cc-it-b"><div class="cc-it-t"><b>${esc(e.name)}</b></div><div class="cc-it-s cc-new"><span>Nova conversa</span></div></div>
            </div>`).join('');
          if (arch.length) {
            html += `<div class="cc-arch-row" data-arch="1">${MI(S.showArch ? 'unarchive' : 'archive')}<span>${S.showArch ? 'Esconder arquivadas' : 'Arquivadas'} (${arch.length})</span>${archUnread ? `<em class="cc-badge">${archUnread}</em>` : ''}</div>`;
            if (S.showArch) html += arch.map(x => x.html).join('');
          }
          list.innerHTML = html;
          return;
        }
        const groups = groupInem(S.inem).filter(g => !q || norm(`${g.payload.codu} ${g.payload.local || ''} ${g.payload.localidade || ''} ${g.payload.situacao || ''} ${g.to.map(t => t.recipient_name + ' ' + t.recipient_nint).join(' ')}`).includes(q));
        if (!groups.length) {
          list.innerHTML = `<div class="cc-empty">${q ? 'Nenhuma saída encontrada.' : 'Sem saídas INEM neste período.'}</div>`;
          return;
        }
        list.innerHTML = groups.map(g => {
          const read = g.to.filter(t => t.read_at).length, n = g.to.length, ack = g.to.filter(t => t.ack_at).length;
          const cls = read === n ? 'all' : read ? 'part' : 'none';
          const p = g.payload;
          return `
            <div class="cc-it${S.openInem === g.key ? ' on' : ''}" data-g="${esc(g.key)}">
              <div class="cc-av" style="background:#fdecea;color:#c62828">🚨</div>
              <div class="cc-it-b"><div class="cc-it-t"><b>${esc(p.tipo || 'INEM')}${p.codu ? ' · ' + esc(p.codu) : ''}${p.teste ? ' · TESTE' : ''}</b><small>${esc(when(g.created_at))}</small></div>
                <div class="cc-it-s"><span>${esc([p.localidade || String(p.local || '').split(' - ').pop(), p.prioridade ? 'P' + String(p.prioridade).replace(/^P/, '') : ''].filter(Boolean).join(' · '))}</span>
                  <em class="cc-reads ${cls}" title="Leram">${read === n ? '✓✓' : '✓'} ${read} de ${n}</em>${ack ? `<em class="cc-ack" title="Confirmaram a receção (Recebido)">${MI('verified')}${ack}/${n}</em>` : ''}</div></div>
            </div>
          `;
        }).join('');
      }
      function inemCard(m) {
        const p = m.payload || {};
        const tri = String(p.prioridade || '').toUpperCase();
        const rows = [['Nr. CODU', p.codu], ['Hora Alerta', p.hora], ['Local', p.local || p.localidade], ['Ponto Ref.', p.ref], ['Vítima', p.vitima], ['Situação', p.situacao]]
          .filter(([, v]) => v).map(([l, v]) => `<div class="cc-inem-r"><span>${l}</span><div>${esc(v)}</div></div>`).join('');
        const triRow = tri ? `<div class="cc-inem-r"><span>Triagem</span><div><b style="color:${TRIAGE_TXT[tri] || '#2c3e50'}">PRIORIDADE ${esc(tri.replace(/^P/, ''))}</b><span class="cc-dots">${(TRIAGE[tri] || []).map(c => `<i style="background:${c}"></i>`).join('')}</span></div></div>` : '';
        const obs = p.obs ? `<div class="cc-inem-r"><span>Observações</span><div>${esc(p.obs)}</div></div>` : '';
        const gps = safeUrl(p.gps) ? `<div class="cc-inem-r"><span>GPS</span><div><a href="${esc(safeUrl(p.gps))}" target="_blank" rel="noopener">Abrir no mapa</a></div></div>` : '';
        if (!rows && !triRow) return esc(m.message || '');
        const anon = p.anonimizado ? '<div class="cc-anon">Saída anonimizada ao fim de 30 dias (RGPD): sem morada, vítima nem situação.</div>' : '';
        return `<div class="cc-inem-h">🚨 ${p.tipo === 'INEM-Reserva' ? 'SERVIÇO INEM-RESERVA' : 'SERVIÇO INEM'}${p.teste ? '<i class="t">TESTE</i>' : ''}</div>${rows}${triRow}${obs}${gps}${anon}`;
      }
      const PUB = '/storage/v1/object/public/cb_files/';
      const fileCache = new Map();
      const pathOf = u => { const s = String(u || ''), i = s.indexOf(PUB); return i < 0 ? null : s.slice(i + PUB.length).split('?')[0]; };
      function blobOf(path) {
        if (fileCache.has(path)) return fileCache.get(path);
        const p = (async () => {
          const r = await fetch(`${SUPABASE_URL}/storage/v1/object/authenticated/cb_files/${path.split('/').map(encodeURIComponent).join('/')}`, {headers: getSupabaseHeaders()});
          if (!r.ok) throw new Error('HTTP ' + r.status);
          const b = await r.blob();
          const ok = /^(image\/(png|jpe?g|gif|webp|bmp)|audio\/|video\/|application\/pdf)/i.test(b.type);
          return URL.createObjectURL(ok ? b : new Blob([b], {type: 'application/octet-stream'}));
        })();
        fileCache.set(path, p);
        p.catch(() => fileCache.delete(path));
        return p;
      }
      function hydrate(root) {
        root.querySelectorAll('[data-ccf]').forEach(el => {
          const path = pathOf(el.dataset.ccf);
          if (!path) return;
          blobOf(path).then(u => {
            if (el.tagName === 'A') el.href = u;
            else { el.src = u; if (el.tagName === 'AUDIO' || el.tagName === 'VIDEO') { try { el.load(); } catch (_) {} } }
          }).catch(e => { console.warn('[CHAT INTERNO] anexo:', path, e); el.classList.add('cc-broken'); });
        });
      }
      const REACTS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
      const MI = n => `<span class="material-icons">${n}</span>`;
      const SEND_ICO = MI('send');
      const MAX_FILE = 20 * 1024 * 1024;
      function body(m) {
        if (m.deleted) return 'Mensagem apagada';
        const f = esc(m.file_url || ''), cap = m.message && !/^(Enviou uma foto|Enviou um áudio|Ficheiro: |Documento PDF: )/.test(m.message) ? `<div class="cc-cap">${hl(esc(m.message))}</div>` : '';
        switch (m.message_type) {
          case 'inem': return inemCard(m);
          case 'image': return m.file_url ? `<a data-ccf="${f}" href="#" target="_blank" rel="noopener"><img data-ccf="${f}" alt="Foto"></a>${cap}` : '📷 Foto';
          case 'audio': {
            if (!m.file_url) return '🎤 Áudio';
            const bars = waveBars(m.id), who = m.from_central ? '9999' : (m.sender_nint || S.open);
            return `<div class="cc-aud"><button type="button" class="cc-aplay" data-aplay="1" title="Ouvir">${MI('play_arrow')}</button>
              <div class="cc-aw-col"><div class="cc-aw" data-aseek="1"><div class="cc-aw-bars">${bars}</div><div class="cc-aw-play"><div class="cc-aw-bars">${bars}</div></div><span class="cc-aw-dot"></span></div>
              <div class="cc-aw-i"><span class="cc-atime">0:00</span><button type="button" class="cc-speed" data-speed="1" title="Velocidade">1x</button></div></div>
              <div class="cc-aw-av">${pollAv(who)}<span class="material-icons cc-aw-mic">mic</span></div><audio preload="metadata" data-ccf="${f}"></audio></div>`;
          }
          case 'poll': return `<div class="cc-poll" data-poll="${m.id}">${pollHTML(m)}</div>`;
          case 'file':
            if (m.file_url && /\.(mp4|m4v|mov|webm|3gp|3gpp|mkv)$/i.test(m.file_name || '')) return `<video controls preload="metadata" data-ccf="${f}"></video>${cap}`;
            return m.file_url ? `${m.preview_url ? `<img data-ccf="${esc(m.preview_url)}" alt="" class="cc-prev">` : ''}<a class="cc-file" data-ccf="${f}" href="#" target="_blank" rel="noopener" download="${esc(m.file_name || 'ficheiro')}">📎 ${hl(esc(m.file_name || 'Ficheiro'))}</a>${cap}` : '📎 Ficheiro';
          case 'location': return locHTML(m.payload);
          case 'loc_req': return `<span class="cc-locreq">${MI('my_location')}Pedido de localização enviado</span>`;
          case 'image_once': return `<span class="cc-locreq">${MI('looks_one')}Foto · ver uma vez (abre-se só na Mobile)</span>`;
          case 'contact': {   /* contacto partilhado na Mobile: elemento da corporação ou outro número */
            const p = m.payload || {}, nm = String(p.name || 'Contacto'), tel = String(p.phone || '').replace(/[^\d+]/g, '');
            const ini = nm.replace(/^[A-ZÀ-Ü0-9ª.º]{1,5}\s+-\s+/, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
            const sub = p.kind === 'member' ? `Elemento da corporação · ID ${esc(p.n_int || '')}` : (tel ? `<a href="tel:${esc(tel)}">${esc(p.phone)}</a>` : '');
            return `<div class="cc-ct"><div class="cc-ct-av">${esc(ini)}</div><div><b>${esc(nm)}</b><small>${sub}</small></div></div>`;
          }
          default: return fmtText(linkify(hl(mentions(esc(m.message || '')))));
        }
      }
      /* ===== ÁUDIO (balão como na Mobile) ===== */
      function waveBars(seed) {   /* alturas fixas por mensagem */
        let h = 0;
        for (const c of 'audio-' + String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
        let out = '';
        for (let i = 0; i < 32; i++) { h = (h * 1103515245 + 12345) >>> 0; out += `<i style="height:${25 + ((h >>> 16) % 76)}%"></i>`; }
        return out;
      }
      const audFmt = t => `${Math.floor(t / 60)}:${pad(Math.floor(t % 60))}`;
      /* áudios webm gravados no telemóvel chegam sem duração: obriga o browser a calculá-la */
      function audFixDuration(a) {
        return new Promise(res => {
          if (isFinite(a.duration) && a.duration > 0) return res();
          if (a.readyState < 1) { a.addEventListener('loadedmetadata', () => audFixDuration(a).then(res), {once: true}); return; }
          const end = () => { clearTimeout(t); a.removeEventListener('durationchange', chk); try { a.currentTime = 0; } catch (_) {} res(); };
          const chk = () => { if (isFinite(a.duration)) end(); };
          const t = setTimeout(end, 4000);
          a.addEventListener('durationchange', chk);
          a.currentTime = 1e101;
        });
      }
      function audDraw(a) {
        const w = a.closest('.cc-aud');
        if (!w) return;
        const d = isFinite(a.duration) ? a.duration : 0, p = d ? Math.min(a.currentTime / d * 100, 100) : 0;
        w.querySelector('.cc-aw-play').style.width = p + '%';
        w.querySelector('.cc-aw').style.setProperty('--p', p + '%');
        w.querySelector('.cc-atime').textContent = audFmt(a.paused && !a.currentTime ? d : a.currentTime);
        w.querySelector('.cc-aplay').innerHTML = MI(a.paused ? 'play_arrow' : 'pause');
      }
      async function audToggle(btn) {
        const a = btn.closest('.cc-aud')?.querySelector('audio');
        if (!a) return;
        if (!a.src) return popup('popup-info', 'O áudio ainda está a carregar.');
        if (a.paused) {
          page.querySelectorAll('.cc-aud audio').forEach(x => { if (x !== a && !x.paused) x.pause(); });
          if (!isFinite(a.duration)) await audFixDuration(a);
          a.play().catch(e => console.warn('[CHAT INTERNO] áudio:', e));
        } else a.pause();
      }
      async function audSeek(e, box) {
        const a = box.closest('.cc-aud')?.querySelector('audio');
        if (!a || !a.src) return;
        const r = box.getBoundingClientRect(), x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
        if (!isFinite(a.duration)) await audFixDuration(a);
        if (isFinite(a.duration)) { a.currentTime = x * a.duration; audDraw(a); }
      }
      /* links clicáveis; o primeiro ganha pré-visualização (preenchida depois por lpHydrate) */
      const LP_API = 'https://cb-360-app.vercel.app/api/linkPreview';
      function fmtText(html) {
        /* formatação como no WhatsApp: *negrito*, _itálico_, ~riscado~ e ```monoespaçado```; não mexe dentro de ligações nem de etiquetas */
        let inA = 0;
        return String(html).split(/(<[^>]+>)/).map(part => {
          if (part.charAt(0) === '<') {
            if (/^<a[\s>]/i.test(part)) inA++;
            else if (/^<\/a>/i.test(part)) inA = Math.max(0, inA - 1);
            return part;
          }
          if (inA || !part) return part;
          return part
            .replace(/```([^`]+?)```/g, '<code class="fmt-code">$1</code>')
            .replace(/(^|[\s(])\*(?=\S)([^*\n]*?\S)\*(?=$|[\s.,;:!?)])/g, '$1<b>$2</b>')
            .replace(/(^|[\s(])_(?=\S)([^_\n]*?\S)_(?=$|[\s.,;:!?)])/g, '$1<i>$2</i>')
            .replace(/(^|[\s(])~(?=\S)([^~\n]*?\S)~(?=$|[\s.,;:!?)])/g, '$1<s>$2</s>');
        }).join('');
      }
      function linkify(html) {
        let first = '';
        const out = html.replace(/(<[^>]*>)|\bhttps?:\/\/[^\s<]+[^\s<.,;:!?)\]'"]/gi, (all, tag) => {
          if (tag) return tag;
          if (!first) first = all.replace(/&amp;/g, '&');
          return `<a class="cc-link" href="${all}" target="_blank" rel="noopener">${all}</a>`;
        });
        return first ? out + `<a class="cc-lp" data-lp="${esc(first)}" href="${esc(first)}" target="_blank" rel="noopener"></a>` : out;
      }
      const lpPending = {};
      function lpHydrate(root) {
        root.querySelectorAll('a.cc-lp[data-lp]:empty').forEach(async a => {
          const url = a.dataset.lp, key = 'cb360.lp.' + url;
          const draw = d => {
            if (!d || !(d.title || d.description)) return a.remove();
            a.innerHTML = (d.image ? `<img src="${esc(d.image)}" alt="" loading="lazy" onerror="this.remove()">` : '')
              + `<div>${d.title ? `<b>${esc(d.title)}</b>` : ''}${d.description ? `<span>${esc(d.description)}</span>` : ''}<small>${esc(d.site || '')}</small></div>`;
          };
          try { const c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < 7 * 864e5) return draw(c.d); } catch {}
          const tk = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
          lpPending[url] = lpPending[url] || fetch(LP_API, {method: 'POST', headers: {'Content-Type': 'application/json', Authorization: `Bearer ${tk}`}, body: JSON.stringify({url})})
            .then(r => r.ok ? r.json() : null).catch(() => null);
          const d = await lpPending[url];
          try { localStorage.setItem(key, JSON.stringify({t: Date.now(), d})); } catch {}
          draw(d);
        });
      }
      /* mapa da localização: até 4 quadrados do OpenStreetMap à volta do ponto (zoom 16) */
      function locHTML(p) {
        const lat = Number(p && p.lat), lng = Number(p && p.lng);
        if (!isFinite(lat) || !isFinite(lng)) return '📍 Localização';
        const z = 16, n = 2 ** z, W = 260, H = 140;
        const X = (lng + 180) / 360 * n * 256;
        const Y = (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n * 256;
        const L = X - W / 2, T = Y - H / 2;
        let tiles = '';
        for (let tx = Math.floor(L / 256); tx <= Math.floor((L + W - 1) / 256); tx++)
          for (let ty = Math.floor(T / 256); ty <= Math.floor((T + H - 1) / 256); ty++)
            tiles += `<img src="https://tile.openstreetmap.org/${z}/${tx}/${ty}.png" alt="" loading="lazy" style="left:${Math.round(tx * 256 - L)}px;top:${Math.round(ty * 256 - T)}px">`;
        const url = `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
        const acc = isFinite(Number(p.acc)) && Number(p.acc) > 0 ? ` · ± ${Math.round(Number(p.acc))} m` : '';
        return `<div class="cc-loc"><a class="cc-loc-map" href="${url}" target="_blank" rel="noopener">${tiles}<span class="material-icons cc-loc-pin">location_on</span><span class="cc-loc-osm">© OpenStreetMap</span></a>
          <div class="cc-loc-i"><span>📍 ${lat.toFixed(5)}, ${lng.toFixed(5)}${acc}</span><a href="${url}" target="_blank" rel="noopener">Abrir no mapa</a></div></div>`;
      }
      /* info da mensagem (SQL 116): quem leu e a que horas / quem ainda não leu */
      async function openMsgInfo(m) {
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.innerHTML = `<div class="cc-gm"><div class="cc-gm-h"><b>Info da mensagem</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div><div class="cc-gm-b" style="overflow-y:auto"><div class="cc-gm-n">A carregar…</div></div></div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) ov.remove(); });
        const b = ov.querySelector('.cc-gm-b');
        try {
          const rows = await rpc('cb360_chat_msg_readers', {p_id: Number(m.id), p_as_central: true}) || [];
          const it = r => `<div class="cc-mi-it">${pollAv(r.n_int)}<span>${esc(r.name || r.n_int)}</span>${r.read_at ? `<small>${esc(when(r.read_at))}</small>` : ''}</div>`;
          const lidas = rows.filter(r => r.read_at), nao = rows.filter(r => !r.read_at);
          b.innerHTML = `<div class="cc-mi-sec read">${MI('done_all')}Lida por ${lidas.length}</div>` + (lidas.length ? lidas.map(it).join('') : '<div class="cc-gm-n">Ainda ninguém leu.</div>')
            + (nao.length ? `<div class="cc-mi-sec">${MI('done')}Por ler · ${nao.length}</div>` + nao.map(it).join('') : '');
          hydratePhotos(ov);
        } catch (e) { console.error('[CHAT INTERNO] info:', e); b.innerHTML = '<div class="cc-gm-n">Não foi possível obter a informação.</div>'; }
      }
      /* pedir a localização a um elemento (SQL 116): mensagem + notificação; a Mobile mostra o botão "Enviar a minha localização" */
      async function askLocation(n) {
        try {
          await rpc('cb360_chat_central_loc_request', {p_nint: n});
          push(n, '📍 A Central pede a sua localização');
          S.lastSig = ''; openChat(n, true);
        } catch (e) { console.error('[CHAT INTERNO] pedir localização:', e); popup('popup-danger', 'Não foi possível pedir a localização.'); }
      }
      /* @menções: o nome a azul (nomes dos elementos da corporação) */
      function mentions(html) {
        if (!html || html.indexOf('@') < 0) return html;
        const names = S.elems.map(e => esc(e.name)).filter(Boolean).sort((a, b) => b.length - a.length);
        if (!names.length) return html;
        const rx = new RegExp(`@(${names.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\wÀ-ÿ])`, 'g');
        return html.replace(rx, (a, nm) => `<span class="cc-ment">@${nm}</span>`);
      }
      /* sondagens (SQL 109/110): a Central vota como «Central»; fotos de quem votou e "Ver votos" (como na Mobile) */
      function pollTally(m) {
        const p = m.payload || {}, opts = Array.isArray(p.options) ? p.options : [], votes = p.votes || {};
        const byOpt = opts.map((_, i) => Object.keys(votes).filter(k => Array.isArray(votes[k]) && votes[k].includes(i)));
        const voters = Object.keys(votes).filter(k => (votes[k] || []).length).length;
        return {p, opts, votes, byOpt, voters};
      }
      const pollAv = k => short(k) === '9999' ? `<div class="cc-av cen" title="Central">C</div>` : av(k).replace('<div class="cc-av"', `<div class="cc-av" title="${esc(elemName(k))}"`);
      function pollHTML(m) {
        const {p, opts, votes, byOpt, voters} = pollTally(m);
        const mine = new Set(votes['9999'] || []);
        return `<div class="cc-poll-q">${MI('poll')}<span>${esc(p.question || m.message || 'Sondagem')}</span></div>
          <div class="cc-poll-s">${p.multi ? 'Escolha uma ou mais opções' : 'Escolha uma opção'}</div>
          ${opts.map((o, i) => `<button type="button" class="cc-popt${mine.has(i) ? ' mine' : ''}" data-vote="${m.id}" data-opt="${i}">
            <div class="pr">${MI(mine.has(i) ? (p.multi ? 'check_box' : 'check_circle') : (p.multi ? 'check_box_outline_blank' : 'radio_button_unchecked'))}
            <span class="pt">${esc(o)}</span><span class="cc-pavs">${byOpt[i].slice(-3).reverse().map(pollAv).join('')}</span><span class="pc">${byOpt[i].length}</span></div>
            <div class="cc-ptrack"><i style="width:${voters ? Math.round(byOpt[i].length / voters * 100) : 0}%"></i></div></button>`).join('')}
          <div class="cc-poll-foot">${voters ? `<button type="button" class="cc-poll-see" data-pollsee="${m.id}">Ver votos</button>` : '<span class="cc-poll-t">Ainda ninguém votou</span>'}</div>`;
      }
      function openPollVotes(id) {
        const m = S.msgs.find(x => String(x.id) === String(id));
        if (!m) return;
        const {p, opts, byOpt, voters} = pollTally(m);
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.dataset.pollv = String(id);
        ov.innerHTML = `
          <div class="cc-gm">
            <div class="cc-gm-h"><b>${esc(p.question || m.message || 'Sondagem')}</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
            <div class="cc-gm-b" style="overflow-y:auto">
              ${opts.map((o, i) => `<div class="cc-pv-opt"><span>${esc(o)}</span><small>${byOpt[i].length} ${byOpt[i].length === 1 ? 'voto' : 'votos'}</small></div>`
                + (byOpt[i].length ? byOpt[i].map(k => `<div class="cc-pv-it">${pollAv(k)}<span>${esc(short(k) === '9999' ? 'Central' : elemName(k))}</span></div>`).join('')
                                   : '<div class="cc-pv-none">Sem votos</div>')).join('')}
              <div class="cc-gm-n" style="text-align:center;margin-top:6px">${voters} ${voters === 1 ? 'pessoa votou' : 'pessoas votaram'}</div>
            </div>
          </div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        hydratePhotos(ov);
        ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) ov.remove(); });
      }
      function reactionsHTML(m) {
        if (m.deleted) return '';
        const r = m.reactions || {}, g = {};
        Object.entries(r).forEach(([who, e]) => {(g[e] = g[e] || []).push(who);});
        const keys = Object.keys(g);
        if (!keys.length) return '';
        return `<div class="cc-reacts">${keys.map(e => `<button type="button" class="cc-react${g[e].includes('9999') ? ' mine' : ''}" data-react="${esc(e)}" data-id="${m.id}" title="${g[e].map(x => x === '9999' ? 'Central' : 'Nº ' + x).join(', ')}">${esc(e)}${g[e].length > 1 ? `<small>${g[e].length}</small>` : ''}</button>`).join('')}</div>`;
      }
      const myNint = () => String(sessionStorage.getItem('currentNInt') || '').replace(/^0+/, '');
      function renderChat(keepScroll) {
        const main = $('ccMain');
        const n = S.open;
        const grp = isG(n) ? gOf(n) : null;
        const c = grp ? {name: grp.name} : (S.convs.find(x => short(x.n_int) === n) || S.elems.find(x => short(x.n_int) === n) || {name: n});
        let box = $('ccMsgs');
        const atBottom = box ? box.scrollHeight - box.scrollTop - box.clientHeight < 60 : true;
        if (!box || main.dataset.view !== `chat:${n}`) {
          main.dataset.view = `chat:${n}`;
          S.reply = null; S.edit = null; S.files = []; S.find = null; QR.slash = false; stopRec(true);
          main.innerHTML = `
            <div class="cc-head">${grp ? (grp.is_announce ? avC() : avG()) : av(n)}<div><b>${esc(c.name)}</b>${grp ? `<br><small>${grp.is_announce ? `<i class="cc-tag">${MI('diversity_3')}Comunidade · avisos</i> só os administradores escrevem · ` : grp.only_admins_write ? `<i class="cc-tag">${MI('campaign')}Grupo de avisos</i> só os administradores escrevem · ` : ''}${grp.community_id && !grp.is_announce && comById(grp.community_id) ? `comunidade ${esc(comById(grp.community_id).name)} · ` : ''}${gMembers(grp)} membros · ${(grp.admins || []).length} admin. · as mensagens saem como «Central»</small>` : `<br><small id="ccSeen">${esc(seenText(n))}</small>`}</div>
              <div class="cc-head-acts">${grp ? '' : `<button type="button" class="cc-ico" id="ccLocBtn" title="Pedir a localização a ${esc(c.name)}">${MI('my_location')}</button>`}<button type="button" class="cc-ico" id="ccFindBtn" title="Procurar na conversa (Ctrl+F)">${MI('search')}</button>
              ${grp && grp.is_announce ? (comOf(n)?.can_manage ? `<button type="button" class="cc-btn sec cc-head-act" data-editcom="${esc(comOf(n).id)}">${MI('diversity_3')}Editar comunidade</button>` : '')
                : grp && grp.can_manage ? `<button type="button" class="cc-btn sec cc-head-act" data-editgrp="${esc(n)}">${MI('group')}Editar grupo</button>` : ''}</div></div>
            <div class="cc-find" id="ccFind" hidden>
              <input type="search" id="ccFindQ" placeholder="Procurar nesta conversa (texto, ficheiros, saídas INEM)" autocomplete="off">
              <span class="cc-find-n" id="ccFindN"></span>
              <button type="button" id="ccFindUp" title="Anterior (mais antiga) · Enter">${MI('keyboard_arrow_up')}</button>
              <button type="button" id="ccFindDn" title="Seguinte (mais recente) · Shift+Enter">${MI('keyboard_arrow_down')}</button>
              <button type="button" id="ccFindX" title="Fechar (Esc)">${MI('close')}</button>
            </div>
            <div class="cc-pin" id="ccPin" hidden></div>
            <div class="cc-msgs" id="ccMsgs"></div>
            <div class="cc-drop" id="ccDrop" hidden>Largue aqui para anexar</div>
            <div class="cc-mb" id="ccMb" hidden></div>
            <div class="cc-replybar" id="ccReplyBar" hidden></div>
            <div class="cc-editbar" id="ccEditBar" hidden></div>
            <div class="cc-files" id="ccFiles" hidden></div>
            <div class="cc-qr" id="ccQr" hidden></div>
            <div class="cc-comp" id="ccComp">
              <textarea id="ccText" maxlength="4000" placeholder="Escrever como Central… (/ para respostas rápidas)"></textarea>
              <button type="button" class="cc-ico" id="ccQuick" title="Respostas rápidas"><span class="material-icons">bolt</span></button>
              <button type="button" class="cc-ico" id="ccPollBtn" title="Nova sondagem"><span class="material-icons">poll</span></button>
              <input type="file" id="ccFileIn" multiple hidden accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx,.txt,.csv">
              <button type="button" class="cc-ico" id="ccAttach" title="Anexar fotos ou ficheiros"><span class="material-icons">attach_file</span></button>
              <button type="button" class="cc-ico" id="ccMic" title="Gravar áudio"><span class="material-icons">mic</span></button>
              <button type="button" class="cc-btn" id="ccSend">${SEND_ICO}Enviar</button>
            </div>
            <div class="cc-rec" id="ccRec" hidden><span class="cc-rec-dot"></span><b id="ccRecT">0:00</b> a gravar…
              <button type="button" class="cc-btn sec" id="ccRecX">Cancelar</button><button type="button" class="cc-btn" id="ccRecOk">Enviar áudio</button></div>
            `;
          box = $('ccMsgs');
          hydratePhotos(main);
          const ta = $('ccText');
          ta.addEventListener('keydown', e => {
            if (mbKey(e)) return;
            if (qrKey(e)) return;
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } if (e.key === 'Escape') { if (S.edit) setEdit(null); else setReply(null); }
          });
          ta.addEventListener('input', () => { growText(); typingInput(); qrFromText(); });
          $('ccQuick').addEventListener('click', () => qrOpen($('ccQr').hidden ? '' : null));
          $('ccPollBtn').addEventListener('click', () => openPollEditor());
          ta.addEventListener('input', () => mbShow());
          ta.addEventListener('blur', () => setTimeout(mbHide, 150));
          $('ccPin').addEventListener('click', e => {
            if (e.target.closest('[data-unpin]')) return S.pinned && pinMsg(S.pinned.id, false);
            const el = S.pinned && $('ccm-' + S.pinned.id);
            if (el) { el.scrollIntoView({block: 'center', behavior: 'smooth'}); el.classList.add('cc-flash'); setTimeout(() => el.classList.remove('cc-flash'), 1200); }
            else if (S.hasMore) gotoMsg(S.pinned.id);
            else popup('popup-info', 'Não foi possível encontrar a mensagem fixada.');
          });
          ta.addEventListener('paste', e => {
            const fs = [...(e.clipboardData?.files || [])];
            if (fs.length) { e.preventDefault(); addFiles(fs); }
          });
          $('ccSend').addEventListener('click', send);
          $('ccFindBtn').addEventListener('click', () => findOpen(!S.find));
          $('ccLocBtn')?.addEventListener('click', () => askLocation(n));
          $('ccFindX').addEventListener('click', () => findOpen(false));
          $('ccFindUp').addEventListener('click', () => findGo(-1));
          $('ccFindDn').addEventListener('click', () => findGo(1));
          $('ccFindQ').addEventListener('input', () => findRun());
          $('ccFindQ').addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); findGo(e.shiftKey ? 1 : -1); }
            if (e.key === 'Escape') { e.preventDefault(); findOpen(false); }
          });
          $('ccAttach').addEventListener('click', () => $('ccFileIn').click());
          $('ccFileIn').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
          $('ccMic').addEventListener('click', startRec);
          $('ccRecX').addEventListener('click', () => stopRec(true));
          $('ccRecOk').addEventListener('click', () => stopRec(false));
          const zone = main, drop = $('ccDrop');
          let depth = 0;
          zone.addEventListener('dragenter', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { depth++; drop.hidden = false; e.preventDefault(); } });
          zone.addEventListener('dragover', e => { if (!drop.hidden) e.preventDefault(); });
          zone.addEventListener('dragleave', () => { if (--depth <= 0) { depth = 0; drop.hidden = true; } });
          zone.addEventListener('drop', e => { if (drop.hidden) return; e.preventDefault(); depth = 0; drop.hidden = true; addFiles([...(e.dataTransfer?.files || [])]); });
          box.addEventListener('click', onMsgClick);
          /* eventos dos áudios (não sobem na página: apanhados na fase de captura) */
          ['timeupdate', 'play', 'pause', 'ended', 'loadedmetadata'].forEach(ev => box.addEventListener(ev, e => {
            const a = e.target;
            if (!(a instanceof HTMLAudioElement) || !a.closest('.cc-aud')) return;
            if (ev === 'loadedmetadata' && !a.dataset.meta) { a.dataset.meta = '1'; audFixDuration(a).then(() => audDraw(a)); return; }
            if (ev === 'ended') { a.currentTime = 0; }
            audDraw(a);
          }, true));
        }
        let lastDay = '';
        const me205 = myNint();
        box.innerHTML = (S.hasMore && S.msgs.length ? `<button type="button" class="cc-older" data-older="1">${MI('history')}Carregar mensagens anteriores</button>` : '') + (S.msgs.length ? S.msgs.map(m => {
          const d = dayLabel(m.created_at);
          const sep = d !== lastDay ? `<div class="cc-day">${esc(d)}</div>` : '';
          lastDay = d;
          const me = m.from_central;
          /* grupo: lida quando todos os outros membros leram */
          const others = grp ? Math.max((m.members || gMembers(grp)) - 1, 0) : 0;
          const isRead = grp ? (others > 0 && (m.reads || 0) >= others) : !!m.read_at;
          const tickTitle = grp ? `Lida por ${m.reads || 0} de ${others}` : (m.read_at ? 'Lida às ' + esc(when(m.read_at)) : 'Enviada');
          const ackd = m.message_type === 'inem' && m.ack_at ? `<span class="cc-ackd" title="Confirmou a receção (botão Recebido na Mobile)">${MI('verified')}Recebido ${esc(lisbon(new Date(m.ack_at)).hm)}</span>` : '';
          const star = m.starred && !m.deleted ? `<span class="material-icons cc-star" title="Com estrela">star</span>` : '';
          const edt = m.edited_at && !m.deleted ? `<span class="cc-edt" title="Editada às ${esc(lisbon(new Date(m.edited_at)).hm)}">editada</span>` : '';
          const meta = me
            ? `${ackd}${star}<span class="cc-by">${esc(m.sent_by_name || (m.sent_by_nint ? 'Nº ' + m.sent_by_nint : 'Central'))}</span><span>${esc(lisbon(new Date(m.created_at)).hm)}</span><span class="material-icons cc-tick${isRead ? ' read' : ''}" title="${tickTitle}">${isRead || (grp && (m.reads || 0) > 0) ? 'done_all' : 'done'}</span>${edt}`
            : `${star}<span>${esc(lisbon(new Date(m.created_at)).hm)}</span>${edt}`;
          const from = grp && !me ? `<div class="cc-from">${esc(m.sender_name || ('Nº ' + (m.sender_nint || '')))}</div>` : '';
          const quote = m.reply_to_id ? `<div class="cc-quote" data-goto="${m.reply_to_id}"><b>${esc(m.reply_from_central ? 'Central' : (m.reply_name || 'Elemento'))}</b><span>${esc(m.reply_text || '')}</span></div>` : '';
          const canDel = me && !m.deleted && m.message_type !== 'inem' && String(m.sent_by_nint || '').replace(/^0+/, '') === me205;
          const acts = m.deleted || String(m.id).startsWith('tmp') ? '' : `<div class="cc-acts">
              <button type="button" data-act="reply" data-id="${m.id}" title="Responder">${MI('reply')}</button>
              <button type="button" data-act="react" data-id="${m.id}" title="Reagir">${MI('add_reaction')}</button>
              <button type="button" data-act="pin" data-id="${m.id}" title="${String(S.pinned?.id) === String(m.id) ? 'Desafixar' : 'Fixar no topo'}">${MI('push_pin')}</button>
              ${m.message_type !== 'inem' ? `<button type="button" data-act="fwd" data-id="${m.id}" title="Reencaminhar">${MI('forward')}</button>` : ''}
              <button type="button" data-act="star" data-id="${m.id}" class="${m.starred ? 'on' : ''}" title="${m.starred ? 'Tirar a estrela' : 'Marcar com estrela'}">${MI(m.starred ? 'star' : 'star_border')}</button>
              ${canDel && (!m.message_type || m.message_type === 'text') ? `<button type="button" data-act="edit" data-id="${m.id}" title="Editar">${MI('edit')}</button>` : ''}
              ${me ? `<button type="button" data-act="info" data-id="${m.id}" title="Info da mensagem (quem leu)">${MI('info')}</button>` : ''}
              ${canDel ? `<button type="button" data-act="del" data-id="${m.id}" title="Apagar">${MI('delete')}</button>` : ''}</div>`;
          return `${sep}<div class="cc-row${me ? ' me' : ''}${String(S.pinned?.id) === String(m.id) ? ' cc-pinned' : ''}" id="ccm-${m.id}"><div class="cc-m${me ? ' me' : ''}${m.message_type === 'inem' && !m.deleted && m.payload && typeof m.payload === 'object' ? ' cc-inem' : ''}${m.deleted ? ' del' : ''}">${from}${m.is_forwarded && !m.deleted ? `<div class="cc-fwd">${MI('forward')}Reencaminhada</div>` : ''}${quote}${body(m)}<div class="cc-meta">${meta}</div>${reactionsHTML(m)}</div>${acts}</div>`;
        }).join('') : `
          <div class="cc-est">
            ${grp ? avG('big') : av(n, 'big')}
            <p class="cc-est-t">${grp ? `Ainda não há mensagens no grupo ${esc(c.name)}` : `Ainda não há mensagens com ${esc(c.name)}`}</p>
            <p class="cc-est-s">${grp ? 'A mensagem chega a todos os membros como «Central», com notificação no telemóvel.' : 'A primeira mensagem chega-lhe como «Central», com notificação no telemóvel.'}</p>
            <div class="cc-est-f">
              <span>${MI('attach_file')}Fotos e ficheiros (também arrastar)</span>
              <span>${MI('mic')}Áudio</span>
              <span><kbd>Ctrl</kbd> + <kbd>Enter</kbd> envia</span>
            </div>
          </div>`);
        hydrate(box);
        lpHydrate(box);
        hydratePhotos(box);
        typingBubble();
        if (!keepScroll || atBottom) box.scrollTop = box.scrollHeight;
        findMark(false);
      }
      /* ===== PROCURAR NA CONVERSA (últimas 200 mensagens carregadas) ===== */
      function findText(m) {
        if (m.deleted) return '';
        const p = m.payload || {};
        const cap = m.message && !/^(Enviou uma foto|Enviou um áudio|Ficheiro: |Documento PDF: )/.test(m.message) ? m.message : '';
        return [m.message_type === 'text' || !m.message_type ? m.message : cap, m.file_name,
                m.message_type === 'inem' ? [p.codu, p.local, p.ponto_ref, p.vitima, p.situacao, p.obs, p.tipo].join(' ') : ''].filter(Boolean).join(' ');
      }
      function hl(html) {   /* destaca o termo procurado num texto já escapado */
        const q = S.find && S.find.q;
        if (!q) return html;
        const rx = new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        return html.replace(/(<[^>]*>)|([^<]+)/g, (all, tag, txt) => tag || txt.replace(rx, x => `<mark>${x}</mark>`));
      }
      function findOpen(on) {
        const bar = $('ccFind');
        if (!bar) return;
        bar.hidden = !on;
        $('ccFindBtn')?.classList.toggle('on', !!on);
        if (on) { S.find = S.find || {q: '', hits: [], i: -1}; $('ccFindQ').focus(); $('ccFindQ').select(); }
        else { const had = S.find && S.find.q; S.find = null; $('ccFindQ').value = ''; $('ccFindN').textContent = ''; if (had) renderChat(true); }
      }
      function findRun() {
        if (!S.find) return;
        const raw = $('ccFindQ').value.trim();
        const q = norm(raw);
        S.find.q = raw.length >= 2 ? raw : '';
        S.find.hits = S.find.q ? S.msgs.filter(m => !String(m.id).startsWith('tmp') && norm(findText(m)).includes(q)).map(m => String(m.id)) : [];
        S.find.i = S.find.hits.length - 1;   /* começa na mais recente */
        renderChat(true);
        findMark(true);
      }
      function findGo(d) {
        const f = S.find;
        if (!f || !f.hits.length) return;
        f.i = Math.min(f.hits.length - 1, Math.max(0, f.i + d));
        findMark(true);
      }
      function findMark(scroll) {
        const f = S.find, n = $('ccFindN');
        if (!f || !n) return;
        document.querySelectorAll('#page-central-chat .cc-hit-cur').forEach(x => x.classList.remove('cc-hit-cur'));
        n.textContent = !f.q ? '' : f.hits.length ? `${f.i + 1} de ${f.hits.length}` : 'Sem resultados';
        $('ccFindUp').disabled = !f.hits.length || f.i <= 0;
        $('ccFindDn').disabled = !f.hits.length || f.i >= f.hits.length - 1;
        const el = f.hits.length ? $('ccm-' + f.hits[f.i]) : null;
        if (el) { el.classList.add('cc-hit-cur'); if (scroll) el.scrollIntoView({block: 'center', behavior: 'smooth'}); }
      }
      function growText() {
        const ta = $('ccText');
        if (!ta) return;
        const lines = Math.min((ta.value.match(/\n/g) || []).length + 1, 7);
        ta.style.height = (lines * 20 + 20) + 'px';
      }
      function setReply(m) {
        S.reply = m || null;
        const bar = $('ccReplyBar');
        if (!bar) return;
        bar.hidden = !m;
        if (m) {
          const who = m.from_central ? 'Central' : (S.convs.find(x => short(x.n_int) === S.open)?.name || 'Elemento');
          const txt = m.deleted ? 'Mensagem apagada' : m.message_type === 'image' ? '📷 Foto' : m.message_type === 'audio' ? '🎤 Áudio' : m.message_type === 'file' ? '📎 ' + (m.file_name || 'Ficheiro') : m.message_type === 'inem' ? '🚨 Saída INEM' : (m.message || '');
          bar.innerHTML = `<div><b>A responder a ${esc(who)}</b><span>${esc(txt.slice(0, 140))}</span></div><button type="button" title="Cancelar">${MI('close')}</button>`;
          bar.querySelector('button').onclick = () => setReply(null);
          $('ccText')?.focus();
        }
      }
      /* ===== EDITAR (SQL 113): só texto, só quem a enviou; o texto vai para a caixa e Enviar grava ===== */
      function setEdit(m) {
        S.edit = m || null;
        const bar = $('ccEditBar'), ta = $('ccText');
        if (!bar || !ta) return;
        bar.hidden = !m;
        if (m) {
          setReply(null);
          bar.innerHTML = `<div><b>A editar mensagem</b><span>${esc((m.message || '').slice(0, 140))}</span></div><button type="button" title="Cancelar (Esc)">${MI('close')}</button>`;
          bar.querySelector('button').onclick = () => setEdit(null);
          ta.value = m.message || '';
          growText();
          ta.focus();
          ta.setSelectionRange(ta.value.length, ta.value.length);
          $('ccSend').innerHTML = MI('check') + 'Guardar';
        } else {
          bar.innerHTML = '';
          ta.value = ''; growText();
          $('ccSend').innerHTML = SEND_ICO + 'Enviar';
        }
      }
      async function saveEdit() {
        const m = S.edit, ta = $('ccText'), text = (ta?.value || '').trim();
        if (!m) return;
        if (!text) return popup('popup-danger', 'A mensagem não pode ficar vazia.');
        if (text === (m.message || '').trim()) return setEdit(null);
        S.busy = true; $('ccSend').disabled = true;
        try {
          const at = await rpc('cb360_chat_central_edit', {p_id: Number(m.id), p_text: text});
          m.message = text; m.edited_at = at || new Date().toISOString();
          setEdit(null);
          S.lastSig = ''; renderChat(true);
        } catch (e) { console.error('[CHAT INTERNO] editar:', e); popup('popup-danger', 'Não foi possível editar: ' + e.message); }
        finally { S.busy = false; $('ccSend').disabled = false; }
      }
      /* ===== ESTRELA DA CENTRAL (SQL 113): partilhada pelos operadores ===== */
      async function starMsg(m) {
        const on = !m.starred;
        try { await rpc('cb360_chat_central_star', {p_id: Number(m.id), p_star: on}); m.starred = on; S.lastSig = ''; renderChat(true); if (S.filt === 'starred') loadFound(); }
        catch (e) { console.error('[CHAT INTERNO] estrela:', e); popup('popup-danger', 'Não foi possível marcar a estrela.'); }
      }
      /* ===== HISTÓRICO: mensagens mais antigas, aos blocos de 100 ===== */
      async function loadOlder() {
        const n = S.open, first = S.msgs.find(x => !String(x.id).startsWith('tmp'));
        if (!n || !first || S.loadingOlder) return false;
        S.loadingOlder = true;
        const btn = page.querySelector('.cc-older');
        if (btn) { btn.disabled = true; btn.lastChild.textContent = 'A carregar…'; }
        try {
          const rows = (isG(n)
            ? await rpc('cb360_chat_central_group_messages', {p_ref: n, p_limit: PAGE_OLDER, p_before: Number(first.id)})
            : await rpc('cb360_chat_central_messages', {p_nint: n, p_limit: PAGE_OLDER, p_before: Number(first.id)})) || [];
          if (S.open !== n) return false;
          const have = new Set(S.msgs.map(x => String(x.id)));
          const add = rows.filter(r => !have.has(String(r.id)));
          S.older = [...add, ...S.older];
          S.msgs = [...add, ...S.msgs];
          S.hasMore = rows.length >= PAGE_OLDER;
          const box = $('ccMsgs'), h = box ? box.scrollHeight : 0, top = box ? box.scrollTop : 0;
          S.lastSig = '';
          renderChat(true);
          if (box) box.scrollTop = box.scrollHeight - h + top;   /* fica no mesmo sítio */
          return add.length > 0;
        } catch (e) { console.error('[CHAT INTERNO] anteriores:', e); popup('popup-danger', 'Não foi possível carregar as mensagens anteriores.'); return false; }
        finally { S.loadingOlder = false; }
      }
      /* abre a mensagem (filtros, mensagem fixada): carrega mais antigas até a encontrar */
      async function gotoMsg(id) {
        for (let i = 0; i < 15 && !$('ccm-' + id) && S.hasMore; i++) { if (!(await loadOlder())) break; }
        const el = $('ccm-' + id);
        if (!el) return popup('popup-info', 'Não foi possível encontrar a mensagem.');
        el.scrollIntoView({block: 'center', behavior: 'smooth'});
        el.classList.add('cc-flash'); setTimeout(() => el.classList.remove('cc-flash'), 1600);
      }
      function closePickers() {
        document.querySelectorAll('#page-central-chat .cc-picker, #page-central-chat .cc-confirm').forEach(x => x.remove());
      }
      async function react(id, emoji) {
        try {
          const r = await rpc('cb360_chat_central_react', {p_id: Number(id), p_emoji: emoji});
          const m = S.msgs.find(x => String(x.id) === String(id));
          if (m) { m.reactions = r || {}; S.lastSig = ''; renderChat(true); }
        } catch (e) { console.error('[CHAT INTERNO] reagir:', e); popup('popup-danger', 'Não foi possível reagir.'); }
      }
      /* ===== FOTOS EM GRANDE: clicar numa foto abre-a no ecrã todo, com setas para as outras fotos da conversa ===== */
      const LB = {list: [], i: 0};
      const lbPhotos = () => S.msgs.filter(m => m.message_type === 'image' && m.file_url && !m.deleted);
      function lbWho(m) {
        if (m.from_central) return 'Central' + (m.sent_by_name ? ` (${m.sent_by_name})` : '');
        if (isG(S.open)) return m.sender_name || ('Nº ' + (m.sender_nint || ''));
        return S.convs.find(x => short(x.n_int) === S.open)?.name || 'Elemento';
      }
      function lbEl() {
        let ov = $('ccLb');
        if (ov) return ov;
        ov = document.createElement('div');
        ov.id = 'ccLb'; ov.hidden = true;
        ov.innerHTML = `<div class="lb-top"><div class="lb-who"><b></b><small></small></div><span class="lb-n"></span>
            <a class="lb-dl" href="#" title="Descarregar">${MI('download')}</a>
            <a class="lb-tab" href="#" target="_blank" rel="noopener" title="Abrir num separador novo">${MI('open_in_new')}</a>
            <button type="button" class="lb-x" title="Fechar (Esc)">${MI('close')}</button></div>
          <div class="lb-stage"><span class="lb-load">A carregar…</span><img alt="Foto">
            <button type="button" class="lb-nav lb-prev" title="Anterior (←)">${MI('chevron_left')}</button>
            <button type="button" class="lb-nav lb-next" title="Seguinte (→)">${MI('chevron_right')}</button></div>
          <iframe class="lb-pdf" hidden title="PDF"></iframe>
          <div class="lb-cap"></div>`;
        document.body.appendChild(ov);
        ov.querySelector('.lb-x').onclick = lbClose;
        ov.querySelector('.lb-prev').onclick = e => { e.stopPropagation(); lbGo(-1); };
        ov.querySelector('.lb-next').onclick = e => { e.stopPropagation(); lbGo(1); };
        ov.querySelector('.lb-stage img').onclick = e => { e.stopPropagation(); ov.classList.toggle('zoom'); };
        ov.querySelector('.lb-stage').onclick = e => { if (e.target.classList.contains('lb-stage') && !ov.classList.contains('zoom')) lbClose(); };
        document.addEventListener('keydown', e => {
          if (ov.hidden) return;
          if (e.key === 'Escape') { e.preventDefault(); lbClose(); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); lbGo(-1); }
          else if (e.key === 'ArrowRight') { e.preventDefault(); lbGo(1); }
        });
        return ov;
      }
      function lbShow() {
        const ov = lbEl(), m = LB.list[LB.i];
        if (!m) return lbClose();
        const img = ov.querySelector('.lb-stage img'), load = ov.querySelector('.lb-load'), dl = ov.querySelector('.lb-dl'), tab = ov.querySelector('.lb-tab');
        const L = lisbon(new Date(m.created_at));
        ov.classList.remove('zoom');
        ov.querySelector('.lb-who b').textContent = lbWho(m);
        ov.querySelector('.lb-who small').textContent = `${dayLabel(m.created_at)} às ${L.hm}`;
        ov.querySelector('.lb-n').textContent = LB.list.length > 1 ? `${LB.i + 1} de ${LB.list.length}` : '';
        ov.querySelector('.lb-cap').textContent = m.message && !/^Enviou uma foto/.test(m.message) ? m.message : '';
        ov.querySelector('.lb-prev').disabled = LB.i === 0;
        ov.querySelector('.lb-next').disabled = LB.i >= LB.list.length - 1;
        ov.querySelectorAll('.lb-nav').forEach(b => { b.hidden = LB.list.length < 2; });
        img.style.visibility = 'hidden'; load.hidden = false; load.textContent = 'A carregar…';
        dl.removeAttribute('href'); tab.removeAttribute('href');
        const path = pathOf(m.file_url), want = m.id;
        if (!path) { load.textContent = 'Foto indisponível.'; return; }
        blobOf(path).then(u => {
          if (LB.list[LB.i]?.id !== want) return;
          img.onload = () => { img.style.visibility = ''; load.hidden = true; };
          img.src = u; dl.href = u; tab.href = u;
          dl.download = m.file_name || `foto_${L.iso}_${L.hm.replace(':', 'h')}.jpg`;
        }).catch(() => { load.textContent = 'Não foi possível abrir a foto.'; });
      }
      function lbGo(d) {
        const j = LB.i + d;
        if (j < 0 || j >= LB.list.length) return;
        LB.i = j; lbShow();
      }
      function lbOpen(id) {
        LB.list = lbPhotos();
        LB.i = Math.max(0, LB.list.findIndex(m => String(m.id) === String(id)));
        if (!LB.list.length) return;
        const ov = lbEl();
        ov.hidden = false;
        const fr = ov.querySelector('.lb-pdf');
        if (fr) { fr.hidden = true; fr.removeAttribute('src'); }
        ov.querySelector('.lb-stage').hidden = false;
        lbShow();
      }
      function lbClose() {
        const ov = $('ccLb');
        if (!ov) return;
        ov.hidden = true; ov.classList.remove('zoom');
        const fr = ov.querySelector('.lb-pdf');
        if (fr && !fr.hidden) { fr.hidden = true; fr.removeAttribute('src'); ov.querySelector('.lb-stage').hidden = false; }
      }
      /* PDF dentro da página (o leitor do próprio browser), no mesmo visualizador das fotos */
      function pdfOpen(url, name) {
        const ov = lbEl();
        ov.hidden = false;
        ov.classList.remove('zoom');
        ov.querySelector('.lb-stage').hidden = true;
        ov.querySelector('.lb-cap').textContent = '';
        ov.querySelector('.lb-n').textContent = '';
        ov.querySelector('.lb-who b').textContent = name || 'Documento PDF';
        ov.querySelector('.lb-who small').textContent = '';
        const dl = ov.querySelector('.lb-dl'), tab = ov.querySelector('.lb-tab');
        dl.href = url; dl.download = name || 'documento.pdf'; tab.href = url;
        const fr = ov.querySelector('.lb-pdf');
        fr.hidden = false; fr.src = url;
      }
      async function onMsgClick(e) {
        if (e.target.closest('[data-older]')) return loadOlder();
        const ps = e.target.closest('[data-pollsee]');
        if (ps) return openPollVotes(ps.dataset.pollsee);
        const vb = e.target.closest('[data-vote]');
        if (vb) return votePoll(vb.dataset.vote, Number(vb.dataset.opt));
        const ap = e.target.closest('[data-aplay]');
        if (ap) return audToggle(ap);
        const sk = e.target.closest('[data-aseek]');
        if (sk) return audSeek(e, sk);
        const sp = e.target.closest('[data-speed]');
        if (sp) {
          const a = sp.closest('.cc-aud')?.querySelector('audio'), next = {1: 1.5, 1.5: 2, 2: 1}[Number(sp.dataset.speed)] || 1;
          sp.dataset.speed = next; sp.textContent = `${String(next).replace('.', ',')}x`;
          if (a) { a.playbackRate = next; a.defaultPlaybackRate = next; }
          return;
        }
        const pdf = e.target.closest('a.cc-file');
        if (pdf && /\.pdf$/i.test(pdf.getAttribute('download') || '') && pdf.href && !pdf.href.endsWith('#')) { e.preventDefault(); return pdfOpen(pdf.href, pdf.getAttribute('download')); }
        const ph = e.target.closest('a[data-ccf] > img');
        if (ph) { const b = ph.closest('[id^="ccm-"]'); if (b) { e.preventDefault(); return lbOpen(b.id.slice(4)); } }
        const q = e.target.closest('[data-goto]');
        if (q) { const el = $('ccm-' + q.dataset.goto); if (el) { el.scrollIntoView({block: 'center', behavior: 'smooth'}); el.classList.add('cc-flash'); setTimeout(() => el.classList.remove('cc-flash'), 1200); } return; }
        const rb = e.target.closest('[data-react]');
        if (rb) { closePickers(); return react(rb.dataset.id, rb.dataset.react); }
        const b = e.target.closest('[data-act]');
        if (!b) { if (!e.target.closest('.cc-picker, .cc-confirm')) closePickers(); return; }
        const m = S.msgs.find(x => String(x.id) === String(b.dataset.id));
        if (!m) return;
        closePickers();
        if (b.dataset.act === 'reply') { if (S.edit) setEdit(null); return setReply(m); }
        if (b.dataset.act === 'pin') return pinMsg(m.id, String(S.pinned?.id) !== String(m.id));
        if (b.dataset.act === 'fwd') return openForward(m);
        if (b.dataset.act === 'edit') return setEdit(m);
        if (b.dataset.act === 'star') return starMsg(m);
        if (b.dataset.act === 'info') return openMsgInfo(m);
        if (b.dataset.act === 'react') {
          const p = document.createElement('div');
          p.className = 'cc-picker';
          p.innerHTML = REACTS.map(x => `<button type="button" data-react="${x}" data-id="${m.id}">${x}</button>`).join('');
          b.parentNode.appendChild(p);
          return;
        }
        if (b.dataset.act === 'del') {
          const p = document.createElement('div');
          p.className = 'cc-confirm';
          p.innerHTML = `Apagar para todos? <button type="button" class="y">Apagar</button><button type="button" class="n">Não</button>`;
          b.parentNode.appendChild(p);
          p.querySelector('.n').onclick = ev => { ev.stopPropagation(); p.remove(); };
          p.querySelector('.y').onclick = async ev => {
            ev.stopPropagation(); p.remove();
            try { await rpc('cb360_chat_central_delete', {p_id: Number(m.id)}); m.deleted = true; S.lastSig = ''; renderChat(true); }
            catch (err) { console.error('[CHAT INTERNO] apagar:', err); popup('popup-danger', 'Não foi possível apagar a mensagem.'); }
          };
        }
      }
      const VIDEO_MAX_S = 120;
      const isVideoFile = f => /^video\//.test(f.type || '') || /\.(mp4|m4v|mov|webm|3gp|3gpp|mkv)$/i.test(f.name || '');
      const videoSecs = f => new Promise(res => {
        const v = document.createElement('video'), url = URL.createObjectURL(f);
        const end = d => { URL.revokeObjectURL(url); res(d); };
        v.preload = 'metadata'; v.onloadedmetadata = () => end(v.duration); v.onerror = () => end(0); setTimeout(() => end(0), 5000);
        v.src = url;
      });
      async function addFiles(list) {
        const long = [];
        for (const f of list.filter(isVideoFile)) { const d = await videoSecs(f); if (isFinite(d) && d > VIDEO_MAX_S) long.push(f); }
        if (long.length) popup('popup-danger', `Vídeo demasiado longo (máx. 2 minutos): ${long.map(f => esc(f.name)).join(', ')}`);
        list = list.filter(f => !long.includes(f));
        const ok = list.filter(f => f && f.size);
        const big = ok.filter(f => f.size > MAX_FILE);
        if (big.length) popup('popup-danger', `Ficheiro demasiado grande (máx. 20 MB): ${big.map(f => esc(f.name)).join(', ')}`);
        S.files = (S.files || []).concat(ok.filter(f => f.size <= MAX_FILE)).slice(0, 10);
        drawFiles();
        $('ccText')?.focus();
      }
      function drawFiles() {
        const box = $('ccFiles');
        if (!box) return;
        (S.fileUrls || []).forEach(u => URL.revokeObjectURL(u));
        S.fileUrls = [];
        box.hidden = !S.files.length;
        box.innerHTML = S.files.map((f, i) => {
          const img = /^image\//.test(f.type);
          const u = img ? URL.createObjectURL(f) : '';
          if (u) S.fileUrls.push(u);
          return `<div class="cc-chip">${img ? `<img src="${u}" alt="">` : MI('description')}<em>${esc(f.name || 'imagem colada')}</em><button type="button" data-rm="${i}" title="Tirar">${MI('close')}</button></div>`;
        }).join('');
        box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { S.files.splice(+b.dataset.rm, 1); drawFiles(); });
      }
      /* fotos reduzidas antes de enviar (até 1600 px, JPEG): poupa o armazenamento; GIF e ficheiros pequenos ficam como estão */
      async function shrinkImage(file) {
        if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type || '') || file.size <= 300 * 1024) return file;
        try {
          const bmp = await createImageBitmap(file);
          const k = Math.min(1600 / bmp.width, 1600 / bmp.height, 1);
          const cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(bmp.width * k)); cv.height = Math.max(1, Math.round(bmp.height * k));
          const cx = cv.getContext('2d');
          cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);   /* PNG transparente: fundo branco no JPEG */
          cx.drawImage(bmp, 0, 0, cv.width, cv.height);
          const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.8));
          if (!blob || blob.size >= file.size) return file;
          return new File([blob], (file.name || 'imagem').replace(/\.[^.]+$/, '') + '.jpg', {type: 'image/jpeg'});
        } catch { return file; }
      }
      async function upload(file, n) {
        file = await shrinkImage(file);
        const ext = ((file.name || '').match(/\.([a-z0-9]{1,6})$/i) || [, (file.type.split('/')[1] || 'bin').replace(/[^a-z0-9]/gi, '')])[1].toLowerCase();
        const base = (file.name || 'imagem').replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9_-]+/gi, '_').slice(0, 40) || 'ficheiro';
        const path = `${corp()}/9999/${n}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}_${base}.${ext}`;
        const h = getSupabaseHeaders();
        const r = await fetch(`${SUPABASE_URL}/storage/v1/object/cb_files/${path}`, {method: 'POST',
          headers: {apikey: h.apikey, Authorization: h.Authorization, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false'}, body: file});
        if (!r.ok) throw new Error('Upload: HTTP ' + r.status + ' ' + (await r.text()).slice(0, 120));
        return `${SUPABASE_URL}${PUB}${path}`;
      }
      function startRec() {
        if (S.rec) return;
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return popup('popup-danger', 'Este browser não permite gravar áudio.');
        navigator.mediaDevices.getUserMedia({audio: true}).then(stream => {
          const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported?.(t)) || '';
          const rec = new MediaRecorder(stream, mime ? {mimeType: mime} : undefined);
          const chunks = [];
          S.rec = {rec, stream, chunks, t0: Date.now(), cancel: false, timer: setInterval(() => {
            const s = Math.floor((Date.now() - S.rec.t0) / 1000);
            $('ccRecT').textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`;
            if (s >= 300) stopRec(false);   /* máximo 5 minutos */
          }, 500)};
          rec.ondataavailable = e => { if (e.data?.size) chunks.push(e.data); };
          rec.onstop = () => {
            const R = S.rec; S.rec = null;
            clearInterval(R.timer); R.stream.getTracks().forEach(t => t.stop());
            $('ccRec') && ($('ccRec').hidden = true); $('ccComp') && ($('ccComp').hidden = false);
            if (R.cancel || !chunks.length) return;
            const blob = new Blob(chunks, {type: (rec.mimeType || 'audio/webm').split(';')[0]});
            sendAudio(new File([blob], `audio_${Date.now()}.webm`, {type: blob.type}));
          };
          rec.start(250);
          $('ccRecT').textContent = '0:00';
          $('ccComp').hidden = true; $('ccRec').hidden = false;
        }).catch(e => { console.warn('[CHAT INTERNO] microfone:', e); popup('popup-danger', 'Sem acesso ao microfone. Autorize o microfone no browser.'); });
      }
      function stopRec(cancel) {
        if (!S.rec) return;
        S.rec.cancel = !!cancel;
        try { S.rec.rec.stop(); } catch (_) {}
      }
      /* "visto por último" (SQL 98/99): no cabeçalho das conversas com elementos; "online" = tem a app aberta (a base de dados diz) */
      const SEEN = new Map();   /* nº -> {at, on, t} */
      function seenLabel(iso, on) {
        if (on) return 'online';
        if (!iso) return '';
        const d = new Date(iso);
        const L = lisbon(d), N = lisbon(new Date()), Y = lisbon(new Date(Date.now() - 864e5));
        if (L.iso === N.iso) return `visto por último hoje às ${L.hm}`;
        if (L.iso === Y.iso) return `visto por último ontem às ${L.hm}`;
        return `visto por último a ${L.dm} às ${L.hm}`;
      }
      function seenText(n) { const v = SEEN.get(n); return v ? seenLabel(v.at, v.on) : ''; }
      async function loadSeen(n) {
        if (!n || isG(n)) return;
        const v = SEEN.get(n);
        if (v && Date.now() - v.t < 15000) return;
        try {
          const rows = await rpc('cb360_chat_last_seen_get', {p_nint: n, p_as_central: true});
          const r = (rows || [])[0];
          SEEN.set(n, {at: r && !r.hidden ? r.last_seen_at : null, on: !!(r && !r.hidden && r.online), t: Date.now()});
          const el = $('ccSeen');
          if (el && S.open === n) { el.textContent = seenText(n); el.style.color = seenText(n) === 'online' ? '#16a34a' : ''; }
        } catch (e) { console.warn('[CHAT INTERNO] visto por último:', e.message); }
      }
      const reSeen = () => { if (S.open && !isG(S.open) && page.classList.contains('active') && !document.hidden) { SEEN.delete(S.open); loadSeen(S.open); } };
      setInterval(reSeen, 30000);
      /* Ctrl+F com uma conversa aberta: procura dentro dela (em vez do procurar do browser) */
      document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'f' && page.classList.contains('active') && S.tab === 'chat' && S.open && $('ccFind') && $('ccLb')?.hidden !== false) { e.preventDefault(); findOpen(true); }
      });   /* reserva (ex.: app fechada à força, sem avisar que saiu) */
      /* SQL 100: sinal "cb360-seen" quando um elemento entra ou sai da Mobile -> atualiza logo */
      let seenRT = null;
      function startSeenRT() { if (!seenRT && window.cb360RT) seenRT = window.cb360RT.on('seen', reSeen); }
      /* envio como Central: conversa (nº) ou grupo ('g<id>') */
      async function sendRow(n, args) {
        const rows = isG(n)
          ? await rpc('cb360_chat_central_group_send', {p_ref: n, ...args})
          : await rpc('cb360_chat_central_send', {p_nint: n, ...args});
        return (rows || [])[0];
      }
      async function sendAudio(file) {
        const n = S.open;
        if (!n) return;
        try {
          const url = await upload(file, n);
          const row = await sendRow(n, {p_text: '', p_type: 'audio', p_file_url: url, p_file_name: file.name, p_reply_to: S.reply ? Number(S.reply.id) : null});
          setReply(null);
          afterSend(n, [row?.id], '🎤 Áudio');
        } catch (e) { console.error('[CHAT INTERNO] áudio:', e); popup('popup-danger', 'Não foi possível enviar o áudio.'); }
      }
      async function openChat(n, quiet) {
        if (!quiet) lbClose();
        S.open = n; S.openInem = null;
        if (!quiet) { S.msgs = []; S.lastSig = ''; S.older = []; S.hasMore = false; }
        renderList();
        loadSeen(n);
        try {
          const rows = (isG(n)
            ? await rpc('cb360_chat_central_group_messages', {p_ref: n, p_limit: PAGE_FIRST})
            : await rpc('cb360_chat_central_messages', {p_nint: n, p_limit: PAGE_FIRST})) || [];
          if (S.open !== n) return;
          if (!quiet || !S.older.length) S.hasMore = rows.length >= PAGE_FIRST;
          /* as mais antigas já carregadas ficam (só as que não estão no bloco recente) */
          const recent = new Set(rows.map(r => String(r.id)));
          S.older = S.older.filter(r => !recent.has(String(r.id)) && (!rows.length || new Date(r.created_at) <= new Date(rows[0].created_at)));
          const pin = await rpc('cb360_chat_central_pinned', {p_ref: n}).then(x => (x || [])[0] || null).catch(() => null);
          if (S.open !== n) return;
          const sig = rows.map(r => `${r.id}:${r.read_at ? 1 : 0}:${r.reads || 0}:${r.deleted ? 1 : 0}:${r.ack_at || ''}:${r.is_forwarded ? 1 : 0}:${r.edited_at || ''}:${r.starred ? 1 : 0}:${JSON.stringify(r.reactions || {})}:${r.message_type === 'poll' ? JSON.stringify((r.payload || {}).votes || {}) : ''}`).join(',') + `|pin:${pin ? pin.id : ''}|old:${S.older.length}|more:${S.hasMore ? 1 : 0}`;
          S.pinned = pin;   /* ack_at: o "Recebido" também redesenha */
          const changed = sig !== S.lastSig;
          S.msgs = [...S.older, ...rows]; S.lastSig = sig;
          if ((changed || !quiet) && !document.querySelector('#page-central-chat .cc-picker, #page-central-chat .cc-confirm')) renderChat(quiet);
          const pv = page.querySelector('.cc-gm-ov[data-pollv]');   /* "Ver votos" aberto: atualiza */
          if (pv && changed) openPollVotes(pv.dataset.pollv);
          drawPin();
          if (isG(n)) {
            if (S.gunread[n]) {
              await rpc('cb360_chat_shared_mark_read', {p_ref: n, p_as_central: true});
              S.gunread[n] = 0;
              renderList();
              refreshBadge();
            }
            return;
          }
          const conv = S.convs.find(x => short(x.n_int) === n);
          if (rows.some(r => !r.from_central && !r.read_at) || conv?.unread) {
            await rpc('cb360_chat_central_mark_read', {p_nint: n});
            if (conv) conv.unread = 0;
            renderList();
            refreshBadge();
          }
        } catch (e) {
          console.error('[CHAT INTERNO] mensagens:', e);
          if (!quiet) $('ccMain').innerHTML = '<div class="cc-empty" style="margin:auto">Não foi possível abrir a conversa.</div>';
        }
      }
      function afterSend(n, ids, pushText, ment) {
        ids = ids.filter(Boolean);
        if (ids.length) push(n, pushText.length > 120 ? pushText.slice(0, 117) + '…' : pushText, ment)
          .then(ok => ok && !isG(n) && rpc('cb360_chat_central_push_sent', {p_ids: ids})).catch(() => {});
        Promise.all([loadConvs(), loadGroups()]).then(() => { renderList(); if (S.open === n) openChat(n, true); }).catch(() => {});
      }
      /* ===== RESPOSTAS RÁPIDAS (SQL 101): frases da corporação; clique envia, lápis põe na caixa para editar; "/" na caixa filtra ===== */
      const QR = {list: null, sel: 0, q: '', slash: false};
      const QR_SUG = ['Recebido.', 'Confirmem a receção, por favor.', 'Contactem a Central, por favor.', 'Confirmem a chegada ao local.',
                      'Informem quando estiverem disponíveis.', 'Obrigado.'];
      const QR_URL = `${SUPABASE_URL}/rest/v1/chat_quick_replies`;
      async function qrLoad(force) {
        if (QR.list && !force) return QR.list;
        const r = await fetch(`${QR_URL}?select=id,reply_text,sort_order&corp_oper_nr=eq.${encodeURIComponent(corp())}&order=sort_order,id`, {headers: getSupabaseHeaders()});
        if (!r.ok) throw new Error('HTTP ' + r.status);
        QR.list = await r.json();
        return QR.list;
      }
      async function qrReq(method, q, body) {
        const r = await fetch(`${QR_URL}${q}`, {method, headers: {...getSupabaseHeaders(), 'Content-Type': 'application/json', Prefer: 'return=representation'}, body: body ? JSON.stringify(body) : undefined});
        const t = await r.text();
        if (!r.ok) throw new Error(t || 'HTTP ' + r.status);
        const d = t ? JSON.parse(t) : [];
        if (!d.length) throw new Error('Sem permissão');
        return d;
      }
      const qrHits = () => { const q = norm(QR.q); return (QR.list || []).filter(x => !q || norm(x.reply_text).includes(q)); };
      function qrDraw() {
        const box = $('ccQr');
        if (!box || box.hidden) return;
        const rows = qrHits();
        QR.sel = Math.min(QR.sel, Math.max(0, rows.length - 1));
        box.innerHTML = `<div class="cc-qr-h"><span>Respostas rápidas</span><small>clique envia · ${MI('edit')} põe na caixa</small><button type="button" data-qx="1" title="Fechar (Esc)">${MI('close')}</button></div>
          <div class="cc-qr-l">${QR.list === null ? '<div class="cc-empty">A carregar…</div>'
            : rows.map((x, i) => `<div class="cc-qr-it${i === QR.sel ? ' sel' : ''}" data-i="${i}"><button type="button" class="t" data-qs="${x.id}" title="${esc(x.reply_text)}">${esc(x.reply_text)}</button><button type="button" class="e" data-qe="${x.id}" title="Pôr na caixa para editar antes de enviar">${MI('edit')}</button></div>`).join('')
              || `<div class="cc-empty">${QR.list.length ? 'Nenhuma resposta com esse texto.' : 'Ainda não há respostas rápidas.'}</div>`}</div>
          <div class="cc-qr-f"><span>${QR.slash ? '↑ ↓ escolher · Enter envia · Tab põe na caixa' : ''}</span><button type="button" data-qm="1">${MI('tune')}Gerir respostas</button></div>`;
        box.querySelector('.sel')?.scrollIntoView({block: 'nearest'});
      }
      function qrOpen(q, slash) {
        const box = $('ccQr');
        if (!box) return;
        if (q === null) return qrClose();
        QR.q = q || ''; QR.slash = !!slash; QR.sel = 0;
        box.hidden = false; $('ccQuick')?.classList.add('on');
        qrDraw();
        qrLoad().then(qrDraw).catch(e => { console.warn('[CHAT INTERNO] respostas rápidas:', e); box.querySelector('.cc-qr-l').innerHTML = '<div class="cc-empty">Não foi possível carregar as respostas rápidas.</div>'; });
        if (!box.dataset.wired) {
          box.dataset.wired = '1';
          box.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });   /* não tira o foco da caixa */
          box.addEventListener('click', e => {
            if (e.target.closest('[data-qx]')) return qrClose();
            if (e.target.closest('[data-qm]')) { qrClose(); return openQuickManager(); }
            const sBtn = e.target.closest('[data-qs]'), eBtn = e.target.closest('[data-qe]');
            const it = (QR.list || []).find(x => String(x.id) === (sBtn || eBtn)?.dataset[sBtn ? 'qs' : 'qe']);
            if (it) qrUse(it, !!sBtn);
          });
        }
      }
      function qrClose() { const box = $('ccQr'); if (box) { box.hidden = true; box.innerHTML = ''; } $('ccQuick')?.classList.remove('on'); QR.slash = false; }
      function qrUse(it, now) {
        const ta = $('ccText');
        if (!ta) return;
        qrClose();
        ta.value = it.reply_text; growText();
        if (now) send(); else { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
      }
      function qrFromText() {   /* "/texto" no início da caixa abre a lista filtrada */
        const v = $('ccText')?.value || '';
        if (/^\/[^\n]*$/.test(v)) { if ($('ccQr').hidden || !QR.slash) qrOpen(v.slice(1), true); else { QR.q = v.slice(1); QR.sel = 0; qrDraw(); } }
        else if (QR.slash) qrClose();
      }
      function qrKey(e) {
        const box = $('ccQr');
        if (!box || box.hidden) return false;
        const rows = qrHits();
        if (e.key === 'Escape') { e.preventDefault(); qrClose(); return true; }
        if (!QR.slash) return false;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); QR.sel = Math.max(0, Math.min(rows.length - 1, QR.sel + (e.key === 'ArrowDown' ? 1 : -1))); qrDraw(); return true; }
        if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Tab') {
          if (!rows[QR.sel]) return false;
          e.preventDefault(); qrUse(rows[QR.sel], e.key === 'Enter'); return true;
        }
        return false;
      }
      function openQuickManager() {
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.innerHTML = `
          <div class="cc-gm">
            <div class="cc-gm-h"><b>Respostas rápidas</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
            <div class="cc-gm-b">
              <label class="l">Respostas da corporação</label>
              <div class="cc-gm-list" id="ccQmList"><div class="cc-empty">A carregar…</div></div>
              <div class="cc-gm-n">Clique no texto para o alterar (grava ao sair do campo). As setas mudam a ordem.</div>
              <label class="l">Nova resposta</label>
              <div class="cc-qm-add"><input type="text" id="ccQmNew" maxlength="500" placeholder="Ex.: Dirijam-se ao quartel."><button type="button" class="cc-btn" data-add="1">${MI('add')}Adicionar</button></div>
            </div>
            <div class="cc-gm-f"><button type="button" class="cc-btn sec" data-x="1" style="margin-left:auto">Fechar</button></div>
          </div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        const L = () => QR.list || [];
        const draw = () => {
          $('ccQmList').innerHTML = L().map((x, i) => `<div class="cc-qm-row" data-id="${x.id}"><input type="text" maxlength="500" value="${esc(x.reply_text)}">
              <button type="button" data-mv="-1" title="Subir" ${i === 0 ? 'disabled' : ''}>${MI('arrow_upward')}</button>
              <button type="button" data-mv="1" title="Descer" ${i === L().length - 1 ? 'disabled' : ''}>${MI('arrow_downward')}</button>
              <button type="button" class="d" data-rm="1" title="Apagar">${MI('delete')}</button></div>`).join('')
            || `<div class="cc-empty">Ainda não há respostas rápidas.<br><br><button type="button" class="cc-btn" data-sug="1">${MI('auto_awesome')}Adicionar as sugeridas</button></div>`;
        };
        const fail = (what, err) => { console.error('[CHAT INTERNO] respostas rápidas:', what, err); popup('popup-danger', /permiss/i.test(err.message) ? 'Sem permissão para alterar as respostas rápidas.' : `Não foi possível ${what}.`); };
        const add = async texts => {
          let next = L().reduce((m, x) => Math.max(m, x.sort_order || 0), 0);
          const rows = await qrReq('POST', '', texts.map(t => ({corp_oper_nr: corp(), reply_text: t, sort_order: ++next})));
          QR.list = L().concat(rows); draw();
        };
        qrLoad(true).then(draw).catch(e => { $('ccQmList').innerHTML = '<div class="cc-empty">Não foi possível carregar.</div>'; console.warn(e); });
        $('ccQmNew').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ov.querySelector('[data-add]').click(); } });
        $('ccQmList').addEventListener('change', async e => {
          const inp = e.target.closest('.cc-qm-row input');
          if (!inp) return;
          const row = inp.closest('.cc-qm-row'), it = L().find(x => String(x.id) === row.dataset.id), t = inp.value.trim();
          if (!it) return;
          if (!t) { inp.value = it.reply_text; return popup('popup-danger', 'A resposta não pode ficar vazia (use o caixote para apagar).'); }
          if (t === it.reply_text) return;
          try { await qrReq('PATCH', `?id=eq.${it.id}`, {reply_text: t}); it.reply_text = t; popup('popup-success', 'Resposta guardada.'); }
          catch (err) { inp.value = it.reply_text; fail('guardar a resposta', err); }
        });
        ov.addEventListener('click', async e => {
          if (e.target === ov || e.target.closest('[data-x]')) return ov.remove();
          if (e.target.closest('[data-sug]')) { try { await add(QR_SUG); } catch (err) { fail('adicionar as sugeridas', err); } return; }
          if (e.target.closest('[data-add]')) {
            const t = $('ccQmNew').value.trim();
            if (!t) return $('ccQmNew').focus();
            if (L().some(x => norm(x.reply_text) === norm(t))) return popup('popup-danger', 'Essa resposta já existe.');
            try { await add([t]); $('ccQmNew').value = ''; $('ccQmNew').focus(); } catch (err) { fail('adicionar a resposta', err); }
            return;
          }
          const row = e.target.closest('.cc-qm-row');
          if (!row) return;
          const i = L().findIndex(x => String(x.id) === row.dataset.id), it = L()[i];
          const mv = e.target.closest('[data-mv]'), rm = e.target.closest('[data-rm]');
          if (rm) {
            if (rm.dataset.sure !== '1') { rm.dataset.sure = '1'; rm.title = 'Clique outra vez para apagar'; rm.style.color = '#c62828'; return; }
            try { await qrReq('DELETE', `?id=eq.${it.id}`); QR.list = L().filter(x => x !== it); draw(); } catch (err) { fail('apagar a resposta', err); }
            return;
          }
          if (mv && !mv.disabled) {
            const j = i + Number(mv.dataset.mv), other = L()[j];
            if (!other) return;
            const list = L().slice(); list[i] = other; list[j] = it;
            try {
              await Promise.all(list.map((x, k) => x.sort_order === k + 1 ? null : qrReq('PATCH', `?id=eq.${x.id}`, {sort_order: k + 1}).then(() => { x.sort_order = k + 1; })));
              QR.list = list; draw();
            } catch (err) { fail('mudar a ordem', err); qrLoad(true).then(draw).catch(() => {}); }
          }
        });
      }
      async function send() {
        typingSend(false);
        if (S.edit) return saveEdit();
        const ta = $('ccText'), btn = $('ccSend');
        const text = (ta?.value || '').trim();
        const files = (S.files || []).slice();
        if ((!text && !files.length) || S.busy || !S.open) return;
        S.busy = true; btn.disabled = true;
        const n = S.open, reply = S.reply ? Number(S.reply.id) : null;
        try {
          if (!files.length) {
            const row = await sendRow(n, {p_text: text, p_type: 'text', p_reply_to: reply});
            ta.value = ''; growText();
            if (row?.id && S.open === n) {   /* aparece logo na conversa */
              S.lastSig = '';
              const q = S.reply;
              S.msgs.push({id: row.id, from_central: true, message: text, message_type: 'text', sent_by_nint: sessionStorage.getItem('currentNInt') || '',
                           sent_by_name: 'Eu', read_at: null, created_at: row.created_at || new Date().toISOString(), deleted: false, reactions: {},
                           reads: 0, members: isG(n) ? gMembers(gOf(n)) : 0,
                           reply_to_id: q ? q.id : null, reply_from_central: q ? q.from_central : null, reply_name: q ? (q.from_central ? 'Central' : '') : null, reply_text: q ? (q.message || '') : null});
              renderChat(false);
            }
            setReply(null);
            afterSend(n, [row?.id], text, takeMentions(text));
          } else {
            btn.innerHTML = 'A enviar…';
            const ids = [];
            for (let i = 0; i < files.length; i++) {
              const f = files[i];
              const url = await upload(f, n);
              const type = /^image\//.test(f.type) ? 'image' : 'file';
              const row = await sendRow(n, {p_text: i === 0 ? text : '', p_type: type, p_file_url: url,
                                            p_file_name: f.name || `imagem.${(f.type.split('/')[1] || 'png')}`, p_reply_to: i === 0 ? reply : null});
              ids.push(row?.id);
            }
            ta.value = ''; growText(); S.files = []; drawFiles(); setReply(null);
            const imgs = files.filter(f => /^image\//.test(f.type)).length;
            afterSend(n, ids, text || (files.length === 1 ? (imgs ? '📷 Foto' : '📎 ' + files[0].name) : `📎 ${files.length} anexos`));
          }
        } catch (e) {
          console.error('[CHAT INTERNO] enviar:', e);
          popup('popup-danger', 'Não foi possível enviar a mensagem.');
        } finally {
          S.busy = false; btn.disabled = false;
          btn.innerHTML = SEND_ICO + 'Enviar';
          ta?.focus();
        }
      }
      function renderInem() {
        const main = $('ccMain');
        const g = groupInem(S.inem).find(x => x.key === S.openInem);
        if (!g) { showEmptyInem(); return; }
        main.dataset.view = `inem:${g.key}`;
        const read = g.to.filter(t => t.read_at).length, ack = g.to.filter(t => t.ack_at).length;
        const missing = g.to.filter(t => !t.read_at);
        main.innerHTML = `
          <div class="cc-head"><div class="cc-av" style="background:#fdecea;color:#c62828">🚨</div>
            <div><b>${esc(g.payload.tipo || 'INEM')}${g.payload.codu ? ' · CODU ' + esc(g.payload.codu) : ''}</b><br>
            <small>Enviada ${esc(when(g.created_at))}${g.byN ? ' por ' + esc(g.byN) + (g.by && g.by !== g.byN ? ' ' + esc(g.by) : '') : ''} · ${read} de ${g.to.length} leram · ${ack} de ${g.to.length} confirmaram</small></div></div>
          <div class="cc-pane">
            <div class="cc-m cc-inem" style="max-width:520px;align-self:stretch">${inemCard({payload: g.payload, message: ''})}</div>
            <div class="cc-box"><h4>Quem recebeu</h4>
              ${g.to.map(t => `
                <div class="cc-who">${av(t.recipient_nint, t.read_at ? 'ok' : 'wait')}<span>${esc(t.recipient_name || t.recipient_nint)}</span>
                  <div class="st ${t.ack_at ? 'ack' : t.read_at ? 'ok' : 'wait'}">${t.ack_at ? `${MI('verified')} Recebido ${esc(when(t.ack_at))}` : t.read_at ? `✓✓ lida ${esc(when(t.read_at))} · sem confirmação` : '✓ por ler'}
                    <small>${t.push_sent_at ? 'push enviada ' + esc(when(t.push_sent_at)) : 'push não enviada'}</small></div></div>`).join('')}
              ${missing.length ? `<div style="margin-top:10px"><button type="button" class="cc-btn sec" id="ccRepush">${MI('notifications_active')}Reenviar push a quem não leu (${missing.length})</button></div>` : ''}
            </div>
          </div>`;
        hydratePhotos(main);
        $('ccRepush')?.addEventListener('click', () => repush(g));
      }
      async function repush(g) {
        const btn = $('ccRepush');
        if (!btn || S.busy) return;
        S.busy = true; btn.disabled = true;
        const p = g.payload;
        const txt = `🚨 Lembrete: ${p.tipo === 'INEM-Reserva' ? 'Serviço INEM-Reserva' : 'Serviço INEM'}${p.prioridade ? ' · Prioridade ' + String(p.prioridade).replace(/^P/, '') : ''}${(p.localidade || p.local) ? ' · ' + (p.localidade || String(p.local).split(' - ').pop()) : ''}. Abre o chat da Central para ver os detalhes.`;
        const missing = g.to.filter(t => !t.read_at);
        const ok = [];
        await Promise.all(missing.map(async t => { if (await push(t.recipient_nint, (p.teste ? '[TESTE] ' : '') + txt)) ok.push(t.message_id); }));
        if (ok.length) await rpc('cb360_chat_central_push_sent', {p_ids: ok}).catch(() => {});
        popup(ok.length ? 'popup-success' : 'popup-danger', ok.length ? `Push reenviada a ${ok.length} elemento${ok.length === 1 ? '' : 's'}.` : 'Não foi possível reenviar a push.');
        S.busy = false;
        await loadInem();
        renderInem();
      }
      const TY = {client: null, ch: null, who: new Set(), timers: new Map(), sentAt: 0, to: '', idle: 0};
      function typingStart() {
        if (TY.ch || S.allowed === false) return;
        const go = () => {
          try {
            TY.client = TY.client || window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {accessToken: async () => sessionStorage.getItem('authToken')});
            TY.ch = TY.client.channel(`typing-status-${corp()}`, {config: {broadcast: {self: false}}})
              .on('broadcast', {event: 'typing'}, ({payload}) => {
                const d = payload || {};
                if (String(d.to || '') === '9999') showTyping(short(d.nint), !!d.isTyping);   /* só quem escreve à Central */
                else if (isG(d.to) && gOf(String(d.to)) && short(d.nint) !== '9999') showGTyping(String(d.to), short(d.nint), !!d.isTyping);
              })
              .subscribe();
          } catch (e) { console.warn('[CHAT INTERNO] a escrever:', e); }
        };
        if (window.supabase?.createClient) return go();
        if (typeof SUPABASE_ANON_KEY === 'undefined') return;
        const sc = document.createElement('script');
        sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.js';
        sc.onload = go;
        document.head.appendChild(sc);
      }
      function typingStopListening() {
        typingSend(false);
        if (TY.ch && TY.client) { try { TY.client.removeChannel(TY.ch); } catch (_) {} }
        TY.ch = null;
        TY.who.clear();
      }
      function showTyping(n, on) {
        clearTimeout(TY.timers.get(n));
        TY.timers.delete(n);
        if (on) { TY.who.add(n); TY.timers.set(n, setTimeout(() => showTyping(n, false), 6000)); }   /* sem sinal 6 s: deixa de escrever */
        else TY.who.delete(n);
        if (S.tab === 'chat') renderList();
        typingBubble();
      }
      /* grupos: quem está a escrever em cada grupo */
      TY.g = new Map();   /* ref -> Map(nº -> timer) */
      const elemName = n => (S.elems.find(e => short(e.n_int) === short(n)) || {}).name || ('Nº ' + n);
      function gTypers(ref) {
        const m = TY.g.get(ref);
        if (!m || !m.size) return '';
        const names = [...m.keys()].map(elemName);
        return names.length > 2 ? `${names.slice(0, 2).join(', ')} e outros` : names.join(', ');
      }
      function showGTyping(ref, n, on) {
        if (!TY.g.has(ref)) TY.g.set(ref, new Map());
        const m = TY.g.get(ref);
        clearTimeout(m.get(n));
        m.delete(n);
        if (on) m.set(n, setTimeout(() => showGTyping(ref, n, false), 6000));
        if (S.tab === 'chat') renderList();
        typingBubble();
      }
      function typingBubble() {
        const box = $('ccMsgs');
        let b = $('ccTyping');
        const gNames = isG(S.open) ? gTypers(S.open) : '';
        if (box && S.open && (TY.who.has(S.open) || gNames)) {
          if (!b) { b = document.createElement('div'); b.id = 'ccTyping'; b.className = 'cc-row'; }
          b.innerHTML = `<div class="cc-m cc-typing">${gNames ? `<span class="cc-tyn">${esc(gNames)}</span>` : ''}<i></i><i></i><i></i></div>`;
          const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
          box.appendChild(b);
          if (atBottom) box.scrollTop = box.scrollHeight;
        } else if (b) b.remove();
      }
      function typingSend(on) {
        if (!TY.ch) return;
        clearTimeout(TY.idle);
        if (!on) {
          if (TY.to) { TY.ch.send({type: 'broadcast', event: 'typing', payload: {nint: '9999', to: TY.to, isTyping: false}}); TY.to = ''; TY.sentAt = 0; }
          return;
        }
        if (TY.to && TY.to !== S.open) typingSend(false);
        if (Date.now() - TY.sentAt > 2500) {
          TY.ch.send({type: 'broadcast', event: 'typing', payload: {nint: '9999', to: S.open, isTyping: true}});
          TY.sentAt = Date.now(); TY.to = S.open;
        }
        TY.idle = setTimeout(() => typingSend(false), 3000);
      }
      function typingInput() {
        const v = ($('ccText')?.value || '').trim();
        if (!S.open) return;
        typingSend(!!v);
      }
      async function loadConvs() {
        S.convs = await rpc('cb360_chat_central_conversations') || [];
      }
      const isoDay = d => new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Lisbon'}).format(d);
      $('ccTo').value = isoDay(new Date());
      $('ccFrom').value = isoDay(new Date(Date.now() - 29 * 864e5));
      async function loadInem() {
        S.inem = await rpc('cb360_chat_central_inem', {p_from: $('ccFrom').value || null, p_to: $('ccTo').value || null}) || [];
      }
      async function loadInemToday() {
        const d = isoDay(new Date());
        try { S.inemToday = await rpc('cb360_chat_central_inem', {p_from: d, p_to: d}) || []; }
        catch (e) { S.inemToday = null; }
      }
      async function changePeriod() {
        const a = $('ccFrom').value, b = $('ccTo').value;
        if (a && b && a > b) return popup('popup-danger', 'A data "De" tem de ser antes da data "Até".');
        if (a && b && (new Date(b) - new Date(a)) / 864e5 > 366) return popup('popup-danger', 'O período máximo é de 1 ano.');
        try { await loadInem(); S.openInem = null; renderList(); renderInem(); }
        catch (e) { console.error('[CHAT INTERNO] período:', e); popup('popup-danger', 'Não foi possível carregar as saídas desse período.'); }
      }
      async function load(quiet) {
        if (!corp() || typeof getSupabaseHeaders !== 'function') return;
        S.lastLoad = Date.now();
        try {
          await Promise.all([loadConvs(), loadGroups(), loadInem(), loadElems(), loadInemToday(), loadReqs().catch(e => console.warn('[PEDIDOS]', e))]);
          renderList();
          if (S.tab === 'chat' && S.filt && S.filt !== 'unread') loadFound();
          if (S.tab === 'chat' && S.open) await openChat(S.open, true);
          if (S.tab === 'inem' && S.openInem && !S.busy) renderInem();
          refreshBadge();
        } catch (e) {
          console.error('[CHAT INTERNO]', e);
          if (!quiet) $('ccList').innerHTML = `<div class="cc-empty">${/acesso/i.test(e.message) ? 'Sem acesso ao Chat Interno.' : 'Não foi possível carregar o Chat Interno.'}</div>`;
        }
      }
      $('ccMain').addEventListener('click', e => {
        const b = e.target.closest('[data-editgrp]');
        if (b) openGroupEditor(b.dataset.editgrp);
        const bc = e.target.closest('[data-editcom]');
        if (bc) openCommunityEditor(bc.dataset.editcom);
      });
      /* ===== REENCAMINHAR: envia a mesma mensagem (texto, foto, áudio ou ficheiro) como «Central» a elementos e grupos ===== */
      const fwText = m => m.message_type === 'image' ? '📷 Foto' : m.message_type === 'audio' ? '🎤 Áudio' : m.message_type === 'file' ? '📎 ' + (m.file_name || 'Ficheiro') : (m.message || '');
      function openForward(m) {
        const MAXT = 20, sel = new Set();
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        const cap = m.message && m.message_type !== 'text' && !/^(Enviou uma foto|Enviou um áudio|Ficheiro: |Documento PDF: )/.test(m.message) ? '\n' + m.message : '';
        ov.innerHTML = `
          <div class="cc-gm">
            <div class="cc-gm-h"><b>Reencaminhar mensagem</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
            <div class="cc-gm-b">
              <div class="cc-fw-prev">${esc((fwText(m) + cap).slice(0, 400))}</div>
              <label class="l">Enviar para</label>
              <input type="search" id="ccFwQ" placeholder="Procurar nº, nome ou grupo" autocomplete="off">
              <div class="cc-gm-list" id="ccFwList"></div>
              <div class="cc-gm-n" id="ccFwN"></div>
            </div>
            <div class="cc-gm-f">
              <button type="button" class="cc-btn sec" data-x="1" style="margin-left:auto">Cancelar</button>
              <button type="button" class="cc-btn" data-go="1" disabled>${MI('forward')}Reencaminhar</button>
            </div>
          </div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        const cnt = () => {
          $('ccFwN').textContent = sel.size ? `${sel.size} destino${sel.size === 1 ? '' : 's'} · sai como «Central», com notificação no telemóvel` : `Escolha até ${MAXT} destinos.`;
          ov.querySelector('[data-go]').disabled = !sel.size;
        };
        const draw = () => {
          const q = norm($('ccFwQ').value);
          const gs = S.groups.filter(g => !q || norm(g.name).includes(q));
          const es = S.elems.filter(e => !q || norm(`${e.n_int} ${e.name}`).includes(q));
          const it = (ref, avh, name, small) => `<label class="cc-gm-it"><input type="checkbox" data-ref="${esc(ref)}" ${sel.has(ref) ? 'checked' : ''}>${avh}<span>${esc(name)}</span><small>${esc(small)}</small></label>`;
          $('ccFwList').innerHTML = (gs.length ? `<div class="cc-gm-sec">Grupos</div>` + gs.map(g => it(g.ref, avG(), g.name, `${gMembers(g)} membros`)).join('') : '')
            + (es.length ? `<div class="cc-gm-sec">Elementos</div>` + es.map(e => it(short(e.n_int), av(e.n_int), e.name, e.n_int)).join('') : '')
            || '<div class="cc-empty">Nada encontrado.</div>';
          hydratePhotos($('ccFwList'));
          cnt();
        };
        draw();
        $('ccFwQ').addEventListener('input', draw);
        $('ccFwQ').focus();
        $('ccFwList').addEventListener('change', e => {
          const cb = e.target.closest('input[data-ref]');
          if (!cb) return;
          if (cb.checked && sel.size >= MAXT) { cb.checked = false; return popup('popup-danger', `No máximo ${MAXT} destinos de cada vez.`); }
          if (cb.checked) sel.add(cb.dataset.ref); else sel.delete(cb.dataset.ref);
          cnt();
        });
        ov.addEventListener('click', async e => {
          if (e.target === ov || e.target.closest('[data-x]')) return ov.remove();
          const go = e.target.closest('[data-go]');
          if (!go || go.disabled) return;
          go.disabled = true; go.lastChild.textContent = 'A enviar…';
          const type = ['image', 'audio', 'file'].includes(m.message_type) && m.file_url ? m.message_type : 'text';
          const args = type === 'text' ? {p_text: m.message || '', p_type: 'text'} : {p_text: m.message || '', p_type: type, p_file_url: m.file_url, p_file_name: m.file_name || null};
          let ok = 0, fail = 0;
          const sent = [];
          for (const ref of sel) {
            try { const row = await sendRow(ref, args); ok++; sent.push([ref, row?.id]); }
            catch (err) { fail++; console.error('[CHAT INTERNO] reencaminhar:', ref, err); }
          }
          /* SQL 103: etiqueta "Reencaminhada" (a Mobile mostra a seta; o Online o texto) */
          const ids = sent.map(x => Number(x[1])).filter(Boolean);
          if (ids.length) await rpc('cb360_chat_central_mark_forwarded', {p_ids: ids}).catch(e => console.warn('[CHAT INTERNO] marcar reencaminhada:', e));
          sent.forEach(([ref, id]) => afterSend(ref, [id], fwText(m)));
          ov.remove();
          if (fail) popup('popup-danger', `Reencaminhada para ${ok}; falhou para ${fail}.`);
          else popup('popup-success', ok === 1 ? 'Mensagem reencaminhada.' : `Mensagem reencaminhada para ${ok} destinos.`);
        });
      }
      /* ===== MENSAGEM FIXADA (SQL 109/110) ===== */
      function drawPin() {
        const bar = $('ccPin');
        if (!bar) return;
        const p = S.pinned;
        bar.hidden = !p;
        if (!p) { bar.innerHTML = ''; return; }
        const t = p.message_type === 'poll' ? `📊 ${(p.payload && p.payload.question) || p.message}` : p.message_type === 'image' ? '📷 Foto' : p.message_type === 'audio' ? '🎤 Áudio'
          : p.message_type === 'file' ? `📎 ${p.file_name || 'Ficheiro'}` : p.message_type === 'inem' ? '🚨 Saída INEM' : (p.message || '');
        bar.innerHTML = `${MI('push_pin')}<span class="t"><b>${esc(p.sender_name || '')}:</b> ${esc(t)}</span><button type="button" data-unpin="1" title="Desafixar">${MI('close')}</button>`;
      }
      async function pinMsg(id, pin) {
        try { await rpc('cb360_chat_pin_message', {p_id: Number(id), p_pin: pin, p_as_central: true}); }
        catch (e) { return popup('popup-danger', 'Não foi possível ' + (pin ? 'fixar' : 'desafixar') + ': ' + e.message); }
        if (S.open) openChat(S.open, true);
      }
      /* ===== SONDAGENS (SQL 109/110) ===== */
      async function votePoll(id, idx) {
        const m = S.msgs.find(x => String(x.id) === String(id));
        if (!m) return;
        const p = m.payload || {}, cur = new Set((p.votes || {})['9999'] || []);
        let next;
        if (p.multi) { if (cur.has(idx)) cur.delete(idx); else cur.add(idx); next = [...cur]; }
        else next = cur.has(idx) ? [] : [idx];
        try {
          const votes = await rpc('cb360_chat_poll_vote', {p_id: Number(id), p_options: next, p_as_central: true});
          m.payload = {...p, votes: votes || {}};
          document.querySelectorAll(`#page-central-chat [data-poll="${id}"]`).forEach(el => { el.innerHTML = pollHTML(m); hydratePhotos(el); });
          if (page.querySelector(`.cc-gm-ov[data-pollv="${id}"]`)) openPollVotes(id);
        } catch (e) { popup('popup-danger', 'Não foi possível votar: ' + e.message); }
      }
      function openPollEditor() {
        const n = S.open;
        if (!n) return;
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.innerHTML = `
          <div class="cc-gm">
            <div class="cc-gm-h"><b>${MI('poll')} Nova sondagem</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
            <div class="cc-gm-b">
              <label class="l">Pergunta</label>
              <input type="text" id="ccPlQ" maxlength="200" placeholder="Ex.: Quem pode reforçar no sábado?">
              <label class="l">Opções (2 a 12)</label>
              <div id="ccPlOpts" style="display:flex;flex-direction:column;gap:6px"></div>
              <button type="button" class="cc-btn sec" id="ccPlAdd" style="align-self:flex-start">${MI('add')}Adicionar opção</button>
              <label class="cc-gm-sw"><input type="checkbox" id="ccPlMulti"><div><b>Várias respostas</b><span>Cada pessoa pode escolher mais de uma opção.</span></div></label>
            </div>
            <div class="cc-gm-f">
              <button type="button" class="cc-btn sec" data-x="1" style="margin-left:auto">Cancelar</button>
              <button type="button" class="cc-btn" data-go="1">${MI('send')}Enviar</button>
            </div>
          </div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        const box = $('ccPlOpts');
        const renum = () => [...box.children].forEach((r, i) => { r.querySelector('input').placeholder = `Opção ${i + 1}`; r.querySelector('button').style.visibility = box.children.length > 2 ? '' : 'hidden'; $('ccPlAdd').style.display = box.children.length >= 12 ? 'none' : ''; });
        const add = () => {
          if (box.children.length >= 12) return;
          const r = document.createElement('div');
          r.style.cssText = 'display:flex;gap:6px;align-items:center';
          r.innerHTML = `<input type="text" maxlength="100" style="flex:1">${'<button type="button" class="cc-btn sec" title="Tirar">' + MI('close') + '</button>'}`;
          r.querySelector('button').onclick = () => { if (box.children.length > 2) { r.remove(); renum(); } };
          box.appendChild(r); renum();
        };
        add(); add();
        $('ccPlAdd').onclick = () => { add(); box.lastChild.querySelector('input').focus(); };
        $('ccPlQ').focus();
        ov.addEventListener('click', async e => {
          if (e.target === ov || e.target.closest('[data-x]')) return ov.remove();
          const go = e.target.closest('[data-go]');
          if (!go || go.disabled) return;
          const q = $('ccPlQ').value.trim(), opts = [...box.querySelectorAll('input')].map(i => i.value.trim()).filter(Boolean);
          if (!q) return popup('popup-danger', 'Escreva a pergunta.');
          if (opts.length < 2) return popup('popup-danger', 'Escreva pelo menos duas opções.');
          go.disabled = true;
          try {
            const id = await rpc('cb360_chat_central_poll_send', {p_ref: n, p_question: q, p_options: opts, p_multi: $('ccPlMulti').checked});
            ov.remove();
            afterSend(n, [id], `📊 Sondagem: ${q}`);
          } catch (err) { go.disabled = false; popup('popup-danger', 'Não foi possível enviar a sondagem: ' + err.message); }
        });
      }
      /* ===== MENÇÕES @ nos grupos: lista dos membros ao escrever "@" ===== */
      const MB = {sel: 0, rows: [], picked: []};
      function mbQuery() {
        const ta = $('ccText');
        if (!ta || !isG(S.open)) return null;
        const pos = ta.selectionStart ?? ta.value.length, m = ta.value.slice(0, pos).match(/(^|\s)@([^\s@]{0,30})$/);
        return m ? {q: m[2], start: pos - m[2].length - 1, end: pos} : null;
      }
      function mbHide() { const b = $('ccMb'); if (b) b.hidden = true; MB.rows = []; }
      function mbShow() {
        const b = $('ccMb'), mq = mbQuery();
        if (!b || !mq) return mbHide();
        const g = gOf(S.open), q = norm(mq.q);
        MB.rows = ((g && g.members) || []).map(short).filter(x => x !== '9999').map(x => ({n: x, name: elemName(x)}))
          .filter(x => !q || norm(`${x.name} ${x.n}`).includes(q)).slice(0, 30);
        if (!MB.rows.length) return mbHide();
        MB.sel = Math.min(MB.sel, MB.rows.length - 1);
        b.innerHTML = MB.rows.map((x, i) => `<div data-i="${i}" class="${i === MB.sel ? 'sel' : ''}">${MI('alternate_email')}${esc(x.name)}<small>${esc(x.n)}</small></div>`).join('');
        b.hidden = false;
        b.onmousedown = e => e.preventDefault();
        b.onclick = e => { const d = e.target.closest('[data-i]'); if (d) mbPick(MB.rows[Number(d.dataset.i)]); };
      }
      function mbPick(x) {
        const ta = $('ccText'), mq = mbQuery();
        if (!ta || !mq || !x) return mbHide();
        ta.value = ta.value.slice(0, mq.start) + `@${x.name} ` + ta.value.slice(mq.end);
        const c = mq.start + x.name.length + 2;
        ta.setSelectionRange(c, c); ta.focus(); growText();
        if (!MB.picked.some(y => y.n === x.n)) MB.picked.push(x);
        mbHide();
      }
      function mbKey(e) {
        const b = $('ccMb');
        if (!b || b.hidden || !MB.rows.length) return false;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); MB.sel = (MB.sel + (e.key === 'ArrowDown' ? 1 : -1) + MB.rows.length) % MB.rows.length; mbShow(); return true; }
        if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); mbPick(MB.rows[MB.sel]); return true; }
        if (e.key === 'Escape') { e.preventDefault(); mbHide(); return true; }
        return false;
      }
      /* menções que ficaram no texto: notificadas mesmo com o grupo silenciado */
      function takeMentions(text) {
        const out = MB.picked.filter(x => String(text || '').includes(`@${x.name}`)).map(x => x.n);
        MB.picked = [];
        return out;
      }
      /* ===== COMUNIDADES (SQL 106): nome, descrição, grupos (os que a Central gere) e administradores ===== */
      function openCommunityEditor(id) {
        const c = id ? comById(id) : null;
        const ann = c ? S.groups.find(g => g.ref === c.announce_ref) : null;
        const selG = new Set((c?.groups || []).map(x => String(x.id)));
        const adm = new Set((c?.admins || []).map(short).filter(n => n !== '9999'));
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.innerHTML = `
          <div class="cc-gm">
            <div class="cc-gm-h"><b>${c ? 'Editar comunidade' : 'Nova comunidade'}</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
            <div class="cc-gm-b" style="overflow-y:auto">
              <label class="l">Nome da comunidade</label>
              <input type="text" id="ccCmName" maxlength="60" value="${esc(c ? c.name : '')}" placeholder="Ex.: Corpo Ativo">
              <label class="l">Descrição (opcional)</label>
              <textarea class="cc-gm-ta" id="ccCmDesc" maxlength="300" placeholder="Para que serve a comunidade">${esc(c?.description || '')}</textarea>
              <label class="l">Grupos da comunidade</label>
              <div class="cc-gm-list" id="ccCmGroups" style="max-height:180px;min-height:60px"></div>
              ${c ? `<label class="l">Administradores (escrevem nos avisos e gerem a comunidade)</label>
              <input type="search" id="ccCmQ" placeholder="Procurar nº ou nome" autocomplete="off">
              <div class="cc-gm-list" id="ccCmAdm" style="max-height:180px;min-height:60px"></div>` : ''}
              <div class="cc-gm-n" id="ccCmN">${c ? '' : 'Todos os membros dos grupos escolhidos entram nos avisos da comunidade. Depois de criar, pode escolher mais administradores.'}</div>
            </div>
            <div class="cc-gm-f">
              ${c ? '<button type="button" class="cc-gm-del" data-del="1">Apagar comunidade</button>' : ''}
              <button type="button" class="cc-btn sec" data-x="1" style="${c ? '' : 'margin-left:auto'}">Cancelar</button>
              <button type="button" class="cc-btn" data-save="1">${MI('save')}Guardar</button>
            </div>
          </div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        /* grupos possíveis: os da comunidade e os que a Central gere sem comunidade */
        const opts = S.groups.filter(g => !g.is_announce && g.can_manage && (!g.community_id || (c && String(g.community_id) === String(c.id))))
          .map(g => ({id: String(g.id), name: g.name, n: gMembers(g), ok: true}));
        (c?.groups || []).forEach(x => { if (!opts.some(o => o.id === String(x.id))) opts.push({id: String(x.id), name: x.name, n: x.members, ok: false}); });
        $('ccCmGroups').innerHTML = opts.map(o => `<label class="cc-gm-it${o.ok ? '' : ' dis'}" ${o.ok ? '' : 'title="A Central não gere este grupo: fica na comunidade"'}><input type="checkbox" data-g="${esc(o.id)}" ${selG.has(o.id) ? 'checked' : ''} ${o.ok ? '' : 'disabled'}>${avG()}<span>${esc(o.name)}</span><small>${o.n} membros</small></label>`).join('')
          || '<div class="cc-empty">Não há grupos que a Central gira. Crie primeiro os grupos.</div>';
        hydratePhotos($('ccCmGroups'));
        $('ccCmGroups').addEventListener('change', e => { const cb = e.target.closest('input[data-g]'); if (cb) { if (cb.checked) selG.add(cb.dataset.g); else selG.delete(cb.dataset.g); } });
        if (c) {
          const people = ((ann && ann.members) || []).map(short).filter(n => n !== '9999');
          const drawA = () => {
            const q = norm($('ccCmQ').value);
            const rows = people.map(n => ({n, name: elemName(n)})).filter(x => !q || norm(`${x.n} ${x.name}`).includes(q));
            $('ccCmAdm').innerHTML = rows.map(x => `<label class="cc-gm-it"><input type="checkbox" data-a="${esc(x.n)}" ${adm.has(x.n) ? 'checked' : ''}>${av(x.n)}<span>${esc(x.name)}</span><small>${esc(x.n)}</small></label>`).join('')
              || '<div class="cc-empty">Sem membros.</div>';
            hydratePhotos($('ccCmAdm'));
            $('ccCmN').textContent = `${adm.size} administrador${adm.size === 1 ? '' : 'es'} além da Central`;
          };
          drawA();
          $('ccCmQ').addEventListener('input', drawA);
          $('ccCmAdm').addEventListener('change', e => { const cb = e.target.closest('input[data-a]'); if (!cb) return; if (cb.checked) adm.add(cb.dataset.a); else adm.delete(cb.dataset.a); $('ccCmN').textContent = `${adm.size} administrador${adm.size === 1 ? '' : 'es'} além da Central`; });
        }
        const close = () => ov.remove();
        ov.addEventListener('click', async e => {
          if (e.target === ov || e.target.closest('[data-x]')) return close();
          if (e.target.closest('[data-save]')) {
            const name = $('ccCmName').value.trim();
            if (!name) return popup('popup-danger', 'Escreva o nome da comunidade.');
            try {
              const cid = await rpc('cb360_chat_community_save', {p_id: c ? c.id : null, p_name: name, p_description: $('ccCmDesc').value.trim(),
                p_groups: [...selG].map(Number), p_admins: c ? [...adm] : null, p_as_central: true});
              close();
              await loadGroups();
              const nc = comById(cid);
              nc && S.tab === 'chat' ? openChat(nc.announce_ref) : renderList();
              popup('popup-success', c ? 'Comunidade atualizada.' : 'Comunidade criada.');
            } catch (err) { console.error('[CHAT INTERNO] comunidade:', err); popup('popup-danger', 'Não foi possível guardar a comunidade: ' + err.message); }
            return;
          }
          const del = e.target.closest('[data-del]');
          if (del && c) {
            if (del.dataset.sure !== '1') { del.dataset.sure = '1'; del.textContent = 'Confirmar: apagar a comunidade?'; return; }
            try {
              await rpc('cb360_chat_community_archive', {p_id: c.id, p_as_central: true});
              close();
              await loadGroups();
              if (S.open === c.announce_ref) { S.open = null; $('ccMain').dataset.view = ''; }
              renderList();
              popup('popup-success', 'Comunidade apagada. Os grupos continuam a existir.');
            } catch (err) { console.error('[CHAT INTERNO] apagar comunidade:', err); popup('popup-danger', 'Não foi possível apagar a comunidade.'); }
          }
        });
      }
      function openGroupEditor(ref) {
        const g = ref ? gOf(ref) : null;
        const sel = new Set((g?.members || []).map(short).filter(n => n !== '9999'));
        const adm = new Set((g?.admins || []).map(short).filter(n => n !== '9999'));   /* a Central é sempre administradora */
        page.querySelector('.cc-gm-ov')?.remove();
        const ov = document.createElement('div');
        ov.className = 'cc-gm-ov';
        ov.innerHTML = `
          <div class="cc-gm">
            <div class="cc-gm-h"><b>${g ? 'Editar grupo' : 'Novo grupo'}</b><button type="button" class="cc-btn sec" data-x="1">${MI('close')}</button></div>
            <div class="cc-gm-b">
              <label class="l">Nome do grupo</label>
              <input type="text" id="ccGmName" maxlength="60" value="${esc(g ? g.name : '')}" placeholder="Ex.: Equipa EIP 01">
              <label class="cc-gm-sw"><input type="checkbox" id="ccGmAv" ${g?.only_admins_write ? 'checked' : ''}><div><b>Grupo de avisos</b><span>Só os administradores escrevem; os outros membros leem e reagem.</span></div></label>
              <label class="l">Membros e administradores</label>
              <input type="search" id="ccGmQ" placeholder="Procurar nº ou nome" autocomplete="off">
              <div class="cc-gm-list" id="ccGmList"></div>
              <div class="cc-gm-n" id="ccGmN"></div>
            </div>
            <div class="cc-gm-f">
              ${g ? '<button type="button" class="cc-gm-del" data-del="1">Apagar grupo</button>' : ''}
              <button type="button" class="cc-btn sec" data-x="1" style="${g ? '' : 'margin-left:auto'}">Cancelar</button>
              <button type="button" class="cc-btn" data-save="1">${MI('save')}Guardar</button>
            </div>
          </div>`;
        page.querySelector('.wsms-card').style.position = 'relative';
        page.querySelector('.wsms-card').appendChild(ov);
        const draw = () => {
          const q = norm($('ccGmQ').value);
          const rows = S.elems.filter(e => !q || norm(`${e.n_int} ${e.name}`).includes(q));
          $('ccGmList').innerHTML = rows.map(e => `
            <label class="cc-gm-it"><input type="checkbox" data-n="${esc(e.n_int)}" ${sel.has(short(e.n_int)) ? 'checked' : ''}>${av(e.n_int)}<span>${esc(e.name)}</span>
              <span class="cc-adm ${!sel.has(short(e.n_int)) ? 'off' : adm.has(short(e.n_int)) ? 'on' : ''}" title="Administrador do grupo: gere o grupo e escreve nos avisos"><input type="checkbox" data-adm="${esc(e.n_int)}" ${adm.has(short(e.n_int)) ? 'checked' : ''}>Admin</span><small>${esc(e.n_int)}</small></label>`).join('')
            || '<div class="cc-empty">Nenhum elemento encontrado.</div>';
          hydratePhotos($('ccGmList'));
          $('ccGmN').textContent = gmCount();
        };
        const gmCount = () => { const a = [...adm].filter(n => sel.has(n)).length; return `${sel.size} elemento${sel.size === 1 ? '' : 's'} · ${a} administrador${a === 1 ? '' : 'es'} além da Central · a Central fica sempre no grupo e é administradora`; };
        draw();
        $('ccGmQ').addEventListener('input', draw);
        $('ccGmList').addEventListener('click', e => {   /* o "Admin" não pode marcar/desmarcar o membro */
          const pill = e.target.closest('.cc-adm');
          if (!pill || e.target.matches('input[data-adm]')) return;
          e.preventDefault();
          const ab = pill.querySelector('input[data-adm]');
          ab.checked = !ab.checked;
          ab.dispatchEvent(new Event('change', {bubbles: true}));
        });
        $('ccGmList').addEventListener('change', e => {
          const ab = e.target.closest('input[data-adm]');
          if (ab) {
            const k = short(ab.dataset.adm);
            if (ab.checked) adm.add(k); else adm.delete(k);
            ab.parentNode.classList.toggle('on', ab.checked);
            $('ccGmN').textContent = gmCount();
            return;
          }
          const cb = e.target.closest('input[data-n]');
          if (!cb) return;
          const k = short(cb.dataset.n);
          if (cb.checked) sel.add(k); else { sel.delete(k); adm.delete(k); }
          const pill = cb.parentNode.querySelector('.cc-adm');
          if (pill) { pill.className = `cc-adm ${!cb.checked ? 'off' : adm.has(k) ? 'on' : ''}`; pill.querySelector('input').checked = adm.has(k); }
          $('ccGmN').textContent = gmCount();
        });
        const close = () => ov.remove();
        ov.addEventListener('click', async e => {
          if (e.target === ov || e.target.closest('[data-x]')) return close();
          if (e.target.closest('[data-save]')) {
            const name = $('ccGmName').value.trim();
            if (!name) return popup('popup-danger', 'Escreva o nome do grupo.');
            if (!sel.size) return popup('popup-danger', 'Escolha pelo menos um elemento.');
            const members = S.elems.filter(x => sel.has(short(x.n_int))).map(x => String(x.n_int));
            const admins = S.elems.filter(x => sel.has(short(x.n_int)) && adm.has(short(x.n_int))).map(x => String(x.n_int));
            try {
              const gid = await rpc('cb360_chat_group_save', {p_id: g ? g.id : null, p_name: name, p_members: members, p_as_central: true,
                                                               p_admins: admins, p_only_admins: $('ccGmAv').checked});
              close();
              await loadGroups();
              const nref = 'g' + gid;
              S.tab === 'chat' ? openChat(nref) : renderList();
              popup('popup-success', g ? 'Grupo atualizado.' : 'Grupo criado.');
            } catch (err) { console.error('[CHAT INTERNO] grupo:', err); popup('popup-danger', 'Não foi possível guardar o grupo: ' + err.message); }
            return;
          }
          const del = e.target.closest('[data-del]');
          if (del && g) {
            if (del.dataset.sure !== '1') { del.dataset.sure = '1'; del.textContent = 'Confirmar: apagar para todos?'; return; }
            try {
              await rpc('cb360_chat_group_archive', {p_id: g.id, p_as_central: true});
              close();
              await loadGroups();
              if (S.open === g.ref) { S.open = null; $('ccMain').dataset.view = ''; }
              renderList();
              popup('popup-success', 'Grupo apagado.');
            } catch (err) { console.error('[CHAT INTERNO] apagar grupo:', err); popup('popup-danger', 'Não foi possível apagar o grupo.'); }
          }
        });
        setTimeout(() => $('ccGmName').focus(), 30);
      }
      page.querySelector('.cc-tabs').addEventListener('click', e => {
        const b = e.target.closest('[data-tab]');
        if (!b || b.dataset.tab === S.tab) return;
        S.tab = b.dataset.tab;
        page.querySelectorAll('.cc-tab').forEach(x => x.classList.toggle('on', x === b));
        $('ccSearch').placeholder = S.tab === 'chat' ? 'Procurar nº ou nome' : S.tab === 'req' ? 'Procurar nº, nome ou material' : 'Procurar CODU, local, situação ou elemento';
        $('ccPeriod').hidden = S.tab !== 'inem';
        $('ccFwrap').hidden = S.tab !== 'chat';
        page.querySelector('.cc-srow').dataset.tab = S.tab;
        addMenu(false);
        $('ccMain').dataset.view = '';
        $('ccMain').innerHTML = `<div class="cc-empty" style="margin:auto">${S.tab === 'chat' ? 'Escolha uma conversa à esquerda.' : S.tab === 'req' ? 'A carregar os pedidos…' : 'Escolha uma saída à esquerda.'}</div>`;
        S.open = null; S.openInem = null;
        renderList();
        if (S.tab === 'req') loadReqs().then(renderList).catch(e => console.error('[PEDIDOS]', e));
      });
      $('ccReload').addEventListener('click', () => load(false));
      $('ccFrom').addEventListener('change', changePeriod);
      $('ccTo').addEventListener('change', changePeriod);
      $('ccSearch').addEventListener('input', e => { S.q = e.target.value; renderList(); });
      $('ccMain').addEventListener('click', e => {
        const k = e.target.closest('[data-go]');
        if (!k) return;
        if (k.dataset.go === 'unread') {
          const c = S.convs.find(x => x.unread > 0);
          if (c) openChat(short(c.n_int));
          else { const g = S.groups.find(x => S.gunread[x.ref] > 0); if (g) openChat(g.ref); }
        }
        else if (k.dataset.go === 'inem') page.querySelector('.cc-tab[data-tab="inem"]')?.click();
      });
      $('ccFilt').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) setFilt(b.dataset.f); });
      /* botão + ao lado da pesquisa: Novo grupo / Nova comunidade */
      const addMenu = on => { $('ccAddMenu').hidden = !on; $('ccAdd').classList.toggle('on', on); };
      $('ccAdd').addEventListener('click', e => { e.stopPropagation(); addMenu($('ccAddMenu').hidden); });
      $('ccAddMenu').addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        addMenu(false);
        if (b.dataset.newgrp) openGroupEditor(null); else openCommunityEditor(null);
      });
      document.addEventListener('click', e => { if (!$('ccAddMenu').hidden && !e.target.closest('#ccAddMenu, #ccAdd')) addMenu(false); });
      /* filtros numa linha: a roda do rato desliza para os lados */
      $('ccFilt').addEventListener('wheel', e => {
        const f = $('ccFilt');
        if (f.scrollWidth <= f.clientWidth || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
        e.preventDefault(); f.scrollLeft += e.deltaY;
      }, {passive: false});
      /* setas de cada lado: ficam esbatidas quando não há mais filtros desse lado */
      const fNav = () => {
        const f = $('ccFilt');
        $('ccFl').disabled = f.scrollLeft <= 2;
        $('ccFr').disabled = f.scrollLeft + f.clientWidth >= f.scrollWidth - 2;
      };
      $('ccFilt').addEventListener('scroll', fNav);
      window.addEventListener('resize', fNav);
      /* cada seta avança até ao filtro seguinte que está cortado, e pára sempre no início/fim de um filtro */
      const fGo = d => {
        const f = $('ccFilt'), x = f.scrollLeft, w = f.clientWidth, max = f.scrollWidth - w;
        const cs = [...f.children].map(c => ({a: c.offsetLeft - f.offsetLeft, b: c.offsetLeft - f.offsetLeft + c.offsetWidth}));
        let to;
        if (d > 0) { const c = cs.find(c => c.b > x + w + 1); to = c ? c.a : max; }                  /* o filtro cortado à direita passa a ser o primeiro */
        else { const c = cs.find(c => c.b > x - w + 1); to = c && c.a < x - 1 ? c.a : 0; }   /* recua uma página, até ao início de um filtro */
        f.scrollTo({left: Math.max(0, Math.min(max, to))});
      };
      $('ccFl').addEventListener('click', () => fGo(-1));
      $('ccFr').addEventListener('click', () => fGo(1));
      $('ccList').addEventListener('click', e => {
        const cm = e.target.closest('[data-cm]');
        if (cm) {
          e.stopPropagation();
          if (!cm.classList.contains('open')) return convMenu(cm);
          page.querySelectorAll('.cc-cm').forEach(x => x.remove());
          return cm.classList.remove('open');
        }
        if (e.target.closest('.cc-cm')) return;
        if (e.target.closest('[data-arch]')) { S.showArch = !S.showArch; return renderList(); }
        const fr = e.target.closest('.cc-it[data-msg]');
        if (fr) { const id = fr.dataset.msg; return openChat(fr.dataset.n).then(() => gotoMsg(id)); }
        const it = e.target.closest('.cc-it');
        if (!it || it.classList.contains('cc-out')) return;
        if (it.dataset.n) openChat(it.dataset.n);
        else if (it.dataset.g) { S.openInem = it.dataset.g; S.open = null; renderList(); renderInem(); }
      });
      let wasActive = false, timer = 0;
      const rtOk = () => !!(S.rt && S.rt.ok());
      const check = () => {
        const active = page.classList.contains('active');
        if (active && !wasActive) { typingStart(); load(false); clearInterval(timer); timer = setInterval(() => { if (!document.hidden && (!rtOk() || Date.now() - (S.lastLoad || 0) > 60000)) load(true); }, 10000); }
        if (!active && wasActive) { clearInterval(timer); typingStopListening(); }
        wasActive = active;
      };
      new MutationObserver(check).observe(page, {attributes: true, attributeFilter: ['class']});
      const topBtn = $('centralChatBtn'), topBadge = $('centralChatBadge');
      function showTop(n) {
        if (!topBtn) return;
        topBtn.style.display = '';
        topBadge.style.display = '';
        topBadge.textContent = n > 99 ? '99+' : n;
        topBtn.classList.toggle('has-notif', n > 0);
        topBtn.title = n ? `Chat Interno · ${n} por ler` : 'Chat Interno';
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
          if (/acesso/i.test(e.message)) {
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
        setTimeout(() => { refreshBadge().then(() => { if (S.allowed) { watchNew(); startRT(); startSeenRT(); } }); }, 300);
        setInterval(() => { if (!document.hidden && !rtOk()) { refreshBadge(); watchNew(); } }, 30000);
      }
      function startRT() {
        if (S.rt || !window.cb360RT) return;
        S.rt = window.cb360RT.on('central', () => {
          if (S.allowed === false) return;
          watchNew();
          if (page.classList.contains('active') && !document.hidden) {
            S.lastLoad = Date.now();
            if (S.tab === 'chat' && S.open) openChat(S.open, true);
            else if (S.tab === 'chat') loadInemToday().then(() => renderList()).catch(() => {});
            if (S.tab === 'inem' && !S.busy) loadInem().then(() => { renderList(); if (S.openInem) renderInem(); }).catch(() => {});
          }
        });
      }
      const seen = {ready: false, unread: new Map()};
      async function watchNew() {
        if (S.allowed === false || !corp()) return;
        try {
          const before = new Map(seen.unread);
          await Promise.all([loadConvs(), loadGroups()]);
          const pageOn = page.classList.contains('active') && !document.hidden;
          S.convs.forEach(c => {
            const n = short(c.n_int), u = c.unread || 0;
            if (seen.ready && u > (before.get(n) || 0) && !c.last_from_central && !(pageOn && S.tab === 'chat' && S.open === n)) toast(c);
            seen.unread.set(n, u);
          });
          S.groups.forEach(g => {
            const u = S.gunread[g.ref] || 0;
            if (seen.ready && u > (before.get(g.ref) || 0) && !(pageOn && S.tab === 'chat' && S.open === g.ref))
              toast({n_int: g.ref, name: g.name, group: true, last_text: 'Nova mensagem no grupo', last_type: 'text', last_at: new Date().toISOString()});
            seen.unread.set(g.ref, u);
          });
          seen.ready = true;
          if (page.classList.contains('active')) renderList();
          refreshBadge();
        } catch (e) {}
      }
      function beep() {
        try {
          const A = window.AudioContext || window.webkitAudioContext;
          if (!A) return;
          const ctx = beep.ctx || (beep.ctx = new A());
          if (ctx.state === 'suspended') ctx.resume();
          [[880, 0], [1320, 0.16]].forEach(([f, t]) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine'; o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
            g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.22);
            o.connect(g).connect(ctx.destination);
            o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.25);
          });
        } catch (_) {}
      }
      function ccToastCss() {
        if (!document.getElementById('cc-toast-css')) {
          const st = document.createElement('style');
          st.id = 'cc-toast-css';
          st.textContent = `
            #pa-toasts {position: fixed; top: 84px; right: 18px; z-index: 99990; display: flex; flex-direction: column; gap: 8px; pointer-events: none;}
            .cc-toast {pointer-events: auto; width: 320px; display: flex; align-items: flex-start; gap: 10px; padding: 11px 14px 11px 12px; border-radius: 10px; cursor: pointer;
              background: #fff; color: #2c3e50; border: 1px solid #f3c7c3; border-left: 5px solid #c62828; box-shadow: 0 10px 28px rgba(0,0,0,.22), 0 2px 6px rgba(0,0,0,.12);
              font-family: 'Segoe UI', sans-serif; animation: ccTIn .25s ease-out; position: relative; overflow: hidden;}
            .cc-toast.out {animation: ccTOut .3s ease-in forwards;}
            .cc-toast .cc-t-av {width: 34px; height: 34px; border-radius: 50%; background: #fdecea; color: #c62828; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex: none; overflow: hidden;}
            .cc-toast .cc-t-av img {width: 100%; height: 100%; object-fit: cover;}
            .cc-toast .cc-t-txt {flex: 1; min-width: 0;}
            .cc-toast .cc-t-txt b {display: block; font-size: 13px; color: #c62828; margin-bottom: 2px;}
            .cc-toast .cc-t-txt span {display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-size: 12.5px; line-height: 1.35;}
            .cc-toast .cc-t-txt small {display: block; font-size: 11px; color: #8a949c; margin-top: 3px;}
            .cc-toast .cc-t-x {font-size: 15px; color: #9aa3ab; line-height: 1; padding: 0 2px;}
            .cc-toast .cc-t-bar {position: absolute; left: 0; bottom: 0; height: 3px; background: #c62828; opacity: .55; animation: ccTBar linear forwards;}
            @keyframes ccTIn {from {opacity: 0; transform: translateX(30px);} to {opacity: 1; transform: none;}}
            @keyframes ccTOut {to {opacity: 0; transform: translateX(30px);}}
            @keyframes ccTBar {from {width: 100%;} to {width: 0;}}`;
          document.head.appendChild(st);
        }
      }
      function toast(c) {
        ccToastCss();
        let box = document.getElementById('pa-toasts');
        if (!box) { box = document.createElement('div'); box.id = 'pa-toasts'; document.body.appendChild(box); }
        const MS = 10000, n = short(c.n_int);
        const t = document.createElement('div');
        t.className = 'cc-toast';
        t.title = 'Abrir a conversa no Chat Interno';
        t.innerHTML = `<div class="cc-t-av">${c.group ? '<span class="material-icons" style="font-size:18px">groups</span>' : esc(n)}</div>
          <div class="cc-t-txt"><b>💬 ${esc(c.name || 'Nº ' + n)}${c.group ? ' (grupo)' : ' → Central'}</b><span>${esc(lastText(c))}</span><small>Chat Interno · ${esc(when(c.last_at))}</small></div>
          <div class="cc-t-x" title="Fechar">✕</div><div class="cc-t-bar" style="animation-duration:${MS}ms"></div>`;
        const ph = S.photos && S.photos.get(n);
        if (ph) photoBlob(ph).then(u => { t.querySelector('.cc-t-av').innerHTML = `<img src="${u}" alt="">`; }).catch(() => {});
        const close = () => { if (t.classList.contains('out')) return; t.classList.add('out'); setTimeout(() => t.remove(), 300); };
        t.addEventListener('click', e => {
          if (!e.target.closest('.cc-t-x')) {
            const b = document.querySelector('.sidebar [data-page="page-central-chat"]');
            if (b && !b.disabled) b.click();
            if (S.tab !== 'chat') page.querySelector('.cc-tab[data-tab="chat"]')?.click();
            setTimeout(() => openChat(n), 150);
          }
          close();
        });
        box.appendChild(t);
        while (box.children.length > 4) box.firstElementChild.remove();
        setTimeout(close, MS);
        beep();
      }
      check();
    })();
