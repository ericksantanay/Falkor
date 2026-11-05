const destaqueCarregar = document.getElementById("container-destaques") as HTMLElement;

function carregarDestaque () {

    // FETCH
    try {
      
        const URL: string = "http://127.0.0.1:3000";

        fetch(`${URL}/todosOsAnuncios`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then((res) => {
            
            if (res.status === 500) {
                throw new Error("Erro interno do servidor");
            };
            
            return res.json();
        })
        .then((dados) => {
            console.log(dados)

            if (dados.mensagem === "Nem um anuncio foi feito") {
                return alert("Nem um anuncio foi feito");
            };

            // TRAZENDO APENAS 4 arrays
            const apenasQuatroDestaques = dados.sort(() => Math.random() - 0.5).slice(0,4);

            if (apenasQuatroDestaques) {
                apenasQuatroDestaques.forEach((item: any) => {
                    
                    // TROCAR O LOCALHOST DA IMAGEM
                    destaqueCarregar.innerHTML += 
                    `
                    <div class="anuncios-em-destaque" data-id="${item.id}">

                        <div class="container-imagem-do-anuncio">
                            <img class="imagem-do-anuncio" src="http://localhost:3000/upload/${item.imagem}" alt="Imagem do anuncio">

                            <div class="salvar-anuncio-e-destaque">

                                <div class="destaque-anuncio">
                                    <p>Destaque</p>
                                </div>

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
            };
 
        });
        
    } catch (error) {
        return alert("Erro no servidor");
    };

};
carregarDestaque ()