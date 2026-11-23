import { apiFetch } from "./refresh.js";

async function aprovar(id: string) {

    try {
    
        const res = await apiFetch(`/aprovarPostagem/${id}`, {
        method: "PATCH"
        });

        if (!res.ok) {
            throw new Error("Erro ao carregar os anúncios");
        };

        const dados = await res.json();

        console.log(dados)

        if (dados.mensagem === "Esse anuncio não existe") {
            return alert("Esse anuncio não existe");
        };

        if (dados.mensagem === "Anuncio aprovado com sucesso") {
            return alert("Anuncio aprovado com sucesso");
        };
        
    } catch (error) {
        return alert("Erro no servidor");
    };


    anunciosAprovados();
    anunciosReprovados();
    carregarAnuncios();
};
(window as any).aprovar = aprovar;