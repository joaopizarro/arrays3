# README - Exercícios com Vetores em JavaScript

## Objetivo
Praticar:
- Vetores
- Estruturas de repetição
- Condicionais
- Lógica de programação

---

# 1. Lista em ordem inversa

## Objetivo
Ler 7 nomes e mostrar os nomes ao contrário.

## Lógica
Os nomes foram armazenados em um vetor.  
Depois, um `for` percorreu o vetor da última posição até a primeira para mostrar os nomes em ordem inversa.

---

# 2. Média e valores acima da média

## Objetivo
Ler 8 números, calcular a média e mostrar apenas os valores acima dela.

## Lógica
Os números foram armazenados em um vetor e somados durante o primeiro `for`.  
Após calcular a média, outro `for` percorreu o vetor verificando:

```javascript
if(numeros[i] > media)
```

Somente os números maiores que a média foram exibidos.

---

# 3. Pessoas menores de idade

## Objetivo
Ler nome e idade de 9 pessoas e mostrar apenas as menores de idade.

## Lógica
Foram utilizados dois vetores:
- um para nomes
- outro para idades

As posições dos vetores ficaram relacionadas.  
Depois, um `for` percorreu as idades verificando:

```javascript
if(idades[i] < 18)
```

Quando a condição era verdadeira, o nome e a idade eram adicionados ao resultado.

---

# 4. Interseção entre vetores

## Objetivo
Ler dois vetores e criar um terceiro contendo apenas os números que aparecem nos dois.

## Lógica
Foram utilizados dois `for` juntos:
- um percorre o primeiro vetor
- outro percorre o segundo

A comparação foi feita utilizando:

```javascript
if(vetor1[i] == vetor2[j])
```

Quando os valores eram iguais, eles eram adicionados ao vetor resultado sem repetição.