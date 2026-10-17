import { Request, Response } from "express";
// import Service

interface RequestUserId extends Request {
  userId?: string;
};

export function postagemController(req: RequestUserId, res: Response) {

  const {tipoDoVeiculo, 
    modelo, 
    combustivel, 
    cambio, 
    cor, 
    cidade, 
    status, 
    valor,
    ano, 
    quilometragem} = req.body;
  const userId = req.userId;
  const arquivoImg = req.file

    // 1 VERIFICAÇÃO
    if (!tipoDoVeiculo || 
      !modelo || 
      !combustivel || 
      !cambio || 
      !cor || 
      !cidade || 
      !valor || 
      !ano || 
      !quilometragem ){
        return res.status(400).json({mensagem: "Os campos são obrigatorios para a postagem."});
    };

    // continuar parte da postagem no controller e depois no service


};