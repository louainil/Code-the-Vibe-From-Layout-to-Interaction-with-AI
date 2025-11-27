// Theme toggling and reveal animations
(function(){
  const toggle = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  // Initialize theme from localStorage or system preference
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  function setDark(dark){
    document.documentElement.classList.toggle('dark', dark);
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    icon.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }
  if(stored){
    setDark(stored === 'dark');
  } else {
    setDark(prefersDark);
  }

  toggle.addEventListener('click', ()=>{
    const isDark = document.documentElement.classList.contains('dark');
    setDark(!isDark);
  });

  // Reveal animation using IntersectionObserver
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        // apply small stagger using data-index
        const idx = Number(el.dataset.index || 0);
        el.style.animationDelay = (idx * 0.08) + 's';
        el.classList.add('revealed');
        obs.unobserve(el);
      }
    });
  },{threshold:0.12});

  cards.forEach(c => observer.observe(c));
})();
