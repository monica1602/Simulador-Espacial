import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const M = require('../js/motor.js');

const ids = Object.keys(M.ACOES);
function validas(e, pref) {
  const out = [];
  for (const a of pref) { if (out.length >= M.acoesPermitidas(e)) break; if (!out.includes(a) && !M.bloqueio(e, a, out)) out.push(a); }
  return out;
}
function jogar(cenario, modo, semente, escolher, responder = () => 0) {
  const e = M.novoJogo({ cenario, modo, semente });
  while (!e.fim) { if (e.evento) M.responderEvento(e, responder(e)); M.jogarTurno(e, escolher(e)); }
  return e;
}

test('estado inicial tem recursos e nenhum evento no turno 1', () => {
  const e = M.novoJogo({ cenario: 'lua', modo: 'completa', semente: 1 });
  assert.equal(e.turno, 1); assert.equal(e.totalTurnos, 8); assert.equal(e.evento, null);
  assert.deepEqual([e.energia, e.oxigenio, e.agua, e.comida, e.exposicao], [80, 70, 70, 60, 0]);
});

test('na Lua a segunda metade da missão é noite sem geração solar', () => {
  const e = M.novoJogo({ cenario: 'lua', modo: 'completa', semente: 1 });
  assert.equal(M.faseDia(e, 4), 'dia'); assert.equal(M.faseDia(e, 5), 'noite');
  e.turno = 5; assert.equal(M.geracao(e), 0);
  assert.ok(M.consumoBase(e) > M.CENARIOS.lua.consumoBase);
});

test('oxigênio gasta água na Lua e não em Marte', () => {
  const lua = M.novoJogo({ cenario: 'lua', modo: 'treino', semente: 3 });
  const marte = M.novoJogo({ cenario: 'marte', modo: 'treino', semente: 3 });
  const rl = M.jogarTurno(lua, ['oxigenio']); const rm = M.jogarTurno(marte, ['oxigenio']);
  assert.equal(rl.delta.agua, -13); assert.equal(rm.delta.agua, -8);
  assert.equal(rl.delta.oxigenio, 12); assert.equal(rm.delta.oxigenio, 12);
});

test('estufa colhe depois de 3 cuidados', () => {
  const e = M.novoJogo({ cenario: 'marte', modo: 'completa', semente: 5 });
  for (let i = 0; i < 3; i++) { e.evento = null; e.resposta = null; M.jogarTurno(e, ['estufa', 'agua']); }
  assert.equal(e.colheitas, 1); assert.equal(e.estufa, 0);
});

test('abrigo zera a exposição do turno e bloqueia a caminhada', () => {
  const e = M.novoJogo({ cenario: 'lua', modo: 'treino', semente: 2 });
  assert.ok(M.bloqueio(e, 'eva', ['abrigo']));
  const r = M.jogarTurno(e, ['abrigo', 'pesquisa']);
  assert.equal(r.delta.exposicao, 0);
});

test('alerta solar real: continuar trabalhando soma mais exposição que o abrigo', () => {
  const real = { id: 'x', data: '2024-05-10T13:35Z', instrumento: 'GOES-P: SEISS >10 MeV', link: '' };
  const a = M.novoJogo({ cenario: 'lua', modo: 'desafio', semente: 9, eventosSolares: { 1: real } });
  const b = M.novoJogo({ cenario: 'lua', modo: 'desafio', semente: 9, eventosSolares: { 1: real } });
  assert.equal(a.evento.id, 'solar'); assert.equal(a.evento.real, real);
  M.responderEvento(a, 0); M.responderEvento(b, 1);
  assert.equal(M.acoesPermitidas(a), 1);
  const ra = M.jogarTurno(a, ['pesquisa']); const rb = M.jogarTurno(b, ['pesquisa', 'eva']);
  assert.equal(ra.delta.exposicao, 0); assert.equal(rb.delta.exposicao, 12 + 18 + 3);
  assert.ok(b.exposicao > a.exposicao);
});

test('repetir pesquisa no turno seguinte rende metade', () => {
  const e = M.novoJogo({ cenario: 'marte', modo: 'treino', semente: 4 });
  e.evento = null;
  const r1 = M.jogarTurno(e, ['pesquisa']); e.evento = null; e.resposta = null;
  const r2 = M.jogarTurno(e, ['pesquisa']);
  assert.equal(r1.delta.ciencia, 2); assert.equal(r2.delta.ciencia, 1);
});

test('Marte: resposta do Controle chega no turno seguinte', () => {
  const e = M.novoJogo({ cenario: 'marte', modo: 'completa', semente: 8 });
  const r1 = M.jogarTurno(e, ['contato']);
  assert.equal(r1.delta.ciencia, 0); assert.equal(e.mensagens.length, 1);
  if (e.evento) M.responderEvento(e, 0);
  const r2 = M.jogarTurno(e, []);
  assert.equal(r2.delta.ciencia, 1);
});

