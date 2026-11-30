
/* =====================================
   SISTEMA DE PROGRESSO - PORTA
===================================== */

const estadoPortaSalvo = lerEstadoCena("porta") || {};


/* =====================================
   SISTEMA DO ARMÁRIO
===================================== */

let numerosCadeado = Array.isArray(estadoPortaSalvo.numerosCadeado)
    && estadoPortaSalvo.numerosCadeado.length === 4
    ? estadoPortaSalvo.numerosCadeado.map(numero => {
        const valor = Number(numero);

        return Number.isInteger(valor) && valor >= 0 && valor <= 9
            ? valor
            : 0;
    })
    : [0, 0, 0, 0];

let armarioDestrancado = estadoPortaSalvo.armarioDestrancado || false;
let itemRecolhido = estadoPortaSalvo.itemRecolhido || false;

const senhaArmario = "1247";


/* =====================================
   SISTEMA DE PROGRESSO DO BAÚ
===================================== */

const imagensConstelacoes = [
    "../assets/imagens/constelacao2.png",
    "../assets/imagens/constelacao1.png",
    "../assets/imagens/constelacao3.png"
];

const combinacaoCorretaBau = [1, 0, 2];

let combinacaoBau = Array.isArray(estadoPortaSalvo.combinacaoBau)
    ? [...estadoPortaSalvo.combinacaoBau]
    : [null, null, null];

if (
    combinacaoBau.length !== 3 ||
    combinacaoBau.some(valor =>
        valor !== null &&
        (!Number.isInteger(valor) || valor < 0 || valor > 2)
    ) ||
    new Set(combinacaoBau.filter(valor => valor !== null)).size !==
        combinacaoBau.filter(valor => valor !== null).length
) {
    combinacaoBau = [null, null, null];
}

let bauDesbloqueado = estadoPortaSalvo.bauDesbloqueado || false;

let pocaoRecolhida = estadoPortaSalvo.pocaoRecolhida || false;
let chaveSolitariaRecolhida = estadoPortaSalvo.chaveSolitariaRecolhida || false;
let papelBauRecolhido = estadoPortaSalvo.papelBauRecolhido || false;


/* =====================================
   CONTROLE DO ITEM ADQUIRIDO
===================================== */

let tipoItemAdquirido = "pocao";


/* =====================================
   SALVAR TODO O PROGRESSO DA CENA
===================================== */

function salvarEstadoPorta() {

    salvarEstadoCena("porta", {

        // Armário
        numerosCadeado: numerosCadeado,
        armarioDestrancado: armarioDestrancado,
        itemRecolhido: itemRecolhido,

        // Baú
        combinacaoBau: combinacaoBau,
        bauDesbloqueado: bauDesbloqueado,

        // Itens do baú
        pocaoRecolhida: pocaoRecolhida,
        chaveSolitariaRecolhida: chaveSolitariaRecolhida,
        papelBauRecolhido: papelBauRecolhido

    });

}


/* =====================================
   ABRIR E FECHAR ZOOM DO QUADRO
===================================== */

function abrirZoomQuadro() {

    const zoom = document.getElementById("zoomQuadro");

    if (zoom) {
        zoom.style.display = "block";
    }

}

function fecharZoomQuadro() {

    const zoom = document.getElementById("zoomQuadro");

    if (zoom) {
        zoom.style.display = "none";
    }

}


/* =====================================
   ZOOM DA PRANCHETA
===================================== */

function abrirZoomPrancheta() {

    const zoom = document.getElementById("zoomPrancheta");

    if (zoom) {
        zoom.style.display = "block";
    }

}

function fecharZoomPrancheta() {

    const zoom = document.getElementById("zoomPrancheta");

    if (zoom) {
        zoom.style.display = "none";
    }

}


/* =====================================
   ABRIR CADEADO DO ARMÁRIO
===================================== */

