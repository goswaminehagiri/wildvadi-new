(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-group-gallery]').forEach((slider) => {
    const viewport = slider.querySelector('[data-group-gallery-viewport]');
    const track = slider.querySelector('[data-group-gallery-track]');
    const slides = Array.from(slider.querySelectorAll('[data-group-gallery-slide]'));
    const dots = Array.from(slider.querySelectorAll('[data-group-gallery-dot]'));
    const previous = slider.querySelector('[data-group-gallery-prev]');
    const next = slider.querySelector('[data-group-gallery-next]');
    const counter = slider.querySelector('[data-group-gallery-counter]');

    if (!viewport || !track || slides.length === 0) return;

    let activeIndex = 0;
    let timer = null;
    let touchStartX = 0;
    const hasPreview = Boolean(slider.closest('.group-gallery-section--preview'));

    const update = (nextIndex) => {
      activeIndex = (nextIndex + slides.length) % slides.length;
      if (hasPreview) {
        const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        const step = slides[activeIndex].getBoundingClientRect().width + gap;
        track.style.transform = `translate3d(-${activeIndex * step}px, 0, 0)`;
      } else {
        track.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;
      }

      slides.forEach((slide, index) => {
        const isActive = index === activeIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });

      dots.forEach((dot, index) => {
        const isActive = index === activeIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });

      if (counter) {
        counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      }
    };

    const restart = () => {
      clearInterval(timer);
      if (!prefersReducedMotion) {
        timer = setInterval(() => update(activeIndex + 1), 5000);
      }
    };

    previous?.addEventListener('click', () => {
      update(activeIndex - 1);
      restart();
    });

    next?.addEventListener('click', () => {
      update(activeIndex + 1);
      restart();
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        update(Number(dot.dataset.groupGalleryDot) || 0);
        restart();
      });
    });

    viewport.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        update(activeIndex - 1);
        restart();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        update(activeIndex + 1);
        restart();
      }
    });

    viewport.addEventListener('touchstart', (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    viewport.addEventListener('touchend', (event) => {
      const distance = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(distance) > 45) {
        update(distance < 0 ? activeIndex + 1 : activeIndex - 1);
        restart();
      }
    }, { passive: true });

    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', restart);
    slider.addEventListener('focusin', () => clearInterval(timer));
    slider.addEventListener('focusout', restart);
    window.addEventListener('resize', () => {
      if (hasPreview) update(activeIndex);
    });

    update(0);
    restart();
  });
})();
