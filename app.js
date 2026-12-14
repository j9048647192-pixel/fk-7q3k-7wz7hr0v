(function(){
'use strict';
var D=null, BASE_W=1366, BASE_H=1024;
var stage, root, layerScreen=null, layerOverlay=null;
var hist=[], hidx=-1, loc={s:null,o:null};
var scrollMem={};
var timers=[];
var PREFIX='';
function $(t,c,p){var e=document.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e;}
function pct(v){return (v*100)+'%';}
function fit(){
  var vw=window.innerWidth, vh=window.innerHeight;
  var k=Math.min(vw/BASE_W, vh/BASE_H);
  stage.style.transform='scale('+k+')';
  stage.style.left=((vw-BASE_W*k)/2)+'px';
  stage.style.top=((vh-BASE_H*k)/2)+'px';
}
function setImg(el, im, mode, anchor){
  // im: {f} or {parts,v}
  if(!im) return null;
  var fitMode = mode==='t' ? 'contain' : (mode==='n' ? 'none' : 'cover');
  var pos = anchor && anchor.x!=null ? (anchor.x*100)+'% '+(anchor.y*100)+'%' : '50% 50%';
  if(im.f){
    var i=$('img','im',el); i.src=im.f; i.alt=''; i.draggable=false; i.decoding='async';
    i.style.objectFit=fitMode; i.style.objectPosition=pos;
    return i;
  }
  var wrap=$('div','im parts',el);
  im.parts.forEach(function(p){
    var i=$('img','part',wrap); i.src=p[0]; i.alt=''; i.draggable=false; i.decoding='async';
    if(im.v){ i.style.top=pct(p[1]); i.style.height=pct(p[2]); i.style.left='0'; i.style.width='100%'; }
    else { i.style.left=pct(p[1]); i.style.width=pct(p[2]); i.style.top='0'; i.style.height='100%'; }
  });
  return wrap;
}
function hasAct(t){ return (t.a||[]).some(function(a){return a.t!=='none';}); }

// ---------- actions ----------
function run(a, tile, ev){
  if(!a) return false;
  if(a.t==='go'){ go(a.s, a.tr); return true; }
  if(a.t==='back'){ back(); return true; }
  if(a.t==='url'){ if(a.u){ window.__fpLastOpen=a.u; var w=window.open(a.u,'_blank','noopener'); } return true; }
  return false;
}
function go(target, tr, opts){
  var sc=D.s[target]; if(!sc) return;
  var nl;
  if(sc.r==='o') nl={s:loc.s, o:target};
  else if(sc.r==='p') return; // portals are not navigable
  else nl={s:target, o:null};
  if(nl.s===loc.s && nl.o===loc.o) return;
  hist=hist.slice(0,hidx+1); hist.push(nl); hidx=hist.length-1;
  apply(nl, tr);
}
function back(){
  var cur=loc;
  if(hidx>0){ hidx--; apply(hist[hidx], 'n'); return; }
  if(cur.o){ var nl={s:cur.s,o:null}; hist=[nl]; hidx=0; apply(nl,'n'); }
}
function stopMedia(layer){
  if(!layer) return;
  layer.querySelectorAll('video').forEach(function(v){ try{ v.pause(); }catch(e){} });
}
function clearTimers(layer){
  timers=timers.filter(function(t){ if(!layer || t.layer===layer){ clearInterval(t.id); return false;} return true; });
}
function saveScroll(layer){
  if(!layer) return;
  layer.querySelectorAll('.scroll').forEach(function(el){
    if(el.dataset.sticky==='1') scrollMem[el.dataset.tid]={l:el.scrollLeft,t:el.scrollTop};
    else delete scrollMem[el.dataset.tid];
  });
}
function removeLayer(l){ if(!l) return; saveScroll(l); stopMedia(l); clearTimers(l); l.querySelectorAll('video').forEach(function(v){v.removeAttribute('src'); try{v.load();}catch(e){}}); l.remove(); }
function apply(nl, tr){
  var prev=loc; loc={s:nl.s,o:nl.o};
  var fade = tr==='f';
  if(prev.s!==nl.s){
    var old=layerScreen;
    layerScreen=renderScreen(nl.s, root, 'L');
    if(layerOverlay){ removeLayer(layerOverlay); layerOverlay=null; }
    if(fade && old && !nl.o){ layerScreen.classList.add('fadein'); stopMedia(old); setTimeout(function(){removeLayer(old);},320); }
    else removeLayer(old);
  } else {
    stopMedia(layerScreen);
  }
  if(prev.o!==nl.o || prev.s!==nl.s){
    if(layerOverlay && (prev.o!==nl.o)){ removeLayer(layerOverlay); layerOverlay=null; }
    if(nl.o && !layerOverlay){ layerOverlay=renderScreen(nl.o, root, 'O'); if(fade) layerOverlay.classList.add('fadein'); }
  }
  try{ history.replaceState(null,'', '#'+nl.s+(nl.o?'/'+nl.o:'')); }catch(e){}
  startAutoplay(nl.o ? layerOverlay : layerScreen);
}

// ---------- rendering ----------
function renderScreen(id, parent, kind){
  var sc=D.s[id];
  var L=$('div','layer '+(kind==='O'?'overlay':'screen'),parent);
  L.dataset.sid=id;
  paintScreen(sc, L, id);
  return L;
}
function paintScreen(sc, L, id){
  if(sc.c) L.style.background=sc.c;
  if(sc.bg){ var b=$('div','bg',L); if(sc.bgo!=null) b.style.opacity=sc.bgo; setImg(b, sc.bg, 'f'); }
  sc.t.forEach(function(t){ renderTile(t, L, id); });
}
function box(t, parent, cls){
  var e=$('div','tile '+cls,parent);
  e.style.left=pct(t.x); e.style.top=pct(t.y); e.style.width=pct(t.w); e.style.height=pct(t.h);
  if(t.op!=null) e.style.opacity=t.op;
  if(t.br) e.style.borderRadius=t.br+'px';
  e.dataset.tid=t.i;
  return e;
}
function renderTile(t, L, sid){
  if(t.hid) return;
  var k=t.k, e;
  if(k==='h'){
    e=box(t,L,'hot');
    var acts=t.a||[];
    if(acts.length<=1){
      e.dataset.seg='0';
      e.addEventListener('click', function(ev){ ev.stopPropagation(); run(acts[0], t, ev); });
    } else {
      e.classList.add(t.dir==='h'?'row':'col');
      acts.forEach(function(a, n){
        var s=$('div','seg',e); s.dataset.seg=String(n);
        s.addEventListener('click', function(ev){ ev.stopPropagation(); run(a, t, ev); });
      });
    }
    return;
  }
  if(k==='i'){
    e=box(t,L,'img'+(hasAct(t)?' act':''));
    setImg(e, t.im, t.sz, t.an);
    if(hasAct(t)) e.addEventListener('click', function(ev){ ev.stopPropagation(); (t.a||[]).forEach(function(a){run(a,t,ev);}); });
    return;
  }
  if(k==='t'){
    e=box(t,L,'txt'+(hasAct(t)?' act':''));
    var inner=$('div','txtin',e); inner.innerHTML=t.html; inner.style.textAlign=t.ta;
    e.style.justifyContent = t.va==='center'||t.va==='middle' ? 'center' : (t.va==='flex-end'||t.va==='bottom' ? 'flex-end' : 'flex-start');
    if(hasAct(t)) e.addEventListener('click', function(ev){ ev.stopPropagation(); (t.a||[]).forEach(function(a){run(a,t,ev);}); });
    return;
  }
  if(k==='v'){ renderVideo(t, L); return; }
  if(k==='g'){ renderGallery(t, L); return; }
  if(k==='s'){ renderScroll(t, L); return; }
  if(k==='xl'){
    e=box(t,L,'frame');
    var f=$('iframe','',e); f.setAttribute('srcdoc', t.src||''); f.setAttribute('scrolling','no'); f.setAttribute('allowfullscreen','');
    f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups');
    return;
  }
  if(k==='w'){
    e=box(t,L,'frame web');
    var f2=$('iframe','',e); f2.dataset.src=t.url; f2.setAttribute('allow','autoplay; fullscreen'); f2.setAttribute('allowfullscreen','');
    if(navigator.onLine!==false) f2.src=t.url;
    return;
  }
}
function renderVideo(t, L){
  var e=box(t,L,'vid');
  if(!t.v) return;
  var v=$('video','',e);
  v.setAttribute('playsinline',''); v.setAttribute('webkit-playsinline','');
  v.preload='metadata';
  if(t.v.p) v.poster=t.v.p;
  v.src=t.v.f;
  v.loop=!!t.lp; v.muted=!!t.mu; if(t.mu) v.setAttribute('muted','');
  v.style.objectFit = t.sz==='f' ? 'cover' : 'contain';
  var controls = (t.a&&t.a[0]&&t.a[0].t==='controls');
  if(controls){ v.controls=true; e.classList.add('controls'); }
  var play=null;
  if(!controls){ play=$('div','playbtn',e); }
  function sync(){ if(play) play.style.display = v.paused ? '' : 'none'; e.classList.toggle('playing', !v.paused); }
  v.addEventListener('play', sync); v.addEventListener('pause', sync); v.addEventListener('playing', sync);
  v.addEventListener('ended', function(){
    if(t.lp) return;
    if(t.ff!=='l'){ try{ v.currentTime=0; }catch(_){} v.pause(); }
    else { v._ended=true; }
    sync();
  });
  sync();
  e._autoplay = !!t.ap;
  e._play = function(){ tryPlay(v, t.ap); };
  if(!controls){
    e.addEventListener('click', function(ev){
      ev.stopPropagation();
      var handled=false; (t.a||[]).forEach(function(a){ if(run(a,t,ev)) handled=true; });
      if(handled) return;
      if(!v.paused){ v.pause(); }
      else { if(v._ended){ v._ended=false; try{v.currentTime=0;}catch(_){} } tryPlay(v, true); }
    });
  } else {
    e.addEventListener('click', function(ev){ ev.stopPropagation(); });
  }
}
function tryPlay(v, allowMute){
  var p; try{ p=v.play(); }catch(e){ return; }
  if(p && p.catch) p.catch(function(err){
    if(err && err.name==='NotAllowedError' && allowMute && !v.muted){ v.muted=true; var p2=v.play(); if(p2&&p2.catch) p2.catch(function(){}); }
  });
}
function startAutoplay(layer){
  if(!layer) return;
  layer.querySelectorAll('.vid').forEach(function(e){ if(e._autoplay && e._play && e.offsetParent!==null) e._play(); });
}
function renderGallery(t, L){
  var e=box(t,L,'gal');
  var track=$('div','track',e);
  var n=(t.sl||[]).length, idx=0;
  (t.sl||[]).forEach(function(im){ var s=$('div','slide',track); setImg(s, im, t.sz, t.an); });
  var dots=null;
  if(t.is!=='n' && n>1){
    dots=$('div','dots c-'+t.ic+(t.is==='r'?' ring':''),e);
    for(var i=0;i<n;i++){ (function(i){ var d=$('span','',dots); d.addEventListener('click',function(ev){ev.stopPropagation(); goto(i);}); })(i); }
  }
  function goto(i){ idx=(i+n)%n; track.style.transform='translateX('+(-100*idx)+'%)'; e.dataset.idx=idx; if(dots) Array.prototype.forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===idx);}); }
  e._goto=goto; goto(0);
  // swipe
  var sx=null, sy=null, moved=false;
  e.addEventListener('pointerdown', function(ev){ sx=ev.clientX; sy=ev.clientY; moved=false; });
  e.addEventListener('pointerup', function(ev){ if(sx==null) return; var dx=ev.clientX-sx, dy=ev.clientY-sy; sx=null;
    if(Math.abs(dx)>30 && Math.abs(dx)>Math.abs(dy)){ moved=true; goto(idx+(dx<0?1:-1)); stopAuto(); } });
  e.addEventListener('pointercancel', function(){ sx=null; });
  e.addEventListener('click', function(ev){ ev.stopPropagation(); if(moved){moved=false; return;} (t.a||[]).forEach(function(a){run(a,t,ev);}); });
  var timer=null;
  function stopAuto(){ if(timer){ clearInterval(timer); timer=null; } }
  if(t.ap && t.iv>0 && n>1){ timer=setInterval(function(){ if(document.body.contains(e)) goto(idx+1); else stopAuto(); }, t.iv*1000); timers.push({id:timer, layer:L}); }
}
function renderScroll(t, L){
  var e=box(t,L,'scroll '+(t.dir==='landscape'?'h':'v'));
  e.dataset.sticky=t.sticky?'1':'0';
  var P=D.s[t.p]; if(!P) return;
  var pw=P.size?P.size[0]:D.W, ph=P.size?P.size[1]:D.H;
  var tw=t.w*D.W, th=t.h*D.H;
  var inner=$('div','pin',e);
  inner.style.width=pct(pw/tw); inner.style.height=pct(ph/th);
  inner.dataset.sid=t.p;
  if(P.c) inner.style.background=P.c;
  if(P.bg){ var b=$('div','bg',inner); setImg(b, P.bg, 'f'); }
  P.t.forEach(function(x){ renderTile(x, inner, t.p); });
  var m=scrollMem[t.i];
  if(m) requestAnimationFrame(function(){ e.scrollLeft=m.l; e.scrollTop=m.t; });
}

