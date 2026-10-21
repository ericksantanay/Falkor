import { Router } from "express";
import {deletarAnuncioController} from "../controller/deletarAnuncio.controller";
import {verificacaoDoToken} from "../middleware/authMiddleware"

const router = Router();

router.delete("/deletarAnuncio/:id", verificacaoDoToken , deletarAnuncioController);

export default router;