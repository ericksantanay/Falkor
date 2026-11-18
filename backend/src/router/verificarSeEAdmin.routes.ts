import { Router } from "express";
import {verificarRole} from "../middleware/adminMiddleware";
import {verificarAdminController} from '../controller/verificarSeEAdmin.controller';

const router = Router();

router.get("/verificarAdmin", verificarRole, verificarAdminController);

export default router;