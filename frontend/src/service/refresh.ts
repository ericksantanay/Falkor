
const URL_API: string = "http://127.0.0.1:3000";

let refreshEmAndamento: Promise<boolean> | null = null;

// FUNÇÃO PARA RENOVAR OS TOKENS
async function renovarTokens(): Promise<boolean> {

    if (!refreshEmAndamento) {

        refreshEmAndamento = fetch(`${URL_API}/refresh`, {
            method: "POST",
            credentials: "include"
        })
        .then((res) => res.ok)
        .catch(() => false)
        .finally(() => {
            refreshEmAndamento = null;
        });

    };

    return refreshEmAndamento;
};

// FUNÇÃO CENTRAL DE REQUISIÇÕES
export async function apiFetch(rota: string, opcoes: RequestInit = {}): Promise<Response> {

    const res = await fetch(`${URL_API}${rota}`, {
        ...opcoes,
        credentials: "include"
    });

    // VERIFICANDO SE PRECISA RENOVAR O TOKEN
    if (res.status !== 401 || rota === "/login" || rota === "/refresh") {
        return res;
    };

    // TENTANDO RENOVAR OS TOKENS
    const renovacao = await renovarTokens();

    if (!renovacao) {
        return res;
    };

    // REPETINDO A REQUISIÇÃO ORIGINAL
    return await fetch(`${URL_API}${rota}`, {
        ...opcoes,
        credentials: "include"
    });

};
