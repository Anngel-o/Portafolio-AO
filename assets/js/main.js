// Mejoras progresivas: la página funciona completa sin este archivo.
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function initMenu() {
    const toggle = $('.menu-toggle');
    const nav = $('.nav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initHeaderShadow() {
    const header = $('.header');
    if (!header) return;
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -40px' });
    items.forEach((item) => observer.observe(item));
  }

  // Los videos de terceros se cargan solo cuando alguien los pide.
  function initEmbeds() {
    $$('[data-embed]').forEach((button) => {
      button.addEventListener('click', () => {
        const { src, title } = button.dataset;
        const frame = button.parentElement;
        const iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.title = title;
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';

        frame.replaceChildren(iframe);
        iframe.focus();
      });
    });
  }

  function initContactForm() {
    const form = $('.form');
    if (!form) return;
    const status = $('.form__status', form);
    const button = $('button[type="submit"]', form);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      button.disabled = true;
      status.textContent = 'Enviando…';
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        status.textContent = 'Listo, me llegó tu mensaje. Te contesto pronto.';
      } catch {
        status.textContent = 'No se pudo enviar. Escríbeme directo a anngelo.sys@gmail.com.';
      } finally {
        button.disabled = false;
      }
    });
  }

  initMenu();
  initHeaderShadow();
  initReveal();
  initEmbeds();
  initContactForm();

  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
