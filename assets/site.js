(function(){
var btn=document.getElementById('menubtn'),menu=document.getElementById('mobilemenu');
if(btn&&menu){btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.textContent=o?'\u2715':'\u2630';document.documentElement.style.overflow=o?'hidden':'';});
window.addEventListener('resize',function(){if(window.innerWidth>900&&menu.classList.contains('open')){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='\u2630';document.documentElement.style.overflow='';}});}
document.querySelectorAll('.has-drop>button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.has-drop.open').forEach(function(l){l.classList.remove('open')});}});
})();
