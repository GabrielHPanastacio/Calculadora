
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

    btnPonto.disabled = false;
}

function adicionarNumero(numero) {
    if (visor.textContent === "0" || deveLimparVisor) {
        atualizarVisor(numero);
        deveLimparVisor = false;
    } else {
        atualizarVisor(visor.textContent + numero);
    }

    btnPonto.disabled = visor.textContent.includes(".");
}

function adicionarPonto() {
    if (deveLimparVisor) {
        atualizarVisor("0.");
        deveLimparVisor = false;
        btnPonto.disabled = true;
        return;
    }
    if (!visor.textContent.includes(".")) {
        atualizarVisor(visor.textContent + ".");
        btnPonto.disabled = true;
    }
}

function apagarUltimoDigito() {
    if (deveLimparVisor) return;
    if (visor.textContent.length <= 1) {
        atualizarVisor("0");
    } else {
        atualizarVisor(visor.textContent.slice(0, -1));
    }
    // Reabilita o botão de ponto caso o usuário tenha apagado o "."
    btnPonto.disabled = visor.textContent.includes(".");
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

    btnPonto.disabled = false;
}

function avaliarOperacao() {
    
    if (operadorAtual === null || deveLimparVisor) return;

    segundoNumero = visor.textContent;
    const resultado = operar(operadorAtual, primeiroNumero, segundoNumero);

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

    btnPonto.disabled = false;
}

botoesNumero.forEach(btn => {
    btn.addEventListener("click", () => adicionarNumero(btn.textContent));
});

btnLimpar.addEventListener("click", limparVisor);

const btnPonto = document.getElementById("btn-ponto");
const btnApagar = document.getElementById("btn-apagar");

const botoesOperador = document.querySelectorAll(".btn-operador");
const btnIgual = document.getElementById("btn-igual");

botoesOperador.forEach(btn => {
    btn.addEventListener("click", () => definirOperador(btn.dataset.operador));
});

btnIgual.addEventListener("click", avaliarOperacao);

btnPonto.addEventListener("click", adicionarPonto);
btnApagar.addEventListener("click", apagarUltimoDigito);

window.addEventListener("keydown", (evento) => {
    if (evento.key >= "0" && evento.key <= "9") adicionarNumero(evento.key);
    if (evento.key === "." || evento.key === ",") adicionarPonto();
    if (evento.key === "=" || evento.key === "Enter") {
        evento.preventDefault(); // Evita reacionar o último botão clicado
        avaliarOperacao();
    }
    if (evento.key === "Backspace") apagarUltimoDigito();
    if (evento.key === "Escape") limparVisor();
    if (["+", "-", "*", "/"].includes(evento.key)) definirOperador(evento.key);
});