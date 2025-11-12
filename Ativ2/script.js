let contador = 10;

while (contador >= 0) {
  console.log(contador);
  contador--; 
}

let usuario = "";
let senha = "";

while (usuario !== "admin" || senha !== "1234") {
  usuario = prompt("Digite o usuário:");
  senha = prompt("Digite a senha:");

  if (usuario !== "admin" || senha !== "1234") {
    console.log("Usuário ou senha incorretos. Tente novamente.");
  }
}

console.log("Acesso permitido!");

let numero = Number(prompt("Digite um número (0 para sair):"));
let soma = 0;

while (numero !== 0) {
  soma += numero;
  numero = Number(prompt("Digite outro número (0 para sair):"));
}

console.log("A soma final é:", soma);
