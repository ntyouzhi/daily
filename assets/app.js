(function(){
  var tabs=document.querySelectorAll('.tab');
  if(!tabs.length) return;
  tabs.forEach(function(t){
    t.addEventListener('click',function(){
      tabs.forEach(function(x){x.classList.remove('on');});
      t.classList.add('on');
      var f=t.dataset.f,n=0;
      document.querySelectorAll('.item').forEach(function(c){
        var ok=(f==='all')||(f==='star'?c.dataset.star==='1':c.dataset.cat===f);
        c.style.display=ok?'':'none';
        if(ok)n++;
      });
      var e=document.getElementById('empty');
      if(e) e.style.display=n?'none':'block';
      var k=document.getElementById('cnt');
      if(k) k.textContent=n;
    });
  });
  var s=document.getElementById('q');
  if(s){
    s.addEventListener('input',function(){
      var v=s.value.trim().toLowerCase();
      document.querySelectorAll('.arow').forEach(function(r){
        r.style.display=(!v||r.textContent.toLowerCase().indexOf(v)>-1)?'':'none';
      });
      document.querySelectorAll('.month').forEach(function(m){
        var box=m.nextElementSibling,vis=0;
        if(box) box.querySelectorAll('.arow').forEach(function(r){if(r.style.display!=='none')vis++;});
        m.style.display=(!v||vis)?'':'none';
        if(box) box.style.display=(!v||vis)?'':'none';
      });
    });
  }
})();
