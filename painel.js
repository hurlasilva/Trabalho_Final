
/* ==========================================
   SISTEMA DE PAINEL - SANTA GLÓRIA
========================================== */

let senha = "";

const chavePainel = "painelSantaGloriaDesbloqueado";


/* ==========================================
   VERIFICAR SE O PAINEL JÁ FOI DESTRANCADO
========================================== */

function painelDesbloqueado() {

    return lerProgresso(chavePainel, false) === true;

}


/* ==========================================
   SALVAR DESBLOQUEIO DO PAINEL
========================================== */

function salvarDesbloqueioPainel() {

    salvarProgresso(chavePainel, true);

}


/* ==========================================
   ABRIR PAINEL
========================================== */

function abrirPainel() {

    // SE JÁ ESTIVER DESTRANCADO, IR PARA OUTRA PÁGINA
    if (painelDesbloqueado()) {

        window.location.href = "porta.html";

        return;

    }

    // CASO AINDA ESTEJA TRANCADO, ABRIR TECLADO
    document.getElementById("quadroOverlay").style.display = "flex";

    mostrarObjetivo();

}


/* ==========================================
   FECHAR PAINEL
========================================== */

function fecharPainel() {

    const overlay = document.getElementById("quadroOverlay");

    if (overlay) {

        overlay.style.display = "none";

    }

    limpar();

}


/* ==========================================
   DIGITAR SENHA
========================================== */

function digitar(numero) {

    if (senha.length >= 6) return;

    senha += numero;

    document.getElementById("visor").value = senha;

    if (senha.length === 6) {

        const senhaDigitada = senha;

        setTimeout(() => {

            if (senhaDigitada === "162940") {

                // SALVAR O DESBLOQUEIO
                salvarDesbloqueioPainel();

                // MOSTRAR O SÍMBOLO DENTRO DO PAINEL
                const wrapper = document.querySelector(".quadro-grande-wrapper");

                if (wrapper) {

                    wrapper.classList.add("desbloqueado");

                }

                // LIMPAR A SENHA
                limpar();

            } else {

                alert("SENHA INCORRETA!");

                limpar();

            }

        }, 300);

    }

}


/* ==========================================
   LIMPAR SENHA
========================================== */

function limpar() {

    senha = "";

    const visor = document.getElementById("visor");

    if (visor) {

        visor.value = "";

    }

}


/* ==========================================
   ABRIR PAPEL
========================================== */

function abrirPapel() {

    const overlay = document.getElementById("papelOverlay");

    if (overlay) {

        overlay.style.display = "flex";

    }

}


/* ==========================================
   FECHAR PAPEL
========================================== */

function fecharPapel() {

    const overlay = document.getElementById("papelOverlay");

    if (overlay) {

        overlay.style.display = "none";

    }

}


/* ==========================================
   RESTAURAR ESTADO DO PAINEL
========================================== */

function restaurarPainel() {

    // GARANTIR QUE OS PAINÉIS COMECEM FECHADOS
    const quadroOverlay = document.getElementById("quadroOverlay");

    const papelOverlay = document.getElementById("papelOverlay");

    if (quadroOverlay) {

        quadroOverlay.style.display = "none";

    }

    if (papelOverlay) {

        papelOverlay.style.display = "none";

    }

    // LIMPAR QUALQUER SENHA PARCIAL
    limpar();

    // RESTAURAR O SÍMBOLO SE JÁ FOI DESTRANCADO
    if (painelDesbloqueado()) {

        const wrapper = document.querySelector(".quadro-grande-wrapper");

        if (wrapper) {

            wrapper.classList.add("desbloqueado");

        }

    }

}


/* ==========================================
   FECHAR COM ESC
========================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        fecharPainel();

        fecharPapel();

    }

});


/* ==========================================
   INICIALIZAÇÃO
========================================== */

window.addEventListener("load", restaurarPainel);
