const btnTema = document.getElementById("btnTema");
const body = document.body;

// Verifica se já existe preferência no localStorage
if (localStorage.getItem("tema") === "dark") {
    body.classList.add("dark");
    btnTema.textContent = "☀️";
}

btnTema.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        btnTema.textContent = "☀️";
        localStorage.setItem("tema", "dark");
    } else {
        btnTema.textContent = "🌙";
        localStorage.setItem("tema", "light");
    }
});
