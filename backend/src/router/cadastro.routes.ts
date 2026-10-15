import { Router } from "express";
import {cadastroController} from "../controller/cadastro.controller";

const router = Router();

router.post("/cadastro", cadastroController);

export default router;