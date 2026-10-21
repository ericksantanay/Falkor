import prisma from "../lib/pisma";

export async function deletarAnuncioService(anuncioId: string, userId: string) {
    
    return await prisma.$transaction(async (tx) => {

        // 1. Verifica se o anúncio pertence ao usuário autenticado
        const anuncioUsuario = await tx.anuncioDosVeiculos.findFirst({
            where: {
                id: anuncioId,
                userId: userId
            }
        });

        if (!anuncioUsuario) {
            throw new Error("ANUNCIO_NAO_ENCONTRADO");
        };

        // 2. Remove todos os favoritos desse anúncio
        const favoritosDeletados = await tx.favoritarAnuncio.deleteMany({
            where: {
                anuncioId: anuncioId
            }
        });

        // 3. Remove o anúncio
        const anuncioDeletado = await tx.anuncioDosVeiculos.delete({
            where: {
                id: anuncioId
            }
        });

        return {anuncioDeletado, favoritosDeletados};
    });

};