import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "node:http";
import { Server } from "socket.io";

// ======================================
// EXPRESS E SERVIDOR HTTP
// ======================================

const app = express();
const servidor = createServer(app);

// ======================================
// IMPORTAÇÕES DAS ROTAS
// ======================================

import cadastrousuario from "./router/cadastro.routes";
import login from "./router/login.routes";
import anuncioDoVeiculo from "./router/postagem.routes";
import todosOsAnuncios from "./router/todosOsAnuncios.routes";
import listagemAnunciosPendentes from "./router/anunciosPendentesAdmin.routes";
import listagemAnunciosIndividual from "./router/anuncioIndividual.routes";
import aprovarPostagem from "./router/adminAprovarAnuncio.routes";
import reprovarAnuncio from "./router/adminReprovarAnuncio.routes";
import deletarAnuncio from "./router/deletarAnuncio.routes";
import barraDePesquisa from "./router/barraDePesquisa.routes";
import atualizarPost from "./router/atualizarAnuncio.routes";
import verificarUsuario from "./router/verificarUsuarioLogado.routes";
import verificarAdmin from "./router/verificarSeEAdmin.routes";
import mostrarConta from "./router/conta.routes";
import anunciosListagem from "./router/listagemAprovadoReprovados.routes";
import refresh from "./router/refreshToken.routes";
import favoritarAnuncio from "./router/favoritarAnuncio.routes";
import listarFavoritos from "./router/carregarFavoritos.routes";
import conversa from "./router/chat.routes";

// ======================================
// MIDDLEWARES
// ======================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ======================================
// CORS
// ======================================

const origensPermitidas = [
    "http://127.0.0.1:5500",
    process.env.FRONTEND_URL
].filter((origem): origem is string => Boolean(origem));

app.use(cors({
    origin: origensPermitidas,
    credentials: true
}));

// ======================================
// ARQUIVOS UPLOAD
// ======================================

app.use("/upload", express.static("upload"));

// ======================================
// ROTAS
// ======================================

app.use(cadastrousuario);
app.use(login);
app.use(refresh);
app.use(anuncioDoVeiculo);
app.use(todosOsAnuncios);
app.use(listagemAnunciosPendentes);
app.use(listagemAnunciosIndividual);
app.use(aprovarPostagem);
app.use(reprovarAnuncio);
app.use(deletarAnuncio);
app.use(barraDePesquisa);
app.use(atualizarPost);
app.use(verificarUsuario);
app.use(verificarAdmin);
app.use(mostrarConta);
app.use(anunciosListagem);
app.use(favoritarAnuncio);
app.use(listarFavoritos);
app.use(conversa);

// ======================================
// SOCKET.IO
// ======================================

const io = new Server(servidor, {
    cors: {
        origin: origensPermitidas,
        credentials: true
    }
});

io.on("connection", (socket) => {
    console.log("Usuário conectado ao Socket.IO:", socket.id);

    socket.on("disconnect", () => {
        console.log("Usuário desconectado:", socket.id);
    });
});

// ======================================
// INICIAR SERVIDOR
// ======================================

const porta = Number(process.env.PORT) || 3000;

servidor.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});
