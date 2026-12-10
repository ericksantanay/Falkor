import { apiFetch } from "./refresh.js";
const saidaDosAnuncios = document.getElementById("container-editar-anuncio");
const mensagemSemAnuncioParaEditar = document.getElementById("mensagem-sem-anuncio-para-editar");
function redirecionarParaEdicao(id) {
    window.location.href = `/frontend/src/pages/editarAnuncioUsuario/editarAnuncio.html?id=${id}`;
}
window.redirecionarParaEdicao = redirecionarParaEdicao;
export async function carregarAnunciosEditaveis() {
    if (!mensagemSemAnuncioParaEditar) {
        return;
    }
    ;
    saidaDosAnuncios.innerHTML = "";
    try {
        const res = await apiFetch("/listagemAnunciosIndividual", {
            method: "GET"
        });
        if (res.status === 401) {
            return window.location.replace("/frontend/src/pages/login/login.html");
        }
        ;
        if (res.status === 500) {
            throw new Error("Erro ao carregar os anuncios");
        }
        ;
        const anuncios = await res.json();
        if (anuncios.mensagem === "Voce não tem nem um anuncio") {
            return mensagemSemAnuncioParaEditar.style.display = "block";
        }
        else {
            mensagemSemAnuncioParaEditar.style.display = "none";
        }
        ;
        console.log(anuncios);
        anuncios.forEach((item) => {
            saidaDosAnuncios.innerHTML += `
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

                        <div class="container-edite-de-anuncio">
                            <button onclick="redirecionarParaEdicao('${item.id}')">Editar</button>
                        </div>

                    </div>

                </div>
            `;
        });
    }
    catch (error) {
        console.log("erro no carregar o editar anuncio", error);
        return alert("Erro no servidor");
    }
    ;
}
carregarAnunciosEditaveis();
