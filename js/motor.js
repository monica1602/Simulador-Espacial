/* Motor da simulação: regras puras, sem acesso à página.
   Todos os números daqui são PARÂMETROS DIDÁTICOS (escala 0–100), escolhidos para o jogo
   ficar equilibrado. Eles não são medições reais. As ideias científicas por trás de cada
   regra estão em js/dados.js (SE.CIENCIA) com as fontes da NASA. */
(function (root) {
  'use strict';

  function gerador(semente) {
    let a = (semente >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const MODOS = {
    treino: { nome: 'Treinamento', turnos: 4, metaCiencia: 4, chanceEvento: 0.35, dicas: true },
    completa: { nome: 'Missão completa', turnos: 8, metaCiencia: 10, chanceEvento: 0.5, dicas: true },
    desafio: { nome: 'Desafio do Sol real', turnos: 8, metaCiencia: 12, chanceEvento: 0.5, dicas: false }
  };

  const CENARIOS = {
    lua: {
      nome: 'Lua', base: 'Base Lunar Artemis Jr.', unidade: 'turno', passoDias: 3.7,
      geracaoDia: 32, geracaoNoite: 0, consumoBase: 8, aquecimentoNoite: 4,
      exposicaoBase: 3, aguaParaOxigenio: 5, inicio: { energia: 80, oxigenio: 70, agua: 70, comida: 60 }, atrasoComunicacao: false, sujeiraPorTurno: 0,
      eventos: ['falhaO2', 'vazamento', 'paineis', 'estufa', 'solar']
    },
    marte: {
      nome: 'Marte', base: 'Colônia Marte Jr.', unidade: 'sol', passoDias: 1.03,
      geracaoDia: 22, geracaoNoite: 22, consumoBase: 8, aquecimentoNoite: 0,
      exposicaoBase: 2, aguaParaOxigenio: 0, inicio: { energia: 80, oxigenio: 70, agua: 60, comida: 60 }, atrasoComunicacao: true, sujeiraPorTurno: 0.04,
      eventos: ['falhaO2', 'vazamento', 'tempestade', 'estufa', 'solar']
    }
  };

  const CONSUMO_TRIPULACAO = { oxigenio: 10, agua: 8, comida: 8 };
  const LIMITE = 100;
  const ACOES_POR_TURNO = 2;

  const ACOES = {
    oxigenio: { energia: 15 },
    agua: { energia: 10 },
    estufa: { energia: 10 },
    pesquisa: { energia: 12 },
    eva: { energia: 5 },
    manutencao: { energia: 6 },
    abrigo: { energia: 3 },
    contato: { energia: 4 }
  };

  const EVENTOS = {
    falhaO2: [
      { efeitos: { energia: -8 }, perdeAcao: true },
      { flag: 'geradorDanificado' }
    ],
    vazamento: [
      { efeitos: { energia: -6 }, perdeAcao: true },
      { flag: 'vazando' }
    ],
    paineis: [
      { efeitos: { exposicao: 5 }, perdeAcao: true, externo: true },
      { flag: 'paineisDanificados' }
    ],
    tempestade: [
      { tempestade: 3, economia: true },
      { tempestade: 3, economia: false }
    ],
    estufa: [
      { efeitos: { energia: -5, agua: -4 } },
      { efeitos: { estufa: -1 } }
    ],
    solar: [
      { abrigo: true, perdeAcao: true },
      { efeitos: { exposicao: 12 }, alertaSemAbrigo: true }
    ]
  };

  function limitar(v) { return Math.max(0, Math.min(LIMITE, v)); }

  function novoJogo(opcoes) {
    const o = opcoes || {};
    const cenario = CENARIOS[o.cenario] ? o.cenario : 'lua';
    const modo = MODOS[o.modo] ? o.modo : 'completa';
    const semente = o.semente != null ? o.semente : Math.floor(Math.random() * 1e9);
    const estado = {
      cenario, modo, semente,
      turno: 1, totalTurnos: MODOS[modo].turnos, metaCiencia: MODOS[modo].metaCiencia,
      energia: CENARIOS[cenario].inicio.energia, oxigenio: CENARIOS[cenario].inicio.oxigenio,
      agua: CENARIOS[cenario].inicio.agua, comida: CENARIOS[cenario].inicio.comida, exposicao: 0, ciencia: 0,
      estufa: 0, estufaSemCuidado: 0, colheitas: 0, sujeira: 0,
      flags: {}, tempestade: 0, economia: false,
      eventosSolares: o.eventosSolares || {},
      evento: null, resposta: null, mensagens: [], ultimaAcoes: [],
      historico: [], contagem: {}, minimo: Object.assign({}, CENARIOS[cenario].inicio),
      abrigoEmAlerta: 0, alertas: 0, desperdicio: 0, apagoes: 0, respostasEventos: [],
      fim: null
    };
    sortearEvento(estado);
    return estado;
  }

  function sorteio(estado, n) {
    return gerador(estado.semente + estado.turno * 7919 + n * 104729)();
  }

  function sortearEvento(estado) {
    estado.inicioTurno = { energia: estado.energia, oxigenio: estado.oxigenio, agua: estado.agua, comida: estado.comida, exposicao: estado.exposicao, ciencia: estado.ciencia };
    estado.evento = null;
    estado.resposta = null;
    if (estado.fim) return;
    const real = estado.eventosSolares[estado.turno];
    if (real) {
      estado.evento = { id: 'solar', real };
      return;
    }
    if (estado.turno === 1) return;
    const modo = MODOS[estado.modo];
    if (sorteio(estado, 0) >= modo.chanceEvento) return;
    const anterior = estado.historico.length ? estado.historico[estado.historico.length - 1].evento : null;
    const possiveis = CENARIOS[estado.cenario].eventos.filter(function (id) {
      if (id === anterior) return false;
      if (id === 'solar' && estado.modo === 'desafio') return false;
      if (id === 'estufa' && estado.estufa === 0) return false;
      if (id === 'tempestade' && (estado.flags.teveTempestade || estado.tempestade > 0)) return false;
      if (id === 'paineis' && estado.flags.paineisDanificados) return false;
      if (id === 'falhaO2' && estado.flags.geradorDanificado) return false;
      if (id === 'vazamento' && estado.flags.vazando) return false;
      return true;
    });
    if (!possiveis.length) return;
    const todos = CENARIOS[estado.cenario].eventos;
    const prioridade = function (id) { return sorteio(estado, 1 + todos.indexOf(id)); };
    const id = possiveis.slice().sort(function (a, b) { return prioridade(a) - prioridade(b); })[0];
    estado.evento = { id };
  }

  function faseDia(estado, turno) {
    const t = turno || estado.turno;
    if (estado.cenario !== 'lua') return 'dia';
    return t <= Math.ceil(estado.totalTurnos / 2) ? 'dia' : 'noite';
  }

  function geracao(estado) {
    const c = CENARIOS[estado.cenario];
    let g = faseDia(estado) === 'dia' ? c.geracaoDia : c.geracaoNoite;
    g *= (1 - estado.sujeira);
    if (estado.flags.paineisDanificados) g *= 0.5;
    if (estado.tempestade > 0) g *= 0.35;
    return Math.round(g);
  }

  function consumoBase(estado) {
    const c = CENARIOS[estado.cenario];
    let v = c.consumoBase;
    if (faseDia(estado) === 'noite') v += c.aquecimentoNoite;
    if (estado.tempestade > 0 && estado.economia) v -= 4;
    return v;
  }

  function energiaDisponivel(estado) {
    return Math.min(LIMITE, estado.energia + geracao(estado)) - consumoBase(estado);
  }

  function acoesPermitidas(estado) {
    return estado.resposta && estado.resposta.perdeAcao ? ACOES_POR_TURNO - 1 : ACOES_POR_TURNO;
  }

  function emAbrigo(estado, escolhidas) {
    return (estado.resposta && estado.resposta.abrigo) || escolhidas.indexOf('abrigo') >= 0;
  }

  function bloqueio(estado, id, escolhidas) {
    const c = CENARIOS[estado.cenario];
    if (id === 'estufa' && estado.tempestade > 0 && estado.economia) return 'Luzes da estufa desligadas no modo economia.';
    if ((id === 'eva' || (id === 'manutencao' && estado.cenario === 'marte')) && emAbrigo(estado, escolhidas)) return 'A equipe está no abrigo.';
    if (id === 'abrigo' && escolhidas.some(function (a) { return a === 'eva' || (a === 'manutencao' && estado.cenario === 'marte'); })) return 'Alguém está do lado de fora.';
    if (id === 'oxigenio' && c.aguaParaOxigenio > estado.agua + (escolhidas.indexOf('agua') >= 0 ? 16 : 0)) return 'Falta água para separar o oxigênio.';
    if (id === 'contato' && estado.mensagens.length) return 'Já há uma mensagem a caminho.';
    const gasto = escolhidas.reduce(function (s, a) { return s + ACOES[a].energia; }, 0);
    if (escolhidas.indexOf(id) < 0 && gasto + ACOES[id].energia > Math.max(0, energiaDisponivel(estado))) return 'Energia insuficiente.';
    return null;
  }

  function responderEvento(estado, indice) {
    if (!estado.evento || estado.resposta) return estado;
    const r = EVENTOS[estado.evento.id][indice];
    if (!r) throw new Error('Resposta inválida');
    estado.resposta = Object.assign({ indice }, r);
    const e = r.efeitos || {};
    if (e.energia) estado.energia = limitar(estado.energia + e.energia);
    if (e.agua) estado.agua = limitar(estado.agua + e.agua);
    if (e.estufa) estado.estufa = Math.max(0, estado.estufa + e.estufa);
    if (e.exposicao) estado.exposicao = limitar(estado.exposicao + e.exposicao);
    if (r.flag) estado.flags[r.flag] = true;
    if (r.tempestade) { estado.tempestade = r.tempestade; estado.economia = !!r.economia; estado.flags.teveTempestade = true; }
    if (estado.evento.id === 'solar') {
      estado.alertas += 1;
      if (r.abrigo) estado.abrigoEmAlerta += 1;
    }
    estado.respostasEventos.push({ turno: estado.turno, evento: estado.evento.id, indice });
    return estado;
  }

  function jogarTurno(estado, escolhidas) {
    if (estado.fim) throw new Error('Missão encerrada');
    if (estado.evento && !estado.resposta) throw new Error('Responda ao alerta primeiro');
    const lista = (escolhidas || []).slice();
    if (lista.length > acoesPermitidas(estado)) throw new Error('Ações demais neste turno');
    if (new Set(lista).size !== lista.length) throw new Error('Ação repetida no mesmo turno');
    for (let i = 0; i < lista.length; i++) {
      if (!ACOES[lista[i]]) throw new Error('Ação desconhecida: ' + lista[i]);
      const motivo = bloqueio(estado, lista[i], lista.filter(function (_, j) { return j !== i; }));
      if (motivo) throw new Error(motivo);
    }

    const c = CENARIOS[estado.cenario];
    const antes = estado.inicioTurno || { energia: estado.energia, oxigenio: estado.oxigenio, agua: estado.agua, comida: estado.comida, exposicao: estado.exposicao, ciencia: estado.ciencia };
    const notas = [];
    const alerta = estado.evento && estado.evento.id === 'solar';
    const abrigado = emAbrigo(estado, lista);

    const g = geracao(estado);
    const bruto = estado.energia + g;
    if (bruto > LIMITE) { estado.desperdicio += bruto - LIMITE; notas.push('bateriaCheia'); }
    estado.energia = Math.min(LIMITE, bruto) - consumoBase(estado);

    const mensagemChegou = estado.mensagens.length ? estado.mensagens.shift() : null;
    if (mensagemChegou) { estado.ciencia += 1; notas.push('mensagemChegou'); }

    lista.forEach(function (id) {
      const repetida = estado.ultimaAcoes.indexOf(id) >= 0;
      estado.energia -= ACOES[id].energia;
      estado.contagem[id] = (estado.contagem[id] || 0) + 1;
      if (id === 'oxigenio') {
        estado.agua -= c.aguaParaOxigenio;
        estado.oxigenio += estado.flags.geradorDanificado ? 11 : 22;
      } else if (id === 'agua') {
        estado.agua += 16;
      } else if (id === 'estufa') {
        estado.agua -= 4;
        estado.estufa += 1;
        estado.estufaSemCuidado = 0;
        if (estado.estufa >= 3) {
          estado.comida += 30; estado.oxigenio += 4; estado.estufa = 0; estado.colheitas += 1;
          notas.push('colheita');
        }
      } else if (id === 'pesquisa') {
        estado.ciencia += repetida ? 1 : 2;
        if (repetida) notas.push('repetida');
      } else if (id === 'eva') {
        estado.ciencia += repetida ? 2 : 4;
        estado.exposicao += (alerta && !abrigado) ? 18 : 6;
        if (repetida) notas.push('repetida');
      } else if (id === 'manutencao') {
        estado.flags.geradorDanificado = false;
        estado.flags.vazando = false;
        estado.flags.paineisDanificados = false;
        if (estado.cenario === 'marte') { estado.sujeira = 0; estado.exposicao += (alerta && !abrigado) ? 9 : 3; }
      } else if (id === 'contato') {
        if (c.atrasoComunicacao) { estado.mensagens.push({ enviadaNoTurno: estado.turno }); notas.push('mensagemEnviada'); }
        else { estado.ciencia += 1; notas.push('respostaImediata'); }
      }
    });

    estado.oxigenio -= CONSUMO_TRIPULACAO.oxigenio;
    estado.agua -= CONSUMO_TRIPULACAO.agua;
    estado.comida -= CONSUMO_TRIPULACAO.comida;
    if (estado.flags.vazando) { estado.agua -= 5; notas.push('vazando'); }

    if (lista.indexOf('estufa') < 0 && estado.estufa > 0) {
      estado.estufaSemCuidado += 1;
      if (estado.estufaSemCuidado >= 2) { estado.estufa -= 1; estado.estufaSemCuidado = 0; notas.push('murchou'); }
    }

    if (!abrigado) estado.exposicao += c.exposicaoBase;

    if (estado.energia < 0) {
      estado.energia = 0; estado.oxigenio -= 10; estado.apagoes += 1; notas.push('apagao');
    }

    estado.sujeira = Math.min(0.4, estado.sujeira + c.sujeiraPorTurno);
    if (estado.tempestade > 0) { estado.tempestade -= 1; if (!estado.tempestade) estado.economia = false; }

    ['energia', 'oxigenio', 'agua', 'comida', 'exposicao'].forEach(function (k) { estado[k] = limitar(Math.round(estado[k])); });
    ['oxigenio', 'agua', 'comida', 'energia'].forEach(function (k) { estado.minimo[k] = Math.min(estado.minimo[k], estado[k]); });

    const depois = { energia: estado.energia, oxigenio: estado.oxigenio, agua: estado.agua, comida: estado.comida, exposicao: estado.exposicao, ciencia: estado.ciencia };
    const delta = {};
    Object.keys(depois).forEach(function (k) { delta[k] = depois[k] - antes[k]; });

    const registro = {
      turno: estado.turno, fase: faseDia(estado), geracao: g,
      evento: estado.evento ? estado.evento.id : null,
      eventoReal: estado.evento && estado.evento.real ? estado.evento.real : null,
      resposta: estado.resposta ? estado.resposta.indice : null,
      acoes: lista, antes, depois, delta, notas
    };
    estado.historico.push(registro);
    estado.ultimaAcoes = lista;

    let fim = null;
    if (estado.oxigenio <= 0) fim = 'oxigenio';
    else if (estado.agua <= 0) fim = 'agua';
    else if (estado.comida <= 0) fim = 'comida';
    else if (estado.exposicao >= LIMITE) fim = 'exposicao';
    else if (estado.turno >= estado.totalTurnos) fim = estado.ciencia >= estado.metaCiencia ? 'sucesso' : 'semCiencia';

    if (fim) {
      estado.fim = fim;
      estado.evento = null;
      estado.resposta = null;
    } else {
      estado.turno += 1;
      sortearEvento(estado);
    }
    return registro;
  }

  function conquistas(estado) {
    const lista = [];
    const sobreviveu = estado.fim === 'sucesso' || estado.fim === 'semCiencia';
    if (estado.colheitas > 0) lista.push('agricultor');
    if (estado.alertas > 0 && estado.abrigoEmAlerta === estado.alertas) lista.push('protetor');
    if (estado.ciencia >= estado.metaCiencia) lista.push('cientista');
    if (sobreviveu && Math.min(estado.minimo.oxigenio, estado.minimo.agua, estado.minimo.comida) >= 20) lista.push('equilibrio');
    if (sobreviveu && estado.cenario === 'lua' && estado.totalTurnos >= 8 && estado.apagoes === 0) lista.push('noiteLunar');
    if (estado.cenario === 'marte' && (estado.contagem.contato || 0) > 0) lista.push('paciencia');
    if (sobreviveu && estado.exposicao < 50) lista.push('doseBaixa');
    return lista;
  }

  function agendarSolares(eventos, inicioISO, passoDias, totalTurnos) {
    const mapa = {};
    const inicio = Date.parse(inicioISO);
    const passo = passoDias * 86400000;
    (eventos || []).forEach(function (ev) {
      const t = Date.parse(ev.data);
      if (isNaN(t) || t < inicio) return;
      const turno = 2 + Math.floor((t - inicio) / passo);
      if (turno <= totalTurnos && !mapa[turno]) mapa[turno] = ev;
    });
    return mapa;
  }

  const api = {
    MODOS, CENARIOS, ACOES, EVENTOS, CONSUMO_TRIPULACAO, ACOES_POR_TURNO,
    novoJogo, responderEvento, jogarTurno, energiaDisponivel, geracao, consumoBase,
    faseDia, acoesPermitidas, bloqueio, conquistas, agendarSolares, emAbrigo
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.SE = root.SE || {}; root.SE.motor = api; }
})(typeof window !== 'undefined' ? window : globalThis);
