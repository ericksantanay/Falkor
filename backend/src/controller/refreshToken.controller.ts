
import { Request, Response } from "express";
import { refreshTokenService } from "../service/refreshToken.service";
import { CookieOptions } from "express";

export async function refreshTokenController(req: Request, res: Response) {

    const tokenRefresh = req.cookies?.refresh_Token;

    if (!tokenRefresh) {
        return res.status(401).json({
            mensagem: "Acesso negado. Token não fornecido."
        });
    }

    try {

        const token = await refreshTokenService(tokenRefresh);

        const cookieConfigAcesstoken: CookieOptions = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 10 * 60 * 1000
        };

        res.cookie("acess_Token", token, cookieConfigAcesstoken);

        return res.status(200).json({
            mensagem: "Access token renovado com sucesso."
        });

    } catch (error) {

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
            mensagem: "Refresh token inválido ou expirado."
        });
    }
}
