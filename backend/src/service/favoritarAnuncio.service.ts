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

        await prisma.favoritarAnuncio.delete({

            where: {
                
                userId_anuncioId: {
                    userId: userId,
                    anuncioId: idDoAnuncio
                }
                
            }
        });

        return { mensagem: "Anuncio desfavoritado com sucesso" };
    };

    await prisma.favoritarAnuncio.create({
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

    return { mensagem: "Anuncio favoritado com sucesso" };

};