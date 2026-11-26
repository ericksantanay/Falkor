const URL_API = "http://127.0.0.1:3000";

let refreshEmAndamento: Promise<boolean> | null = null;

// RENOVAR TOKENS
async function renovarTokens(): Promise<boolean> {

    if (!refreshEmAndamento) {

        refreshEmAndamento = (async () => {

            try {

                const res = await fetch(`${URL_API}/refresh`, {
                    method: "POST",
                    credentials: "include"
                });

                return res.ok;

            } catch (error) {

                console.error("Erro ao renovar tokens:", error);
                return false;

            }

        })().finally(() => {
            refreshEmAndamento = null;
        });

    }

    return refreshEmAndamento;
}

// REQUISIÇÕES CENTRALIZADAS
export async function apiFetch(rota: string, opcoes: RequestInit = {}): Promise<Response> {

    const fazerRequisicao = () => fetch(`${URL_API}${rota}`, {
        ...opcoes,
        credentials: "include"
    });

    // PRIMEIRA REQUISIÇÃO
    const res = await fazerRequisicao();

    // NÃO PRECISA RENOVAR
    if (res.status !== 401 || rota === "/login" || rota === "/refresh") {
        return res;
    }

    // TENTAR RENOVAR
    const renovacao = await renovarTokens();

    if (!renovacao) {
        window.location.replace("/frontend/index.html");
        return res;
    }

    // REPETIR REQUISIÇÃO ORIGINAL
    const novaResposta = await fazerRequisicao();

    // SE CONTINUAR 401, A SESSÃO NÃO FOI RECUPERADA
    if (novaResposta.status === 401) {
        window.location.replace("/frontend/index.html");
    }

    return novaResposta;
};