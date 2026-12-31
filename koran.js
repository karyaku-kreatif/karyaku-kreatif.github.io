(function(){
  var h=document.querySelector('body header'), tgl=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  if(h){
    var d=document.createElement('div'); d.className='dateline'; d.textContent=tgl+' · Edisi Indonesia'; h.prepend(d);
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
/* Kabar: judul artikel dari halaman blog, bisa diklik */
fetch('/blog/index.html').then(function(r){return r.ok?r.text():''}).then(function(html){
  var box=document.querySelector('.ticker div'); if(!box)return;
  var a=new DOMParser().parseFromString(html,'text/html').querySelectorAll('main a.text-lg[href^="/blog/"]');
  a=[].slice.call(a,0,8); if(!a.length)return;
  var s=box.querySelectorAll('span');
  s.forEach(function(x){x.textContent='';a.forEach(function(l){var n=document.createElement('a');n.href=l.getAttribute('href');n.textContent=l.textContent;x.append(n,' ◆ ')})});
  box.style.animationDuration=(a.length*11)+'s';
}).catch(function(){});
/* apps.json: perbaiki salah ketik, tambahkan aplikasi baru di apps.html */
(function(){
  function betulkan(){document.querySelectorAll('#appGrid p,main .prose p').forEach(function(p){if(p.textContent.indexOf('fflashlight')>-1)p.textContent=p.textContent.replace('fflashlight','flashlight')})}
  betulkan();
  var g=document.getElementById('appGrid'); if(g)new MutationObserver(betulkan).observe(g,{childList:true});
  if(!/\/apps(\.html)?$/.test(location.pathname))return;
  fetch('/apps.json?t='+Date.now()).then(function(r){return r.json()}).then(function(list){
    var box=document.querySelector('main .prose'), html=box.innerHTML;
    list.forEach(function(app){
      if(html.indexOf('id='+app.appId+'"')>-1)return;
      var d=document.createElement('div'); d.className='border p-5 mb-4 flex gap-4';
      var i=new Image(56,56); i.src=app.icon; i.alt='Ikon '+app.title; i.style.cssText='width:56px;height:56px';
      var t=document.createElement('div'), h=document.createElement('h2'), p=document.createElement('p'), l=document.createElement('a');
      h.textContent=app.title; p.textContent=app.summary||''; l.href=app.url; l.target='_blank'; l.rel='noopener'; l.textContent='Buka di Google Play';
      t.append(h,p,l); d.append(i,t); box.append(d);
    });
    var intro=box.querySelector('h1+p'); if(intro)intro.firstChild.textContent=intro.firstChild.textContent.replace(/\d+ aplikasi/,list.length+' aplikasi');
    betulkan();
  }).catch(function(){});
})();
