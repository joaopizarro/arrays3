let numeros = [];
let soma = 0;
let media;
let resultado = "";

for(let i = 0; i < 8; i++) {
    numeros[i] = Number(prompt("Digite um número:"));
    soma += numeros[i];
}

media = soma / 8;

for(let i = 0; i < 8; i++) {
    if(numeros[i] > media) {
    resultado += numeros[i] + " "
}
}

alert("Valores acima da média: " + resultado);