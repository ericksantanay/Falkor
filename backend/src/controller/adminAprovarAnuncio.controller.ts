import { Request, Response } from "express";
import {aprovarAnuncioService} from "../service/adminAprovarAnuncio.service";

export async function aprovarAnuncioController(req: Request, res: Response) {

    const idDosAnuncios = req.params.id;

    if (!idDosAnuncios) {
        return res.status(404).json({mensagem: "Anuncio não encontrado"});
    };

    try {
        
        const aprovarAnuncio = await aprovarAnuncioService(idDosAnuncios);

        return res.status(200).json(aprovarAnuncio)

    } catch (error) {
      
        
        // TRATAMENTOS DE ERROS
        if(error instanceof Error && error.message === "ESSE_ANUNCIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "ESSE_ANUNCIO_NAO_EXISTE",
                mensagem: "Esse anuncio não existe"
            });
        };

        if(error instanceof Error && error.message === "ESSE_ANUNCIO_JA_ESTA_APROVADO") {
            return res.status(404).json({
                codigo: "ESSE_ANUNCIO_JA_ESTA_APROVADO",
                mensagem: "Esse anuncio já esta aprovado"
            });
        };

        console.log("ERRO QUE TEM:", error);

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};