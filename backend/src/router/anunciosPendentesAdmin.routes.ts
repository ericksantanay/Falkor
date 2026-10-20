import { Router } from "express";
import {verificarRole} from "../middleware/adminMiddleware";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {anunciosPendentesAdminController} from "../controller/anunciosPendentesAdmin.controller";

const router = Router();

router.get("/listagemAnunciosPendentes", verificacaoDoToken, verificarRole, anunciosPendentesAdminController);

export default router;