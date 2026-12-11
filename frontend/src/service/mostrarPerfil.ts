const containerIconePerfil = document.getElementById("container-conta") as HTMLElement;

const divComAConta = document.getElementById("container-botao-entrar-desktop") as HTMLDivElement;

async function mostrarPerfil() {
    const URL: string = "https://falkor.onrender.com";

    try {
        const res = await fetch(`${URL}/mostrarConta`, {
            method: "GET",
            credentials: "include"
        });

        const dados = await res.json();

        if (dados.mensagem === "Usuário autenticado") {
            containerIconePerfil.style.display = "block";
            divComAConta.style.display = "none";
        } else {
            containerIconePerfil.style.display = "none";
            divComAConta.style.display = "block";
        };

    } catch (error) {
        alert("Erro no servidor" + error);
    };
};

mostrarPerfil();