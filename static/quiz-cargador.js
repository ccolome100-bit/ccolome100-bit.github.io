/* Test interactivo: qué cargador llevar a Estados Unidos (Bitabit Guías) */
(function () {
  var root = document.getElementById('quiz-cargador');
  if (!root) return;
  var TAG = 'bitabit-21';
  function amz(q) { return 'https://www.amazon.es/s?k=' + encodeURIComponent(q).replace(/%20/g, '+') + '&tag=' + TAG; }

  var P = {
    adaptador: { name: 'Adaptador universal con USB-C', why: 'Se enchufa en Estados Unidos y en casi cualquier país, y trae sus propios USB. Con eso cargáis los móviles sin llevar nada más.', price: '15–35 €', q: 'adaptador viaje universal USB C', ports: 'Varios USB (al menos un USB-C)' },
    zolo: { name: 'Anker Zolo 50 W (4 puertos)', why: 'Cuatro aparatos a la vez y de marca fiable, por poco dinero. Perfecto para móviles, tablet, reloj y auriculares.', price: 'unos 25 €', q: 'Anker Zolo 50W 4 puertos', ports: '2 USB-C + 2 USB-A' },
    n65: { name: 'UGREEN Nexode 65 W (3 puertos)', why: 'Pequeño y con potencia para cargar un portátil ligero y un móvil a la vez.', price: 'unos 30 €', q: 'UGREEN Nexode 65W 3 puertos', ports: '2 USB-C + 1 USB-A' },
    n100: { name: 'UGREEN Nexode 100 W (4 puertos)', why: 'El mejor calidad-precio para cargarlo todo: portátil, móviles y tablet a la vez.', price: '34–40 €', q: 'UGREEN Nexode 100W 4 puertos cargador GaN', ports: '3 USB-C + 1 USB-A' },
    nano: { name: 'Anker Nano universal 100 W', why: 'Lleva la clavija de Estados Unidos integrada (y la europea y la británica): no necesitáis adaptador, ni ahora ni en futuros viajes.', price: 'unos 80 €', q: 'Anker cargador universal viaje 100W GaN', ports: '3 USB-C + 1 USB-A', noAdapter: true },
    a140: { name: 'Anker 140 W (4 puertos)', why: 'Para cargar dos portátiles o un portátil potente junto al resto de aparatos.', price: '60–90 €', q: 'Anker cargador 140W 4 puertos GaN', ports: '3 USB-C + 1 USB-A' }
  };

  var Q = [
    { id: 'devices', multi: true, title: '¿Qué vais a cargar en el viaje?', hint: 'Marca todo lo que llevéis. Si no lo sabes seguro, marca lo que sueles ver en casa.', opts: [
      ['movil', '📱', 'Móviles'], ['tablet', '📲', 'Tablet'], ['portatil', '💻', 'Portátil'], ['reloj', '⌚', 'Reloj o auriculares'], ['camara', '📷', 'Cámara o consola'], ['pelo', '💨', 'Secador o plancha de pelo'] ] },
    { id: 'people', title: '¿Cuántas personas dormís en la misma habitación?', hint: 'Lo que cuenta es cuántos aparatos se cargan a la vez por la noche.', opts: [
      ['1', '🧍', 'Una'], ['2', '👫', 'Dos'], ['3', '👨‍👩‍👦', 'Tres o cuatro'], ['5', '👨‍👩‍👧‍👦', 'Cinco o más'] ] },
    { id: 'future', title: '¿Pensáis viajar a otros países con otros enchufes?', hint: 'Por ejemplo Reino Unido, o volver a Estados Unidos.', opts: [
      ['si', '🌍', 'Sí, seguramente'], ['no', '🏠', 'No, solo este viaje'] ] },
    { id: 'budget', title: '¿Qué prefieres?', opts: [
      ['barato', '💶', 'Gastar lo mínimo'], ['equilibrio', '⚖️', 'Buena calidad a buen precio'], ['comodo', '✨', 'Lo más cómodo, aunque cueste más'] ] }
  ];

  var A = { devices: [] }, step = 0;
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
    var body = el('div', 'qz-body');
    root.appendChild(body);
    if (step < Q.length) question(body, Q[step]); else result(body);
  }

  function question(body, q) {
    body.appendChild(el('h3', 'qz-title', q.title));
    if (q.hint) body.appendChild(el('p', 'qz-hint', q.hint));
    var grid = el('div', 'qz-opts');
    q.opts.forEach(function (o) {
      var b = el('button', 'qz-opt', '<span class="qz-ico" aria-hidden="true">' + o[1] + '</span><span>' + o[2] + '</span>');
      b.type = 'button';
      var on = q.multi ? A.devices.indexOf(o[0]) > -1 : A[q.id] === o[0];
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (q.multi) {
          var i = A.devices.indexOf(o[0]);
          if (i > -1) A.devices.splice(i, 1); else A.devices.push(o[0]);
          b.setAttribute('aria-pressed', i > -1 ? 'false' : 'true');
          next.disabled = A.devices.length === 0;
        } else { A[q.id] = o[0]; step++; render(); }
      });
      grid.appendChild(b);
    });
    body.appendChild(grid);
    var nav = el('div', 'qz-nav');
    if (step > 0) { var back = el('button', 'qz-back', '← Atrás'); back.type = 'button'; back.onclick = function () { step--; render(); }; nav.appendChild(back); }
    if (q.multi) {
      var next = el('button', 'qz-next', 'Siguiente →'); next.type = 'button';
      next.disabled = A.devices.length === 0;
      next.onclick = function () { step++; render(); };
      nav.appendChild(next);
    }
    body.appendChild(nav);
  }

  function has(d) { return A.devices.indexOf(d) > -1; }

  function plan() {
    var people = parseInt(A.people, 10);
    var ports = (has('movil') ? people : 0) + (has('tablet') ? 1 : 0) + (has('reloj') ? Math.min(people, 2) : 0) + (has('camara') ? 1 : 0) + (has('portatil') ? 1 : 0);
    ports = Math.max(ports, 1);
    var laptop = has('portatil'), picks = [], notes = [];
    var onlySmall = !laptop && !has('tablet') && !has('camara') && ports <= 2;

    if (onlySmall) {
      picks.push(P.adaptador);
    } else if (A.budget === 'comodo') {
      picks.push(people >= 3 && laptop ? P.a140 : P.nano);
      if (picks[0] === P.a140) notes.push('Para no llevar adaptadores, otra opción es el Anker Nano universal de 100 W (unos 80 €), con la clavija americana integrada.');
    } else if (laptop) {
      if (ports <= 3 && people === 1) picks.push(P.n65);
      else if (ports <= 4) picks.push(P.n100);
      else picks.push(P.n100);
    } else {
      picks.push(A.budget === 'equilibrio' && ports >= 4 ? P.n100 : P.zolo);
    }
    var capacity = 4 * picks.length;
    if (ports > capacity) { picks.push(P.zolo); notes.push('Sois muchos aparatos: con un segundo cargador pequeño nadie se queda sin batería por la noche.'); }

    var adapters = picks.filter(function (p) { return !p.noAdapter && p !== P.adaptador; }).length;
    if (A.future === 'si' && adapters) notes.push('Como vais a viajar más, en vez del adaptador simple podéis coger un adaptador universal (15–35 €): sirve en casi todos los países.');
    if (has('pelo')) notes.push('<strong>Secador y plancha de pelo:</strong> en Estados Unidos la corriente es de 120 V. Llévalos solo si en la etiqueta pone 100-240 V (bivoltaje). Si pone solo 230 V, no funcionarán bien y pueden estropearse. Muchos hoteles tienen secador.');
    return { picks: picks, adapters: adapters, ports: ports, notes: notes };
  }

  function result(body) {
    var r = plan();
    body.appendChild(el('h3', 'qz-title', 'Esto es lo que necesitáis'));
    body.appendChild(el('p', 'qz-hint', 'Calculamos unos <strong>' + r.ports + ' aparatos</strong> cargando a la vez. Todos los cargadores de abajo aceptan de 100 a 240 V, así que funcionan en Estados Unidos.'));
    var list = el('div', 'qz-res');
    r.picks.forEach(function (p, i) {
      var c = el('div', 'qz-card');
      c.style.animationDelay = (i * 120) + 'ms';
      c.innerHTML = '<div class="qz-badge">' + (i === 0 ? 'Nuestra recomendación' : 'Y además') + '</div>' +
        '<div class="qz-name">' + p.name + '</div><p>' + p.why + '</p>' +
        '<div class="qz-meta"><span>🔌 ' + p.ports + '</span><span>💶 ' + p.price + '</span></div>' +
        '<a class="aff" href="' + amz(p.q) + '" target="_blank" rel="sponsored nofollow noopener">Ver en Amazon →</a>';
      list.appendChild(c);
    });
    if (r.adapters) {
      var c2 = el('div', 'qz-card');
      c2.style.animationDelay = (r.picks.length * 120) + 'ms';
      c2.innerHTML = '<div class="qz-badge">Imprescindible</div><div class="qz-name">' + (r.adapters > 1 ? r.adapters + ' adaptadores' : 'Adaptador') + ' de enchufe europeo a americano</div>' +
        '<p>El cargador tiene clavija española: el adaptador hace que encaje en los enchufes de Estados Unidos (tipo A/B). Uno por cada cargador.</p>' +
        '<a class="aff" href="' + amz('adaptador enchufe europeo a americano tipo A') + '" target="_blank" rel="sponsored nofollow noopener">Ver adaptadores en Amazon →</a>';
      list.appendChild(c2);
    }
    body.appendChild(list);
    if (r.notes.length) {
      var n = el('div', 'qz-notes');
      r.notes.forEach(function (t) { n.appendChild(el('p', null, '💡 ' + t)); });
      body.appendChild(n);
    }
    var check = el('div', 'qz-check', '<strong>Lista para la maleta:</strong> ' +
      ['cargador' + (r.picks.length > 1 ? 'es' : ''), r.adapters ? 'adaptador' + (r.adapters > 1 ? 'es' : '') : null, 'un cable por aparato (y uno de repuesto)', has('movil') ? 'batería externa en el equipaje de mano' : null]
      .filter(Boolean).join(' · '));
    body.appendChild(check);
    var nav = el('div', 'qz-nav');
    var again = el('button', 'qz-back', '↺ Volver a empezar'); again.type = 'button';
    again.onclick = function () { A = { devices: [] }; step = 0; render(); root.scrollIntoView({ block: 'start' }); };
    nav.appendChild(again);
    body.appendChild(nav);
  }

  render();
})();
