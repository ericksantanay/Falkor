"use strict";
let saidaAnuncioPendente = document.getElementById("quantidade-pendentes");
async function listarAnunciosPendentes() {
    try {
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
            return saidaAnuncioPendente.innerText = `${dados.pendentes}`;
        }
        ;
        saidaAnuncioPendente.innerText = dados.pendentes;
    }
    catch (error) {
        return alert("Erro no servidor");
    }
    ;
}
;
listarAnunciosPendentes();
