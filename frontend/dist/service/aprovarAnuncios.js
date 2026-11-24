import { apiFetch } from "./refresh.js";
import { anunciosReprovados } from "./anunciosReprovados.js";
import { anunciosAprovados } from "./anunciosAprovados.js";
async function aprovar(id) {
    // const card = document.getElementById(`anuncios-em-destaque-${id}`);
    try {
        const res = await apiFetch(`/aprovarPostagem/${id}`, {
            method: "PATCH"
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
            alert("Anuncio aprovado com sucesso");
        }
        ;
        // if (card) {
        //     return card.remove();
        // };
    }
    catch (error) {
        alert("Erro no servidor");
    }
    ;
    await Promise.all([
        anunciosAprovados(),
        anunciosReprovados(),
        carregarAnunciosPendentesAdmin(),
    ]);
}
;
window.aprovar = aprovar;
