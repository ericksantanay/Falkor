import { apiFetch } from "./refresh.js";
import { anunciosFavoritados } from "./favoritos.js";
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
        if (dados.mensagem === "Anuncio favoritado com sucesso") {
            alert("Anuncio favoritado com sucesso");
        }
        ;
        if (dados.mensagem === "Anuncio desfavoritado com sucesso") {
            alert("Anuncio desfavoritado com sucesso");
            await anunciosFavoritados();
            return;
        }
        ;
    }
    catch (error) {
        return alert("Erro no servidor");
    }
    ;
}
;
window.favoritarAnuncio = favoritarAnuncio;
