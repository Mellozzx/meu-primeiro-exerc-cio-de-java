



alert("Olá, seja bem vindo ao seu boletim do curso de programação web!");
let nome = prompt("Qual o seu nome?");
alert(`Perfeito ${nome}, agora vamos conferir as suas notas!`);
let html = Number (prompt("Qual foi a sua nota em html?"));
let css = Number (prompt("Qual foi a sua nota em CSS?"));
let javascript = Number (prompt("Qual foi a sua nota em JavaScript?"));
let soma = html + css + javascript;
let media = soma / 3;
if(media >= 7){
    alert(`Sua média foi de ${media}, Parabéns ${nome} Você foi aprovado!!`)
}
else{
    alert(`Sua média foi de ${media}, Infelizmente você foi reprovado..`)
}

