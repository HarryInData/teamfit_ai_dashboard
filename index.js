/* ============================================================
   NuroSign — Hero Section Interactivity
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Background opacity on scroll
    if (scrollY > 60) {
      navbar.style.background = 'rgba(10, 26, 21, 0.92)';
      navbar.style.borderBottomColor = 'rgba(45, 212, 168, 0.12)';
    } else {
      navbar.style.background = 'rgba(10, 26, 21, 0.65)';
      navbar.style.borderBottomColor = 'rgba(45, 212, 168, 0.08)';
    }

    lastScroll = scrollY;
  }, { passive: true });

  // ---- Mobile burger toggle ----
  const burger = document.getElementById('nav-burger');
  const navLinks = document.getElementById('nav-links');

  if (burger) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('navbar__links--open');
      burger.classList.toggle('navbar__burger--active');
    });
  }

  // ---- Subtle parallax on mouse move ----
  const heroVisual = document.getElementById('hero-visual');
  const hero = document.getElementById('hero');

  if (heroVisual && hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      heroVisual.style.transform = `translate(${x * 18}px, ${y * 14}px)`;
    });

    hero.addEventListener('mouseleave', () => {
      heroVisual.style.transition = 'transform 0.6s ease';
      heroVisual.style.transform = 'translate(0, 0)';
      setTimeout(() => {
        heroVisual.style.transition = '';
      }, 600);
    });
  }

  // ---- CTA ripple effect ----
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        transform: scale(0);
        animation: rippleAnim 0.6s ease forwards;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  // ---- Inject ripple keyframes ----
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes rippleAnim {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(styleSheet);

  // ---- Intersection Observer for scroll indicator fade ----
  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      const opacity = Math.max(0, 1 - window.scrollY / 300);
      scrollIndicator.style.opacity = opacity;
    }, { passive: true });
  }

  // ---- Re-trigger hand drawing animation on visibility ----
  const handSvg = document.getElementById('hand-svg');
  if (handSvg && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Reset all hand-path animations
          handSvg.querySelectorAll('.hand-path, .hand-detail, .hand-label').forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // trigger reflow
            el.style.animation = '';
          });
        }
      });
    }, { threshold: 0.3 });

    observer.observe(handSvg);
  }

  // ---- Gentle floating animation for the whole hand ----
  if (heroVisual) {
    const handWrapper = heroVisual.querySelector('.hero__hand-wrapper');
    if (handWrapper) {
      let floatFrame;
      let startTime = performance.now();

      function floatAnimate(time) {
        const elapsed = (time - startTime) / 1000;
        const yOffset = Math.sin(elapsed * 0.8) * 6;
        const rotation = Math.sin(elapsed * 0.5) * 1.2;
        handWrapper.style.transform = `translateY(${yOffset}px) rotate(${rotation}deg)`;
        floatFrame = requestAnimationFrame(floatAnimate);
      }

      // Start floating after the draw animation completes
      setTimeout(() => {
        floatFrame = requestAnimationFrame(floatAnimate);
      }, 3500);
    }
  }
});
