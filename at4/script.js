let vetor1 = [];
let vetor2 = [];
let resultado = [];

for(let i = 0; i < 5; i++) {
    vetor1[i] = Number(prompt("Digite um número para o vetor 1:"));
}

for(let i = 0; i < 5; i++) {
    vetor2[i] = Number(prompt("Digite um número para o vetor 2:"));
}

for(let i = 0; i < 5; i++) {

    for(let j = 0; j < 5; j++) {

        
        if(vetor1[i] == vetor2[j]) {

            let repetido = false;

            
            for(let k = 0; k < resultado.length; k++) {

                if(resultado[k] == vetor1[i]) {
                    repetido = true;
                }

            }

        
            if(repetido == false) {
                resultado[resultado.length] = vetor1[i];
            }

        }

    }

}

alert("Elementos em comum: " + resultado);