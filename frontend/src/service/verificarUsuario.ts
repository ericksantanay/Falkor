import { apiFetch } from "./refresh.js";

async function verificarUsuario() {

    try {
        
        const res = await apiFetch(`$/verificarUsuario`, {
            method: "GET",
            credentials: "include"
        })
        
        if (res.status === 500) {
            throw new Error("Erro interno do servidor");
        };

        const dados = await res.json();

        if (dados.mensagem === "Acesso negado, token não fornecido.") {
            alert("Faça Login ou cadastre-se");
            
            setTimeout(() => {
                window.location.replace("/frontend/src/pages/login/login.html");
            }, 1000);

            return;
        };

        if (dados.mensagem === "Token inválido ou expirado") {

            alert("Faça Login ou cadastre-se");

            setTimeout(() => {
                window.location.replace("/frontend/src/pages/login/login.html");
            }, 1000);

            return;
        };

    } catch (error) {
        console.log(error)
        return alert("Erro no servidor");
    };
};
verificarUsuario();

setInterval(() => {
    verificarUsuario();
}, 60 * 1000);