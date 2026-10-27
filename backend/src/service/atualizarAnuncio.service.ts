
import prisma from "../lib/pisma";

export interface DadosAtualizacaoAnuncio {
    tipoDoVeiculo?: string;
    modelo?: string;
    combustivel?: string;
    cambio?: string;
    cor?: string;
    estado?: string;
    valor?: number;
    quilometragem?: number;
    placaFinal?: string;
    anoFabricacao?: number;
    anoModelo?: number;
}

export async function atualizarAnuncioService(idDoAnuncio: string, userId: string, dados: DadosAtualizacaoAnuncio) {
    
    // ATUALIZA SOMENTE SE O ANÚNCIO PERTENCER AO USUÁRIO
    const resultado = await prisma.anuncioDosVeiculos.updateMany({
        where: {
            id: idDoAnuncio,
            userId: userId
        },
        data: dados
    });

    // NENHUM REGISTRO FOI ATUALIZADO
    if (resultado.count === 0) {
        throw new Error("ESSE_ANUNCIO_NAO_EXISTE");
    }

    // BUSCA O ANÚNCIO ATUALIZADO
    const anuncioAtualizado = await prisma.anuncioDosVeiculos.findFirst({
        where: {
            id: idDoAnuncio,
            userId: userId
        }
    });

    if (!anuncioAtualizado) {
        throw new Error("ESSE_ANUNCIO_NAO_EXISTE");
    }

    return anuncioAtualizado;
}
