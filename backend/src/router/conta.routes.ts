import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {verificarUsuarioController} from "../controller/conta.controller";

const router = Router();

router.get("/mostrarConta", verificacaoDoToken, verificarUsuarioController);

export default router;