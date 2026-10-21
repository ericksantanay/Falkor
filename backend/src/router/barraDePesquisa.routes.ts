import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {barraDePesquisaController} from "../controller/barraDePesquisa.controller";

const router = Router();

router.get("/barraDePesquisa", verificacaoDoToken, barraDePesquisaController);

export default router;