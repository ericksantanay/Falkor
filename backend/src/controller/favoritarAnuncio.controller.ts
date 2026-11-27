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
        if (error instanceof Error && error.message === "ERRO_AO_SALVAR_UM_ANUNCIO") {
            return res.status(409).json({
                code: "ERRO_AO_SALVAR_UM_ANUNCIO",
                mensagem: "Erro ao salvar um anuncio"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };
};