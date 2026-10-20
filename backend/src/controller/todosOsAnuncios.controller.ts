import { Request, Response } from "express";
import  {todosOsAnunciosService} from "../service/todosOsAnuncios.service";

export async function todosOsAnunciosController(req: Request, res: Response) {

    try {

        const {anuncios} = await todosOsAnunciosService();

        return res.status(200).json(anuncios);
        
    } catch (error) {
        
        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};