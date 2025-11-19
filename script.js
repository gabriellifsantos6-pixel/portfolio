
const btnMobile = document.getElementById("btn-mobile");

btnMobile.addEventListener("click", () => {
    const menu = document.getElementById("menu");
    menu.classList.toggle("active");
});

// BOTÃO VOLTAR AO TOPO
const btnTopo = document.getElementById("voltar-topo");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }
});

btnTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// FORMULÁRIO
document.getElementById("form-contato").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("msg-sucesso").classList.remove("hidden");
});
