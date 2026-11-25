import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

type ID = {
    id: string
}

interface RequestUserId extends Request {
    userId?: string
}

export function verificacaoDoToken(req: RequestUserId, res: Response, next: NextFunction) {

    const acess_Token_Middleware = req.cookies.acess_Token;

    if (!acess_Token_Middleware) {
        return res.status(401).json({mensagem: "Acesso negado, token não fornecido."});
    };

    // Parte do token
    try {
        
        // Valida o token. Se falhar, o código pula direto para o bloco catch. 
        const {id} = jwt.verify(acess_Token_Middleware, process.env.JWT_SECRET ?? "") as ID;

        req.userId = id;

        next();

    } catch (error) {
        console.log(error)
        return res.status(401).json({ mensagem: 'Token inválido ou expirado'}); 
    };


};