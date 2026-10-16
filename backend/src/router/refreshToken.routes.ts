import {Router} from "express";
import {refreshTokenController} from "../controller/refreshToken.controller";
 
const router = Router();

router.post("/refresh", refreshTokenController);

export default router;