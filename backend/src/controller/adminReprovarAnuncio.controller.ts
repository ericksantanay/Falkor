import { Request, Response } from "express";
import {reprovarAnuncioService} from "../service/adminReprovarAnuncio.service";

export async function reprovarAnuncioController(req: Request, res: Response) {

    const anuncioId = req.params.id;

    if (!anuncioId) {
        return res.status(404).json({mensagem: "Anuncio não encontrado"});
    };

    try {
        
        const chamandoFuncaoService = await reprovarAnuncioService(anuncioId);

        return res.status(200).json({mensagem: "Anuncio reprovado com sucesso"});
        
    } catch (error) {
        
        if (error instanceof Error && error.message === "ESSE_ANUNCIO_NAO_EXISTE") {
            return {
                codigo: "ESSE_ANUNCIO_NAO_EXISTE",
                mensagem:"Esse anuncio não existe"
            };
        };

        return res.status(500).json({mensagem:"Erro no servidor"});

    };

};