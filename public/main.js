const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú')}));const form=document.querySelector('#brief');document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{form.elements.servicio.value=a.dataset.service}));let brief='';form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);brief='Solicitud de proyecto — syraxStudio\n\nNombre: '+d.get('nombre')+'\nCorreo: '+d.get('correo')+'\nServicio: '+d.get('servicio')+'\n\nDescripción:\n'+d.get('detalle');document.querySelector('#result').hidden=false});document.querySelector('#download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='solicitud-syraxStudio.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});document.querySelector('#year').textContent=new Date().getFullYear();


(() => {
  const phrase = document.getElementById('hero-phrase');
  if (!phrase) return;
  const terms = ['idea.', 'negocio.', 'próximo gran proyecto.'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let cycle;
  let transition;
  function stop() {
    clearInterval(cycle);
    clearTimeout(transition);
    phrase.classList.remove('changing');
  }
  function start() {
    stop();
    if (reducedMotion.matches || document.hidden) return;
    cycle = setInterval(() => {
      phrase.classList.add('changing');
      transition = setTimeout(() => {
        current = (current + 1) % terms.length;
        phrase.textContent = terms[current];
        phrase.classList.remove('changing');
      }, 220);
    }, 3000);
  }
  reducedMotion.addEventListener('change', start);
  document.addEventListener('visibilitychange', start);
  start();
})();

(() => {
  const halo = document.getElementById('pointer-halo');
  if (!halo) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, x = 0, y = 0, activeTouch = null;
  function paint() {
    frame = 0;
    halo.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    halo.classList.add('is-visible');
  }
  function track(clientX, clientY) {
    if (reducedMotion.matches) return;
    x = clientX;
    y = clientY;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function hide() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    halo.classList.remove('is-visible');
  }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch' && activeTouch === null) track(event.clientX,event.clientY);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch') hide();
  }, { passive: true });
  window.addEventListener('touchstart', event => {
    if (activeTouch !== null) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    activeTouch = touch.identifier;
    track(touch.clientX,touch.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', event => {
    const touch = Array.from(event.touches).find(t => t.identifier === activeTouch);
    if (touch) track(touch.clientX,touch.clientY);
  }, { passive: true });
  function endTouch(event) {
    if (Array.from(event.changedTouches).some(t => t.identifier === activeTouch)) {
      activeTouch = null;
      hide();
    }
  }
  window.addEventListener('touchend', endTouch, { passive: true });
  window.addEventListener('touchcancel', endTouch, { passive: true });
  window.addEventListener('blur', () => { activeTouch = null; hide(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { activeTouch = null; hide(); } });
  reducedMotion.addEventListener('change', hide);
})();
