const containerIconePerfil = document.getElementById("container-conta") as HTMLElement;

const containerBotaoEntrar = document.getElementById("container-botao-entrar-desktop") as HTMLDivElement

function mostrarPerfil() {

    const URL:string = "http://127.0.0.1:3000";

    try {
      
        fetch(`${URL}/verificarUsuario`, {
            method: "GET",
            credentials: "include"
        })
        .then((res) => {
            if (res.status === 500) {
                throw new Error("Erro interno do servidor");
            };
            
            return res.json();
        })
        .then((dados) => {
            
            if (dados.mensagem !== "Acesso negado, token não fornecido." || dados.mensagem !== "Token inválido ou expirado") {
                containerIconePerfil.style.display = "block";
                containerBotaoEntrar.style.display = "none";
            }else {
                containerIconePerfil.style.display = "none";
                containerBotaoEntrar.style.display = "block";
            };

        });

        
    } catch (error) {
        return alert("Erro no servidor");
    };

};
mostrarPerfil();