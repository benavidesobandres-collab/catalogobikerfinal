import { AuthService } from "./auth.js";

// Elementos del DOM
const modalLogin = document.getElementById("modal-login");
const modalRegister = document.getElementById("modal-register");
const btnMostrarLogin = document.getElementById("btn-mostrar-login");
const btnMostrarRegistro = document.getElementById("btn-mostrar-registro");
const closeLogin = document.getElementById("close-login");
const closeRegister = document.getElementById("close-register");
const switchToRegister = document.getElementById("switch-to-register");
const switchToLogin = document.getElementById("switch-to-login");
const formLogin = document.getElementById("form-login");
const formRegister = document.getElementById("form-register");
const verMotosBtn = document.getElementById("ver-motos-btn");

// Verificar si ya está logueado
if (AuthService.isAuthenticated()) {
window.location.href = "dashboard.html";
}

// Mostrar modales
if (btnMostrarLogin) {
btnMostrarLogin.onclick = () => {
    modalLogin.style.display = "flex";
};
}

if (btnMostrarRegistro) {
btnMostrarRegistro.onclick = () => {
    modalRegister.style.display = "flex";
};
}

// Cerrar modales
if (closeLogin) {
closeLogin.onclick = () => {
    modalLogin.style.display = "none";
};
}

if (closeRegister) {
closeRegister.onclick = () => {
    modalRegister.style.display = "none";
};
}

// Switch entre modales
if (switchToRegister) {
switchToRegister.onclick = (e) => {
    e.preventDefault();
    modalLogin.style.display = "none";
    modalRegister.style.display = "flex";
};
}

if (switchToLogin) {
switchToLogin.onclick = (e) => {
    e.preventDefault();
    modalRegister.style.display = "none";
    modalLogin.style.display = "flex";
};
}

// Cerrar modal al hacer clic fuera
window.onclick = (e) => {
if (e.target === modalLogin) modalLogin.style.display = "none";
if (e.target === modalRegister) modalRegister.style.display = "none";
};

// Formulario de Login
if (formLogin) {
formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-pass").value;

    if (AuthService.login(email, password)) {
    window.location.href = "dashboard.html";
    } else {
    alert("❌ Credenciales incorrectas. Intenta de nuevo.");
    }
});
}

// Formulario de Registro
if (formRegister) {
formRegister.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-pass").value;

    if (AuthService.register(name, email, password)) {
    alert("✅ ¡Registro exitoso! Ahora inicia sesión.");
    modalRegister.style.display = "none";
modalLogin.style.display = "flex";
formRegister.reset();
    } else {
    alert("❌ El correo ya está registrado.");
    }
});
}

// Botón Ver Motos
if (verMotosBtn) {
verMotosBtn.onclick = (e) => {
    e.preventDefault();
    modalLogin.style.display = "flex";
};
}