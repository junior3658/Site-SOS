const yearElement=document.getElementById('year');
if(yearElement) yearElement.textContent=new Date().getFullYear();

const menuToggle=document.getElementById('menuToggle');
const mobileMenu=document.getElementById('mobileMenu');

function setMenuState(isOpen){
  if(!menuToggle||!mobileMenu) return;
  mobileMenu.classList.toggle('open',isOpen);
  menuToggle.setAttribute('aria-expanded',String(isOpen));
  menuToggle.setAttribute('aria-label',isOpen?'Fermer le menu':'Ouvrir le menu');
}

if(menuToggle&&mobileMenu){
  menuToggle.addEventListener('click',()=>{
    setMenuState(menuToggle.getAttribute('aria-expanded')!=='true');
  });
  mobileMenu.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click',()=>setMenuState(false));
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape') setMenuState(false);
  });
  document.addEventListener('click',event=>{
    if(!mobileMenu.contains(event.target)&&!menuToggle.contains(event.target)){
      setMenuState(false);
    }
  });
  window.addEventListener('resize',()=>{
    if(window.innerWidth>=1024) setMenuState(false);
  });
}

const revealElements=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealElements.forEach(element=>observer.observe(element));
}else{
  revealElements.forEach(element=>element.classList.add('visible'));
}