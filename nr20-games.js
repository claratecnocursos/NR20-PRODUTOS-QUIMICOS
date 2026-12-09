/**
 * Games da NR 20 — atividades de fim de módulo (tipo de tela "game").
 * Registrado em window.QSGames e chamado pelo question-screen.js.
 *
 *  tanque    { items:[{ text, answer:true|false, explain }] }               Sim ou Não, enche o tanque
 *  dutos     { leftTitle, rightTitle, pairs:[{ a, b }] }                     liga os dutos (associação)
 *  detector  { items:[{ before, after, options:[3], answer, explain }] }     completa a leitura no seletor
 *  esteira   { items:[{ text, bin:'pode'|'nao', hint, icon }] }             inspeção na esteira
 *  lixeiras  { bins:[{ id, label, color, kind, icon }], items:[{ text, bin, icon, hint }] }
 *  painel    { steps:[texto na ordem certa] }                               monta a sequência no painel
 *
 * Todos aceitam: title, kicker, body, passRatio (padrão 0.6 = 60% de acertos de primeira).
 * Resultado enviado: { kind:'game', correct, hits, total, points }.
 */
(function (global) {
  'use strict';

  var ICONS = global.NR20_ICONS || {};

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function icon(name, cls) {
    var i = ICONS[name];
    if (!i) return '';
    return '<svg class="' + (cls || 'g-ico') + '" viewBox="' + i.vb + '" fill="currentColor" aria-hidden="true">' + i.body + '</svg>';
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function reflow(el) { if (el) void el.offsetWidth; }

  function makeCtx(qs, util) {
    var ctx = {
      qs: qs,
      data: qs.data || {},
      root: qs.el.querySelector('[data-qs-root]'),
      beep: function (t) { try { util.beep(t); } catch (e) {} },
      timers: [],
      offs: [],
      dead: false
    };
    ctx.later = function (fn, ms) {
      var t = setTimeout(function () { if (!ctx.dead) fn(); }, ms);
      ctx.timers.push(t);
      return t;
    };
    ctx.on = function (el, ev, fn, opt) {
      if (!el) return;
      el.addEventListener(ev, fn, opt);
      ctx.offs.push(function () { el.removeEventListener(ev, fn, opt); });
    };
    qs._gameCleanup = function () {
      ctx.dead = true;
      ctx.timers.forEach(clearTimeout);
      ctx.offs.forEach(function (f) { f(); });
    };
    return ctx;
  }

  function finish(ctx, hits, total) {
    var d = ctx.data;
    var ratio = d.passRatio != null ? Number(d.passRatio) : 0.6;
    var min = Math.ceil(total * ratio);
    var passed = hits >= min;
    var pts = 0;
    if (ctx.qs.options && ctx.qs.options.quizScoring) {
      var max = ctx.qs.options.maxPoints != null ? Number(ctx.qs.options.maxPoints) : 50;
      pts = Math.round(max * hits / Math.max(1, total));
    }
    ctx.qs._complete({ kind: 'game', correct: passed, hits: hits, total: total, points: pts, minCorrect: min });
  }

  function head(d, extra) {
    return '<header class="g-head">' +
      '<div class="g-head-copy">' +
        '<span class="g-kicker">' + esc(d.kicker || 'Game') + '</span>' +
        '<h2 class="g-title">' + esc(d.title || '') + '</h2>' +
        (d.body ? '<p class="g-lead">' + esc(d.body) + '</p>' : '') +
      '</div>' + (extra || '') + '</header>';
  }

  function feedback(el, ok, html, withNext, onNext, ctx) {
    el.className = el.className.replace(/\s*is-(ok|nok|end)\b/g, '') + (ok === null ? ' is-end' : (ok ? ' is-ok' : ' is-nok'));
    el.innerHTML = '<span class="g-fb-msg">' + html + '</span>' +
      (withNext ? '<button type="button" class="g-next" data-g-next>Continuar <b aria-hidden="true">›</b></button>' : '');
    if (withNext) {
      var b = el.querySelector('[data-g-next]');
      b.addEventListener('click', function () { ctx.beep('click'); onNext(); });
      try { b.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* ════════════════════════════════════════════════════════════════
     1) TANQUE — Sim ou Não. Cada acerto enche um gomo do tanque.
     ════════════════════════════════════════════════════════════════ */
  function tanqueHTML(d) {
    var n = (d.items || []).length;
    var segs = '';
    for (var i = 0; i < n; i++) segs += '<i class="g-tk-seg" data-tk-seg="' + i + '"><b></b></i>';
    return '<article class="qs-screen is-game g-tanque" data-qs-root data-type="game">' +
      '<div class="g-tk-gauge">' +
        '<span class="g-tk-pump" aria-hidden="true">' + icon('drop') + '</span>' +
        '<div class="g-tk-tank" aria-hidden="true">' + segs + '</div>' +
        '<span class="g-tk-cap" aria-hidden="true"></span>' +
        '<p class="g-tk-read">Nível: <b data-tk-pct>0%</b> · pergunta <b data-tk-n>1</b> de ' + n + '</p>' +
      '</div>' +
      '<div class="g-tk-q" data-tk-q aria-live="polite"></div>' +
      '<div class="g-tk-btns">' +
        '<button type="button" class="g-tk-btn is-yes" data-tk-a="1"><span aria-hidden="true">➜</span> Sim</button>' +
        '<button type="button" class="g-tk-btn is-no" data-tk-a="0"><span aria-hidden="true">➜</span> Não</button>' +
      '</div>' +
      '<div class="g-fb g-tk-fb" data-tk-fb><span class="g-fb-msg">Escolha uma ação</span></div>' +
    '</article>';
  }

  function tanqueBind(ctx) {
    var root = ctx.root;
    var items = shuffle(ctx.data.items || []);
    var i = 0, hits = 0, busy = false;
    var q = $(root, '[data-tk-q]'), fb = $(root, '[data-tk-fb]');
    var pct = $(root, '[data-tk-pct]'), num = $(root, '[data-tk-n]');
    var segs = $$(root, '[data-tk-seg]');
    var btns = $$(root, '[data-tk-a]');

    function show() {
      var it = items[i];
      q.classList.remove('is-in');
      reflow(q);
      q.innerHTML = '<p>' + esc(it.text) + '</p>';
      q.classList.add('is-in');
      num.textContent = String(i + 1);
      fb.className = 'g-fb g-tk-fb';
      fb.innerHTML = '<span class="g-fb-msg">Escolha uma ação</span>';
      btns.forEach(function (b) { b.disabled = false; b.classList.remove('is-right', 'is-wrong', 'is-dim'); });
      segs.forEach(function (s, k) { s.classList.toggle('is-next', k === i); });
      busy = false;
    }

    function answer(val) {
      if (busy || ctx.dead) return;
      busy = true;
      var it = items[i];
      var ok = (!!it.answer) === val;
      btns.forEach(function (b) {
        b.disabled = true;
        var bv = b.getAttribute('data-tk-a') === '1';
        if (bv === !!it.answer) b.classList.add('is-right');
        else if (bv === val) b.classList.add('is-wrong');
        else b.classList.add('is-dim');
      });
      segs[i].classList.remove('is-next');
      segs[i].classList.add(ok ? 'is-full' : 'is-miss');
      if (ok) hits += 1;
      pct.textContent = Math.round((hits / items.length) * 100) + '%';
      ctx.beep(ok ? 'ok' : 'nok');
      var msg = (ok ? '<b>Certo!</b> ' : '<b>Resposta: ' + (it.answer ? 'Sim' : 'Não') + '.</b> ') + esc(it.explain || '');
      if (ok) {
        feedback(fb, true, msg, false);
        ctx.later(next, 1900);
      } else {
        root.classList.remove('is-shake'); reflow(root); root.classList.add('is-shake');
        feedback(fb, false, msg, true, next, ctx);
      }
    }

    function next() {
      if (ctx.dead) return;
      i += 1;
      if (i >= items.length) end();
      else show();
    }

    function end() {
      root.classList.add('is-done');
      segs.forEach(function (s) { s.classList.remove('is-next'); });
      feedback(fb, null, '<b>Tanque abastecido!</b> Você acertou ' + hits + ' de ' + items.length + '.', false);
      ctx.beep('end');
      ctx.later(function () { finish(ctx, hits, items.length); }, 700);
    }

    btns.forEach(function (b) {
      ctx.on(b, 'click', function () { answer(b.getAttribute('data-tk-a') === '1'); });
    });
    show();
  }

  /* ════════════════════════════════════════════════════════════════
     2) DUTOS — ligue cada item ao par certo; o duto se enche de líquido.
     ════════════════════════════════════════════════════════════════ */
  var PIPE_COLORS = ['#00d1c1', '#a259ff', '#ffb703', '#ff5d8f', '#3d8bff', '#2fd47a', '#ff8a3d'];

  function dutosHTML(d) {
    var pairs = d.pairs || [];
    var hud = '<div class="g-du-hud" aria-hidden="true">' +
      '<span class="g-du-dial"><i data-du-needle></i></span>' +
      '<span class="g-du-hud-copy"><small>Pressão</small><b data-du-count>0/' + pairs.length + '</b></span></div>';
    return '<article class="qs-screen is-game g-dutos" data-qs-root data-type="game">' +
      head(d, hud) +
      '<div class="g-du-board" data-du-board>' +
        '<svg class="g-du-pipes" data-du-svg aria-hidden="true"></svg>' +
        '<div class="g-du-col is-left"><p class="g-du-col-t">' + esc(d.leftTitle || 'Item') + '</p><div class="g-du-list" data-du-left></div></div>' +
        '<div class="g-du-gap" aria-hidden="true"></div>' +
        '<div class="g-du-col is-right"><p class="g-du-col-t">' + esc(d.rightTitle || 'Par') + '</p><div class="g-du-list" data-du-right></div></div>' +
      '</div>' +
      '<div class="g-fb g-du-fb" data-du-fb><span class="g-fb-msg">Toque num item da esquerda e depois no par da direita.</span></div>' +
    '</article>';
  }

  function dutosBind(ctx) {
    var root = ctx.root, d = ctx.data;
    var pairs = d.pairs || [];
    var board = $(root, '[data-du-board]'), svg = $(root, '[data-du-svg]');
    var leftBox = $(root, '[data-du-left]'), rightBox = $(root, '[data-du-right]');
    var fb = $(root, '[data-du-fb]'), count = $(root, '[data-du-count]'), needle = $(root, '[data-du-needle]');
    var linked = {}, missed = {}, done = 0, selL = null, selR = null, busy = false;
    var colorOf = {};
    shuffle(pairs.map(function (_, k) { return k; })).forEach(function (k, n) { colorOf[k] = PIPE_COLORS[n % PIPE_COLORS.length]; });

    function node(side, k, text) {
      return '<button type="button" class="g-du-node is-' + side + '" data-du-side="' + side + '" data-du-id="' + k + '">' +
        (side === 'r' ? '<span class="g-du-port" aria-hidden="true"></span>' : '') +
        '<span class="g-du-txt">' + esc(text) + '</span>' +
        (side === 'l' ? '<span class="g-du-port" aria-hidden="true"></span>' : '') +
      '</button>';
    }
    leftBox.innerHTML = shuffle(pairs.map(function (p, k) { return node('l', k, p.a); })).join('');
    // destinos repetidos (mesmo texto) viram um botão por par, como na versão anterior
    rightBox.innerHTML = shuffle(pairs.map(function (p, k) { return node('r', k, p.b); })).join('');

    function portXY(btn) {
      var port = btn.querySelector('.g-du-port');
      var b = board.getBoundingClientRect();
      var r = port.getBoundingClientRect();
      return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top };
    }
    function pathD(a, b) {
      var dx = Math.max(30, (b.x - a.x) * 0.5);
      return 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ' C' + (a.x + dx).toFixed(1) + ' ' + a.y.toFixed(1) + ' ' +
        (b.x - dx).toFixed(1) + ' ' + b.y.toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
    }
    function sizeSvg() {
      var b = board.getBoundingClientRect();
      svg.setAttribute('viewBox', '0 0 ' + Math.max(1, b.width) + ' ' + Math.max(1, b.height));
    }
    function drawPipe(lBtn, rBtn, color, cls) {
      var dStr = pathD(portXY(lBtn), portXY(rBtn));
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'g-du-pipe ' + (cls || ''));
      g.style.setProperty('--pc', color);
      g.innerHTML = '<path class="p-case" d="' + dStr + '"/><path class="p-fill" d="' + dStr + '"/><path class="p-flow" d="' + dStr + '"/><path class="p-shine" d="' + dStr + '"/>';
      svg.appendChild(g);
      var len = 400;
      try { len = g.querySelector('.p-case').getTotalLength(); } catch (e) {}
      g.style.setProperty('--len', len.toFixed(0));
      reflow(g);
      g.classList.add('is-drawn');
      return g;
    }
    function redraw() {
      sizeSvg();
      $$(svg, '.g-du-pipe.is-linked').forEach(function (g) {
        var k = g.getAttribute('data-k');
        var l = $(leftBox, '[data-du-id="' + k + '"]'), r = $(rightBox, '[data-du-id="' + k + '"]');
        if (!l || !r) return;
        var dStr = pathD(portXY(l), portXY(r));
        $$(g, 'path').forEach(function (p) { p.setAttribute('d', dStr); });
      });
    }
    function paintHud() {
      count.textContent = done + '/' + pairs.length;
      needle.style.transform = 'rotate(' + (-120 + 240 * (done / Math.max(1, pairs.length))) + 'deg)';
    }
    function clearSel() {
      $$(root, '.g-du-node.is-sel').forEach(function (n) { n.classList.remove('is-sel'); });
      selL = null; selR = null;
    }
    function tryLink() {
      if (selL == null || selR == null) return;
      var lBtn = $(leftBox, '[data-du-id="' + selL + '"]');
      var rBtn = $(rightBox, '[data-du-id="' + selR + '"]');
      var ok = selL === selR || pairs[selL].b === pairs[selR].b && !linked[selR];
      busy = true;
      if (ok) {
        // se o destino tem o mesmo texto de outro par, troca os ids para manter os pares únicos
        if (selL !== selR) {
          var other = $(rightBox, '[data-du-id="' + selL + '"]');
          if (other) { other.setAttribute('data-du-id', selR); }
          rBtn.setAttribute('data-du-id', selL);
        }
        var k = selL;
        linked[k] = true;
        done += 1;
        var color = colorOf[k];
        lBtn.classList.add('is-linked'); rBtn.classList.add('is-linked');
        lBtn.style.setProperty('--pc', color); rBtn.style.setProperty('--pc', color);
        lBtn.disabled = true; rBtn.disabled = true;
        var g = drawPipe(lBtn, rBtn, color, 'is-linked');
        g.setAttribute('data-k', k);
        ctx.beep('ok');
        clearSel();
        paintHud();
        feedback(fb, true, '<b>Conectado!</b> ' + esc(pairs[k].a) + ' → ' + esc(pairs[k].b), false);
        busy = false;
        if (done >= pairs.length) {
          ctx.later(function () {
            root.classList.add('is-done');
            var hits = pairs.length - Object.keys(missed).length;
            feedback(fb, null, '<b>Sistema pressurizado!</b> ' + hits + ' de ' + pairs.length + ' ligações certas de primeira.', false);
            ctx.beep('end');
            ctx.later(function () { finish(ctx, hits, pairs.length); }, 900);
          }, 500);
        }
      } else {
        missed[selL] = true;
        var bad = drawPipe(lBtn, rBtn, '#ff4d4f', 'is-bad');
        lBtn.classList.add('is-wrong'); rBtn.classList.add('is-wrong');
        ctx.beep('nok');
        feedback(fb, false, '<b>Vazamento!</b> Esse duto não leva ao par certo. Tente outra ligação.', false);
        ctx.later(function () {
          if (bad.parentNode) bad.parentNode.removeChild(bad);
          lBtn.classList.remove('is-wrong'); rBtn.classList.remove('is-wrong');
          clearSel();
          busy = false;
        }, 750);
      }
    }
    function pick(btn) {
      if (busy || btn.disabled) return;
      var side = btn.getAttribute('data-du-side');
      var k = Number(btn.getAttribute('data-du-id'));
      ctx.beep('click');
      $$(side === 'l' ? leftBox : rightBox, '.g-du-node.is-sel').forEach(function (n) { n.classList.remove('is-sel'); });
      btn.classList.add('is-sel');
      if (side === 'l') selL = k; else selR = k;
      tryLink();
    }
    $$(root, '.g-du-node').forEach(function (b) { ctx.on(b, 'click', function () { pick(b); }); });
    ctx.on(window, 'resize', redraw);
    sizeSvg();
    paintHud();
    ctx.later(sizeSvg, 60);
  }

  /* ════════════════════════════════════════════════════════════════
     3) DETECTOR — gire o seletor do detector para completar a leitura.
     ════════════════════════════════════════════════════════════════ */
  var KNOB_DEG = [-58, 0, 58];

  function detectorHTML(d) {
    var n = (d.items || []).length;
    return '<article class="qs-screen is-game g-detector" data-qs-root data-type="game">' +
      '<header class="g-dt-head"><h2 class="g-title">' + esc(d.title || 'Detector: complete a leitura') + '</h2>' +
        '<p class="g-lead">' + esc(d.body || 'Toque numa posição do seletor para completar a frase.') + '</p></header>' +
      '<div class="g-dt-device">' +
        '<div class="g-dt-top">' +
          '<span class="g-dt-sensor" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
          '<span class="g-dt-brand">Detector NR 20</span>' +
          '<span class="g-dt-led" data-dt-led aria-hidden="true"></span>' +
        '</div>' +
        '<div class="g-dt-lcd">' +
          '<div class="g-dt-lcd-bar"><span>LEITURA <b data-dt-n>1</b>/' + n + '</span><span data-dt-score>✓ 0</span></div>' +
          '<p class="g-dt-text" data-dt-text aria-live="polite"></p>' +
        '</div>' +
        '<div class="g-dt-controls">' +
          '<button type="button" class="g-dt-opt pos-0" data-dt-opt="0"></button>' +
          '<button type="button" class="g-dt-opt pos-1" data-dt-opt="1"></button>' +
          '<button type="button" class="g-dt-opt pos-2" data-dt-opt="2"></button>' +
          '<div class="g-dt-knob" data-dt-knob aria-hidden="true"><i></i></div>' +
        '</div>' +
      '</div>' +
      '<div class="g-fb g-dt-fb" data-dt-fb><span class="g-fb-msg">Gire o seletor para escolher a palavra.</span></div>' +
    '</article>';
  }

  function detectorBind(ctx) {
    var root = ctx.root;
    var items = shuffle(ctx.data.items || []);
    var i = 0, hits = 0, busy = false, opts = [];
    var text = $(root, '[data-dt-text]'), led = $(root, '[data-dt-led]'), knob = $(root, '[data-dt-knob]');
    var num = $(root, '[data-dt-n]'), score = $(root, '[data-dt-score]'), fb = $(root, '[data-dt-fb]');
    var btns = $$(root, '[data-dt-opt]');

    function show() {
      var it = items[i];
      opts = shuffle(it.options.map(function (o, k) { return { text: o, ok: k === Number(it.answer) }; }));
      btns.forEach(function (b, k) {
        b.textContent = opts[k] ? opts[k].text : '';
        b.hidden = !opts[k];
        b.disabled = false;
        b.classList.remove('is-right', 'is-wrong', 'is-on');
      });
      text.classList.remove('is-in'); reflow(text);
      text.innerHTML = esc(it.before) + ' <span class="g-dt-blank" data-dt-blank></span> ' + esc(it.after);
      text.classList.add('is-in');
      num.textContent = String(i + 1);
      led.className = 'g-dt-led';
      knob.style.transform = 'rotate(0deg)';
      fb.className = 'g-fb g-dt-fb';
      fb.innerHTML = '<span class="g-fb-msg">Gire o seletor para escolher a palavra.</span>';
      busy = false;
    }

    function choose(k) {
      if (busy || ctx.dead || !opts[k]) return;
      busy = true;
      var it = items[i];
      var ok = opts[k].ok;
      var right = opts.findIndex(function (o) { return o.ok; });
      knob.style.transform = 'rotate(' + KNOB_DEG[k] + 'deg)';
      btns.forEach(function (b) { b.disabled = true; });
      btns[k].classList.add('is-on');
      ctx.beep('click');
      var blank = $(root, '[data-dt-blank]');
      blank.textContent = opts[k].text;
      blank.classList.add('is-filled');
      ctx.later(function () {
        if (ok) {
          hits += 1;
          blank.classList.add('is-ok');
          btns[k].classList.add('is-right');
          led.className = 'g-dt-led is-ok';
          score.textContent = '✓ ' + hits;
          ctx.beep('ok');
          feedback(fb, true, '<b>Leitura correta!</b> ' + esc(it.explain || ''), false);
          ctx.later(next, 1800);
        } else {
          blank.classList.add('is-bad');
          btns[k].classList.add('is-wrong');
          btns[right].classList.add('is-right');
          led.className = 'g-dt-led is-bad';
          ctx.beep('nok');
          ctx.later(function () {
            blank.classList.remove('is-bad');
            blank.textContent = opts[right].text;
            blank.classList.add('is-ok');
            knob.style.transform = 'rotate(' + KNOB_DEG[right] + 'deg)';
          }, 750);
          feedback(fb, false, '<b>Leitura incorreta.</b> O certo é “' + esc(opts[right].text) + '”. ' + esc(it.explain || ''), true, next, ctx);
        }
      }, 380);
    }

    function next() {
      if (ctx.dead) return;
      i += 1;
      if (i >= items.length) {
        root.classList.add('is-done');
        led.className = 'g-dt-led is-ok';
        feedback(fb, null, '<b>Varredura concluída!</b> ' + hits + ' de ' + items.length + ' leituras certas.', false);
        ctx.beep('end');
        ctx.later(function () { finish(ctx, hits, items.length); }, 700);
        return;
      }
      show();
    }

    btns.forEach(function (b, k) { ctx.on(b, 'click', function () { choose(k); }); });
    show();
  }

  /* ════════════════════════════════════════════════════════════════
     4) ESTEIRA — a caixa chega no scanner: Pode ou Não pode?
     ════════════════════════════════════════════════════════════════ */
  function esteiraHTML(d) {
    var n = (d.items || []).length;
    var lights = '';
    for (var i = 0; i < n; i++) lights += '<i data-es-light="' + i + '"></i>';
    var rollers = '';
    for (var r = 0; r < 14; r++) rollers += '<i></i>';
    var hud = '<div class="g-es-hud"><b data-es-count>1/' + n + '</b><span class="g-es-lights" aria-hidden="true">' + lights + '</span></div>';
    return '<article class="qs-screen is-game g-esteira" data-qs-root data-type="game">' +
      head(d, hud) +
      '<div class="g-es-stage">' +
        '<div class="g-es-scanner" aria-hidden="true"><span>SCANNER</span><i class="g-es-laser"></i></div>' +
        '<div class="g-es-box" data-es-box>' +
          '<span class="g-es-tape" aria-hidden="true"></span>' +
          '<span class="g-es-ico" data-es-ico aria-hidden="true"></span>' +
          '<p data-es-text aria-live="polite"></p>' +
          '<span class="g-es-stamp" data-es-stamp aria-hidden="true"></span>' +
        '</div>' +
        '<div class="g-es-belt" data-es-belt aria-hidden="true"><span class="g-es-rollers">' + rollers + '</span></div>' +
      '</div>' +
      '<div class="g-es-btns">' +
        '<button type="button" class="g-es-btn is-no" data-es-pick="nao"><span aria-hidden="true">✕</span> Não pode</button>' +
        '<button type="button" class="g-es-btn is-yes" data-es-pick="pode"><span aria-hidden="true">✓</span> Pode</button>' +
      '</div>' +
      '<div class="g-fb g-es-fb" data-es-fb><span class="g-fb-msg">Leia a caixa no scanner e decida.</span></div>' +
    '</article>';
  }

  function esteiraBind(ctx) {
    var root = ctx.root;
    var items = shuffle(ctx.data.items || []);
    var i = 0, hits = 0, busy = true;
    var box = $(root, '[data-es-box]'), txt = $(root, '[data-es-text]'), ico = $(root, '[data-es-ico]');
    var stamp = $(root, '[data-es-stamp]'), belt = $(root, '[data-es-belt]'), fb = $(root, '[data-es-fb]');
    var count = $(root, '[data-es-count]');
    var lights = $$(root, '[data-es-light]');
    var btns = $$(root, '[data-es-pick]');

    function enter() {
      var it = items[i];
      box.className = 'g-es-box';
      stamp.className = 'g-es-stamp';
      stamp.textContent = '';
      txt.textContent = it.text;
      ico.innerHTML = icon(it.icon || 'box');
      count.textContent = (i + 1) + '/' + items.length;
      lights.forEach(function (l, k) { l.classList.toggle('is-cur', k === i); });
      reflow(box);
      box.classList.add('is-enter');
      belt.classList.add('is-moving');
      fb.className = 'g-fb g-es-fb';
      fb.innerHTML = '<span class="g-fb-msg">Leia a caixa no scanner e decida.</span>';
      btns.forEach(function (b) { b.disabled = true; });
      ctx.later(function () {
        belt.classList.remove('is-moving');
        box.classList.add('is-scan');
        btns.forEach(function (b) { b.disabled = false; });
        busy = false;
      }, 650);
    }

    function pick(choice) {
      if (busy || ctx.dead) return;
      busy = true;
      var it = items[i];
      var ok = choice === it.bin;
      btns.forEach(function (b) { b.disabled = true; });
      stamp.textContent = choice === 'pode' ? 'LIBERADO' : 'BLOQUEADO';
      stamp.className = 'g-es-stamp is-on ' + (choice === 'pode' ? 'is-go' : 'is-stop');
      box.classList.remove('is-scan');
      lights[i].classList.remove('is-cur');
      lights[i].classList.add(ok ? 'is-ok' : 'is-bad');
      if (ok) {
        hits += 1;
        ctx.beep('ok');
        box.classList.add('is-good');
        feedback(fb, true, '<b>Certo!</b> ' + esc(it.hint || ''), false);
        ctx.later(exit, 1700);
      } else {
        ctx.beep('nok');
        box.classList.add('is-bad');
        feedback(fb, false, '<b>' + (it.bin === 'pode' ? 'Isso pode.' : 'Isso não pode.') + '</b> ' + esc(it.hint || ''), true, exit, ctx);
      }
    }

    function exit() {
      if (ctx.dead) return;
      box.classList.add('is-exit');
      belt.classList.add('is-moving');
      ctx.later(function () {
        belt.classList.remove('is-moving');
        i += 1;
        if (i >= items.length) {
          root.classList.add('is-done');
          box.className = 'g-es-box is-hidden';
          feedback(fb, null, '<b>Inspeção concluída!</b> ' + hits + ' de ' + items.length + ' caixas certas.', false);
          ctx.beep('end');
          ctx.later(function () { finish(ctx, hits, items.length); }, 700);
        } else {
          enter();
        }
      }, 520);
    }

    btns.forEach(function (b) { ctx.on(b, 'click', function () { pick(b.getAttribute('data-es-pick')); }); });
    enter();
  }

  /* ════════════════════════════════════════════════════════════════
     5) LIXEIRAS — arraste (ou toque) para a lixeira/bombona/caçamba certa.
     ════════════════════════════════════════════════════════════════ */
  function binArt(b) {
    var c = b.color || '#1f6fd1';
    var ic = icon(b.icon || 'recycle', 'g-lx-glyph');
    if (b.kind === 'drum') {
      return '<span class="g-lx-art is-drum" style="--c:' + esc(c) + '">' +
        '<i class="g-lx-lid"></i><i class="g-lx-body"><i class="g-lx-rib"></i><i class="g-lx-rib r2"></i><i class="g-lx-badge">' + ic + '</i></i><i class="g-lx-pallet"></i></span>';
    }
    if (b.kind === 'dumpster') {
      return '<span class="g-lx-art is-dumpster" style="--c:' + esc(c) + '">' +
        '<i class="g-lx-body"><i class="g-lx-badge">' + ic + '</i></i><i class="g-lx-wheels"></i></span>';
    }
    return '<span class="g-lx-art is-bin" style="--c:' + esc(c) + '">' +
      '<i class="g-lx-lid"></i><i class="g-lx-body"><i class="g-lx-badge">' + ic + '</i></i><i class="g-lx-wheel"></i></span>';
  }

  function lixeirasHTML(d) {
    var bins = d.bins || [];
    var n = (d.items || []).length;
    var hud = '<div class="g-lx-hud"><span>Resíduo</span><b data-lx-count>1/' + n + '</b><span class="g-lx-score" data-lx-score>✓ 0</span></div>';
    return '<article class="qs-screen is-game g-lixeiras" data-qs-root data-type="game">' +
      head(d, hud) +
      '<div class="g-lx-stage" data-lx-stage>' +
        '<div class="g-lx-chute">' +
          '<div class="g-lx-item" data-lx-item tabindex="0">' +
            '<span class="g-lx-item-ico" data-lx-ico aria-hidden="true"></span>' +
            '<b data-lx-text></b>' +
            '<small aria-hidden="true">arraste ou toque na lixeira</small>' +
          '</div>' +
        '</div>' +
        '<div class="g-lx-bins count-' + bins.length + '">' + bins.map(function (b) {
          return '<button type="button" class="g-lx-bin" data-lx-bin="' + esc(b.id) + '" style="--c:' + esc(b.color || '#1f6fd1') + '">' +
            binArt(b) + '<b class="g-lx-label">' + esc(b.label) + '</b></button>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="g-fb g-lx-fb" data-lx-fb><span class="g-fb-msg">Para onde vai esse resíduo?</span></div>' +
    '</article>';
  }

  function lixeirasBind(ctx) {
    var root = ctx.root;
    var items = shuffle(ctx.data.items || []);
    var bins = ctx.data.bins || [];
    var i = 0, hits = 0, busy = true;
    var item = $(root, '[data-lx-item]'), itxt = $(root, '[data-lx-text]'), iico = $(root, '[data-lx-ico]');
    var count = $(root, '[data-lx-count]'), score = $(root, '[data-lx-score]'), fb = $(root, '[data-lx-fb]');
    var binEls = $$(root, '[data-lx-bin]');
    var drag = null;

    function binById(id) { return $(root, '[data-lx-bin="' + id + '"]'); }
    function binLabel(id) {
      var b = bins.filter(function (x) { return x.id === id; })[0];
      return b ? b.label : '';
    }

    function show() {
      var it = items[i];
      item.style.transition = 'none';
      item.style.transform = '';
      item.style.opacity = '';
      item.className = 'g-lx-item';
      reflow(item);
      item.style.transition = '';
      itxt.textContent = it.text;
      iico.innerHTML = icon(it.icon || 'trash');
      item.classList.add('is-in');
      count.textContent = (i + 1) + '/' + items.length;
      binEls.forEach(function (b) { b.classList.remove('is-hint', 'is-wrong', 'is-open', 'is-hit'); b.disabled = false; });
      fb.className = 'g-fb g-lx-fb';
      fb.innerHTML = '<span class="g-fb-msg">Para onde vai esse resíduo?</span>';
      busy = false;
    }

    function flyTo(binEl, cb) {
      var a = item.getBoundingClientRect();
      var b = binEl.querySelector('.g-lx-art').getBoundingClientRect();
      var cur = drag && drag.dx != null ? { x: drag.dx, y: drag.dy } : { x: 0, y: 0 };
      var dx = (b.left + b.width / 2) - (a.left + a.width / 2) + cur.x;
      var dy = (b.top + b.height * 0.25) - (a.top + a.height / 2) + cur.y;
      binEl.classList.add('is-open');
      item.classList.add('is-flying');
      item.style.transform = 'translate(' + dx.toFixed(0) + 'px,' + dy.toFixed(0) + 'px) scale(.18) rotate(18deg)';
      item.style.opacity = '0';
      ctx.later(function () {
        binEl.classList.remove('is-open');
        binEl.classList.add('is-hit');
        if (cb) cb();
      }, 520);
    }

    function drop(id) {
      if (busy || ctx.dead) return;
      busy = true;
      var it = items[i];
      var ok = id === it.bin;
      var el = binById(id), right = binById(it.bin);
      binEls.forEach(function (b) { b.disabled = true; });
      if (ok) {
        hits += 1;
        score.textContent = '✓ ' + hits;
        ctx.beep('ok');
        feedback(fb, true, '<b>Isso!</b> ' + esc(it.text) + ' → ' + esc(binLabel(it.bin)) + '.' + (it.hint ? ' ' + esc(it.hint) : ''), false);
        flyTo(el, function () { ctx.later(next, 900); });
      } else {
        ctx.beep('nok');
        el.classList.add('is-wrong');
        right.classList.add('is-hint');
        resetDrag();
        feedback(fb, false, '<b>Lixeira errada.</b> ' + esc(it.text) + ' vai em: ' + esc(binLabel(it.bin)) + '.' + (it.hint ? ' ' + esc(it.hint) : ''), true, function () {
          flyTo(right, function () { ctx.later(next, 300); });
        }, ctx);
      }
      drag = null;
    }

    function next() {
      if (ctx.dead) return;
      i += 1;
      if (i >= items.length) {
        root.classList.add('is-done');
        item.classList.add('is-gone');
        feedback(fb, null, '<b>Tudo separado!</b> ' + hits + ' de ' + items.length + ' no destino certo de primeira.', false);
        ctx.beep('end');
        ctx.later(function () { finish(ctx, hits, items.length); }, 700);
        return;
      }
      show();
    }

    function resetDrag() {
      item.classList.remove('is-drag');
      item.style.transform = '';
      binEls.forEach(function (b) { b.classList.remove('is-over'); });
    }

    function binAt(x, y) {
      for (var k = 0; k < binEls.length; k++) {
        var r = binEls[k].getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return binEls[k];
      }
      return null;
    }

    ctx.on(item, 'pointerdown', function (e) {
      if (busy) return;
      drag = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, moved: false, id: e.pointerId };
      try { item.setPointerCapture(e.pointerId); } catch (err) {}
    });
    ctx.on(item, 'pointermove', function (e) {
      if (!drag || busy) return;
      drag.dx = e.clientX - drag.x;
      drag.dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(drag.dx) + Math.abs(drag.dy) > 6) { drag.moved = true; item.classList.add('is-drag'); }
      if (!drag.moved) return;
      item.style.transform = 'translate(' + drag.dx + 'px,' + drag.dy + 'px) rotate(' + Math.max(-10, Math.min(10, drag.dx / 20)) + 'deg)';
      var over = binAt(e.clientX, e.clientY);
      binEls.forEach(function (b) { b.classList.toggle('is-over', b === over); });
    });
    function endDrag(e) {
      if (!drag) return;
      var moved = drag.moved;
      var over = moved ? binAt(e.clientX, e.clientY) : null;
      binEls.forEach(function (b) { b.classList.remove('is-over'); });
      if (over) {
        item.classList.remove('is-drag');
        drop(over.getAttribute('data-lx-bin'));
      } else {
        drag = null;
        resetDrag();
      }
    }
    ctx.on(item, 'pointerup', endDrag);
    ctx.on(item, 'pointercancel', function () { drag = null; resetDrag(); });
    binEls.forEach(function (b) { ctx.on(b, 'click', function () { drag = null; drop(b.getAttribute('data-lx-bin')); }); });
    show();
  }

  /* ════════════════════════════════════════════════════════════════
     6) PAINEL — toque nos passos na ordem certa e controle a emergência.
     ════════════════════════════════════════════════════════════════ */
  function painelHTML(d) {
    var steps = d.steps || [];
    var slots = steps.map(function (_, k) {
      return '<li class="g-pn-slot" data-pn-slot="' + k + '"><i>' + (k + 1) + '</i><span></span></li>';
    }).join('');
    var cards = shuffle(steps.map(function (t, k) { return { t: t, k: k }; })).map(function (c) {
      return '<button type="button" class="g-pn-card" data-pn-card="' + c.k + '">' + esc(c.t) + '</button>';
    }).join('');
    var hud = '<div class="g-pn-hud"><span class="g-pn-beacon" data-pn-beacon aria-hidden="true"><i></i></span>' +
      '<span class="g-pn-status" data-pn-status>EMERGÊNCIA</span></div>';
    return '<article class="qs-screen is-game g-painel' + (steps.length > 6 ? ' is-long' : '') + '" data-qs-root data-type="game">' +
      head(d, hud) +
      '<div class="g-pn-body">' +
        '<ol class="g-pn-slots">' + slots + '</ol>' +
        '<div class="g-pn-cards">' + cards + '</div>' +
      '</div>' +
      '<div class="g-fb g-pn-fb" data-pn-fb><span class="g-fb-msg">Toque no passo <b>1</b>.</span></div>' +
    '</article>';
  }

  function painelBind(ctx) {
    var root = ctx.root;
    var steps = ctx.data.steps || [];
    var nextK = 0, missed = {}, busy = false;
    var fb = $(root, '[data-pn-fb]'), beacon = $(root, '[data-pn-beacon]'), status = $(root, '[data-pn-status]');
    var cards = $$(root, '[data-pn-card]');

    function slot(k) { return $(root, '[data-pn-slot="' + k + '"]'); }
    function markNext() {
      $$(root, '.g-pn-slot').forEach(function (s, k) { s.classList.toggle('is-next', k === nextK); });
    }

    function tap(card) {
      if (busy || ctx.dead || card.disabled) return;
      var k = Number(card.getAttribute('data-pn-card'));
      if (k === nextK) {
        ctx.beep('ok');
        card.disabled = true;
        card.classList.add('is-used');
        var s = slot(k);
        s.querySelector('span').textContent = steps[k];
        s.classList.add('is-filled');
        if (missed[k]) s.classList.add('is-late');
        nextK += 1;
        markNext();
        if (nextK >= steps.length) {
          busy = true;
          beacon.classList.add('is-safe');
          status.textContent = 'CONTROLADA';
          root.classList.add('is-done');
          var hits = steps.length - Object.keys(missed).length;
          feedback(fb, null, '<b>Situação controlada!</b> ' + hits + ' de ' + steps.length + ' passos certos de primeira.', false);
          ctx.beep('end');
          ctx.later(function () { finish(ctx, hits, steps.length); }, 900);
        } else {
          feedback(fb, true, '<b>Passo ' + nextK + ' certo!</b> Agora o passo <b>' + (nextK + 1) + '</b>.', false);
        }
      } else {
        missed[nextK] = true;
        ctx.beep('nok');
        card.classList.remove('is-wrong'); reflow(card); card.classList.add('is-wrong');
        beacon.classList.remove('is-alarm'); reflow(beacon); beacon.classList.add('is-alarm');
        feedback(fb, false, '<b>Ainda não.</b> Esse passo vem depois. Qual é o passo <b>' + (nextK + 1) + '</b>?', false);
      }
    }

    cards.forEach(function (c) { ctx.on(c, 'click', function () { tap(c); }); });
    markNext();
  }

  var GAMES = {
    tanque: { html: tanqueHTML, bind: tanqueBind },
    dutos: { html: dutosHTML, bind: dutosBind },
    detector: { html: detectorHTML, bind: detectorBind },
    esteira: { html: esteiraHTML, bind: esteiraBind },
    lixeiras: { html: lixeirasHTML, bind: lixeirasBind },
    painel: { html: painelHTML, bind: painelBind }
  };

  global.QSGames = {
    html: function (data) {
      var g = GAMES[data && data.game];
      if (!g) return '<article class="qs-screen is-game" data-qs-root data-type="game"><p class="g-lead">Game não encontrado.</p></article>';
      return g.html(data);
    },
    bind: function (qs, util) {
      var g = GAMES[qs.data && qs.data.game];
      if (!g) return;
      g.bind(makeCtx(qs, util || {}));
    },
    /* total de itens pontuados de uma tela de game (usado pela sessão) */
    total: function (data) {
      if (!data) return 0;
      if (data.game === 'dutos') return (data.pairs || []).length;
      if (data.game === 'painel') return (data.steps || []).length;
      return (data.items || []).length;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
