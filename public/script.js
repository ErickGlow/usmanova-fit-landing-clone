// FAQ accordion — раскрытие/закрытие вопросов
document.querySelectorAll('.faq__question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const wasOpen = item.classList.contains('is-open');

    // закрыть все остальные (аккордеон-режим)
    document.querySelectorAll('.faq__item').forEach((el) => el.classList.remove('is-open'));

    if (!wasOpen) {
      item.classList.add('is-open');
    }
  });
});

// Живой счётчик "тренируются прямо сейчас" — лёгкое случайное колебание числа
const liveCounter = document.getElementById('live-counter');
if (liveCounter) {
  const base = 3696;
  setInterval(() => {
    const delta = Math.floor(Math.random() * 7) - 3;
    const value = base + delta;
    liveCounter.textContent = value.toLocaleString('ru-RU');
  }, 2500);
}

// CTA-кнопка в hero — рабочее действие (скролл к каталогу программ)
const ctaMain = document.getElementById('cta-main');
if (ctaMain) {
  ctaMain.addEventListener('click', () => {
    const catalog = document.querySelector('.catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// CTA-кнопка в баннере "Кате доверяют миллионы" — тоже ведёт к каталогу
const ctaBanner = document.getElementById('cta-banner');
if (ctaBanner) {
  ctaBanner.addEventListener('click', () => {
    const catalog = document.querySelector('.catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// Форма подбора программы — валидация и обратная связь при отправке
const signupForm = document.getElementById('signup-form');
const signupSuccess = document.getElementById('signup-success');

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const phone = document.getElementById('signup-phone').value.trim();
    const goal = document.getElementById('signup-goal').value;

    if (!name || !phone || !goal) {
      return;
    }

    console.log('Заявка отправлена:', { name, phone, goal });

    signupForm.classList.add('is-hidden');
    signupSuccess.classList.add('is-visible');
  });
}
