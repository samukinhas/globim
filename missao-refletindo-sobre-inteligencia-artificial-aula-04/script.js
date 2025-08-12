const caixaPrincipal = document.querySelector(".caixa-principal"); 
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você é um jovem aventureiro que acaba de chegar à vila de Eldoria. Ao entrar na taverna, ouve boatos sobre um bando de goblins saqueando a estrada próxima. O que você faz?",
        alternativas: [
            {
                texto: "Oferece-se para caçar os goblins e proteger a vila.",
                afirmacao: "Corajosamente partiu em direção à floresta, empunhando sua espada para enfrentar os goblins."
            },
            {
                texto: "Ignora os boatos e decide descansar na taverna.",
                afirmacao: "Preferiu aproveitar o calor da lareira e uma boa caneca de hidromel."
            }
        ]
    },
    {
        enunciado: "Na manhã seguinte, um mensageiro do castelo pede sua ajuda para levar uma carta urgente ao rei. No caminho, você avista pegadas estranhas na estrada. O que faz?",
        alternativas: [
            {
                texto: "Segue as pegadas para investigar.",
                afirmacao: "Acabou encontrando um grupo de goblins escondidos e ganhou informações valiosas sobre seu acampamento."
            },
            {
                texto: "Ignora e continua sua missão até o castelo.",
                afirmacao: "Chegou rapidamente ao castelo e entregou a carta, ganhando a confiança do rei."
            }
        ]
    },
    {
        enunciado: "O rei lhe oferece duas recompensas: uma espada mágica ou um saco de ouro. Qual você escolhe?",
        alternativas: [
            {
                texto: "A espada mágica.",
                afirmacao: "Empunhando a lâmina encantada, sentiu o poder correr por suas mãos."
            },
            {
                texto: "O saco de ouro.",
                afirmacao: "Guardou o ouro com cuidado, pensando em abrir sua própria loja na vila."
            }
        ]
    },
    {
        enunciado: "À noite, os goblins atacam a vila! Qual será sua estratégia?",
        alternativas: [
            {
                texto: "Liderar os guardas em um contra-ataque.",
                afirmacao: "Correu para o portão, coordenando os ataques e repelindo os invasores."
            },
            {
                texto: "Montar armadilhas e emboscadas.",
                afirmacao: "Colocou armadilhas engenhosas que eliminaram boa parte dos goblins antes mesmo da batalha."
            }
        ]
    },
    {
        enunciado: "Após a batalha, um goblin ferido implora por piedade. O que você faz?",
        alternativas: [
            {
                texto: "Mostra misericórdia e o deixa ir.",
                afirmacao: "O goblin fugiu, levando consigo histórias sobre a bondade dos humanos."
            },
            {
                texto: "Elimina o goblin para evitar futuros problemas.",
                afirmacao: "Com um golpe rápido, garantiu que aquele inimigo não voltaria a ameaçar ninguém."
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "E assim, nas terras de Eldoria...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
