import { apiFetch } from "./refresh.js";
async function reprovar(id) {
    const card = document.getElementById(`anuncios-em-destaque-${id}`);
    try {
        const res = await apiFetch(`/reprovarAnuncio/${id}`, {
            method: "PATCH"
        });
        if (res.status === 500) {
            throw new Error("Erro ao carregar os anúncios");
        }
        ;
        const dados = await res.json();
        if (dados.mensagem === "Esse anuncio não existe") {
            return alert("Esse anuncio não existe");
        }
        ;
        if (dados.mensagem === "Anuncio reprovado com sucesso") {
            alert("Anuncio reprovado com sucesso");
        }
        ;
        if (card) {
            return card.remove();
        }
        ;
    }
    catch (error) {
        alert("Erro no servidor");
    }
    ;
    await Promise.all([
        anunciosAprovados(),
        anunciosReprovados(),
        carregarAnuncios(),
    ]);
}
;
window.reprovar = reprovar;
