const imagens = ["208.png", "M5.png", "Puto.png"];
let atual = 0;
const carrosel = document.querySelector(".carrosel");

function trocarImagem() {
    carrosel.style.backgroundImage = `url(${imagens[atual]})`;
}

document.querySelector(".direita").addEventListener("click", () => {
    atual = (atual + 1) % imagens.length;
    trocarImagem();
});

document.querySelector(".esquerda").addEventListener("click", () => {
    atual = (atual - 1 + imagens.length) % imagens.length;
    trocarImagem();
});

const btnDark = document.getElementById('toggle-dark');
const btnFontUp = document.getElementById('font-up');
const btnFontDown = document.getElementById('font-down');

let tamanhoAtual = 100;

btnDark.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

btnFontUp.addEventListener('click', () => {
    if (tamanhoAtual < 150) { 
        tamanhoAtual += 10;
        document.documentElement.style.fontSize = tamanhoAtual + "%";
    }
});

btnFontDown.addEventListener('click', () => {
    if (tamanhoAtual > 70) { 
        tamanhoAtual -= 10;
        document.documentElement.style.fontSize = tamanhoAtual + "%";
    }
});

trocarImagem();