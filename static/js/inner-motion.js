(() => {
  const bar = document.querySelector('.inner-progress');
  if (!bar) return;
  let pending = false;
  const update = () => {
    const height = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${height > 0 ? Math.min(1, scrollY / height) : 0})`;
    pending = false;
  };
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const nodes = document.querySelectorAll('.page-header, .post-entry, .portfolio-index h2, .portfolio-index li, .article-head, .article-body > h1, .article-body > h2');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('inner-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08, rootMargin: '0px 0px -15px 0px' });
  nodes.forEach((node) => { node.classList.add('inner-reveal'); observer.observe(node); });
  document.documentElement.classList.add('inner-motion-ready');
})();
