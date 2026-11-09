// TERMINAR  A BARRA DE PESQUISA

async function barraDePesquisa() {
  
    try {
        
        const URL: string = "http://127.0.0.1:3000";

        const res = await fetch(`${URL}/barraDePesquisa`, {
            method: "GET"
        });

        if (!res.ok) {
            throw new Error("Erro ao carregar os anúncios");
        };

        const dadosDaPesquisa = await res.json();

        if (dadosDaPesquisa.mensagem === "Informe uma pesquisa válida") {
            return alert("Informe uma pesquisa válida");
        };

        if (dadosDaPesquisa.mensagem === "Veiculo não encontrado") {
            return alert("Veiculo não encontrado");
        };



    } catch (error) {
      return alert("Erro no servidor");  
    };
};