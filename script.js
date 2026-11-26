/**
 * Prajjwal Dewangan - Portfolio Script
 * Clean, lightweight, and robust script handling theme toggling, test bench simulations, and modal interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initSimulator();
  initResumeModal();
  initContactForm();
  initCopyActions();
});

/* ==========================================================================
   1. Theme Toggle (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem('prajjwal_theme') || 'dark';
  setTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('prajjwal_theme', theme);
    if (theme === 'light') {
      themeIcon.className = 'fa-solid fa-sun';
      themeIcon.style.color = '#f59e0b';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
      themeIcon.style.color = '';
    }
  }
}

/* ==========================================================================
   2. Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isVisible = navMenu.style.display === 'flex';
    navMenu.style.display = isVisible ? 'none' : 'flex';
    if (!isVisible) {
      navMenu.style.flexDirection = 'column';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '100%';
      navMenu.style.left = '0';
      navMenu.style.right = '0';
      navMenu.style.background = 'var(--bg-primary)';
      navMenu.style.padding = '1.5rem';
      navMenu.style.borderBottom = '1px solid var(--border-color)';
      navMenu.style.gap = '1rem';
    }
    toggleBtn.innerHTML = isVisible ? '<i class="fa-solid fa-bars"></i>' : '<i class="fa-solid fa-xmark"></i>';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 680) {
        navMenu.style.display = 'none';
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });
  });
}

/* ==========================================================================
   3. Interactive Test Bench Simulator
   ========================================================================== */
function initSimulator() {
  const buttons = document.querySelectorAll('.sim-btn');
  const variantsEl = document.getElementById('sim-variants');
  const poolEl = document.getElementById('sim-pool');
  const top1El = document.getElementById('sim-top1');
  const genEl = document.getElementById('sim-gen');
  const evalEl = document.getElementById('sim-eval');

  const testCases = [
    {
      variants: '"Dyut Sabha gambling consequences", "Yudhishthira stakes in dice game", "Draupadi humiliation council consequences"',
      pool: 'Dense ChromaDB (20) + Sparse BM25 (20) → 34 unique merged candidate chunks',
      top1: 'Sabha Parva Ch. 65-68 (Cross-Encoder score: 0.942)',
      gen: 'Synthesized grounded response with precise parva citations and zero medical/historical hallucination.',
      eval: 'Faithfulness: 0.96 / 1.0 • Answer Relevance: 0.94 / 1.0'
    },
    {
      variants: '"Abhimanyu circular battle formation", "Who penetrated the Chakravyuha", "Tactics to breach and exit Chakravyuha"',
      pool: 'Dense ChromaDB (20) + Sparse BM25 (20) → 38 unique merged candidate chunks',
      top1: 'Drona Parva Ch. 34-45 (Cross-Encoder score: 0.968)',
      gen: 'Accurately articulated knowledge boundary: Abhimanyu mastered entrance strategy but not exit protocol.',
      eval: 'Faithfulness: 0.98 / 1.0 • Answer Relevance: 0.96 / 1.0'
    },
    {
      variants: '"Vidura Niti moral principles", "Vidura advice on peace and justice", "Dhritarashtra dialogue with Vidura before war"',
      pool: 'Dense ChromaDB (20) + Sparse BM25 (20) → 31 unique merged candidate chunks',
      top1: 'Udyoga Parva (Prajagara Parva) (Cross-Encoder score: 0.935)',
      gen: 'Structured diplomatic counsel extracted covering statecraft, righteousness, and forewarning of dynasty ruin.',
      eval: 'Faithfulness: 0.95 / 1.0 • Answer Relevance: 0.93 / 1.0'
    }
  ];

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const idx = parseInt(btn.getAttribute('data-sim'), 10);
      const data = testCases[idx];
      if (!data) return;

      variantsEl.textContent = data.variants;
      poolEl.textContent = data.pool;
      top1El.textContent = data.top1;
      genEl.textContent = data.gen;
      evalEl.textContent = data.eval;
    });
  });
}

/* ==========================================================================
   4. Resume Modal Handler
   ========================================================================== */
function initResumeModal() {
  const openBtn = document.getElementById('open-resume-btn');
  const closeBtn = document.getElementById('close-resume-btn');
  const closeActionBtn = document.getElementById('modal-close-action-btn');
  const modal = document.getElementById('resume-modal');
  const printBtn = document.getElementById('print-resume-btn');

  if (!modal) return;

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeActionBtn) closeActionBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   5. Contact Form Handler
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - ${name}`);
    const mailtoBody = encodeURIComponent(
      `Hello Prajjwal,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    );

    window.location.href = `mailto:prajjwald1@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    showToast('Drafted email. Opening your default mail client...');
    form.reset();
  });
}

/* ==========================================================================
   6. Copy to Clipboard & Toast
   ========================================================================== */
function initCopyActions() {
  const emailBtn = document.getElementById('copy-email-btn');
  const phoneBtn = document.getElementById('copy-phone-btn');

  if (emailBtn) {
    emailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      copyText('prajjwald1@gmail.com', 'Email copied to clipboard');
    });
  }

  if (phoneBtn) {
    phoneBtn.addEventListener('click', (e) => {
      e.preventDefault();
      copyText('+918839365275', 'Phone number copied to clipboard');
    });
  }
}

function copyText(text, msg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallback(text, msg));
  } else {
    fallback(text, msg);
  }
}

function fallback(text, msg) {
  const t = document.createElement('textarea');
  t.value = text;
  t.style.position = 'fixed';
  t.style.left = '-9999px';
  document.body.appendChild(t);
  t.select();
  document.execCommand('copy');
  document.body.removeChild(t);
  showToast(msg);
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 250);
  }, 2600);
}
