import { apiFetch } from "./refresh.js";
import {carregarAnunciosPendentesAdmin} from "./carregarAnunciosPendentes.js";

// 1. FUNÇÃO DE FORMATAÇÃO VISUAL (R$)
function formatarMoeda(input: HTMLInputElement): void {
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
};

(window as any).formatarMoeda = formatarMoeda;


// 2. FUNÇÃO DE FORMATAÇÃO VISUAL PARA KM
function formatarKM(input: HTMLInputElement): void {
    let valorLimpo = input.value.replace(/\D/g, "");

    if (!valorLimpo) {
        input.value = "";
        return;
    }

    const numeroFormatado = Number(valorLimpo).toLocaleString("pt-BR", {
        style: "decimal"
    });

    input.value = `${numeroFormatado} km`;
};

(window as any).formatarKM = formatarKM;


// 3. FUNÇÃO DE VALIDAÇÃO DE ANO/DATA
function validarAno(input: HTMLInputElement): void {
    const anoDigitado = parseInt(input.value, 10);
    const anoAtual = new Date().getFullYear();

    if (!input.value) return;

    if (anoDigitado > anoAtual || anoDigitado < 1886) {
        alert(`Por favor, insira um ano válido entre 1886 e ${anoAtual}.`);
        input.value = "";

        setTimeout(() => input.focus(), 10);
    };
};

(window as any).validarAno = validarAno;


// =================================================
// PARTE DO EVENTO QUE ENVIA O ANÚNCIO
// =================================================

const formularioAnunciar = document.getElementById("formulario-adicionar-anuncios") as HTMLFormElement;


// INPUT IMAGEM E FOTO DO UPLOAD
const imagemUpload = document.getElementById("upload-imagem") as HTMLSpanElement;
const inputFile = document.querySelector<HTMLInputElement>("#imagem")!;

// Guarda o arquivo selecionado
let arquivoSelecionado: File | null = null;


imagemUpload.addEventListener("click", () => {
    inputFile.click();
});

inputFile.addEventListener("change", () => {
    const arquivo = inputFile.files?.[0];

    if (!arquivo) {
        arquivoSelecionado = null;
        return;
    };

    arquivoSelecionado = arquivo;
});


// =================================================
// EVENTO SUBMIT
// =================================================

