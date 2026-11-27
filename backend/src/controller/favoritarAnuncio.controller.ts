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

        // passar O Return do service 
        /* const {} =  */await favoritarAnuncioService(userId, idDoAnuncio);
       
        res.status(200).json()
        
    } catch (error) {
      
      
        
        
        return res.status(500).json({mensagem: "Erro no servidor"});
    };
}