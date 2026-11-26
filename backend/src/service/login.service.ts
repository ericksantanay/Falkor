import prisma from "../lib/pisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

type dadosLoginService = {
    email: string;
    senha: string
};

export async function loginService(dados: dadosLoginService) {

    // BUSCANDO O USUARIO NO BANCO DE DADOS
    const usuario = await prisma.usuarios.findUnique({
        where: {
            email: dados.email
        }
    });

    // VERIFICANDO SE O USUARIO EXISTE
    if (!usuario) {
        throw new Error("USUARIO_OU_SENHA_INVALIDOS");
    };

    // COMPARANDO A SENHA
    const senhaComparada = await bcrypt.compare(dados.senha, usuario.senha);

    // RETORNANDO CASO A SENHA SEJA INVALIDA
    if (!senhaComparada) {
        throw new Error("USUARIO_OU_SENHA_INVALIDOS");
    };

    const familyId = crypto.randomUUID();
    const jti = crypto.randomUUID();

    const token = jwt.sign({id: usuario.id}, process.env.JWT_SECRET ?? "", {expiresIn:"15s"});

    const refresh = jwt.sign({id: usuario.id, jti: jti, familyId: familyId}, process.env.REFRESH_SECRET ?? "", {expiresIn: "7d"});

    const tokenHash = crypto.createHash("sha256").update(refresh).digest("hex");

    await prisma.refreshTokenSession.create({
        data: {
            userId: usuario.id,
            familyId: familyId,
            jti: jti,
            tokenHash: tokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
    });

    return {
        token: token,
        refresh: refresh,
        usuario: usuario
    };
};
