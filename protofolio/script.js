tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#0b0f19',
        cardBg: '#111827',
        accent: '#6366f1',
        accentHover: '#4f46e5'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  menuBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    menuBtn.innerHTML = `<i data-lucide="${isOpen ? 'menu' : 'x'}" class="h-6 w-6"></i>`;
    lucide.createIcons();
  });

  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = '<i data-lucide="menu" class="h-6 w-6"></i>';
    lucide.createIcons();
  }));

  document.getElementById('year').textContent = new Date().getFullYear();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
});