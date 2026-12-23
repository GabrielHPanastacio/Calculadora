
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

// Elementos do DOM
const visor = document.getElementById("visor");
const botoesNumero = document.querySelectorAll(".btn-numero");
const btnLimpar = document.getElementById("btn-limpar");

// Controle de estado do visor
let deveLimparVisor = false;

// Funções de exibição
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

// Eventos
botoesNumero.forEach(btn => {
    btn.addEventListener("click", () => adicionarNumero(btn.textContent));
});

btnLimpar.addEventListener("click", limparVisor);

