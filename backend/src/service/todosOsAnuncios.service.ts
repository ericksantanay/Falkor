import prisma from "../lib/pisma";

export async function todosOsAnunciosService() {

    // BUSCANDO OS ANUNCIOS
    const anuncios = await prisma.anuncioDosVeiculos.findMany();

    return {
        anuncios
    } 


};