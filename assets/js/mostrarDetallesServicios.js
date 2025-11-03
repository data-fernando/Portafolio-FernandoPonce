// Asegúrate de que const servicios esté definido antes de este script
document.addEventListener("DOMContentLoaded", () => {
  const listaContainer = document.querySelector(".services-list");
  const tituloEl = document.getElementById("tituloServicio");
  const descripcionEl = document.getElementById("servicioDescripcion");
  const tareasContainer = document.getElementById("contenedorTareasServicio");
  const softwaresContainer = document.getElementById("contenedorSoftwareServicio");
  const frameworksEl = document.getElementById("listadoFrameworks");
  const lenguajesEl = document.getElementById("listadolenguajes");
  const linkPortafolio = document.getElementById("linkPortafolioServivio");

  const visibles = servicios.filter(s => s.mostrar);

  visibles.forEach((servicio, idx) => {
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = servicio.nombreServicio;
    a.dataset.index = idx;
    if (idx === 0) a.classList.add("active");
    listaContainer.appendChild(a);
  });

  function renderServicio(idx) {
    const s = visibles[idx];
    if (!s) return;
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
  }

  renderServicio(0);

  listaContainer.addEventListener("click", (ev) => {
    const a = ev.target.closest("a");
    if (!a) return;
    ev.preventDefault();
    listaContainer.querySelectorAll("a").forEach(node => node.classList.remove("active"));
    a.classList.add("active");
    const index = Number(a.dataset.index);
    renderServicio(index);
  });
});
