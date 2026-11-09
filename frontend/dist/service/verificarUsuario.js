"use strict";
function verificarUsuario() {
    try {
        const URL = "http://127.0.0.1:3000";
        fetch(`${URL}/verificarUsuario`, {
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
                    window.location.replace("/frontend/src/pages/login/login.html");
                }, 1000);
                return;
            }
            ;
            if (dados.mensagem === "Token inválido ou expirado") {
                alert("Token inválido ou expirado");
                setTimeout(() => {
                    window.location.replace("/frontend/src/pages/login/login.html");
                }, 1000);
                return;
            }
            ;
        });
    }
    catch (error) {
        console.log(error);
        return alert("Erro no servidor");
    }
    ;
}
;
verificarUsuario();
