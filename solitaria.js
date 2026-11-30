const textoDialogo = document.getElementById("textoDialogo");
const caixaDialogo = document.getElementById("caixaDialogo");
const indicadorDialogo = document.getElementById("indicadorDialogo");
const opcoesDialogo = document.getElementById("opcoesDialogo");

const falas = [
    "Depois que Amélia conseguiu tudo o que preciva, ela esperou até de madrugada para ir resgatar sua irmã.",
    "Ela a libertou da solitária, correram juntas tentando fugir o mais rápido possível.",
    "No meio do caminho encontraram um lampião...",
    "O que deseja fazer agora?"
];

let indiceFala = 0;
let dialogoFinalizado = false;

function mostrarFala() {
    textoDialogo.textContent = falas[indiceFala];
}

function proximaFala() {
    if (dialogoFinalizado) return;

    indiceFala++;

    if (indiceFala < falas.length) {
        mostrarFala();
    } else {
        finalizarDialogo();
    }
}

function finalizarDialogo() {
    dialogoFinalizado = true;

    indicadorDialogo.style.display = "none";
    opcoesDialogo.style.display = "flex";
}

function escolherOpcao(opcao) {
    if (opcao === "Tacar fogo e fugir") {
       opcoesDialogo.style.display = "none";
        textoDialogo.textContent =
            "Você decide queimar aquele lugar, dando um fim aquele ciclo...";
    }

    if (opcao === "Fugir") {
        opcoesDialogo.style.display = "none";
        textoDialogo.textContent =
            "Você foge e permite que pessoas inocentes morram...";
    }
}

caixaDialogo.addEventListener("click", proximaFala);

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
        if (!dialogoFinalizado) {
            proximaFala();
        }
    }
});

mostrarFala();