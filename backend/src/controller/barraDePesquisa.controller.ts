import { Request, Response } from "express";
import {barraDePesquisaService} from "../service/barraDePesquisa.service";

export async function barraDePesquisaController (req: Request, res: Response) {

    try {

        const pesquisa = req.query;

        await barraDePesquisaService(pesquisa);
        
    } catch (error) {
      
        return res.status(500).json({mensagem: "Erro no servidor"});
        
    };

};