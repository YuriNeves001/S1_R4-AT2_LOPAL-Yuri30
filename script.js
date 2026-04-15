let valorUm = Number(prompt("Insira o valor da sua compra:"));

if (isNaN(valorUm)) {
    alert("Valor inválido!");
} else {
    if (valorUm >= 150) {
        alert(`Você recebeu um desconto de ${valorUm * (2/100).toFixed(2)} o valor da sua compra é de R$${valorUm - valorUm * (2/100).toFixed(2)}`);
    } else {
        alert(`Você ganhou um cashback R$${valorUm * (2/100).toFixed(2)}`);
    }
}