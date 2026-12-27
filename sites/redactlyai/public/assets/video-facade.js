(function(){
  function play(a,e){
    e.preventDefault();
    var id=a.getAttribute('data-yt'); if(!id) return;
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    f.title=a.getAttribute('data-title')||'Video';
    f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen=true;
    var box=document.createElement('div'); box.className=a.className; box.setAttribute('style',a.getAttribute('style')||'');
    box.appendChild(f); a.parentNode.replaceChild(box,a); f.focus();
  }
  function init(){
    document.querySelectorAll('a.cl-video[data-yt]').forEach(function(a){
      a.addEventListener('click',function(e){play(a,e)});
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
