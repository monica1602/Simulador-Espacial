/* Interface: navegação, telas do jogo, projeto e fontes. */
(function () {
  'use strict';
  const M = SE.motor;
  const $ = function (s) { return document.querySelector(s); };
  const esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  const guardar = {
    ler: function (k, padrao) { try { const v = localStorage.getItem('baseSegura.' + k); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; } },
    gravar: function (k, v) { try { localStorage.setItem('baseSegura.' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  };

  /* ---------- Acessibilidade ---------- */
  const prefs = guardar.ler('prefs', { texto: false, contraste: false, movimento: false });
  function aplicarPrefs() {
    document.documentElement.classList.toggle('texto-grande', prefs.texto);
    document.body.classList.toggle('contraste', prefs.contraste);
    document.body.classList.toggle('sem-movimento', prefs.movimento);
    $('#bt-texto').setAttribute('aria-pressed', prefs.texto);
    $('#bt-contraste').setAttribute('aria-pressed', prefs.contraste);
    $('#bt-movimento').setAttribute('aria-pressed', prefs.movimento);
  }
  [['#bt-texto', 'texto'], ['#bt-contraste', 'contraste'], ['#bt-movimento', 'movimento']].forEach(function (p) {
    $(p[0]).addEventListener('click', function () { prefs[p[1]] = !prefs[p[1]]; guardar.gravar('prefs', prefs); aplicarPrefs(); });
  });
  aplicarPrefs();

  const temVoz = 'speechSynthesis' in window;
  function ouvir(texto) {
    if (!temVoz) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'pt-BR';
    speechSynthesis.speak(u);
  }
  document.addEventListener('click', function (e) {
    const b = e.target.closest('[data-ouvir]');
    if (!b) return;
    const alvo = document.getElementById(b.getAttribute('data-ouvir'));
    if (alvo) ouvir(alvo.innerText.replace(/🔊 Ouvir|Próximo turno|Ver resultado/g, ''));
  });
  if (!temVoz) document.documentElement.classList.add('sem-voz');

  /* ---------- Navegação ---------- */
  const vistas = ['inicio', 'jogar', 'projeto', 'fontes'];
  function rota() {
    const v = (location.hash || '#inicio').slice(1);
    const atual = vistas.indexOf(v) >= 0 ? v : 'inicio';
    vistas.forEach(function (n) { $('#v-' + n).hidden = n !== atual; });
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === atual) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (atual === 'projeto' && !$('#projeto').innerHTML) renderProjeto();
    if (atual === 'fontes' && !$('#fontes').innerHTML) renderFontes();
    if (atual === 'jogar' && !jogo.estado) mostrarTela('s-missao');
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', rota);

  const telas = ['s-missao', 's-local', 's-intro', 's-quiz', 's-painel', 's-resultado', 's-relatorio'];
  function mostrarTela(id) {
    telas.forEach(function (t) { $('#' + t).hidden = t !== id; });
    const h = $('#' + id + ' h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
  }
  document.addEventListener('click', function (e) {
    const b = e.target.closest('[data-ir]');
    if (b) mostrarTela(b.getAttribute('data-ir'));
  });

  /* ---------- Estado da interface ---------- */
  const jogo = { modo: null, cenario: null, periodo: 'mai24', estado: null, escolhidas: [], solares: {}, fonteSolar: null, semente: null, quizAntes: null, quizDepois: null };

  /* 2. Seleção de missão */
  const MODOS_TXT = {
    treino: { icone: '🎓', texto: '4 turnos, com dicas da astronauta Lia. Bom para aprender.' },
    completa: { icone: '🚀', texto: '8 turnos. Na Lua: um ciclo de dia e noite inteiro.' },
    desafio: { icone: '☀️', texto: '8 turnos, sem dicas. Alertas solares vêm de datas reais do NASA DONKI.' }
  };
  function renderModos() {
    $('#lista-modos').innerHTML = Object.keys(M.MODOS).map(function (id) {
      const m = M.MODOS[id];
      return '<button type="button" class="cartao escolha" data-modo="' + id + '"><span class="icone-grande" aria-hidden="true">' + MODOS_TXT[id].icone + '</span><strong>' + m.nome + '</strong><span>' + MODOS_TXT[id].texto + '</span><span class="meta">Meta de ciência: ' + m.metaCiencia + '</span></button>';
    }).join('');
    renderHistorico($('#historico-inicio'), true);
  }
  $('#lista-modos').addEventListener('click', function (e) {
    const b = e.target.closest('[data-modo]');
    if (!b) return;
    jogo.modo = b.getAttribute('data-modo');
    renderLocais();
    mostrarTela('s-local');
  });

  /* 3. Lua ou Marte */
  function renderLocais() {
    $('#lista-locais').innerHTML = ['lua', 'marte'].map(function (id) {
      const c = SE.CENARIOS_TXT[id];
      const dif = id === 'lua' ? 'Recomendado para começar' : 'Um pouco mais difícil';
      return '<button type="button" class="cartao escolha local-' + id + '" data-local="' + id + '"><span class="icone-grande" aria-hidden="true">' + c.icone + '</span><strong>' + c.titulo + '</strong><span>' + c.resumo + '</span><span class="meta">' + dif + '</span></button>';
    }).join('');
    $('#periodo-solar').hidden = jogo.modo !== 'desafio';
    if (jogo.modo === 'desafio') {
      $('#lista-periodos').innerHTML = SE.donki.periodos.map(function (p) {
        return '<label class="opcao"><input type="radio" name="periodo" value="' + p.id + '"' + (p.id === jogo.periodo ? ' checked' : '') + '> <span><strong>' + p.nome + '</strong>' + (p.nota ? '<br><small>' + p.nota + '</small>' : '') + '</span></label>';
      }).join('');
    }
  }
  $('#lista-periodos').addEventListener('change', function (e) { jogo.periodo = e.target.value; });
  $('#lista-locais').addEventListener('click', function (e) {
    const b = e.target.closest('[data-local]');
    if (!b) return;
    jogo.cenario = b.getAttribute('data-local');
    jogo.semente = Math.floor(Math.random() * 1e9);
    prepararSolares().then(function () { renderIntro(); mostrarTela('s-intro'); });
  });

  function prepararSolares() {
    jogo.solares = {};
    jogo.fonteSolar = null;
    if (jogo.modo !== 'desafio') return Promise.resolve();
    const c = M.CENARIOS[jogo.cenario];
    const total = M.MODOS.desafio.turnos;
    const janela = Math.ceil((total - 1) * c.passoDias) + 1;
    const p = SE.donki.periodos.filter(function (x) { return x.id === jogo.periodo; })[0];
    const usarCopia = function (motivo) {
      const per = p.inicio ? p : SE.donki.periodos[0];
      jogo.solares = M.agendarSolares(SE.donki.copia(), per.inicio, c.passoDias, total);
      jogo.fonteSolar = { tipo: 'copia', periodo: per.nome, motivo: motivo || '' };
      $('#estado-donki').textContent = (motivo ? motivo + ' ' : '') + 'Usando a cópia local de eventos reais do DONKI (' + per.nome + ').';
    };
    if (p.inicio) { usarCopia(); return Promise.resolve(); }
    $('#estado-donki').textContent = 'Buscando eventos na API da NASA…';
    return SE.donki.buscar(janela).then(function (r) {
      const inicioJogo = new Date(Date.parse(r.fim) - (total - 1) * c.passoDias * 86400000).toISOString();
      jogo.solares = M.agendarSolares(r.eventos, inicioJogo, c.passoDias, total);
      jogo.fonteSolar = { tipo: 'aovivo', periodo: 'de ' + new Date(inicioJogo).toLocaleDateString('pt-BR') + ' até hoje', quantos: r.eventos.length };
      $('#estado-donki').textContent = r.eventos.length ? r.eventos.length + ' evento(s) SEP observado(s) encontrados ao vivo.' : 'O Sol ficou calmo: nenhum evento SEP observado nesse período. Só haverá alertas de outros tipos.';
    }).catch(function () { usarCopia('Não foi possível falar com a API da NASA agora.'); });
  }

  /* 4. Introdução */
  function renderIntro() {
    const c = SE.CENARIOS_TXT[jogo.cenario];
    $('#intro-titulo').textContent = M.CENARIOS[jogo.cenario].base + ' · ' + M.MODOS[jogo.modo].nome;
    $('#intro-texto').innerHTML = c.historia.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      (jogo.modo === 'desafio' && jogo.fonteSolar ? '<li>Alertas solares deste desafio: eventos SEP reais do NASA DONKI (' + esc(jogo.fonteSolar.periodo) + '). Cada turno representa ' + c.passo + '.</li>' : '');
    $('#intro-meta').textContent = M.MODOS[jogo.modo].metaCiencia + ' pontos em ' + M.MODOS[jogo.modo].turnos + ' turnos (' + c.passo + ')';
  }
  $('#bt-iniciar').addEventListener('click', iniciar);
  $('#bt-quiz-antes').addEventListener('click', function () { renderQuiz('antes'); });

  /* Teste rápido */
  function renderQuiz(quando) {
    $('#quiz-titulo').textContent = quando === 'antes' ? 'Teste rápido: antes da missão' : 'Teste rápido: depois da missão';
    $('#form-quiz').innerHTML = SE.QUIZ.map(function (q, i) {
      return '<fieldset class="pergunta"><legend>' + (i + 1) + '. ' + esc(q.p) + '</legend>' + q.o.map(function (o, j) {
        return '<label class="opcao"><input type="radio" name="q' + i + '" value="' + j + '" required> <span>' + esc(o) + '</span></label>';
      }).join('') + '</fieldset>';
    }).join('') + '<button type="submit" class="bt grande primario">' + (quando === 'antes' ? 'Pronto, começar a missão' : 'Ver meu relatório') + '</button>';
    $('#form-quiz').dataset.quando = quando;
    mostrarTela('s-quiz');
  }
  $('#form-quiz').addEventListener('submit', function (e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const acertos = SE.QUIZ.reduce(function (s, q, i) { return s + (Number(f.get('q' + i)) === q.c ? 1 : 0); }, 0);
    if (e.target.dataset.quando === 'antes') { jogo.quizAntes = acertos; iniciar(); }
    else { jogo.quizDepois = acertos; renderRelatorio(); mostrarTela('s-relatorio'); }
  });

  /* 5 e 6. Painel e decisões */
  function iniciar(mesmaSemente) {
    if (mesmaSemente !== true) jogo.semente = jogo.semente || Math.floor(Math.random() * 1e9);
    jogo.estado = M.novoJogo({ cenario: jogo.cenario, modo: jogo.modo, semente: jogo.semente, eventosSolares: jogo.solares });
    jogo.escolhidas = [];
    jogo.quizDepois = null;
    jogo.ultimo = null;
    $('#diario').innerHTML = '';
    mostrarTela('s-painel');
    renderPainel();
    abrirAlertaSeHouver();
  }

  function nivel(v, invertido) {
    const x = invertido ? 100 - v : v;
    if (x >= 50) return ['ok', 'OK'];
    if (x >= 25) return ['atencao', 'Atenção'];
    return ['perigo', 'Perigo'];
  }

  function barra(nome, icone, valor, invertido, extra) {
    const n = nivel(valor, invertido);
    return '<div class="recurso ' + n[0] + '"><div class="recurso-nome"><span aria-hidden="true">' + icone + '</span> ' + nome + ' <span class="valor">' + valor + '/100</span> <span class="selo-nivel">' + n[1] + '</span></div>' +
      '<div class="trilho" role="progressbar" aria-label="' + nome + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + valor + '"><div class="enchimento" style="width:' + valor + '%"></div></div>' + (extra ? '<small>' + extra + '</small>' : '') + '</div>';
  }

  function renderPainel() {
    const e = jogo.estado;
    const c = SE.CENARIOS_TXT[e.cenario];
    const fase = M.faseDia(e);
    $('#painel-titulo').textContent = M.CENARIOS[e.cenario].base;
    $('#painel-turno').innerHTML = c.unidade + ' <strong>' + e.turno + '</strong> de ' + e.totalTurnos + ' · ' + c.fases[fase] +
      (e.tempestade > 0 ? ' · 🌪️ Tempestade (' + e.tempestade + ')' : '') +
      (e.cenario === 'lua' && fase === 'dia' && e.turno === Math.ceil(e.totalTurnos / 2) ? ' · <span class="destaque">Última chance de carregar antes da noite!</span>' : '');
    const ultimo = jogo.ultimo;
    $('#cena').innerHTML = SE.cena({
      cenario: e.cenario, fase: fase, energia: e.energia, estufa: e.estufa, colhida: ultimo && ultimo.notas.indexOf('colheita') >= 0,
      sujeira: e.sujeira, paineisDanificados: e.flags.paineisDanificados, tempestade: e.tempestade > 0,
      eva: ultimo && ultimo.acoes.indexOf('eva') >= 0, contato: e.mensagens.length > 0,
      alerta: e.evento && e.evento.id === 'solar'
    });
    $('#cena').setAttribute('aria-label', 'Base em ' + c.titulo + ', ' + c.fases[fase] + (e.tempestade ? ', tempestade de poeira' : '') + (e.evento && e.evento.id === 'solar' ? ', alerta solar' : ''));
    const prob = [];
    if (e.flags.geradorDanificado) prob.push('gerador de oxigênio com defeito');
    if (e.flags.vazando) prob.push('vazamento de água');
    if (e.flags.paineisDanificados) prob.push('painéis cobertos de poeira');
    if (e.cenario === 'marte' && e.sujeira >= 0.12) prob.push('poeira nos painéis: −' + Math.round(e.sujeira * 100) + '% de energia');
    $('#recursos').innerHTML =
      barra('Energia (bateria)', '⚡', e.energia, false, 'Painéis neste turno: +' + M.geracao(e) + ' · Base: −' + M.consumoBase(e)) +
      barra('Oxigênio', '🫧', e.oxigenio) +
      barra('Água', '💧', e.agua) +
      barra('Comida', '🥫', e.comida, false, 'Estufa: ' + ['vazia', '🌱 1 de 3', '🌿 2 de 3'][e.estufa] + (e.colheitas ? ' · colheitas: ' + e.colheitas : '')) +
      barra('Exposição à radiação (somada)', '☢️', e.exposicao, true, 'Quanto menos, melhor. Limite da missão: 100.') +
      '<div class="ciencia-meta"><span aria-hidden="true">🔬</span> Ciência: <strong>' + e.ciencia + '</strong> de ' + e.metaCiencia + '<div class="trilho"><div class="enchimento ciencia" style="width:' + Math.min(100, e.ciencia / e.metaCiencia * 100) + '%"></div></div></div>' +
      (prob.length ? '<p class="problemas">⚠️ ' + prob.join(' · ') + '. A Manutenção resolve.</p>' : '') +
      (e.mensagens.length ? '<p class="mensagem">📡 Mensagem a caminho da Terra. A resposta chega no próximo sol.</p>' : '');
    renderAcoes();
  }

  function renderAcoes() {
    const e = jogo.estado;
    const max = M.acoesPermitidas(e);
    const disp = M.energiaDisponivel(e);
    const gasto = jogo.escolhidas.reduce(function (s, a) { return s + M.ACOES[a].energia; }, 0);
    $('#orcamento').innerHTML = '<strong>Tarefas:</strong> ' + jogo.escolhidas.length + ' de ' + max +
      ' · <strong>Energia para tarefas:</strong> ' + Math.max(0, disp - gasto) + (disp < 0 ? ' <span class="destaque">(bateria não cobre a base!)</span>' : '') +
      (e.resposta && e.resposta.perdeAcao ? '<br><small>O alerta deste turno tomou uma tarefa.</small>' : '');
    $('#acoes').innerHTML = Object.keys(M.ACOES).map(function (id) {
      const t = SE.ACOES_TXT[id];
      const marcada = jogo.escolhidas.indexOf(id) >= 0;
      const outras = jogo.escolhidas.filter(function (a) { return a !== id; });
      let motivo = marcada ? null : M.bloqueio(e, id, outras);
      if (!marcada && !motivo && jogo.escolhidas.length >= max) motivo = 'Já escolheu ' + max + ' tarefa' + (max > 1 ? 's' : '') + '.';
      const repetida = (id === 'pesquisa' || id === 'eva') && e.ultimaAcoes.indexOf(id) >= 0;
      const alerta = (id === 'eva' || (id === 'manutencao' && e.cenario === 'marte')) && e.evento && e.evento.id === 'solar' && !M.emAbrigo(e, outras);
      return '<button type="button" class="acao' + (marcada ? ' marcada' : '') + '" data-acao="' + id + '" aria-pressed="' + marcada + '"' + (motivo ? ' aria-disabled="true"' : '') + '>' +
        '<span class="acao-icone" aria-hidden="true">' + t.icone + '</span><span class="acao-nome">' + t.nome + '</span>' +
        '<span class="acao-custo">⚡ −' + M.ACOES[id].energia + '</span><span class="acao-efeito">' + esc(t[e.cenario]) + '</span>' +
        (repetida ? '<span class="acao-aviso">Repetida: rende metade.</span>' : '') +
        (alerta ? '<span class="acao-aviso">Alerta solar: exposição ×3!</span>' : '') +
        (motivo ? '<span class="acao-bloqueio">' + esc(motivo) + '</span>' : '') + '</button>';
    }).join('');
    $('#bt-confirmar').textContent = jogo.escolhidas.length === 0 ? 'Passar o turno sem tarefas' : jogo.escolhidas.length < max ? 'Confirmar turno (' + jogo.escolhidas.length + ' de ' + max + ')' : 'Confirmar turno';
    $('#lia-dica').innerHTML = M.MODOS[e.modo].dicas ? '<span class="lia-mini" aria-hidden="true">👩🏽‍🚀</span><p><strong>Lia:</strong> ' + esc(dica(e)) + '</p>' : '<span class="lia-mini" aria-hidden="true">📵</span><p>Modo desafio: sem dicas da Lia.</p>';
  }

  $('#acoes').addEventListener('click', function (ev) {
    const b = ev.target.closest('[data-acao]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const id = b.getAttribute('data-acao');
    const i = jogo.escolhidas.indexOf(id);
    if (i >= 0) jogo.escolhidas.splice(i, 1); else jogo.escolhidas.push(id);
    renderAcoes();
    const novo = document.querySelector('[data-acao="' + id + '"]');
    if (novo) novo.focus();
  });

  /* Dicas da astronauta Lia: regras fixas, sem IA generativa. */
  function dica(e) {
    const fase = M.faseDia(e);
    const ultimoDia = e.cenario === 'lua' && fase === 'dia' && e.turno === Math.ceil(e.totalTurnos / 2);
    if (e.evento && e.evento.id === 'solar' && !(e.resposta && e.resposta.abrigo)) return 'Alerta solar! Uma tarefa de abrigo protege todos. Evite sair lá fora agora.';
    if (e.oxigenio <= 30) return 'O oxigênio está baixo. Ele é o mais urgente!';
    if (e.agua <= 25) return 'A água está acabando. Reciclar água resolve' + (e.cenario === 'lua' ? ', e lembre que o oxigênio da Lua gasta água.' : '.');
    if (e.comida <= 30 && e.estufa === 0) return 'A comida está acabando e a estufa está vazia. Plantar leva 3 turnos…';
    if (ultimoDia && e.energia < 70) return 'É o último turno de Sol antes da noite lunar. Quanta energia vai sobrar na bateria?';
    if (fase === 'noite') return 'Noite lunar: os painéis não geram nada. Escolha tarefas que gastam pouca energia.';
    if (e.flags.geradorDanificado || e.flags.vazando || e.flags.paineisDanificados) return 'Tem algo quebrado. A Manutenção conserta tudo de uma vez.';
    if (e.cenario === 'marte' && e.sujeira >= 0.16) return 'A poeira já está tirando energia dos painéis. Limpar custa um pouco de radiação.';
    if (e.turno === 1) return 'Plantar cedo dá comida no fim. Que tal começar pela estufa?';
    if (e.estufa > 0) return 'A estufa está crescendo. Se ficar 2 turnos sem cuidado, as plantas murcham.';
    if (e.energia >= 90 && fase === 'dia') return 'A bateria está quase cheia: energia que passar de 100 se perde. Bom momento para tarefas caras.';
    if (e.ciencia < e.metaCiencia && e.turno > e.totalTurnos / 2) return 'Faltam ' + (e.metaCiencia - e.ciencia) + ' pontos de ciência. Sair dá mais, mas soma radiação.';
    return 'Pense no futuro: o que vai faltar daqui a dois turnos?';
  }

  /* 7. Alertas */
  function abrirAlertaSeHouver() {
    const e = jogo.estado;
    if (!e.evento || e.resposta) return;
    const t = SE.EVENTOS_TXT[e.evento.id];
    $('#alerta-icone').textContent = t.icone;
    $('#alerta-titulo').textContent = t.titulo;
    const real = e.evento.real;
    $('#alerta-real').innerHTML = real ? '<p class="real">🛰️ <strong>Evento real:</strong> partícula solar (SEP) detectada por <strong>' + esc(real.instrumento) + '</strong> em ' + esc(new Date(real.data).toLocaleString('pt-BR', { timeZone: 'UTC' })) + ' UTC. <a href="' + esc(real.link) + '" target="_blank" rel="noopener">Ver no DONKI</a><br><small>Foi medido perto da Terra ou por uma sonda. Não sabemos a dose que chegaria à Lua ou a Marte: aqui ele vira um alerta de treino.</small></p>' : '';
    $('#alerta-respostas').innerHTML = t.respostas.map(function (r, i) {
      return '<button type="button" class="bt resposta" data-resposta="' + i + '"><strong>' + esc(r.nome) + '</strong><span>' + esc(r.detalhe) + '</span></button>';
    }).join('');
    $('#alerta-ciencia').innerHTML = explicacao(t.ciencia);
    $('#d-alerta').classList.toggle('vermelho', e.evento.id === 'solar');
    abrirDialogo($('#d-alerta'));
  }
  $('#alerta-respostas').addEventListener('click', function (ev) {
    const b = ev.target.closest('[data-resposta]');
    if (!b) return;
    const e = jogo.estado;
    M.responderEvento(e, Number(b.getAttribute('data-resposta')));
    const t = SE.EVENTOS_TXT[e.evento.id];
    adicionarDiario('⚠️ ' + t.titulo + ' → ' + t.respostas[e.resposta.indice].nome);
    jogo.escolhidas = jogo.escolhidas.filter(function (a) { return !M.bloqueio(e, a, []); }).slice(0, M.acoesPermitidas(e));
    fecharDialogo($('#d-alerta'));
    renderPainel();
  });
  $('#d-alerta').addEventListener('cancel', function (ev) { ev.preventDefault(); });
  $('#d-turno').addEventListener('cancel', function (ev) { ev.preventDefault(); $('#bt-proximo').click(); });

  function abrirDialogo(d) { if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', ''); }
  function fecharDialogo(d) { if (typeof d.close === 'function' && d.open) d.close(); else d.removeAttribute('open'); }

  function explicacao(id) {
    const c = SE.CIENCIA[id];
    if (!c) return '';
    return '<h3>🔭 ' + esc(c.titulo) + '</h3><p><span class="etiqueta fato">Fato</span> ' + esc(c.fato) + '</p><p><span class="etiqueta jogo">No jogo</span> ' + esc(c.jogo) + '</p>' +
      '<p class="fontes-mini">Fontes: ' + c.fontes.map(function (f) { const x = SE.FONTES[f]; return '<a href="' + x.link + '" target="_blank" rel="noopener">' + esc(x.nome) + '</a>'; }).join(' · ') + '</p>';
  }

  /* Confirmar turno → 8. Explicação científica */
  $('#bt-confirmar').addEventListener('click', function () {
    const e = jogo.estado;
    let reg;
    try { reg = M.jogarTurno(e, jogo.escolhidas); } catch (err) { alert(err.message); return; }
    jogo.ultimo = reg;
    jogo.escolhidas = [];
    adicionarDiario(SE.CENARIOS_TXT[e.cenario].unidade + ' ' + reg.turno + ': ' + (reg.acoes.map(function (a) { return SE.ACOES_TXT[a].nome; }).join(' + ') || 'nenhuma tarefa'));
    renderResumo(reg);
    renderPainel();
    abrirDialogo($('#d-turno'));
  });

  const NOMES = { energia: ['⚡', 'Energia'], oxigenio: ['🫧', 'Oxigênio'], agua: ['💧', 'Água'], comida: ['🥫', 'Comida'], exposicao: ['☢️', 'Exposição'], ciencia: ['🔬', 'Ciência'] };
  const NOTAS = {
    bateriaCheia: '🔋 A bateria encheu e parte da energia dos painéis se perdeu.',
    colheita: '🌾 Colheita! +30 comida e +4 oxigênio.',
    repetida: '😓 Tarefa repetida: a equipe cansou e rendeu metade.',
    mensagemEnviada: '📡 Mensagem enviada. Em Marte, a resposta demora.',
    mensagemChegou: '📨 Chegou a resposta do Controle: +1 ciência.',
    respostaImediata: '📡 O Controle respondeu quase na hora (a Lua fica a ≈1,3 segundo-luz).',
    vazando: '💦 O vazamento levou 5 de água.',
    murchou: '🥀 A estufa ficou 2 turnos sem cuidado e as plantas murcharam um pouco.',
    apagao: '🌑 APAGÃO! A bateria zerou e o oxigênio caiu mais 10.'
  };
  function renderResumo(reg) {
    const e = jogo.estado;
    $('#turno-titulo').textContent = 'Resumo: ' + SE.CENARIOS_TXT[e.cenario].unidade.toLowerCase() + ' ' + reg.turno;
    $('#turno-mudancas').innerHTML = Object.keys(NOMES).map(function (k) {
      const d = reg.delta[k];
      const bom = k === 'exposicao' ? d <= 0 : d >= 0;
      return '<li class="' + (d === 0 ? 'igual' : bom ? 'sobe' : 'desce') + '"><span aria-hidden="true">' + NOMES[k][0] + '</span> ' + NOMES[k][1] + ': ' + reg.antes[k] + ' → <strong>' + reg.depois[k] + '</strong> (' + (d > 0 ? '+' : '') + d + ')</li>';
    }).join('');
    $('#turno-notas').innerHTML = reg.notas.filter(function (n, i, a) { return a.indexOf(n) === i && NOTAS[n]; }).map(function (n) { return '<li>' + NOTAS[n] + '</li>'; }).join('');
    $('#turno-ciencia').innerHTML = explicacao(temaDoTurno(reg, e));
    $('#bt-proximo').textContent = e.fim ? 'Ver resultado' : 'Próximo turno';
  }
  function temaDoTurno(reg, e) {
    if (reg.notas.indexOf('apagao') >= 0 || (e.cenario === 'lua' && reg.turno === Math.ceil(e.totalTurnos / 2))) return 'noite';
    if (reg.evento) return SE.EVENTOS_TXT[reg.evento].ciencia;
    const vistos = jogo.temasVistos || (jogo.temasVistos = {});
    const temas = reg.acoes.map(function (a) { return SE.ACOES_TXT[a].ciencia; });
    const novo = temas.filter(function (t) { return !vistos[t]; })[0] || temas[0] || 'ciencia';
    vistos[novo] = true;
    return novo;
  }
  $('#bt-proximo').addEventListener('click', function () {
    fecharDialogo($('#d-turno'));
    if (jogo.estado.fim) { finalizar(); return; }
    abrirAlertaSeHouver();
  });

  function adicionarDiario(t) { const li = document.createElement('li'); li.textContent = t; $('#diario').appendChild(li); }

  $('#bt-abandonar').addEventListener('click', function () {
    if (confirm('Sair desta missão? O progresso desta partida será perdido.')) { jogo.estado = null; mostrarTela('s-missao'); renderModos(); }
  });

  /* 9. Resultado */
  function momentos(e) {
    const lista = [];
    e.historico.forEach(function (r) {
      const u = SE.CENARIOS_TXT[e.cenario].unidade + ' ' + r.turno;
      if (r.notas.indexOf('colheita') >= 0) lista.push({ bom: true, t: u + ': colheita da estufa (+30 comida).' });
      if (r.notas.indexOf('apagao') >= 0) lista.push({ bom: false, t: u + ': apagão, a bateria não aguentou.' });
      if (r.evento === 'solar' && r.resposta === 0) lista.push({ bom: true, t: u + ': equipe protegida no abrigo durante o alerta solar.' });
      if (r.evento === 'solar' && r.resposta === 1) lista.push({ bom: false, t: u + ': trabalho continuou durante o alerta solar (+' + r.delta.exposicao + ' exposição).' });
      if (r.notas.indexOf('murchou') >= 0) lista.push({ bom: false, t: u + ': plantas murcharam sem cuidado.' });
      if (r.notas.indexOf('bateriaCheia') >= 0 && r.fase === 'dia' && e.cenario === 'lua') lista.push({ bom: false, t: u + ': energia desperdiçada com a bateria cheia.' });
    });
    return lista;
  }

  function finalizar() {
    const e = jogo.estado;
    const f = SE.FINAIS[e.fim];
    const cq = M.conquistas(e);
    const hist = guardar.ler('historico', []);
    hist.push({ data: new Date().toISOString(), cenario: e.cenario, modo: e.modo, fim: e.fim, ciencia: e.ciencia, meta: e.metaCiencia, exposicao: e.exposicao, turnos: e.historico.length, contagem: e.contagem, semente: e.semente });
    guardar.gravar('historico', hist.slice(-20));
    const m = momentos(e);
    $('#resultado').innerHTML = '<p class="icone-final" aria-hidden="true">' + f.icone + '</p><h2>' + f.titulo + '</h2><p>' + f.texto + '</p>' +
      '<p class="placar">🔬 Ciência ' + e.ciencia + '/' + e.metaCiencia + ' · ☢️ Exposição ' + e.exposicao + ' · 🫧 ' + e.oxigenio + ' · 💧 ' + e.agua + ' · 🥫 ' + e.comida + ' · ' + e.historico.length + ' de ' + e.totalTurnos + ' turnos</p>' +
      (cq.length ? '<h3>Conquistas</h3><ul class="conquistas">' + cq.map(function (c) { const x = SE.CONQUISTAS[c]; return '<li><span aria-hidden="true">' + x.icone + '</span><strong>' + x.nome + '</strong><small>' + x.texto + '</small></li>'; }).join('') + '</ul>' : '') +
      (m.length ? '<h3>Momentos importantes</h3><ul class="momentos">' + m.map(function (x) { return '<li class="' + (x.bom ? 'sobe' : 'desce') + '">' + (x.bom ? '👍 ' : '👎 ') + esc(x.t) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="botoes"><button type="button" class="bt grande primario" id="bt-relatorio">📋 Relatório de aprendizado</button>' +
      '<button type="button" class="bt grande" id="bt-repetir">🔁 Repetir o mesmo cenário</button>' +
      '<button type="button" class="bt grande" id="bt-nova">🚀 Nova missão</button></div>' +
      '<p class="nota">"Repetir o mesmo cenário" usa os mesmos eventos (semente ' + e.semente + '), para você testar outra estratégia e comparar.</p>';
    mostrarTela('s-resultado');
  }
  $('#resultado').addEventListener('click', function (ev) {
    if (ev.target.closest('#bt-relatorio')) { if (jogo.quizAntes != null && jogo.quizDepois == null) renderQuiz('depois'); else { renderRelatorio(); mostrarTela('s-relatorio'); } }
    if (ev.target.closest('#bt-repetir')) iniciar(true);
    if (ev.target.closest('#bt-nova')) { jogo.estado = null; jogo.semente = null; jogo.quizAntes = null; renderModos(); mostrarTela('s-missao'); }
  });

  /* 10. Relatório de aprendizado */
  function renderRelatorio() {
    const e = jogo.estado;
    const m = momentos(e);
    const usadas = Object.keys(e.contagem).sort(function (a, b) { return e.contagem[b] - e.contagem[a]; });
    const aprendizados = [];
    if (e.cenario === 'lua' && e.totalTurnos >= 8) aprendizados.push(e.apagoes ? 'A noite lunar zerou a bateria ' + e.apagoes + ' vez(es). Guardar energia no último turno de Sol ajuda.' : 'Você atravessou a noite lunar sem apagão: a energia guardada de dia segurou a base.');
    aprendizados.push(e.colheitas ? 'A estufa deu ' + e.colheitas + ' colheita(s): investir água e energia cedo trouxe comida depois.' : 'A estufa não chegou a colher. Plantar leva 3 cuidados; começar cedo evita faltar comida.');
    if (e.alertas) aprendizados.push(e.abrigoEmAlerta === e.alertas ? 'Em todos os alertas solares a equipe foi ao abrigo: risco imediato evitado.' : 'Em ' + (e.alertas - e.abrigoEmAlerta) + ' alerta(s) a equipe continuou trabalhando e somou mais exposição.');
    aprendizados.push('Exposição final: ' + e.exposicao + ' de 100. Cada saída soma; o total é o que importa no fim da missão.');
    if (e.cenario === 'marte') aprendizados.push((e.contagem.contato ? 'Você usou o rádio e esperou a resposta: em Marte ela leva minutos.' : 'Você não falou com a Terra. Em Marte, as respostas chegam atrasadas, então a equipe precisa de autonomia.'));
    if (e.desperdicio > 0) aprendizados.push(e.desperdicio + ' de energia se perdeu com a bateria cheia. Usar energia antes de encher é uma estratégia.');
    $('#relatorio').innerHTML = '<h2>📋 Relatório de aprendizado</h2>' +
      '<div class="cartoes dois"><article class="cartao"><h3>O que aconteceu</h3><ul>' + aprendizados.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></article>' +
      '<article class="cartao"><h3>Sua estratégia</h3><ul>' + usadas.map(function (a) { return '<li>' + SE.ACOES_TXT[a].icone + ' ' + SE.ACOES_TXT[a].nome + ': ' + e.contagem[a] + 'x</li>'; }).join('') + '</ul></article></div>' +
      (jogo.quizAntes != null && jogo.quizDepois != null ? '<article class="cartao"><h3>Teste rápido</h3><p>Antes: <strong>' + jogo.quizAntes + '/5</strong> · Depois: <strong>' + jogo.quizDepois + '/5</strong>' + (jogo.quizDepois > jogo.quizAntes ? ' 🎉 Você aprendeu coisas novas!' : '') + '</p></article>' : '') +
      (m.length ? '<article class="cartao"><h3>Qual decisão mais ajudou a missão?</h3><div class="opcoes" id="escolha-momento">' + m.map(function (x, i) { return '<button type="button" class="bt" data-momento="' + i + '">' + esc(x.t) + '</button>'; }).join('') + '</div><p id="retorno-momento" aria-live="polite"></p></article>' : '') +
      '<article class="cartao"><h3>Comparar estratégias</h3><div id="historico-rel"></div></article>' +
      '<div class="botoes"><button type="button" class="bt grande primario" id="bt-repetir2">🔁 Tentar outra estratégia no mesmo cenário</button><button type="button" class="bt grande" id="bt-nova2">🚀 Nova missão</button><button type="button" class="bt grande" onclick="window.print()">🖨️ Imprimir</button></div>';
    jogo.momentos = m;
    renderHistorico($('#historico-rel'), false);
  }
  $('#relatorio').addEventListener('click', function (ev) {
    const b = ev.target.closest('[data-momento]');
    if (b) {
      const x = jogo.momentos[Number(b.getAttribute('data-momento'))];
      $('#retorno-momento').textContent = x.bom ? 'Isso mesmo: essa decisão protegeu a missão. Qual foi o custo dela?' : 'Hmm, esse momento atrapalhou a missão. O que você faria diferente?';
    }
    if (ev.target.closest('#bt-repetir2')) iniciar(true);
    if (ev.target.closest('#bt-nova2')) { jogo.estado = null; jogo.semente = null; jogo.quizAntes = null; renderModos(); mostrarTela('s-missao'); }
  });

  function renderHistorico(el, curto) {
    const h = guardar.ler('historico', []);
    if (!h.length) { el.innerHTML = curto ? '' : '<p>Esta é sua primeira partida neste navegador.</p>'; return; }
    const linhas = h.slice(-8).reverse().map(function (x) {
      const top = Object.keys(x.contagem || {}).sort(function (a, b) { return x.contagem[b] - x.contagem[a]; }).slice(0, 2).map(function (a) { return SE.ACOES_TXT[a].icone; }).join(' ');
      return '<tr><td>' + new Date(x.data).toLocaleDateString('pt-BR') + '</td><td>' + SE.CENARIOS_TXT[x.cenario].icone + ' ' + M.MODOS[x.modo].nome + '</td><td>' + SE.FINAIS[x.fim].icone + ' ' + SE.FINAIS[x.fim].titulo + '</td><td>' + x.ciencia + '/' + x.meta + '</td><td>' + x.exposicao + '</td><td>' + top + '</td></tr>';
    }).join('');
    const estrategias = new Set(h.map(function (x) { return Object.keys(x.contagem || {}).sort().join(','); })).size;
    el.innerHTML = (curto ? '<h3>Suas últimas partidas</h3>' : '<p>Você já testou <strong>' + estrategias + '</strong> combinação(ões) diferente(s) de tarefas.</p>') +
      '<div class="tabela"><table><thead><tr><th>Data</th><th>Missão</th><th>Final</th><th>Ciência</th><th>Exposição</th><th>Mais usadas</th></tr></thead><tbody>' + linhas + '</tbody></table></div>';
  }

  /* ---------- Projeto ---------- */
  function lista(a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function exemploCincoTurnos() {
    const e = M.novoJogo({ cenario: 'lua', modo: 'completa', semente: 2026 });
    const plano = [['estufa', 'oxigenio'], ['estufa', 'pesquisa'], ['estufa', 'eva'], ['oxigenio', 'agua'], ['pesquisa', 'contato']];
    const linhas = [];
    plano.forEach(function (p) {
      let ev = '—';
      if (e.evento) { ev = SE.EVENTOS_TXT[e.evento.id].titulo + ' → ' + SE.EVENTOS_TXT[e.evento.id].respostas[0].nome; M.responderEvento(e, 0); }
      const ok = []; p.forEach(function (a) { if (ok.length < M.acoesPermitidas(e) && !M.bloqueio(e, a, ok)) ok.push(a); });
      const r = M.jogarTurno(e, ok);
      linhas.push('<tr><td>' + r.turno + ' (' + (r.fase === 'dia' ? 'dia' : 'noite') + ')</td><td>' + esc(ev) + '</td><td>' + ok.map(function (a) { return SE.ACOES_TXT[a].nome; }).join(' + ') + '</td><td>+' + r.geracao + '</td><td>' + r.depois.energia + '</td><td>' + r.depois.oxigenio + '</td><td>' + r.depois.agua + '</td><td>' + r.depois.comida + '</td><td>' + r.depois.exposicao + '</td><td>' + r.depois.ciencia + '</td></tr>');
    });
    return '<div class="tabela"><table><thead><tr><th>Turno</th><th>Evento e resposta</th><th>Ações</th><th>Painéis</th><th>⚡</th><th>🫧</th><th>💧</th><th>🥫</th><th>☢️</th><th>🔬</th></tr></thead><tbody><tr><td>Início</td><td>—</td><td>—</td><td>—</td><td>80</td><td>70</td><td>70</td><td>60</td><td>0</td><td>0</td></tr>' + linhas.join('') + '</tbody></table></div>';
  }

  function renderProjeto() {
    const P = SE.PROJETO;
    const ord = P.propostas.slice().sort(function (a, b) { return SE.pontuacao(b) - SE.pontuacao(a); });
    const top = P.top3.map(function (t) { return t.id; });
    const nomeDe = function (id) { return P.propostas.filter(function (p) { return p.id === id; })[0].nome; };
    const partes = [
      ['p1', '1. Resumo do desafio', '<p>' + esc(P.resumo) + '</p><h3>As três maiores dificuldades</h3><ol>' + P.dificuldades.map(function (d) { return '<li><strong>' + esc(d.t) + '.</strong> ' + esc(d.d) + '</li>'; }).join('') + '</ol>'],
      ['p2', '2. Dez propostas de solução', P.propostas.map(function (p) {
        return '<details class="proposta"><summary><strong>' + p.id + '. ' + esc(p.nome) + '</strong> — <em>' + esc(p.slogan) + '</em> <span class="pontos">' + SE.pontuacao(p) + ' pts</span></summary>' +
          '<dl><dt>Conceito</dt><dd>' + esc(p.conceito) + '</dd><dt>Problema</dt><dd>' + esc(p.problema) + '</dd><dt>Público</dt><dd>' + esc(p.publico) + '</dd><dt>Objetivo educativo</dt><dd>' + esc(p.objetivo) + '</dd>' +
          '<dt>Como começa</dt><dd>' + esc(p.inicio) + '</dd><dt>Missão</dt><dd>' + esc(p.missao) + '</dd><dt>Decisões</dt><dd>' + esc(p.decisoes) + '</dd><dt>Recursos</dt><dd>' + esc(p.recursos) + '</dd><dt>Como interagem</dt><dd>' + esc(p.interacao) + '</dd>' +
          '<dt>Eventos</dt><dd>' + esc(p.eventos) + '</dd><dt>Efeito no futuro</dt><dd>' + esc(p.futuro) + '</dd><dt>Fim</dt><dd>' + esc(p.fim) + '</dd><dt>Tentar de novo</dt><dd>' + esc(p.repetir) + '</dd>' +
          '<dt>Diferencial</dt><dd>' + esc(p.diferencial) + ' Elemento criativo: ' + esc(p.criativo) + '</dd><dt>Ciência real</dt><dd>' + esc(p.cienciaReal) + '</dd><dt>Curiosidade / demonstração</dt><dd>' + esc(p.curiosidade) + ' · ' + esc(p.atrativo) + '</dd>' +
          '<dt>Viabilidade</dt><dd>Complexidade ' + esc(p.complexidade) + ' · ' + esc(p.tecnologias) + ' · APIs: ' + esc(p.apis) + ' · IA: ' + esc(p.ia) + ' · MVP em ' + esc(p.tempo) + '. Dificuldade: ' + esc(p.dificuldadesTec) + ' Simplificação: ' + esc(p.simplificar) + '</dd></dl></details>';
      }).join('')],
      ['p3', '3. Tabela comparativa', '<p>Notas de 1 a 5, com pesos explícitos (somam 100). Pontuação = Σ(nota × peso) ÷ 5, de 0 a 100. <strong>É a avaliação deste projeto, não o critério oficial da NASA.</strong></p><div class="tabela"><table class="matriz"><thead><tr><th>Proposta</th>' + P.criterios.map(function (c) { return '<th>' + esc(c.nome) + ' <small>(' + c.peso + ')</small></th>'; }).join('') + '<th>Total</th><th>Justificativa</th></tr></thead><tbody>' +
        ord.map(function (p) { return '<tr' + (top.indexOf(p.id) >= 0 ? ' class="top"' : '') + '><th scope="row">' + p.id + '. ' + esc(p.nome) + '</th>' + p.notas.map(function (n) { return '<td>' + n + '</td>'; }).join('') + '<td><strong>' + SE.pontuacao(p) + '</strong></td><td>' + esc(P.justificativas[p.id]) + '</td></tr>'; }).join('') + '</tbody></table></div>'],
      ['p4', '4. As três melhores', '<ol>' + P.top3.map(function (t) { return '<li><strong>' + esc(nomeDe(t.id)) + '</strong><br>Pontos fortes: ' + esc(t.fortes) + '<br>Limitações: ' + esc(t.limites) + '<br>Riscos: ' + esc(t.riscos) + '</li>'; }).join('') + '</ol>'],
      ['p5', '5. Desenvolvimento das três', '<p>Detalhes completos de cada uma estão na parte 2 (abra o cartão). Partida demonstrativa: o próprio jogo — modo <a href="#jogar">Missão completa na Lua</a> (proposta 1), <a href="#jogar">Marte</a> (proposta 2) e <a href="#jogar">Desafio do Sol real</a> (proposta 3).</p><h3>Telas (10 telas do prompt, todas implementadas)</h3><ol><li>Tela inicial: apresentação e três sistemas.</li><li>Seleção de missão: Treinamento, Missão completa, Desafio do Sol real.</li><li>Lua ou Marte, e período solar real no desafio.</li><li>Introdução à história, com regras e botão Ouvir.</li><li>Painel da base: cena desenhada, barras com cor + texto, ciência e problemas ativos.</li><li>Decisões: 8 cartas grandes com custo, efeito e motivo de bloqueio.</li><li>Alertas e emergências: janela com 2 respostas e explicação.</li><li>Explicação científica: depois de cada turno, com "Fato" × "No jogo".</li><li>Resultado: final, conquistas e momentos importantes.</li><li>Relatório de aprendizado: estratégia, teste antes/depois e comparação de partidas.</li></ol>'],
      ['p6', '6. Proposta recomendada: ' + esc(P.nome), '<p>' + esc(P.recomendacao) + '</p><h3>Objetivos de aprendizagem mensuráveis</h3><ol>' + P.objetivos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol><h3>Inteligência artificial: vale a pena?</h3><div class="tabela"><table><thead><tr><th>Possibilidade</th><th>Benefício</th><th>Complexidade e custo</th><th>Riscos</th><th>Alternativa sem IA (usada aqui)</th></tr></thead><tbody><tr><td>Assistente que explica conceitos</td><td>Dúvidas na hora</td><td>Alta; API paga</td><td>Erros científicos, privacidade</td><td>Textos revisados com fonte</td></tr><tr><td>Astronauta que orienta</td><td>Engajamento</td><td>Média</td><td>Respostas imprevisíveis</td><td>Lia com dicas por regras</td></tr><tr><td>Dicas contextualizadas</td><td>Ajuda no momento certo</td><td>Baixa sem IA</td><td>—</td><td>Regras sobre o estado do jogo</td></tr><tr><td>Perguntas geradas</td><td>Variedade</td><td>Média</td><td>Perguntas erradas</td><td>Banco fixo de 5 perguntas</td></tr><tr><td>Adaptação da dificuldade</td><td>Ritmo certo</td><td>Média</td><td>Opaco para o professor</td><td>3 modos fixos</td></tr><tr><td>Relatório personalizado</td><td>Feedback rico</td><td>Média</td><td>Dados de crianças</td><td>Relatório calculado no navegador</td></tr></tbody></table></div><p>Se no futuro houver IA generativa: respostas só a partir dos textos revisados do jogo (base fechada), nenhum dado pessoal enviado, sem chat livre, e professor podendo desligar.</p>'],
      ['p7', '7. Mecânicas e modelo matemático', '<p><span class="etiqueta jogo">Parâmetros didáticos</span> Escala de 0 a 100. Os números foram escolhidos para equilibrar o jogo e <strong>não são medições reais</strong>.</p>' +
        '<h3>Variáveis de estado</h3><p>E (bateria), O (oxigênio), A (água), C (comida), X (exposição acumulada), S (ciência), P (etapas da estufa, 0–2), D (sujeira dos painéis, Marte).</p>' +
        '<h3>Atualização a cada turno</h3><pre>E ← min(100, E + G) − B − Σ custo das ações\nG = 32 (Lua, dia) | 0 (Lua, noite) | 22 × (1 − D) (Marte)\n    × 0,5 se painéis com poeira  × 0,35 em tempestade\nB = 8, +4 na noite lunar, −4 no modo economia\nO ← O + produção − 10     A ← A + reciclagem − 8 (− 5 se vazando)\nC ← C + colheita − 8      X ← X + 3 (Lua) ou 2 (Marte), 0 no abrigo\nSe E &lt; 0: E = 0 e O ← O − 10 (apagão)</pre>' +
        '<h3>Custos das decisões</h3><div class="tabela"><table><thead><tr><th>Ação</th><th>⚡</th><th>Efeito</th></tr></thead><tbody>' + Object.keys(M.ACOES).map(function (a) { return '<tr><td>' + SE.ACOES_TXT[a].icone + ' ' + SE.ACOES_TXT[a].nome + '</td><td>−' + M.ACOES[a].energia + '</td><td>Lua: ' + esc(SE.ACOES_TXT[a].lua) + '<br>Marte: ' + esc(SE.ACOES_TXT[a].marte) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<h3>Limites, sucesso e falha</h3><ul><li>Todos os recursos ficam entre 0 e 100; energia acima de 100 se perde.</li><li>Falha: O, A ou C = 0, ou X = 100.</li><li>Sucesso: sobreviver a todos os turnos com S ≥ meta (4, 10 ou 12).</li><li>Final intermediário: sobreviver sem a meta de ciência.</li></ul>' +
        '<h3>Regras de equilíbrio</h3><ul><li>Só 2 ações por turno, e alertas podem tomar uma.</li><li>Repetir pesquisa ou caminhada no turno seguinte rende metade.</li><li>Na Lua, oxigênio gasta água; na noite, os painéis não geram e o aquecimento gasta mais.</li><li>A estufa murcha se ficar 2 turnos sem cuidado.</li><li>Bateria com teto de 100: não dá para acumular energia infinita.</li><li>Teste automático: nenhuma dupla fixa de ações vence a Missão completa (simulação com 100 sementes por dupla).</li></ul>' +
        '<h3>Exemplo: cinco turnos na Lua (semente 2026, calculado ao vivo pelo motor do jogo)</h3>' + exemploCincoTurnos() +
        '<h3>O que tem base científica e o que é didático</h3><div class="tabela"><table><thead><tr><th>Regra</th><th>Base</th></tr></thead><tbody><tr><td>Metade da missão lunar é noite sem geração solar</td><td><span class="etiqueta fato">Fato</span> ciclo de 29,5 dias (NASA Moon Phases)</td></tr><tr><td>Oxigênio da Lua gasta água; o de Marte usa o ar</td><td><span class="etiqueta fato">Fato</span> eletrólise (ISS) e MOXIE</td></tr><tr><td>Reciclar água é necessário</td><td><span class="etiqueta fato">Fato</span> ECLSS recupera ≈ 98%</td></tr><tr><td>Radiação soma ao sair e o abrigo protege</td><td><span class="etiqueta fato">Fato</span> (ideia geral) · <span class="etiqueta jogo">Didático</span> os valores</td></tr><tr><td>Tempestade de poeira corta energia</td><td><span class="etiqueta fato">Fato</span> Opportunity 2018 · <span class="etiqueta jogo">Didático</span> o fator 0,35</td></tr><tr><td>Resposta de Marte no próximo turno</td><td><span class="etiqueta jogo">Didático</span> o atraso real é de minutos</td></tr><tr><td>Todas as quantidades (10, 22, 32, …)</td><td><span class="etiqueta jogo">Didático</span></td></tr></tbody></table></div>'],
      ['p8', '8. Fontes de dados da NASA', '<p>A tabela completa, com instituição, link, formato, autenticação, uso no jogo, limitações e atribuição, está em <a href="#fontes">Fontes NASA</a>.</p>'],
      ['p9', '9. Arquitetura técnica', '<div class="tabela"><table><thead><tr><th>Peça</th><th>Escolha</th><th>Por quê</th></tr></thead><tbody><tr><td>Frontend</td><td>HTML5, CSS e JavaScript puro</td><td>Sem instalação nem build; abre em qualquer navegador e tablet.</td></tr><tr><td>Regras</td><td><code>js/motor.js</code> sem acesso à página</td><td>Pode ser testado no Node.js e reaproveitado.</td></tr><tr><td>Visual</td><td>SVG desenhado em código</td><td>Leve, nítido em qualquer tela, sem imagens grandes.</td></tr><tr><td>Dados</td><td>API DONKI (JSON) + cópia local em <code>data/donki-sep.js</code></td><td>Funciona mesmo sem internet ou sem a API.</td></tr><tr><td>Backend</td><td>Nenhum</td><td>Não é necessário: a API da NASA permite acesso direto do navegador (CORS). Um servidor só seria útil para guardar uma chave própria da API ou dados de turmas.</td></tr><tr><td>Hospedagem</td><td>GitHub Pages</td><td>Gratuito, sem login para os jogadores.</td></tr><tr><td>Progresso</td><td>localStorage do navegador</td><td>Nenhum dado de criança sai do computador.</td></tr><tr><td>Considerados e não usados</td><td>React, Phaser, FastAPI</td><td>Úteis em projetos maiores, mas aumentariam o tempo de montagem em 48 h.</td></tr></tbody></table></div>'],
      ['p10', '10. MVP e cronograma de 48 horas', '<div class="cartoes tres"><article class="cartao"><h3>Essenciais</h3>' + lista(P.mvp.essenciais) + '</article><article class="cartao"><h3>Desejáveis</h3>' + lista(P.mvp.desejaveis) + '</article><article class="cartao"><h3>Futuras</h3>' + lista(P.mvp.futuras) + '</article></div><p>' + esc(P.mvp.escopo) + '</p><div class="tabela"><table><thead><tr><th>Horas</th><th>Etapa</th><th>Atividades</th><th>Entrega verificável</th></tr></thead><tbody>' + P.cronograma.map(function (c) { return '<tr><td>' + c.h + '</td><td>' + esc(c.etapa) + '</td><td>' + esc(c.itens) + '</td><td>' + esc(c.entrega) + '</td></tr>'; }).join('') + '</tbody></table></div>'],
      ['p11', '11. Testes e avaliação educativa', '<p>Testes automáticos do motor: <code>tests/motor.test.mjs</code> (regras, limites, equilíbrio). Indicadores para testes com crianças — <strong>ainda não aplicados, sem resultados</strong>:</p><div class="tabela"><table><thead><tr><th>Indicador</th><th>Como medir</th></tr></thead><tbody>' + P.indicadores.map(function (i) { return '<tr><td>' + esc(i.nome) + '</td><td>' + esc(i.como) + '</td></tr>'; }).join('') + '</tbody></table></div>'],
      ['p12', '12. Pitch e demonstração', '<h3>Frase de até 30 segundos</h3><blockquote>' + esc(P.frase30) + '</blockquote><h3>Pitch de cerca de 3 minutos</h3><ol>' + P.pitch.map(function (p) { return '<li><strong>' + esc(p.t) + ':</strong> ' + esc(p.d) + '</li>'; }).join('') + '</ol>'],
      ['p13', '13. Riscos, limitações e melhorias', '<div class="tabela"><table><thead><tr><th>Risco ou limitação</th><th>Como lidamos</th></tr></thead><tbody>' + P.riscos.map(function (r) { return '<tr><td>' + esc(r.r) + '</td><td>' + esc(r.m) + '</td></tr>'; }).join('') + '</tbody></table></div>'],
      ['p14', '14. Checklist de entrega', '<ul class="checklist">' + P.checklist.map(function (c) { return '<li class="' + c.s + '"><span class="etiqueta ' + c.s + '">' + { feito: 'Implementado', planejado: 'Planejado', futuro: 'Futuro' }[c.s] + '</span> ' + esc(c.item) + '</li>'; }).join('') + '</ul>']
    ];
    $('#projeto').innerHTML = '<p class="sub">' + esc(P.nome) + ' — análise feita a partir do prompt do desafio, nas 14 partes pedidas.</p>' +
      '<nav class="sumario" aria-label="Partes do projeto"><ol>' + partes.map(function (p) { return '<li><a href="#' + p[0] + '" data-ancora>' + p[1] + '</a></li>'; }).join('') + '</ol></nav>' +
      partes.map(function (p) { return '<section class="parte" id="' + p[0] + '"><h2>' + p[1] + '</h2>' + p[2] + '</section>'; }).join('');
  }
  document.addEventListener('click', function (e) {
    const a = e.target.closest('[data-ancora]');
    if (!a) return;
    e.preventDefault();
    const alvo = document.getElementById(a.getAttribute('href').slice(1));
    if (alvo) { alvo.scrollIntoView({ behavior: prefs.movimento ? 'auto' : 'smooth' }); alvo.querySelector('h2').setAttribute('tabindex', '-1'); alvo.querySelector('h2').focus({ preventScroll: true }); }
  });

  /* ---------- Fontes ---------- */
  function renderFontes() {
    const campos = [['inst', 'Instituição'], ['tipo', 'Tipo de informação'], ['formato', 'Formato'], ['freq', 'Atualização'], ['auth', 'Autenticação'], ['uso', 'Uso no jogo'], ['limites', 'Limitações'], ['atrib', 'Atribuição']];
    const copia = SE.donki.copia();
    $('#fontes').innerHTML = '<p>Regra do projeto: não inventar dados. Quando algo não pôde ser confirmado, aparece como <em>pendente de verificação</em>.</p>' +
      Object.keys(SE.FONTES).map(function (k) {
        const f = SE.FONTES[k];
        return '<details class="fonte"><summary><strong>' + esc(f.nome) + '</strong></summary><dl><dt>Link</dt><dd><a href="' + f.link + '" target="_blank" rel="noopener">' + esc(f.link) + '</a></dd>' + campos.map(function (c) { return '<dt>' + c[1] + '</dt><dd>' + esc(f[c[0]]) + '</dd>'; }).join('') + '</dl></details>';
      }).join('') +
      '<h2>Cópia local dos eventos DONKI usados no jogo</h2><p>' + copia.length + ' eventos SEP observados por instrumentos (previsões de modelo removidas), copiados da API em 30/11/2026.</p><div class="tabela"><table><thead><tr><th>Data (UTC)</th><th>Instrumento</th><th>Registro</th></tr></thead><tbody>' +
      copia.map(function (e) { return '<tr><td>' + esc(e.data.replace('T', ' ').replace('Z', '')) + '</td><td>' + esc(e.instrumento) + '</td><td><a href="' + esc(e.link) + '" target="_blank" rel="noopener">' + esc(e.id) + '</a></td></tr>'; }).join('') + '</tbody></table></div>';
  }

  /* ---------- Início ---------- */
  $('#cena-inicio').innerHTML = SE.cena({ cenario: 'lua', fase: 'dia', energia: 80, estufa: 2, sujeira: 0 });
  renderModos();
  rota();
})();
