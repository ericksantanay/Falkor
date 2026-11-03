"use strict";
function obterDadosProntosParaOPrisma() {
    const inputQuilometragem = document.getElementById("quilometragem");
    const inputAnoModelo = document.getElementById("anoModelo");
    const inputAnoFabricacao = document.getElementById("anoFabricacao");
    const inputValor = document.getElementById("valor");
    // Como o input é 'number', o valueAsNumber lê o valor como um número puro direto do HTML
    const valorFloat = inputValor.valueAsNumber || 0; // Exemplo: 1200.50
    return {
        quilometragem: parseInt(inputQuilometragem.value, 10) || 0,
        anoModelo: parseInt(inputAnoModelo.value, 10) || 0,
        anoFabricacao: parseInt(inputAnoFabricacao.value, 10) || 0,
        // Converte o decimal para o número Inteiro exigido pelo Prisma (multiplicando por 100)
        // Exemplo: 1200.50 vira o inteiro 120050 com segurança contra erros de arredondamento
        valor: Math.round(valorFloat * 100)
    };
}
