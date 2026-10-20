import { Request, Response } from "express";
import  {todosOsAnunciosService} from "../service/todosOsAnuncios.service";

export async function todosOsAnunciosController(req: Request, res: Response) {

    try {

        const anunciosAprovados = await todosOsAnunciosService();

        return res.status(200).json(anunciosAprovados);
        
    } catch (error) {

        // TRATAMENTOS DE ERROS
        if(error instanceof Error && error.message === "NEM_UM_ANUNCIO_FOI_FEITO") {
            return res.status(404).json({
                codigo: "NEM_UM_ANUNCIO_FOI_FEITO",
                mensagem: "Nem um anuncio foi feito"
            });
        };
        
        console.log(error)
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};