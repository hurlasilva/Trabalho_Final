
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 2
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredor1_2");


/* ==========================================
   VIRAR PARA A DIREITA
========================================== */

function virarDireita() {

    marcarCenaVisitada("paredeDireita096");

    window.location.href = "paredeDireita096.html";

}


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("corredorVest");

    window.location.href = "corredorVest.html";

}


/* ==========================================
   Virar de costas
========================================== */

function voltarCorredor() {

    marcarCenaVisitada("corredor1_zoom");

    window.location.href = "corredor1_zoom.html";

}
