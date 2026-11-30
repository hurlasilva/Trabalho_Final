
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 1
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredor1");


/* ==========================================
   VIRAR PARA A ESQUERDA
========================================== */

function virarEsquerda() {

    marcarCenaVisitada("paredeEsquerda");

    window.location.href = "paredeEsquerda.html";

}


/* ==========================================
   VIRAR PARA A DIREITA
========================================== */

function virarDireita() {

    marcarCenaVisitada("paredeDireita");

    window.location.href = "paredeDireita.html";

}


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("corredor1_zoom");

    window.location.href = "corredor1_zoom.html";

}
