(function(){
var m=document.querySelector('.menu'),l=document.getElementById('menu');
if(m&&l){m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)})}
var f=document.getElementById('contact-form');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
document.getElementById('status').textContent='Demo only: this form has no backend, so nothing was sent.';f.reset()})}
})();
