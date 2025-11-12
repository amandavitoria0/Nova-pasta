let numero = Number(prompt("Digite um número para ver a tabuada:"));

console.log(`Tabuada do ${numero}:`);
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

let soma = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    soma += i;
  }
}

console.log("A soma dos números pares de 1 a 50 é:", soma);

let palavra = prompt("Digite uma palavra:");
let contadorVogais = 0;

for (let i = 0; i < palavra.length; i++) {
  let letra = palavra[i].toLowerCase();

  if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
    contadorVogais++;
  }
}

console.log(`A palavra "${palavra}" tem ${contadorVogais} vogais.`);

let nomes = [];

for (let i = 1; i <= 5; i++) {
  let nome = prompt(`Digite o ${i}º nome:`);
  nomes.push(nome);
}

nomes.sort(); // ordena alfabeticamente

console.log("Nomes em ordem alfabética:");
for (let i = 0; i < nomes.length; i++) {
  console.log(nomes[i]);
}
