"use strict";
let saidaAnunciosAprovados = document.getElementById('quantidade-aprovados');
async function anunciosAprovados() {
    const URL = "http://127.0.0.1:3000";
    const res = await fetch(`${URL}/anunciosListagem`, {
        method: "GET",
        credentials: "include"
    });
    if (!res.ok) {
        throw new Error("Erro ao carregar os anúncios");
    }
    ;
    const dados = await res.json();
    if (dados.mensagem === "Não existe anuncios") {
        return saidaAnunciosAprovados.innerText = "0";
    }
    ;
    saidaAnunciosAprovados.innerText = `${dados.aprovados}`;
}
;
anunciosAprovados();
