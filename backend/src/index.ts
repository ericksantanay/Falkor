import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// Importações das rotas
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

// Dotoenv
import "dotenv/config";

// ######################################
app.use(express.json()); // Ler JSON do req.body
app.use(express.urlencoded({extended: true})); // Aqui ele esta lendo formularios
app.use(cookieParser()); // Configura o middleware para ler cookies (req.cookies)

// Cors
app.use(cors({
  origin: "http://127.0.0.1:5500", 
  credentials: true               
})); 

// PASSANDO A PASTA UPLOAD
app.use("/upload", express.static("upload"));

// ######################################
// conectando as rotas no servidor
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

const porta = 3000;

app.listen(3000, () => {
    console.log(`Servidor rodando na prota ${porta}`)
});