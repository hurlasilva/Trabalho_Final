
/* ========================================
   ELEMENTOS DA INTERFACE
======================================== */

const interfaceDialogo = document.getElementById("interfaceDialogo");
const imagemPersonagem = document.getElementById("imagemPersonagem");
const nomePersonagem = document.querySelector(".nome-personagem");
const textoDialogo = document.querySelector(".texto-dialogo");
const caixaDialogo = document.querySelector(".caixa-dialogo");
const indicadorDialogo = document.querySelector(".indicador-dialogo");

let fala2 = 0;


/* ========================================
   BOTÃO CONTINUAR DIÁLOGO
   EXCLUSIVO DA CONSULTA AO INVENTÁRIO
======================================== */

// LOCALIZAR O BOTÃO NO HTML
let botaoContinuarInventario = document.getElementById(
    "botaoContinuarInventario"
);

// SE NÃO EXISTIR, CRIAR AUTOMATICAMENTE
if (!botaoContinuarInventario) {

    botaoContinuarInventario = document.createElement("button");

    botaoContinuarInventario.id = "botaoContinuarInventario";
    botaoContinuarInventario.type = "button";
    botaoContinuarInventario.textContent = "CONTINUAR DIÁLOGO";
    botaoContinuarInventario.className = "botao-proximo-inventario";

}

// COLOCAR O BOTÃO DIRETAMENTE NO BODY
// ISSO EVITA QUE ELE FIQUE PRESO ATRÁS DE OUTROS ELEMENTOS
document.body.appendChild(botaoContinuarInventario);

// CONFIGURAR O BOTÃO
botaoContinuarInventario.textContent = "CONTINUAR DIÁLOGO";
botaoContinuarInventario.type = "button";
botaoContinuarInventario.className = "botao-proximo-inventario";

// COMEÇAR ESCONDIDO
botaoContinuarInventario.hidden = true;

botaoContinuarInventario.style.setProperty(
    "display",
    "none",
    "important"
);

// ESTILIZAÇÃO
botaoContinuarInventario.style.position = "fixed";
botaoContinuarInventario.style.left = "50%";
botaoContinuarInventario.style.bottom = "25px";
botaoContinuarInventario.style.transform = "translateX(-50%)";
botaoContinuarInventario.style.zIndex = "2147483647";
botaoContinuarInventario.style.padding = "12px 35px";
botaoContinuarInventario.style.background = "#8b754c";
botaoContinuarInventario.style.border = "1px solid #b69b63";
botaoContinuarInventario.style.borderRadius = "5px";
botaoContinuarInventario.style.color = "white";
botaoContinuarInventario.style.fontSize = "14px";
botaoContinuarInventario.style.fontWeight = "bold";
botaoContinuarInventario.style.letterSpacing = "1px";
botaoContinuarInventario.style.cursor = "pointer";
botaoContinuarInventario.style.pointerEvents = "auto";


/* ========================================
   CRIAR ÁREA DAS OPÇÕES
======================================== */

const opcoesDialogo = document.createElement("div");

opcoesDialogo.id = "opcoesDialogo";
opcoesDialogo.className = "opcoes-dialogo";

caixaDialogo.appendChild(opcoesDialogo);


/* ========================================
   CRIAR ÁREA DE APRESENTAÇÃO DE IMAGEM
======================================== */

const apresentacaoImagem = document.createElement("div");

apresentacaoImagem.id = "apresentacaoImagem";
apresentacaoImagem.className = "apresentacao-imagem";

apresentacaoImagem.innerHTML = `
    <img id="imagemDestaque" src="" alt="Imagem apresentada">
    <button type="button"
        id="fecharImagemDestaque"
        aria-label="Fechar imagem">
        ×
    </button>
`;

document.body.appendChild(apresentacaoImagem);

const imagemDestaque = document.getElementById("imagemDestaque");
const botaoFecharImagem = document.getElementById("fecharImagemDestaque");


/* ========================================
   CONTROLE DA CONVERSA
======================================== */

let dialogoAtivo = false;
let escolhaAtiva = false;
let imagemDestaqueAtiva = false;
let acaoAposImagem = null;

// CONTROLE DA CONSULTA AO INVENTÁRIO
let aguardandoConsultaInventario = false;

// IMPEDIR A REUTILIZAÇÃO DO BOTÃO
let botaoInventarioUtilizado = false;

// CONTROLE DA ESPERA PELO APARELHO DE PRESSÃO
let aguardandoPressao = false;

