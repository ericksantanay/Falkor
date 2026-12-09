import { apiFetch } from "./refresh.js";

async function abrirConversa(anuncioId: string): Promise<void> {

    try {

        const res = await apiFetch(`/conversa/${anuncioId}`, {
            method: "POST",
            credentials: "include"
        });

        const dados = await res.json();

        if (!res.ok) {
            throw new Error(dados.codigo || dados.mensagem || "ERRO_AO_ABRIR_CONVERSA");
        }

        const conversaId = dados.conversa?.id || dados.id;

        if (!conversaId) {
            throw new Error("ID_DA_CONVERSA_NAO_ENCONTRADO");
        }

        window.location.href =
            `/frontend/src/pages/chat/chat.html?conversaId=${conversaId}`;

    } catch (error) {

        console.error("Erro ao abrir conversa:", error);
        alert("Não foi possível iniciar a conversa.");

    }

}

(window as any).abrirConversa = abrirConversa;