import { apiFetch } from "../../service/refresh.js";
import { socket } from "../../socket/chat.js";
const parametros = new URLSearchParams(window.location.search);
const conversaIdURL = parametros.get("conversaId");
// ======================================
// ELEMENTOS HTML
// ======================================
const listaConversas = document.getElementById("lista-conversas");
const campoPesquisa = document.getElementById("pesquisar-conversa");
const chatInicial = document.getElementById("chat-inicial");
const conversaAberta = document.getElementById("conversa-aberta");
const nomeContato = document.getElementById("nome-contato");
const imagemAnuncio = document.getElementById("imagem-anuncio");
const modeloAnuncio = document.getElementById("modelo-anuncio");
const mensagensContainer = document.getElementById("mensagens-container");
const formularioMensagem = document.getElementById("formulario-mensagem");
const inputMensagem = document.getElementById("input-mensagem");
// ======================================
// VARIÁVEIS
// ======================================
let conversasCarregadas = [];
let conversaAtual = null;
const mensagensExibidas = new Set();
// ======================================
// CARREGAR CONVERSAS
// ======================================
async function carregarConversas() {
    listaConversas.innerHTML = "";
    try {
        const res = await apiFetch("/minhasConversas", {
            method: "GET",
            credentials: "include"
        });
        const dados = await res.json();
        if (!res.ok) {
            throw new Error(dados.codigo || dados.mensagem || "ERRO_AO_CARREGAR_CONVERSAS");
        }
        conversasCarregadas = dados.conversas;
        if (!conversasCarregadas || conversasCarregadas.length === 0) {
            mostrarConversasVazias();
            return;
        }
        renderizarConversas(conversasCarregadas);
        // ABRIR CONVERSA INFORMADA NA URL
        if (conversaIdURL) {
            const conversaEncontrada = conversasCarregadas.find((conversa) => conversa.id === conversaIdURL);
            if (conversaEncontrada) {
                abrirConversa(conversaEncontrada);
            }
        }
    }
    catch (error) {
        console.error("Erro ao carregar conversas:", error);
        listaConversas.innerHTML = `
            <div class="conversas-vazio">
                <span class="material-symbols-outlined">error</span>
                <h3>Erro ao carregar conversas</h3>
                <p>Tente atualizar a página.</p>
            </div>
        `;
    }
}
// ======================================
// MOSTRAR LISTA VAZIA
// ======================================
function mostrarConversasVazias() {
    listaConversas.innerHTML = `
        <div class="conversas-vazio">
            <span class="material-symbols-outlined">forum</span>
            <h3>Nenhuma conversa</h3>
            <p>Quando alguém conversar com você, as mensagens aparecerão aqui.</p>
        </div>
    `;
}
// ======================================
// RENDERIZAR CONVERSAS
// ======================================
function renderizarConversas(conversas) {
    listaConversas.innerHTML = "";
    conversas.forEach((conversa) => {
        const card = document.createElement("div");
        card.classList.add("card-conversa");
        card.dataset.conversaId = conversa.id;
        const nomeContato = document.createElement("h3");
        nomeContato.textContent = conversa.contato.nome;
        const modeloAnuncio = document.createElement("p");
        modeloAnuncio.textContent = conversa.anuncio.modelo;
        const estadoAnuncio = document.createElement("span");
        estadoAnuncio.textContent = conversa.anuncio.estado;
        const imagem = document.createElement("img");
        imagem.src = conversa.anuncio.imagem.startsWith("http")
            ? conversa.anuncio.imagem
            : `https://falkor.onrender.com/upload/${conversa.anuncio.imagem}`;
        imagem.alt = conversa.anuncio.modelo;
        imagem.onerror = () => {
            imagem.style.display = "none";
        };
        const informacoes = document.createElement("div");
        informacoes.classList.add("informacoes-conversa");
        informacoes.appendChild(nomeContato);
        informacoes.appendChild(modeloAnuncio);
        informacoes.appendChild(estadoAnuncio);
        card.appendChild(imagem);
        card.appendChild(informacoes);
        // SELECIONAR E ABRIR CONVERSA
        card.addEventListener("click", () => {
            document.querySelectorAll(".card-conversa").forEach((elemento) => {
                elemento.classList.remove("conversa-ativa");
            });
            card.classList.add("conversa-ativa");
            abrirConversa(conversa);
        });
        listaConversas.appendChild(card);
    });
}
// ======================================
// ABRIR CONVERSA
// ======================================
async function abrirConversa(conversa) {
    // SAIR DA CONVERSA ANTERIOR
    if (conversaAtual && socket.connected) {
        socket.emit("sairConversa", conversaAtual.id);
    }
    conversaAtual = conversa;
    mensagensExibidas.clear();
    chatInicial.hidden = true;
    conversaAberta.hidden = false;
    nomeContato.textContent = conversa.contato.nome;
    modeloAnuncio.textContent = conversa.anuncio.modelo;
    imagemAnuncio.src = conversa.anuncio.imagem.startsWith("http")
        ? conversa.anuncio.imagem
        : `https://falkor.onrender.com/upload/${conversa.anuncio.imagem}`;
    imagemAnuncio.alt = conversa.anuncio.modelo;
    mensagensContainer.innerHTML = "<p>Carregando mensagens...</p>";
    // ENTRAR NA SALA DA CONVERSA
    if (socket.connected) {
        socket.emit("entrarConversa", conversa.id);
    }
    // CARREGAR HISTÓRICO
    try {
        const res = await apiFetch(`/mensagens/${conversa.id}`, {
            method: "GET",
            credentials: "include"
        });
        const dados = await res.json();
        if (!res.ok) {
            throw new Error(dados.codigo || dados.mensagem || "ERRO_AO_CARREGAR_MENSAGENS");
        }
        // EVITAR MOSTRAR MENSAGENS DE UMA CONVERSA ANTERIOR
        if (conversaAtual?.id !== conversa.id)
            return;
        mensagensContainer.innerHTML = "";
        dados.mensagens.forEach((mensagem) => {
            renderizarMensagem(mensagem);
        });
    }
    catch (error) {
        if (conversaAtual?.id !== conversa.id)
            return;
        console.error("Erro ao carregar mensagens:", error);
        mensagensContainer.innerHTML = "<p>Erro ao carregar mensagens.</p>";
    }
}
// ======================================
// RENDERIZAR MENSAGEM
// ======================================
function renderizarMensagem(mensagem) {
    // EVITAR MENSAGENS DUPLICADAS
    if (mensagensExibidas.has(mensagem.id))
        return;
    mensagensExibidas.add(mensagem.id);
    const elemento = document.createElement("div");
    elemento.classList.add("mensagem-item");
    elemento.textContent = mensagem.conteudo;
    mensagensContainer.appendChild(elemento);
    mensagensContainer.scrollTop = mensagensContainer.scrollHeight;
}
// ======================================
// ENVIAR MENSAGEM
// ======================================
formularioMensagem.addEventListener("submit", (event) => {
    event.preventDefault();
    const conteudo = inputMensagem.value.trim();
    if (!conteudo || !conversaAtual)
        return;
    if (!socket.connected) {
        console.error("Socket não está conectado.");
        return;
    }
    socket.emit("enviarMensagem", {
        conversaId: conversaAtual.id,
        conteudo
    });
    inputMensagem.value = "";
});
// ======================================
// PESQUISAR CONVERSAS
// ======================================
campoPesquisa.addEventListener("input", () => {
    const pesquisa = campoPesquisa.value.toLowerCase().trim();
    const conversasFiltradas = conversasCarregadas.filter((conversa) => {
        return (conversa.contato.nome.toLowerCase().includes(pesquisa) ||
            conversa.anuncio.modelo.toLowerCase().includes(pesquisa));
    });
    if (conversasFiltradas.length === 0) {
        listaConversas.innerHTML = `
            <div class="conversas-vazio">
                <span class="material-symbols-outlined">search_off</span>
                <h3>Nenhum resultado</h3>
                <p>Não encontramos conversas com esse nome.</p>
            </div>
        `;
        return;
    }
    renderizarConversas(conversasFiltradas);
});
// ======================================
// SOCKET.IO
// ======================================
socket.on("connect", () => {
    console.log("Conectado ao Socket.IO:", socket.id);
    // SE JÁ EXISTE UMA CONVERSA ABERTA, ENTRAR NOVAMENTE NA SALA
    if (conversaAtual) {
        socket.emit("entrarConversa", conversaAtual.id);
    }
});
socket.on("connect_error", (erro) => {
    console.error("Erro na conexão Socket.IO:", erro.message);
});
socket.on("disconnect", (motivo) => {
    console.log("Socket desconectado:", motivo);
});
// RECEBER MENSAGENS EM TEMPO REAL
socket.on("novaMensagem", (mensagem) => {
    if (!conversaAtual)
        return;
    if (mensagem.conversaId !== conversaAtual.id)
        return;
    renderizarMensagem(mensagem);
});
// ERROS DO CHAT
socket.on("erroChat", (erro) => {
    console.error("Erro no chat:", erro.codigo);
});
// ======================================
// INICIALIZAÇÃO
// ======================================
socket.connect();
carregarConversas();
