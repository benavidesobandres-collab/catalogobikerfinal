export const pintarCards = (data, contenedor) => {
  contenedor.innerHTML = "";
  const favs = JSON.parse(localStorage.getItem("misFavsMoto")) || [];

  if (data.length === 0) {
    contenedor.innerHTML = `
      <div class="col-12 text-center py-5">
        <p style="color: #666; font-size: 1rem; letter-spacing: 1px; text-transform: uppercase;">
          No se encontraron motos
        </p>
      </div>`;
    return;
  }

  data.forEach((moto) => {
    const esFav = favs.includes(moto.id.toString());
    const html = `
      <div class="col-md-4 col-lg-3">
        <div class="card h-100 card-moto shadow-sm text-center position-relative">
          <button class="btn btn-fav position-absolute top-0 end-0 m-2" data-id="${moto.id}">
            ${esFav ? "❤️" : "🤍"}
          </button>
          <img src="${moto.img}" class="card-img-top" alt="${moto.name}">
          <div class="card-body">
            <span class="badge-tipo">${moto.type}</span>
            <h5 class="mt-2 mb-0">${moto.name}</h5>
            <div class="card-stats">
              <div class="stat rojo">
                <span class="valor">${moto.cc}</span>
                <span class="label">CC</span>
              </div>
              <div class="stat dorado">
                <span class="valor">${moto.speed}</span>
                <span class="label">km/h</span>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    contenedor.insertAdjacentHTML("beforeend", html);
  });
};

export const pintarFavoritos = (todos, contenedor) => {
  const favsIds = JSON.parse(localStorage.getItem("misFavsMoto")) || [];
  const filtradas = todos.filter((m) => favsIds.includes(m.id.toString()));

  if (filtradas.length === 0) {
    contenedor.innerHTML = `<p class="vacio-msg">Aún no tienes favoritos...</p>`;
    return;
  }

  contenedor.innerHTML = "";
  filtradas.forEach((m) => {
    contenedor.insertAdjacentHTML(
      "beforeend",
      `<div class="fav-item">
        <img src="${m.img}" alt="${m.name}">
        <small>${m.name}</small>
      </div>`,
    );
  });
};

export const mostrarSugerencia = (sugerencia, div) => {
  if (sugerencia) {
    div.classList.remove("d-none");
    div.innerHTML = `🤔 ¿Quisiste decir <strong>${sugerencia}</strong>? (Haz clic para buscarlo)`;
    div.dataset.nombre = sugerencia;
  } else {
    div.classList.add("d-none");
  }
};
