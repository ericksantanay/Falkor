import { Router } from "express";
import {todosOsAnunciosController} from "../controller/todosOsAnuncios.controller";
//Essa rota nao será privada, todos podem ver mesmo as pessos que nao estao logadas ou cadastradas 

const router = Router();

router.get("/todosOsAnuncios", todosOsAnunciosController);

export default router;