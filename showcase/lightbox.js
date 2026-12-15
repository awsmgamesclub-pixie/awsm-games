// Click any figure image to open it full size; click again to close.
(function(){
  var lb=document.createElement('div'); lb.id='lb'; var im=document.createElement('img'); lb.appendChild(im);
  document.body.appendChild(lb);
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.matches && t.matches('figure img')){ im.src=t.src; lb.classList.add('on'); }
    else if(lb.contains(t)){ lb.classList.remove('on'); }
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') lb.classList.remove('on'); });
})();
