// Respostas aparecem nos comentários abaixo 
alert("---- BOLETIM E AUTORIZAÇÃO PARA O PROJETO ----");
alert("--------- MÉDIA DO ALUNO ----------");

const nome = prompt("Qual o seu nome? ");
let podeParticiparOnline;
let classificacao = "";
let possuiComputador;
let possuiInternet;
let aprovado;

const nota1 = prompt("Qual a sua primeira nota? ");
const converterNota1 = Number(nota1);
console.log(typeof nota1);
console.log(typeof converterNota1);

const nota2 = prompt("Qual a sua segunda nota? ");
const converterNota2 = Number(nota2);

const nota3 = prompt("Qual a sua terceira nota? ");
const converterNota3 = Number(nota3);

const QTDE_de_aulas_frequentadas = prompt("Quantas aulas você frequentou? ");
const aulas_frequentadas = Number(QTDE_de_aulas_frequentadas);

const media = ((converterNota1 * 2) + (converterNota2 * 3) + (converterNota3 * 5)) / 10;

const frequencia_percentual =  (aulas_frequentadas / 20) * 100;


if(frequencia_percentual < 75) {
    classificacao = "Reprovado por frequência";
    alert(classificacao);
    alert("Média: " + media);

} else if (frequencia_percentual >= 75 && media >= 7) {
    classificacao = "Aprovado";
    alert(classificacao);
    alert("Média: " + media);


} else if (frequencia_percentual >= 75 && media >= 5 && media < 7) {
    classificacao = "Recuperação";
    alert(classificacao);
    alert("Média: " + media);

} else if (frequencia_percentual >= 75 && media < 5) {
    classificacao = "Reprovado por nota";
    alert(classificacao);
    alert("Média: " + media);

}

if(classificacao === "Aprovado") {

    alert("Parabéns! Você foi aprovado.");
    alert("Você tem o direito de escolher um projeto.");
    alert("1 - Desenvolvimento de Site.");
    alert("2 - Testes de Software.");

    aprovado = prompt("Qual projeto deseja? (escolha 1 ou 2)");

    if(aprovado === "1" || aprovado === "2") {

        possuiComputador = prompt("Você possui computador? (1 para sim | 0 para não)");
        possuiInternet = prompt("Você possui internet? (1 para sim | 0 para não)");

        podeParticiparOnline = possuiComputador === "1" && possuiInternet === "1";

        if(podeParticiparOnline === true) {
            alert("Participação online autorizada.");

        } else if(podeParticiparOnline === false) {
            alert("Participação no laboratório.");
        }

    } else if(aprovado !== "1" && aprovado !== "2") {
        alert("Projeto não disponível.");
    }
}


console.log(podeParticiparOnline);
console.log(!podeParticiparOnline);

console.log("--- DADOS DO ALUNO ---");
console.log("Nome :" + nome);
console.log("Média: " + media);
console.log("Frequência percentual: " + frequencia_percentual);
console.log("Classificação: " + classificacao);


/*
1 - A frequência é um critério obrigatório para aprovação, mesmo que o aluno
tenha uma média boa se ele tiver frequentado menos de 75% das aulas, ele
será reprovado por frequência
2 - os parênteses são importantes para calcular média ponderada porque eles
garantem que todas as  notas sejam multiplicadas pelos seus pesos e somados
antes da divisão por 10
3 - O operador || significa ou, se fosse utilizado bastaria o aluno possuir computador ou internet
para receber autorização online, isso significa que se algum aluno possui computador, mas
não possui internet, seria autorizado incorretamente
*/