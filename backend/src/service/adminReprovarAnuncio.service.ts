import prisma from "../lib/pisma";

export async function reprovarAnuncioService(anuncioId: any) {

    // BUSCANDO APENAS O ID DO ANUNCIO
    const bucandoApenasOId = await prisma.anuncioDosVeiculos.findUnique({
        where: {
            id: anuncioId
        }
    });

    // VALIDAÇÃO
    if (!bucandoApenasOId) {
        throw new Error("ESSE_ANUNCIO_NAO_EXISTE");
    };

    // ATUALIZANDO
    const reprovarAnuncioDoUsuario = await prisma.anuncioDosVeiculos.update({
        where: {
            id: bucandoApenasOId.id
        },

        data: {
            status: "reprovado"
        }
    });

    return reprovarAnuncioDoUsuario;

};