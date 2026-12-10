
import prisma from "../lib/pisma";
import { excluirImagemCloudinary } from "./cloudinary.service";

export async function deletarAnuncioService(anuncioId: string, userId: string) {

    const resultado = await prisma.$transaction(async (tx) => {

        // 1. Verifica se o anúncio pertence ao usuário
        const anuncioUsuario = await tx.anuncioDosVeiculos.findFirst({
            where: {
                id: anuncioId,
                userId: userId
            }
        });

        if (!anuncioUsuario) {
            throw new Error("ANUNCIO_NAO_ENCONTRADO");
        };

        // 2. Guarda a URL da imagem
        const imagemAntiga = anuncioUsuario.imagem;

        // 3. Remove os favoritos
        const favoritosDeletados = await tx.favoritarAnuncio.deleteMany({
            where: {
                anuncioId: anuncioId
            }
        });

        // 4. Remove o anúncio
        const anuncioDeletado = await tx.anuncioDosVeiculos.delete({
            where: {
                id: anuncioId
            }
        });

        return {
            anuncioDeletado,
            favoritosDeletados,
            imagemAntiga
        };
    });

    // 5. Extrai o publicId da URL do Cloudinary
    const caminhoImagem = resultado.imagemAntiga.split("/upload/")[1];

    const publicId = caminhoImagem
        .replace(/^v\d+\//, "")
        .replace(/\.[^.]+$/, "");

    // 6. Exclui a imagem do Cloudinary
    try {
        await excluirImagemCloudinary(publicId);
    } catch (error) {
        console.error("Erro ao excluir imagem do Cloudinary:", error);
    };

    return {
        anuncioDeletado: resultado.anuncioDeletado,
        favoritosDeletados: resultado.favoritosDeletados
    };
};
