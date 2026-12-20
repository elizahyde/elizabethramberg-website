(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-navigation');
  if (button && nav) {
    const setOpen = (open) => {
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open',open);
    };
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    window.addEventListener('keydown', (event) => {
      if(event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true'){setOpen(false);button.focus();}
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click',() => setOpen(false)));
    window.matchMedia('(min-width:821px)').addEventListener('change',() => setOpen(false));
  }
  const copy = document.querySelector('[data-copy-email]');
  const feedback = document.querySelector('.copy-feedback');
  if(copy && feedback){
    copy.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(copy.dataset.copyEmail);feedback.textContent='Email address copied.';}
      catch(error){feedback.textContent='Please select and copy the email address above.';}
    });
  }
})();
