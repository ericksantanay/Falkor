import { Router } from "express";
import {verificacaoDoToken} from "../middleware/authMiddleware";

const router = Router();

router.get("/verificarUsuario", verificacaoDoToken);

export default router;