function abrirCadeado() {

    const painel = document.getElementById("cadeadoArmario");
    const recompensa = document.getElementById("recompensaArmario");
    const mensagem = document.getElementById("mensagemCadeado");
    const roletas = document.querySelector("#cadeadoArmario .roletas");
    const confirmar = document.querySelector("#cadeadoArmario .confirmar-senha");

    if (!painel || !recompensa || !mensagem || !roletas || !confirmar) {
        console.error("Elementos do cadeado do armário não encontrados.");
        return;
    }

    painel.style.display = "block";

    if (itemRecolhido) {

        roletas.style.display = "none";
        confirmar.style.display = "none";
        recompensa.style.display = "none";

        mensagem.style.color = "#72d572";
        mensagem.textContent = "Este armário já está vazio.";

        return;

    }

    if (armarioDestrancado) {

        roletas.style.display = "none";
        confirmar.style.display = "none";
        recompensa.style.display = "block";

        mensagem.style.color = "#72d572";
        mensagem.textContent = "Cadeado destrancado!";

        return;

    }

    atualizarNumeros();

    roletas.style.display = "flex";
    confirmar.style.display = "inline-block";
    recompensa.style.display = "none";

    mensagem.textContent = "";

}


/* =====================================
   FECHAR CADEADO DO ARMÁRIO
===================================== */

function fecharCadeado() {

    const painel = document.getElementById("cadeadoArmario");

    if (painel) {
        painel.style.display = "none";
    }

}


/* =====================================
   GIRAR UMA ROLETA
===================================== */

function girarNumero(indice, direcao) {

    if (
        !Number.isInteger(indice) ||
        indice < 0 ||
        indice > 3 ||
        (direcao !== -1 && direcao !== 1) ||
        armarioDestrancado
    ) {
        return;
    }

    numerosCadeado[indice] += direcao;

    if (numerosCadeado[indice] > 9) {
        numerosCadeado[indice] = 0;
    }

    if (numerosCadeado[indice] < 0) {
        numerosCadeado[indice] = 9;
    }

    atualizarNumeros();
    salvarEstadoPorta();

}


/* =====================================
   ATUALIZAR NÚMEROS NA TELA
===================================== */

function atualizarNumeros() {

    for (let i = 0; i < 4; i++) {

        const elemento = document.getElementById("numero" + i);

        if (elemento) {
            elemento.textContent = numerosCadeado[i];
        }

    }

}


/* =====================================
   VERIFICAR SENHA DO ARMÁRIO
===================================== */

function verificarSenha() {

    if (armarioDestrancado) {
        return;
    }

    const mensagem = document.getElementById("mensagemCadeado");
    const roletas = document.querySelector("#cadeadoArmario .roletas");
    const confirmar = document.querySelector("#cadeadoArmario .confirmar-senha");
    const recompensa = document.getElementById("recompensaArmario");

    if (!mensagem || !roletas || !confirmar || !recompensa) {
        return;
    }

    const senhaDigitada = numerosCadeado.join("");

    if (senhaDigitada === senhaArmario) {

        armarioDestrancado = true;

        salvarEstadoPorta();

        mensagem.style.color = "#72d572";
        mensagem.textContent = "Cadeado destrancado!";

        roletas.style.display = "none";
        confirmar.style.display = "none";
        recompensa.style.display = "block";

    } else {

        mensagem.style.color = "#e57373";
        mensagem.textContent = "Senha incorreta. Tente novamente.";

    }

}


/* =====================================
   RECOLHER UNIFORME DO ARMÁRIO
===================================== */

function recolherItem() {

    if (!armarioDestrancado || itemRecolhido) {
        return;
    }

    if (typeof adicionarItemInventario !== "function") {
        console.error("A função adicionarItemInventario não foi encontrada.");
        return;
    }

    adicionarItemInventario({

        id: "uniforme_escolar",
        nome: "Uniforme escolar",
        imagem: "../assets/imagens/uniforme.png",
        descricao: "Um uniforme escolar encontrado dentro do armário."

    });

    itemRecolhido = true;

    salvarEstadoPorta();

    fecharCadeado();

    tipoItemAdquirido = "uniforme";

    atualizarJanelaItemAdquirido();

    const tela = document.getElementById("itemAdquirido");

    if (tela) {
        tela.style.display = "flex";
    }

}