// ITEM ATUALMENTE ABERTO NO INVENTÁRIO
let itemVisualizadoAtual = null;


// REGISTRO DAS ESCOLHAS DO JOGADOR
const escolhasJogador = {
    confiancaEnfermeira: 0,
    abriuCaderno: false,
    encontrouFotografia: false
};


// CONTROLE DAS SEQUÊNCIAS DE DIÁLOGO
let pilhaDialogos = [];


// RETORNAR SEQUÊNCIA ATUAL
function obterDialogoAtual() {
    return pilhaDialogos[pilhaDialogos.length - 1];
}


/* ========================================
   SISTEMA DE CONSULTA AO INVENTÁRIO
======================================== */

// PAUSAR O DIÁLOGO E MOSTRAR O INVENTÁRIO
function pausarParaConsultarInventario() {

    // IMPEDIR QUE O BOTÃO SEJA UTILIZADO NOVAMENTE
    if (botaoInventarioUtilizado) return;

    aguardandoConsultaInventario = true;

    // ESCONDER A INTERFACE DO DIÁLOGO
    interfaceDialogo.style.display = "none";
    imagemPersonagem.style.display = "none";

    // GARANTIR QUE O BOTÃO ESTEJA NO BODY
    document.body.appendChild(botaoContinuarInventario);

    // MOSTRAR O BOTÃO ANTES DE ABRIR O INVENTÁRIO
    botaoContinuarInventario.hidden = false;

    botaoContinuarInventario.style.setProperty(
        "display",
        "block",
        "important"
    );

    botaoContinuarInventario.style.setProperty(
        "visibility",
        "visible",
        "important"
    );

    botaoContinuarInventario.style.setProperty(
        "opacity",
        "1",
        "important"
    );

    botaoContinuarInventario.style.setProperty(
        "z-index",
        "2147483647",
        "important"
    );

    // ABRIR O INVENTÁRIO
    try {

        if (typeof controlarInventario === "function") {

            controlarInventario(true);

        } else {

            console.error(
                "A função controlarInventario() não foi encontrada. Verifique inventario.js."
            );

        }

    } catch (erro) {

        console.error("Erro ao abrir o inventário:", erro);

    }

}


// CONTINUAR O DIÁLOGO APÓS CONSULTAR O INVENTÁRIO
function continuarDialogoAposInventario() {

    // VERIFICAR SE O JOGADOR ESTÁ NA ETAPA CORRETA
    if (!aguardandoConsultaInventario) return;

    aguardandoConsultaInventario = false;

    // MARCAR O BOTÃO COMO UTILIZADO
    botaoInventarioUtilizado = true;

    // ESCONDER O BOTÃO
    botaoContinuarInventario.style.setProperty(
        "display",
        "none",
        "important"
    );

    botaoContinuarInventario.hidden = true;

    // FECHAR O INVENTÁRIO
    try {

        if (typeof controlarInventario === "function") {

            controlarInventario(false);

        } else {

            console.error(
                "A função controlarInventario() não foi encontrada."
            );

        }

    } catch (erro) {

        console.error("Erro ao fechar o inventário:", erro);

    }

    // MOSTRAR NOVAMENTE A INTERFACE DO DIÁLOGO
    interfaceDialogo.style.display = "block";

    // CONTINUAR DA PRÓXIMA FALA
    // NÃO CHAMAR iniciarDialogo()
    // NÃO REINICIAR O ÍNDICE DA CONVERSA
    mostrarFala();

}


// EVENTO DO BOTÃO
botaoContinuarInventario.addEventListener("click", function(event) {

    event.preventDefault();
    event.stopPropagation();

    continuarDialogoAposInventario();

});


/* ========================================
   SISTEMA DE NOTIFICAÇÃO DO INVENTÁRIO
======================================== */

// OBTER ITENS SALVOS
function obterItensSalvosInventario() {

    try {

        return JSON.parse(
            sessionStorage.getItem("inventarioSantaGloria") || "[]"
        );

    } catch (erro) {

        console.error("Erro ao consultar inventário:", erro);

        return [];

    }

}

let acaoAposNotificacao = null;


/* ========================================
   COLETA DO APARELHO DE PRESSÃO
======================================== */

// DADOS DO APARELHO DE PRESSÃO
const aparelhoPressao = {

    id: "aparelho_pressao",
    nome: "Esfigmomanômetro",
    imagem: "../assets/imagens/pressao.png",
    descricao: "Aparelho utilizado para medir a pressão arterial dos pacientes."

};


