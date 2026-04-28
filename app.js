/* ============================================
   PropBoxIQ marketing site — interactions
   ============================================ */

(() => {
  'use strict';

  /* ---------- Splitting (per-character hero reveal) ---------- */
  const titleEl = document.querySelector('.hero__title-line');
  if (titleEl) {
    const text = titleEl.textContent;
    // Split text into char spans, but preserve nested IQ span
    // Re-build with two parts: "PROPBOX " and "IQ"
    const propbox = 'PROPBOX ';
    const iq = 'IQ';
    let html = '';
    let i = 0;
    [...propbox].forEach((c) => {
      const ch = c === ' ' ? '&nbsp;' : c;
      html += `<span class="char" style="--char-index:${i};">${ch}</span>`;
      i++;
    });
    html += '<span class="hero__title-iq">';
    [...iq].forEach((c) => {
      html += `<span class="char" style="--char-index:${i};">${c}</span>`;
      i++;
    });
    html += '</span>';
    titleEl.innerHTML = html;
  }

  /* ---------- Cursor glow on hero ---------- */
  const hero = document.querySelector('.hero');
  const glow = document.querySelector('.hero__cursor-glow');
  if (hero && glow && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      glow.style.setProperty('--mx', `${x * 0.6}px`);
      glow.style.setProperty('--my', `${y * 0.6}px`);
    });
  }

  /* ---------- Count-up numbers ---------- */
  const formatNumber = (val, decimals = 0) => {
    if (decimals > 0) return val.toFixed(decimals);
    return Math.round(val).toString();
  };

  const animateCount = (el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const startVal = 0;

    const ease = (t) => 1 - Math.pow(1 - t, 3); // ease-out cubic

    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const v = startVal + (target - startVal) * ease(t);
      el.textContent = formatNumber(v, decimals) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = formatNumber(target, decimals) + suffix;
    };
    requestAnimationFrame(step);
  };

  const counters = document.querySelectorAll('.js-count');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            animateCount(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => io.observe(c));
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Smooth anchor scrolling already handled by CSS ---------- */
})();
