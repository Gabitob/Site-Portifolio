const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.carousel-next');
const prevButton = document.querySelector('.carousel-prev');
let currentIndex = 0;

function updateCarousel(index) {
  const offset = -index * 100;
  track.style.transform = `translateX(${offset}%)`;
}

function goToSlide(index) {
  if (index < 0) {
    currentIndex = slides.length - 1;
  } else if (index >= slides.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }
  updateCarousel(currentIndex);
}

nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
prevButton.addEventListener('click', () => goToSlide(currentIndex - 1));

setInterval(() => {
  goToSlide(currentIndex + 1);
}, 7000);

const contactForm = document.querySelector('.contact-form');
const contactEmail = 'gabitob1234@gmail.com';

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const subject = encodeURIComponent('Contato via portfólio');
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
}
