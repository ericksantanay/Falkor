import prisma from "../lib/pisma";
import jwt from "jsonwebtoken";
import crypto from "crypto";

type DadosToken = {
    id: string;
    jti: string;
    familyId: string;
};

export async function refreshTokenService(tokenRefresh: string) {

    // VERIFICANDO O REFRESH TOKEN
    const refreshTokenVerificado = jwt.verify(tokenRefresh, process.env.REFRESH_SECRET ?? "") as DadosToken;

    if (!refreshTokenVerificado.id || !refreshTokenVerificado.jti || !refreshTokenVerificado.familyId) {
        throw new Error("TOKEN_INVALIDO");
    };

    // GERANDO HASH DO TOKEN RECEBIDO
    const tokenHash = crypto.createHash("sha256").update(tokenRefresh).digest("hex");

    // BUSCANDO A SESSAO NO BANCO
    const sessao = await prisma.refreshTokenSession.findUnique({
        where: {
            jti: refreshTokenVerificado.jti
        }
    });

    if (!sessao || sessao.userId !== refreshTokenVerificado.id || sessao.familyId !== refreshTokenVerificado.familyId || sessao.tokenHash !== tokenHash) {
        throw new Error("TOKEN_INVALIDO");
    };

    // DETECTANDO REUTILIZACAO DE TOKEN
    if (sessao.revokedAt) {

        await prisma.refreshTokenSession.updateMany({
            where: {
                familyId: sessao.familyId,
                revokedAt: null
            },
            data: {
                revokedAt: new Date()
            }
        });

        throw new Error("REFRESH_TOKEN_REUTILIZADO");
    };

    // VERIFICANDO EXPIRACAO DA SESSAO
    if (sessao.expiresAt <= new Date()) {
        throw new Error("TOKEN_EXPIRADO");
    };

    // GERANDO NOVOS IDENTIFICADORES
    const novoJti = crypto.randomUUID();

    const token = jwt.sign({id: refreshTokenVerificado.id}, process.env.JWT_SECRET ?? "", {expiresIn:"10m"});

    const novoRefresh = jwt.sign({id: refreshTokenVerificado.id, jti: novoJti, familyId: sessao.familyId}, process.env.REFRESH_SECRET ?? "", {expiresIn: "7d"});

    const novoTokenHash = crypto.createHash("sha256").update(novoRefresh).digest("hex");

    // ROTACIONANDO OS TOKENS NO BANCO
    const resultado = await prisma.$transaction(async (tx) => {

        const tokenAntigo = await tx.refreshTokenSession.updateMany({
            where: {
                id: sessao.id,
                revokedAt: null
            },
            data: {
                revokedAt: new Date(),
                replacedByJti: novoJti
            }
        });

        if (tokenAntigo.count !== 1) {
            return false;
        };

        await tx.refreshTokenSession.create({
            data: {
                userId: refreshTokenVerificado.id,
                familyId: sessao.familyId,
                jti: novoJti,
                tokenHash: novoTokenHash,
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            }
        });

        return true;
    });

    if (!resultado) {

        await prisma.refreshTokenSession.updateMany({
            where: {
                familyId: sessao.familyId,
                revokedAt: null
            },
            data: {
                revokedAt: new Date()
            }
        });

        throw new Error("REFRESH_TOKEN_REUTILIZADO");
    };

    return {
        token: token,
        refresh: novoRefresh
    };
};
