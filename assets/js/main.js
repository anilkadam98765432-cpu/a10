(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var F=[["steak", "Steak, 2.5 cm", "d", "8 to 10 min, turning every 2 min", "#B23A2A"], ["burger", "Burgers", "d", "8 to 10 min, flip once", "#7A3B25"], ["thigh", "Boneless chicken thighs", "d", "10 to 12 min, flip once", "#E3A15A"], ["bone", "Bone-in chicken", "i", "35 to 45 min, lid down, crisp over direct heat at the end", "#D98C4A"], ["sausage", "Sausages", "i", "Start indirect 12 min, finish direct 3 min", "#A4472C"], ["salmon", "Salmon fillet", "d", "6 to 8 min, skin side down first", "#F08A6B"], ["corn", "Corn on the cob", "d", "10 to 12 min, turning often", "#F2C230"], ["pepper", "Peppers and onions", "d", "8 to 10 min, turning", "#5E8C31"], ["halloumi", "Halloumi", "d", "2 min a side on a hot, oiled grate", "#F3E3C2"], ["potato", "Foil potato parcels", "i", "35 to 40 min, lid down", "#C9A26B"]],G='coal';
function zt(){var sel=all('#zt-f input').filter(function(i){return i.checked;}).map(function(i){return i.dataset.k;});var items=F.filter(function(f){return sel.indexOf(f[0])>-1;});
 $('zt-hz').setAttribute('d',G==='coal'?'M200 10A190 190 0 0 0 200 390z':'M150 17A190 190 0 0 0 150 383z');
 var d=items.filter(function(f){return f[2]==='d';}),n=items.filter(function(f){return f[2]==='i';}),svg='';
 function place(arr,cx){arr.forEach(function(f,k){var r=arr.length>4?30:38,cols=2,x=cx+((k%cols)-.5)*(r*2+10),y=110+Math.floor(k/cols)*(r*2+12);svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f[4]+'" stroke="#1C1A19" stroke-width="3"/><path d="M'+(x-r*.6)+' '+(y-r*.2)+'h'+(r*1.2)+'M'+(x-r*.6)+' '+(y+r*.25)+'h'+(r*1.2)+'" stroke="rgba(0,0,0,.35)" stroke-width="4" stroke-linecap="round"/>';});}
 place(d,110);place(n,290);$('zt-items').innerHTML=svg;
 $('zt-l').innerHTML=items.length?items.map(function(f){return '<li><i style="background:'+f[4]+'"></i><div><em>'+(f[2]==='d'?'Hot side':'Cool side')+'</em><b>'+f[1]+'</b><small>'+f[3]+'</small></div></li>';}).join(''):'<li><i style="background:#ccc"></i><div><b>Nothing on the grill yet</b><small>Pick a few foods to plan the zones.</small></div></li>';
 var x=G==='coal'?'Pile the lit coals on the left half of the kettle and set the lid vent over the cool side.':'Light the left burner on high and leave the other two off; close the lid to preheat for 10 to 15 minutes.';
 if(n.length&&d.length)x+=' Start the cool-side foods first, then add the hot-side foods so everything finishes together.';if(d.length>5)x+=' That is a crowded hot side: cook in two rounds rather than overloading it.';$('zt-x').textContent=x;}
if($('zt-f')){all('#zt-f input').forEach(function(i){i.addEventListener('change',zt);});all('#zt-g button').forEach(function(b){b.addEventListener('click',function(){G=b.dataset.g;all('#zt-g button').forEach(function(x){x.classList.toggle('on',x===b);});zt();});});zt();}
var H=[[2,'Very hot','260 to 290°C','Sear steaks and chops, char peppers and corn.','#B3200E'],[4,'Hot','230 to 260°C','Burgers, sausages finishing, thin chicken, vegetables.','#E0401A'],[6,'Medium-hot','190 to 230°C','Chicken pieces, fish fillets, skewers, halloumi.','#F26B1D'],[8,'Medium','160 to 190°C','Thicker chicken, pork, foil potatoes with the lid down.','#F5952D'],[12,'Low','120 to 160°C','Gentle indirect cooking, or add more coals for searing.','#FFC145']];
function ht(){var s=+$('ht-s').value,h=H.filter(function(x){return s<=x[0];})[0];$('ht-sv').textContent=s+' s';$('ht-n').textContent=h[1];$('ht-t').textContent=h[2];$('ht-d').textContent=h[3];$('ht-f').setAttribute('fill',h[4]);$('ht-b').style.width=Math.round((13-s)/12*100)+'%';}
if($('ht-s')){$('ht-s').addEventListener('input',ht);ht();}
})();
