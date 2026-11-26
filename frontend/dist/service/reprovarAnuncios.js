import { apiFetch } from "./refresh.js";
import { anunciosReprovados } from "./anunciosReprovados.js";
import { anunciosAprovados } from "./anunciosAprovados.js";
import { carregarAnunciosPendentesAdmin } from "./carregarAnunciosPendentes.js";
async function reprovar(id) {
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
window.reprovar = reprovar;
