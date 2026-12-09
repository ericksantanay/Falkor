import { Router } from "express";
import { verificacaoDoToken } from "../middleware/authMiddleware";
import { iniciarConversaController } from "../controller/chat.controller";
import { listarConversasController } from "../controller/chat.controller";
import { listarMensagensController } from "../controller/chat.controller";
// import { listarMensagensController } from "../controller/chat.controller";

const router = Router();

// Criar ou recuperar conversa
router.post("/conversa/:anuncioId", verificacaoDoToken, iniciarConversaController);

// Listar conversas do usuário
router.get("/minhasConversas", verificacaoDoToken, listarConversasController);

// // Listar mensagens de uma conversa
router.get("/mensagens/:conversaId", verificacaoDoToken, listarMensagensController);

export default router;
