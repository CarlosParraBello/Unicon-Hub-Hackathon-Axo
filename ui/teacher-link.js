// Agrega "Maestro" al menú principal de Axo.html, que lleva a maestro.html.
// El menú lo pinta React; si lo vuelve a pintar, el enlace se agrega de nuevo.
(() => {
  function ensure() {
    const nav = document.querySelector('nav[aria-label="Navegación principal"]');
    if (!nav || nav.querySelector(".teacher-link")) return;
    const a = document.createElement("a");
    a.href = "maestro.html";
    a.className = "teacher-link";
    a.textContent = "Maestro";
    nav.append(a);
  }
  function start() {
    ensure();
    new MutationObserver(ensure).observe(document.getElementById("app") || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
