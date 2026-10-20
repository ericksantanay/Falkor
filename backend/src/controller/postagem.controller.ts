import { Request, Response } from "express";
import {postagemService} from "../service/postagem.service";
import fs from "fs/promises";

interface RequestUserId extends Request {
  userId?: string;
};

export async function postagemController(req: RequestUserId, res: Response) {

  try {
    const {tipoDoVeiculo, 
    modelo, 
    combustivel, 
    cambio, 
    cor, 
    estado, 
    valor,
    quilometragem,
    placaFinal,
    anoFabricacao,
    anoModelo  
  } = req.body;

    const userId = req.userId;

    const arquivoImg = req.file

      // 1 VERIFICAÇÃO
      if (!tipoDoVeiculo || 
        !modelo || 
        !combustivel || 
        !cambio || 
        !cor || 
        !estado || 
        !valor ||  
        !quilometragem ||
        !placaFinal ||
        !anoFabricacao ||
        !anoModelo
      ){
          return res.status(400).json({mensagem: "Os campos são obrigatorios para a postagem."});
      };

      // 2 VERIFICAÇÃO
      if (!userId) {
          return res.status(401).json({mensagem: "Usuario não autenticado."});
      };

      // 3 VERIFICAÇÃO
      if (!arquivoImg) {
          return res.status(404).json({mensagem: "Adicione uma foto"});
      };

      const anuncioController = await postagemService(tipoDoVeiculo, modelo, combustivel, cambio, cor, estado, valor, quilometragem, placaFinal, anoFabricacao, anoModelo, arquivoImg, userId);

      return res.status(201).json({mensagem: "Anuncio postado com sucesso. Aguade a analise."});
  } catch (error) {

    if (req.file) {
        try {
            await fs.unlink(req.file.path);
        } catch (erroArquivo) {
            console.error("Erro ao remover a imagem:", erroArquivo);
        };
    };

    // TRATAMENTOS DE ERROS
    if(error instanceof Error && error.message === "USUARIO_NÃO_EXISTE") {
      return res.status(404).json({
        codigo: "USUARIO_NÃO_EXISTE",
        mensagem: "Usuario não existe"
      });
    };

    if(error instanceof Error && error.message === "COLOQUE_O_VALOR_CORRETO") {
      return res.status(400).json({
        codigo: "COLOQUE_O_VALOR_CORRETO",
        mensagem: "Coloque o valor correto"
      });
    };


    if(error instanceof Error && error.message === "QUILOMETRAGEM_INVALIDA") {
      return res.status(400).json({
        codigo: "QUILOMETRAGEM_INVALIDA",
        mensagem: "Quilometragem Invalida"
      });
    };


    if(error instanceof Error && error.message === "ANO_DE_FABRICACAO_DO_VEICULO_INVALIDO") {
      return res.status(400).json({
        codigo: "ANO_DE_FABRICACAO_DO_VEICULO_INVALIDO",
        mensagem: "Ano de fabricação do veiculo invalido"
      });
    };


    if(error instanceof Error && error.message === "ANO_DO_MODELO_DO_VEICULO_INVALIDO") {
      return res.status(400).json({
        codigo: "ANO_DO_MODELO_DO_VEICULO_INVALIDO",
        mensagem: "Ano do modelo do veiculo invalido"
      });
    };


    if(error instanceof Error && error.message === "ANO_DO_MODELO_MENOR_QUE_FABRICACAO") {
      return res.status(400).json({
        codigo: "ANO_DO_MODELO_MENOR_QUE_FABRICACAO",
        mensagem: "Ano do modelo menor que fabricação"
      });
    };


    if(error instanceof Error && error.message === "ANO_DO_MODELO_MUITO_AVANCADO") {
      return res.status(400).json({
        codigo: "ANO_DO_MODELO_MUITO_AVANCADO",
        mensagem: "Ano do modelo muito avançado"
      });
    };


    if(error instanceof Error && error.message === "DIGITE_APENAS_1_CARACTER_QUE_SEJA_O_FINAL_DA_SUA_PLACA") {
      return res.status(400).json({
        codigo: "DIGITE_APENAS_1_CARACTER_QUE_SEJA_O_FINAL_DA_SUA_PLACA",
        mensagem: "Digite apenas um caracter que seja o final da sua placa"
      });
    };


    if(error instanceof Error && error.message === "ESSE_ANUNCIO_JA_EXISTE") {
      return res.status(409).json({
        codigo: "ESSE_ANUNCIO_JA_EXISTE",
        mensagem: "Esse anuncio já existe"
      });
    };

    return res.status(500).json({mensagem: "Erro no servidor"});

  };

};