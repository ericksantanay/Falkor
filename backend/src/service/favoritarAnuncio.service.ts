import prisma from "../lib/pisma";

export async function favoritarAnuncioService(userId: string, idDoAnuncio: string) {

    const anuncio = await prisma.anuncioDosVeiculos.findFirst({
        where: {
            id: idDoAnuncio
        }
    });

    if (!anuncio) {
        throw new Error("ESSE_ANUNCIO_NÃO_EXISTE");
    };

    const favoritados = await prisma.favoritarAnuncio.findFirst({
        where: {
            userId: userId,
            anuncioId: idDoAnuncio
        }
    });

    if (favoritados) {
        throw new Error("ESSE_ANUNCIO_JA_ESTA_FAVORITADO");
    };

    const anuncioFavoritado = await prisma.favoritarAnuncio.create({
        data: {
            usuario: {
                connect: {
                    id: userId
                }
            },

            anuncio: {
                connect: {
                    id: idDoAnuncio
                }
            }
        }
    });

    return {anuncioFavoritado};

};