let nomes = [];
let idades = [];
let resultado = "";

for(let i = 0; i < 9; i++) {
    nomes[i] = prompt("Digite um nome:");
    idades[i] = Number(prompt("Digite a idade:"));
}

for(let i = 0; i < 9; i++) {
    if(idades[i] < 18) {
        resultado += nomes[i] + " - " + idades[i] + " anos\n";
    }
}
alert("Pessoas menores de idade:\n\n" + resultado);