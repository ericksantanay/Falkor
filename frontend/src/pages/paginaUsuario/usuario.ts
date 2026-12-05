
const botoesMenu = document.querySelectorAll<HTMLButtonElement>(".menu-item");

const secoes = document.querySelectorAll<HTMLElement>(".secao");

botoesMenu.forEach((botao: HTMLButtonElement) => {

    botao.addEventListener("click", () => {

        // Remove a classe ativo de todos os botões
        botoesMenu.forEach((item: HTMLButtonElement) => {
            item.classList.remove("ativo");
        });

        // Adiciona ativo ao botão clicado
        botao.classList.add("ativo");

        // Pega o ID da seção selecionada
        const idSecao = botao.dataset.section;

        // Esconde todas as seções
        secoes.forEach((secao: HTMLElement) => {
            secao.classList.remove("ativa");
        });

        // Exibe somente a seção selecionada
        if (idSecao) {
            const secaoSelecionada = document.getElementById(idSecao);

            secaoSelecionada?.classList.add("ativa");
        }

    });

});
