
/* =====================================
   SISTEMA DE PROGRESSO - PORTA
===================================== */

// Recuperar o estado salvo da cena
const estadoArmarioSalvo = lerEstadoCena("porta") || {};

// Números iniciais das quatro roletas
let numerosCadeado = estadoArmarioSalvo.numerosCadeado || [0, 0, 0, 0];

// Estados do armário
let armarioDestrancado = estadoArmarioSalvo.armarioDestrancado || false;
let itemRecolhido = estadoArmarioSalvo.itemRecolhido || false;

// Senha correta
const senhaArmario = "1247";

// Identificar qual item está sendo apresentado na janela
let tipoItemAdquirido = "uniforme";


/* =====================================
   SISTEMA DE PROGRESSO DO BAÚ
===================================== */

// Caminhos das imagens
const imagensConstelacoes = [
    
    "../assets/imagens/constelacao2.png",
    "../assets/imagens/constelacao1.png",
    "../assets/imagens/constelacao3.png"
];

// Ordem correta da combinação
// 0 = constelacao2
// 1 = constelacao1
// 2 = constelacao3

const combinacaoCorretaBau = [1, 0, 2];

// Recuperar combinação salva ou iniciar vazia
let combinacaoBau = Array.isArray(estadoArmarioSalvo.combinacaoBau)
    ? [...estadoArmarioSalvo.combinacaoBau]
    : [null, null, null];

// Garantir três posições válidas
if (combinacaoBau.length !== 3) {
    combinacaoBau = [null, null, null];
}

// Estado do baú
let bauDesbloqueado = estadoArmarioSalvo.bauDesbloqueado || false;

// Estado da poção
let pocaoRecolhida = estadoArmarioSalvo.pocaoRecolhida || false;


/* =====================================
   SALVAR PROGRESSO DA CENA
===================================== */

function salvarEstadoArmario() {

    salvarEstadoCena("porta", {

        numerosCadeado: numerosCadeado,

        armarioDestrancado: armarioDestrancado,

        itemRecolhido: itemRecolhido,

        combinacaoBau: combinacaoBau,

        bauDesbloqueado: bauDesbloqueado,

        pocaoRecolhida: pocaoRecolhida

    });

}


/* =====================================
   ABRIR E FECHAR ZOOM DO QUADRO
===================================== */

function abrirZoomQuadro() {

    document.getElementById("zoomQuadro").style.display = "block";

}

function fecharZoomQuadro() {

    document.getElementById("zoomQuadro").style.display = "none";

}


/* =====================================
   ZOOM DA PRANCHETA
===================================== */

function abrirZoomPrancheta() {

    document.getElementById("zoomPrancheta").style.display = "block";

}

function fecharZoomPrancheta() {

    document.getElementById("zoomPrancheta").style.display = "none";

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

    // Se já estiver desbloqueado, abrir a visualização do baú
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
   INICIAR ARRASTE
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

    event.dataTransfer.setData(
        "text/plain",
        JSON.stringify(dados)
    );

    event.dataTransfer.effectAllowed = "move";

}


/* =====================================
   PERMITIR SOLTAR IMAGEM
===================================== */

function permitirSoltar(event) {

    event.preventDefault();

    event.dataTransfer.dropEffect = "move";

}


/* =====================================
   SOLTAR CONSTELAÇÃO EM UMA POSIÇÃO
===================================== */

function soltarConstelacao(event, posicaoDestino) {

    event.preventDefault();

    const dadosArraste = event.dataTransfer.getData("text/plain");

    if (!dadosArraste) {
        return;
    }

    const dados = JSON.parse(dadosArraste);

    const idConstelacao = Number(dados.id);

    const origem = dados.origem;

    // Verificar se o ID é válido
    if (
        !Number.isInteger(idConstelacao) ||
        idConstelacao < 0 ||
        idConstelacao > 2
    ) {
        return;
    }

    // Se a imagem veio da área de disponíveis
    if (origem === "banco") {

        // Não permitir duplicar uma imagem já posicionada
        if (combinacaoBau.includes(idConstelacao)) {
            return;
        }

        // Colocar imagem na posição escolhida
        // Se já houver outra imagem, ela volta para o banco
        combinacaoBau[posicaoDestino] = idConstelacao;

    } else {

        const posicaoOrigem = Number(origem);

        // Verificar se a posição de origem é válida
        if (
            !Number.isInteger(posicaoOrigem) ||
            posicaoOrigem < 0 ||
            posicaoOrigem > 2
        ) {
            return;
        }

        // Não fazer nada se soltar no mesmo espaço
        if (posicaoOrigem === posicaoDestino) {
            return;
        }

        // Trocar as imagens entre os espaços
        const imagemDestino = combinacaoBau[posicaoDestino];

        combinacaoBau[posicaoDestino] =
            combinacaoBau[posicaoOrigem];

        combinacaoBau[posicaoOrigem] = imagemDestino;

    }

    atualizarPainelConstelacoes();

    salvarEstadoArmario();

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

    const dados = JSON.parse(dadosArraste);

    // Se veio do próprio banco, não precisa fazer nada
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

    // Retirar a imagem da posição
    combinacaoBau[posicaoOrigem] = null;

    atualizarPainelConstelacoes();

    salvarEstadoArmario();

}