formularioAnunciar.addEventListener("submit", async (carregarForm) => {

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


    if (
        inputTipoDoVeiculo instanceof HTMLSelectElement &&
        modelo instanceof HTMLInputElement &&
        combustivel instanceof HTMLInputElement &&
        cambio instanceof HTMLInputElement &&
        cor instanceof HTMLInputElement &&
        estado instanceof HTMLSelectElement &&
        placaFinal instanceof HTMLInputElement &&
        valor instanceof HTMLInputElement &&
        anoFabricacao instanceof HTMLInputElement &&
        anoModelo instanceof HTMLInputElement &&
        quilometragem instanceof HTMLInputElement
    ) {

        // VALORES DOS INPUTS
        const inputTipoDoVeiculoValue = inputTipoDoVeiculo.value.trim();
        const modeloValue = modelo.value.trim();
        const combustivelValue = combustivel.value.trim();
        const cambioValue = cambio.value.trim();
        const corValue = cor.value.trim();
        const estadoValue = estado.value.trim();
        const placaFinalValue = placaFinal.value.trim();

        // --------------------------------------

        let valorValue = valor.value.trim();
        const anoFabricacaoValue = anoFabricacao.value.trim();
        const anoModeloValue = anoModelo.value.trim();
        const quilometragemValue = quilometragem.value.trim();


        if (
            !inputTipoDoVeiculoValue ||
            !modeloValue ||
            !combustivelValue ||
            !cambioValue ||
            !corValue ||
            !estadoValue ||
            !placaFinalValue ||
            !valorValue ||
            !anoFabricacaoValue ||
            !anoModeloValue ||
            !quilometragemValue
        ) {
            return alert("Todos os campos devem estar preenchidos");
        };


        // VERIFICAÇÃO DA IMAGEM
        if (!arquivoSelecionado) {
            return alert("Selecione uma imagem para o anúncio!");
        };

        // VENDO SE O USUARIO REALMENTE COLOCOU O 1 CARACTR DA PLACA FINAL!
        if (placaFinalValue.length !== 1) {
            return alert("É apenas o ultimo numero da placa");
        };

        // TRANSFORMANDO O VALOR EM NUMBER
        const apenasNumeros = valorValue.replace(/\D/g, "");
        const valorInteiroParaOBackend: number = parseInt(apenasNumeros, 10) || 0;


        // TRANSFORMANDO A QUILOMETRAGEM EM NUMBER
        const kmApenasNumeros = quilometragemValue.replace(/\D/g, "");
        const kmInteiroParaOBackend: number = parseInt(kmApenasNumeros, 10) || 0;


        // ANO MODELO
        const anoModeloApenasNumeros = anoModeloValue.replace(/\D/g, "");

        if (anoModeloApenasNumeros.length !== 4) {
            return alert("Insira uma data correta");
        };

        // 
        const anoModeloParaBackend: number = parseInt(anoModeloApenasNumeros, 10) || 0;

        const anoAtual = new Date().getFullYear();

        if (anoModeloParaBackend > anoAtual + 1) {
            return alert("O ano do modelo não pode ser tão avançado no futuro!");
        };


        // CRIANDO O FORMDATA
        const dadosFormulario = new FormData();

        dadosFormulario.append("imagem", arquivoSelecionado);
        dadosFormulario.append("tipoDoVeiculo", inputTipoDoVeiculoValue);
        dadosFormulario.append("modelo", modeloValue);
        dadosFormulario.append("combustivel", combustivelValue);
        dadosFormulario.append("cambio", cambioValue);
        dadosFormulario.append("cor", corValue);
        dadosFormulario.append("estado", estadoValue);
        dadosFormulario.append("placaFinal", placaFinalValue);
        dadosFormulario.append("valor", valorInteiroParaOBackend.toString());
        dadosFormulario.append("anoFabricacao", anoFabricacaoValue);
        dadosFormulario.append("anoModelo", anoModeloParaBackend.toString());
        dadosFormulario.append("quilometragem", kmInteiroParaOBackend.toString());


        // ENVIO PARA O BACKEND
        try {

            // Erro
            const res = await apiFetch("/postagem", {
                method: "POST",
                credentials: "include",
                body: dadosFormulario
            });

            const anunciar = await res.json();

            console.log(anunciar)

            // TRATANDO AS RESPOSTAS DOS BACKEND

            if (anunciar.mensagem === "Os campos são obrigatorios para a postagem.") {
                return alert("Os campos são obrigatorios para a postagem.");
            };

            if (anunciar.mensagem === "Usuario não autenticado.") {
                return alert("Usuario não autenticado.");
            };

            if (anunciar.mensagem === "Adicione uma foto") {
                return alert("Adicione uma foto");
            };

            if (anunciar.mensagem === "Usuario não existe") {
                return alert("Usuario não existe");
            };

            // =======================================

            if (anunciar.mensagem  === "Coloque o valor correto") {
                return alert("Coloque o valor correto");
            };

            // =======================================

            if (anunciar.mensagem === "Quilometragem Invalida") {
                return alert("Quilometragem Invalida");
            };

            // =======================================

            if (anunciar.mensagem === "Ano de fabricação do veiculo invalido") {
                return alert("Ano de fabricação do veiculo invalido");
            };

            // =======================================

            if (anunciar.mensagem === "Ano do modelo do veiculo invalido") {
                return alert("Ano do modelo do veiculo invalido");
            };

            // =======================================

            if (anunciar.mensagem === "Ano do modelo menor que fabricação") {
                return alert("Ano do modelo menor que fabricação");
            };

            // =======================================

            if (anunciar.mensagem === "Ano do modelo muito avançado") {
                return alert("Ano do modelo muito avançado"); 
            };

            // =======================================

            if (anunciar.mensagem === "Digite apenas um caracter que seja o final da sua placa") {
                return alert("Digite apenas um caracter que seja o final da sua placa");
            };

            // =======================================

            if (anunciar.mensagem === "Esse anuncio já existe") {
                return alert("Esse anuncio já existe");
            };

            // =======================================

            if (anunciar.mensagem === "Anuncio postado com sucesso. Aguade a analise.") {
                return alert(`Anuncio postado com sucesso. Aguade a analise.`);
            };


            // OUTROS ERROS HTTP
            if (!res.ok) {
                throw new Error(anunciar.mensagem || "Erro ao cadastrar anúncio");
            };

        } catch (error) {
            console.error(error);
            console.log(error);
            alert("Erro no servidor");
        };

        carregarAnunciosPendentesAdmin();

    };

    

});
