import { apiFetch } from "./refresh.js";
async function favoritarAnuncio(id) {
    try {
        const res = await apiFetch(`/favoritarAnuncio/${id}`, {
            method: "POST"
        });
        if (res.status === 500) {
            throw new Error("Erro ao favoritar um anuncio");
        }
        ;
        const dados = await res.json();
        console.log(dados);
        if (dados.mensagem === "Acesso negado, token não fornecido.") {
            return alert("Faça login ou cadastre-se");
        }
        ;
        if (dados.mensagem === "Usuario não autenticado") {
            return alert("Faça login ou cadastre-se");
        }
        ;
        if (dados.mensagem === "Anuncio não encontrado") {
            return alert("anuncio não encontrado");
        }
        ;
        if (dados.mensagem === "Esse anuncio não existe") {
            return alert("Esse anuncio não existe");
        }
        ;
        if (dados.mensagem === "Esse anuncio ja esta favoritado") {
            return alert("Esse anuncio ja esta favoritado");
        }
        ;
        if (dados.mensagem === "Anuncio favoritado com sucesso") {
            return alert("Anuncio favoritado com sucesso");
        }
    }
    catch (error) {
        return alert("Erro no servidor");
    }
    ;
}
;
window.favoritarAnuncio = favoritarAnuncio;
