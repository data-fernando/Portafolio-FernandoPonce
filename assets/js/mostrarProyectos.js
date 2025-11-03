const container = document.getElementById("contenerdorDinamicoPort");

proyectos.forEach((proyecto, index) => {
  if (proyecto.mostrar) {
    // Asignar clase de filtro según el tipo
    let filtroClase = "";
    if (proyecto.tipo.includes("Análisis")) {
      filtroClase = "filter-analisis";
    } else if (proyecto.tipo.includes("Desarrollo")) {
      filtroClase = "filter-desarrollo";
    } else if (proyecto.tipo.includes("GIS")) {
      filtroClase = "filter-GIS";
    } else if (proyecto.tipo.includes("Automatización") || proyecto.tipo.includes("Automatizacion")) {
      filtroClase = "filter-automatizacion";
    } else {
      filtroClase = "filter-app"; // clase por defecto
    }

    // Crear el bloque HTML
    const item = document.createElement("div");
    item.className = `col-lg-4 col-md-6 portfolio-item isotope-item ${filtroClase}`;

    item.innerHTML = `
      <div class="portfolio-content h-100">
        <img src="${proyecto.imgSrc}" class="img-fluid" alt="${proyecto.nombre}">
        <div class="portfolio-info">
          <h4>${proyecto.nombre}</h4>
          <p>${proyecto.tipo} - ${proyecto.compania}</p>
          <a href="${proyecto.imgSrc}" title="${proyecto.nombre}" data-gallery="portfolio-gallery-app"
            class="glightbox preview-link"><i class="bi bi-zoom-in"></i></a>
          <a href="portfolio-details.html?proyecto=${index}" title="Más Detalles" class="details-link">
            <i class="bi bi-link-45deg"></i>
          </a>
        </div>
      </div>
    `;

    container.appendChild(item);
  }
});