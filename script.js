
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

