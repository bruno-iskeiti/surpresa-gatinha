var duration = 15 * 1000;
var animationEnd = Date.now() + duration;
var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

var interval = setInterval(function () {
  var timeLeft = animationEnd - Date.now();

  if (timeLeft <= 0) {
    return clearInterval(interval);
  }

  var particleCount = 50 * (timeLeft / duration);
  // since particles fall down, start a bit higher than random
  confetti({
    ...defaults,
    particleCount,
    origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
  });
  confetti({
    ...defaults,
    particleCount,
    origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
  });
}, 250);

const cartinha = document.querySelector(".cartinha");
const fundo = document.createElement("div");
const body = document.querySelector("body");
const telaBrancaFinal = document.createElement("div");
const fotita = document.createElement("img");
const wrapperImg = document.createElement("div");

wrapperImg.style =
  "display: flex; flex-direction: column; align-items: center; justify-items: center; opacity: 0; z-index: 999999999; position: absolute; top: 10%; height: max-content; width: auto;   position: absolute; margin: auto; left: 0; right: 0; text-align: center; user-select: none; transition: all 5s 2s ease-out; border-radius: 10px; pointer-events: none;;";

wrapperImg.id = "wrapperImg";

fotita.src = "./fotita.jpeg";

fotita.style =
  "height: 55vh; width: auto; transition: all 5s 2s ease-out; border-radius: 10px; pointer-events: none; box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.404);";

fundo.style =
  "width: 100vw; height: 100vh; background-color: white; opacity: 0; position: absolute; top: 0; transition: all 1s; pointer-events: none; z-index: 777;";

telaBrancaFinal.style =
  "width: 100vw; height: 100vh; background-color: white; opacity: 0; position: absolute; top: 0; transition: all 1s; pointer-events: none; z-index: 9999999;";

body.appendChild(fundo);
body.appendChild(telaBrancaFinal);
wrapperImg.append(fotita);
body.append(wrapperImg);

cartinha.addEventListener("click", () => {
  cartinha.classList.add("aberta");
  fundo.style.opacity = "0.9";
});

const musica = document.getElementById("musicaGatinha");
const botao = document.querySelector(".botao");

botao.addEventListener("click", () => {
  musica.play();
  telaBrancaFinal.style.opacity = "1";
  wrapperImg.style.opacity = "1";
});