test('energia nunca passa de 100 e apagão zera bateria e tira oxigênio', () => {
  const e = M.novoJogo({ cenario: 'lua', modo: 'completa', semente: 1 });
  e.energia = 100; const r = M.jogarTurno(e, []);
  assert.ok(e.energia <= 100); assert.ok(r.notas.includes('bateriaCheia'));
  const n = M.novoJogo({ cenario: 'lua', modo: 'completa', semente: 1 });
  n.turno = 6; n.energia = 5; n.evento = null;
  const r2 = M.jogarTurno(n, []);
  assert.equal(n.energia, 0); assert.ok(r2.notas.includes('apagao'));
});

test('não aceita ações sem energia, repetidas ou alerta sem resposta', () => {
  const e = M.novoJogo({ cenario: 'lua', modo: 'completa', semente: 1 });
  assert.throws(() => M.jogarTurno(e, ['pesquisa', 'pesquisa']));
  assert.throws(() => M.jogarTurno(e, ['pesquisa', 'oxigenio', 'agua']));
  e.energia = 0; e.turno = 6;
  assert.ok(M.bloqueio(e, 'oxigenio', []));
  const s = M.novoJogo({ cenario: 'lua', modo: 'desafio', semente: 1, eventosSolares: { 1: { data: '2024-05-10T00:00Z' } } });
  assert.throws(() => M.jogarTurno(s, []));
});

test('mesma semente gera o mesmo cenário', () => {
  const plano = e => validas(e, ['estufa', 'oxigenio', 'agua', 'pesquisa']);
  const a = jogar('marte', 'completa', 77, plano); const b = jogar('marte', 'completa', 77, plano);
  assert.deepEqual(a.historico.map(h => h.evento), b.historico.map(h => h.evento));
});

test('agendarSolares coloca eventos reais nos turnos certos', () => {
  const ev = [{ data: '2024-05-09T13:59Z' }, { data: '2024-05-10T13:35Z' }, { data: '2024-05-13T14:00Z' }, { data: '2025-01-01T00:00Z' }];
  const m = M.agendarSolares(ev, '2024-05-09T00:00Z', 1.03, 8);
  assert.deepEqual(Object.keys(m).map(Number), [2, 3, 6]);
});

test('equilíbrio: nenhuma dupla fixa de ações vence a missão completa', () => {
  for (const cen of ['lua', 'marte']) {
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      let vitorias = 0;
      for (let s = 1; s <= 100; s++) if (jogar(cen, 'completa', s, e => validas(e, [ids[i], ids[j]])).fim === 'sucesso') vitorias++;
      assert.equal(vitorias, 0, `${cen}: ${ids[i]}+${ids[j]} venceu ${vitorias} vezes`);
    }
  }
});

test('equilíbrio: uma estratégia variada consegue vencer na maioria das vezes', () => {
  const esperta = e => {
    const p = [];
    if (e.evento && e.evento.id === 'solar') p.push('abrigo');
    if (e.flags.geradorDanificado || e.flags.vazando || e.flags.paineisDanificados || e.sujeira > 0.2) p.push('manutencao');
    if (e.oxigenio < 35) p.push('oxigenio');
    if (e.agua < 30) p.push('agua');
    if (e.colheitas < 1 || e.estufa > 0) p.push('estufa');
    if (e.ciencia < e.metaCiencia) p.push(!e.ultimaAcoes.includes('eva') && e.exposicao < 70 ? 'eva' : 'pesquisa');
    p.push('oxigenio', 'agua', 'pesquisa', 'estufa', 'contato');
    return validas(e, p);
  };
  for (const cen of ['lua', 'marte']) {
    let v = 0; for (let s = 1; s <= 200; s++) if (jogar(cen, 'completa', s, esperta).fim === 'sucesso') v++;
    assert.ok(v >= 110, `${cen}: só ${v}/200`);
  }
});

test('conquistas refletem a partida', () => {
  const e = M.novoJogo({ cenario: 'marte', modo: 'treino', semente: 1 });
  e.colheitas = 1; e.ciencia = 5; e.fim = 'sucesso'; e.contagem.contato = 1;
  const c = M.conquistas(e);
  for (const k of ['agricultor', 'cientista', 'paciencia']) assert.ok(c.includes(k));
});

test('repetir com outra estratégia mantém as mesmas emergências quando possível', () => {
  const a = jogar('lua', 'completa', 123, e => validas(e, ['oxigenio', 'agua']));
  const b = jogar('lua', 'completa', 123, e => validas(e, ['pesquisa', 'contato', 'oxigenio']));
  const sorteados = h => h.historico.map(r => r.evento).filter(x => x && x !== 'estufa');
  const n = Math.min(sorteados(a).length, sorteados(b).length);
  assert.deepEqual(sorteados(a).slice(0, n), sorteados(b).slice(0, n));
});

test('na Lua dá para reciclar água e produzir oxigênio no mesmo turno com pouca água', () => {
  const e = M.novoJogo({ cenario: 'lua', modo: 'treino', semente: 1 });
  e.agua = 2;
  assert.equal(M.bloqueio(e, 'oxigenio', ['agua']), null);
  assert.ok(M.bloqueio(e, 'oxigenio', []));
  M.jogarTurno(e, ['oxigenio', 'agua']);
});
