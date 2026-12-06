const button=document.querySelector('.menu-toggle');
const nav=document.querySelector('#primary-nav');
function setMenu(open){nav.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close navigation':'Open navigation')}
button.addEventListener('click',()=>setMenu(button.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setMenu(false);button.focus()}});

