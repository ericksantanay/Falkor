"use strict";
const formularioCadastro = document.getElementById('formulario-cadastro');
formularioCadastro.addEventListener("submit", (carregamento) => {
    carregamento.preventDefault();
    // Inputs
    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    if (nome instanceof HTMLInputElement && email instanceof HTMLInputElement && senha instanceof HTMLInputElement) {
        const nomeValue = nome.value.trim();
        const emailValue = email.value.trim();
        const senhaValue = senha.value.trim();
        if (!nomeValue || !emailValue || !senhaValue) {
            return alert("Preencha os campos corretamente");
        }
        ;
        const URL = "http://127.0.0.1:3000";
        try {
            fetch(`${URL}/cadastro`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: nomeValue,
                    email: emailValue,
                    senha: senhaValue
                })
            })
                .then((res) => res.json())
                .then((dados) => {
                console.log(dados);
                if (dados.mensagem === "Este e-mail já está cadastrado.") {
                    return alert("Este e-mail já está cadastrado");
                }
                ;
                if (dados.mensagema === "Conta cadastrada com sucesso") {
                    return alert("Conta cadastrada com sucesso");
                }
                ;
                if (dados.mensagem === "Cadastrado com sucesso") {
                    alert("Conta cadastrada com sucesso");
                    setTimeout(() => {
                        return window.location.replace("/frontend/src/pages/login/login.html");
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