/* =====================================
   ABRIR E FECHAR O BAÚ
===================================== */

function abrirBau() {

    const painel = document.getElementById("cadeadoBau");

    if (!painel) {
        console.error("Painel do baú não encontrado no HTML.");
        return;
    }

    atualizarImagemBau();

    if (bauDesbloqueado) {

        abrirJanelaBauAberto();

        return;

    }

    atualizarPainelConstelacoes();

    const mensagem = document.getElementById("mensagemBau");

    if (mensagem) {
        mensagem.textContent = "";
    }

    painel.style.display = "flex";

}

function fecharBau() {

    const painel = document.getElementById("cadeadoBau");

    if (painel) {
        painel.style.display = "none";
    }

}


/* =====================================
   INICIAR ARRASTE DE CONSTELAÇÃO
===================================== */

function iniciarArraste(event) {

    const imagem = event.target;

    const idConstelacao = Number(imagem.dataset.constelacao);

    const origem = imagem.dataset.slotOrigem !== undefined
        ? imagem.dataset.slotOrigem
        : "banco";

    const dados = {
        id: idConstelacao,
        origem: origem
    };

    event.dataTransfer.setData("text/plain", JSON.stringify(dados));
    event.dataTransfer.effectAllowed = "move";

}


/* =====================================
   PERMITIR SOLTAR IMAGEM
===================================== */

function permitirSoltar(event) {

    event.preventDefault();

    if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "move";
    }

}


/* =====================================
   SOLTAR CONSTELAÇÃO EM UMA POSIÇÃO
===================================== */

function soltarConstelacao(event, posicaoDestino) {

    event.preventDefault();

    if (
        !Number.isInteger(posicaoDestino) ||
        posicaoDestino < 0 ||
        posicaoDestino > 2
    ) {
        return;
    }

    const dadosArraste = event.dataTransfer.getData("text/plain");

    if (!dadosArraste) {
        return;
    }

    let dados;

    try {
        dados = JSON.parse(dadosArraste);
    } catch (erro) {
        console.error("Erro ao interpretar a constelação arrastada.", erro);
        return;
    }

    const idConstelacao = Number(dados.id);
    const origem = dados.origem;

    if (
        !Number.isInteger(idConstelacao) ||
        idConstelacao < 0 ||
        idConstelacao > 2
    ) {
        return;
    }

    if (origem === "banco") {

        if (combinacaoBau.includes(idConstelacao)) {
            return;
        }

        combinacaoBau[posicaoDestino] = idConstelacao;

    } else {

        const posicaoOrigem = Number(origem);

        if (
            !Number.isInteger(posicaoOrigem) ||
            posicaoOrigem < 0 ||
            posicaoOrigem > 2 ||
            posicaoOrigem === posicaoDestino
        ) {
            return;
        }

        const imagemDestino = combinacaoBau[posicaoDestino];

        combinacaoBau[posicaoDestino] = combinacaoBau[posicaoOrigem];
        combinacaoBau[posicaoOrigem] = imagemDestino;

    }

    atualizarPainelConstelacoes();
    salvarEstadoPorta();

}


/* =====================================
   DEVOLVER CONSTELAÇÃO AO BANCO
===================================== */

function devolverConstelacao(event) {

    event.preventDefault();

    const dadosArraste = event.dataTransfer.getData("text/plain");

    if (!dadosArraste) {
        return;
    }

    let dados;

    try {
        dados = JSON.parse(dadosArraste);
    } catch (erro) {
        console.error("Erro ao interpretar a constelação.", erro);
        return;
    }

    if (dados.origem === "banco") {
        return;
    }

    const posicaoOrigem = Number(dados.origem);

    if (
        !Number.isInteger(posicaoOrigem) ||
        posicaoOrigem < 0 ||
        posicaoOrigem > 2
    ) {
        return;
    }

    combinacaoBau[posicaoOrigem] = null;

    atualizarPainelConstelacoes();
    salvarEstadoPorta();

}


