// Respostas aparecem nos comentários abaixo
alert("------ DADOS DA LOJA -------");
alert("Opção 1: Mouse - preço unitário de 50; estoque de 12 unidades");
alert("Opção 2: Teclado - preço unitário de 120; estoque de 8 unidades");

const nome = prompt("Qual o seu nome?");
alert("Olá " + nome + "!" + " Seja bem-vindo.");

let nomeProduto = "";
let preco;
let estoque;
let subtotal; 
let podeComprar = false;
let cadastro;
let total;
let quantidade;
let possuiCadastro;
let valorComDesconto;

const opcao = prompt("Qual opção de produto você deseja? Escolha 1 || 2");

if (opcao === "1") {
    nomeProduto = "Mouse Gamer";
    alert("Nome do produto: " + nomeProduto);
    preco = 50;
    alert("Preço : " + preco);
    estoque = 12;
    alert("Estoque: " + estoque);

    const resposta = prompt("Qual a quantidade do produto?")
    quantidade = Number(resposta);
    alert("Quantidade: " + quantidade);

    podeComprar = quantidade > 0 && quantidade <= estoque;
    console.log(podeComprar);
    console.log(!podeComprar);

    subtotal = preco * quantidade;
    alert("Subtotal: " + subtotal);
    console.log(subtotal);

    console.log(typeof resposta);
    console.log(typeof quantidade);
  


}else if (opcao === "2") {
    nomeProduto = "Teclado Gamer";
    alert("Nome do produto: " + nomeProduto);
    preco = 120;
    alert("Preço: " + preco);
    estoque = 8;
    alert("Estoque: " + estoque);

    const resposta = prompt("Qual a quantidade do produto?")
    quantidade = Number(resposta);
    alert("Quantidade: " + quantidade);

    podeComprar = quantidade > 0 && quantidade <= estoque;
    console.log(podeComprar);
    console.log(!podeComprar);

    subtotal = preco * quantidade;
    alert("Subtotal: " + subtotal);
    console.log(subtotal);

    console.log(typeof resposta);
    console.log(typeof quantidade);

}else{
    alert("Pção inválida.");

}


if(podeComprar) {
    possuiCadastro = prompt("Você possui cadastro? (1 para sim | 0 para não)");
    alert("Possuo cadastro? " + possuiCadastro);
}else{
    alert("Opção inválida");
}


let desconto = 0;

if(subtotal >= 600) {
    desconto = subtotal * 0.15;
} else if (subtotal >= 300 && subtotal < 600) {
    desconto = subtotal * 0.10;
} else if (subtotal < 300) {
    desconto = subtotal * 0;

}

valorComDesconto = subtotal - desconto;

let frete = 0;

if(possuiCadastro === "1" || valorComDesconto >= 400) {
    alert("Parabéns! Você ganhou frete gratuito.");
} else {
    frete = 20;
    alert("Frete: " + "R$ " + frete );
   
}

total = valorComDesconto + frete;
alert("Total: " + total);

console.log("------- DADOS DO CLIENTE ---------");
console.log("Nome: " + nome);
console.log("Produto: " + nomeProduto);
console.log("Quantidade: " + quantidade);
console.log("Subtotal: " + subtotal);
console.log("Desconto: " + desconto);
console.log("Frete: " + frete);
console.log("Total: " + total);



/*
Resposta da atividade
1 - O desconto de 15% é aplicado quanto o subtotal é maior ou igual a R$ 600,
enquanto o de 10% é aplicado quando o subtotal está entre R$ 300 e abaixo de R$ 600
2 - utilizei o operador && na verificação de quantidade, as duas condições precisam ser
verdadeiras para permitir a compra. Utilizei o operador || na verificação do frete, basta uma
das condições serem verdadeiras para o cliente ter frete gratuito
3 - utilizei let nas variaveis que precisam receber novos valores durante a execução do programa
4 - porque o comando prompt() sempre recebe a resposta do usuário como texto (string),
mesmo quando ele digita um número
*/


















