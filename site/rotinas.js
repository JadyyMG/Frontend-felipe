// ===== ROTINAS =====
const form = document.getElementById("formRotina");
const input = document.getElementById("rotinaInput");
const lista = document.getElementById("listaRotinas");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = input.value.trim();
    if (!texto) return;

    const li = document.createElement("li");
    li.classList.add("item");
    li.innerHTML = `
        <span>${texto}</span>
        <button class="delete" aria-label="Excluir rotina">Excluir</button>
    `;

    lista.appendChild(li);
    input.value = "";

    li.querySelector(".delete").addEventListener("click", () => li.remove());
});

// ===== TEMA ESCURO =====
const toggleBtn = document.getElementById('toggleTheme');
const body = document.body;

// Verifica se há tema salvo no LocalStorage
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-theme');
    toggleBtn.textContent = 'Tema Claro';
}

const btnTema = document.getElementById("btnTema");

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    // Alterna ícone entre lua e sol
    if(document.body.classList.contains("dark-theme")) {
        btnTema.textContent = "☀️"; // ícone de sol
    } else {
        btnTema.textContent = "🌙"; // ícone de lua
    }
});

