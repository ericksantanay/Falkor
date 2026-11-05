"use strict";
const formularioLogin = document.getElementById('formulario-login');
formularioLogin.addEventListener("submit", (carregamento) => {
    carregamento.preventDefault();
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    if (email instanceof HTMLInputElement && senha instanceof HTMLInputElement) {
        // PEGANDO OS VALORES
        let emailValue = email.value.trim();
        let senhaValue = senha.value.trim();
        if (!emailValue || !senhaValue) {
            return alert("Preencha os campos corretamente");
        }
        ;
        const URL = "http://127.0.0.1:3000";
        try {
            fetch(`${URL}/login`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: emailValue,
                    senha: senhaValue
                })
            })
                .then((res) => res.json())
                .then((dados) => {
                console.log(dados); // depois apagar o console!
                if (dados.mensagem === "O email e a senha são obrigatorios") {
                    return alert("O email e a senha são obrigatorios");
                }
                ;
                if (dados.mensagem === "Usuario ou senha invalidos") {
                    return alert("Usuario ou senha invalidos");
                }
                ;
                // TESTAR DEPOIS
                if (dados.mensagem === "Voce fez login na sua conta administrador") {
                    alert("Voce fez login na sua conta administrador");
                    setTimeout(() => {
                        return window.location.replace("/frontend/src/pages/admin/admin.html");
                    }, 1000);
                }
                ;
                if (dados.mensagem === "Login feito com sucesso") {
                    alert("Login feito com sucesso");
                    setTimeout(() => {
                        return window.location.replace("/frontend/index.html");
                    }, 1000);
                }
                ;
            });
        }
        catch (error) {
            return alert("Erro no servidor");
        }
        ;
    }
    ;
});
