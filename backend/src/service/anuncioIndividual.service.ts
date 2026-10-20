import prisma from "../lib/pisma";

export async function anunciosIndividuaisService(usuarioId: string) {

    // LISTAGEM DOS ANUNCIOS QUE O USUARIO FEZ
    const anuncioDoUsuario = await prisma.anuncioDosVeiculos.findMany({
        where: {
            userId: usuarioId
        },

        omit: {
            userId: true
        }
    });

    if (anuncioDoUsuario.length === 0) {
        throw new Error("VOCE_NAO_TEM_NEM_UM_ANUNCIO");
    };

    return anuncioDoUsuario;

};