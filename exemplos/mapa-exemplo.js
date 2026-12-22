// Desenha um mapa ilustrativo (ruas fictícias) dentro de um elemento. As cores vêm de variáveis CSS.
window.mapaExemplo = function (el, op = {}) {
  const { giro = -14, passo = 92, pino = null, w = 1000, h = 700 } = op;
  let ruas = "", quadras = "";
  for (let i = -6; i < 18; i++) {
    ruas += `<path d="M${i * passo} -600V1500M-600 ${i * passo * 0.8}H1700" stroke-width="${i % 4 === 0 ? 22 : 10}"/>`;
  }
  [[2, 2], [7, 5], [4, 7]].forEach(([a, b]) => {
    quadras += `<rect x="${a * passo + 8}" y="${b * passo * 0.8 + 8}" width="${passo * 2 - 16}" height="${passo * 0.8 - 16}" rx="10"/>`;
  });
  el.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="${w}" height="${h}" fill="var(--mapa-fundo)"/>
    <g transform="rotate(${giro} ${w / 2} ${h / 2})"><g fill="var(--mapa-verde)">${quadras}</g><g stroke="var(--mapa-rua)" fill="none">${ruas}</g></g>
    <path d="M-20 ${h * 0.82}C${w * 0.2} ${h * 0.66} ${w * 0.34} ${h * 1.02} ${w * 0.6} ${h * 0.86}S${w * 0.9} ${h * 0.7} ${w + 20} ${h * 0.8}" stroke="var(--mapa-agua)" stroke-width="30" fill="none"/>
    ${pino ? `<g transform="translate(${pino[0]} ${pino[1]})"><path d="M0 0C-34 -40 -44 -58 -44 -80a44 44 0 0 1 88 0C44 -58 34 -40 0 0Z" fill="var(--mapa-pino)"/><circle cy="-80" r="16" fill="#fff"/></g>` : ""}
  </svg>`);
};
