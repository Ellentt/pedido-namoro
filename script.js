// ELEMENTOS
const titulo = document.getElementById("titulo");
const container = document.querySelector(".container");
const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");
const resposta = document.getElementById("resposta");

// ===== MODO JOGO =====
let etapa = 0;

document.addEventListener("click", () => {
  if (etapa === 0) {
    titulo.innerHTML = "Você quer saber o que eu sinto? ";
  } 
  else if (etapa === 1) {
    titulo.innerHTML = "Tem certeza disso? ";
  } 
  else if (etapa === 2) {
    titulo.innerHTML = "Isso pode mudar tudo...";
  } 
  else if (etapa === 3) {
    titulo.innerHTML = "Então... deixa eu te mostrar ";
  } 
  else if (etapa === 4) {
    titulo.style.display = "none";
    container.style.display = "block";
    iniciarHistoria();
  }

  etapa++;
});


// ===== MODO CINEMA =====
function escreverTexto(texto, elemento) {
  let i = 0;

  function digitar() {
    if (i < texto.length) {
      elemento.innerHTML += texto.charAt(i);
      i++;
      setTimeout(digitar, 40);
    }
  }

  digitar();
}

const historiaElemento = document.querySelector(".historia");

const textoHistoria = `
Tudo aconteceu quando eu menos esperava. Acho que foi um sentimento que nós duas talvez tenhamos tentado negar.

Sempre acreditei que, quando algo é destinado a nós, simplesmente acontece. E você aconteceu da forma mais linda na minha vida.

Eu me apaixono por você todos os dias. O som da sua risada e da sua voz é uma das coisas que eu mais amo. 

Amo poder dormir e acordar com você todos os dias. 

Amo poder dividir meus dias com você, e quero poder dividir a vida com você.

Keth, talvez eu seja toda boba e cheia de erros, mas todos os dias eu acordo querendo ser alguém melhor por você.

Hoje eu estou aqui, totalmente entregue, para dizer o quanto eu te amo. Eu não te prometo que tudo vai ser sempre perfeito, 

mas te prometo o meu melhor. Prometo te amar e cuidar de você todos os dias.

Prometo ser a pessoa com quem você pode contar nos dias bons e ruins, ser sua amiga, sua companheira, 

te ouvir quando ninguém mais ouvir, te apoiar em todos os seus sonhos.

Te amar é tão bom… eu sinto paz. Você me faz completamente feliz.

Eu prometo te amar todos os dias. Já te li em milhares de livros… e, finalmente, te encontrei.

Eu te amo, meu amor. 
`;

function iniciarHistoria() {
  escreverTexto(textoHistoria, historiaElemento);
}


// ===== BOTÃO SIM =====
botaoSim.addEventListener("click", () => {
  resposta.innerHTML = `
    <h2>EU TE AMO</h2>
    <p>Você me faz a pessoa mais feliz do mundo!</p>

    <p>Eu fiz isso pensando em você... Espero que você goste amor </p>

    <iframe style="border-radius:12px"
      src="https://open.spotify.com/embed/playlist/3j0V7jUKuMBnCtViZuLveg?si=9b305f5f992a47b1"
      width="300"
      height="380"
      frameBorder="0"
      allowfullscreen=""
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
    </iframe>
  `;
});


// ===== BOTÃO NÃO (FOGE) =====
botaoNao.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  botaoNao.style.left = `${x}px`;
  botaoNao.style.top = `${y}px`;
});


// ===== CORAÇÕES ROSA =====
function criarCoracao() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💗";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(criarCoracao, 300);