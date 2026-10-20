import prisma from "../lib/pisma";

export async function aprovarAnuncioService(idDosAnuncios: any) {

    // BUSCANDO O ANUNCIO
    const anuncio = await prisma.anuncioDosVeiculos.findUnique({
        where: {
            id: idDosAnuncios
        }
    });

    if (!anuncio) {
        throw new Error("ESSE_ANUNCIO_NAO_EXISTE");
    };

    const anuncioDosUsuarios = await prisma.anuncioDosVeiculos.update({
        where: {
            id: anuncio.id
        },

        data: {
            status: "aprovado"
        }
    });

    if (anuncioDosUsuarios.status === "aprovado") {
        throw new Error("ESSE_ANUNCIO_JA_ESTA_APROVADO");
    };

    return anuncioDosUsuarios;

};