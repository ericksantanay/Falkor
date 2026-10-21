import { Router } from "express";
import {verificarRole} from "../middleware/adminMiddleware";
import {verificacaoDoToken} from "../middleware/authMiddleware"
import {reprovarAnuncioController} from "../controller/adminReprovarAnuncio.controller";

const router = Router();

router.patch("/reprovarAnuncio/:id", verificacaoDoToken, verificarRole, reprovarAnuncioController);

export default router;