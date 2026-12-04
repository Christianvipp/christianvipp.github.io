(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.querySelector('.scroll-progress');
  const glow = document.querySelector('.ambient-glow');
  const cards = document.querySelectorAll('.workcard');

  if (!reduced.matches && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.hero > div:first-child, .visual, .statement .wrap, .heading, .workcard, .tracks .kicker, .tracks h2, .track, .about > div');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -25px 0px' });
    targets.forEach((target, i) => {
      target.classList.add('reveal');
      target.style.setProperty('--delay', `${(i % 4) * 70}ms`);
      observer.observe(target);
    });
    document.documentElement.classList.add('motion-ready');
  }

  let queued = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0})`;
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  if (!reduced.matches && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      document.body.classList.add('pointer-active');
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('pointer-active'));
    cards.forEach((card) => card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--my', `${event.clientY - bounds.top}px`);
    }, { passive: true }));
  }
})();
