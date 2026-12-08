import { apiFetch } from "./refresh.js";
const parametros = new URLSearchParams(window.location.search);
const idDoAnuncio = parametros.get("id");
const formulario = document.getElementById("formulario-editar-anuncios");
const tipoDoVeiculo = document.getElementById("tipo-do-veiculo");
const modelo = document.getElementById("modelo");
const combustivel = document.getElementById("combustivel");
const cambio = document.getElementById("cambio");
const cor = document.getElementById("cor");
const estado = document.getElementById("estado");
const placaFinal = document.getElementById("placaFinal");
const valor = document.getElementById("valor");
const quilometragem = document.getElementById("quilometragem");
const anoFabricacao = document.getElementById("anoFabricacao");
const anoModelo = document.getElementById("anoModelo");
const idAnuncio = document.getElementById("id-anuncio");
async function carregarEstados() {
    try {
        const res = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados");
        if (!res.ok) {
            throw new Error("Erro ao buscar estados.");
        }
        ;
        const estados = await res.json();
        selectEstado.innerHTML = `<option value="">Selecione um estado</option>`;
        estados.forEach((item) => {
            selectEstado.innerHTML += `
                <option value="${item.nome}">${item.nome}</option>
            `;
        });
    }
    catch (error) {
        console.error("Erro ao carregar estados:", error);
        throw error;
    }
    ;
}
;
;
// ======================================
// 1. FORMATAÇÃO VISUAL (R$)
// ======================================
function formatarMoeda(input) {
    const valorLimpo = input.value.replace(/\D/g, "");
    if (!valorLimpo) {
        input.value = "";
        return;
    }
    ;
    const valorFormatado = (Number(valorLimpo) / 100).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    input.value = valorFormatado;
}
;
window.formatarMoeda = formatarMoeda;
// ======================================
// 2. FORMATAÇÃO VISUAL (KM)
// ======================================
function formatarKM(input) {
    const valorLimpo = input.value.replace(/\D/g, "");
    if (!valorLimpo) {
        input.value = "";
        return;
    }
    ;
    const numeroFormatado = Number(valorLimpo).toLocaleString("pt-BR", {
        style: "decimal"
    });
    input.value = `${numeroFormatado} km`;
}
;
window.formatarKM = formatarKM;
// ======================================
// 3. VALIDAÇÃO DE ANO
// ======================================
function validarAno(input) {
    const anoDigitado = parseInt(input.value, 10);
    const anoAtual = new Date().getFullYear();
    if (!input.value)
        return;
    if (anoDigitado > anoAtual || anoDigitado < 1886) {
        alert(`Por favor, insira um ano válido entre 1886 e ${anoAtual}.`);
        input.value = "";
        setTimeout(() => input.focus(), 10);
    }
    ;
}
;
window.validarAno = validarAno;
// ======================================
// 4. CARREGAR DADOS DO ANÚNCIO
// ======================================
async function carregarDadosAnuncio() {
    if (!idDoAnuncio) {
        return alert("ID do anúncio não encontrado.");
    }
    ;
    try {
        await carregarEstados();
        const res = await apiFetch("/listagemAnunciosIndividual", {
            method: "GET",
            credentials: "include"
        });
        if (res.status === 401) {
            return window.location.replace("/frontend/src/pages/login/login.html");
        }
        ;
        if (!res.ok) {
            throw new Error("Não foi possível buscar os anúncios.");
        }
        ;
        const anuncios = await res.json();
        const anuncioEncontrado = anuncios.find(anuncio => anuncio.id === idDoAnuncio);
        if (!anuncioEncontrado) {
            return alert("Anúncio não encontrado.");
        }
        ;
        idAnuncio.textContent = anuncioEncontrado.id;
        tipoDoVeiculo.value = anuncioEncontrado.tipoDoVeiculo;
        modelo.value = anuncioEncontrado.modelo;
        combustivel.value = anuncioEncontrado.combustivel;
        cambio.value = anuncioEncontrado.cambio;
        cor.value = anuncioEncontrado.cor;
        estado.value = anuncioEncontrado.estado;
        placaFinal.value = anuncioEncontrado.placaFinal;
        // Formatação da moeda
        valor.value = String(anuncioEncontrado.valor * 100);
        formatarMoeda(valor);
        // Formatação da quilometragem
        quilometragem.value = String(anuncioEncontrado.quilometragem);
        formatarKM(quilometragem);
        anoFabricacao.value = String(anuncioEncontrado.anoFabricacao);
        anoModelo.value = String(anuncioEncontrado.anoModelo);
    }
    catch (error) {
        console.error("Erro ao carregar anúncio:", error);
        alert("Erro ao carregar os dados do anúncio.");
    }
    ;
}
;
carregarDadosAnuncio();
// ======================================
// 5. ATUALIZAR ANÚNCIO
// ======================================
formulario.addEventListener("submit", async (carregarForm) => {
    carregarForm.preventDefault();
    if (!idDoAnuncio) {
        return alert("ID do anúncio não encontrado.");
    }
    ;
    const dadosAtualizados = {
        tipoDoVeiculo: tipoDoVeiculo.value,
        modelo: modelo.value,
        combustivel: combustivel.value,
        cambio: cambio.value,
        cor: cor.value,
        estado: estado.value,
        placaFinal: placaFinal.value,
        valor: Number(valor.value.replace(/\D/g, "")) / 100,
        quilometragem: Number(quilometragem.value.replace(/\D/g, "")),
        anoFabricacao: Number(anoFabricacao.value),
        anoModelo: Number(anoModelo.value)
    };
    try {
        const res = await apiFetch(`/atualizarPost/${idDoAnuncio}`, {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosAtualizados)
        });
        const resultado = await res.json();
        if (res.status === 401) {
            return window.location.replace("/frontend/src/pages/login/login.html");
        }
        ;
        if (!res.ok) {
            return alert(resultado.mensagem || "Não foi possível atualizar o anúncio.");
        }
        ;
        alert("Anúncio atualizado com sucesso!");
        window.location.href = "/frontend/src/pages/paginaUsuario/usuario.html";
    }
    catch (error) {
        console.error("Erro ao atualizar anúncio:", error);
        alert("Erro no servidor.");
    }
    ;
});
