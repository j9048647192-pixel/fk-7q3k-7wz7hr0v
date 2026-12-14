/* Faithful Tiled copy: screenshot pages + invisible hotspots. Offline via service worker. */
(function(){
'use strict';
const D = window.TILED;
const app = document.getElementById('app');
const NC_TEXT = 'Not captured from Tiled';
let stack = [];

function route(){
  const h = location.hash.replace(/^#\/?/, '');
  return h || '';
}
function go(t){
  if(t === 'back'){ if(stack.length > 1){ history.back(); return; } const cur = route().split('/'); location.hash = '#/' + (cur[0] && D.APPS[cur[0]] ? cur[0] + '/home' : ''); return; }
  const cur = route();
  if(cur) stack.push(cur);
  location.hash = '#/' + t;
}
function hsHtml(list){
  return (list || []).map((h, i) => '<a class="hs" data-t="' + h[4] + '" aria-label="' + String(h[5] || '').replace(/"/g,'&quot;') + '" href="#/' + (h[4] === 'back' ? '' : h[4]) + '" style="left:' + h[0] + '%;top:' + h[1] + '%;width:' + h[2] + '%;height:' + h[3] + '%"></a>').join('');
}
function stage(p, key){
  const ar = D.APPS[p.app] ? D.APPS[p.app].ar : 1349/1012;
  let inner = p.nc ? '<div class="nc full">' + NC_TEXT + '</div>' : '<img src="' + p.img + '" alt="">';
  let hs = hsHtml(p.hs);
  if(p.nc && !(p.hs && p.hs.length)) hs = '<a class="hs" data-t="back" aria-label="Back" href="#/" style="left:0;top:0;width:100%;height:100%"></a>';
  if(p.nc && p.hs && p.hs.length) hs += '';
  return '<div class="stage" style="--ar:' + ar + '">' + inner + hs + '</div>';
}
function library(){
  return '<div class="lib"><h1>Microapps</h1><div class="cards">' + Object.keys(D.APPS).map(k => {
    const a = D.APPS[k];
    const img = k === 'recruit' ? 'p/fast-recruit-2027/01-landing-hero.webp' : 'p/' + a.dir + '/01-home.webp';
    return '<a href="#/' + k + (k === 'recruit' ? '' : '/home') + '"><img src="' + img + '" alt="" loading="lazy"><span>' + a.name + '</span></a>';
  }).join('') + '</div></div>';
}
function recruit(){
  const R = 'p/fast-recruit-2027/';
  const APPLY = 'https://onboardingtool.vivint.com/apply-now';
  const H = 11654, W = 1784;
  const pct = (x, y, w, h) => [ (x / W * 100).toFixed(3), (y / H * 100).toFixed(3), (w / W * 100).toFixed(3), (h / H * 100).toFixed(3) ];
  const link = (box, href, label, ext) => { const b = pct(...box); return '<a class="hs' + (ext ? ' ext' : '') + '" data-t="' + href + '" aria-label="' + label + '" href="' + (ext ? href : '#/' + href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' style="left:' + b[0] + '%;top:' + b[1] + '%;width:' + b[2] + '%;height:' + b[3] + '%"></a>'; };
  const navHs = (cls) => '<a class="hs" data-t="recruit/login" aria-label="LOG IN" href="#/recruit/login" style="left:85.6%;top:14%;width:5.6%;height:72%"></a>' +
    '<a class="hs ext" aria-label="APPLY NOW" href="' + APPLY + '" target="_blank" rel="noopener" style="left:91.5%;top:14%;width:7.4%;height:72%"></a>' +
    '<a class="hs" data-t="recruit" aria-label="vivint" href="#/recruit" style="left:1%;top:10%;width:9%;height:80%"></a>';
  return '<div class="scroll rec">' +
    '<div class="rnav" id="rnav"><img src="' + R + 'nav-solid.webp" alt="">' + navHs() + '</div>' +
    '<div class="sec rfull"><img src="' + R + 'full.webp" alt="">' +
      link([1526, 14, 100, 56], 'recruit/login', 'LOG IN') +
      link([1633, 16, 131, 52], APPLY, 'APPLY NOW', true) +
      link([826, 910, 132, 54], APPLY, 'APPLY NOW', true) +
      link([827, 2745, 130, 50], APPLY, 'APPLY NOW', true) +
      link([26, 4613, 127, 52], APPLY, 'APPLY NOW', true) +
      link([826, 10959, 132, 54], APPLY, 'APPLY NOW', true) +
      link([50, 11525, 100, 36], 'https://www.instagram.com/thesmarthomepros/?hl=en', 'Instagram', true) +
    '</div>' +
    '<a class="rtoggle" data-t="fp/home" aria-label="Fast Pitch OFF" href="#/fp/home"><img src="' + R + 'toggle-fast-pitch.png" alt=""></a>' +
    '</div>';
}
function portalLogin(){
  return stage({ app: 'recruit', img: 'p/fast-recruit-2027/09-portal-login-smart-home-pros.webp', hs: [[42,88,16,5,'recruit/portal','Sign in']] });
}
function portal(){
  const t = D.PORTAL || [];
  return '<div class="scroll portal">' +
    t.map(sec => '<section><h2>' + esc(sec[0]) + '</h2>' + sec[1].map(l => '<p>' + esc(l) + '</p>').join('') + '</section>').join('') + '</div>';
}
function esc(x){ return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function render(){
  const r = route();
  let html;
  if(!r) html = library();
  else if(r === 'recruit') html = recruit();
  else if(r === 'recruit/login') html = portalLogin();
  else if(r === 'recruit/portal') html = portal();
  else if(r === 'nc') html = stage({ nc: true, app: 'fp', hs: [] });
  else if(D.P[r]) html = stage(D.P[r], r);
  else html = library();
  app.innerHTML = html;
  if(!r.startsWith('recruit') || r !== 'recruit') window.scrollTo(0,0);
}
window.addEventListener('hashchange', render);
document.addEventListener('click', (e) => {
  const a = e.target.closest('a.hs, a.rtoggle');
  if(!a || a.classList.contains('ext')) return;
  e.preventDefault();
  go(a.dataset.t);
});
render();
window.addEventListener('scroll', () => { const n = document.getElementById('rnav'); if(n) n.classList.toggle('on', window.scrollY > 40); }, { passive: true });
if('serviceWorker' in navigator && location.protocol.indexOf('http') === 0){
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
})();
