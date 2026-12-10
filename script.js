// Seleciona os elementos HTML da calculadora
const resultado = document.getElementById("resultado");
const operacao = document.getElementById("operacao");
const botoes = document.querySelectorAll(".botoes button");

// Variáveis responsáveis pelo controle dos cálculos
let valorAtual = "0";
let valorAnterior = null;
let operador = null;
let novoNumero = false;

// Símbolos das operações matemáticas
const simbolos = {
    "+": "+",
    "-": "-",
    "*": "x",
    "/": "÷",
};

// Atualiza os números apresentados no visor 
function atualizarVisor() {
    resultado.textContent = valorAtual.replace(".", ",");
}

// Adiciona números ao visor 
function adicionarNumero(numero) {
    if (novoNumero || valorAtual === "Erro") {
        valorAtual = "0";
        novoNumero = false;
    }

    if (valorAtual === "0") {
        valorAtual = numero;
    } else if (valorAtual.length < 15) {
        valorAtual += numero;
    }
    atualizarVisor();
}

// Adiciona uma casa decimal 
function adicionarDecimal() {
    if (novoNumero || valorAtual === "Erro") {
        valorAtual = "0";
        novoNumero = false;
    }

    if (!valorAtual.includes(".")) {
        valorAtual += ".";
    }

    atualizarVisor();
}

// Limpa todos os dados da calculadora
function limpar() {
    valorAtual = "0";
    valorAnterior = null;
    operador = null;
    novoNumero = false;

    operacao.textContent = "";
    atualizarVisor();
}

// Inverte o sinal do número
function inverterSinal() {
    if (valorAtual === "Error") return;

    valorAtual = String(Number(valorAtual) * -1);
    atualizarVisor();
}

// Converte o número em porcentagem 
function porcentagem() {
    if (valorAtual === "Error") return;

    valorAtual = String(Number(valorAtual) / 100);
    atualizarVisor();
}

// Armazena a operação matemática escolhida
function selecionarOperador(novoOperador) {
    if (valorAtual === "Error") return;

    if (operador !== null && !novoNumero) {
        calcular();
    }

    if (valorAtual === "Error") return;

    valorAnterior = Number(valorAtual);
    operador = novoOperador;
    novoNumero = true;

    operacao.textContent =
        valorAtual.replace(".",",") + " " + simbolos[operador];
}

// Executa as operações matemáticas
function calcular() {
    if (operador === null || valorAnterior === null || novoNumero) {
        return;
    }

    const numeroAtual = Number(valorAtual);
    let total;

    switch (operador) {
        case "+":
            total = valorAnterior + numeroAtual;
            break;

        case "-":
            total = valorAnterior - numeroAtual;
            break;
        
        case "*":
            total = valorAnterior * numeroAtual;
            break;

        case "/":
            // Impede a divisão por zero
            if (numeroAtual === 0) {
                limpar();
                valorAtual = "Erro";
                operacao.textContent = "Divisão  por zero";
                atualizarVisor();
                return;
            }

            total = valorAnterior / numeroAtual;
            break;

    }

    // Exibe a operação realizada 
    operacao.textContent =
       String(valorAnterior).replace(".", ",")+ " " +
       simbolos[operador] + " " +
       valorAtual.replace(".", ",") + " =";

    // Reduz imprecisões de ponto flutuante
    valorAtual = Number.isFinite(total)
        ? String(Number(total.toPrecision(12)))
        : "Erro";

    valorAnterior = null;
    operador = null;
    novoNumero = true;

    atualizarVisor();
}

// Identifica a função de cada botão 
function executarAcao(valor) {
    if (/^[0-9]$/.test(valor)) {
        adicionarNumero(valor);
    } else if (valor === ".") {
        adicionarDecimal();
    } else if (valor === "AC") {
        limpar();
    } else if (valor === "±") {
        inverterSinal();
    } else if (valor === "%") {
        porcentagem();
    } else if (valor === "=") {
        calcular();
    } else if (["+", "-", "*", "/"].includes(valor)) {
        selecionarOperador(valor);
    }
}

// Adiciona eventos de clique aos botões 
botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        executarAcao(botao.dataset.valor);
    });
});

// Permite utilizar a calculadora pelo teclado
document.addEventListener("keydown", function (evento) {
    const tecla = evento.key;

    if (/^[0-9]$/.test(tecla) ||
        ["+", "-", "*", "/", ".", "%", "="].includes(tecla)) {
        evento.preventDefault();
        executarAcao(tecla);
    } else if (tecla === ",") {
        evento.preventDefault();
        executarAcao(".");
    } else if (tecla === "Enter") {
        evento.preventDefault();
        executarAcao("=");
    } else if (tecla === "Escape" || tecla === "Delete") {
        evento.preventDefault();
        limpar();
    } else if (tecla === "Backspace") {
        evento.preventDefault();

        if (valorAtual === "Erro" || novoNumero) {
            limpar();
        } else {
            valorAtual = valorAtual.slice(0, -1);

            if (valorAtual === "" || valorAtual === "-") {
                valorAtual = "0";
            }

            atualizarVisor();
        }
    }
});

// Inicializa o visor da calculadora 
atualizarVisor();