/* =====================================
   ATUALIZAR PAINEL DAS CONSTELAÇÕES
===================================== */

function atualizarPainelConstelacoes() {

    const slots = document.querySelectorAll(".slot-constelacao");

    slots.forEach((slot, indice) => {

        const area = slot.querySelector(".area-imagem-slot");

        const idConstelacao = combinacaoBau[indice];

        // Limpar o espaço
        area.innerHTML = "";

        // Se estiver vazio, mostrar instrução
        if (idConstelacao === null || idConstelacao === undefined) {

            const texto = document.createElement("span");

            texto.className = "texto-slot";

            texto.textContent = "Arraste aqui";

            area.appendChild(texto);

            return;

        }

        // Criar imagem posicionada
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


    // Atualizar imagens disponíveis
    const banco = document.getElementById("constelacoesDisponiveis");

    banco.innerHTML = "";

    imagensConstelacoes.forEach((caminho, indice) => {

        // Mostrar apenas imagens que não estão nos espaços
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

    // Verificar se todos os espaços estão preenchidos
    if (combinacaoBau.some(imagem => imagem === null)) {

        mensagem.style.color = "#e6bd70";

        mensagem.textContent = "Preencha os três espaços primeiro.";

        return;

    }

    // Verificar sequência
    const combinacaoCorreta = combinacaoBau.every(
        (valor, indice) => valor === combinacaoCorretaBau[indice]
    );


    if (combinacaoCorreta) {

        bauDesbloqueado = true;

        // Salvar progresso
        salvarEstadoArmario();

        // Trocar imagem do baú
        atualizarImagemBau();

        // Fechar painel do cadeado
        fecharBau();

        // Abrir janela de visualização
        abrirJanelaBauAberto();

    } else {

        mensagem.style.color = "#e57373";

        mensagem.textContent =
            "A sequência está incorreta. Tente novamente.";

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

    atualizarEstadoPocao();

    janela.style.display = "flex";

}


function fecharJanelaBau() {

    const janela = document.getElementById("janelaBauAberto");

    if (janela) {

        janela.style.display = "none";

    }

}


/* =====================================
   RECOLHER POÇÃO DO BAÚ
===================================== */

function recolherPocao() {

    if (pocaoRecolhida) {
        return;
    }

    // Verificar se a função do inventário está disponível
    if (typeof adicionarItemInventario !== "function") {

        console.error(
            "A função adicionarItemInventario não foi encontrada."
        );

        return;

    }

    // Adicionar a poção ao inventário existente
    adicionarItemInventario({

        id: "pocao_bau",

        nome: "Poção",

        imagem: "../assets/imagens/pocao.png",

        descricao: "Líquido Amarelo radiotivo, encontrado no baú."

    });

    // Registrar que a poção foi recolhida
    pocaoRecolhida = true;

    salvarEstadoArmario();

    atualizarEstadoPocao();

    // Fechar a janela de visualização do baú
    fecharJanelaBau();

    // Identificar o item que será apresentado
    tipoItemAdquirido = "pocao";

    // Atualizar o conteúdo da janela
    atualizarJanelaItemAdquirido();

    // Exibir a mesma janela utilizada pelo uniforme
    document.getElementById("itemAdquirido").style.display = "flex";

}


/* =====================================
   ATUALIZAR ESTADO VISUAL DA POÇÃO
===================================== */

function atualizarEstadoPocao() {

    const pocao = document.getElementById("pocaoBau");

    const mensagem = document.getElementById("mensagemPocaoBau");

    if (!pocao || !mensagem) {
        return;
    }

    if (pocaoRecolhida) {

        pocao.style.display = "none";

        mensagem.textContent = "Poção recolhida.";

    } else {

        pocao.style.display = "block";

        mensagem.textContent = "Clique na poção para recolhê-la.";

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

    if (tipoItemAdquirido === "pocao") {

        imagem.src = "../assets/imagens/pocao.png";

        imagem.alt = "Poção encontrada";

        nome.textContent = "Poção";

        descricao.textContent =
            "Você encontrou uma poção misteriosa dentro do baú!";

    } else {

        imagem.src = "../assets/imagens/uniforme.png";

        imagem.alt = "Uniforme encontrado";

        nome.textContent = "Uniforme escolar";

        descricao.textContent =
            "Você encontrou um novo uniforme!";

    }

}


/* =====================================
   ABRIR CADEADO DO ARMÁRIO
===================================== */

function abrirCadeado() {

    document.getElementById("cadeadoArmario").style.display = "block";

    const recompensa = document.getElementById("recompensaArmario");

    const mensagem = document.getElementById("mensagemCadeado");

    if (itemRecolhido) {

        document.querySelector(".roletas").style.display = "none";

        document.querySelector(".confirmar-senha").style.display = "none";

        recompensa.style.display = "none";

        mensagem.style.color = "#72d572";

        mensagem.textContent = "Este armário já está vazio.";

    } else if (armarioDestrancado) {

        document.querySelector(".roletas").style.display = "none";

        document.querySelector(".confirmar-senha").style.display = "none";

        recompensa.style.display = "block";

        mensagem.style.color = "#72d572";

        mensagem.textContent = "Cadeado destrancado!";

    } else {

        atualizarNumeros();

        document.querySelector(".roletas").style.display = "flex";

        document.querySelector(".confirmar-senha").style.display = "block";

        recompensa.style.display = "none";

        mensagem.textContent = "";

    }

}


/* =====================================
   FECHAR CADEADO DO ARMÁRIO
===================================== */

function fecharCadeado() {

    document.getElementById("cadeadoArmario").style.display = "none";

}


/* =====================================
   GIRAR UMA ROLETA
===================================== */

function girarNumero(indice, direcao) {

    numerosCadeado[indice] += direcao;

    if (numerosCadeado[indice] > 9) {

        numerosCadeado[indice] = 0;

    }

    if (numerosCadeado[indice] < 0) {

        numerosCadeado[indice] = 9;

    }

    atualizarNumeros();

    salvarEstadoArmario();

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

    let senhaDigitada = numerosCadeado.join("");

    const mensagem = document.getElementById("mensagemCadeado");

    if (senhaDigitada === senhaArmario) {

        mensagem.style.color = "#72d572";

        mensagem.textContent = "Cadeado destrancado!";

        armarioDestrancado = true;

        salvarEstadoArmario();

        document.querySelector(".roletas").style.display = "none";

        document.querySelector(".confirmar-senha").style.display = "none";

        document.getElementById("recompensaArmario").style.display = "block";

    } else {

        mensagem.style.color = "#e57373";

        mensagem.textContent = "Senha incorreta. Tente novamente.";

    }

}


/* =====================================
   RECOLHER ITEM DO ARMÁRIO
===================================== */

function recolherItem() {

    if (itemRecolhido) return;

    itemRecolhido = true;

    salvarEstadoArmario();

    document.getElementById("cadeadoArmario").style.display = "none";

    // Identificar o item adquirido
    tipoItemAdquirido = "uniforme";

    // Atualizar o conteúdo da janela
    atualizarJanelaItemAdquirido();

    // Exibir a janela de item adquirido
    document.getElementById("itemAdquirido").style.display = "flex";

}


/* =====================================
   FECHAR TELA DE ITEM ADQUIRIDO
===================================== */

function fecharItemAdquirido() {

    document.getElementById("itemAdquirido").style.display = "none";

    // Continuar o fluxo do uniforme normalmente
    if (tipoItemAdquirido === "uniforme") {

        iniciarEscolhaUniforme();

    }

}

/* ==========================================
   VISUALIZAÇÃO DE ITENS DO INVENTÁRIO
========================================== */

let itemVisualizadoAtual = null;


/* ==========================================
   ABRIR VISUALIZAÇÃO DO ITEM
========================================== */

function abrirVisualizacaoItem(item) {

    if (!item) return;

    const tela = document.getElementById("visualizacaoItemInventario");

    if (!tela) return;

    itemVisualizadoAtual = item;

    document.getElementById("imagemObjetoInventario").src = item.imagem;

    document.getElementById("imagemObjetoInventario").alt = item.nome;

    document.getElementById("nomeObjetoInventario").textContent = item.nome;

    document.getElementById("descricaoObjetoInventario").textContent =
        item.descricao || "Nenhuma descrição disponível.";

    tela.style.display = "flex";
}


/* ==========================================
   FECHAR VISUALIZAÇÃO DO ITEM
========================================== */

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

const listaObjetosInventario = document.getElementById("listaItensInventario");

if (listaObjetosInventario) {

    listaObjetosInventario.addEventListener("click", function(event) {

        const botao = event.target.closest(".item-inventario");

        if (!botao || !listaObjetosInventario.contains(botao)) return;

        const itens = obterItensSalvosInventario();

        const itemSelecionado = itens.find(
            item => item.nome === botao.title
        );

        if (!itemSelecionado) return;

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

    // Fechar zooms
    document.getElementById("zoomQuadro").style.display = "none";

    document.getElementById("zoomPrancheta").style.display = "none";

    // Fechar cadeados
    document.getElementById("cadeadoArmario").style.display = "none";

    document.getElementById("cadeadoBau").style.display = "none";

    // Fechar janela do baú aberto
    document.getElementById("janelaBauAberto").style.display = "none";

    // Fechar tela de item adquirido
    document.getElementById("itemAdquirido").style.display = "none";

    // Atualizar roletas
    atualizarNumeros();

    // Atualizar combinação do baú
    atualizarPainelConstelacoes();

    // Atualizar imagem do baú
    atualizarImagemBau();

    // Restaurar estado da poção
    atualizarEstadoPocao();

}


// Restaurar elementos assim que a página carregar
window.addEventListener("load", restaurarElementosPorta);
