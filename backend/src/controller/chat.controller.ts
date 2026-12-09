import { Request, Response } from "express";
import { iniciarConversaService } from "../service/chat.service";
import { listarConversasService } from "../service/chat.service";
import { listarMensagensService } from "../service/chat.service";

interface RequestUserId extends Request {
    userId?: string;
}

export async function iniciarConversaController(req: RequestUserId, res: Response) {

    try {

        const anuncioId = req.params.anuncioId as string;
        const compradorId = req.userId as string;

        if (!anuncioId) {
            return res.status(400).json({
                codigo: "ID_DO_ANUNCIO_NAO_INFORMADO"
            });
        }

        if (!compradorId) {
            return res.status(401).json({
                codigo: "USUARIO_NAO_AUTENTICADO"
            });
        }

        const conversa = await iniciarConversaService(anuncioId, compradorId);

        return res.status(200).json({
            mensagem: "Conversa iniciada com sucesso",
            conversa
        });

    } catch (error) {

        if (error instanceof Error) {

            if (error.message === "ANUNCIO_NAO_ENCONTRADO") {
                return res.status(404).json({
                    codigo: error.message
                });
            }

            if (error.message === "VOCE_NAO_PODE_CONVERSAR_COM_SI_MESMO") {
                return res.status(400).json({
                    codigo: error.message
                });
            }

        }

        return res.status(500).json({
            codigo: "ERRO_INTERNO_DO_SERVIDOR"
        });
    }
};


// ===================================
export async function listarConversasController(req: RequestUserId, res: Response) {

    try {

        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                codigo: "USUARIO_NAO_AUTENTICADO"
            });
        }

        const conversas = await listarConversasService(userId);

        return res.status(200).json({
            conversas
        });

    } catch (error) {

        console.error("Erro ao listar conversas:", error);

        return res.status(500).json({
            codigo: "ERRO_INTERNO_DO_SERVIDOR"
        });
    };
};


export async function listarMensagensController(req: RequestUserId, res: Response) {

    try {

        const conversaId = req.params.conversaId as string;
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                codigo: "USUARIO_NAO_AUTENTICADO"
            });
        }

        if (!conversaId) {
            return res.status(400).json({
                codigo: "ID_DA_CONVERSA_NAO_INFORMADO"
            });
        }

        const mensagens = await listarMensagensService(conversaId, userId);

        return res.status(200).json({
            mensagens
        });

    } catch (error) {

        if (error instanceof Error) {

            if (error.message === "CONVERSA_NAO_ENCONTRADA") {
                return res.status(404).json({
                    codigo: error.message
                });
            }

        }

        console.error("Erro ao listar mensagens:", error);

        return res.status(500).json({
            codigo: "ERRO_INTERNO_DO_SERVIDOR"
        });
    };
};