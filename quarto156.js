
/* ==========================================
   SISTEMA DE DIÁLOGOS - QUARTO 156
   SANTA GLÓRIA
========================================== */

// IDENTIFICAÇÃO DA CENA
const CENA_DIALOGO_QUARTO156 = "quarto156";


// ==========================================
// ELEMENTOS DA INTERFACE
// ==========================================

const interfaceDialogo = document.getElementById("interfaceDialogo");

const imagemPersonagem = document.getElementById("imagemPersonagem");

const nomePersonagem = document.querySelector(".nome-personagem");

const textoDialogo = document.getElementById("textoPensamento");


// ==========================================
// CONTROLE DA CONVERSA
// ==========================================

let falaAtual = 0;

let falas = [];

let dialogoAtivo = false;

let faseDialogoQuarto = "inativo";


// ==========================================
// CONTROLAR VISIBILIDADE DO INVENTÁRIO
// ==========================================

function controlarInventario(ocultar) {

    const inventario = document.getElementById("inventarioJogador");

    if (!inventario) return;

    inventario.style.display = ocultar ? "none" : "";

}


// ==========================================
// SALVAR ESTADO DO DIÁLOGO
// ==========================================

function salvarEstadoDialogoQuarto() {

    salvarEstadoCena(CENA_DIALOGO_QUARTO156, {

        dialogoQuarto: {

            fase: faseDialogoQuarto,

            falaAtual: falaAtual,

            falas: falas,

            dialogoAtivo: dialogoAtivo

        }

    });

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

    // IMAGEM DA PERSONAGEM

    if (imagemPersonagem) {

        if (fala.imagem) {

            imagemPersonagem.src = fala.imagem;

            imagemPersonagem.alt = fala.nome;

            imagemPersonagem.style.display = "block";

        } else {

            imagemPersonagem.style.display = "none";

        }

    }

    // APLICAR ITÁLICO AOS PENSAMENTOS

    textoDialogo.style.fontStyle = "italic";

    faseDialogoQuarto = "falando";

    salvarEstadoDialogoQuarto();

}


// ==========================================
// INICIAR DIÁLOGO PERSONALIZADO
// ==========================================

function iniciarDialogoPersonalizado(novasFalas) {

    falas = [...novasFalas];

    falaAtual = 0;

    dialogoAtivo = true;

    faseDialogoQuarto = "falando";

    controlarInventario(true);

    interfaceDialogo.style.display = "block";

    mostrarFala();

}


// ==========================================
// PENSAMENTOS INICIAIS DE AMÉLIA
// ==========================================

function iniciarPensamentosAmelia() {

    const imagemAmelia = "../assets/imagens/personagem.png";

    const pensamentos = [

        {
            nome: "Amélia",
            imagem: imagemAmelia,
            texto: "..."
        },

        {
            nome: "Amélia",
            imagem: imagemAmelia,
            texto: "Há duas pessoas saindo... Este deve ser um dos quartos dos pacientes."
        },

        {
            nome: "Amélia",
            imagem: imagemAmelia,
            texto: "Há alguém naquela cama? Hmm... Parece ter uma identificação: Ágata Martins."
        },

        {
            nome: "Amélia",
            imagem: imagemAmelia,
            texto: "Bem, vamos começar com a encenação de novo."
        }

    ];


    // VERIFICAR SE A IMAGEM FOI CARREGADA

    const imagemTemporaria = new Image();

    imagemTemporaria.onload = function() {

        iniciarDialogoPersonalizado(pensamentos);

    };

    imagemTemporaria.onerror = function() {

        console.error("Não foi possível carregar a imagem de Amélia.");

        iniciarDialogoPersonalizado(pensamentos);

    };

    imagemTemporaria.src = imagemAmelia;

}


// ==========================================
// AVANÇAR PARA A PRÓXIMA FALA
// ==========================================

function proximaFala() {

    if (!dialogoAtivo) return;

    falaAtual++;

    if (falaAtual >= falas.length) {

        finalizarDialogo();

        return;

    }

    mostrarFala();

}


// ==========================================
// FINALIZAR DIÁLOGO
// ==========================================

function finalizarDialogo() {

    dialogoAtivo = false;

    interfaceDialogo.style.display = "none";

    falaAtual = 0;

    faseDialogoQuarto = "concluido";

    // RETIRAR O ITÁLICO

    textoDialogo.style.fontStyle = "normal";

    // DEVOLVER O INVENTÁRIO

    controlarInventario(false);

    salvarEstadoDialogoQuarto();

}


// ==========================================
// AVANÇAR COM CLIQUE
// ==========================================

document.addEventListener("click", function(event) {

    if (!dialogoAtivo) return;

    if (
        event.target.closest("button") ||
        event.target.closest("input")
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
// RESTAURAR ESTADO DO DIÁLOGO
// ==========================================

function restaurarDialogoQuarto() {

    const estadoCena = lerEstadoCena(CENA_DIALOGO_QUARTO156);

    const estado = estadoCena.dialogoQuarto;


    // PRIMEIRA ENTRADA NA CENA

    if (!estado || !estado.fase) {

        iniciarPensamentosAmelia();

        return;

    }


    faseDialogoQuarto = estado.fase;

    falaAtual = Number.isInteger(estado.falaAtual)
        ? estado.falaAtual
        : 0;

    falas = Array.isArray(estado.falas)
        ? estado.falas
        : [];


    // RETOMAR DIÁLOGO EM ANDAMENTO

    if (faseDialogoQuarto === "falando") {

        dialogoAtivo = true;

        controlarInventario(true);

        interfaceDialogo.style.display = "block";

        mostrarFala();

        return;

    }


    // DIÁLOGO JÁ CONCLUÍDO

    if (faseDialogoQuarto === "concluido") {

        dialogoAtivo = false;

        interfaceDialogo.style.display = "none";

        controlarInventario(false);

        return;

    }


    iniciarPensamentosAmelia();

}


// ==========================================
// INICIAR APÓS CARREGAR A PÁGINA
// ==========================================

window.addEventListener("load", function() {

    restaurarDialogoQuarto();

});
