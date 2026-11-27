import { Request, Response } from "express";
import {listarAnunciosFavoritadosService} from "../service/carregarFavoritos.service";

interface RequestUserId extends Request<{ id: string }> {
    userId?: string;
};

export async function listarAnunciosFavoritadosController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autenticado"});
    };

    try {

        await listarAnunciosFavoritadosService(userId);

        return res.status(200).json({mensagem: "Anuncios carregados com sucesso"});
        
    } catch (error) {
      

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};