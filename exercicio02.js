alert("---- BOLETIM E AUTORIZAÇÃO PARA O PROJETO ----");
alert("--------- MÉDIA DO ALUNO ----------");

const nome = prompt("Qual o seu nome? ");
let podeParticiparOnline;
let classificacao = "";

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

} else if (frequencia_percentual >= 75 && media >= 7) {
    classificacao = "Aprovado";
    alert(classificacao);

} else if (frequencia_percentual >= 75 && media >= 5 && media < 7) {
    classificacao = "Recuperação";
    alert(classsificacao);

} else if (frequencia_percentual >= 75 && media < 5) {
    classificacao = "Reprovaado por nota";
    alert(classificacao);

}

if(media >= 7 === true) {
    alert("Parabéns! Você foi aprovado.");
    alert("Você tem o direito de escolher um projeto.");
    alert("1 - Desenvolvimento de Site.");
    alert("2 - Testes de Software.");
    const aprovado = prompt("Qual projeto deseja? (escolha 1 || 2)");

} else if (aprovado === "1" || aprovado === "2") {
    let possuiComputador = prompt("Você possui computador e internet? (1 para sim | 0 para não)");
    podeParticiparOnline = (possuiComputador === "1");
} else {
    alert("Projeto não disponível.")

}

if(podeParticiparOnline){
    alert("Participação online autorizada.");
} else {
    alert("Participação no laboratório.");
}

console.log(podeParticiparOnline);
console.log(!podeParticiparOnline);

console.log("--- DADOS DO ALUNO ---");
console.log("Nome :" + nome);
console.log("Média: " + media);
console.log("Frequência percentual: " + frequencia_percentual);
console.log("Classificação: " + classificacao);