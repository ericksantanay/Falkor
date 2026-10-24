import { Router } from "express";
import {barraDePesquisaController} from "../controller/barraDePesquisa.controller";

const router = Router();

router.get("/barraDePesquisa", barraDePesquisaController);

export default router;