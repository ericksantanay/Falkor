import { apiFetch } from "../../service/refresh.js";
import { socket } from "../../socket/chat.js";
// ======================================
// ELEMENTOS HTML
// ======================================
const listaConversas = document.getElementById("lista-conversas");
const campoPesquisa = document.getElementById("pesquisar-conversa");
const chatInicial = document.getElementById("chat-inicial");
const conversaAberta = document.getElementById("conversa-aberta");
// ======================================
// VARIÁVEIS
// ======================================
let conversasCarregadas = [];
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
            : `http://127.0.0.1:3000/upload/${conversa.anuncio.imagem}`;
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
        // Selecionar conversa
        card.addEventListener("click", () => {
            document.querySelectorAll(".card-conversa").forEach((elemento) => {
                elemento.classList.remove("conversa-ativa");
            });
            card.classList.add("conversa-ativa");
            console.log("Conversa selecionada:", conversa.id);
        });
        listaConversas.appendChild(card);
    });
}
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
socket.connect();
socket.on("connect", () => {
    console.log("Conectado ao Socket.IO:", socket.id);
});
socket.on("connect_error", (erro) => {
    console.error("Erro na conexão Socket.IO:", erro.message);
});
socket.on("disconnect", (motivo) => {
    console.log("Socket desconectado:", motivo);
});
// ======================================
// INICIALIZAÇÃO
// ======================================
carregarConversas();
