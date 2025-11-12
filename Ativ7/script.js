let alunos = [];
let aprovados = 0;
let maiorMedia = 0;
let menorMedia = 10;

const prompt = require("prompt-sync")();

for (let i = 1; i <= 5; i++) {
  console.log(`\nAluno {i}:`);
  const nome = prompt("Digite o nome do aluno: ");

  let notas = [];
  for (let j = 1; j <= 3; j++) {
    let nota = parseFloat(prompt(`Digite a {j}ª nota de {nome}: `));
    notas.push(nota);
  }

  
  let media = (notas[0] + notas[1] + notas[2]) / 3;

  if (media >= 7) {
    console.log(`{nome} foi aprovado com média {media.toFixed(2)}!`);
    aprovados++;
  } else {
    console.log(`{nome} foi reprovado com média {media.toFixed(2)}.`);
  }

  
  if (media > maiorMedia) maiorMedia = media;
  if (media < menorMedia) menorMedia = media;

  alunos.push({ nome, notas, media });
}

console.log("\n===== RESULTADOS FINAIS =====");
console.log(`Total de alunos aprovados: ${aprovados}`);
console.log(`Maior média da turma: ${maiorMedia.toFixed(2)}`);
cons
