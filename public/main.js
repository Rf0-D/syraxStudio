
// ==========================================
// MOBILE MENU
// ==========================================

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute(
      'aria-label',
      open ? 'Cerrar menú' : 'Abrir menú'
    );
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');

      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

// ==========================================
// CONTACT FORM / FORMSPREE
// ==========================================

const form = document.querySelector('#brief');
const submitButton = document.querySelector('#submit-brief');
const result = document.querySelector('#result');

if (form && submitButton && result) {
  let isSubmitting = false;

  document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      form.elements.servicio.value = link.dataset.service;
    });
  });

  function showResult(message, state) {
    result.textContent = message;
    result.dataset.state = state;
    result.hidden = false;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();

    if (isSubmitting || !form.reportValidity()) return;

    isSubmitting = true;

    submitButton.disabled = true;
    submitButton.textContent = 'Enviando solicitud...';

    form.setAttribute('aria-busy', 'true');

    result.hidden = true;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json'
        }
      });

      const data = await response.json();

      if (!response.ok || data.ok !== true) {
        throw new Error('Error al enviar la solicitud');
      }

      showResult(
        '¡Solicitud enviada correctamente! Nos comunicaremos contigo pronto.',
        'success'
      );

      form.reset();

    } catch {
      showResult(
        'No pudimos enviar tu solicitud. Por favor, inténtalo nuevamente.',
        'error'
      );

    } finally {
      isSubmitting = false;

      submitButton.disabled = false;
      submitButton.textContent = 'Enviar solicitud';

      form.removeAttribute('aria-busy');
    }
  });
}

// ==========================================
// FOOTER YEAR
// ==========================================

const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// ==========================================
// HERO ROTATING HEADLINE
// ==========================================

(() => {
  const phrase = document.getElementById('hero-phrase');

  if (!phrase) return;

  const terms = ['idea.', 'negocio.', 'proyecto.'];

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  let current = 0;
  let cycle;
  let transition;

  function stop() {
    clearInterval(cycle);
    clearTimeout(transition);

    phrase.classList.remove('changing');
  }

  function start() {
    stop();

    if (reducedMotion.matches || document.hidden) return;

    cycle = setInterval(() => {
      phrase.classList.add('changing');

      transition = setTimeout(() => {
        current = (current + 1) % terms.length;

        phrase.textContent = terms[current];

        phrase.classList.remove('changing');
      }, 220);

    }, 3000);
  }

  reducedMotion.addEventListener('change', start);
  document.addEventListener('visibilitychange', start);

  start();
})();

// ==========================================
// POINTER HALO
// ==========================================

(() => {
  const halo = document.getElementById('pointer-halo');

  if (!halo) return;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  let frame = 0;
  let x = 0;
  let y = 0;
  let activeTouch = null;

  function paint() {
    frame = 0;

    halo.style.transform =
      `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;

    halo.classList.add('is-visible');
  }

  function track(clientX, clientY) {
    if (reducedMotion.matches) return;

    x = clientX;
    y = clientY;

    if (!frame) {
      frame = requestAnimationFrame(paint);
    }
  }

  function hide() {
    if (frame) {
      cancelAnimationFrame(frame);
    }

    frame = 0;

    halo.classList.remove('is-visible');
  }

  // Desktop
  window.addEventListener(
    'pointermove',
    event => {
      if (
        event.pointerType !== 'touch' &&
        activeTouch === null
      ) {
        track(event.clientX, event.clientY);
      }
    },
    { passive: true }
  );

  document.documentElement.addEventListener(
    'pointerleave',
    event => {
      if (event.pointerType !== 'touch') {
        hide();
      }
    },
    { passive: true }
  );

  // Mobile
  window.addEventListener(
    'touchstart',
    event => {
      if (activeTouch !== null) return;

      const touch = event.changedTouches[0];

      if (!touch) return;

      activeTouch = touch.identifier;

      track(touch.clientX, touch.clientY);
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    event => {
      const touch = Array.from(event.touches).find(
        touch => touch.identifier === activeTouch
      );

      if (touch) {
        track(touch.clientX, touch.clientY);
      }
    },
    { passive: true }
  );

  function endTouch(event) {
    const ended = Array.from(event.changedTouches).some(
      touch => touch.identifier === activeTouch
    );

    if (ended) {
      activeTouch = null;
      hide();
    }
  }

  window.addEventListener(
    'touchend',
    endTouch,
    { passive: true }
  );

  window.addEventListener(
    'touchcancel',
    endTouch,
    { passive: true }
  );

  window.addEventListener('blur', () => {
    activeTouch = null;
    hide();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      activeTouch = null;
      hide();
    }
  });

  reducedMotion.addEventListener('change', hide);
})();
