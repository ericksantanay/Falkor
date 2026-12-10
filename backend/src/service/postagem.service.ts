import prisma from "../lib/pisma";
import { enviarImagemCloudinary, excluirImagemCloudinary } from "./cloudinary.service";

export async function postagemService(tipoDoVeiculo: string, modelo: string, combustivel: string, cambio: string, cor: string, estado: string, valor: number, quilometragem: number, placaFinal:string, anoFabricacao: number, anoModelo: number, arquivoImg: Express.Multer.File, userId: any) {

    // BUSCANDO O USUARIO
    const usuario = await prisma.usuarios.findUnique({
        where: {
            id: userId
        }
    });

    // VERIFICANDO SE O USUARIO EXISTE
    if(!usuario) {
        throw new Error("USUARIO_NÃO_EXISTE");
    };

    // TRANSFORMANDO OS VALORES
    const valorEmNumber = Number(valor);
    const anoFabricacaoEmNumber = Number(anoFabricacao);
    const anoModeloEmNumber = Number(anoModelo);
    const quilometragemEmNumber = Number(quilometragem);

    // ###################################################

    // VALIDAÇÃO DE VALOR E QUILOMETRAGEM
    if (isNaN(valorEmNumber) || valorEmNumber <= 0) {
        throw new Error("COLOQUE_O_VALOR_CORRETO");
    };

    if (isNaN(quilometragemEmNumber) || quilometragemEmNumber < 0) {
        throw new Error("QUILOMETRAGEM_INVALIDA");
    };

    // ===================================================
    // VALIDAÇÕES DE ANO (FABRICAÇÃO E MODELO)
    // ===================================================
    const anoMinimo: number = 1886;
    const anoAtual = new Date().getFullYear(); // Captura dinamicamente (2026)

    // 1. Validações do Ano de Fabricação
    if (isNaN(anoFabricacaoEmNumber) || anoFabricacaoEmNumber < anoMinimo || anoFabricacaoEmNumber > anoAtual) {
        throw new Error("ANO_DE_FABRICACAO_DO_VEICULO_INVALIDO");
    };

    // 2. Validações do Ano do Modelo
    if (isNaN(anoModeloEmNumber) || anoModeloEmNumber < anoMinimo || anoModeloEmNumber > (anoAtual + 1)) {
        throw new Error("ANO_DO_MODELO_DO_VEICULO_INVALIDO");
    };

    // 3. Validação da relação comercial entre os dois anos
    if (anoModeloEmNumber < anoFabricacaoEmNumber) {
        throw new Error("ANO_DO_MODELO_MENOR_QUE_FABRICACAO");
    };

    if (anoModeloEmNumber > (anoFabricacaoEmNumber + 1)) {
        throw new Error("ANO_DO_MODELO_MUITO_AVANCADO");
    };

    // ===================================================

    // FAZENDO VERIFICAÇÃO PARA POR APENAS 1 CARACTER NA PLACA FINAL
    if (placaFinal.length > 1) {
        throw new Error("DIGITE_APENAS_1_CARACTER_QUE_SEJA_O_FINAL_DA_SUA_PLACA");
    };

    // BUSCANDO OS ANUNCIOS
    const anuncioBuscado = await prisma.anuncioDosVeiculos.findFirst({
        where: {
            tipoDoVeiculo: tipoDoVeiculo,
            modelo: modelo,
            combustivel: combustivel,
            cambio: cambio,
            cor: cor,
            estado: estado,
            valor: valorEmNumber,
            quilometragem: quilometragemEmNumber,
            anoFabricacao: anoFabricacaoEmNumber,
            anoModelo: anoModeloEmNumber,
            placaFinal: placaFinal,
            userId: usuario.id            
        } as any
    });

    if (anuncioBuscado) {
        throw new Error("ESSE_ANUNCIO_JA_EXISTE");
    };

    
    // ENVIANDO IMAGEM PARA O CLOUDINARY
    const imagemCloudinary = await enviarImagemCloudinary(arquivoImg.buffer);

    try {

        // CRIANDO O ANUNCIO
        const anuncioDoVeiculo = await prisma.anuncioDosVeiculos.create({
            data: {
                tipoDoVeiculo: tipoDoVeiculo,
                modelo: modelo,
                combustivel: combustivel,
                cambio: cambio,
                cor: cor,
                estado: estado,
                status: "pendente",
                valor: valorEmNumber,
                quilometragem: quilometragemEmNumber,
                anoFabricacao: anoFabricacaoEmNumber,
                anoModelo: anoModeloEmNumber,
                placaFinal: placaFinal,
                imagem: imagemCloudinary.url,
                userId: usuario.id
            } as any
        });

        return {
            anuncioDoVeiculo
        };

    } catch (error) {

        // SE FALHAR AO SALVAR NO BANCO, REMOVE A IMAGEM DO CLOUDINARY
        await excluirImagemCloudinary(imagemCloudinary.publicId);

        throw error;
    }


};
