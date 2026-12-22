// ===== EDITE AQUI SEUS CONTATOS =====
const CONTATO = {
  whatsapp: "5554991676332",          // DDI + DDD + número, só dígitos
  mensagemWhatsapp: "Olá, Felipe! Vi seu portfólio e quero um orçamento.",
  instagram: "felipefranceschetto",    // sem o @
  linkedin: "https://www.linkedin.com/in/felipe-alencar-franceschetto-3502721bb/",
};
// ====================================

const poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Links de contato ---------- */
const links = {
  whatsapp: `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(CONTATO.mensagemWhatsapp)}`,
  instagram: `https://instagram.com/${CONTATO.instagram}`,
  linkedin: CONTATO.linkedin,
};

document.querySelectorAll("[data-link]").forEach((a) => {
  const url = links[a.dataset.link];
  if (!url) return;
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
});

document.querySelectorAll('[data-texto="instagram"]').forEach((el) => {
  el.textContent = "@" + CONTATO.instagram;
});

document.getElementById("ano").textContent = new Date().getFullYear();

/* ---------- Topo: linha ao rolar ---------- */
const topo = document.getElementById("topo");
const hero = document.getElementById("inicio");

/* ---------- Menu do celular ---------- */
const menu = document.getElementById("menu");
const botaoMenu = document.querySelector(".menu-botao");
const telaEstreita = matchMedia("(max-width: 1080px)");

function abrirMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  if (abrir) menu.querySelector("a").focus();
}

botaoMenu.setAttribute("aria-label", "Abrir menu");
botaoMenu.addEventListener("click", () => abrirMenu(!menu.classList.contains("aberto")));

menu.addEventListener("click", (e) => {
  if (e.target.closest("a") && telaEstreita.matches) abrirMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("aberto")) {
    abrirMenu(false);
    botaoMenu.focus();
  }
});

document.addEventListener("click", (e) => {
  if (menu.classList.contains("aberto") && !topo.contains(e.target)) abrirMenu(false);
});

telaEstreita.addEventListener("change", () => abrirMenu(false));

