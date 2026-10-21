import prisma from "../lib/pisma";

export async function reprovarAnuncioService (anuncioId: string) {


    // BUSCANDO APENAS O ID DO ANUNCIO
    const anuncio = await prisma.anuncioDosVeiculos.findUnique({
        where: {
            id: anuncioId
        }
    });

    // VALIDAÇÃO
    if (!anuncio) {
        throw new Error("ESSE_ANUNCIO_NAO_EXISTE");
    };

    // ATUALIZANDO
    const reprovarAnuncioDoUsuario = await prisma.anuncioDosVeiculos.update({
        where: {
            id: anuncio.id
        },

        data: {
            status: "reprovado"
        }
    });

    if (reprovarAnuncioDoUsuario.status === "reprovado") {
        throw new Error("ESSE_ANUNCIO_JA_ESTA_REPROVADO");
    };

    return reprovarAnuncioDoUsuario;

};