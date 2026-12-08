import { Request, Response } from "express";
import { atualizarAnuncioService } from "../service/atualizarAnuncio.service";
import type { DadosAtualizacaoAnuncio } from "../service/atualizarAnuncio.service";

interface RequestUserId extends Request {
    userId?: string;
}

const camposTexto = [
    "tipoDoVeiculo",
    "modelo",
    "combustivel",
    "cambio",
    "cor",
    "estado",
    "placaFinal"
] as const;

const camposNumericos = [
    "valor",
    "quilometragem",
    "anoFabricacao",
    "anoModelo"
] as const;

const camposPermitidos = [
    ...camposTexto,
    ...camposNumericos
];

export async function atualizarAnuncioController(req: RequestUserId, res: Response) {

    try {
        // ID DO ANÚNCIO
        const idRecebido = req.params.id;

        if (typeof idRecebido !== "string" || !idRecebido.trim()) {
            return res.status(400).json({
                codigo: "ID_INVALIDO",
                mensagem: "Informe um ID de anúncio válido."
            });
        };

        const id = idRecebido.trim();
        const userId = req.userId;

        // AUTENTICAÇÃO
        if (!userId) {
            return res.status(401).json({
                codigo: "USUARIO_NAO_AUTENTICADO",
                mensagem: "Usuário não autenticado."
            });
        };

        // VALIDAÇÃO DO BODY
        const body: unknown = req.body;

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return res.status(400).json({
                codigo: "BODY_INVALIDO",
                mensagem: "Envie um objeto JSON com os dados da atualização."
            });
        };

        const entrada = body as Record<string, unknown>;
        const chaves = Object.keys(entrada);

        // CAMPOS NÃO PERMITIDOS
        const campoDesconhecido = chaves.find(
            campo => !camposPermitidos.includes(
                campo as (typeof camposPermitidos)[number]
            )
        );

        if (campoDesconhecido) {
            return res.status(400).json({
                codigo: "CAMPO_NAO_PERMITIDO",
                mensagem: `O campo "${campoDesconhecido}" não pode ser atualizado.`
            });
        };

        // NENHUM DADO ENVIADO
        if (chaves.length === 0) {
            return res.status(400).json({
                codigo: "NENHUM_DADO_ENVIADO",
                mensagem: "Informe ao menos um campo para atualizar."
            });
        };

        const dados: DadosAtualizacaoAnuncio = {};

        // VALIDAÇÃO DOS TEXTOS
        for (const campo of camposTexto) {

            if (Object.prototype.hasOwnProperty.call(entrada, campo)) {
                const valor = entrada[campo];

                if (typeof valor !== "string" || valor.trim().length === 0) {
                    return res.status(400).json({
                        codigo: "TEXTO_INVALIDO",
                        mensagem: `O campo "${campo}" deve ser um texto não vazio.`
                    });
                };

                Object.assign(dados, {
                    [campo]: valor.trim()
                });
            };
        };

        // VALIDAÇÃO DOS NÚMEROS
        for (const campo of camposNumericos) {

            if (Object.prototype.hasOwnProperty.call(entrada, campo)) {
                const valorRecebido = entrada[campo];

                if (typeof valorRecebido !== "number" && typeof valorRecebido !== "string") {
                    return res.status(400).json({
                        codigo: "NUMERO_INVALIDO",
                        mensagem: `O campo "${campo}" deve ser numérico.`
                    });
                };

                if (typeof valorRecebido === "string" && valorRecebido.trim() === "") {
                    return res.status(400).json({
                        codigo: "NUMERO_INVALIDO",
                        mensagem: `O campo "${campo}" não pode ser vazio.`
                    });
                };

                const numero = Number(valorRecebido);

                if (!Number.isFinite(numero)) {
                    return res.status(400).json({
                        codigo: "NUMERO_INVALIDO",
                        mensagem: `O campo "${campo}" deve conter um número válido.`
                    });
                };

                if ((campo === "valor" || campo === "quilometragem") && numero < 0) {
                    return res.status(400).json({
                        codigo: "VALOR_NEGATIVO",
                        mensagem: `O campo "${campo}" não pode ser negativo.`
                    });
                };

                if (campo === "anoFabricacao" || campo === "anoModelo") {
                    if (!Number.isInteger(numero) || numero < 1886 || numero > new Date().getFullYear() + 1) {
                        return res.status(400).json({
                            codigo: "ANO_INVALIDO",
                            mensagem: `O campo "${campo}" contém um ano inválido.`
                        });
                    };
                };

                Object.assign(dados, {
                    [campo]: numero
                });
            };
        };

        if (dados.placaFinal !== undefined && dados.placaFinal.length !== 1) {
            return res.status(400).json({
                codigo: "PLACA_FINAL_INVALIDA",
                mensagem: "Digite apenas um caractere que seja o final da sua placa."
            });
        };

        // VALIDAÇÃO DOS ANOS, QUANDO AMBOS FORAM ENVIADOS
        if (dados.anoFabricacao !== undefined && dados.anoModelo !== undefined && dados.anoModelo < dados.anoFabricacao) {
            return res.status(400).json({
                codigo: "ANO_MODELO_INVALIDO",
                mensagem: "O ano do modelo não pode ser anterior ao ano de fabricação."
            });
        };

        // ATUALIZAÇÃO
        const anuncio = await atualizarAnuncioService(id, userId, dados);

        return res.status(200).json({mensagem: "Anúncio atualizado com sucesso.", anuncio});

    } catch (error) {

        if (error instanceof Error && error.message === "ESSE_ANUNCIO_NAO_EXISTE") {
            return res.status(404).json({
                codigo: "ESSE_ANUNCIO_NAO_EXISTE",
                mensagem: "Anúncio não encontrado."
            });
        };

        console.error("Erro ao atualizar anúncio:", error);

        return res.status(500).json({
            codigo: "ERRO_INTERNO",
            mensagem: "Não foi possível atualizar o anúncio."
        });
    };
};