/* =====================================
   ATUALIZAR PAINEL DAS CONSTELAÇÕES
===================================== */

function atualizarPainelConstelacoes() {

    const slots = document.querySelectorAll(".slot-constelacao");

    slots.forEach((slot, indice) => {

        const area = slot.querySelector(".area-imagem-slot");

        if (!area) {
            return;
        }

        const idConstelacao = combinacaoBau[indice];

        area.innerHTML = "";

        if (idConstelacao === null || idConstelacao === undefined) {

            const texto = document.createElement("span");

            texto.className = "texto-slot";
            texto.textContent = "Arraste aqui";

            area.appendChild(texto);

            return;

        }

        const imagem = document.createElement("img");

        imagem.src = imagensConstelacoes[idConstelacao];
        imagem.className = "imagem-no-slot";
        imagem.alt = "Constelação " + (idConstelacao + 1);
        imagem.draggable = true;
        imagem.dataset.constelacao = idConstelacao;
        imagem.dataset.slotOrigem = indice;

        imagem.addEventListener("dragstart", iniciarArraste);

        area.appendChild(imagem);

    });


    const banco = document.getElementById("constelacoesDisponiveis");

    if (!banco) {
        return;
    }

    banco.innerHTML = "";

    imagensConstelacoes.forEach((caminho, indice) => {

        if (!combinacaoBau.includes(indice)) {

            const imagem = document.createElement("img");

            imagem.src = caminho;
            imagem.className = "imagem-arrastavel";
            imagem.alt = "Constelação " + (indice + 1);
            imagem.draggable = true;
            imagem.dataset.constelacao = indice;

            imagem.addEventListener("dragstart", iniciarArraste);

            banco.appendChild(imagem);

        }

    });

}


/* =====================================
   VERIFICAR COMBINAÇÃO DO BAÚ
===================================== */

function verificarCombinacaoBau() {

    const mensagem = document.getElementById("mensagemBau");

    if (!mensagem) {
        return;
    }

    if (combinacaoBau.some(imagem => imagem === null)) {

        mensagem.style.color = "#e6bd70";
        mensagem.textContent = "Preencha os três espaços primeiro.";

        return;

    }

    const combinacaoCorreta = combinacaoBau.every(
        (valor, indice) => valor === combinacaoCorretaBau[indice]
    );

    if (combinacaoCorreta) {

        bauDesbloqueado = true;

        salvarEstadoPorta();
        atualizarImagemBau();

        fecharBau();
        abrirJanelaBauAberto();

    } else {

        mensagem.style.color = "#e57373";
        mensagem.textContent = "A sequência está incorreta. Tente novamente.";

    }

}


/* =====================================
   ATUALIZAR IMAGEM DO BAÚ
===================================== */

function atualizarImagemBau() {

    const imagem = document.getElementById("imagemBau");

    if (!imagem) {
        return;
    }

    if (bauDesbloqueado) {

        imagem.src = "../assets/imagens/bauaberto.png";
        imagem.alt = "Baú aberto";

    } else {

        imagem.src = "../assets/imagens/bau.png";
        imagem.alt = "Baú fechado";

    }

}


/* =====================================
   JANELA DO BAÚ ABERTO
===================================== */

function abrirJanelaBauAberto() {

    const janela = document.getElementById("janelaBauAberto");

    if (!janela) {
        console.error("Janela do baú aberto não encontrada.");
        return;
    }

    atualizarEstadoItensBau();

    janela.style.display = "flex";

}

function fecharJanelaBau() {

    const janela = document.getElementById("janelaBauAberto");

    if (janela) {
        janela.style.display = "none";
    }

}


/* =====================================
   RECOLHER POÇÃO
===================================== */

function recolherPocao() {

    recolherItemBau("pocao");

}


/* =====================================
   RECOLHER CHAVE SOLITÁRIA
===================================== */

function recolherChaveSolitaria() {

    recolherItemBau("chave");

}


