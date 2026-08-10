const menuButton=document.querySelector('.menu-button');const nav=document.querySelector('.main-nav');menuButton?.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});document.querySelectorAll('.main-nav a').forEach(link=>{link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');});});const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));document.getElementById('year').textContent=new Date().getFullYear();

// Web3Forms Kontaktformular
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitButton = document.getElementById('contact-submit');
  const statusBox = document.getElementById('form-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = 'Wird gesendet …';
    statusBox.textContent = '';
    statusBox.className = 'form-status';

    try {
      const formData = new FormData(form);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        statusBox.textContent = 'Vielen Dank. Ihre Nachricht wurde erfolgreich gesendet.';
        statusBox.className = 'form-status success';
        form.reset();
      } else {
        throw new Error(data.message || 'Versand fehlgeschlagen');
      }
    } catch (error) {
      console.error('Web3Forms Fehler:', error);
      statusBox.textContent = 'Die Nachricht konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.';
      statusBox.className = 'form-status error';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Nachricht senden';
    }
  });
})();