// FALAS APÓS COLETAR O APARELHO DE PRESSÃO
const falasAposPressao = [

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Lidia, vou buscar o esfigmomanômetro para a Olga. Ela tá muito nervosa, quero medir a pressão dela, para ver se precisa de medicação."
    },

    {
        nome: "Lidia",
        imagem: "../assets/imagens/Iara.png",
        texto: "Claro, pessoas como eu e ele somos os problemátizadores para os criadores desse tormento e todo o resto."
    }

];


// ELEMENTO DO CENÁRIO
const botaoPressao = document.getElementById("botaoPressao");


// VERIFICAR SE O APARELHO JÁ FOI COLETADO
function verificarPressaoColetada() {

    const itens = obterItensSalvosInventario();

    const aparelhoColetado = itens.some(
        item => item.id === aparelhoPressao.id
    );

    if (aparelhoColetado && botaoPressao) {

        botaoPressao.style.display = "none";

    }

}


// COLETAR APARELHO DE PRESSÃO
function coletarPressao() {

    if (!botaoPressao) return;

    const itens = obterItensSalvosInventario();

    const jaExiste = itens.some(
        item => item.id === aparelhoPressao.id
    );

    if (jaExiste) {

        botaoPressao.style.display = "none";

        return;

    }

    // ADICIONAR AO INVENTÁRIO
    adicionarItemInventario(aparelhoPressao);

    // ESCONDER O OBJETO DO CENÁRIO
    botaoPressao.style.display = "none";

    // SE O JOGADOR ESTIVER AGUARDANDO ESTE ITEM
    if (aguardandoPressao) {

        acaoAposNotificacao = function() {

            aguardandoPressao = false;

            iniciarRamificacao(falasAposPressao);

        };

    }

    // MOSTRAR NOTIFICAÇÃO
    mostrarNotificacaoItem(aparelhoPressao);

}


// EVENTO DE CLIQUE NO APARELHO
if (botaoPressao) {

    botaoPressao.addEventListener("click", coletarPressao);

}


// VERIFICAR SE O APARELHO JÁ FOI COLETADO
verificarPressaoColetada();


/* ========================================
   ADICIONAR ITEM COM NOTIFICAÇÃO
======================================== */

function adicionarItemComNotificacao(item) {

    if (!item) return;

    const itensAtuais = obterItensSalvosInventario();

    const jaExiste = itensAtuais.some(
        existente => existente.id === item.id
    );

    if (jaExiste) return;

    adicionarItemInventario(item);

    mostrarNotificacaoItem(item);

}


function mostrarNotificacaoItem(item) {

    const tela = document.getElementById(
        "notificacaoItemInventario"
    );

    document.getElementById(
        "imagemNotificacaoItem"
    ).src = item.imagem;

    document.getElementById(
        "imagemNotificacaoItem"
    ).alt = item.nome;

    document.getElementById(
        "nomeNotificacaoItem"
    ).textContent = item.nome;

    document.getElementById(
        "descricaoNotificacaoItem"
    ).textContent = item.descricao || "Novo objeto encontrado.";

    tela.style.display = "flex";

}


// FECHAR NOTIFICAÇÃO E EXECUTAR A PRÓXIMA AÇÃO
function fecharNotificacaoItem() {

    document.getElementById(
        "notificacaoItemInventario"
    ).style.display = "none";

    if (acaoAposNotificacao) {

        const acao = acaoAposNotificacao;

        acaoAposNotificacao = null;

        acao();

    }

}


/* ========================================
   ABRIR OBJETOS DO INVENTÁRIO
======================================== */

function abrirVisualizacaoItem(item) {

    if (!item) return;

    const tela = document.getElementById(
        "visualizacaoItemInventario"
    );

    itemVisualizadoAtual = item;

    document.getElementById(
        "imagemObjetoInventario"
    ).src = item.imagem;

    document.getElementById(
        "imagemObjetoInventario"
    ).alt = item.nome;

    document.getElementById(
        "nomeObjetoInventario"
    ).textContent = item.nome;

    document.getElementById(
        "descricaoObjetoInventario"
    ).textContent = item.descricao ||
        "Nenhuma descrição disponível.";

    const botaoAcao = document.querySelector(
        ".botao-fechar-objeto"
    );

    if (botaoAcao) {

        botaoAcao.textContent = "Retirar do inventário";

        botaoAcao.onclick = removerItemVisualizado;

    }

    tela.style.display = "flex";

}


