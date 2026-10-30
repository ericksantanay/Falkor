import { Request, Response } from "express";
import {cadastroDeUsuarioService} from "../service/cadastro.service";


export async function cadastroController(req: Request, res: Response) {

    const {nome, email, senha} = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({mensagem: "Nome, e-mail e senha são obrigatórios."});
    };

    try {

        await cadastroDeUsuarioService(req.body);
        
        return res.status(201).json({mensagem: "Cadastrado com sucesso"});
        
    } catch (error) {

        if (error instanceof Error && error.message === "EMAIL_JA_CADASTRADO") {
            return res.status(409).json({
                codigo: "EMAIL_JA_CADASTRADO",
                mensagem: "Este e-mail já está cadastrado."
            });
        };

         return res.status(500).json({mensagem: "Erro no servidor"});
    };

};