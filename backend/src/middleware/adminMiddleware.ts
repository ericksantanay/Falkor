import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import prisma from "../lib/pisma";

type Id = {
    id: string
}

export async function verificarRole(req: Request, res: Response, next: NextFunction) {

    const acess_Token_Middleware = req.cookies.acess_Token;

    if (!acess_Token_Middleware) {
        return res.status(401).json({mensagem: "Acesso negado, token não fornecido."});
    };

    try {

        const {id} = jwt.verify(acess_Token_Middleware, process.env.JWT_SECRET ?? "") as Id;

        // BUSCANDO O USUARIO
        const usuario = await prisma.usuarios.findUnique({
            where: {
                id: id
            }
        });

        // VERIFICANDO SE O USUARIO EXISTE
        if (!usuario) {
            return res.status(404).json({mensagem: "Usuario não encontrado"});
        };

        // VERIFICANDO O ROLE
        if (usuario.role !== "admin") {
            return res.status(403).json({mensagem: "Você não é um administrador"});
        };

        next();
        
    } catch (error) {
        return res.status(401).json({ mensagem: 'Token inválido ou expirado' });
    };

};