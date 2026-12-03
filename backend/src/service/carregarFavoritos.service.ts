import prisma from "../lib/pisma";

export async function listarAnunciosFavoritadosService(userId: string) {

    const listagemDosFavoritos = await prisma.favoritarAnuncio.findMany({
        where: {
            userId: userId,
        },
        select: {
            anuncio: true,
        },
    });

    if (listagemDosFavoritos.length === 0) {
        throw new Error("VOCE_NAO_TEM_NEM_UM_ANUNCIO_FAVORITADO");
    };

    const result = listagemDosFavoritos.map((item) => item.anuncio);

    return {result};

};