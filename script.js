
function adicionar(a, b) {
    return a + b;
}

function subtrair(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Boa tentativa, mas não vai quebrar!";
    }
    return a / b;
}

let primeiroNumero = "";
let operadorAtual = null;
let segundoNumero = "";

function operar(operador, num1, num2) {
    const a = Number(num1);
    const b = Number(num2);

    switch (operador) {
        case "+":
            return adicionar(a, b);
        case "-":
            return subtrair(a, b);
        case "*":
            return multiplicar(a, b);
        case "/":
            return dividir(a, b);
        default:
            return null;
    }
}

const visor = document.getElementById("visor");
const botoesNumero = document.querySelectorAll(".btn-numero");
const btnLimpar = document.getElementById("btn-limpar");

let deveLimparVisor = false;

function atualizarVisor(valor) {
    visor.textContent = valor;
}

function limparVisor() {
    primeiroNumero = "";
    segundoNumero = "";
    operadorAtual = null;
    deveLimparVisor = false;
    atualizarVisor("0");
}

function adicionarNumero(numero) {
    if (visor.textContent === "0" || deveLimparVisor) {
        atualizarVisor(numero);
        deveLimparVisor = false;
    } else {
        atualizarVisor(visor.textContent + numero);
    }
}

function arredondarResultado(numero) {
    return Math.round(numero * 1000) / 1000;
}

function definirOperador(operador) {
   
    if (operadorAtual !== null && !deveLimparVisor) {
        avaliarOperacao();
    }
    primeiroNumero = visor.textContent;
    operadorAtual = operador;
    deveLimparVisor = true;
}

function avaliarOperacao() {
    
    if (operadorAtual === null || deveLimparVisor) return;

    segundoNumero = visor.textContent;
    const resultado = operar(operadorAtual, primeiroNumero, segundoNumero);

    // Trata a mensagem sarcástica da divisão por 0
    if (typeof resultado === "string") {
        atualizarVisor(resultado);
        primeiroNumero = "";
        operadorAtual = null;
        deveLimparVisor = true;
        return;
    }

    const resultadoFormatado = arredondarResultado(resultado);
    atualizarVisor(resultadoFormatado);
    primeiroNumero = String(resultadoFormatado);
    operadorAtual = null;
    deveLimparVisor = true;
}

// Eventos
botoesNumero.forEach(btn => {
    btn.addEventListener("click", () => adicionarNumero(btn.textContent));
});

btnLimpar.addEventListener("click", limparVisor);

const botoesOperador = document.querySelectorAll(".btn-operador");
const btnIgual = document.getElementById("btn-igual");

botoesOperador.forEach(btn => {
    btn.addEventListener("click", () => definirOperador(btn.dataset.operador));
});

btnIgual.addEventListener("click", avaliarOperacao);