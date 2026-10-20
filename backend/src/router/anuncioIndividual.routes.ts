import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {anunciosIndividuaisController} from "../controller/anuncioIndividual.controller";

const router = Router();

router.get("/listagemAnunciosIndividual", verificacaoDoToken, anunciosIndividuaisController);

export default router;