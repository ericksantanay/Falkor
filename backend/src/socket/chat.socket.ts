import jwt, { JwtPayload } from "jsonwebtoken";
import { Server } from "socket.io";

interface TokenPayload extends JwtPayload {
    id?: string;
}

export function configurarChatSocket(io: Server) {

    // Autenticação da conexão Socket.IO
    io.use((socket, next) => {

        try {

            const cookieHeader = socket.handshake.headers.cookie;

            if (!cookieHeader) {
                return next(new Error("ACESSO_NEGADO"));
            }

            // Procurar o cookie acess_Token
            const cookieToken = cookieHeader
                .split(";")
                .map(cookie => cookie.trim())
                .find(cookie => cookie.startsWith("acess_Token="));


            if (!cookieToken) {
                return next(new Error("TOKEN_NAO_FORNECIDO"));
            };

            const token = decodeURIComponent(
                cookieToken.substring("acess_Token=".length)
            );

            const secret = process.env.JWT_SECRET;

            if (!secret) {
                return next(new Error("JWT_SECRET_NAO_CONFIGURADO"));
            }

            // Validar JWT
            const payload = jwt.verify(token, secret) as TokenPayload;

            if (typeof payload.id !== "string") {
                return next(new Error("TOKEN_INVALIDO"));
            }

            // Guardar o ID do usuário na conexão
            socket.data.userId = payload.id;

            next();

        } catch (error) {

            return next(new Error("TOKEN_INVALIDO_OU_EXPIRADO"));

        };

    });

    // Conexão autorizada
    io.on("connection", (socket) => {

        console.log("Usuário conectado ao chat:", socket.data.userId);

        socket.on("disconnect", () => {
            console.log("Usuário desconectado:", socket.data.userId);
        });

    });

}
