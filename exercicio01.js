alert("------ DADOS DA LOJA -------");
alert("Opção 1: Mouse - preço unitário de 50; estoque de 12 unidades");
alert("Opção 2: Teclado - preço unitário de 120; estoque de 8 unidades");

const nome = prompt("Qual o seu nome?");
alert("Olá " + nome + "!" + " Seja bem-vindo.");


let nomeProduto = "";
let preco;
let estoque;
let subtotal; 
let podeComprar;

const opcao = prompt("Qual opção de produto você deseja? Escolha 1 ou 2");

if (opcao === "1") {
    nomeProduto = "Mouse Gamer";
    alert("Nome do produto: " + nomeProduto);
    preco = 50;
    alert("Preço : " + preco);
    estoque = 12;
    alert("Estoque: " + estoque);

    const resposta = prompt("Qual a quantidade do produto?")
    const quantidade = Number(resposta);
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
    const quantidade = Number(resposta);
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

podeComprar = true
let desconto = 0;

if(podeComprar) {
    const cadastro = prompt("Você possui cadastro? (1 para sim | 0 para não)");
    alert("Possuo cadastro? " + cadastro);
}else{
    alert("Opção inválida");
}

if(subtotal >= 600) {
    desconto = 0.15;
} else if (subtotal >= 300 && subtotal < 600) {
    desconto = 0.10;
} else if (subtotal < 300) {
    desconto = 0;

}

let frete = 0;

if(cadastro === "1" || desconto >= 400) {
    alert("Parabéns! Você ganhou frete gratuito.");
} else {
    frete = 20;
    alert("Frete: " + frete);

}

const total = subtotal + desconto + frete;

console.log("------- DADOS DO CLIENTE ---------");
console.log("Nome: " + nome);
console.log("Produto: " + produto);
console.log("Quantidade: " + quantidade);
console.log("Subtotal: " + subtotal);
console.log("Desconto: " + desconto);
console.log("Frete: " + frete);
console.log("Total: " + total);
alert("Total: " + total);





















