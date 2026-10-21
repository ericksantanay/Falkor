import { Router } from "express";
import {reprovarAnuncioController} from "../controller/adminReprovarAnuncio.controller";
import {verificarRole} from "../middleware/adminMiddleware";
import {verificacaoDoToken} from "../middleware/authMiddleware"

const router = Router();

router.patch("/reprovarAnuncio/:id", verificacaoDoToken, verificarRole, reprovarAnuncioController);

export default router;