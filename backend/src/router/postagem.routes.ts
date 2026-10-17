import { Router } from "express";
import multer from "multer";
import { verificacaoDoToken } from "../middleware/authMiddleware";
import { postagemController } from "../controller/postagem.controller";

const router = Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./upload");
    },

    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const upload = multer({
    storage,

    fileFilter: function (req, file, cb) {
        if (tiposPermitidos.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Apenas imagens JPEG, PNG ou WebP são permitidas."));
        };
    }
});

router.post("/postagem", verificacaoDoToken, upload.single("imagem"), postagemController);

export default router;