
import prisma from "../lib/pisma";
import jwt from "jsonwebtoken";
import crypto from "crypto";

type DadosToken = {
    id: string;
    jti: string;
    familyId: string;
};

export async function refreshTokenService(tokenRefresh: string) {

    const dados = jwt.verify(
        tokenRefresh,
        process.env.REFRESH_SECRET ?? ""
    ) as DadosToken;

    if (!dados.id || !dados.jti || !dados.familyId) {
        throw new Error("TOKEN_INVALIDO");
    }

    const tokenHash = crypto
        .createHash("sha256")
        .update(tokenRefresh)
        .digest("hex");

    const sessao = await prisma.refreshTokenSession.findUnique({
        where: {
            jti: dados.jti
        }
    });

    if (
        !sessao ||
        sessao.userId !== dados.id ||
        sessao.familyId !== dados.familyId ||
        sessao.tokenHash !== tokenHash
    ) {
        throw new Error("TOKEN_INVALIDO");
    }

    if (sessao.revokedAt) {
        throw new Error("TOKEN_INVALIDO");
    }

    if (sessao.expiresAt <= new Date()) {
        throw new Error("TOKEN_EXPIRADO");
    }

    const novoAccessToken = jwt.sign(
        { id: dados.id },
        process.env.JWT_SECRET ?? "",
        { expiresIn: "10m" }
    );

    return novoAccessToken;
}
