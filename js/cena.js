/* Desenho da base em SVG, conforme o estado do jogo. */
window.SE = window.SE || {};
SE.cena = function (o) {
  const lua = o.cenario !== 'marte';
  const noite = o.fase === 'noite';
  const céu = lua ? (noite ? '#02030a' : '#0b1030') : (o.tempestade ? '#8a5a3a' : '#d9a273');
  const chao = lua ? '#8d8f9a' : '#b4562e';
  const chao2 = lua ? '#6f717c' : '#93401f';
  const luz = o.energia > 0 ? (noite ? '#ffd25e' : '#7fe0ff') : '#333a4d';
  const plantas = [0, 1, 2].map(function (i) {
    const h = 6 + (o.estufa || 0) * 7 + (o.colhida ? 18 : 0);
    return '<rect x="' + (402 + i * 16) + '" y="' + (176 - h) + '" width="6" height="' + h + '" rx="3" fill="#3fbf5a"/>';
  }).join('');
  let estrelas = '';
  if (lua) for (let i = 0; i < 40; i++) {
    const x = (i * 97) % 600, y = (i * 53) % 130;
    estrelas += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 3 ? 1 : 1.6) + '" fill="#fff" opacity="' + (noite ? 0.9 : 0.35) + '"/>';
  }
  const sol = noite ? '' : (lua ? '<circle cx="520" cy="46" r="20" fill="#fff6d0"/>' : '<circle cx="520" cy="46" r="13" fill="#fff1d6" opacity="' + (o.tempestade ? 0.35 : 0.9) + '"/>');
  const terra = lua ? '<circle cx="90" cy="50" r="15" fill="#2f7de1"/><path d="M80 44q8-6 14 2t8 6" stroke="#5fcf6a" stroke-width="4" fill="none"/>' : '';
  const sujeira = Math.min(0.85, (o.sujeira || 0) * 2 + (o.paineisDanificados ? 0.45 : 0));
  const painel = function (x) {
    return '<g><line x1="' + (x + 30) + '" y1="190" x2="' + (x + 30) + '" y2="150" stroke="#9aa3b5" stroke-width="4"/>' +
      '<rect x="' + x + '" y="120" width="60" height="34" fill="#2550a8" stroke="#c7d2ea" stroke-width="2" transform="rotate(-12 ' + (x + 30) + ' 137)"/>' +
      '<rect x="' + x + '" y="120" width="60" height="34" fill="' + (lua ? '#9a9a9a' : '#c27a4a') + '" opacity="' + sujeira + '" transform="rotate(-12 ' + (x + 30) + ' 137)"/></g>';
  };
  const astronauta = o.eva ? '<g transform="translate(300 160)"><circle cx="0" cy="0" r="9" fill="#fff"/><rect x="-5" y="-4" width="10" height="6" rx="2" fill="#ffb347"/><rect x="-8" y="8" width="16" height="20" rx="5" fill="#fff"/><rect x="-7" y="27" width="5" height="10" fill="#fff"/><rect x="2" y="27" width="5" height="10" fill="#fff"/></g>' : '';
  const ondas = o.contato ? '<g class="ondas" stroke="#7fe0ff" fill="none" stroke-width="3"><path d="M556 92q10 10 0 20"/><path d="M566 84q18 18 0 36"/></g>' : '';
  const poeira = o.tempestade ? '<rect width="600" height="260" fill="#a2683f" opacity="0.45" class="poeira"/>' : '';
  const alerta = o.alerta ? '<rect width="600" height="260" fill="none" stroke="#ff4d4d" stroke-width="10" class="pulso"/>' : '';
  return '<svg viewBox="0 0 600 260" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
    '<rect width="600" height="260" fill="' + céu + '"/>' + estrelas + sol + terra +
    '<path d="M0 190 Q150 170 300 186 T600 180 V260 H0z" fill="' + chao + '"/>' +
    '<ellipse cx="120" cy="225" rx="40" ry="8" fill="' + chao2 + '"/><ellipse cx="470" cy="240" rx="30" ry="6" fill="' + chao2 + '"/>' +
    painel(20) + painel(95) +
    '<path d="M200 190 a70 70 0 0 1 140 0z" fill="#e8ecf8" stroke="#aab4cc" stroke-width="3"/>' +
    '<rect x="230" y="160" width="16" height="14" rx="3" fill="' + luz + '"/><rect x="262" y="150" width="16" height="14" rx="3" fill="' + luz + '"/><rect x="294" y="160" width="16" height="14" rx="3" fill="' + luz + '"/>' +
    '<path d="M390 190 a40 30 0 0 1 80 0z" fill="#bff3d0" opacity="0.55" stroke="#8fd9a8" stroke-width="2"/>' + plantas +
    '<path d="M492 190 q25-36 50 0z" fill="' + chao2 + '"/><rect x="510" y="176" width="14" height="14" fill="#2a2f40"/>' +
    '<line x1="556" y1="190" x2="556" y2="112" stroke="#c7d2ea" stroke-width="3"/><path d="M540 112 a16 10 0 0 0 32 0z" fill="#e8ecf8"/>' +
    ondas + astronauta + poeira + alerta + '</svg>';
};
