import prisma from "../lib/pisma";

export async function todosOsAnunciosService() {
    
    // LISTANDO TODOS OS ANUNCIOS
    const anuncios = await prisma.anuncioDosVeiculos.findMany({
        select:{
            id: true,
            anoFabricacao: true,
            anoModelo: true,
            cambio: true,
            combustivel: true,
            cor: true,
            estado: true,
            imagem: true,
            modelo: true,
            placaFinal: true,
            quilometragem: true,
            tipoDoVeiculo: true,
            status: true,
            valor: true,
            userId: true
        }
    });

    // const anunciosPendentes = anuncios.filter(
    //     item => item.status === "pendente"
    // );

    // if (anunciosPendentes.length === 0) {
    //     throw new Error("NEM_UM_ANUNCIO_FOI_FEITO");
    // };


    const anunciosAprovados = anuncios.filter(
        item => item.status === "aprovado"
    );

    if (anunciosAprovados.length === 0) {
        throw new Error("NEM_UM_ANUNCIO_FOI_FEITO");
    };

    return anunciosAprovados;

};