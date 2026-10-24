import { Request, Response } from "express";
import {barraDePesquisaService} from "../service/barraDePesquisa.service";

export async function barraDePesquisaController (req: Request, res: Response) {

    try {

        const pesquisa = req.query.pesquisa;

        if (typeof pesquisa !== "string") {
            return res.status(400).json({mensagem: "Informe uma pesquisa válida"});
        }

        const resultado = await barraDePesquisaService(pesquisa);

        return res.status(200).json(resultado);
        
    } catch (error) {

        // TRATAMENTO DE ERRO
        if (error instanceof Error && error.message === "VEICULO_NAO_ENCONTRADO") {
            return res.status(404).json({
                codigo: "VEICULO_NAO_ENCONTRADO",
                mensagem: "Veiculo não encontrado"
            });
        };
      
        console.log(error)
        return res.status(500).json({mensagem: "Erro no servidor"});
        
    };

};