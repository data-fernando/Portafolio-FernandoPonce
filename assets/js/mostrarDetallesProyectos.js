document.addEventListener("DOMContentLoaded", function () {
  if (typeof proyectos === "undefined") return;

  const visibles = proyectos.filter(p => p.mostrar);
  if (visibles.length === 0) return;

  const sidebar = document.getElementById("proyectosSidebar");
  const imgSidebar = document.getElementById("imgProyectoSidebar");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const titleEl = document.getElementById("portfolioTitle");
  const descEl = document.getElementById("portfolioDesc");
  const catEl = document.getElementById("infoCategoria");
  const clientEl = document.getElementById("infoCliente");
  const dateEl = document.getElementById("infoFecha");
  const linkEl = document.getElementById("infoEnlace");
  const btnGithub = document.getElementById("btnGithub");

  // Leer parámetro de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const proyectoParam = parseInt(urlParams.get("proyecto"), 10);

  // Mapear índice original a índice de visibles
  let indiceInicial = 0;
  if (!isNaN(proyectoParam)) {
    const idx = visibles.findIndex(function (_, i) {
      const originalIndex = proyectos.indexOf(visibles[i]);
      return originalIndex === proyectoParam;
    });
    if (idx !== -1) indiceInicial = idx;
  }

  // Generar sidebar
  visibles.forEach(function (proyecto, idx) {
    const originalIndex = proyectos.indexOf(proyecto);
    const a = document.createElement("a");
    a.href = "portfolio-details.html?proyecto=" + originalIndex;
    a.dataset.index = idx;
    a.innerHTML = '<i class="bi bi-folder2-open"></i> ' + proyecto.nombre;
    if (idx === indiceInicial) a.classList.add("active");
    sidebar.appendChild(a);
  });

  function renderProyecto(idx) {
    var proyecto = visibles[idx];
    if (!proyecto) return;
    indiceActual = idx;

    // Actualizar URL sin recargar
    const originalIndex = proyectos.indexOf(proyecto);
    const newUrl = "portfolio-details.html?proyecto=" + originalIndex;
    window.history.pushState({ proyecto: originalIndex }, "", newUrl);

    // Imagen sidebar
    if (imgSidebar) imgSidebar.src = proyecto.imgSrc;

    // Título
    if (titleEl) titleEl.textContent = proyecto.nombre;

    // Descripción
    if (descEl) descEl.textContent = proyecto.descripcion || "Sin descripción disponible.";

    // Categoría
    if (catEl) catEl.textContent = proyecto.tipo;

    // Cliente
    if (clientEl) clientEl.textContent = proyecto.compania;

    // Fecha
    if (dateEl) dateEl.textContent = proyecto.fecha;

    // Enlace
    if (linkEl && proyecto.linkGithub && proyecto.linkGithub !== "#") {
      linkEl.innerHTML = '<a href="' + proyecto.linkGithub + '" target="_blank">' + proyecto.linkGithub + '</a>';
    } else if (linkEl) {
      linkEl.textContent = "Sin enlace";
    }

    // Botón GitHub
    if (btnGithub && proyecto.linkGithub && proyecto.linkGithub !== "#") {
      btnGithub.href = proyecto.linkGithub;
      btnGithub.style.display = "";
    } else if (btnGithub) {
      btnGithub.style.display = "none";
    }

    // Actualizar active en sidebar
    sidebar.querySelectorAll("a").forEach(function (node) {
      node.classList.remove("active");
    });
    var activeLink = sidebar.querySelector('a[data-index="' + idx + '"]');
    if (activeLink) activeLink.classList.add("active");
  }

  // Render inicial
  var indiceActual = indiceInicial;
  renderProyecto(indiceInicial);

  // Click en sidebar
  sidebar.addEventListener("click", function (ev) {
    var a = ev.target.closest("a");
    if (!a) return;
    ev.preventDefault();
    var index = Number(a.dataset.index);
    renderProyecto(index);
  });

  // Carousel buttons
  function navegarCarousel(direccion) {
    var nuevoIndice = indiceActual + direccion;
    if (nuevoIndice < 0) nuevoIndice = visibles.length - 1;
    if (nuevoIndice >= visibles.length) nuevoIndice = 0;
    indiceActual = nuevoIndice;
    renderProyecto(indiceActual);
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", function () {
      navegarCarousel(-1);
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", function () {
      navegarCarousel(1);
    });
  }

  // Navegar con botones del navegador
  window.addEventListener("popstate", function (e) {
    if (e.state && typeof e.state.proyecto !== "undefined") {
      var idx = visibles.findIndex(function (p) {
        return proyectos.indexOf(p) === e.state.proyecto;
      });
      if (idx !== -1) renderProyecto(idx);
    }
  });
});
