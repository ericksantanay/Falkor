import { apiFetch } from "./refresh.js";

async function reprovar(id: string) {

    try {
      
        const res = await apiFetch(`/reprovarAnuncio/${id}`, {
            method: "PATCH"
        })

        if (res.status === 500) {
            throw new Error("Erro ao carregar os anúncios");
        };

        const dados = await res.json();


        if (dados.mensagem === "Esse anuncio não existe") {
            return alert("Esse anuncio não existe");
        };

        if (dados.mensagem === "Anuncio reprovado com sucesso") {
            return alert("Anuncio reprovado com sucesso");
        };
        
    } catch (error) {
        return alert("Erro no servidor");
    };

    anunciosAprovados();
    anunciosReprovados();
    carregarAnuncios();

};

(window as any).reprovar = reprovar;