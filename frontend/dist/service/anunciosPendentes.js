import { apiFetch } from "./refresh.js";
let saidaAnuncioPendente = document.getElementById("quantidade-pendentes");
async function listarAnunciosPendentes() {
    try {
        const res = await apiFetch(`/anunciosListagem`, {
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
