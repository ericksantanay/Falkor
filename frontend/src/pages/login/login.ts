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