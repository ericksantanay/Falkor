import prisma from "../lib/pisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

type dadosLoginService = {
    email: string;
    senha: string
};

export async function loginService(dados: dadosLoginService) {

    // BUSCANDO O USUARIO NO BANCO DE DADOS
    const  usuario = await prisma.usuarios.findUnique({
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

    const token = jwt.sign({id: usuario.id}, process.env.JWT_SECRET ?? "", {expiresIn:"10m"});

    const refresh = jwt.sign({id: usuario.id}, process.env.REFRESH_SECRET ?? "", {expiresIn: "7d"});

    return {
        token: token,
        refresh: refresh,
        mensagem: "Login efetuado com sucesso"
    };
};