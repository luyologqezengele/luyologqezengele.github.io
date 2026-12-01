
(function(){
  /* title and description checker */
  function bind(inId,cId,mId,vId,max,minGood,pId,fallback,msgs){
    var inp=document.getElementById(inId);if(!inp)return;
    var c=document.getElementById(cId),m=document.getElementById(mId),v=document.getElementById(vId),p=document.getElementById(pId);
    function run(){
      var s=inp.value.trim(),n=s.length;
      c.textContent=n+' / '+max;
      m.style.width=Math.min(100,n/max*100)+'%';
      m.className='';
      if(!n){v.textContent=msgs.empty;p.textContent=fallback;return;}
      if(n<minGood){m.className='warn';v.textContent=msgs.short;}
      else if(n<=max){m.className='ok';v.textContent=msgs.good;}
      else{m.className='bad';v.textContent=msgs.long;}
      p.textContent=n>max?s.slice(0,max).replace(/\s+\S*$/,'')+'…':s;
    }
    inp.addEventListener('input',run);run();
  }
  bind('inTitle','cTitle','mTitle','vTitle',60,30,'pTitle','Your page title appears here',{
    empty:'Type or paste a page title to check it.',
    short:'A little short. Add what you do and where you do it.',
    good:'Good length. Check that it names what you do and where.',
    long:'Too long. Search results usually cut titles after about 60 characters.'});
  bind('inDesc','cDesc','mDesc','vDesc',160,70,'pDesc','Your description appears here. Google cuts off what does not fit.',{
    empty:'The description is the short summary shown under your title in search.',
    short:'A little short. Say what the page offers and who it is for.',
    good:'Good length. It should read like a sentence a person would click on.',
    long:'Too long. Search results usually cut descriptions after about 160 characters.'});

  /* contact form */
  var need=document.getElementById('fNeed'),msg=document.getElementById('fMsg');
  var wanted='';
  [].slice.call(document.querySelectorAll('[data-need]')).forEach(function(a){
    a.addEventListener('click',function(){wanted=a.getAttribute('data-need');applyNeed();});
  });
  function applyNeed(){
    if(!need||!wanted)return;
    for(var i=0;i<need.options.length;i++){if(need.options[i].text===wanted){need.selectedIndex=i;}}
  }
  var form=document.getElementById('form'),built='';
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=document.getElementById('fName').value.trim(),mail=document.getElementById('fEmail').value.trim();
      var sub='Enquiry: '+need.value;
      built='Hi Luyolo,\n\n'+msg.value.trim()+'\n\nWhat I need: '+need.value+'\nName: '+name+'\nEmail: '+mail+'\n';
      var endpoint='';
      var fb=document.getElementById('fb'),sent=document.getElementById('sent');
      if(!endpoint){
        fb.hidden=false;
        try{location.href='mailto:gqezengelebackup@gmail.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(built);}catch(err){}
        return;
      }
      fetch(endpoint,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},
        body:JSON.stringify({name:name,email:mail,need:need.value,message:msg.value.trim(),_subject:sub})})
        .then(function(r){if(r.ok){sent.hidden=false;fb.hidden=true;form.reset();}else{fb.hidden=false;}})
        .catch(function(){fb.hidden=false;});
    });
    document.getElementById('copyBtn').addEventListener('click',function(){
      var out=document.getElementById('copied');
      try{navigator.clipboard.writeText(built).then(function(){out.textContent='Copied.';},function(){out.textContent='Copy was blocked. Please select the text in your email app.';});}
      catch(err){out.textContent='Copy was blocked. Please write to the address above.';}
    });
  }
  /* multi page: remember the service chosen on the previous page */
  try{
    [].slice.call(document.querySelectorAll('[data-need]')).forEach(function(a){
      a.addEventListener('click',function(){sessionStorage.setItem('need',a.getAttribute('data-need'));});
    });
    var s=sessionStorage.getItem('need');if(s&&need&&!document.body.hasAttribute('data-single')){wanted=s;applyNeed();}
  }catch(err){}
  window.__applyNeed=applyNeed;
})();
