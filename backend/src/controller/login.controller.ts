import { Request, Response } from "express";
import { loginService } from "../service/login.service";
import { CookieOptions } from "express";

export async function loginController(req: Request, res: Response) {

    const {email, senha} = req.body;

    if (!email || !senha) {
        return res.status(400).json({mensagem: "O email e a senha são obrigatorios"});
    };

    try {

        // PEGANDO TOKEN DO SERVICE
        const {token, refresh, usuario} = await loginService(req.body);
        
        // COOKIES OPTIONS
        const cookieConfigAcesstoken: CookieOptions = {
            httpOnly: true, //JavaScript não pode acessar esse cookie
            secure: false, // Quando for para producao deixar true!
            sameSite: "lax", // Protege contra ataques CSRF
            maxAge: 10 * 60 * 1000 // 10 minutos
        };

        const cookieConfigRefreshToken: CookieOptions = {
            httpOnly: true, //JavaScript não pode acessar esse cookie
            secure: false, // Quando for para producao deixar true!
            sameSite: "lax", // Protege contra ataques CSRF
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
        };

        // CRIANDO TOKENS
        res.cookie("acess_Token", token, cookieConfigAcesstoken);
        
        res.cookie("refresh_Token", refresh, cookieConfigRefreshToken);


        if (usuario.role === "admin") {
            return res.status(201).json({mensagem: "Voce fez login na sua conta administrador"});
        };

        if (usuario.role === "cliente") {
            return res.status(201).json({mensagem: "Login feito com sucesso"});
        };

    } catch (error) {

        // TRATAMENTOS DE ERROS
        if (error instanceof Error && error.message === "USUARIO_OU_SENHA_INVALIDOS") {
            return res.status(401).json({
                codigo: "USUARIO_OU_SENHA_INVALIDOS",
                mensagem: "Usuario ou senha invalidos"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};