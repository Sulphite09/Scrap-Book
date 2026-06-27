// ── LOADING SCREEN CONTROLLER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading');
    loader.classList.add('hide');
    
    setTimeout(() => {
      loader.style.display = 'none';
      document.getElementById('scrapbook').style.display = 'block';
      initScrapbook();
    }, 900); // Matches CSS fade out time
  }, 3100);  // Visual timing for loading scene
});

// Initialization wrapper
function initScrapbook() {
  createNavDots();
  initScrollReveal();
  triggerConfetti();
}

// ── NAVIGATION DOTS ──
function createNavDots() {
  const pages = document.querySelectorAll('[data-page]');
  const dotBox = document.getElementById('navDots');
  
  // Dynamically generate side tracker dots
  pages.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'ndot';
    dot.addEventListener('click', () => pages[i].scrollIntoView({ behavior: 'smooth' }));
    dotBox.appendChild(dot);
  });
  
  // Track viewport crossing to highlight dots active state
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = +entry.target.dataset.page;
        document.querySelectorAll('.ndot').forEach((dot, i) => dot.classList.toggle('active', i === index));
      }
    });
  }, { threshold: 0.5 });
  
  pages.forEach(page => observer.observe(page));
}

// ── SCROLL REVEAL ANIMATIONS ──
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger cascading presentation delays
        setTimeout(() => entry.target.classList.add('in'), i * 110);
      }
    });
  }, { threshold: 0.12 });
  
  revealElements.forEach(el => observer.observe(el));
}

// ── CONFETTI GENERATOR (END PAGE) ──
function triggerConfetti() {
  const endPage = document.getElementById('pg-end');
  const canvasBox = document.getElementById('confetti-box');
  const colors = ['#E8A598', '#F5D76E', '#8FAF7E', '#7BA7BC', '#B8A9D9', '#F4A57A'];
  let triggered = false;
  
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      
      for (let i = 0; i < 55; i++) {
        const drop = document.createElement('div');
        drop.className = 'conf';
        drop.style.cssText = `
          left: ${Math.random() * 100}%;
          top: ${-20 - Math.random() * 80}px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          width: ${6 + Math.random() * 10}px;
          height: ${6 + Math.random() * 10}px;
          border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
          animation-duration: ${3 + Math.random() * 4}s;
          animation-delay: ${Math.random() * 2}s;
        `;
        canvasBox.appendChild(drop);
      }
    }
  }, { threshold: 0.3 });
  
  observer.observe(endPage);
}

// ── CORNER FOLD CLICK NAVIGATION ──
document.querySelectorAll('.fold').forEach(fold => {
  fold.addEventListener('click', () => {
    const currentPage = fold.closest('[data-page]');
    const nextPage = currentPage.nextElementSibling;
    if (nextPage && nextPage.hasAttribute('data-page')) {
      nextPage.scrollIntoView({ behavior: 'smooth' });
    }
  });
});