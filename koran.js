(function(){
  var h=document.querySelector('body header'), tgl=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  if(h){
    var d=document.createElement('div'); d.className='dateline'; d.textContent=tgl+' · Edisi Indonesia'; h.appendChild(d);
    var t=document.createElement('div'); t.className='ticker';
    var s='Aplikasi Android gratis di Google Play ◆ Alat daring: QR code, sandi Morse, kalender, koordinat ◆ Panduan terbaru ada di halaman Blog ◆ ';
    t.innerHTML='<b>Kabar</b><div><span></span><span></span></div>';
    t.querySelectorAll('span').forEach(function(x){x.textContent=s+s});
    h.after(t);
  }
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(list){var i=0;list.forEach(function(e){if(!e.isIntersecting)return;e.target.style.animationDelay=(i++*90)+'ms';e.target.classList.add('on');io.unobserve(e.target);
    e.target.addEventListener('animationend',function(){e.target.classList.remove('ink','on')},{once:true})})});
  function pasang(){document.querySelectorAll('#appGrid>a,section a.block,details,main h2').forEach(function(el){if(!el.dataset.ink){el.dataset.ink=1;el.classList.add('ink');io.observe(el)}})}
  pasang();
  var g=document.getElementById('appGrid'); if(g)new MutationObserver(pasang).observe(g,{childList:true});
})();
