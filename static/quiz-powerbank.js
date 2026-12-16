/* Test interactivo: qué batería externa ligera comprar (Bitabit Guías) */
(function () {
  var root = document.getElementById('quiz-powerbank');
  if (!root) return;
  function amz(q) { return 'https://www.amazon.es/s?k=' + encodeURIComponent(q).replace(/%20/g, '+') + '&tag=bitabit-21'; }

  var P = {
    nano5: { name: 'Anker Nano 5.000 mAh', g: 100, cap: '5.000 mAh · casi una carga completa', why: 'Se enchufa directamente al móvil (lleva el conector USB-C plegable) y cabe en cualquier bolsillo. Para no quedarte tirado al final del día.', price: '20–28 €', q: 'Anker Nano power bank 5000mAh 22.5W' },
    maggo: { name: 'Anker Nano MagGo Slim 5.000 mAh', g: 122, cap: '5.000 mAh · sin cables', why: 'Se pega por imán a la espalda del iPhone y carga sin cables. Mide menos de 1 cm de grosor.', price: '40–50 €', q: 'Anker Nano MagGo Slim 5000mAh Qi2' },
    iniu: { name: 'INIU 10.000 mAh', g: 198, cap: '10.000 mAh · unas 2 cargas', why: 'La relación peso-capacidad-precio más equilibrada: fina, ligera para su capacidad y barata.', price: 'unos 20 €', q: 'INIU power bank 10000mAh' },
    nano10: { name: 'Anker Nano 10.000 mAh 30 W', g: 215, cap: '10.000 mAh · unas 2 cargas', why: 'Lleva el cable USB-C integrado (no se te olvida) y carga rápido a 30 W, incluso una tablet.', price: '30–40 €', q: 'Anker Nano power bank 10000mAh 30W cable integrado' },
    nite: { name: 'Nitecore NB10000 Gen4', g: 143, cap: '10.000 mAh · unas 2 cargas', why: 'La más ligera de 10.000 mAh y resistente al agua (IPX7). Pensada para montaña, carreras y viajes contando gramos.', price: 'gama alta', q: 'Nitecore NB10000 Gen 4' },
    big: { name: 'UGREEN Nexode 20.000 mAh 45 W', g: 460, cap: '20.000 mAh · unas 4 cargas', why: 'No es ligera, pero da para varios días o para cargar los móviles de toda la familia, e incluso un portátil ligero.', price: 'unos 28 €', q: 'UGREEN Nexode power bank 20000mAh 45W' }
  };

  var Q = [
    { id: 'phone', title: '¿Qué móvil tienes?', hint: 'Si es para regalar y no lo sabes, elige «Otro».', opts: [
      ['iphone', '🍏', 'iPhone 12 o más nuevo'], ['otro', '📱', 'Android u otro iPhone'] ] },
    { id: 'use', title: '¿Para qué la quieres?', opts: [
      ['rescate', '🆘', 'Para no quedarme sin batería al final del día'], ['dia', '🗺️', 'Días enteros fuera o viajes'], ['varios', '🏕️', 'Varios días sin enchufe o para varias personas'] ] },
    { id: 'where', title: '¿Dónde la vas a llevar?', opts: [
      ['bolsillo', '👖', 'En el bolsillo'], ['bolso', '👜', 'En el bolso o la mochila'], ['deporte', '🏔️', 'Montaña, deporte o al aire libre'] ] },
    { id: 'prio', title: '¿Qué es lo más importante para ti?', opts: [
      ['ligera', '🪶', 'Que pese lo mínimo'], ['barata', '💶', 'Que sea barata'], ['comoda', '⚡', 'Comodidad: sin cables o carga rápida'] ] }
  ];

  var A = {}, step = 0;
  root.classList.add('qz');
  root.setAttribute('aria-live', 'polite');
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function render() {
    root.innerHTML = '';
    var head = el('div', 'qz-head');
    head.appendChild(el('div', 'qz-kicker', step < Q.length ? 'Pregunta ' + (step + 1) + ' de ' + Q.length : 'Tu resultado'));
    var bar = el('div', 'qz-bar'); var fill = el('span'); bar.appendChild(fill); head.appendChild(bar);
    root.appendChild(head);
    requestAnimationFrame(function () { fill.style.width = (Math.min(step, Q.length) / Q.length * 100) + '%'; });
    var body = el('div', 'qz-body'); root.appendChild(body);
    if (step < Q.length) question(body, Q[step]); else result(body);
  }

  function question(body, q) {
    body.appendChild(el('h3', 'qz-title', q.title));
    if (q.hint) body.appendChild(el('p', 'qz-hint', q.hint));
    var grid = el('div', 'qz-opts');
    q.opts.forEach(function (o) {
      var b = el('button', 'qz-opt', '<span class="qz-ico" aria-hidden="true">' + o[1] + '</span><span>' + o[2] + '</span>');
      b.type = 'button';
      b.setAttribute('aria-pressed', A[q.id] === o[0] ? 'true' : 'false');
      b.addEventListener('click', function () { A[q.id] = o[0]; step++; render(); });
      grid.appendChild(b);
    });
    body.appendChild(grid);
    if (step > 0) {
      var nav = el('div', 'qz-nav');
      var back = el('button', 'qz-back', '← Atrás'); back.type = 'button';
      back.onclick = function () { step--; render(); };
      nav.appendChild(back); body.appendChild(nav);
    }
  }

  function plan() {
    var mag = A.phone === 'iphone', picks = [], notes = [];
    if (A.use === 'varios') {
      picks.push(P.big);
      picks.push(A.where === 'deporte' ? P.nite : P.iniu);
      notes.push('Para varios días hace falta capacidad, y la capacidad pesa: una de 20.000 mAh ronda el medio kilo. Si prefieres no cargar con ella, dos baterías de 10.000 mAh son más fáciles de repartir en la mochila.');
    } else if (A.where === 'deporte') {
      picks.push(A.use === 'rescate' && A.prio !== 'comoda' ? P.nano5 : P.nite);
      if (picks[0] === P.nano5) picks.push(P.nite);
    } else if (A.use === 'rescate') {
      if (mag && A.prio === 'comoda') picks.push(P.maggo, P.nano5);
      else picks.push(P.nano5);
      if (mag && A.prio !== 'comoda') notes.push('Con tu iPhone también puedes usar una magnética sin cables, como la Anker Nano MagGo Slim (122 g), aunque cuesta el doble.');
    } else {
      if (A.prio === 'ligera') picks.push(P.nite, P.iniu);
      else if (A.prio === 'barata') picks.push(P.iniu);
      else picks.push(mag && A.where === 'bolsillo' ? P.maggo : P.nano10);
      if (A.prio === 'comoda' && picks[0] === P.maggo) notes.push('Ojo: las magnéticas de 5.000 mAh dan una carga casi completa. Si pasas el día entero fuera, añade una de 10.000 mAh en la mochila.');
    }
    return { picks: picks, notes: notes };
  }

  function result(body) {
    var r = plan();
    body.appendChild(el('h3', 'qz-title', 'Tu batería ideal'));
    body.appendChild(el('p', 'qz-hint', 'La barra muestra el peso de cada batería. La rayita marca lo que pesa un móvil normal (unos 200 g).'));
    var list = el('div', 'qz-res');
    r.picks.forEach(function (p, i) {
      var c = el('div', 'qz-card');
      c.style.animationDelay = (i * 120) + 'ms';
      var pct = Math.min(100, Math.round(p.g / 460 * 100));
      c.innerHTML = '<div class="qz-badge">' + (i === 0 ? 'Nuestra recomendación' : 'Alternativa') + '</div>' +
        '<div class="qz-name">' + p.name + '</div><p>' + p.why + '</p>' +
        '<div class="qz-weight" aria-label="Peso ' + p.g + ' gramos"><span style="--w:' + pct + '%"></span><b>' + p.g + ' g</b></div>' +
        '<div class="qz-meta"><span>🔋 ' + p.cap + '</span><span>💶 ' + p.price + '</span></div>' +
        '<a class="aff" href="' + amz(p.q) + '" target="_blank" rel="sponsored nofollow noopener">Ver en Amazon →</a>';
      list.appendChild(c);
    });
    body.appendChild(list);
    if (r.notes.length) {
      var n = el('div', 'qz-notes');
      r.notes.forEach(function (t) { n.appendChild(el('p', null, '💡 ' + t)); });
      body.appendChild(n);
    }
    body.appendChild(el('div', 'qz-check', '<strong>Si vas a volar:</strong> la batería va siempre en el equipaje de mano, nunca en la maleta facturada. Todas estas están por debajo del límite de 100 Wh.'));
    var nav = el('div', 'qz-nav');
    var again = el('button', 'qz-back', '↺ Volver a empezar'); again.type = 'button';
    again.onclick = function () { A = {}; step = 0; render(); root.scrollIntoView({ block: 'start' }); };
    nav.appendChild(again); body.appendChild(nav);
  }

  render();
})();
