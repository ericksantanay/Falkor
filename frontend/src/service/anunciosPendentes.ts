let saidaAnuncioPendente = document.getElementById("quantidade-pendentes") as any;

async function listarAnunciosPendentes() {

    saidaAnuncioPendente = 0;

    const URL: string = "http://127.0.0.1:3000";

    const res = await fetch(`${URL}/anunciosListagem`, {
        method: "GET",
        credentials: "include"
    })

    if (!res.ok) {
        throw new Error("Erro ao carregar os anúncios");
    };

    const dados = await res.json()

    console.log(dados);

    if (dados.mensagem === "Sem anuncios pendentes") {
        return saidaAnuncioPendente = 0
        
    };

    saidaAnuncioPendente = dados.pendentes

};
listarAnunciosPendentes();