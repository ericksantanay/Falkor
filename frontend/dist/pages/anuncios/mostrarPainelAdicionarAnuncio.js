"use strict";
const painelAnuncio = document.getElementById("secao-adicionar-anuncios");
function mostrarPainelDeAdicionarAnuncios() {
    if (painelAnuncio.style.display === "none" || painelAnuncio.style.display === "") {
        painelAnuncio.style.display = "block";
    }
    else {
        painelAnuncio.style.display = "none";
    }
    ;
}
;