function fecharVisualizacaoItem() {

    document.getElementById(
        "visualizacaoItemInventario"
    ).style.display = "none";

    itemVisualizadoAtual = null;

}


function removerItemVisualizado() {

    if (!itemVisualizadoAtual) return;

    const idItem = itemVisualizadoAtual.id;

    if (typeof removerItemInventario === "function") {

        removerItemInventario(idItem);

        fecharVisualizacaoItem();

    } else {

        console.error(
            "A função removerItemInventario() não foi encontrada."
        );

    }

}


const listaObjetosInventario = document.getElementById(
    "listaItensInventario"
);

if (listaObjetosInventario) {

    listaObjetosInventario.addEventListener("click", function(event) {

        const botao = event.target.closest(".item-inventario");

        if (!botao || !listaObjetosInventario.contains(botao)) {
            return;
        }

        const itens = obterItensSalvosInventario();

        const itemSelecionado = itens.find(
            item => item.nome === botao.title
        );

        if (!itemSelecionado) return;

        abrirVisualizacaoItem(itemSelecionado);

    });

}


/* ========================================
   FECHAR INTERFACES COM ESC
======================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        const visualizacao = document.getElementById(
            "visualizacaoItemInventario"
        );

        const notificacao = document.getElementById(
            "notificacaoItemInventario"
        );

        if (visualizacao && visualizacao.style.display === "flex") {

            event.preventDefault();
            event.stopImmediatePropagation();

            fecharVisualizacaoItem();

        } else if (notificacao && notificacao.style.display === "flex") {

            event.preventDefault();
            event.stopImmediatePropagation();

            fecharNotificacaoItem();

        }

    }

});


// REPRODUZIR SOM E INICIAR NOVO DIÁLOGO
function reproduzirSomEIniciarDialogo() {

    const arquivoSom = "../assets/audio/passos.mp3";

    controlarInventario(true);

    interfaceDialogo.style.display = "none";

    dialogoAtivo = false;

    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";

    if (!efeitosAtivos) {

        iniciarProximoDialogo();

        return;

    }

    const som = new Audio(arquivoSom);

    som.preload = "auto";

    let dialogoIniciado = false;

    function continuarConversa() {

        if (dialogoIniciado) return;

        dialogoIniciado = true;

        iniciarProximoDialogo();

    }

    som.addEventListener("ended", continuarConversa, { once: true });

    som.addEventListener("error", function() {

        console.error(
            "Não foi possível reproduzir o efeito sonoro:",
            arquivoSom,
            som.error
        );

        continuarConversa();

    }, { once: true });

    som.play().catch(function(erro) {

        console.error("Erro ao iniciar o áudio:", erro);

        continuarConversa();

    });

}


/* ========================================
   LISTA ORIGINAL DE FALAS
======================================== */

