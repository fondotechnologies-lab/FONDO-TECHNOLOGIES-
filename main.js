(function(){
var b=document.querySelector('.menu-btn'),d=document.documentElement;
if(b){b.addEventListener('click',function(){var o=d.classList.toggle('menu-open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){d.classList.remove('menu-open');b.setAttribute('aria-expanded',false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){d.classList.remove('menu-open');b.setAttribute('aria-expanded',false)}})}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
