import { Request, Response } from "express";
import {reprovarAnuncioService} from "../service/adminReprovarAnuncio.service";

export async function reprovarAnuncioController(req: Request, res: Response) {

    const anuncioId = req.params.id as string;

    if (!anuncioId) {
        return res.status(404).json({mensagem: "Anuncio não encontrado"});
    };

    try {
      

        const chamandoFuncaoService = await reprovarAnuncioService(anuncioId);

        return res.status(200).json();
        
    } catch (error) {
        

        return res.status(500).json({mensagem:"Erro no servidor"});

    };

};