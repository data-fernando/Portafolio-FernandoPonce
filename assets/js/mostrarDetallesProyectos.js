


  // Obtener el parámetro 'proyecto' de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const proyectoIndex = parseInt(urlParams.get("proyecto"), 10);

  // Validar y obtener el proyecto
  const proyecto = proyectos[proyectoIndex];

  if (proyecto && proyecto.mostrar) {
    // Actualizar galería de imágenes
    const swiperWrapper = document.querySelector(".swiper-wrapper");
    swiperWrapper.innerHTML = `
      <div class="swiper-slide">
        <img src="${proyecto.imgSrc}" alt="${proyecto.nombre}">
      </div>
    `;

    // Actualizar información del proyecto
    const infoContainer = document.querySelector(".portfolio-info ul");
    infoContainer.innerHTML = `
      <li><strong>Categoría</strong>: ${proyecto.tipo}</li>
      <li><strong>Cliente</strong>: ${proyecto.compania}</li>
      <li><strong>Fecha</strong>: ${proyecto.fecha}</li>
      <li><strong>Proyect URL</strong>: <a href="${proyecto.linkGithub}">${proyecto.linkGithub}</a></li>
    `;

    // Actualizar descripción
    const descriptionContainer = document.querySelector(".portfolio-description");
    descriptionContainer.innerHTML = `
      <h2>${proyecto.nombre}</h2>
      <p>${proyecto.descripcion}</p>
    `;
  } else {
    console.warn("Proyecto no encontrado o no disponible.");
  }

