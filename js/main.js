document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Copy email button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailBtnText = document.getElementById('email-btn-text');

  if (copyEmailBtn && emailBtnText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        const originalText = emailBtnText.textContent;
        emailBtnText.textContent = 'Kopyalandı: ' + email;
        setTimeout(() => {
          emailBtnText.textContent = originalText;
        }, 2500);
      } catch (err) {
        emailBtnText.textContent = email;
      }
    });
  }

  // Static form handler (Cloudflare Pages friendly)
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) return;

      const subject = encodeURIComponent(`Portfolyo İletişim: ${name}`);
      const body = encodeURIComponent(`Gönderen: ${name} (${email})

Mesaj:
${message}`);
      
      formFeedback.textContent = 'E-posta istemciniz yönlendiriliyor...';
      window.location.href = `mailto:tuana.ozer@example.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
});
