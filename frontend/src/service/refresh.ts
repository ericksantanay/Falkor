const URL_API = "https://falkor.onrender.com";

let refreshEmAndamento: Promise<boolean> | null = null;

// RENOVAR TOKENS
async function renovarTokens(): Promise<boolean> {
    if (!refreshEmAndamento) {
        refreshEmAndamento = navigator.locks.request(
            "falkor-refresh-token",
            async () => {
                const res = await fetch(`${URL_API}/refresh`, {
                    method: "POST",
                    credentials: "include"
                });

                return res.ok;
            }
        )
        .catch(error => {
            console.error("Erro no refresh:", error);
            return false;
        })
        .finally(() => {
            refreshEmAndamento = null;
        });
    }

    return refreshEmAndamento;
}

// REQUISIÇÕES
export async function apiFetch(
    rota: string,
    opcoes: RequestInit = {}
): Promise<Response> {

    const fazerRequisicao = () => fetch(`${URL_API}${rota}`, {
        ...opcoes,
        credentials: "include"
    });

    // PRIMEIRA REQUISIÇÃO
    const res = await fazerRequisicao();

    // SE NÃO FOR 401, RETORNA NORMALMENTE
    if (res.status !== 401 || rota === "/login" || rota === "/refresh") {
        return res;
    }

    // TENTA RENOVAR
    const renovacao = await renovarTokens();

    if (!renovacao) {
        return res;
    }

    // REPETE A REQUISIÇÃO ORIGINAL
    return await fazerRequisicao();
}
