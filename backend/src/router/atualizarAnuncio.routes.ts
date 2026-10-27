import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {atualizarAnuncioController} from "../controller/atualizarAnuncio.controller";

const router = Router();

router.patch("/atualizarPost/:id", verificacaoDoToken, atualizarAnuncioController);

export default router;