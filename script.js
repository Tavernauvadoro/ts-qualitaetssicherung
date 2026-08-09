const menuButton=document.querySelector('.menu-button');const nav=document.querySelector('.main-nav');menuButton?.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});document.querySelectorAll('.main-nav a').forEach(link=>{link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');});});const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));document.getElementById('year').textContent=new Date().getFullYear();

// EmailJS Kontaktformular
(() => {
  const form = document.getElementById('contact-form');
  if (!form || typeof emailjs === 'undefined') return;

  emailjs.init({ publicKey: 'YXvz73Ufn1CLIoIkx' });

  const submitButton = document.getElementById('contact-submit');
  const statusBox = document.getElementById('form-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('contact-name')?.value.trim() || '';
    const phone = document.getElementById('contact-phone')?.value.trim() || '';
    const email = document.getElementById('contact-email')?.value.trim() || '';
    const service = document.getElementById('contact-service')?.value || '';
    const message = document.getElementById('contact-message')?.value.trim() || '';

    if (!name || !email || !message) {
      statusBox.textContent = 'Bitte füllen Sie Name, E-Mail und Nachricht aus.';
      statusBox.className = 'form-status error';
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Wird gesendet …';
    statusBox.textContent = '';
    statusBox.className = 'form-status';

    const templateParams = {
      name,
      email,
      phone,
      service,
      message,
      from_name: name,
      user_name: name,
      sender_name: name,
      from_email: email,
      user_email: email,
      reply_to: email,
      telephone: phone,
      telefon: phone,
      leistung: service,
      subject: `Neue Website-Anfrage: ${service || 'Allgemein'}`,
      title: `Neue Website-Anfrage: ${service || 'Allgemein'}`,
      time: new Date().toLocaleString('de-DE')
    };

    try {
      await emailjs.send(
        'service_9l8xfp3',
        'template_ofzrnzj',
        templateParams,
        { publicKey: 'YXvz73Ufn1CLIoIkx' }
      );

      statusBox.textContent = 'Vielen Dank. Ihre Nachricht wurde erfolgreich gesendet.';
      statusBox.className = 'form-status success';
      form.reset();
    } catch (error) {
      console.error('EmailJS Fehler:', error);
      statusBox.textContent = 'Die Nachricht konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.';
      statusBox.className = 'form-status error';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Nachricht senden';
    }
  });
})();
