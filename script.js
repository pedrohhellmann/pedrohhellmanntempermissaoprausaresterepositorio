// Seleciona o botão e a navegação
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

// Abre ou fecha o menu ao clicar no botão
menuToggle.addEventListener("click", () => {
    const menuAberto = navigation.classList.toggle("active");

    // Atualiza o estado do botão para acessibilidade
    menuToggle.setAttribute("aria-expanded", menuAberto);

    // Atualiza o texto acessível do botão
    menuToggle.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );
});

// Fecha o menu depois que uma seção é selecionada
navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    });
});

// Fecha o menu ao pressionar a tecla Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    }
});