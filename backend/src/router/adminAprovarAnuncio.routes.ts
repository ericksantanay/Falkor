import { Router } from "express";
import {verificarRole} from "../middleware/adminMiddleware";
import {verificacaoDoToken} from "../middleware/authMiddleware"
import {aprovarAnuncioController} from "../controller/adminAprovarAnuncio.controller";

const router = Router();

router.patch("/aprovarPostagem/:id", verificacaoDoToken, verificarRole, aprovarAnuncioController);

export default router;