const falas = [

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Você deve ser a Olga, não é?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "(Assente com a cabeça, olhando para a janela.)"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/olga.png",
        texto: "O que vai dizer para ela?",

        opcoes: [

            {
                texto: "Você parece abatida, aconteceu algo?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Não, apenas o de sempre desse lugar. (Sem tirar os olhos da janela)"
                    }

                ]

            },

            {
                texto: "Você está machucada, o que houve?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Aquela louca ali do lado. (Com uma expressão de desgosto, mas voltando a olhar para a janela)"
                    }

                ]

            }

        ]

    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que tanto olha pela janela?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Nada demais, só a chefe lambisgoia de vocês. A Dorothy Assunção"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Pensamento: Então ela é a Dorothy! Ela tá indo para sala de experimentos.. estou ficando sem tempo!"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Vou matar o Samuel..."
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Entre na fila, tenho esse desejo desde que entrei aqui"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/olga.png",
        texto: "O que você pergunta para Olga?",

        opcoes: [

            {
                texto: "Espera, você conhece o Samuel?!",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Talvez, eu tinha vida fora desse lugar."
                    }

                ]

            },

            {
                texto: "Será que a gente está falando do mesmo Samuel?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Talvez, você que deveria saber."
                    }

                ]

            }

        ]

    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/.png",
        texto: "O que você faz?",

        opcoes: [

            {
                texto: "Verificar as pistas coletadas no inventário.",

                // ATIVAR A CONSULTA AO INVENTÁRIO
                consultarInventario: true

            },

            {
                texto: "Perguntar diretamente.",

                falas: [

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Da onde você conhece esse Samuel?"
                    },

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Eu trabalhava com ele."
                    }

                ]

            }

        ]

    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Você era a colega de trabalho, que ele citou para mim! Sabe o que eu conhecer ele significa, não é? "
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Então quer dizer que ele continua trazendo mais gente para os problemas que nós pioramos."
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/.png",
        texto: "O que você fala?",

        opcoes: [

            {
                texto: "Como assim que vocês pioraram?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Claro, pessoas como eu e ele somos os problemátizadores para os criadores desse tormento e todo o resto."
                    }

                ]

            },

            {
                texto: "Acho que ele só queria te ajudar.",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Ele só está com peso na consciência, ele sabe que meu único crime não foi só escrever mais do que devia."
                    }

                ]

            }

        ]

    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Mas isso não importa agora, o que quer saber?"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Tem alguma ideia de como posso prosseguir a partir daqui?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Após semanas nesse lugar, descobri que a enfermeira Iara é a única que sabe o que acontece aqui. Ela está me ajudando com tudo isso."
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Ela escondeu o protótipo de um antídoto para os experimentos, dentro de uma caixa num fundo falso do armário de medicamentos no vestiário"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Eu não sei a senha, ela nunca citou, mas sei que está escondida no quarto nº156, é o local que ela foi designada, portanto o turno dela já acabou"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/.png",
        texto: "O que você faz?",

        opcoes: [

            {
                texto: "Pegar o esfigmomanômetro e mente para Lídia, que estava próxima.",

                aguardarPressao: true,

                falas: []

            },

            {
                texto: "Mentir que vai pegar uma medicação para a Olga",

                falas: [

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Lidia, vou buscar a medicação da Olga. Não me passaram nenhuma informação sobre o tratamento, nem mesmo seu papel de medicação."
                    },

                    {
                        nome: "Lidia",
                        imagem: "../assets/imagens/Iara.png",
                        texto: "Faça a medição da pressão dela primeiro, se tiver estável não precisa."
                    },

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Ah certo, vou...ir procurar o esfigmomanômetro."
                    }

                ]

            }

        ]

    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Nossa, olha a hora! Preciso ir para meu intervalo.."
    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Nossa, olha a hora! Preciso ir para meu intervalo.."
    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Até logo, se precisar… sempre estou por aqui."
    }

];


/* ========================================
   MOSTRAR UMA FALA
======================================== */

function mostrarFala() {

    const dialogo = obterDialogoAtual();

    if (!dialogo || dialogo.indice >= dialogo.falas.length) {

        if (pilhaDialogos.length > 1) {

            pilhaDialogos.pop();

            mostrarFala();

        } else {

            finalizarDialogo();

        }

        return;

    }

    const fala = dialogo.falas[dialogo.indice];

    nomePersonagem.textContent = fala.nome;

    textoDialogo.textContent = fala.texto;

    imagemPersonagem.style.display = "none";

    imagemPersonagem.src = fala.imagem;

    imagemPersonagem.alt = fala.nome;

    imagemPersonagem.style.display = "block";

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    escolhaAtiva = false;

    indicadorDialogo.style.display = "block";


    // VERIFICAR SE A FALA POSSUI IMAGEM DE DESTAQUE
    if (fala.imagemDestaque) {

        if (fala.imagemDestaque.includes("cartalidia.png")) {

            const cartaLidia = {

                id: "carta_dinalva",
                nome: "Carta de Dinalva",
                imagem: "../assets/imagens/cartalidia.png",
                descricao: "Carta deixada por Dinalva e destinada a Dorothy. O documento pode conter informações sobre a investigação."

            };

            const itensAtuais = obterItensSalvosInventario();

            const cartaJaExiste = itensAtuais.some(
                item => item.id === cartaLidia.id
            );

            if (!cartaJaExiste) {

                imagemDestaqueAtiva = true;

                acaoAposNotificacao = function() {

                    abrirApresentacaoImagem(fala.imagemDestaque);

                };

                adicionarItemComNotificacao(cartaLidia);

            } else {

                abrirApresentacaoImagem(fala.imagemDestaque);

            }

        } else {

            abrirApresentacaoImagem(fala.imagemDestaque);

        }

    }

    if (fala.opcoes) {

        mostrarOpcoes(fala.opcoes);

    }

}


