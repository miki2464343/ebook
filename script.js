(() => {
 const config=window.SITE_CONFIG||{};
 const menu=document.querySelector('.menu'),nav=document.querySelector('#links'),toast=document.querySelector('.toast');
 const notify=(message)=>{toast.textContent=message;toast.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),5200)};
 if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}})}
 document.querySelectorAll('[data-price]').forEach(n=>n.textContent=config.priceLabel||'Cena do uzupełnienia');
 document.querySelectorAll('.checkout').forEach(b=>b.addEventListener('click',()=>{const url=(config.checkoutUrl||'').trim();if(/^https:\/\//i.test(url)){location.assign(url)}else notify('To wersja demonstracyjna. Uzupełnij checkoutUrl w config.js i skonfiguruj dostarczenie PDF w platformie sprzedażowej.')}));
 if(config.sellerName)document.querySelectorAll('[data-seller]').forEach(n=>n.textContent=config.sellerName);
 const email=document.querySelector('[data-email]');if(email&&config.sellerEmail){email.href='mailto:'+config.sellerEmail;email.textContent=config.sellerEmail}
 document.querySelectorAll('[data-legal]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();notify('Ten dokument wymaga uzupełnienia i opublikowania przez sprzedawcę przed uruchomieniem sprzedaży.')}));
 document.querySelector('#year').textContent=String(new Date().getFullYear());
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if('IntersectionObserver'in window&&!reduced){const items=document.querySelectorAll('.card,.chapters article,.previews figure,.steps article,.audience-list article');items.forEach(x=>x.classList.add('reveal'));const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});items.forEach(x=>io.observe(x))}
})();