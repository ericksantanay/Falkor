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

export async function atualizarAnuncioService(idDoAnuncio: string,userId: string,dados: DadosAtualizacaoAnuncio) {

    // BUSCANDO O ANÚNCIO E VERIFICANDO SE PERTENCE AO USUÁRIO
    const anuncioExistente = await prisma.anuncioDosVeiculos.findFirst({
        where: {
            id: idDoAnuncio,
            userId: userId
        }
    });

    if (!anuncioExistente) {
        throw new Error("ESSE_ANUNCIO_NAO_EXISTE");
    };

    // ==========================================
    // VALIDAÇÃO DE VALOR E QUILOMETRAGEM
    // ==========================================

    const valorFinal = dados.valor ?? anuncioExistente.valor;
    const quilometragemFinal = dados.quilometragem ?? anuncioExistente.quilometragem;

    if (!Number.isInteger(valorFinal) || valorFinal <= 0) {
        throw new Error("COLOQUE_O_VALOR_CORRETO");
    };

    if (!Number.isInteger(quilometragemFinal) || quilometragemFinal < 0) {
        throw new Error("QUILOMETRAGEM_INVALIDA");
    };

    // ==========================================
    // VALIDAÇÃO DOS ANOS
    // ==========================================

    const anoMinimo = 1886;
    const anoAtual = new Date().getFullYear();

    // Considera os dados novos e os antigos
    const anoFabricacaoFinal = dados.anoFabricacao ?? anuncioExistente.anoFabricacao;
    const anoModeloFinal = dados.anoModelo ?? anuncioExistente.anoModelo;

    // ANO DE FABRICAÇÃO
    if (
        !Number.isInteger(anoFabricacaoFinal) ||
        anoFabricacaoFinal < anoMinimo ||
        anoFabricacaoFinal > anoAtual
    ) {
        throw new Error("ANO_DE_FABRICACAO_DO_VEICULO_INVALIDO");
    };

    // ANO DO MODELO
    if (
        !Number.isInteger(anoModeloFinal) ||
        anoModeloFinal < anoMinimo ||
        anoModeloFinal > anoAtual + 1
    ) {
        throw new Error("ANO_DO_MODELO_DO_VEICULO_INVALIDO");
    };

    // ANO DO MODELO NÃO PODE SER MENOR QUE FABRICAÇÃO
    if (anoModeloFinal < anoFabricacaoFinal) {
        throw new Error("ANO_DO_MODELO_MENOR_QUE_FABRICACAO");
    };

    // ANO DO MODELO NÃO PODE SER MAIS DE 1 ANO À FRENTE
    if (anoModeloFinal > anoFabricacaoFinal + 1) {
        throw new Error("ANO_DO_MODELO_MUITO_AVANCADO");
    };

    // ==========================================
    // VALIDAÇÃO DA PLACA
    // ==========================================

    const placaFinal = dados.placaFinal ?? anuncioExistente.placaFinal;

    if (placaFinal.length !== 1) {
        throw new Error("DIGITE_APENAS_1_CARACTER_QUE_SEJA_O_FINAL_DA_SUA_PLACA");
    };

    // ==========================================
    // ATUALIZANDO O ANÚNCIO
    // ==========================================

    const anuncioAtualizado = await prisma.anuncioDosVeiculos.update({
        where: {
            id: idDoAnuncio
        },
        data: dados
    });

    return anuncioAtualizado;
};
