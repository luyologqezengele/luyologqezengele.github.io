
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
      var endpoint='https://formspree.io/f/mrpqnzda';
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
(function(){
  var reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  window.__rvReady=true;
  /* service filter */
  var chips=[].slice.call(document.querySelectorAll('.chip'));
  if(chips.length){
    var cards=[].slice.call(document.querySelectorAll('#svc a'));
    var labels={students:' for students',researchers:' for lecturers and researchers',orgs:' for organisations'};
    var words=['no','one','two','three','four','five','six'];
    chips.forEach(function(ch){
      ch.addEventListener('click',function(){
        var f=ch.getAttribute('data-f'),n=0;
        chips.forEach(function(c){c.setAttribute('aria-pressed',c===ch?'true':'false');});
        cards.forEach(function(a){
          var show=f==='all'||(' '+a.getAttribute('data-for')+' ').indexOf(' '+f+' ')>-1;
          a.hidden=!show;if(show)n++;
        });
        document.getElementById('chipnote').textContent=f==='all'?'Showing all six services.':'Showing '+words[n]+' '+(n===1?'service':'services')+labels[f]+'.';
      });
    });
  }
  /* scroll reveal: runs once per element, then steps aside so hover effects stay quick */
  var sel='.head,.svc a,.card,.case,.how>div,.steps li,.creds>div,.covers li,.faq details,.band .wrap>div,.feature>div,.tool,.notebox,.facts>div,.ba figure';
  var items=[].slice.call(document.querySelectorAll(sel)).filter(function(el){return !el.closest('.hero,.pagehead');});
  if(reduce||!('IntersectionObserver' in window)){return finish();}
  items.forEach(function(el){
    el.classList.add('rv');
    var i=[].indexOf.call(el.parentNode.children,el);
    el.style.setProperty('--d',(Math.min(i,5)*0.07).toFixed(2)+'s');
  });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;
      var el=en.target;io.unobserve(el);el.classList.add('in');
      var d=parseFloat(el.style.getPropertyValue('--d'))||0;
      setTimeout(function(){el.classList.remove('rv','in');el.style.removeProperty('--d');},900+d*1000);
    });
  },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  items.forEach(function(el){io.observe(el);});
  finish();
  function finish(){
    /* hero illustration: plays once, with a gentle pointer drift on desktop */
    var art=document.getElementById('art');
    if(art){
      var cnt=art.querySelector('[data-count]'),target=cnt?parseInt(cnt.getAttribute('data-count'),10):0;
      var play=function(){
        if(art.classList.contains('play'))return;
        art.classList.add('play');
        if(cnt&&!reduce){
          var t0=null;cnt.textContent='0';
          (function step(ts){
            if(!t0)t0=ts;
            var p=Math.max(0,Math.min(1,(ts-t0-800)/1200));
            cnt.textContent=Math.round(target*(1-Math.pow(1-p,3)));
            if(ts-t0<2100){requestAnimationFrame(step);}else{cnt.textContent=target;}
          })(performance.now());
        }
      };
      if(reduce||!('IntersectionObserver' in window)){play();}
      else{var ao=new IntersectionObserver(function(es){if(es[0].isIntersecting){play();ao.disconnect();}},{threshold:.25});ao.observe(art);}
      var hero=art.closest('.hero');
      if(hero&&!reduce&&window.matchMedia&&matchMedia('(pointer: fine)').matches){
        hero.addEventListener('pointermove',function(e){
          var r=hero.getBoundingClientRect();
          art.style.setProperty('--px',(((e.clientX-r.left)/r.width-.5)*2).toFixed(3));
          art.style.setProperty('--py',(((e.clientY-r.top)/r.height-.5)*2).toFixed(3));
        });
        hero.addEventListener('pointerleave',function(){art.style.setProperty('--px',0);art.style.setProperty('--py',0);});
      }
    }
  }
})();