// INICIAR DIÁLOGO ORIGINAL
function iniciarDialogo() {

    pilhaDialogos = [];

    pilhaDialogos.push({

        falas: falas,
        indice: 0

    });

    dialogoAtivo = true;

    escolhaAtiva = false;

    imagemPersonagem.style.display = "none";

    interfaceDialogo.style.display = "block";

    mostrarFala();

}


// INICIAR DIÁLOGO PERSONALIZADO
function iniciarDialogoPersonalizado(novasFalas) {

    if (!Array.isArray(novasFalas)) {

        console.error("As falas precisam estar dentro de um array.");

        return;

    }

    if (!dialogoAtivo) {

        pilhaDialogos = [];

        dialogoAtivo = true;

    }

    pilhaDialogos.push({

        falas: novasFalas,
        indice: 0

    });

    escolhaAtiva = false;

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    imagemPersonagem.style.display = "none";

    interfaceDialogo.style.display = "block";

    mostrarFala();

}


// MOSTRAR OPÇÕES DE DIÁLOGO
function mostrarOpcoes(opcoes) {

    escolhaAtiva = true;

    indicadorDialogo.style.display = "none";

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "flex";

    opcoes.forEach((opcao, indice) => {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.textContent = opcao.texto;

        botao.addEventListener("click", function(event) {

            event.stopPropagation();

            escolherOpcao(indice, opcoes);

        });

        opcoesDialogo.appendChild(botao);

    });

}


// ESCOLHER UMA OPÇÃO
function escolherOpcao(indice, opcoes) {

    if (!escolhaAtiva) return;

    const opcaoEscolhida = opcoes[indice];

    if (!opcaoEscolhida) return;

    escolhaAtiva = false;

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    const dialogo = obterDialogoAtual();

    // AVANÇAR O ÍNDICE PARA A PRÓXIMA FALA
    dialogo.indice++;

    if (opcaoEscolhida.alteracoes) {

        Object.entries(opcaoEscolhida.alteracoes).forEach(
            ([chave, valor]) => {

                if (
                    Object.prototype.hasOwnProperty.call(
                        escolhasJogador,
                        chave
                    )
                ) {

                    if (
                        typeof escolhasJogador[chave] === "number" &&
                        typeof valor === "number"
                    ) {

                        escolhasJogador[chave] += valor;

                    } else {

                        escolhasJogador[chave] = valor;

                    }

                }

            }
        );

    }

    executarOpcao(opcaoEscolhida);

}


// EXECUTAR CONSEQUÊNCIAS DA ALTERNATIVA
function executarOpcao(opcaoEscolhida) {

    if (opcaoEscolhida.som) {

        reproduzirSomEExecutarOpcao(
            opcaoEscolhida.som,
            opcaoEscolhida
        );

        return;

    }

    continuarOpcao(opcaoEscolhida);

}


// EXECUTAR OPÇÃO APÓS O SOM
function reproduzirSomEExecutarOpcao(arquivoSom, opcaoEscolhida) {

    if (localStorage.getItem("efeitosAtivos") === "false") {

        continuarOpcao(opcaoEscolhida);

        return;

    }

    interfaceDialogo.style.display = "none";

    const som = new Audio(arquivoSom);

    som.volume = 1;

    let somFinalizado = false;

    function finalizarSom() {

        if (somFinalizado) return;

        somFinalizado = true;

        continuarOpcao(opcaoEscolhida);

    }

    som.addEventListener("ended", finalizarSom);

    som.addEventListener("error", finalizarSom);

    const resultadoReproducao = som.play();

    if (resultadoReproducao !== undefined) {

        resultadoReproducao.catch(finalizarSom);

    }

}


// CONTINUAR DEPOIS DA ESCOLHA
function continuarOpcao(opcaoEscolhida) {

    // VERIFICAR SE A OPÇÃO SOLICITA A CONSULTA AO INVENTÁRIO
    if (opcaoEscolhida.consultarInventario) {

        pausarParaConsultarInventario();

        return;

    }

    // VERIFICAR SE A OPÇÃO PRECISA AGUARDAR O APARELHO
    if (opcaoEscolhida.aguardarPressao) {

        const itens = obterItensSalvosInventario();

        const aparelhoColetado = itens.some(
            item => item.id === aparelhoPressao.id
        );

        if (!aparelhoColetado) {

            aguardandoPressao = true;

            interfaceDialogo.style.display = "none";

            return;

        }

        iniciarRamificacao(falasAposPressao);

        return;

    }

    if (opcaoEscolhida.imagemDestaque) {

        abrirApresentacaoImagem(
            opcaoEscolhida.imagemDestaque,
            function() {

                iniciarRamificacao(opcaoEscolhida.falas || []);

            }
        );

        return;

    }

    iniciarRamificacao(opcaoEscolhida.falas || []);

}


