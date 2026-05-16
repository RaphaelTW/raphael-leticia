const quotes = [
  'Letícia, no meio de qualquer noite escura, você é a parte que faz tudo parecer poesia.',
  'Você é meu romance favorito: sombrio, intenso, elegante e impossível de substituir.',
  'Com você, até o caos usa preto e vira lembrança bonita.',
  'Eu te escolheria em qualquer vida, em qualquer noite, em qualquer universo estranho.',
  'Você é o feitiço que eu nunca quero desfazer.'
];

const letterText = `Letícia,

Para os ouvidos do meu amor

Se eu pudesse comandar o vento,
faria ele chegar até você bem devagar
só pra levar um sussurro meu
em uma brisa suave e silenciosa

Se eu pudesse convencer os anjos,
pediria pra eles soprarem no seu ouvido
cada palavra que às vezes eu nem consigo explicar direito

Porque desde que você entrou na minha vida,
o amor ganhou um significado diferente pra mim.

Você tem esse jeito que acalma,
esse sorriso que prende meu olhar
e essa presença que faz qualquer lugar parecer lar.

E se algum dia você duvidar do quanto eu te amo,
escuta o vento…
porque em cada detalhe dele
vai ter um pedaço meu tentando te lembrar
que meu coração escolheu você!

Com todo meu amor,
Raphael`;

const quoteElement = document.getElementById('romanticQuote');
const quoteButton = document.getElementById('quoteButton');
const spellButton = document.getElementById('spellButton');
const spellModal = document.getElementById('spellModal');
const spellClose = document.getElementById('spellClose');
const modal = document.getElementById('photoModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const filterButtons = document.querySelectorAll('.filter-btn');
const photoCards = document.querySelectorAll('.photo-card');
const heartButton = document.getElementById('heartButton');
const typewriter = document.getElementById('typewriter');
const restartLetter = document.getElementById('restartLetter');
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');
const roseRain = document.getElementById('roseRain');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let quoteIndex = 0;
let typeIndex = 0;
let typeTimer;

function changeQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  quoteElement.style.opacity = '0';

  setTimeout(() => {
    quoteElement.textContent = quotes[quoteIndex];
    quoteElement.style.opacity = '1';
  }, 220);
}

function openSpell() {
  spellModal.classList.add('show');
  spellModal.setAttribute('aria-hidden', 'false');
  createPetalBurst(34);
}

function closeSpell() {
  spellModal.classList.remove('show');
  spellModal.setAttribute('aria-hidden', 'true');
}

function openPhoto(src) {
  modalImage.src = src;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

function closePhoto() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
}

function filterGallery(category) {
  photoCards.forEach((card) => {
    const matches = category === 'all' || card.dataset.category === category;
    card.classList.toggle('hide', !matches);
  });
}

function startTypewriter() {
  clearTimeout(typeTimer);
  typewriter.textContent = '';
  typeIndex = 0;
  typeNextCharacter();
}

function typeNextCharacter() {
  if (typeIndex <= letterText.length) {
    typewriter.textContent = letterText.slice(0, typeIndex);
    typeIndex += 1;
    typeTimer = setTimeout(typeNextCharacter, 24);
  }
}

function createPetal() {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.animationDuration = `${5 + Math.random() * 7}s`;
  petal.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
  petal.style.transform = `rotate(${Math.random() * 360}deg)`;
  roseRain.appendChild(petal);

  setTimeout(() => petal.remove(), 12500);
}

function createPetalBurst(amount = 18) {
  for (let i = 0; i < amount; i += 1) {
    setTimeout(createPetal, i * 35);
  }
}

function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const visible = rect.top < window.innerHeight - 80;
    if (visible) element.classList.add('visible');
  });
}

quoteButton.addEventListener('click', changeQuote);
spellButton.addEventListener('click', openSpell);
spellClose.addEventListener('click', closeSpell);
modalClose.addEventListener('click', closePhoto);
restartLetter.addEventListener('click', startTypewriter);

spellModal.addEventListener('click', (event) => {
  if (event.target === spellModal) closeSpell();
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) closePhoto();
});

photoCards.forEach((card) => {
  card.addEventListener('click', () => openPhoto(card.dataset.src));
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    filterGallery(button.dataset.filter);
  });
});

heartButton.addEventListener('click', () => {
  heartButton.classList.toggle('active');
  createPetalBurst(26);
});

menuButton.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePhoto();
    closeSpell();
  }
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
  revealOnScroll();
  startTypewriter();
  setInterval(createPetal, 900);
});

document.addEventListener('mousemove', (event) => {
  cursorDot.style.left = `${event.clientX}px`;
  cursorDot.style.top = `${event.clientY}px`;

  setTimeout(() => {
    cursorRing.style.left = `${event.clientX}px`;
    cursorRing.style.top = `${event.clientY}px`;
  }, 45);
});

document.querySelectorAll('a, button').forEach((interactive) => {
  interactive.addEventListener('mouseenter', () => {
    cursorRing.style.width = '58px';
    cursorRing.style.height = '58px';
    cursorRing.style.borderColor = 'rgba(255, 255, 255, 0.85)';
  });

  interactive.addEventListener('mouseleave', () => {
    cursorRing.style.width = '38px';
    cursorRing.style.height = '38px';
    cursorRing.style.borderColor = 'rgba(255, 92, 154, 0.7)';
  });
});
