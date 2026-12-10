import { Router } from "express";
import multer from "multer";
import { verificacaoDoToken } from "../middleware/authMiddleware";
import { postagemController } from "../controller/postagem.controller";

const router = Router();

const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const upload = multer({
    storage: multer.memoryStorage(),

    fileFilter: function (req, file, cb) {
        if (tiposPermitidos.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Apenas imagens JPEG, PNG ou WebP são permitidas."));
        }
    }
});

router.post("/postagem", verificacaoDoToken, upload.single("imagem"), postagemController);

export default router;