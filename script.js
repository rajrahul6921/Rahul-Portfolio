AOS.init({ duration: 1000, once: true });

const textElement = document.querySelector('.typing-text');
const texts = ["Software Developer", "Problem Solver", "Tech Innovator"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === texts.length) { count = 0; }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    textElement.textContent = letter;
    if (letter.length === currentText.length) {
        count++; index = 0; setTimeout(type, 2000);
    } else { setTimeout(type, 100); }
}());

const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) { nav.classList.add('shadow'); } 
    else { nav.classList.remove('shadow'); }
});