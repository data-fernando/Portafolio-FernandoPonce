document.addEventListener("DOMContentLoaded", () => {
  const listaContainer = document.querySelector(".services-list");
  const tituloEl = document.getElementById("tituloServicio");
  const descripcionEl = document.getElementById("servicioDescripcion");
  const tareasContainer = document.getElementById("contenedorTareasServicio");
  const softwaresContainer = document.getElementById("contenedorSoftwareServicio");
  const frameworksEl = document.getElementById("listadoFrameworks");
  const lenguajesEl = document.getElementById("listadolenguajes");
  const linkPortafolio = document.getElementById("linkPortafolioServivio");
  const imgSidebar = document.getElementById("imgServicioSidebar");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  if (typeof servicios === "undefined") return;

  const visibles = servicios.filter(s => s.mostrar);

  // Leer parámetro de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const servicioParam = parseInt(urlParams.get("servicio"), 10);

  // Determinar índice inicial
  let indiceInicial = 0;
  if (!isNaN(servicioParam) && servicioParam >= 0 && servicioParam < visibles.length) {
    indiceInicial = servicioParam;
  }

  visibles.forEach((servicio, idx) => {
    const a = document.createElement("a");
    a.href = `service-details.html?servicio=${idx}`;
    a.textContent = servicio.nombreServicio;
    a.dataset.index = idx;
    if (idx === indiceInicial) a.classList.add("active");
    listaContainer.appendChild(a);
  });

  var indiceActual = indiceInicial;

  function renderServicio(idx) {
    const s = visibles[idx];
    if (!s) return;
    indiceActual = idx;

    // Actualizar URL sin recargar
    const newUrl = "service-details.html?servicio=" + idx;
    window.history.pushState({ servicio: idx }, "", newUrl);

    // Imagen sidebar
    if (imgSidebar && s.imgSrc) imgSidebar.src = s.imgSrc;

    tituloEl.textContent = s.nombreServicio;
    descripcionEl.textContent = s.descripcion || "Sin descripción disponible.";

    tareasContainer.innerHTML = "";
    if (Array.isArray(s.tareas) && s.tareas.length) {
      s.tareas.forEach(t => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="bi bi-check-circle"></i> <span>${t}</span>`;
        tareasContainer.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.innerHTML = `<i class="bi bi-check-circle"></i> <span>Sin tareas listadas</span>`;
      tareasContainer.appendChild(li);
    }

    softwaresContainer.innerHTML = "";
    if (Array.isArray(s.softwares) && s.softwares.length) {
      s.softwares.forEach(sw => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="bi bi-check-circle"></i> <span>${sw}</span>`;
        softwaresContainer.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.innerHTML = `<i class="bi bi-check-circle"></i> <span>Sin softwares listados</span>`;
      softwaresContainer.appendChild(li);
    }

    frameworksEl.textContent = Array.isArray(s.frameworks) && s.frameworks.length ? s.frameworks.join(", ") : "Sin frameworks listados";
    lenguajesEl.textContent = Array.isArray(s.lenguajes) && s.lenguajes.length ? s.lenguajes.join(", ") : "Sin lenguajes listados";

    // Link de portafolio dinámico
    if (linkPortafolio) {
      const repo = s.repositorio || s.link || "#";
      const texto = s.repositorio && s.repositorio !== "#" ? "Ver portafolio" : "Sin enlace de portafolio";
      linkPortafolio.href = repo;
      linkPortafolio.textContent = texto;
      if (repo === "#" || !repo) {
        linkPortafolio.classList.add("disabled-link");
        linkPortafolio.removeAttribute("target");
      } else {
        linkPortafolio.classList.remove("disabled-link");
        linkPortafolio.setAttribute("target", "_blank");
        linkPortafolio.setAttribute("rel", "noopener noreferrer");
      }
    }

    // Actualizar active en sidebar
    listaContainer.querySelectorAll("a").forEach(node => node.classList.remove("active"));
    const activeLink = listaContainer.querySelector(`a[data-index="${idx}"]`);
    if (activeLink) activeLink.classList.add("active");
  }

  renderServicio(indiceInicial);

  // Click en sidebar
  listaContainer.addEventListener("click", (ev) => {
    const a = ev.target.closest("a");
    if (!a) return;
    ev.preventDefault();
    const index = Number(a.dataset.index);
    renderServicio(index);
  });

  // Carousel buttons
  function navegarCarousel(direccion) {
    var nuevoIndice = indiceActual + direccion;
    if (nuevoIndice < 0) nuevoIndice = visibles.length - 1;
    if (nuevoIndice >= visibles.length) nuevoIndice = 0;
    indiceActual = nuevoIndice;
    renderServicio(indiceActual);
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
    if (e.state && typeof e.state.servicio !== "undefined") {
      renderServicio(e.state.servicio);
    }
  });
});
