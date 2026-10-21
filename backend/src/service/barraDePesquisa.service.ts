
import prisma from "../lib/pisma";

export async function barraDePesquisaService(pesquisa: any) {

    // BARRA DE PESQUISA
    const pesquisaFormatada = pesquisa.trim();

    if (!pesquisaFormatada) {
        return [];
    }

    // SEPARANDO OS TERMOS DA PESQUISA
    const termos = pesquisaFormatada
        .split(/\s+/)
        .filter((termo: string) => termo.length > 0);

    // BUSCANDO OS ANUNCIOS
    const anuncios = await prisma.anuncioDosVeiculos.findMany({
        
        where: {
            AND: termos.map((termo: string) => {

                // CONVERTENDO O TERMO EM NUMERO, SE POSSIVEL
                const pesquisaNumerica = Number(termo);

                return {
                    OR: [
                        {
                            estado: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },
                        {
                            modelo: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },
                        {
                            tipoDoVeiculo: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },
                        {
                            cambio: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },
                        {
                            cor: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },
                        {
                            placaFinal: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },
                        {
                            combustivel: {
                                contains: termo,
                                mode: "insensitive"
                            }
                        },

                        // BUSCANDO NOS CAMPOS NUMERICOS
                        ...(termo.trim() !== "" &&
                            Number.isFinite(pesquisaNumerica)
                            ? [
                                { valor: pesquisaNumerica },
                                { quilometragem: pesquisaNumerica },
                                { anoFabricacao: pesquisaNumerica },
                                { anoModelo: pesquisaNumerica }
                            ]
                            : [])
                    ]
                };
            })
        }
    });

    if (anuncios.length === 0) {
        throw new Error("VEICULO_NAO_ENCONTRADO");
    }

    return anuncios;
}
