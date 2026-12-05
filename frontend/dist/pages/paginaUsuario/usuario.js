"use strict";
const botoesMenu = document.querySelectorAll(".menu-item");
const secoes = document.querySelectorAll(".secao");
botoesMenu.forEach((botao) => {
    botao.addEventListener("click", () => {
        // Remove a classe ativo de todos os botões
        botoesMenu.forEach((item) => {
            item.classList.remove("ativo");
        });
        // Adiciona ativo ao botão clicado
        botao.classList.add("ativo");
        // Pega o ID da seção selecionada
        const idSecao = botao.dataset.section;
        // Esconde todas as seções
        secoes.forEach((secao) => {
            secao.classList.remove("ativa");
        });
        // Exibe somente a seção selecionada
        if (idSecao) {
            const secaoSelecionada = document.getElementById(idSecao);
            secaoSelecionada?.classList.add("ativa");
        }
    });
});