// INICIAR RAMIFICAÇÃO
function iniciarRamificacao(novasFalas) {

    if (novasFalas.length > 0) {

        iniciarDialogoPersonalizado(novasFalas);

    } else {

        interfaceDialogo.style.display = "block";

        mostrarFala();

    }

}


/* ========================================
   APRESENTAR IMAGEM AMPLIADA
======================================== */

function abrirApresentacaoImagem(caminho, aoFechar = null) {

    imagemDestaque.src = caminho;

    imagemDestaque.alt = "Imagem de destaque da história";

    imagemDestaque.classList.toggle(
        "carta-lidia-destaque",
        caminho.includes("cartalidia.png")
    );

    apresentacaoImagem.style.display = "flex";

    imagemDestaqueAtiva = true;

    acaoAposImagem = aoFechar;

}


// FECHAR IMAGEM AMPLIADA
function fecharApresentacaoImagem() {

    if (!imagemDestaqueAtiva) return;

    apresentacaoImagem.style.display = "none";

    imagemDestaqueAtiva = false;

    if (acaoAposImagem) {

        const acao = acaoAposImagem;

        acaoAposImagem = null;

        acao();

    }

}


// BOTÃO PARA FECHAR A IMAGEM
botaoFecharImagem.addEventListener("click", function(event) {

    event.stopPropagation();

    fecharApresentacaoImagem();

});


/* ========================================
   AVANÇAR PARA A PRÓXIMA FALA
======================================== */

function proximaFala() {

    if (
        !dialogoAtivo ||
        aguardandoPressao ||
        aguardandoConsultaInventario
    ) return;

    if (escolhaAtiva || imagemDestaqueAtiva) return;

    const dialogo = obterDialogoAtual();

    dialogo.indice++;

    mostrarFala();

}


/* ========================================
   FINALIZAR DIÁLOGO
======================================== */

function finalizarDialogo() {

    dialogoAtivo = false;

    escolhaAtiva = false;

    imagemDestaqueAtiva = false;

    aguardandoPressao = false;

    aguardandoConsultaInventario = false;

    // ESCONDER O BOTÃO
    botaoContinuarInventario.style.setProperty(
        "display",
        "none",
        "important"
    );

    botaoContinuarInventario.hidden = true;

    interfaceDialogo.style.display = "none";

    imagemPersonagem.style.display = "none";

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    apresentacaoImagem.style.display = "none";

    imagemDestaque.src = "";

    imagemDestaque.classList.remove("carta-lidia-destaque");

    acaoAposImagem = null;

    pilhaDialogos = [];


    // VERIFICAR CONFIGURAÇÕES DE ÁUDIO
    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";

    if (!efeitosAtivos) return;


    // REPRODUZIR ÁUDIO E AGUARDAR SEU TÉRMINO
    function reproduzirAudio(caminho, aoTerminar) {

        const som = new Audio(caminho);

        som.preload = "auto";

        som.volume = 1;

        let audioFinalizado = false;

        function finalizarAudio() {

            if (audioFinalizado) return;

            audioFinalizado = true;

            som.removeEventListener("ended", finalizarAudio);

            som.removeEventListener("error", finalizarAudio);

            aoTerminar();

        }

        som.addEventListener("ended", finalizarAudio);

        som.addEventListener("error", function() {

            console.error(
                "Erro ao reproduzir áudio:",
                caminho,
                som.error
            );

            finalizarAudio();

        }, { once: true });

        som.play().catch(function(erro) {

            console.error("Erro ao iniciar áudio:", erro);

            finalizarAudio();

        });

    }


    // PRIMEIRO: PASSOS
    reproduzirAudio(
        "../assets/audio/passos.mp3",
        function() {

            // SEGUNDO: PORTA
            reproduzirAudio(
                "../assets/audio/porta.mp3",
                function() {

                }
            );

        }
    );

}


/* ========================================
   AVANÇAR COM CLIQUE
======================================== */

