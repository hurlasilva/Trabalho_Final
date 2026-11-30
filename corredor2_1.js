
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 2_1
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredor2_1");


/* ==========================================
   VIRAR PARA A ESQUERDA
========================================== */

function virarEsquerda() {

    marcarCenaVisitada("pareEsq1");

    window.location.href = "pare_esq_1.html";

}


/* ==========================================
   VIRAR PARA A DIREITA
========================================== */

function virarDireita() {

    marcarCenaVisitada("pareDir1");

    window.location.href = "pare_dir_1.html";

}


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("corredor1_2");

    window.location.href = "corredor1_2.html";

}


/* ==========================================
   Virar de costas
========================================== */

function voltarCorredor() {

    marcarCenaVisitada("corredor2");

    window.location.href = "corredor2.html";

}
