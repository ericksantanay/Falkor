
import jwt, { JwtPayload } from "jsonwebtoken";
import { Server } from "socket.io";
import prisma from "../lib/pisma";

interface TokenPayload extends JwtPayload {
    id?: string;
}

export function configurarChatSocket(io: Server) {

    // AUTENTICAÇÃO DA CONEXÃO SOCKET.IO
    io.use((socket, next) => {

        try {

            const cookieHeader = socket.handshake.headers.cookie;

            if (!cookieHeader) {
                return next(new Error("ACESSO_NEGADO"));
            }

            const cookieToken = cookieHeader
                .split(";")
                .map(cookie => cookie.trim())
                .find(cookie => cookie.startsWith("acess_Token="));

            if (!cookieToken) {
                return next(new Error("TOKEN_NAO_FORNECIDO"));
            }

            const token = decodeURIComponent(
                cookieToken.substring("acess_Token=".length)
            );

            const secret = process.env.JWT_SECRET;

            if (!secret) {
                return next(new Error("JWT_SECRET_NAO_CONFIGURADO"));
            }

            const payload = jwt.verify(token, secret) as TokenPayload;

            if (typeof payload.id !== "string") {
                return next(new Error("TOKEN_INVALIDO"));
            }

            socket.data.userId = payload.id;

            next();

        } catch (error) {

            return next(new Error("TOKEN_INVALIDO_OU_EXPIRADO"));

        }

    });

    // CONEXÃO AUTORIZADA
    io.on("connection", (socket) => {

        console.log("Usuário conectado ao chat:", socket.data.userId);

        // ======================================
        // ENTRAR EM UMA CONVERSA
        // ======================================

        socket.on("entrarConversa", async (conversaId: string) => {

            try {

                const userId = socket.data.userId;

                if (typeof conversaId !== "string" || !conversaId.trim()) {
                    return socket.emit("erroChat", {
                        codigo: "ID_DA_CONVERSA_INVALIDO"
                    });
                }

                // VERIFICAR SE O USUÁRIO PARTICIPA DA CONVERSA
                const conversa = await prisma.conversa.findFirst({
                    where: {
                        id: conversaId,
                        OR: [
                            { compradorId: userId },
                            { vendedorId: userId }
                        ]
                    }
                });

                if (!conversa) {
                    return socket.emit("erroChat", {
                        codigo: "VOCE_NAO_PARTICIPA_DESSA_CONVERSA"
                    });
                }

                // SAIR DE OUTRA SALA DE CONVERSA
                for (const sala of socket.rooms) {
                    if (sala.startsWith("conversa:")) {
                        await socket.leave(sala);
                    }
                }

                // ENTRAR NA SALA AUTORIZADA
                const nomeDaSala = `conversa:${conversaId}`;

                await socket.join(nomeDaSala);

                console.log(
                    `Usuário ${userId} entrou na sala ${nomeDaSala}`
                );

                socket.emit("entrouConversa", {
                    conversaId
                });

            } catch (error) {

                console.error("Erro ao entrar na conversa:", error);

                socket.emit("erroChat", {
                    codigo: "ERRO_AO_ENTRAR_NA_CONVERSA"
                });

            }

        });

        // ======================================
        // ENVIAR MENSAGEM
        // ======================================

        socket.on("enviarMensagem", async (dados: {
            conversaId: string;
            conteudo: string;
        }) => {

            try {

                const userId = socket.data.userId;

                const conversaId = dados?.conversaId;
                const conteudo = dados?.conteudo?.trim();

                if (
                    typeof conversaId !== "string" ||
                    !conversaId.trim() ||
                    typeof conteudo !== "string" ||
                    !conteudo
                ) {
                    return socket.emit("erroChat", {
                        codigo: "MENSAGEM_INVALIDA"
                    });
                }

                // VERIFICAR SE O USUÁRIO ENTROU NA SALA
                const nomeDaSala = `conversa:${conversaId}`;

                if (!socket.rooms.has(nomeDaSala)) {
                    return socket.emit("erroChat", {
                        codigo: "VOCE_NAO_ENTROU_NESSA_CONVERSA"
                    });
                }

                // VERIFICAR SE O USUÁRIO PARTICIPA DA CONVERSA
                const conversa = await prisma.conversa.findFirst({
                    where: {
                        id: conversaId,
                        OR: [
                            { compradorId: userId },
                            { vendedorId: userId }
                        ]
                    }
                });

                if (!conversa) {
                    return socket.emit("erroChat", {
                        codigo: "VOCE_NAO_PARTICIPA_DESSA_CONVERSA"
                    });
                }

                // SALVAR MENSAGEM NO BANCO
                const mensagem = await prisma.mensagem.create({
                    data: {
                        conversaId,
                        remetenteId: userId,
                        conteudo
                    },
                    select: {
                        id: true,
                        conversaId: true,
                        remetenteId: true,
                        conteudo: true,
                        createdAt: true,
                        lida: true
                    }
                });

                // ATUALIZAR DATA DA CONVERSA
                await prisma.conversa.update({
                    where: {
                        id: conversaId
                    },
                    data: {
                        updatedAt: new Date()
                    }
                });

                // ENVIAR MENSAGEM PARA OS PARTICIPANTES
                io.to(nomeDaSala).emit("novaMensagem", mensagem);

            } catch (error) {

                console.error("Erro ao enviar mensagem:", error);

                socket.emit("erroChat", {
                    codigo: "ERRO_AO_ENVIAR_MENSAGEM"
                });

            }

        });

        // ======================================
        // SAIR DE UMA CONVERSA
        // ======================================

        socket.on("sairConversa", async (conversaId: string) => {

            if (typeof conversaId !== "string") return;

            await socket.leave(`conversa:${conversaId}`);

        });

        // ======================================
        // DESCONECTAR
        // ======================================

        socket.on("disconnect", () => {

            console.log("Usuário desconectado:", socket.data.userId);

        });

    });

}