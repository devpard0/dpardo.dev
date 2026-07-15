(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- IntersectionObserver: scroll animations ---
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );
    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('[data-animate]').forEach((el) => el.classList.add('in-view'));
  }

  // --- Sticky header scrolled state ---
  const header = document.getElementById('header');
  const floatingWa = document.getElementById('floatingWa');
  let scrollCount = 0;

  function onScroll() {
    if (header) {
      if (window.scrollY > 10) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
    scrollCount++;
    if (scrollCount > 1 && floatingWa) floatingWa.classList.add('visible');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Accordion (FAQ) ---
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const content = document.getElementById(trigger.getAttribute('aria-controls') || '');

      const block = trigger.closest('[data-faq-block]');
      if (block) {
        block.querySelectorAll('.accordion-trigger').forEach((other) => {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            const otherContent = document.getElementById(other.getAttribute('aria-controls') || '');
            if (otherContent) otherContent.style.maxHeight = '0';
          }
        });
      }

      if (expanded) {
        trigger.setAttribute('aria-expanded', 'false');
        if (content) content.style.maxHeight = '0';
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // --- Filters (Portafolio) ---
  document.querySelectorAll('[data-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      document.querySelectorAll('[data-case]').forEach((card) => {
        if (filter === 'todos' || card.getAttribute('data-case') === filter) {
          (card as HTMLElement).style.display = '';
        } else {
          (card as HTMLElement).style.display = 'none';
        }
      });
    });
  });
})();
