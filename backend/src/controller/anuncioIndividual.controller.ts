import { Request, Response } from "express";
import {anunciosIndividuaisService} from "../service/anuncioIndividual.service";

interface RequestUserId extends Request {
    userId?: string
}

export async function anunciosIndividuaisController(req: RequestUserId, res: Response) {

    const usuarioId = req.userId;

    if (!usuarioId) {
        return res.status(401).json({mensagem: "Usuário não autenticado."});
    };

    try {

        const anuncioService = await anunciosIndividuaisService(usuarioId);
        
        return res.status(200).json(anuncioService);

    } catch (error) {
        
        // TRATAMENTOS DE ERROS
        if(error instanceof Error && error.message === "VOCE_NAO_TEM_NEM_UM_ANUNCIO") {
            return res.status(404).json({
                codigo: "VOCE_NAO_TEM_NEM_UM_ANUNCIO",
                mensagem: "Voce não tem nem um anuncio"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};