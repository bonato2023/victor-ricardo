const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "o que você pretende para seu futuro?",
        alternativas: [
            "estudar e ter uma carreira de sucesso",
            "ou continuar parado  sem pensar em seu futuro"
        ]
    },
    {
        enunciado: "você  prefere  ",
        alternativas: [
            "por a mão na massa e ralar pelo seu futuro",
            "ou continuar parado e continuar só pensando no presente"
        ]
    },
     {
        enunciado: " o que você gostaria  ",
        alternativas: [
            "ser um empresário,jogador,presidente",
            "ou ser qualquer coisa "
        ]
    },
    {
        enunciado: "você tem interesse algo",
        alternativas: [
            "se tem porquê não faz do seu futuro ele",
            "se não tem porquê  não vai atrás em ter interesse"
        ]
    },
    {
        enunciado: "depois disso",
        alternativas: [
            "você prefere continuar sem fazer nada ",
            "ou prefere ralar e pensar em seu presente "
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.lenght){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for (const alternativa of perguntaAtual.alternativas){
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
} 
mostraPergunta();

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    historiaFinal  += afirmacoes + "";
    atual++;
    mostraPergunta();
}

function mostraResultado(){
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}