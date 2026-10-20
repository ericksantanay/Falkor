import { Request, Response } from "express";
import {anunciosPendentesAdminService} from "../service/anunciosPendentesAdmin.service";

export async function anunciosPendentesAdminController(req: Request, res: Response) {

    try {

        const anunciosPendentes = await anunciosPendentesAdminService();

        return res.status(200).json(anunciosPendentes);
        
    } catch (error) {
        
        // TRATAMENTOS DE ERROS
        if(error instanceof Error && error.message === "SEM_ANUNCIOS_PENDENTES") {
            return res.status(404).json({
                codigo: "SEM_ANUNCIOS_PENDENTES",
                mensagem: "Sem anuncios pendentes"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};