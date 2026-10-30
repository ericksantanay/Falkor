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
        // const URL: string = "";
        try {
            fetch(`http://localhost:3000/login`, {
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
                if (dados.mensagem === "Login feito com sucesso") {
                    return window.location.replace("/frontend/index.html");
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
