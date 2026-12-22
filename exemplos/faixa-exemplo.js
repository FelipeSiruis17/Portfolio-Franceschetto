// Mostra um aviso curto quando o visitante usa uma ação que, num site real, enviaria algo.
(function () {
  const aviso = document.createElement("div");
  aviso.className = "aviso-demo";
  aviso.setAttribute("role", "status");
  aviso.setAttribute("aria-live", "polite");
  document.body.append(aviso);
  let tempo;

  // Fotos: esmaecem ao terminar de carregar (inclusive as criadas depois pelo JavaScript)
  function preparar(img) {
    if (img.dataset.preparada) return;
    img.dataset.preparada = "1";
    const pronto = () => { img.classList.remove("carregando"); img.classList.add("carregou"); };
    if (img.complete && img.naturalWidth) return;
    img.classList.add("carregando");
    img.addEventListener("load", pronto);
    img.addEventListener("error", pronto);
  }
  document.querySelectorAll("img").forEach(preparar);
  new MutationObserver((mudancas) => {
    mudancas.forEach((m) => {
      if (m.type === "attributes" && m.target.tagName === "IMG") {
        // foto trocada: some e reaparece quando a nova carregar
        const img = m.target;
        if (!img.complete || !img.naturalWidth) {
          img.classList.remove("carregou"); img.classList.add("carregando");
          const pronto = () => { img.classList.remove("carregando"); img.classList.add("carregou"); };
          img.addEventListener("load", pronto, { once: true });
          img.addEventListener("error", pronto, { once: true });
        }
        return;
      }
      m.addedNodes.forEach((n) => {
        if (n.nodeType !== 1) return;
        if (n.tagName === "IMG") preparar(n);
        n.querySelectorAll && n.querySelectorAll("img").forEach(preparar);
      });
    });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

  window.avisoDemo = function (texto) {
    aviso.textContent = texto;
    aviso.classList.add("visivel");
    clearTimeout(tempo);
    tempo = setTimeout(() => aviso.classList.remove("visivel"), 4000);
  };
})();
