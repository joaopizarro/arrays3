let nomes = [];
let listanomes = "";

for(let i = 0; i < 7; i++) {
    nomes[i] = prompt("Digite um nome:");
}

for(let i = nomes.length - 1; i >= 0; i--) {
    listanomes += nomes[i] + "\n";
}

alert("Lista dos nomes: " + listanomes);