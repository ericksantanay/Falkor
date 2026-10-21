import { Request, Response } from "express";
import {deletarAnuncioService} from "../service/deletarAnuncio.service";

interface RequestUserId extends Request<{ id: string }> {
    userId?: string;
};

export async function deletarAnuncioController(req: RequestUserId, res: Response ) {

    const anuncioId = req.params.id;

    const userId = req.userId;

    // VERIFICAÇÃO SE O USUARIO ESTA AUTENTICADO
    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autenticado"});
    };

    // 2. Valida o formato do ID do MongoDB
    if (!/^[a-fA-F0-9]{24}$/.test(anuncioId)) {
        return res.status(400).json({mensagem: "ID do anúncio inválido"});
    };

    try {

        await deletarAnuncioService(anuncioId, userId);

        return res.status(200).json({mensagem: "Postagem deletada com sucesso"});
        
    } catch (error) {

        // TRATAMENTO DE ERROS
        if (error instanceof Error && error.message === "ANUNCIO_NAO_ENCONTRADO") {
            return res.status(404). json({
                codigo: "ANUNCIO_NAO_ENCONTRADO",
                mensagem: "Anuncio não encontrado"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};