alert("------ DADOS DA LOJA -------");
alert("Opção 1: Mouse - preço unitário de 50; estoque de 12 unidades");
alert("Opção 2: Teclado - preço unitário de 120; estoque de 8 unidades");


const nome = prompt("Qual o seu nome?");
alert("Olá!" + nome + "Seja bem-vindo.");

const opcao = prompt("Qual opção de produto você deseja? Escolha 1 ou 2");

// Variaveis do Mouse
 const nomeProduto = "Mouse";
 const precoMouse = 50;
 const estoqueMouse = 12;

 

 // Variaveis do teclado
 const produtoNome = "Teclado"
 const precoTeclado = 120;
 const estoqueTeclado = 8;

if (opcao === "1") {
    alert("Produto disponível.");

    alert(nomeProduto);
    alert(precoMouse);
    alert(estoqueMouse);
    

}else if (opcao === "2") {
    alert("Produto disponível.");
    alert(produtoNome);
    alert(precoTeclado);
    alert(estoqueTeclado);

}else{
    alert("Produto não disponível");
}


const quantidade = Number(resposta);
console.log(typeof resposta);
console.log(typeof quantidade);

if (quantidade > 0) {
    let produto = "Mouse";

}


const podeComprar = quantidade > 0 && quantidade;















