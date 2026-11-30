import { Request, Response } from "express";
import {favoritarAnuncioService} from "../service/favoritarAnuncio.service";

interface RequestUserId extends Request<{ id: string }> {
    userId?: string;
};

export async function favoritarAnuncioController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    const idDoAnuncio = req.params.id;

    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autenticado"});
    };

    if (!idDoAnuncio) {
        return res.status(404).json({mensagem: "Anuncio não encontrado"});
    };

    try {

        await favoritarAnuncioService(userId, idDoAnuncio);
       
        res.status(201).json({mensagem: "Anuncio favoritado com sucesso"});
        
    } catch (error) {
    
        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "ESSE_ANUNCIO_NÃO_EXISTE") {
            return res.status(404).json({
                codigo: "ESSE_ANUNCIO_NÃO_EXISTE",
                mensagem: "Esse anuncio não existe"
            });
        };

        // ===============================
        if (error instanceof Error && error.message === "ESSE_ANUNCIO_JA_ESTA_FAVORITADO") {
            return res.status(409).json({
                code: "ESSE_ANUNCIO_JA_ESTA_FAVORITADO",
                mensagem: "Esse anuncio ja esta favoritado"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };
};