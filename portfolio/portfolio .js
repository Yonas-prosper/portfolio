 // 1. Dynamic Footer Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Dark / Light Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', nextTheme);
      themeToggle.textContent = nextTheme === 'dark' ? '☀️ Light' : '🌙 Dark';
    });

    // 3. Project Category Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // 4. Copy Email to Clipboard
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyFeedback = document.getElementById('copyFeedback');

    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(() => {
        copyFeedback.textContent = 'Email copied to clipboard!';
        setTimeout(() => (copyFeedback.textContent = ''), 2500);
      });
    });

    // 5. Contact Form Submission Handler
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
      contactForm.reset();
      setTimeout(() => (formStatus.textContent = ''), 4000);
    });