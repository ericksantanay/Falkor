import { Request, Response } from "express";
import { refreshTokenService } from "../service/refreshToken.service";
import { CookieOptions } from "express";

export async function refreshTokenController(req: Request, res: Response) {

    const tokenRefresh = req.cookies?.refresh_Token;

    if (!tokenRefresh) {
        return res.status(401).json({mensagem: "Acesso negado. Token não fornecido."});
    };

    try {

        // PEGANDO TOKENS DO SERVICE
        const {token, refresh} = await refreshTokenService(tokenRefresh);

        // CONFIGURAÇÃO DOS COOKIES
        const cookieConfigAcesstoken: CookieOptions = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 10 * 60 * 1000
        };

        const cookieConfigRefreshToken: CookieOptions = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        };

        // ATUALIZANDO OS COOKIES
        res.cookie("acess_Token", token, cookieConfigAcesstoken);

        res.cookie("refresh_Token", refresh, cookieConfigRefreshToken);

        return res.status(200).json({mensagem: "Tokens renovados com sucesso."});

    } catch (error) {

        if (error instanceof Error && error.message === "REFRESH_TOKEN_REUTILIZADO") {

            res.clearCookie("acess_Token", {
                httpOnly: true,
                secure: false,
                sameSite: "lax"
            });

            res.clearCookie("refresh_Token", {
                httpOnly: true,
                secure: false,
                sameSite: "lax"
            });

            return res.status(401).json({
                codigo: "REFRESH_TOKEN_REUTILIZADO",
                mensagem: "Sessão revogada. Faça login novamente."
            });
        };

        if (error instanceof Error && (
                error.message === "TOKEN_INVALIDO" ||
                error.message === "TOKEN_EXPIRADO" ||
                error.name === "TokenExpiredError" ||
                error.name === "JsonWebTokenError"
            )) {

            res.clearCookie("acess_Token", {
                httpOnly: true,
                secure: false,
                sameSite: "lax"
            });

            res.clearCookie("refresh_Token", {
                httpOnly: true,
                secure: false,
                sameSite: "lax"
            });

            return res.status(401).json({
                mensagem: "Refresh Token inválido ou expirado."
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};
