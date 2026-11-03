"use strict";
// 1. FUNÇÃO DE FORMATACAO VISUAL (R$)
function formatarMoeda(input) {
    let valorLimpo = input.value.replace(/\D/g, "");
    if (!valorLimpo) {
        input.value = "";
        return;
    }
    const valorFormatado = (Number(valorLimpo) / 100).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    input.value = valorFormatado;
}
;
window.formatarMoeda = formatarMoeda;
// FUNÇÃO DE FORMATAÇÃO VISUAL PARA KM
function formatarKM(input) {
    let valorLimpo = input.value.replace(/\D/g, "");
    if (!valorLimpo) {
        input.value = "";
        return;
    }
    ;
    const numeroFormatado = Number(valorLimpo).toLocaleString("pt-BR", { style: "decimal" });
    // 3. Atualiza o input com o " km" no final
    input.value = `${numeroFormatado} km`;
}
;
// Vincula ao escopo global para o HTML acessar
window.formatarKM = formatarKM;
// -------------------------------------------------
// FUNÇÃO DE VALIDAÇÃO DE ANO/DATA
function validarAno(input) {
    const anoDigitado = parseInt(input.value, 10);
    const anoAtual = new Date().getFullYear();
    // Se o campo estiver vazio, não faz nada
    if (!input.value)
        return;
    // Validação: Ano no futuro ou menor que 1900
    if (anoDigitado > anoAtual || anoDigitado < 1886) {
        alert(`Por favor, insira um ano válido entre 1886 e ${anoAtual}.`);
        input.value = ""; // Limpa o campo errado
        setTimeout(() => input.focus(), 10);
    }
}
window.validarAno = validarAno;
// ===================
// PARTE DO EVENTO QUE ENVIA O ANUNCIO
// ===================
const formularioAnunciar = document.getElementById("formulario-adicionar-anuncios");
// INPUT IMAGEM E FOTO DO UPLOAD
const imagemUpload = document.getElementById("upload-imagem");
const inputFile = document.querySelector("#imagem");
imagemUpload.addEventListener("click", () => {
    inputFile?.click();
});
inputFile?.addEventListener("change", () => {
    const arquivo = inputFile.files?.[0];
    if (!arquivo)
        return;
});
formularioAnunciar.addEventListener("submit", (carregarForm) => {
    carregarForm.preventDefault();
    // INPUTS
    const inputTipoDoVeiculo = document.getElementById("tipo-do-veiculo");
    const modelo = document.getElementById("modelo");
    const combustivel = document.getElementById("combustivel");
    const cambio = document.getElementById("cambio");
    const cor = document.getElementById("cor");
    const estado = document.getElementById("estado");
    const placaFinal = document.getElementById("placaFinal");
    const valor = document.getElementById("valor");
    const anoFabricacao = document.getElementById("anoFabricacao");
    const anoModelo = document.getElementById("anoModelo");
    const quilometragem = document.getElementById("quilometragem");
    if (inputTipoDoVeiculo instanceof HTMLSelectElement &&
        modelo instanceof HTMLInputElement &&
        combustivel instanceof HTMLInputElement &&
        cambio instanceof HTMLInputElement &&
        cor instanceof HTMLInputElement &&
        estado instanceof HTMLSelectElement &&
        placaFinal instanceof HTMLInputElement &&
        valor instanceof HTMLInputElement &&
        anoFabricacao instanceof HTMLInputElement &&
        anoModelo instanceof HTMLInputElement &&
        quilometragem instanceof HTMLInputElement) {
        // VOLORES DOS INPUTS
        const inputTipoDoVeiculoValue = inputTipoDoVeiculo.value.trim();
        const modeloValue = modelo.value.trim();
        const combustivelValue = combustivel.value.trim();
        const cambioValue = cambio.value.trim();
        const corValue = cor.value.trim();
        const estadoValue = estado.value.trim();
        const placaFinalValue = placaFinal.value.trim();
        // ----------------------------------------------
        let valorValue = valor.value.trim();
        const anoFabricacaoValue = anoFabricacao.value.trim();
        const anoModeloValue = anoModelo.value.trim();
        const quilometragemValue = quilometragem.value.trim();
        if (!inputTipoDoVeiculoValue || !modeloValue || !combustivelValue || !cambioValue || !corValue || !estadoValue || !placaFinalValue || !valorValue || !anoFabricacaoValue || !anoModeloValue || !quilometragemValue) {
            return alert("Todos os campos devem estar preenchidos");
        }
        ;
        // TRANSFORMANDO O VALOR QUE ESTA EM TXT EM NUMBER
        const apenasNumeros = valorValue.replace(/\D/g, "");
        // esse é o que vai no fetch
        const valorInteiroParaOBackend = parseInt(apenasNumeros, 10) || 0;
        // TRANSFORMANDO O QUILOMETRAGEM DE TEXT EM NUMBER
        const kmApenasNumeros = quilometragemValue.replace(/\D/g, "");
        // esse é o que vai no fetch
        const kmInteiroParaOBackend = parseInt(kmApenasNumeros, 10) || 0;
        // TIRANDO LETRAS DO ANO MODELO E ANO DE FABRICAÇÃO
        const anoModeloApenasNumeros = anoModeloValue.replace(/\D/g, "");
        if (anoModeloApenasNumeros.length > 4) {
            return alert("Insira uma data correta");
        }
        ;
        // esse é o que vai no fetch
        const anoModeloParaBackend = parseInt(anoModeloApenasNumeros, 10) || 0;
    }
    ;
});
