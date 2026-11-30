import { Request, Response } from "express";
import {listarAnunciosFavoritadosService} from "../service/carregarFavoritos.service";

interface RequestUserId extends Request<{ id: string }> {
    userId?: string;
};

export async function listarAnunciosFavoritadosController(req: RequestUserId, res: Response) {

    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({mensagem: "Usuario não autenticado"});
    };

    try {

        const {listagemDosFavoritos} = await listarAnunciosFavoritadosService(userId);

        return res.status(200).json({mensagem: "Anuncios carregados com sucesso", listagemDosFavoritos});
        
    } catch (error) {

        if (error instanceof Error && error.message === "VOCE_NAO_TEM_NEM_UM_ANUNCIO_FAVORITADO") {
            return res.status(409).json({
                codigo: "VOCE_NAO_TEM_NEM_UM_ANUNCIO_FAVORITADO",
                mensagem: "Voce nao tem nem um anuncio favoritado"
            });
        };

        return res.status(500).json({mensagem: "Erro no servidor"});
    };

};