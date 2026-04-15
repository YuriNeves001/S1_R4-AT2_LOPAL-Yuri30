// foi utilizado o "parseInt" para que fosse convertido o texto para número inteiro.

let valorUm = parseInt(prompt("Insira um número inteiro qualquer:"));

// foi utilizado "isNaN" para que fosse aceito somente números.

if (isNaN(valorUm)) {
    alert("O valor inserido é inválido!");

} else {

    // foi utilizado "%" para fazer o cálculo da operação e saber o resto da divisão.
    // foi utilizado "==" para comparar só o valor.
 
    if (valorUm % 2 == 0) {
        alert(`O ${valorUm} é um número par!`);
    } else {
        alert(`O ${valorUm} é um número ímpar!`);
    }
}