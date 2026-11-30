
/* ==========================================
   SISTEMA DE DIÁLOGOS - PORTA
   SANTA GLÓRIA
========================================== */

// IDENTIFICAÇÃO DA CENA
const CENA_DIALOGO_PORTA = "porta";


// ELEMENTOS DA INTERFACE
const interfaceDialogo = document.getElementById("interfaceDialogo");
const imagemPersonagem = document.getElementById("imagemPersonagem");
const nomePersonagem = document.querySelector(".nome-personagem");
const textoDialogo = document.querySelector(".texto-dialogo");

// ELEMENTOS DAS ESCOLHAS
const opcoesDialogo = document.getElementById("opcoesDialogo");
const apresentacaoUniforme = document.getElementById("apresentacaoUniforme");


// CONTROLE DA CONVERSA
let falaAtual = 0;
let falas = [];

let dialogoAtivo = false;
let dialogoUniformeFinalizado = false;

let escolhaAmelia = 0;
let etapaConversa = 0;

let uniformeEscolhido = null;

// Identifica qual parte da cena está acontecendo
let faseDialogoPorta = "inativo";


// ==========================================
// SALVAR ESTADO COMPLETO DO DIÁLOGO
// ==========================================

function salvarEstadoDialogoPorta() {

    salvarEstadoCena(CENA_DIALOGO_PORTA, {

        dialogoPorta: {

            fase: faseDialogoPorta,

            falaAtual: falaAtual,

            falas: falas,

            dialogoAtivo: dialogoAtivo,

            dialogoUniformeFinalizado: dialogoUniformeFinalizado,

            escolhaAmelia: escolhaAmelia,

            etapaConversa: etapaConversa,

            uniformeEscolhido: uniformeEscolhido

        }

    });

}


// ==========================================
// CONTROLAR VISIBILIDADE DO INVENTÁRIO
// ==========================================

function controlarInventario(ocultar) {

    const inventario = document.getElementById("inventarioJogador");

    if (!inventario) return;

    inventario.style.display = ocultar ? "none" : "";

}


// ==========================================
// MOSTRAR UMA FALA
// ==========================================

function mostrarFala() {

    if (falaAtual >= falas.length) {

        finalizarDialogo();

        return;
    }

    const fala = falas[falaAtual];

    nomePersonagem.textContent = fala.nome;
    textoDialogo.textContent = fala.texto;

    if (imagemPersonagem) {

        imagemPersonagem.src = fala.imagem;
        imagemPersonagem.alt = fala.nome;

        imagemPersonagem.style.display = "block";

    }

    faseDialogoPorta = "falando";

    // Salva a fala atualmente exibida
    salvarEstadoDialogoPorta();

}


// ==========================================
// INICIAR DIÁLOGO PERSONALIZADO
// ==========================================

function iniciarDialogoPersonalizado(novasFalas) {

    falas = [...novasFalas];

    falaAtual = 0;
    dialogoAtivo = true;

    faseDialogoPorta = "falando";

    controlarInventario(true);

    if (opcoesDialogo) {
        opcoesDialogo.style.display = "none";
    }

    interfaceDialogo.style.display = "block";

    mostrarFala();

}


// ==========================================
// REPRODUZIR SOM E INICIAR NOVO DIÁLOGO
// ==========================================

