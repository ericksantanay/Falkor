const senhaMostrar = document.getElementById('senha') as HTMLInputElement;
const icone = document.getElementById('icone-mostrar-senha') as HTMLSpanElement;

icone.addEventListener("click", () => {

    if (senhaMostrar.type === "password") {
        senhaMostrar.type = "text";
         icone.innerText = "visibility_off"
    }else {
        senhaMostrar.type = "password";
        icone.innerText = "visibility"
    };
});


// ALERTA DE QUE O LOGIN COM GOOGLE NAO FUNCIONA 
const btnLogarComGoogle = document.getElementById('logar-com-google') as HTMLImageElement;

btnLogarComGoogle.addEventListener("click", () => {
    return alert("DESCULPE, ESSA FUNÇÃO AINDA ESTA EM FASE DE DESENVOLVIMENTO");
});