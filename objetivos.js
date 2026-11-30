
/* =====================================
   OBJETIVOS DO JOGO - SANTA GLÓRIA
===================================== */

// ELEMENTOS DA INTERFACE
const objetivoJogo = document.getElementById("objetivoJogo");
const abaObjetivo = document.getElementById("abaObjetivo");
const minimizarObjetivoBotao = document.getElementById("minimizarObjetivo");

// RECUPERAR ESTADO SALVO
let estadoObjetivo = lerProgresso("estadoObjetivo", "fechado");


/* =====================================
   SALVAR ESTADO DO OBJETIVO
===================================== */

function salvarEstadoObjetivo(estado) {

    estadoObjetivo = estado;

    salvarProgresso("estadoObjetivo", estado);

}


/* =====================================
   MOSTRAR OBJETIVO PRINCIPAL
===================================== */

function mostrarObjetivo() {

    objetivoJogo.classList.add("visivel");

    objetivoJogo.classList.remove("minimizado");

    abaObjetivo.classList.remove("visivel");

    salvarEstadoObjetivo("aberto");

}


/* =====================================
   MINIMIZAR OBJETIVO PRINCIPAL
===================================== */

minimizarObjetivoBotao.addEventListener("click", () => {

    objetivoJogo.classList.remove("visivel");

    objetivoJogo.classList.add("minimizado");

    abaObjetivo.classList.add("visivel");

    salvarEstadoObjetivo("minimizado");

});


/* =====================================
   REABRIR OBJETIVO PRINCIPAL
===================================== */

abaObjetivo.addEventListener("click", () => {

    objetivoJogo.classList.remove("minimizado");

    objetivoJogo.classList.add("visivel");

    abaObjetivo.classList.remove("visivel");

    salvarEstadoObjetivo("aberto");

});


/* =====================================
   RESTAURAR OBJETIVO AO CARREGAR
===================================== */

function restaurarObjetivo() {

    // PRIMEIRO, FECHAR A INTERFACE
    objetivoJogo.classList.remove("visivel");

    objetivoJogo.classList.remove("minimizado");

    abaObjetivo.classList.remove("visivel");


    // SE ESTAVA ABERTO OU MINIMIZADO,
    // RETORNAR COMO MINIMIZADO
    if (
        estadoObjetivo === "aberto" ||
        estadoObjetivo === "minimizado"
    ) {

        objetivoJogo.classList.add("minimizado");

        abaObjetivo.classList.add("visivel");

    }

}


// RESTAURAR AO CARREGAR A PÁGINA
window.addEventListener("load", restaurarObjetivo);
