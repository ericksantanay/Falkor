import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";
import {favoritarAnuncioController} from "../controller/favoritarAnuncio.controller";

const router = Router();

router.post("/favoritarAnuncio/:id", verificacaoDoToken, favoritarAnuncioController);

export default router;