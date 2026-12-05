// Phrase d'introduction dynamique, avec un contenu initial lisible sans JavaScript.
document.addEventListener("DOMContentLoaded", function() {
  const typedSpan = document.querySelector(".typed[data-typed-items]");
  if (!typedSpan || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const items = typedSpan.dataset.typedItems.split(",").map(item => item.trim()).filter(Boolean);
  if (items.length < 2) return;

  let itemIndex = 0;
  let charIndex = items[0].length;
  let deleting = true;

  function typeNextCharacter() {
    const current = items[itemIndex];
    charIndex += deleting ? -1 : 1;
    typedSpan.textContent = current.slice(0, charIndex);

    if (charIndex === 0 && deleting) {
      deleting = false;
      itemIndex = (itemIndex + 1) % items.length;
    } else if (charIndex === items[itemIndex].length && !deleting) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1400);
      return;
    }
    window.setTimeout(typeNextCharacter, deleting ? 45 : 75);
  }

  window.setTimeout(typeNextCharacter, 1800);
});

// ============================================
// 1. PRELOADER
// ============================================
function hidePreloader() {
  var preloader = document.getElementById('preloader');
  var navbar = document.getElementById('mainNavbar');
  var welcome = document.getElementById('welcome');

  function revealHero() {
    if (welcome && !welcome.classList.contains('hero-ready')) {
      window.requestAnimationFrame(function() {
        welcome.classList.add('hero-ready');
      });
    }
  }

  if (preloader) {
    preloader.classList.add('loaded');
    setTimeout(function() {
      if (preloader.parentNode) preloader.remove();
      revealHero();
    }, 800);
  } else {
    revealHero();
  }

  if (navbar) navbar.classList.add('nav-visible');
}
if (document.readyState === 'complete') {
  setTimeout(hidePreloader, 800);
} else {
  window.addEventListener('load', function() {
    setTimeout(hidePreloader, 800);
  });
}
setTimeout(hidePreloader, 5000);

// ============================================
// 2. AOS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('[data-aos-delay]').forEach(function(el) {
    el.removeAttribute('data-aos-delay');
  });

  if (typeof AOS !== 'undefined') {
    AOS.init({
      once: true,
      easing: 'ease-out-cubic',
      duration: 500,
      offset: 80,
      delay: 0,
      anchorPlacement: 'top-bottom',
      throttleDelay: 0,
      debounceDelay: 0,
      startEvent: 'scroll',
    });
  }
});

window.addEventListener('load', function() {
  if (typeof AOS !== 'undefined') {
    setTimeout(function() {
      AOS.refreshHard();
    }, 150);
  }
});

window.addEventListener('resize', function() {
  if (typeof AOS !== 'undefined') {
    setTimeout(function() {
      AOS.refreshHard();
    }, 100);
  }
});

// ============================================
// 5. ACTIVE NAV LINK (CORRIGÉ)
// ============================================
function updateActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var links = document.querySelectorAll('.navbar .nav-link');
  var current = '';
  var scrollPos = window.scrollY + 100;

  sections.forEach(function(s) {
    var top = s.offsetTop;
    var height = s.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      current = s.getAttribute('id');
    }
  });

  links.forEach(function(l) {
    l.classList.remove('active-section');
    if (l.getAttribute('href') === '#' + current) {
      l.classList.add('active-section');
    }
  });
}

window.addEventListener('scroll', function() {
  updateActiveNav();
});

// ============================================
// 6. NAVBAR SCROLL EFFECT (CORRIGÉ)
// ============================================
function updateNavbarScroll() {
  var navbar = document.querySelector('#mainNavbar');
  if (!navbar) return;
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Un seul cycle par image, au lieu de trois écouteurs concurrents.
var scrollTicking = false;
function handleViewportChange() {
  if (scrollTicking) return;

  scrollTicking = true;
  window.requestAnimationFrame(function() {
    updateActiveNav();
    updateNavbarScroll();
    scrollTicking = false;
  });
}

window.addEventListener('scroll', handleViewportChange, { passive: true });
window.addEventListener('resize', handleViewportChange, { passive: true });
document.addEventListener('DOMContentLoaded', handleViewportChange);

// ============================================
// 7. SMOOTH SCROLL (CORRIGÉ)
// ============================================
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});

// ============================================
// 8. LAZY IMAGES
// ============================================
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('img.lazy').forEach(function(img) {
    var src = img.getAttribute('data-src');
    if (src) {
      img.src = src;
      img.onload = function() {
        img.classList.add('loaded');
      };
    }
  });
});

// ============================================
// 9. DARK MODE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;

  const html = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;

  try {
    preference = localStorage.getItem('theme');
  } catch (e) {}

  function applyTheme(isDark) {
    if (isDark) html.setAttribute('data-theme', 'dark');
    else html.removeAttribute('data-theme');
    button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    button.title = isDark ? 'Activer le mode clair' : 'Activer le mode sombre';
  }

  function syncTheme() {
    const hasPreference = preference === 'light' || preference === 'dark';
    applyTheme(hasPreference ? preference === 'dark' : systemTheme.matches);
  }

  syncTheme();
  systemTheme.addEventListener('change', syncTheme);

  button.addEventListener('click', function() {
    const isDark = html.getAttribute('data-theme') !== 'dark';
    preference = isDark ? 'dark' : 'light';
    applyTheme(isDark);
    try {
      localStorage.setItem('theme', preference);
    } catch (e) {}
  });
});

// ============================================
// 10. YEAR
// ============================================
document.addEventListener("DOMContentLoaded", function() {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});

