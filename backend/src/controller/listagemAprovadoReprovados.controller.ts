import { Request, Response } from "express";
import {listagemAnunciosAprovadosService} from "../service/listagemAprovadoReprovados.service";

export async function listagemAnunciosAprovadosController(req: Request, res: Response) {

    try {
        const {aprovados, reprovados ,pendentes} = await listagemAnunciosAprovadosService();
        
        return res.status(200).json({aprovados, reprovados, pendentes});

    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "NAO_EXISTE_ANUNCIOS") {
            return res.status(404).json({
                codigo: "NAO_EXISTE_ANUNCIOS",
                mensagem: "Não existe anuncios"
            });
        };

      return res.status(500).json({mensagem: "Erro no servidor"});  
    };

};