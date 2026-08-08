function sortearNumeros() {
    let quantidade = parseInt(document.getElementById('quantos').value);
    let minimo = parseInt(document.getElementById('de').value);
    let maximo = parseInt(document.getElementById('ate').value);

    // Validação essencial: impede um loop infinito caso a pessoa peça mais números do que o intervalo permite.
    if (quantidade > (maximo - minimo + 1)) {
        alert(`Não é possível sortear ${quantidade} números inéditos entre ${minimo} e ${maximo}! Ajuste os valores.`);
        return; // O 'return' para a execução da função aqui.
    }

    let numerosSorteados = [];
    let numeroAleatorio;

    for (let i = 0; i < quantidade; i++) {
        numeroAleatorio = obterNumeroAleatorio(minimo, maximo);
        
        // Fica gerando um novo número até encontrar um que não esteja na lista
        while (numerosSorteados.includes(numeroAleatorio)) {
            numeroAleatorio = obterNumeroAleatorio(minimo, maximo);
        }
  
        numerosSorteados.push(numeroAleatorio);
    }

    let elementoResultado = document.getElementById('oqDeu');
    // Usei o .join(', ') para colocar um espaço depois da vírgula e ficar mais bonito na tela
    elementoResultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${numerosSorteados.join(', ')}</label>`;
    
    alternarStatusBotaoReiniciar();
}

function obterNumeroAleatorio(min, max) {
    // Adicionei o "+ 1" para garantir que o número "máximo" também possa ser sorteado
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alternarStatusBotaoReiniciar() {
    let botao = document.getElementById('btn-reiniciar');
    
    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}

function reiniciarSorteio() {
    document.getElementById('quantos').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('oqDeu').innerHTML = '<label class="texto__paragrafo">Nenhum número sorteado ainda.</label>';
    
    alternarStatusBotaoReiniciar();
}
