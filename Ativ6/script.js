let idade = Number(prompt("Digite sua idade:"));
let carteirinha = prompt("Você tem carteirinha de estudante? (S/N)");

if (idade < 18 || carteirinha === "S") {
  console.log("Entrada permitida.");
} else {
  console.log("Entrada negada.");
}

let media = Number(prompt("Digite a média do aluno:"));
let frequencia = Number(prompt("Digite a frequência (%):"));

if (media >= 7 & frequencia >= 75) {
  console.log("Aluno aprovado!");
} else {
  console.log("Aluno reprovado.");
}

let usuario = prompt("Digite o usuário:");
let senha = prompt("Digite a senha:");

if (usuario === "admin" & senha === "1234") {
  console.log("Acesso permitido.");
} else {
  console.log("Acesso negado.");
}