// ---------- boot ----------
function parseHash(){
  var h=(location.hash||'').replace(/^#/,'').split('/');
  var s=h[0], o=h[1]||null;
  if(!s || !D.s[s] || D.s[s].r==='o' || D.s[s].r==='p') return null;
  if(o && (!D.s[o] || D.s[o].r!=='o')) o=null;
  return {s:s,o:o};
}
function boot(data){
  D=data;
  stage=document.getElementById('stage'); root=document.getElementById('root');
  fit(); window.addEventListener('resize', fit); window.addEventListener('orientationchange', function(){ setTimeout(fit,200); });
  var startLoc=parseHash() || {s:D.start,o:null};
  hist=[startLoc]; hidx=0; loc={s:null,o:null};
  apply(startLoc,'n');
  window.__fp={
    loc:function(){return {s:loc.s,o:loc.o};},
    hist:function(){return hist.slice(0,hidx+1);},
    reset:function(s,o,prev){ hist=prev?[prev]:[]; hidx=hist.length-1; loc={s:null,o:null}; if(layerOverlay){removeLayer(layerOverlay);layerOverlay=null;} var nl={s:s,o:o||null}; hist.push(nl); hidx=hist.length-1; apply(nl,'n'); },
    data:D
  };
  document.documentElement.dataset.ready='1';
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js').then(function(reg){
      navigator.serviceWorker.ready.then(function(r){ if(r.active) r.active.postMessage({type:'warm'}); });
    }).catch(function(){});
  }
}
fetch('data.json').then(function(r){return r.json();}).then(boot).catch(function(e){console.error('BOOT',e&&e.stack||e);});
})();