/* ---------- Seção atual no menu ---------- */
const linksMenu = [...menu.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
const secoes = linksMenu.map((a) => document.querySelector(a.getAttribute("href")));

const observadorSecoes = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      linksMenu.forEach((a) => {
        const atual = a.getAttribute("href") === "#" + entrada.target.id;
        if (atual) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
secoes.forEach((s) => s && observadorSecoes.observe(s));

/* ---------- WhatsApp flutuante ---------- */
const whatsFlutuante = document.querySelector(".whats-flutuante");
const contato = document.getElementById("contato");
let heroVisivel = true;
let contatoVisivel = false;
let monteVisivel = false;

function atualizarFlutuante() {
  const mostrar = !heroVisivel && !contatoVisivel && !monteVisivel;
  whatsFlutuante.classList.toggle("visivel", mostrar);
  whatsFlutuante.setAttribute("aria-hidden", String(!mostrar));
  whatsFlutuante.tabIndex = mostrar ? 0 : -1;
}

new IntersectionObserver(([e]) => {
  heroVisivel = e.isIntersecting;
  if (heroVisivel && e.intersectionRatio > 0.5) linksMenu.forEach((a) => a.removeAttribute("aria-current"));
  atualizarFlutuante();
}, { threshold: [0.15, 0.6] }).observe(hero);

new IntersectionObserver(([e]) => {
  contatoVisivel = e.isIntersecting;
  atualizarFlutuante();
}).observe(contato);

new IntersectionObserver(([e]) => {
  monteVisivel = e.isIntersecting;
  atualizarFlutuante();
}).observe(document.getElementById("monte"));

window.addEventListener("scroll", () => {
  topo.classList.toggle("rolado", window.scrollY > 8);
}, { passive: true });

/* ---------- Abertura: o interruptor gigante acende a página inteira ---------- */
const raiz = document.documentElement;
const chavao = document.querySelector(".chavao");
const botaoLuz = document.querySelector(".luz");
const corTema = document.querySelector('meta[name="theme-color"]');
const fone = document.getElementById("fone");
const frase = document.getElementById("frase");
const estadoDemo = document.getElementById("estado-demo");
const avisoTitulo = document.getElementById("aviso-titulo");
const avisoTexto = document.getElementById("aviso-texto");
const ramos = [...document.querySelectorAll(".ramo")];
const imagens = document.querySelectorAll(".chavao-trilho img, .fone-tela img");
let ramoAtual = ramos[0];
let espera; // acende sozinha se ninguém tocar

const acesa = () => raiz.dataset.luz !== "apagada";

function mostrarRamo() {
  const r = ramoAtual.dataset;
  ramos.forEach((b) => b.setAttribute("aria-pressed", String(b === ramoAtual)));
  imagens.forEach((i) => i.classList.toggle("atual", i.dataset.site === r.site));
  avisoTitulo.textContent = r.titulo;
  avisoTexto.textContent = r.texto;
  frase.textContent = (acesa() ? r.frase : "o seu negócio") + ".";
  fone.href = `exemplos/${r.site}.html`;
  fone.setAttribute("aria-label", `Abrir o exemplo de ${ramoAtual.textContent.toLowerCase()}`);
}

function aplicarLuz(ligada) {
  if (ligada) delete raiz.dataset.luz;
  else raiz.dataset.luz = "apagada";
  chavao.setAttribute("aria-checked", String(ligada));
  botaoLuz.setAttribute("aria-checked", String(ligada));
  botaoLuz.title = ligada ? "Apagar a luz" : "Acender a luz";
  corTema.content = ligada ? "#FFFFFF" : "#0C1019";
  fone.tabIndex = ligada ? 0 : -1;
  try { ligada ? sessionStorage.setItem("acesa", "1") : sessionStorage.removeItem("acesa"); } catch (e) {}
  mostrarRamo();
}

// A luz se abre em círculo a partir de quem foi tocado
function trocarLuz(ligada, origem) {
  clearTimeout(espera);
  if (ligada === acesa()) return;
  estadoDemo.textContent = ligada ? "Luz acesa. Seu negócio está no ar." : "Luz apagada.";
  if (!document.startViewTransition || poucoMovimento) { aplicarLuz(ligada); return; }
  const c = origem.getBoundingClientRect();
  const x = c.left + c.width / 2;
  const y = c.top + c.height / 2;
  const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = document.startViewTransition(() => aplicarLuz(ligada));
  t.ready.then(() => raiz.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
    { duration: ligada ? 900 : 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
  )).catch(() => {});
}

const bola = document.querySelector(".chavao-bola");
let acendeuSozinha = 0;
chavao.addEventListener("click", () => {
  // se a luz acabou de acender sozinha, o toque era para ligar: não apaga
  if (performance.now() - acendeuSozinha < 1200) return;
  trocarLuz(!acesa(), bola);
});
botaoLuz.addEventListener("click", () => trocarLuz(!acesa(), botaoLuz));

ramos.forEach((b) => b.addEventListener("click", () => {
  ramoAtual = b;
  if (acesa()) {
    mostrarRamo();
    estadoDemo.textContent = `Exemplo: ${b.textContent}. ${b.dataset.titulo}, ${b.dataset.texto}.`;
  } else trocarLuz(true, b);
}));

aplicarLuz(acesa());

if (!acesa()) {
  const sozinha = () => {
    removeEventListener("scroll", aoRolar);
    if (acesa()) return;
    acendeuSozinha = performance.now();
    trocarLuz(true, bola);
  };
  const aoRolar = () => { if (scrollY > 120) sozinha(); };
  addEventListener("scroll", aoRolar, { passive: true });
  espera = setTimeout(sozinha, 7000);
}

/* ---------- Monte o seu projeto ---------- */
const opcoes = document.getElementById("opcoes");
const listaResumo = document.getElementById("resumo-lista");
const resumoVazio = document.getElementById("resumo-vazio");
const resumoCta = document.getElementById("resumo-cta");

function atualizarResumo() {
  const itens = [...opcoes.querySelectorAll("input:checked")].map((i) => i.value);
  const atuais = [...listaResumo.children].map((li) => li.dataset.item);

  // Remove o que foi desligado e acrescenta só o que é novo (para animar só a novidade)
  [...listaResumo.children].forEach((li) => { if (!itens.includes(li.dataset.item)) li.remove(); });
  itens.forEach((item) => {
    if (atuais.includes(item)) return;
    const li = document.createElement("li");
    li.dataset.item = item;
    li.textContent = item;
    listaResumo.append(li);
  });

  const temItens = itens.length > 0;
  resumoVazio.hidden = temItens;

  if (temItens) {
    const mensagem = `Olá, Felipe! Montei meu projeto pelo seu site e quero um orçamento para:\n${itens.map((i) => "• " + i).join("\n")}`;
    resumoCta.href = `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}`;
    resumoCta.target = "_blank";
    resumoCta.rel = "noopener";
    resumoCta.removeAttribute("aria-disabled");
    resumoCta.textContent = itens.length === 1 ? "Enviar pedido no WhatsApp" : `Enviar pedido com ${itens.length} itens`;
  } else {
    resumoCta.href = "#monte";
    resumoCta.removeAttribute("target");
    resumoCta.setAttribute("aria-disabled", "true");
    resumoCta.textContent = "Enviar pedido no WhatsApp";
  }
}

opcoes.addEventListener("change", atualizarResumo);
resumoCta.addEventListener("click", (e) => {
  if (resumoCta.getAttribute("aria-disabled") === "true") {
    e.preventDefault();
    opcoes.querySelector("input").focus();
  }
});
atualizarResumo();

/* ---------- Dúvidas: abrir uma fecha as outras ---------- */
const perguntas = document.querySelectorAll(".faq details");
perguntas.forEach((d) => {
  d.addEventListener("toggle", () => {
    if (!d.open) return;
    perguntas.forEach((outra) => { if (outra !== d) outra.open = false; });
  });
});