document.addEventListener("click", function(event) {

    if (
        !dialogoAtivo ||
        aguardandoPressao ||
        aguardandoConsultaInventario
    ) return;

    if (
        event.target.closest("button") ||
        event.target.closest("input") ||
        event.target.closest(".overlay") ||
        event.target.closest(".papel-overlay") ||
        event.target.closest("#opcoesDialogo") ||
        event.target.closest("#apresentacaoImagem")
    ) {

        return;

    }

    proximaFala();

});


/* ========================================
   AVANÇAR COM ENTER, ESPAÇO OU FECHAR COM ESC
======================================== */

document.addEventListener("keydown", function(event) {

    if (!dialogoAtivo) return;

    // NÃO AVANÇAR ENQUANTO CONSULTA O INVENTÁRIO
    if (aguardandoConsultaInventario) return;

    // NÃO AVANÇAR ENQUANTO AGUARDA O APARELHO
    if (aguardandoPressao) return;

    const notificacao = document.getElementById(
        "notificacaoItemInventario"
    );

    if (notificacao && notificacao.style.display === "flex") {

        return;

    }

    const quadroOverlay = document.getElementById("quadroOverlay");

    const papelOverlay = document.getElementById("papelOverlay");

    if (
        (quadroOverlay && quadroOverlay.style.display === "flex") ||
        (papelOverlay && papelOverlay.style.display === "flex")
    ) {

        return;

    }

    if (imagemDestaqueAtiva && event.key === "Escape") {

        event.preventDefault();

        fecharApresentacaoImagem();

        return;

    }

    if (escolhaAtiva || imagemDestaqueAtiva) return;

    if (event.repeat) return;

    if (
        event.key === "Enter" ||
        event.code === "Space"
    ) {

        event.preventDefault();

        proximaFala();

    }

});


/* ========================================
   DIÁLOGO APÓS ENCONTRAR TODAS AS PISTAS
======================================== */

function iniciarDialogoPistas() {

    const falasPistas = [

        {
            nome: "Lidia",
            imagem: "../assets/imagens/Iara.png",
            texto: "Ei? Você! Entrega isso aqui pra Dorothy."
        },

        {
            imagemDestaque: "../assets/imagens/cartalidia.png",
            nome: "Lidia",
            imagem: "../assets/imagens/Iara.png",
            texto: "A Iara foi embora e eu tô sem tempo, aquela louca do quarto 096 fugiu de novo!"
        },

        {
            nome: "Amélia",
            imagem: "../assets/imagens/personagem.png",
            texto: "Preciso organizar todas essas pistas e descobrir o que fazer agora."
        }

    ];

    // OCULTAR O DIÁLOGO ATUAL
    interfaceDialogo.style.display = "none";

    dialogoAtivo = false;

    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";


    // INICIAR DIÁLOGO COM LIDIA
    function iniciarDialogoLidia() {

        iniciarDialogoPersonalizado(falasPistas);

    }


    if (!efeitosAtivos) {

        iniciarDialogoLidia();

        return;

    }


    // REPRODUZIR UM ÁUDIO E AGUARDAR SEU TÉRMINO
    function reproduzirAudio(caminho, aoTerminar) {

        const som = new Audio(caminho);

        som.preload = "auto";

        som.volume = 1;

        let audioFinalizado = false;

        function finalizarAudio() {

            if (audioFinalizado) return;

            audioFinalizado = true;

            som.removeEventListener("ended", finalizarAudio);

            som.removeEventListener("error", finalizarAudio);

            aoTerminar();

        }

        som.addEventListener("ended", finalizarAudio);

        som.addEventListener("error", function() {

            console.error(
                "Erro ao reproduzir áudio:",
                caminho,
                som.error
            );

            finalizarAudio();

        }, { once: true });

        som.play().catch(function(erro) {

            console.error(
                "Erro ao iniciar áudio:",
                caminho,
                erro
            );

            finalizarAudio();

        });

    }


    reproduzirAudio(
        "../assets/audio/porta.mp3",
        function() {

            reproduzirAudio(
                "../assets/audio/passos.mp3",
                function() {

                    iniciarDialogoLidia();

                }
            );

        }
    );

}


/* ========================================
   AGUARDAR O FADE-IN
======================================== */

window.addEventListener("load", function() {

    const possuiFade = document.documentElement
        .classList.contains("fade-in-historia");

    const duracaoFade = possuiFade ? 1500 : 0;

    setTimeout(function() {

        iniciarDialogo();

    }, duracaoFade);

});
