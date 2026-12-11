const saidaDaBarraDePesquisa = document.getElementById("container-resultado-da-pesquisa") as HTMLElement;

const inputPC = document.getElementById("barra-de-pesquisa");
const inputMobile = document.getElementById("barra-de-pesquisa-mobile");

const botaoPC = document.getElementById("btn-lupa");
const botaoMobile = document.getElementById("btn-lupa-mobile");

// ====================
// EVENTO PC
// ====================
botaoPC?.addEventListener("click", () => {

    saidaDaBarraDePesquisa.style.display = "flex"

    if (inputPC instanceof HTMLInputElement) {
        barraDePesquisa(inputPC.value);
    };

});

// ====================
// EVENTO MOBILE
// ====================
botaoMobile?.addEventListener("click", () => {

     saidaDaBarraDePesquisa.style.display = "flex"

    if (inputMobile instanceof HTMLInputElement) {
        barraDePesquisa(inputMobile.value);
    };

});

// ====================
// FUNÇÃO PRINCIPAL
// ====================
async function barraDePesquisa(valorPesquisa: string) {

    saidaDaBarraDePesquisa.innerHTML = "";

    const pesquisa = valorPesquisa.trim();

    if (!pesquisa) {
        return alert("Informe uma pesquisa válida");
    };

    try {

        const URL = "https://falkor.onrender.com";

        const res = await fetch(
            `${URL}/barraDePesquisa?pesquisa=${encodeURIComponent(pesquisa)}`
        );

        if (!res.ok) {
            throw new Error("Erro ao carregar os anúncios");
        };

        const dadosDaPesquisa = await res.json();

        if (dadosDaPesquisa.mensagem === "Informe uma pesquisa válida") {
            return alert("Informe uma pesquisa válida");
        };

        if (dadosDaPesquisa.mensagem === "Veiculo não encontrado") {
            return alert("Veiculo não encontrado");
        };
 
        // FOREACH PARA PERCORRER OS DADOS
        dadosDaPesquisa.forEach((item:any) => {

            saidaDaBarraDePesquisa.innerHTML += 
            `<div class="anuncios-em-destaque" data-id="${item.id}">

                    <div class="container-imagem-do-anuncio">
                        <img class="imagem-do-anuncio" src="http://localhost:3000/upload/${item.imagem}" alt="Imagem do anuncio">

                        <div class="salvar-anuncio-e-destaque">

                            <div class="salvar-anuncio">
                                <span class="material-symbols-outlined" onclick="${item.id}">bookmark</span>
                            </div>

                        </div>

                    </div>

                    <!-- descrição do anuncio -->
                    <div class="descricao-anuncio">

                        <div class="container-titulo-do-anuncio">
                            <h3>${item.modelo}</h3>
                        </div>

                        <div class="container-informacoes-do-anuncio">

                            <div class="div-com-as-informacoes-dos-anuncios">
                                <p class="titulo-informacoes-dos-anuncios">Fabricação</p>
                                <p class="informacao-anuncio">${item.anoFabricacao}</p>
                            </div>

                            <div class="div-com-as-informacoes-dos-anuncios">
                                <p class="titulo-informacoes-dos-anuncios">Modelo</p>
                                <p class="informacao-anuncio">${item.anoModelo}</p>
                            </div>

                            <div class="div-com-as-informacoes-dos-anuncios">
                                <p class="titulo-informacoes-dos-anuncios">Cor</p>
                                <p class="informacao-anuncio">${item.cor}</p>
                            </div>

                            <div class="div-com-as-informacoes-dos-anuncios">
                                <p class="titulo-informacoes-dos-anuncios">Quilometragem</p>
                                <p class="informacao-anuncio">${item.quilometragem.toLocaleString('pt-BR')}km</p>
                            </div>

                            <div class="div-com-as-informacoes-dos-anuncios">
                                <p class="titulo-informacoes-dos-anuncios">Combustível</p>
                                <p class="informacao-anuncio">${item.combustivel}</p>
                            </div>

                            <div class="div-com-as-informacoes-dos-anuncios">
                                <p class="titulo-informacoes-dos-anuncios">Câmbio</p>
                                <p class="informacao-anuncio">${item.cambio}</p>
                            </div>

                        </div>

                        <div class="container-estado">

                            <div class="container-icone-localizacao">
                                <span class="material-symbols-outlined">location_on</span>
                            </div>

                            <div>
                                <p class="titulo-informacoes-dos-anuncios">Estado </p>
                                <p class="estado">${item.estado}</p>
                            </div>

                        </div>

                        <div class="container-preco">
                            <h2 class="preco">${item.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'})}</h2>
                        </div>

                        <div class="container-chamada-para-conversa">
                            <button type="submit" class="botao-conversar" onclick="abrirConversa('${item.id}')">
                                <span class="material-symbols-outlined">sms</span>
                                Conversar
                            </button>
                        </div>

                    </div>

                </div>
            `
        });

    } catch (error) {
        return alert("Erro no servidor");
    };

};