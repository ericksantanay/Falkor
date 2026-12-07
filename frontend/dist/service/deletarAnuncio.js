import { apiFetch } from "./refresh.js";
import { carregarAnunciosDelete } from "./carregarDeletarAnuncios.js";
async function deletarAnuncio(id) {
    try {
        const res = await apiFetch(`/deletarAnuncio/${id}`, {
            method: "DELETE"
        });
        if (res.status === 401) {
            return window.location.replace("/frontend/src/pages/login/login.html");
        }
        ;
        if (res.status === 500) {
            throw new Error("Erro ao tentar deletar o anuncio");
        }
        ;
        const anuncios = await res.json();
        console.log(anuncios);
        if (anuncios.mensagem === "Anuncio não encontrado") {
            return alert("Anuncio não encontrado");
        }
        ;
        if (anuncios.mensagem === "Postagem deletada com sucesso") {
            alert("Postagem deletada com sucesso");
            await carregarAnunciosDelete();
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
window.deletarAnuncio = deletarAnuncio;
