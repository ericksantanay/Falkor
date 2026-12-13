import { apiFetch } from "./refresh.js";
const avisoSemFavoritos = document.getElementById("semAnuncios");
const anunciosFavoritadosAparecer = document.getElementById("container-anuncios");
export async function anunciosFavoritados() {
    if (!avisoSemFavoritos || !anunciosFavoritadosAparecer) {
        return;
    }
    ;
    anunciosFavoritadosAparecer.innerHTML = "";
    try {
        const res = await apiFetch("/listarFavoritos", {
            method: "GET"
        });
        if (res.status === 401) {
            return window.location.replace("/src/pages/login/login.html");
        }
        ;
        if (res.status === 500) {
            throw new Error("Erro ao carregar favoritos");
        }
        ;
        const dados = await res.json();
        if (dados.mensagem === "Voce nao tem nem um anuncio favoritado") {
            return avisoSemFavoritos.style.display = "block";
        }
        else {
            avisoSemFavoritos.style.display = "none";
        }
        if (dados.mensagem === "Voce nao tem nem um anuncio favoritado") {
            avisoSemFavoritos.style.display = "block";
            return;
        }
        else {
            avisoSemFavoritos.style.display = "none";
        }
        ;
        dados.forEach((item) => {
            const quilometragem = Number(item.quilometragem ?? 0);
            const valor = Number(item.valor ?? 0);
            anunciosFavoritadosAparecer.innerHTML += `
                <div class="anuncios-em-destaque" data-id="${item.id}">

                    <div class="container-imagem-do-anuncio">
                        <img class="imagem-do-anuncio" src="${item.imagem}" alt="Imagem do anuncio">

                        <div class="salvar-anuncio-e-destaque">

                            <div class="salvar-anuncio">
                                <span class="material-symbols-outlined" onclick="favoritarAnuncio('${item.id}')">bookmark</span>
                            </div>

                        </div>

                    </div>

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
                                <p class="informacao-anuncio">${quilometragem.toLocaleString('pt-BR')}km</p>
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

                        <div class="container-chamada-para-conversa">
                            <button type="submit" class="botao-conversar" onclick="abrirConversa('${item.id}')">
                                <span class="material-symbols-outlined">sms</span>
                                Conversar
                            </button>
                        </div>

                    </div>

                </div>
            `;
        });
    }
    catch (error) {
        console.log(error);
        alert("Erro no servidor");
    }
    ;
}
;
if (avisoSemFavoritos && anunciosFavoritadosAparecer) {
    anunciosFavoritados();
}
;
