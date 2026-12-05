import { apiFetch } from "./refresh.js";
async function verificarSessao() {
    try {
        const res = await apiFetch(`/verificarUsuario`, {
            method: "GET"
        });
        if (res.ok) {
            console.log("Usuário autenticado");
        }
        else {
            console.log("Usuário não está autenticado");
        }
        ;
    }
    catch (error) {
        console.error("Erro ao verificar sessão:", error);
    }
    ;
}
;
verificarSessao();
