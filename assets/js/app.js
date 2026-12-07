(() => {
  "use strict";

  const navItems = [
    ["Inicio", "index.html", "home"],
    ["Alimentación", "alimentacion.html", "alimentacion"],
    ["Actividad física", "actividad-fisica.html", "actividad"],
    ["Descanso", "descanso.html", "descanso"],
    ["Autocuidado", "autocuidado.html", "autocuidado"],
    ["Bienestar emocional", "bienestar-emocional.html", "emocional"]
  ];

  function renderSharedLayout() {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    if (header) {
      const active = header.dataset.active || "home";
      header.innerHTML = `
        <header class="site-header">
          <div class="nav-shell">
            <a class="brand" href="index.html" aria-label="ViveSano, ir al inicio">
              <span class="brand-mark" aria-hidden="true">♥</span>
              <span>Vive<span>Sano</span><small>BIENESTAR Y SALUD</small></span>
            </a>
            <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-menu">
              <span class="sr-only">Abrir menú de navegación</span><span aria-hidden="true">☰</span>
            </button>
            <nav class="primary-nav" aria-label="Navegación principal">
              <ul id="primary-menu">${navItems.map(([label, href, key]) =>
                `<li><a href="${href}"${active === key ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`
              ).join("")}</ul>
            </nav>
          </div>
        </header>`;
      const toggle = header.querySelector(".menu-toggle");
      const menu = header.querySelector("#primary-menu");
      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        menu.classList.toggle("menu-open", !expanded);
        toggle.querySelector("span[aria-hidden]").textContent = expanded ? "☰" : "×";
      });
    }
    if (footer) {
      footer.innerHTML = `
        <footer class="site-footer">
          <div class="footer-inner">
            <div><a class="footer-brand" href="index.html">ViveSano<span>.</span></a><p>Bienestar y salud, un paso a la vez.</p></div>
            <div class="footer-links"><a href="acerca.html">Acerca del proyecto</a><a href="acerca.html#aviso">Aviso de uso responsable</a></div>
            <p class="copyright">© <span id="current-year"></span> ViveSano · Proyecto educativo.</p>
          </div>
        </footer>`;
      const year = footer.querySelector("#current-year");
      if (year) year.textContent = new Date().getFullYear();
    }
  }

  function setupTopicSearch() {
    const form = document.getElementById("topic-search");
    if (!form) return;
    const input = document.getElementById("search-input");
    const cards = [...document.querySelectorAll(".topic-card")];
    const status = document.getElementById("search-status");
    const empty = document.getElementById("empty-state");

    function filterTopics(query) {
      const normalized = query.trim().toLocaleLowerCase("es");
      let visible = 0;
      cards.forEach(card => {
        const haystack = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("es");
        const match = !normalized || haystack.includes(normalized);
        card.hidden = !match;
        if (match) visible++;
      });
      empty.hidden = visible !== 0;
      status.textContent = normalized
        ? `${visible} ${visible === 1 ? "tema encontrado" : "temas encontrados"}.`
        : "";
    }
    form.addEventListener("submit", event => {
      event.preventDefault();
      filterTopics(input.value);
    });
    input.addEventListener("input", () => filterTopics(input.value));
  }

  function setupDailyTip() {
    const target = document.getElementById("daily-tip");
    if (!target) return;
    const tips = [
      "Beber agua a lo largo del día ayuda a mantener tu cuerpo hidratado.",
      "Una caminata corta puede ser una forma sencilla de incorporar movimiento.",
      "Tomar pausas breves durante tus actividades ayuda a cambiar de postura.",
      "Preparar un horario de descanso puede ayudarte a crear una rutina.",
      "Dedicar unos minutos a una actividad que disfrutas también es autocuidado.",
      "Incluir variedad de alimentos es una manera práctica de cuidar tu alimentación."
    ];
    const day = Math.floor(Date.now() / 86400000);
    target.textContent = tips[day % tips.length];
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSharedLayout();
    setupTopicSearch();
    setupDailyTip();
  });
})();