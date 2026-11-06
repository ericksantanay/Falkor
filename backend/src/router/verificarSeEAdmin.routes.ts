import { Router } from "express";
import {verificarRole} from "../middleware/adminMiddleware";

const router = Router();

router.get("/verificarAdmin", verificarRole);

export default router;