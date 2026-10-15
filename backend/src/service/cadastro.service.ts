import prisma from "../lib/pisma";
import bcrypt from "bcrypt";

type dadosCadastro = {
    nome: string;
    email: string;
    senha: string;
}

export async function cadastroDeUsuarioService(dados: dadosCadastro) {

    // Buscando o usuairo
    const usuario = await prisma.usuarios.findUnique({
        where:{
            email: dados.email
        }
    });

    // 1 VERIFICAÇÃO (SE O USUARIO JÁ EXISTE NO BANCO)
    if (usuario) {
        throw new Error("EMAIL_JA_CADASTRADO");
    };

    const salt = await bcrypt.genSalt(10);

    const senhaCriptografada = await bcrypt.hash(dados.senha, salt);

    // CRIANDO O USUARIO 
    if (!usuario) {
        const usuarioCriado = await prisma.usuarios.create({
            data: {
                nome: dados.nome,
                email: dados.email,
                senha: senhaCriptografada,
                role: "cliente"
            }
        });
    };

    return {
        mensagem: "Conta cadastrada com sucesso"
    };

};