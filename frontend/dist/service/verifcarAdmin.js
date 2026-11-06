"use strict";
function verificarAdmin() {
    const URL = "http://127.0.0.1:3000";
    try {
        fetch(`${URL}/verificarAdmin`, {
            method: "GET",
            credentials: "include"
        })
            .then((res) => {
            if (res.status === 500) {
                throw new Error("Erro interno do servidor");
            }
            ;
            return res.json();
        })
            .then((dados) => {
            console.log(dados);
            if (dados.mensagem === "Acesso negado, token não fornecido.") {
                alert("Acesso negado, token não fornecido.");
                setTimeout(() => {
                    window.location.replace("/frontend/index.html");
                }, 1000);
                return;
            }
            ;
            if (dados.mensagem === "Usuario não encontrado") {
                alert("Usuario não encontrado");
                setTimeout(() => {
                    window.location.replace("/frontend/index.html");
                }, 1000);
                return;
            }
            ;
            if (dados.mensagem === "Você não é um administrador") {
                alert("Você não é um administrador");
                setTimeout(() => {
                    window.location.replace("/frontend/src/pages/login/login.html");
                }, 1000);
                return;
            }
            ;
            if (dados.mensagem === "Token inválido ou expirado") {
                alert("Token inválido ou expirado");
                setTimeout(() => {
                    window.location.replace("/frontend/index.html");
                }, 1000);
                return;
            }
            ;
            // /frontend/index.html
            // /frontend/src/pages/login/login.html
        });
    }
    catch (error) {
        return alert("Erro no servidor");
    }
    ;
}
;
verificarAdmin();
