document.addEventListener("DOMContentLoaded", () => {
  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  // Función principal
  btnBuscar.addEventListener("click", async () => {
    const termino = inputBuscar.value.trim();

    if (!termino) {
      contenedor.innerHTML = `<p class="text-center text-muted">Por favor, ingrese un término de búsqueda.</p>`;
      return;
    }

    contenedor.innerHTML = `<p class="text-center text-primary">Buscando imágenes...</p>`;

    try {
      const respuesta = await fetch(`https://images-api.nasa.gov/search?q=${termino}`);
      const datos = await respuesta.json();

      const resultados = datos.collection.items;

      if (!resultados || resultados.length === 0) {
        contenedor.innerHTML = `<p class="text-center text-muted">No se encontraron resultados para "${termino}".</p>`;
        return;
      }

      // Generar las tarjetas
      contenedor.innerHTML = resultados.map(item => {
        // Desestructuración
        const { title, description, date_created } = item.data[0];
        const imagen = item.links ? item.links[0].href : "https://via.placeholder.com/400x300?text=Sin+imagen";
        const fecha = new Date(date_created).toLocaleDateString();

        return `
          <div class="col-sm-12 col-md-6 col-lg-4 mb-4">
            <div class="card h-100 shadow-sm">
              <img src="${imagen}" class="card-img-top" alt="${title}">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${title}</h5>
                <p class="card-text flex-grow-1">${description ? description.substring(0, 200) + "..." : "Sin descripción disponible."}</p>
              </div>
              <div class="card-footer text-end text-muted small">
                ${fecha}
              </div>
            </div>
          </div>
        `;
      }).join("");

    } catch (error) {
      console.error(error);
      contenedor.innerHTML = `<p class="text-danger text-center">Ocurrió un error al obtener los datos. Intente nuevamente.</p>`;
    }
  });
});