import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {listarAnunciosFavoritadosController} from "../controller/carregarFavoritos.controller";

const router = Router();

router.get("/listarFavoritos", verificacaoDoToken, listarAnunciosFavoritadosController);

export default router;