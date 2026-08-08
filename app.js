function tente() {
    let quantos= parseInt(document.getElementById('quantos').value);
    let di = parseInt(document.getElementById('de').value);
    let ateia = parseInt(document.getElementById('ate').value);

    let cague = [];
    let cagada;

      for (let i = 0; i < quantos; i++) {
        cagada = fazCagada(di, ateia);
        while (cague.includes(cagada)) {
          cagada = fazCagada(di, ateia);
          alert(`Não tem como colocar ${quantos} números totalmente inéditos entre ${di} e ${ateia}! Para sortear de novo, feche essa página e abra outra!`);
        }
  
        cague.push(cagada);

      }

      let oqDeu = document.getElementById('oqDeu');
      oqDeu.innerHTML =  `<label class="texto__paragrafo">O que deu?:  ${cague}</label>`;
      ativaDiNovo();
//R.I.P ativaDiNovu =(
}

function fazCagada(min, max){
return Math.floor(Math.random() * (max - min) + min);
}

function ativaDiNovo(){
  let butaum = document.getElementById('btn-reiniciar');
  if (butaum.classList.contains('container__botao-desabilitado')) {
    butaum.classList.remove('container__botao-desabilitado');
    butaum.classList.add ('container__botao');
  }

  else {
    butaum.classList.remove ('container__botao');
    butaum.classList.add('container__botao-desabilitado');
  }
  
}

function reinicia() {
  document.getElementById('quantos').value = '';
  document.getElementById('de').value = '';
  document.getElementById('ate').value = '';
  document.getElementById('oqDeu').innerHTML = '<label class="texto__paragrafo">Por que vc qr sortear de novo?</label>';
  ativaDiNovo();
}