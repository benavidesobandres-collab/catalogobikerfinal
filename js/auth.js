export class AuthService {
static register(name, email, password) {
    const users = JSON.parse(localStorage.getItem("moto_users")) || [];
    if (users.some((u) => u.email === email)) return false;
    users.push({ name, email, password, role: "user" });
    localStorage.setItem("moto_users", JSON.stringify(users));
    return true;
}

static login(email, password) {
    const users = JSON.parse(localStorage.getItem("moto_users")) || [];
    const user = users.find(
(u) => u.email === email && u.password === password
    );
    if (user) {
localStorage.setItem("moto_session", JSON.stringify(user));
    }
    return !!user;
}

static logout() {
    localStorage.removeItem("moto_session");
    window.location.href = "index.html";
}

static getCurrentUser() {
    return JSON.parse(localStorage.getItem("moto_session"));
}

static isAuthenticated() {
    return this.getCurrentUser() !== null;
}
}