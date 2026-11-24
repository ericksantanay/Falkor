let anunciosReprovadosSaida = document.getElementById("quantidade-recusados") as HTMLElement;

export async function anunciosReprovados() {

    const URL: string = "http://127.0.0.1:3000";

    const res = await fetch(`${URL}/anunciosListagem`, {
        method: "GET",
        credentials: "include"
    })

    if (!res.ok) {
        throw new Error("Erro ao carregar os anúncios");
    };

    const dados = await res.json();

    console.log(dados)

    if (dados.mensagem === "Não existe anuncios") {
        return anunciosReprovadosSaida.innerText = "0";
    };

    anunciosReprovadosSaida.innerText = `${dados.reprovados}`;
};
anunciosReprovados();