/* Eventos de partículas solares (SEP) do NASA DONKI: ao vivo pela api.nasa.gov ou pela cópia local. */
window.SE = window.SE || {};
SE.donki = {
  periodos: [
    { id: 'mai24', nome: 'Maio de 2024', inicio: '2024-05-09T00:00Z', nota: 'Sol muito ativo: houve a grande tempestade geomagnética de 10 e 11 de maio.' },
    { id: 'jun24', nome: 'Junho de 2024', inicio: '2024-06-07T00:00Z', nota: '' },
    { id: 'jul24', nome: 'Julho de 2024', inicio: '2024-07-22T00:00Z', nota: '' },
    { id: 'aovivo', nome: 'Últimas semanas (ao vivo)', inicio: null, nota: 'Busca os eventos mais recentes na API da NASA.' }
  ],
  observado: function (e) {
    return !/^MODEL/i.test(e.instrumento || '');
  },
  converter: function (lista) {
    return (lista || []).map(function (e) {
      return {
        id: e.sepID,
        data: e.eventTime,
        instrumento: (e.instruments || []).map(function (i) { return i.displayName; }).join(', '),
        link: e.link
      };
    }).filter(SE.donki.observado);
  },
  buscar: function (dias) {
    const fim = new Date();
    const inicio = new Date(fim.getTime() - dias * 86400000);
    const f = function (d) { return d.toISOString().slice(0, 10); };
    const url = 'https://api.nasa.gov/DONKI/SEP?startDate=' + f(inicio) + '&endDate=' + f(fim) + '&api_key=DEMO_KEY';
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tempo = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(function (r) {
      clearTimeout(tempo);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (json) {
      return { eventos: SE.donki.converter(json), inicio: inicio.toISOString(), fim: fim.toISOString() };
    });
  },
  copia: function () { return SE.DONKI_COPIA || []; }
};
