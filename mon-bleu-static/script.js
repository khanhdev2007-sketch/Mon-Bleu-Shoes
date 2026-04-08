// ===== MOBILE MENU =====
const header = document.getElementById('header');
const btnHamburger = document.getElementById('btn-hamburger');
const navMobile = document.getElementById('nav-mobile');
const iconMenu = document.getElementById('icon-menu');
const iconClose = document.getElementById('icon-close');

btnHamburger.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  iconMenu.style.display = isOpen ? 'none' : 'block';
  iconClose.style.display = isOpen ? 'block' : 'none';
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    iconMenu.style.display = 'block';
    iconClose.style.display = 'none';
  });
});

// ===== HEADER SHADOW ON SCROLL =====
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.fade-up, .fade-left, .fade-scale').forEach(el => {
  observer.observe(el);
});

// ===== COLOR DOTS =====
document.querySelectorAll('.color-dots').forEach(dotsWrap => {
  const card = dotsWrap.closest('.product-card');
  const img = card.querySelector('.product-img');
  const originalSrc = img.src;
  const label = dotsWrap.querySelector('.color-label');
  const dots = dotsWrap.querySelectorAll('.color-dot');

  const setImageAndFilter = (dot) => {
    const filter = dot.dataset.filter;
    const imageSrc = dot.dataset.image || dot.dataset.img || originalSrc;
    img.src = imageSrc;
    img.style.filter = filter === 'none' ? '' : filter;
    if (label) label.textContent = dot.title || '';
  };

  const restoreActiveDot = () => {
    const activeDot = dotsWrap.querySelector('.color-dot.active');
    if (activeDot) {
      setImageAndFilter(activeDot);
    } else {
      img.src = originalSrc;
      img.style.filter = '';
      if (label) label.textContent = 'Chọn màu mà bạn thích';
    }
  };

  dots.forEach(dot => {
    // Hover preview
    dot.addEventListener('mouseenter', () => {
      setImageAndFilter(dot);
    });

    // Restore to active on mouse leave (if not clicked)
    dot.addEventListener('mouseleave', () => {
      restoreActiveDot();
    });

    // Click to lock selection
    dot.addEventListener('click', () => {
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      setImageAndFilter(dot);
    });
  });

  restoreActiveDot();
});

document.querySelectorAll('.product-card').forEach(card => {
  const detailButton = card.querySelector('.btn-product');
  const panel = card.querySelector('.product-detail-panel');
  const optionButtons = panel?.querySelectorAll('.detail-card-option') || [];
  const buyButton = panel?.querySelector('.detail-card-buy');

  if (!detailButton || !panel || !buyButton) return;

  const setActiveOption = (option) => {
    optionButtons.forEach(btn => btn.classList.remove('active'));
    option.classList.add('active');
    buyButton.href = option.dataset.link;
  };

  if (optionButtons.length > 0) {
    setActiveOption(optionButtons[0]);
  }

  optionButtons.forEach(option => {
    option.addEventListener('click', () => setActiveOption(option));
  });

  detailButton.addEventListener('click', () => {
    const isOpen = panel.classList.contains('active');
    document.querySelectorAll('.product-detail-panel.active').forEach(openPanel => {
      openPanel.classList.remove('active');
    });
    if (!isOpen) {
      panel.classList.add('active');
    }
  });
});

// ===== CURRENT YEAR IN FOOTER =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-desktop a, .nav-mobile a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + id
            ? 'var(--primary-text)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));
