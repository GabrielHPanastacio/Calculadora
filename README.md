# Calculadora

Calculadora web desenvolvida em **HTML**, **CSS** e **JavaScript puro** como projeto final do módulo _Foundations_ do **The Odin Project**.

🔗 **Acesse o projeto online:** [https://github.com/GabrielHPanastacio/Calculadora]

## Funcionalidades

- Operações básicas: adição, subtração, multiplicação e divisão.
- Avaliação encadeada de um par por vez (ex.: `12 + 7 - 1 = 18`).
- Arredondamento automático de decimais longos para não estourar o visor.
- Proteção contra erros:
  - Mensagem personalizada ao tentar dividir por `0` sem travar a aplicação.
  - Ignora operadores consecutivos sem avaliar incorretamente.
  - Ignora `=` pressionado antes de completar a operação.
  - Inicia um novo cálculo ao digitar um número após exibir um resultado.
- Suporte a números decimais (`.`), bloqueando mais de um ponto por número.
- Botão de apagar último dígito (`⌫`) e botão limpar (`C`).
- Suporte completo ao teclado físico (`0-9`, `+`, `-`, `*`, `/`, `.` ou `,`, `Enter`/`=`, `Backspace` e `Esc`).

## Tecnologias utilizadas

- HTML5
- CSS3 (Grid e Flexbox)
- JavaScript (ES6+ / manipulação de DOM)

## Como executar localmente

1. Clone o repositório:
   ```bash
   git clone git@github.com:SEU-USUARIO/calculadora.git
   ```
