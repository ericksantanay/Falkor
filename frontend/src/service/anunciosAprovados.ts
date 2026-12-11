import { apiFetch } from "./refresh.js";

let saidaAnunciosAprovados = document.getElementById('quantidade-aprovados') as HTMLElement;

export async function anunciosAprovados() {

    const URL: string = "https://falkor.onrender.com";

    const res = await apiFetch(`/anunciosListagem`, {
        method: "GET",
        credentials: "include"
    })

    if (!res.ok) {
        throw new Error("Erro ao carregar os anúncios");
    };

    const dados = await res.json();

    if (dados.mensagem === "Não existe anuncios") {
        return saidaAnunciosAprovados.innerText = "0";
    };

    saidaAnunciosAprovados.innerText = `${dados.aprovados}`;
};
anunciosAprovados();