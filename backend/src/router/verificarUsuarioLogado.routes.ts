import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {verificarUsuarioController} from "../controller/verificarUsuarioLogado.controller";

const router = Router();

router.get("/verificarUsuario", verificacaoDoToken, verificarUsuarioController);

export default router;