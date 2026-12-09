import prisma from "../lib/pisma";

export async function iniciarConversaService(anuncioId: string, compradorId: string) {

    // 1. Procurar o anúncio
    const anuncio = await prisma.anuncioDosVeiculos.findUnique({
        where: {
            id: anuncioId
        }
    });

    if (!anuncio) {
        throw new Error("ANUNCIO_NAO_ENCONTRADO");
    }

    // 2. Identificar o vendedor
    const vendedorId = anuncio.userId;

    // 3. Impedir que o vendedor converse consigo mesmo
    if (vendedorId === compradorId) {
        throw new Error("VOCE_NAO_PODE_CONVERSAR_COM_SI_MESMO");
    }

    // 4. Verificar se já existe uma conversa
    const conversaExistente = await prisma.conversa.findUnique({
        where: {
            anuncioId_compradorId: {
                anuncioId,
                compradorId
            }
        }
    });

    if (conversaExistente) {
        return conversaExistente;
    }

    // 5. Criar uma nova conversa
    const novaConversa = await prisma.conversa.create({
        data: {
            anuncioId,
            compradorId,
            vendedorId
        }
    });

    return novaConversa;
};


export async function listarConversasService(userId: string) {

    const conversas = await prisma.conversa.findMany({
        where: {
            OR: [
                { compradorId: userId },
                { vendedorId: userId }
            ]
        },
        select: {
            id: true,
            compradorId: true,
            vendedorId: true,
            anuncioId: true,
            createdAt: true,
            updatedAt: true,

            anuncio: {
                select: {
                    id: true,
                    imagem: true,
                    modelo: true,
                    valor: true,
                    estado: true
                }
            },

            comprador: {
                select: {
                    id: true,
                    nome: true
                }
            },

            vendedor: {
                select: {
                    id: true,
                    nome: true
                }
            }
        },
        orderBy: {
            updatedAt: "desc"
        }
    });

    return conversas.map((conversa) => {

        const contato = conversa.compradorId === userId
            ? conversa.vendedor
            : conversa.comprador;

        return {
            ...conversa,
            contato
        };

    });
}


export async function listarMensagensService(conversaId: string, userId: string) {

    // 1. Verificar se a conversa existe e se o usuário participa dela
    const conversa = await prisma.conversa.findFirst({
        where: {
            id: conversaId,
            OR: [
                { compradorId: userId },
                { vendedorId: userId }
            ]
        }
    });

    if (!conversa) {
        throw new Error("CONVERSA_NAO_ENCONTRADA");
    }

    // 2. Buscar as mensagens da conversa
    const mensagens = await prisma.mensagem.findMany({
        where: {
            conversaId
        },
        select: {
            id: true,
            conteudo: true,
            remetenteId: true,
            createdAt: true,
            lida: true
        },
        orderBy: {
            createdAt: "asc"
        }
    });

    return mensagens;
}