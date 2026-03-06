document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const nome = event.target.querySelector('[name="nome"]').value.trim();
  alert(`Obrigado, ${nome || 'cliente'}! Recebemos sua solicitação e entraremos em contato em breve.`);
  event.target.reset();
});