function reproduzirSomEIniciarDialogo() {

    const arquivoSom = "../assets/audio/porta.mp3";

    controlarInventario(true);

    interfaceDialogo.style.display = "none";
    dialogoAtivo = false;

    // Registra que a conversa está aguardando a fala de Iara
    faseDialogoPorta = "aguardandoIara";

    salvarEstadoDialogoPorta();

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


// ==========================================
// INICIAR CONVERSA COM IARA
// ==========================================

function iniciarProximoDialogo() {

    const imagemIara = "../assets/imagens/Iara.png";

    etapaConversa = 0;
    escolhaAmelia = 0;

    const novasFalas = [

        {
            nome: "???",
            imagem: imagemIara,
            texto: "..."
        },

        {
            nome: "???",
            imagem: imagemIara,
            texto: "Por que você está aqui?"
        }

    ];

    const imagemTemporaria = new Image();

    imagemTemporaria.onload = function() {

        iniciarDialogoPersonalizado(novasFalas);

    };

    imagemTemporaria.onerror = function() {

        console.error("Não foi possível carregar a imagem da Iara.");

        iniciarDialogoPersonalizado(novasFalas);

    };

    imagemTemporaria.src = imagemIara;

}


// ==========================================
// AVANÇAR PARA A PRÓXIMA FALA
// ==========================================

function proximaFala() {

    if (!dialogoAtivo) return;

    falaAtual++;

    if (falaAtual >= falas.length) {

        // FINALIZAÇÃO DO DIÁLOGO APÓS O UNIFORME
        if (dialogoUniformeFinalizado) {

            finalizarDialogo();

            return;
        }

        // PRIMEIRA ETAPA DE ESCOLHAS
        if (etapaConversa === 0) {

            mostrarEscolhasAmelia();

            return;
        }

        // SEGUNDA ETAPA DE ESCOLHAS
        if (etapaConversa === 1) {

            mostrarEscolhasAmelia();

            return;
        }

        // TERCEIRA ETAPA DE ESCOLHAS
        if (etapaConversa === 2) {

            mostrarEscolhasAmelia();

            return;
        }

        finalizarDialogo();

        return;
    }

    mostrarFala();

}


// ==========================================
// MOSTRAR ESCOLHAS DE AMÉLIA
// ==========================================

function mostrarEscolhasAmelia() {

    dialogoAtivo = false;

    faseDialogoPorta = "escolhas";

    nomePersonagem.textContent = "Amélia";

    if (imagemPersonagem) {

        imagemPersonagem.src = "../assets/imagens/personagem.png";
        imagemPersonagem.alt = "Amélia";

        imagemPersonagem.style.display = "block";

    }

    // PRIMEIRA ETAPA
    if (etapaConversa === 0) {

        textoDialogo.textContent = "O que devo responder?";

        opcoesDialogo.innerHTML = `

            <button onclick="escolherRespostaAmelia(0)">

                Eu? É…, eu estou procurando o papel de medicação da Ágata,
                me pediram pra dar a medicação dela agora, mas não encontro em
                lugar nenhum.

            </button>

            <button onclick="escolherRespostaAmelia(1)">

                Eu... Cheguei atrasada! Mas precisava das medicações da Ágata,
                então tentei procurar aqui... Não achei e estava indo para a
                sala de experimentos.

            </button>

        `;

    }

    // SEGUNDA ETAPA
    else if (etapaConversa === 1) {

        textoDialogo.textContent = "O que devo responder agora?";

        opcoesDialogo.innerHTML = `

            <button onclick="escolherRespostaAmelia(0)">

                Você me ajudaria? Muito Obrigada!

            </button>

            <button onclick="escolherRespostaAmelia(1)">

                Sério? Quer dizer... Claro, eu adoraria.

            </button>

        `;

    }

    // TERCEIRA ETAPA
    else if (etapaConversa === 2) {

        textoDialogo.textContent = "O que devo fazer?";

        opcoesDialogo.innerHTML = `

            <button type="button" onclick="escolherRespostaAmelia(0)">

                Seguir Iara

            </button>

        `;

    }

    opcoesDialogo.style.display = "flex";

    interfaceDialogo.style.display = "block";

    // Registra qual escolha está sendo apresentada
    salvarEstadoDialogoPorta();

}


// ==========================================
// ESCOLHER RESPOSTA DE AMÉLIA
// ==========================================

function escolherRespostaAmelia(opcao) {

    escolhaAmelia = opcao;

    opcoesDialogo.style.display = "none";


    // PRIMEIRA ESCOLHA
    if (etapaConversa === 0) {

        etapaConversa = 1;

        iniciarDialogoPersonalizado([

            {
                nome: "???",
                imagem: "../assets/imagens/Iara.png",

                texto: escolhaAmelia === 0

                    ? "Talvez esteja na sala de experimentos, esse hospital sempre é bagunçado, as coisas nunca estão no lugar certo."

                    : "Atrasada? Sei, mas tem razão, deve estar por lá."
            },

            {
                nome: "???",
                imagem: "../assets/imagens/Iara.png",
                texto: "Bem, gostaria de ajuda para encontrá-lo?"
            }

        ]);

        return;

    }


    // SEGUNDA ESCOLHA
    if (etapaConversa === 1) {

        etapaConversa = 2;

        iniciarDialogoPersonalizado([

            {
                nome: "???",
                imagem: "../assets/imagens/Iara.png",

                texto: escolhaAmelia === 0

                    ? "Não precisa agradecer. Só espero que encontre logo a medicação."

                    : "Certo, apenas me acompanhe."
            },

            {
                nome: "Iara",
                imagem: "../assets/imagens/Iara.png",
                texto: "Ah, mas antes que eu me esqueça... Meu nome é Iara. Você não pareceu me reconhecer."
            }

        ]);

        return;

    }


    // TERCEIRA ESCOLHA
    if (etapaConversa === 2) {

        seguirIara();

        return;

    }

}


// ==========================================
// FINALIZAR DIÁLOGO
// ==========================================

function finalizarDialogo() {

    dialogoAtivo = false;

    interfaceDialogo.style.display = "none";

    falaAtual = 0;

    if (dialogoUniformeFinalizado) {

        dialogoUniformeFinalizado = false;

        reproduzirSomEIniciarDialogo();

    } else {

        faseDialogoPorta = "inativo";

        salvarEstadoDialogoPorta();

        controlarInventario(false);

    }

}


// ==========================================
// INICIAR ESCOLHA DO UNIFORME
// ==========================================

function iniciarEscolhaUniforme() {

    dialogoAtivo = false;

    faseDialogoPorta = "escolhaUniforme";

    controlarInventario(true);

    interfaceDialogo.style.display = "block";

    if (imagemPersonagem) {

        imagemPersonagem.style.display = "none";

    }

    nomePersonagem.textContent = "Amélia";

    textoDialogo.textContent =
        "Um uniforme... Será que devo experimentar?";

    opcoesDialogo.innerHTML = `

        <button type="button" onclick="escolherUniforme(0)">
            Acho que devo experimentar este uniforme.
        </button>

        <button type="button" onclick="escolherUniforme(1)">
            Finalmente, algo que pode me ajudar a passar despercebida.
        </button>

    `;

    opcoesDialogo.style.display = "flex";

    salvarEstadoDialogoPorta();

}


// ==========================================
// ESCOLHER UMA OPÇÃO DO UNIFORME
// ==========================================

function escolherUniforme(opcao) {

    if (opcao !== 0 && opcao !== 1) return;

    uniformeEscolhido = opcao;

    opcoesDialogo.style.display = "none";

    const escolhas = [

        "Acho que devo experimentar este uniforme.",

        "Finalmente, algo que pode me ajudar a passar despercebida."

    ];

    faseDialogoPorta = "apresentacaoUniforme";

    textoDialogo.textContent = escolhas[opcao];

    salvarEstadoDialogoPorta();

    setTimeout(function() {

        interfaceDialogo.style.display = "none";

        apresentacaoUniforme.style.display = "flex";

    }, 900);

}


// ==========================================
// INICIAR DIÁLOGO DEPOIS DO UNIFORME
// ==========================================

function iniciarDialogoAposUniforme() {

    apresentacaoUniforme.style.display = "none";

    dialogoUniformeFinalizado = true;

    iniciarDialogoPersonalizado([

        {
            nome: "Amélia",
            imagem: "../assets/imagens/personagem.png",
            texto: "Finalmente, agora posso segu-"
        }

    ]);

}


// ==========================================
// FECHAR APRESENTAÇÃO DO UNIFORME
// ==========================================

function fecharApresentacaoUniforme(event) {

    if (event) {

        event.stopPropagation();

    }

    iniciarDialogoAposUniforme();

}


// ==========================================
// AVANÇAR COM CLIQUE
// ==========================================

document.addEventListener("click", function(event) {

    if (!dialogoAtivo) return;

    if (
        event.target.closest("button") ||
        event.target.closest("input") ||
        event.target.closest("#apresentacaoUniforme")
    ) {

        return;

    }

    proximaFala();

});


// ==========================================
// AVANÇAR COM ENTER OU ESPAÇO
// ==========================================

document.addEventListener("keydown", function(event) {

    if (!dialogoAtivo) return;

    if (event.repeat) return;

    if (
        event.key === "Enter" ||
        event.code === "Space"
    ) {

        event.preventDefault();

        proximaFala();

    }

});


// ==========================================
// SEGUIR IARA E IR PARA A PRÓXIMA CENA
// ==========================================

function seguirIara() {

    dialogoAtivo = false;

    faseDialogoPorta = "concluido";

    salvarEstadoDialogoPorta();

    controlarInventario(true);

    interfaceDialogo.style.display = "none";

    const transicao = document.getElementById("transicaoCena");
    const somPassos = document.getElementById("somPassos");

    // ESCURECER A TELA
    if (transicao) {
        transicao.classList.add("ativa");
    }

    // AGUARDAR O ESCURECIMENTO
    setTimeout(function() {

        if (!somPassos) {

            window.location.href = "corredor1.html";

            return;

        }

        somPassos.currentTime = 0;

        // QUANDO O ÁUDIO TERMINAR
        somPassos.addEventListener("ended", function() {

            window.location.href = "corredor1.html";

        }, { once: true });

        // CASO OCORRA ERRO NO ÁUDIO
        somPassos.addEventListener("error", function() {

            window.location.href = "corredor1.html";

        }, { once: true });

        somPassos.play().catch(function(erro) {

            console.error("Erro ao reproduzir o som de passos:", erro);

            window.location.href = "corredor1.html";

        });

    }, 1500);

}


// ==========================================
// RESTAURAR ESTADO DO DIÁLOGO
// AO VOLTAR PARA A PÁGINA
// ==========================================

function restaurarDialogoPorta() {

    const estadoCena = lerEstadoCena(CENA_DIALOGO_PORTA);

    const estado = estadoCena.dialogoPorta;

    // Não existe diálogo salvo
    if (!estado || !estado.fase) {
        return;
    }

    faseDialogoPorta = estado.fase;

    falaAtual = Number.isInteger(estado.falaAtual)
        ? estado.falaAtual
        : 0;

    falas = Array.isArray(estado.falas)
        ? estado.falas
        : [];

    etapaConversa = Number.isInteger(estado.etapaConversa)
        ? estado.etapaConversa
        : 0;

    escolhaAmelia = Number.isInteger(estado.escolhaAmelia)
        ? estado.escolhaAmelia
        : 0;

    dialogoUniformeFinalizado =
        estado.dialogoUniformeFinalizado === true;

    uniformeEscolhido = estado.uniformeEscolhido ?? null;


    // ESCONDER ELEMENTOS TEMPORÁRIOS
    if (apresentacaoUniforme) {
        apresentacaoUniforme.style.display = "none";
    }

    if (opcoesDialogo) {
        opcoesDialogo.style.display = "none";
    }


    // RETOMAR UMA CONVERSA EM ANDAMENTO
    if (faseDialogoPorta === "falando") {

        dialogoAtivo = true;

        controlarInventario(true);

        interfaceDialogo.style.display = "block";

        if (falaAtual >= 0 && falaAtual < falas.length) {

            mostrarFala();

        } else {

            finalizarDialogo();

        }

        return;

    }


    // RETOMAR UMA ETAPA DE ESCOLHAS
    if (faseDialogoPorta === "escolhas") {

        dialogoAtivo = false;

        controlarInventario(true);

        interfaceDialogo.style.display = "block";

        mostrarEscolhasAmelia();

        return;

    }


    // RETOMAR A ESCOLHA DO UNIFORME
    if (faseDialogoPorta === "escolhaUniforme") {

        dialogoAtivo = false;

        iniciarEscolhaUniforme();

        return;

    }


    // SE A APRESENTAÇÃO ESTAVA ABERTA,
    // CONTINUAR APÓS ELA, SEM REABRI-LA
    if (faseDialogoPorta === "apresentacaoUniforme") {

        iniciarDialogoAposUniforme();

        return;

    }


    // SE ESTAVA AGUARDANDO O DIÁLOGO DE IARA,
    // CONTINUAR DIRETAMENTE, SEM REPETIR O ÁUDIO
    if (faseDialogoPorta === "aguardandoIara") {

        iniciarProximoDialogo();

        return;

    }


    // CONVERSA JÁ CONCLUÍDA
    if (
        faseDialogoPorta === "concluido" ||
        faseDialogoPorta === "inativo"
    ) {

        dialogoAtivo = false;

        interfaceDialogo.style.display = "none";

        controlarInventario(false);

    }

}


// ==========================================
// RESTAURAR APÓS CARREGAR A PÁGINA
// ==========================================

window.addEventListener("load", function() {

    restaurarDialogoPorta();

});
