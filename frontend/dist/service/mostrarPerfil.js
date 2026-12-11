"use strict";
const containerIconePerfil = document.getElementById("container-conta");
const divComAConta = document.getElementById("container-botao-entrar-desktop");
async function mostrarPerfil() {
    const URL = "https://falkor.onrender.com";
    try {
        const res = await fetch(`${URL}/mostrarConta`, {
            method: "GET",
            credentials: "include"
        });
        const dados = await res.json();
        if (dados.mensagem === "Usuário autenticado") {
            containerIconePerfil.style.display = "block";
            divComAConta.style.display = "none";
        }
        else {
            containerIconePerfil.style.display = "none";
            divComAConta.style.display = "block";
        }
        ;
    }
    catch (error) {
        alert("Erro no servidor" + error);
    }
    ;
}
;
mostrarPerfil();
