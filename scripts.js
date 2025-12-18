//mapeando todos os ID do html
const avancar = document.getElementById('direita')
const voltar = document.getElementById('esquerda')
const lista = document.querySelector('.listaProdutos')
const itens = document.querySelectorAll('.item')
const pontos = document.querySelectorAll('.ponto')
const numero = document.querySelector('.numeros')


let ativo = 0; 
const total = itens.length; //o length vai dizer quantos itens foi encontrado no html
let tempo;


function slide(direcao, ){
    document.querySelector('.item.ativo').classList.remove('ativo')
    document.querySelector('.ponto.ativo').classList.remove('ativo')

     //o item "ativo" inicia em "0" quando clicar ira adicionar mais 1
    if(direcao > 0){
        ativo = ativo + 1
    //caso esteja no utimo item, ele ira voltar paro o primeiro: "0"
        if(ativo === total){ //
            ativo = 0
        }
    }

    //o item "ativo" inicia em "0" quando clicar ira adicionar mais -1 para retoceder. é o inverso da função de cima
    else if(direcao < 0)
        ativo = ativo -1

        if(ativo < 0){ //
            ativo = total -1 //quando chegar no ultimo iten, vai pegar o total -1. são 4(0,1,2,3) -1 = 3 que representa quarto item
        }

    //pega os itens e adiciona a classe "ativo" a partir da posição declada acima: "ativo"
    itens[ativo].classList.add('ativo') 
    pontos[ativo].classList.add('ativo') 

    numero.textContent = String(ativo +1).padStart(2,'0') //iserir uma numeração no html a partir do item "ativo" mais 1 (0+01=1, 1+1=2, 2+1=3, 3+1=4)
}

clearInterval(tempo)
//faz uma ação no intervalo de tempo definido iniciar novamente chamando sempre +1 a partir do que ja esta
tempo = setInterval(() => {
    slide(1)
    }, 4000);

    

//função para avançar slide
avancar.addEventListener('click', () =>{
    slide(1)
})

//função para voltar slide
voltar.addEventListener('click', () =>{
    slide(-1) 
})

