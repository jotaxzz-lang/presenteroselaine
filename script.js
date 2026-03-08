/* TEXTO DIGITANDO */

const texto = "Você é uma pessoa muito especial na minha vida. Obrigado por todos os momentos, risadas e apoio. Te amo muito! 💛"

let i = 0

function digitar(){

if(i < texto.length){

document.getElementById("mensagem").innerHTML += texto.charAt(i)

i++

setTimeout(digitar,50)

}

}

digitar()

/* CORAÇÕES */

function criarCoracao(){

const heart = document.createElement("div")

heart.classList.add("heart")

heart.innerHTML = "💛"

heart.style.left = Math.random()*100+"vw"

heart.style.fontSize = Math.random()*20+15+"px"

heart.style.animationDuration = Math.random()*4+4+"s"

document.body.appendChild(heart)

setTimeout(()=>{
heart.remove()
},8000)

}

setInterval(criarCoracao,400)