/* =====================================
   RECOLHER PAPEL DO BAÚ
===================================== */

function recolherPapelBau() {

    recolherItemBau("papel");

}


/* =====================================
   SISTEMA GERAL DE COLETA DO BAÚ
===================================== */

function recolherItemBau(tipo) {

    if (!bauDesbloqueado) {
        return;
    }

    const itens = {

        pocao: {
            recolhido: pocaoRecolhida,
            id: "pocao_bau",
            nome: "Poção",
            imagem: "../assets/imagens/pocao.png",
            descricao: "Um líquido amarelo radioativo, encontrado dentro do baú."
        },

        chave: {
            recolhido: chaveSolitariaRecolhida,
            id: "chave_solitaria",
            nome: "Chave solitária",
            imagem: "../assets/imagens/chavesolitaria.png",
            descricao: "A chave das solitárias, uma peça fundamental para soltar Clarisse."
        },

        papel: {
            recolhido: papelBauRecolhido,
            id: "papel_bau",
            nome: "Papel do baú",
            imagem: "../assets/imagens/papelbau.png",
            descricao: "Um bilhete deixada da Lidia para a Olga."
        }

    };

    const item = itens[tipo];

    if (!item || item.recolhido) {
        return;
    }

    if (typeof adicionarItemInventario !== "function") {

        console.error("A função adicionarItemInventario não foi encontrada.");

        return;

    }

    adicionarItemInventario({

        id: item.id,
        nome: item.nome,
        imagem: item.imagem,
        descricao: item.descricao

    });

    // Atualizar o estado do objeto recolhido.
    if (tipo === "pocao") {
        pocaoRecolhida = true;
    }

    if (tipo === "chave") {
        chaveSolitariaRecolhida = true;
    }

    if (tipo === "papel") {
        papelBauRecolhido = true;
    }

    tipoItemAdquirido = tipo;

    salvarEstadoPorta();

    atualizarEstadoItensBau();

    fecharJanelaBau();

    atualizarJanelaItemAdquirido();

    const tela = document.getElementById("itemAdquirido");

    if (tela) {
        tela.style.display = "flex";
    }

}


/* =====================================
   ATUALIZAR ESTADO VISUAL DOS ITENS
===================================== */

function atualizarEstadoItensBau() {

    const pocao = document.getElementById("pocaoBau");
    const chave = document.getElementById("chaveSolitariaBau");
    const papel = document.getElementById("papelBau");
    const mensagem = document.getElementById("mensagemPocaoBau");

    if (pocao) {
        pocao.style.display = pocaoRecolhida ? "none" : "block";
    }

    if (chave) {
        chave.style.display = chaveSolitariaRecolhida ? "none" : "block";
    }

    if (papel) {
        papel.style.display = papelBauRecolhido ? "none" : "block";
    }

    if (mensagem) {

        const quantidadeRestante = [
            pocaoRecolhida,
            chaveSolitariaRecolhida,
            papelBauRecolhido
        ].filter(recolhido => !recolhido).length;

        if (quantidadeRestante === 0) {
            mensagem.textContent = "Todos os itens foram recolhidos.";
        } else {
            mensagem.textContent = "Clique nos objetos para recolhê-los.";
        }

    }

}


/* =====================================
   ATUALIZAR JANELA DE ITEM ADQUIRIDO
===================================== */

function atualizarJanelaItemAdquirido() {

    const imagem = document.getElementById("imagemItemAdquirido");
    const nome = document.getElementById("nomeItem");
    const descricao = document.getElementById("descricaoItemAdquirido");

    if (!imagem || !nome || !descricao) {
        return;
    }

    const itens = {

        uniforme: {
            imagem: "../assets/imagens/uniforme.png",
            nome: "Uniforme escolar",
            descricao: "Você encontrou um novo uniforme dentro do armário!"
        },

        pocao: {
            imagem: "../assets/imagens/pocao.png",
            nome: "Poção",
            descricao: "Você encontrou uma poção misteriosa dentro do baú!"
        },

        chave: {
            imagem: "../assets/imagens/chavesolitaria.png",
            nome: "Chave solitária",
            descricao: "Você encontrou uma chave antiga dentro do baú."
        },

        papel: {
            imagem: "../assets/imagens/papelbau.png",
            nome: "Papel do baú",
            descricao: "Você encontrou um papel misterioso dentro do baú."
        }

    };

    const item = itens[tipoItemAdquirido];

    if (!item) {
        return;
    }

    imagem.src = item.imagem;
    imagem.alt = item.nome;

    nome.textContent = item.nome;
    descricao.textContent = item.descricao;

}


