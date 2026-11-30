import { Request, Response } from "express";

export function verificarUsuarioController(req: Request, res: Response) {
    
    return res.status(200).json({
        mensagem: "Usuario autenticado"
    });

};