"use strict";
const senhaMostrar = document.getElementById('senha');
const icone = document.getElementById('icone-mostrar-senha');
icone.addEventListener("click", () => {
    if (senhaMostrar.type === "password") {
        senhaMostrar.type = "text";
        icone.innerText = "visibility_off";
    }
    else {
        senhaMostrar.type = "password";
        icone.innerText = "visibility";
    }
    ;
});
