alert("------ DADOS DA LOJA -------");
alert("Opção 1: Mouse - preço unitário de 50; estoque de 12 unidades");
alert("Opção 2: Teclado - preço unitário de 120; estoque de 8 unidades");




const nome = prompt("Qual o seu nome?");
alert("Olá!" + nome + "Seja bem-vindo.");

const opcao = prompt("Qual opção de produto você deseja? Escolha 1 ou 2");

if (opcao === "1" || opcao === "2") {
    alert("Produto disponível.");
}else{
    alert("Produto não disponível.");
}

// Variaveis do mouse
const nomeProduto = "Mouse Gamer";
const precoMouse = 60;
const estoqueMouse = 12;

// Variaveis do teclado
const produtoNome = "Teclado Gamer";
const precoTeclado = 130;
const estoqueTeclado = 8;


const resposta = prompt("Qual a quantidade do produto?");
const quantidade = Number(resposta);
console.log(typeof resposta);
console.log(typeof quantidade);

const podeComprar = "";

if (podeComprar = quantidade > 0 && quantidade <= estoqueMouse) {
    console.log(podeComprar);
    console.log(!podeComprar);
}else{
    console.log("Quantidade não disponível.");
;}












