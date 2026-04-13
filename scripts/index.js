function calcular() {
    // Captura dos valores (com fallback para 0 se estiver vazio)
    const preco = parseFloat(document.getElementById('preco').value) || 0;
    const desconto = parseFloat(document.getElementById('desconto').value) || 0;
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value) || 0;

    // Cálculo da taxa baseada no preço bruto
    const valorTaxa = preco * (taxaPorcentagem / 100);
    
    // Regra de negócio: (preço - desconto) - valorTaxa
    const lucroBruto = (preco - desconto) - valorTaxa;

    // Arredondamento para cima conforme solicitado
    const lucroArredondado = Math.ceil(lucroBruto);

    // Referências do HTML
    const outTaxa = document.getElementById('out-taxa');
    const outLucro = document.getElementById('out-lucro');
    const secaoResultado = document.getElementById('resultado');

    // Preenchimento dos resultados
    outTaxa.innerText = "R$ " + valorTaxa.toFixed(2);
    outLucro.innerText = "R$ " + lucroArredondado.toFixed(2);

    // Lógica de cores baseada no lucro (limite de R$ 50)
    if (lucroArredondado < 50) {
        outLucro.className = "lucro-baixo";
    } else {
        outLucro.className = "lucro-alto";
    }

    // Remove a classe que esconde a seção
    secaoResultado.classList.remove('hidden');
}