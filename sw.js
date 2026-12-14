/* Fast Pitch 2026 offline service worker */
var V='fp26-26c61f2907';
var SHELL='shell-'+V, MEDIA='fp26-media-v1', VIDS='fp26-vid-v1';
var CORE=['./','index.html','app.css','app.js','data.json','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','fonts/dmsans-300.ttf','fonts/dmsans-400.ttf','fonts/poppins-400.ttf','precache.json'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(SHELL).then(function(c){return c.addAll(CORE.map(function(u){return new Request(u,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('shell-')===0&&k!==SHELL;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}).then(warm));
});
var warming=null;
function warm(){
  if(warming) return warming;
  warming=caches.open(SHELL).then(function(c){return c.match('precache.json');}).then(function(r){return r?r.json():fetch('precache.json').then(function(x){return x.json();});})
  .then(function(list){
    return caches.open(MEDIA).then(function(mc){
      var i=0;
      function next(){
        if(i>=list.length) return Promise.resolve();
        var u=list[i++];
        return mc.match(u).then(function(hit){ if(hit) return; return fetch(u).then(function(r){ if(r.ok) return mc.put(u,r); }).catch(function(){}); }).then(next);
      }
      return Promise.all([next(),next(),next(),next()]);
    });
  }).catch(function(){}).then(function(){warming=null;});
  return warming;
}
self.addEventListener('message',function(e){ if(e.data&&e.data.type==='warm') e.waitUntil?e.waitUntil(warm()):warm(); });
function isMedia(p){return /\/(m|fonts|icons)\//.test(p);}
function rangeResponse(req, resp){
  var range=req.headers.get('range');
  if(!range) return resp;
  return resp.arrayBuffer().then(function(buf){
    var size=buf.byteLength, m=/bytes=(\d*)-(\d*)/.exec(range)||[];
    var start=m[1]?parseInt(m[1],10):0, end=m[2]?parseInt(m[2],10):size-1;
    if(!m[1]&&m[2]){ start=size-parseInt(m[2],10); end=size-1; }
    end=Math.min(end,size-1);
    if(start>=size||start>end) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    return new Response(buf.slice(start,end+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
  });
}
var vidFetching={};
self.addEventListener('fetch',function(e){
  var req=e.request; if(req.method!=='GET') return;
  var url=new URL(req.url); if(url.origin!==self.location.origin) return;
  var path=url.pathname;
  if(/\.mp4$/.test(path)){
    var key=url.href.split('#')[0].split('?')[0];
    e.respondWith(caches.open(VIDS).then(function(c){return c.match(key).then(function(hit){
      if(hit) return rangeResponse(req, hit);
      if(!vidFetching[key]){ vidFetching[key]=fetch(key).then(function(r){ if(r.ok&&r.status===200) return c.put(key,r); }).catch(function(){}).then(function(){delete vidFetching[key];}); }
      return fetch(req);
    });}));
    return;
  }
  if(isMedia(path)){
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){ return hit||fetch(req).then(function(r){ if(r.ok){ var cl=r.clone(); caches.open(MEDIA).then(function(c){c.put(req,cl);}); } return r; }); }));
    return;
  }
  // shell: network first (3s), fallback cache
  e.respondWith(new Promise(function(resolve){
    var done=false;
    var t=setTimeout(function(){ caches.match(req,{ignoreSearch:true}).then(function(h){ if(h&&!done){done=true;resolve(h);} }); },3000);
    fetch(req).then(function(r){ if(r.ok){ var cl=r.clone(); caches.open(SHELL).then(function(c){c.put(req,cl);}); } if(!done){done=true;clearTimeout(t);resolve(r);} })
    .catch(function(){ caches.match(req,{ignoreSearch:true}).then(function(h){ if(!h && req.mode==='navigate') return caches.match('index.html'); return h; }).then(function(h){ if(!done){done=true;clearTimeout(t);resolve(h||Response.error());} }); });
  }));
});
