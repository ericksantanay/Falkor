import { Request, Response } from "express";

export function verificarAdminController(req: Request, res: Response) {

    return res.status(200).json({
        mensagem: "Admin autenticado"
    });

};