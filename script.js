const giftButton = document.getElementById('giftButton');
const mainContent = document.getElementById('mainContent');
const slidesWrapper = document.getElementById('slidesWrapper');
const slideItems = Array.from(document.querySelectorAll('.slide-item'));
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
const carouselProgress = document.getElementById('carouselProgress');
const openLetter = document.getElementById('openLetter');
const letterCard = document.getElementById('letterCard');
const letterText = document.getElementById('letterText');
const playSong = document.getElementById('playSong');
const pauseSong = document.getElementById('pauseSong');
const songProgress = document.getElementById('songProgress');
const songTitle = document.getElementById('songTitle');
const timeCurrentDisplay = document.getElementById('timeCurrentDisplay');
const timeDurationDisplay = document.getElementById('timeDurationDisplay');
const playerEqualizer = document.getElementById('playerEqualizer');

let currentIndex = 0;
let typewriterTimeout;
const heartContainer = document.getElementById('heartContainer');
const totalSlides = slideItems.length;

// Format time from seconds to MM:SS
function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Update carousel state
function updateCarousel() {
  slideItems.forEach((item, index) => {
    item.classList.remove('active', 'left', 'right');
    
    const diff = (index - currentIndex + totalSlides) % totalSlides;
    
    if (diff === 0) {
      item.classList.add('active');
    } else if (diff === totalSlides - 1) {
      item.classList.add('left');
    } else if (diff === 1) {
      item.classList.add('right');
    }
  });
  
  updateProgress();
}

// Initialize progress dots
function initProgress() {
  carouselProgress.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'progress-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateCarousel();
    });
    carouselProgress.appendChild(dot);
  }
}

// Update progress dots
function updateProgress() {
  document.querySelectorAll('.progress-dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

function createHeart() {
  const emojis = ['❤️', '😘', '💋'];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  
  const heart = document.createElement('div');
  heart.className = 'heart emoji-heart';
  heart.textContent = randomEmoji;
  
  const startLeft = Math.random() * 90 + 5;
  const scale = Math.random() * 0.5 + 0.6;
  const duration = Math.random() * 3 + 5;
  const drift = Math.random() * 100 - 50;

  heart.style.left = `${startLeft}vw`;
  heart.style.bottom = '-50px';
  heart.style.opacity = '0';
  heart.style.setProperty('--scale', scale);
  heart.style.setProperty('--drift', `${drift}px`);
  heart.style.setProperty('--duration', `${duration}s`);

  heartContainer.appendChild(heart);

  heart.addEventListener('animationend', () => {
    heart.remove();
  });
}

function fillHearts() {
  for (let i = 0; i < 8; i += 1) {
    setTimeout(createHeart, i * 400);
  }
}

function showSlide(index) {
  slides.forEach((slide, position) => {
    const wasActive = slide.classList.contains('active');
    slide.classList.remove('active', 'previous');
    if (position === index) {
      slide.classList.add('active');
    } else if (wasActive) {
      slide.classList.add('previous');
    }
  });
}

function changeSlide(offset) {
  currentIndex = (currentIndex + offset + totalSlides) % totalSlides;
  updateCarousel();
}

function typeLetter() {
  const message = `Haffy Haffy Birthday Sudu nonaaaaa.......
  Suduuge siyaluma pathum itu wena , nirogimath anagathayak labena subama suba upandinayak wewaaaaaa.
  Dn itin mata wadaa wayasai thamaa. e unata kella wge fit eke inna ona, Adarei mage sudu nonata godaariyak.
  Hamadaamath api aadaren sathutin imu manika. 
  Me ape adare ekka api samarana palaweni upandine ne, thawa godaaaak issarahata api me wge 
  ekatama aadaren samaramu mage suutiyoooo.....
  
  Aadalei godaaariyak mage sosa malata....`;
  let index = 0;
  letterText.textContent = '';
  letterCard.classList.remove('hidden');

  function typeNext() {
    if (index < message.length) {
      letterText.textContent += message[index];
      index += 1;
      typewriterTimeout = setTimeout(typeNext, 35);
    }
  }
  typeNext();
}

const birthdayAudio = document.getElementById('birthdayAudio');

giftButton.addEventListener('click', () => {
  mainContent.classList.remove('hidden');
  giftButton.textContent = 'Enjoy your gift!';
  giftButton.disabled = true;
  document.body.classList.add('present-open');
});

prevSlide.addEventListener('click', () => changeSlide(-1));
nextSlide.addEventListener('click', () => changeSlide(1));

openLetter.addEventListener('click', () => {
  if (letterCard.classList.contains('hidden')) {
    typeLetter();
    openLetter.textContent = 'Read it again';
  } else {
    if (typewriterTimeout) {
      clearTimeout(typewriterTimeout);
    }
    letterText.textContent = '';
    typeLetter();
  }
});

playSong.addEventListener('click', () => {
  if (birthdayAudio.paused) {
    birthdayAudio.play();
    playSong.classList.add('hidden');
    pauseSong.classList.remove('hidden');
    playerEqualizer.classList.add('active');
  }
});

pauseSong.addEventListener('click', () => {
  if (!birthdayAudio.paused) {
    birthdayAudio.pause();
    playSong.classList.remove('hidden');
    pauseSong.classList.add('hidden');
    playerEqualizer.classList.remove('active');
  }
});

birthdayAudio.addEventListener('timeupdate', () => {
  if (birthdayAudio.duration) {
    songProgress.value = (birthdayAudio.currentTime / birthdayAudio.duration) * 100;
    timeCurrentDisplay.textContent = formatTime(birthdayAudio.currentTime);
  }
});

birthdayAudio.addEventListener('loadedmetadata', () => {
  timeDurationDisplay.textContent = formatTime(birthdayAudio.duration);
});

birthdayAudio.addEventListener('ended', () => {
  playSong.classList.remove('hidden');
  pauseSong.classList.add('hidden');
  playerEqualizer.classList.remove('active');
  songProgress.value = 0;
  timeCurrentDisplay.textContent = '0:00';
});

songProgress.addEventListener('input', () => {
  if (birthdayAudio.duration) {
    birthdayAudio.currentTime = (songProgress.value / 100) * birthdayAudio.duration;
  }
});

fillHearts();
setInterval(createHeart, 800);
initProgress();
updateCarousel();
