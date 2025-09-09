const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Estamos nos anos 90. A televisão é a principal fonte de diversão. Você está diante da TV e precisa escolher o que assistir. Qual programa colocar?",
        alternativas: [
            {
                texto: "Assistir Chaves no SBT.",
                afirmacao: "Você se divertia com as trapalhadas do Chaves e aprendeu sobre amizade e simplicidade."
            },
            {
                texto: "Assistir Você Decide na Globo.",
                afirmacao: "Você adorava escolher os finais das histórias e percebeu como as decisões moldam destinos."
            }
        ]
    },
    {
        enunciado: "No intervalo, aparece uma propaganda chamando para um novo quadro no programa Show do Milhão. O que você faz?",
        alternativas: [
            {
                texto: "Se imagina participando e respondendo todas as perguntas do Silvio Santos.",
                afirmacao: "Descobriu que adorava curiosidades e sempre quis testar seus conhecimentos em jogos de perguntas."
            },
            {
                texto: "Troca de canal para assistir TV Globinho.",
                afirmacao: "Você aproveitou os desenhos animados e mergulhou no mundo da imaginação."
            }
        ]
    },
    {
        enunciado: "No domingo à noite, toda a família está reunida para assistir a novela. Como você reage?",
        alternativas: [
            {
                texto: "Adora se envolver com os dramas e comentar com a família.",
                afirmacao: "Você se tornou especialista em prever o próximo capítulo e adorava criar teorias sobre os personagens."
            },
            {
                texto: "Prefere esperar a parte do Fantástico para ver as reportagens.",
                afirmacao: "Sua curiosidade pelo mundo fez você se interessar pelas notícias e histórias reais."
            }
        ]
    },
    {
        enunciado: "Na escola, seus colegas começam a comentar sobre um episódio do Linha Direta que passou ontem. O que você faz?",
        alternativas: [
            {
                texto: "Fica com medo, mas curioso para ver na próxima vez.",
                afirmacao: "Mesmo assustado, desenvolveu gosto por mistérios e casos não resolvidos."
            },
            {
                texto: "Diz que prefere assistir algo mais leve, como Os Trapalhões.",
                afirmacao: "Seu lado divertido sempre buscou alegria e risadas, evitando programas pesados."
            }
        ]
    },
    {
        enunciado: "O tempo passa, e você percebe que esses programas marcaram sua infância e juventude. Qual a maior lição que a TV antiga deixou para você?",
        alternativas: [
            {
                texto: "A união da família em volta da TV é um momento único.",
                afirmacao: "Você valoriza a memória afetiva de estar com quem ama em frente à telinha."
            },
            {
                texto: "A TV ensinava, divertia e fazia sonhar.",
                afirmacao: "Hoje você entende que a magia da televisão moldou uma geração inteira."
            }
        ]
    }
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
    caixaPerguntas.textContent = "📺 E assim foi a sua jornada pela TV antiga...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
