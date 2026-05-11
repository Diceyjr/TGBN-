/* =============================================
   TBGN — Main JS (Global)
   ============================================= */

// === NAVBAR ===
(function () {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
  });

  // Set active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// === SCROLL FADE IN ===
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
})();

// === UTILS ===
const TBGN = {
  // Format currency
  formatPrice(amount, currency = 'NGN') {
    if (currency === 'NGN') {
      return `₦${Number(amount).toLocaleString()}`;
    }
    return `$${Number(amount).toFixed(2)}`;
  },

  // Format date
  formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  },

  // Show toast notification
  toast(message, type = 'success') {
    const existing = document.querySelector('.tbgn-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `tbgn-toast tbgn-toast--${type}`;
    toast.textContent = message;

    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '32px',
      right: '32px',
      background: type === 'success' ? 'var(--gold)' : '#e74c3c',
      color: type === 'success' ? 'var(--deep)' : '#fff',
      padding: '14px 24px',
      borderRadius: '6px',
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      fontWeight: '600',
      zIndex: '9999',
      boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
      transform: 'translateY(20px)',
      opacity: '0',
      transition: 'all 0.3s ease'
    });

    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    setTimeout(() => {
      toast.style.transform = 'translateY(20px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  // Get URL params
  getParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }
};

window.TBGN = TBGN;
