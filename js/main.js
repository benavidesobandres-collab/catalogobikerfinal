import { pintarCards, pintarFavoritos, mostrarSugerencia } from "./ui.js";
import { levenshtein, insertionSort, manejarFavorito } from "./logic.js";
import { fetchData } from "./api.js";
import { AuthService } from "./auth.js";

// Verificar autenticación
if (!AuthService.isAuthenticated()) {
  window.location.href = "index.html";
}

// Mostrar usuario actual
const user = AuthService.getCurrentUser();
const userDisplay = document.getElementById("user-display");
if (user && userDisplay) {
  userDisplay.textContent = `🏍️ ${user.name.toUpperCase()}`;
}

// Logout
const btnLogout = document.getElementById("btn-logout");
if (btnLogout) {
  btnLogout.addEventListener("click", () => {
    AuthService.logout();
  });
}

const contenedor = document.getElementById("contenedor-motos");
const inputBusqueda = document.getElementById("input-busqueda");
const selectOrden = document.getElementById("select-orden");
const divSugerencia = document.getElementById("caja-sugerencia");
const sidebar = document.getElementById("sidebar");
const listaFavs = document.getElementById("lista-favoritos");
const overlay = document.getElementById("overlay");

let todasLasMotos = [];

const cargar = async () => {
  todasLasMotos = await fetchData();
  pintarCards(todasLasMotos, contenedor);
};

inputBusqueda.addEventListener("input", (e) => {
  const valor = e.target.value.toLowerCase();

  if (!valor) {
    mostrarSugerencia(null, divSugerencia);
    return pintarCards(todasLasMotos, contenedor);
  }

  const filtradas = todasLasMotos.filter((m) =>
    m.name.toLowerCase().includes(valor)
  );

  let sugerencia = null;
  if (filtradas.length === 0) {
    const parecida = todasLasMotos.find(
      (m) => levenshtein(valor, m.name.toLowerCase()) <= 2
    );
    if (parecida) sugerencia = parecida.name;
  }

  mostrarSugerencia(sugerencia, divSugerencia);
  pintarCards(filtradas, contenedor);
});

divSugerencia.addEventListener("click", () => {
  inputBusqueda.value = divSugerencia.dataset.nombre;
  inputBusqueda.dispatchEvent(new Event("input"));
});

selectOrden.addEventListener("change", (e) => {
  if (e.target.value !== "none") {
    const sorted = insertionSort(todasLasMotos, e.target.value);
    pintarCards(sorted, contenedor);
  } else {
    pintarCards(todasLasMotos, contenedor);
  }
});

document.getElementById("btn-abrir-favs").onclick = () => {
  sidebar.classList.add("activa");
  overlay.classList.add("activa");
  pintarFavoritos(todasLasMotos, listaFavs);
};

document.getElementById("btn-cerrar-favs").onclick = () => {
  sidebar.classList.remove("activa");
  overlay.classList.remove("activa");
};

contenedor.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-fav") || e.target.closest(".btn-fav")) {
    const btn = e.target.closest(".btn-fav");
    if (btn && btn.dataset.id) {
      manejarFavorito(btn.dataset.id);
      pintarCards(todasLasMotos, contenedor);
      pintarFavoritos(todasLasMotos, listaFavs);
    }
  }
});

cargar();
