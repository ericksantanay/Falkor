import prisma from "../lib/pisma";

export async function listagemAnunciosAprovadosService() {

    // BUSCANDO OS ANUNCIOS
    const anuncios = await prisma.anuncioDosVeiculos.findMany({
        select: {
            status: true
        }
    });

    if (anuncios.length === 0) {
        throw new Error("NAO_EXISTE_ANUNCIOS");
    };

    // ==============================================

    // Quantidade de anuncios aprovados
    const anunciosAprovados = anuncios.filter(
        item => item.status === "aprovado"
    );

    const aprovados = anunciosAprovados.length;


    // Quantidade de anuncios reprovados
    const anunciosReprovados = anuncios.filter(
        item => item.status === "reprovado"
    );

    const reprovados = anunciosReprovados.length;

    // Quantidade de anuncios pendentes

    const anunciosPendentes = anuncios.filter(
        item => item.status === "pendente"
    );

    const pendentes = anunciosPendentes.length;

    return {aprovados, reprovados, pendentes};

};