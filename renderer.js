const botao = document.getElementById("alvo");
const reiniciar = document.getElementById("reiniciar");
const pontosTexto = document.getElementById("pontos");
const tempoTexto = document.getElementById("tempo");
const recordeTexto = document.getElementById("recorde");
const mensagem = document.getElementById("mensagem");

let pontos = 0;
let tempo = 15;
let intervalo = null;
let jogando = false;
let recorde = Number(localStorage.getItem("recordeCliqueRapido") || 0);
recordeTexto.textContent = recorde;

function atualizarTela() {
  pontosTexto.textContent = pontos;
  tempoTexto.textContent = tempo;
}

function terminar() {
  clearInterval(intervalo);
  jogando = false;
  botao.disabled = true;
  botao.textContent = "FIM!";
  mensagem.textContent = `Você fez ${pontos} pontos. Tente bater seu recorde!`;
  if (pontos > recorde) {
    recorde = pontos;
    localStorage.setItem("recordeCliqueRapido", String(recorde));
    recordeTexto.textContent = recorde;
    mensagem.textContent = "Novo recorde! Você fez " + pontos + " pontos!";
  }
}

function iniciar() {
  if (jogando) return;
  pontos = 0;
  tempo = 15;
  jogando = true;
  botao.disabled = false;
  botao.textContent = "CLIQUE!";
  mensagem.textContent = "Vai, vai, vai!";
  atualizarTela();

  intervalo = setInterval(() => {
    tempo--;
    atualizarTela();
    if (tempo <= 0) terminar();
  }, 1000);
}

botao.addEventListener("click", () => {
  if (!jogando) return;
  pontos++;
  pontosTexto.textContent = pontos;
});

reiniciar.addEventListener("click", () => {
  clearInterval(intervalo);
  jogando = false;
  pontos = 0;
  tempo = 15;
  botao.disabled = true;
  botao.textContent = "COMEÇAR!";
  mensagem.textContent = "Pressione “Começar” para jogar.";
  atualizarTela();
});

botao.disabled = true;
botao.addEventListener("dblclick", iniciar);
botao.addEventListener("click", () => {
  if (!jogando && botao.textContent === "COMEÇAR!") iniciar();
});
