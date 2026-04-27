let numUm = Number(prompt("Digite um número"));

if (isNaN(numUm)) {
    alert("Você nã digitou um número válido")
}else {
    let numDois = Number(prompt("Digite outro número"));

    if (isNaN(numDois)) {
        alert("Você não digitou um número válido")
        } else {
            let operacao = Number(prompt("Digite [1] par soma [2] para subtração [3] para multiplicação [4] para divisão"));
            switch (operacao) {
                case 1:
                    alert(`Resultado: ${numUm + numDois}`);
            
                    break;
                case 2:
                    alert(`Resultado: ${numUm - numDois}`);
                    break;
                case 3:
                    alert(`Resultado: ${numUm * numDois}`);
                    break;
                case 4:
                    if (numDois == 0) {
                        alert("Impossível divisão por zero");
                    }else{
                        alert(`Resultado: ${numUm / numDois}`);
            
                    }

                    break;
                default:
                    alert("Nenhuma operação válida!");
                    break;
            
                    }
                }
}

