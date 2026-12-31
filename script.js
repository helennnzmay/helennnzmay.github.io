const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
for (const filter of filters) filter.addEventListener('click', () => {
 const category=filter.dataset.filter;
 for(const item of filters){const active=item===filter;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));}
 let count=0;
 for(const project of projects){const show=category==='all'||project.dataset.category===category;project.hidden=!show;if(show)count++;else project.querySelector('video')?.pause();}
 document.querySelector('.empty').hidden=count!==0;
});
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
