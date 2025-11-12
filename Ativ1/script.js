let idade = Number(prompt("Digite sua idade:"));

if (idade >= 18) {
  console.log("Você é maior de idade.");
} else {
  console.log("Você é menor de idade.");
}

let numero = Number(prompt("Digite um número:"));

if (numero > 0) {
  console.log("O número é positivo.");
} else if (numero < 0) {
  console.log("O número é negativo.");
} else {
  console.log("O número é zero.");
}

let num = Number(prompt("Digite um número:"));

if (num % 2 === 0) {
  console.log("O número é par.");
} else {
  console.log("O número é ímpar.");
}

let nota1 = Number(prompt("Digite a primeira nota:"));
let nota2 = Number(prompt("Digite a segunda nota:"));

let media = (nota1 + nota2) / 2;

if (media >= 7) {
  console.log("Aprovado");
} else if (media >= 5 && media < 7) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}
