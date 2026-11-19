"use strict";
async function aprovar(id) {
    const URL = "http://127.0.0.1:3000";
    const res = await fetch(`${URL}/aprovarPostagem/${id}`, {
        method: "PATCH",
        credentials: "include"
    });
    if (!res.ok) {
        throw new Error("Erro ao carregar os anúncios");
    }
    ;
    const dados = await res.json();
    console.log(dados);
    if (dados.mensagem === "Esse anuncio não existe") {
        return alert("Esse anuncio não existe");
    }
    ;
    if (dados.mensagem === "Anuncio aprovado com sucesso") {
        return alert("Anuncio aprovado com sucesso");
    }
    ;
    anunciosAprovados();
    anunciosReprovados();
    carregarAnuncios();
}
;
