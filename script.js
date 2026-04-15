let altura = Number(prompt("Insira a sua altura em metros:"));

if (isNaN(altura)) {
    alert("Valor inválido!");
} else if(altura >= 1.40) {
    alert("Você pode entrar no brinquedo");
} else{alert("A sua altura é insuficiente!");}