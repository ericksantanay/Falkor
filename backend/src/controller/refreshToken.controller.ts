import { Request, Response } from "express";
import {refreshTokenService} from "../service/refreshToken.service";
import Router, {CookieOptions}  from "express";

export async function refreshTokenController(req: Request, res: Response) {

    const tokenRefresh = req.cookies?.refresh_Token;

    
    if (!tokenRefresh) {
        return res.status(401).json({mensagem: "Acesso negado. Token não fornecido."});
    };

    try {

        // PEGANDO TOKEN DO SERVICE
        const {token} = await refreshTokenService(tokenRefresh);

        // Configuração do cookies
        const cookieConfigRefresh: CookieOptions = {
            httpOnly: true, //JavaScript não pode acessar esse cookie
            secure: false, // Quando for para producao deixar true!
            sameSite: "lax", // Protege contra ataques CSRF
            maxAge: 10 * 60 * 1000 // 10 minutos
        };

        

        res.cookie("acess_Token", token, cookieConfigRefresh);


        return res.status(201).json({mensagem: "Token de acesso renovado com sucesso."})
        
    } catch (error) {
        return res.status(401).json({ error: 'Token inválido ou expirado' });
    };

};