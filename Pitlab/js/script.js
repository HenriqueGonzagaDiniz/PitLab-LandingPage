document.addEventListener('DOMContentLoaded', function () {
  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (Array.from(revealEls).indexOf(entry.target) % 3) * 0.1 + 's';
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  }

  // Phone mask
  const whatsappInput = document.getElementById('whatsapp');
  if (whatsappInput) {
    whatsappInput.addEventListener('input', function () {
      let v = this.value.replace(/\D/g, '').substring(0, 11);
      if (v.length > 10) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      else if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 6)}-${v.slice(6)}`;
      else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      this.value = v;
    });
  }

  // Form submit → WhatsApp
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const tel = document.getElementById('whatsapp').value.trim();
      const serv = document.getElementById('servico').value;
      const msg = document.getElementById('mensagem').value.trim();

      if (!nome || !tel || !serv) {
        alert('Por favor, preencha os campos obrigatórios.');
        return;
      }

      const text = encodeURIComponent(
        `Olá! Meu nome é *${nome}*.\n` +
        `📱 Telefone: ${tel}\n` +
        `🔧 Interesse: ${serv}\n` +
        (msg ? `💬 Mensagem: ${msg}` : '')
      );

      const toast = document.getElementById('toast');
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
        window.open(`https://wa.me/558198294243?text=${text}`, '_blank');
      }, 1200);
    });
  }

  // Header scroll style
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
      header.style.boxShadow =
        window.scrollY > 10 ? '0 4px 30px rgba(0,0,0,0.5)' : 'none';
    }
  });
});
