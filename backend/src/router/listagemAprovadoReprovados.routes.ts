import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {verificarRole} from "../middleware/adminMiddleware";
import {listagemAnunciosAprovadosController} from "../controller/listagemAprovadoReprovados.controller";

const router = Router();

router.get("/anunciosAprovados", verificacaoDoToken, verificarRole, listagemAnunciosAprovadosController);

export default router;