// ===============================
// RUA CENTRAL - SCRIPT.JS
// ===============================

// Fade dos elementos ao rolar a página

const elementos = document.querySelectorAll(
".card, .lider-card, .guerra-card, .hall-card, tr"
);

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if(entrada.isIntersecting){

            entrada.target.classList.add("mostrar");

        }

    });

});

elementos.forEach((el)=>{

    observador.observe(el);

});


// Contador animado

const numeros = document.querySelectorAll(".box span");

numeros.forEach((numero)=>{

    const texto = numero.innerText;

    const valor = parseInt(texto);

    if(!isNaN(valor)){

        let atual = 0;

        const velocidade = Math.max(10, valor/50);

        const contador = setInterval(()=>{

            atual += Math.ceil(velocidade);

            if(atual >= valor){

                atual = valor;

                clearInterval(contador);

            }

            numero.innerText = atual;

        },25);

    }

});


// Efeito no botão principal

const botao = document.querySelector("button");

if(botao){

botao.addEventListener("mouseenter",()=>{

    botao.style.transform="scale(1.08)";

    botao.style.boxShadow="0 0 25px gold";

});

botao.addEventListener("mouseleave",()=>{

    botao.style.transform="scale(1)";

    botao.style.boxShadow="none";

});

}


// Scroll suave

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        const alvo = document.querySelector(link.getAttribute("href"));

        if(alvo){

            alvo.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// Efeito de brilho nos cards

const cards = document.querySelectorAll(
".card,.lider-card,.hall-card,.guerra-card"
);

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-8px)";
        card.style.boxShadow="0 0 20px gold";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";
        card.style.boxShadow="0 0 10px rgba(255,215,0,.2)";

    });

});


// Mensagem do botão

if(botao){

botao.addEventListener("click",()=>{

    alert(
"👑 Bem-vindo ao RUA CENTRAL!\n\n⚔️ Unidos pela Vitória!\n🏆 Clã Campeão das Guerras!"
    );

});

}