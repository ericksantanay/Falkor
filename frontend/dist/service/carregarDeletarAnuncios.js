import { apiFetch } from "./refresh.js";
const mensagemAnuncioDelete = document.getElementById('mensagem-anuncios-delete');
const saidaDosCards = document.getElementById("container-excluir-anuncio");
export async function carregarAnunciosDelete() {
    if (!mensagemAnuncioDelete) {
        return;
    }
    ;
    saidaDosCards.innerHTML = "";
    try {
        const res = await apiFetch(`/listagemAnunciosIndividual`, {
            method: "GET"
        });
        if (res.status === 401) {
            return window.location.replace("/frontend/src/pages/login/login.html");
        }
        ;
        if (res.status === 500) {
            throw new Error("Erro ao carregar anuncios");
        }
        ;
        const anuncios = await res.json();
        console.log(anuncios);
        if (anuncios.mensagem === "Voce não tem nem um anuncio") {
            return mensagemAnuncioDelete.style.display = "block";
        }
        else {
            mensagemAnuncioDelete.style.display = "none";
        }
        ;
        anuncios.forEach((item) => {
            saidaDosCards.innerHTML += `

                <div class="anuncios-em-destaque" data-id="${item.id}">

                    <div class="container-imagem-do-anuncio">
                        <img class="imagem-do-anuncio" src="http://localhost:3000/upload/${item.imagem}" alt="Imagem do anuncio">

                        <div class="salvar-anuncio-e-destaque">

                            <div class="salvar-anuncio">
                                <span class="material-symbols-outlined" onclick="favoritarAnuncio('${item.id}')">bookmark</span>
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
                            <h2 class="preco">${item.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</h2>
                        </div>

                        <div class="container-delete-de-anuncio">
                            <button onclick="deletarAnuncio('${item.id}')">Excluir</button>
                        </div>

                    </div>

                </div>

            `;
        });
    }
    catch (error) {
        console.log("Erro no carregar delete", error);
        return alert("Erro no servidor");
    }
    ;
}
;
carregarAnunciosDelete();
