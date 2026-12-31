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
/* screenshot asli dari Play Store di artikel */
(function(){
  var ids={"/blog/kirim-file-antar-hp-lewat-wifi.html": ["com.KaryakuKreatif.FileTransfer"], "/blog/belajar-kode-morse-untuk-pemula.html": ["com.KaryakuKreatif.MorseDetector"], "/blog/cara-kerja-detektor-magnet-di-hp.html": ["com.KaryakuKreatif.SensorTools"], "/blog/simulasi-lokasi-android-untuk-uji-aplikasi.html": ["com.KaryakuKreatif.GeoSpoof"], "/blog/foto-berstempel-gps-kamera-koordinat.html": ["com.KaryakuKreatif.CoordinateCamera"], "/blog/kalender-masehi-hijriah-dan-jawa.html": ["com.KaryakuKreatif.Kalender"], "/blog/cek-sensor-hp-android.html": ["com.KaryakuKreatif.SensorTools"], "/blog/melihat-posisi-satelit-radar-langit.html": ["com.KaryakuKreatif.SatelliteDetector"], "/blog/cara-kerja-penyimpan-notifikasi-chat.html": ["com.KaryakuKreatif.ChatRecovery"], "/blog/tips-menerjemahkan-teks-suara-kamera.html": ["com.KaryakuKreatif.OnOffTranslator"], "/blog/menerjemahkan-kode-morse-suara-getar-senter.html": ["com.KaryakuKreatif.MorseDetector"], "/blog/peta-offline-dan-koordinat-gps.html": ["com.KaryakuKreatif.GPS"], "/blog/cara-mengubah-format-file-di-hp.html": ["com.KaryakuKreatif.AIOConverter"], "/blog/manfaat-kuis-pengetahuan-umum.html": ["com.KaryakuKreatif.KuisPengetahuanUmum"], "/blog/daftar-centang-bersama-lewat-wifi.html": ["com.karyaku.SimpleWiFiFileTransfer"], "/blog/memeriksa-qr-code-qris-dan-bahaya-quishing.html": ["com.karyaku.SimpleCodeScanner"], "/blog/latihan-berhitung-cepat-tabel-perkalian.html": ["com.Karyaku.MathQuiz"], "/blog/menulis-sms-efisien-template-dan-hitungan.html": ["com.Karyaku.FreeIndonesiaSMSOnline"], "/blog/koordinat-utm-dan-rekam-perjalanan-gpx.html": ["com.karyaku.offlineGPS"], "/blog/trivia-harian-kebiasaan-belajar-singkat.html": ["com.karyaku.KuisPulsaGratis2k20"], "/blog/obrolan-wifi-lokal-tanpa-akun.html": ["com.karyaku.SimpleChatRoom"], "/blog/kirim-file-hp-ke-pc-lewat-browser.html": ["com.KaryakuKreatif.FileTransfer"], "/blog/mengenal-qr-code-dan-barcode.html": ["com.KaryakuKreatif.CodeScanner"], "/blog/cara-belajar-fisika-lewat-kuis.html": ["com.KaryakuKreatif.KuisFisika"], "/blog/strategi-latihan-matematika-lewat-kuis.html": ["com.KaryakuKreatif.KuisMatematika"]}[location.pathname]; if(!ids)return;
  fetch('/apps.json?t='+Date.now()).then(function(r){return r.json()}).then(function(list){
    var box=document.querySelector('main .prose');
    var manual={"com.KaryakuKreatif.FileTransfer": ["https://play-lh.googleusercontent.com/-CED8z5Njzg6FllNqCvv9kvp0JmZTHFf5ErK9Eezq_DlOJ0X4D2a4LO0wMXJjZ_t1BOFyIVBNJppwe1Eg_P3VBo=w526", "https://play-lh.googleusercontent.com/LCVsbBvp5LizFdgczngvcVZJ7AbheoYkHRK3q-82xhdmEW48gWok0MVaV8IGx6Bd-mKPtMqDwYmXO9-LJmqH=w526", "https://play-lh.googleusercontent.com/GxxA-2w8V0e3LtQvRo06Lg-89rzINYXRNV5OP2bUSFus-HhIKhUZF7FZp3BhPBGR-e5wZcdlnJNICW5F4H-7=w526", "https://play-lh.googleusercontent.com/yW3ODh4YBBXaMlDhSF3nybDQF2DjrLK8g3ODl7IB-8diak95D0CBaS24dpVadwxnp1Gz_5gAPLGeqpBYzbWFkA=w526"]};
    list.forEach(function(a){ if((!a.screenshots||!a.screenshots.length)&&manual[a.appId])a.screenshots=manual[a.appId]; });
    list.forEach(function(a){
      if(ids.indexOf(a.appId)<0||!a.screenshots||!a.screenshots.length)return;
      var h=document.createElement('h2'),g=document.createElement('div'); h.textContent='Tampilan aplikasi '+a.title; g.className='shots';
      a.screenshots.forEach(function(u,n){var i=new Image(); i.loading='lazy'; i.src=u; i.alt='Screenshot '+(n+1)+' '+a.title; g.append(i)});
      box.append(h,g);
    });
  }).catch(function(){});
})();