/* =====================================
   FECHAR TELA DE ITEM ADQUIRIDO
===================================== */

function fecharItemAdquirido() {

    const tela = document.getElementById("itemAdquirido");

    if (tela) {
        tela.style.display = "none";
    }

    // Somente o uniforme inicia a escolha de diálogo.
    if (tipoItemAdquirido === "uniforme") {

        if (typeof iniciarEscolhaUniforme === "function") {

            iniciarEscolhaUniforme();

        } else {

            console.error(
                "A função iniciarEscolhaUniforme não foi encontrada em dialogo2.js."
            );

        }

    }

}


/* ==========================================
   VISUALIZAÇÃO DE ITENS DO INVENTÁRIO
========================================== */

let itemVisualizadoAtual = null;


function abrirVisualizacaoItem(item) {

    if (!item) {
        return;
    }

    const tela = document.getElementById("visualizacaoItemInventario");
    const imagem = document.getElementById("imagemObjetoInventario");
    const nome = document.getElementById("nomeObjetoInventario");
    const descricao = document.getElementById("descricaoObjetoInventario");

    if (!tela || !imagem || !nome || !descricao) {
        return;
    }

    itemVisualizadoAtual = item;

    imagem.src = item.imagem;
    imagem.alt = item.nome;

    nome.textContent = item.nome;

    descricao.textContent =
        item.descricao || "Nenhuma descrição disponível.";

    tela.style.display = "flex";

}


function fecharVisualizacaoItem() {

    const tela = document.getElementById("visualizacaoItemInventario");

    if (tela) {
        tela.style.display = "none";
    }

    itemVisualizadoAtual = null;

}


/* ==========================================
   DETECTAR CLIQUE NOS ITENS DO INVENTÁRIO
========================================== */

const listaObjetosInventario =
    document.getElementById("listaItensInventario");

if (listaObjetosInventario) {

    listaObjetosInventario.addEventListener("click", function(event) {

        const botao = event.target.closest(".item-inventario");

        if (!botao || !listaObjetosInventario.contains(botao)) {
            return;
        }

        if (typeof obterItensSalvosInventario !== "function") {

            console.error("Função obterItensSalvosInventario não encontrada.");

            return;

        }

        const itens = obterItensSalvosInventario();

        const itemSelecionado = itens.find(
            item => item.nome === botao.title
        );

        if (!itemSelecionado) {
            return;
        }

        abrirVisualizacaoItem(itemSelecionado);

    });

}


/* =====================================
   VOLTAR PARA O CORREDOR
===================================== */

function voltarCorredor() {

    window.location.href = "corredor1.html";

}


/* =====================================
   RESTAURAR ELEMENTOS TEMPORÁRIOS
===================================== */

function restaurarElementosPorta() {

    fecharZoomQuadro();
    fecharZoomPrancheta();

    fecharCadeado();
    fecharBau();
    fecharJanelaBau();

    const telaItem = document.getElementById("itemAdquirido");

    if (telaItem) {
        telaItem.style.display = "none";
    }

    const visualizacao = document.getElementById("visualizacaoItemInventario");

    if (visualizacao) {
        visualizacao.style.display = "none";
    }

    atualizarNumeros();
    atualizarPainelConstelacoes();
    atualizarImagemBau();
    atualizarEstadoItensBau();

}


// Restaurar elementos assim que a página carregar.
window.addEventListener("load", restaurarElementosPorta);
