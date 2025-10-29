alert("Olá, seja bem vindo");
let nome = prompt("Qual o seu nome?");

prompt(`Qual o seu produto ${nome}?`);
let preço = Number(prompt("Qual o valor do seu produto?"));

if(preço <=100){
    alert(`${nome}, Com base no valor do seu produto separamos uma promoção com 10% de desconto especialmente pra você`)
    let desconto = preço * 0.1;
    let preçofinal1 = preço - desconto;
    alert(`o preço final ficou ${preçofinal1} `)

}
else if(preço >=101 || 200){
    alert(`${nome}, Com base no valor do seu produto separamos uma promoção com 20% de desconto especialmente pra você`)
    let desconto = preço * 0.2;
    let preçofinal2 = preço - desconto;
    alert(`o preço final ficou ${preçofinal2} `)

}
else if(preço >=201 || 300){
    alert(`${nome}, Com base no valor do seu produto separamos uma promoção com 30% de desconto especialmente pra você`)
    let desconto = preço * 0.3;
    let preçofinal3 = preço - desconto;
    alert(`o preço final ficou ${preçofinal3} `)
}

window.confirm(`Deseja concluir a sua compra no valor total de R$${preço}?`)
alert("Obrigado pela sua compra, volte sempre😁")



