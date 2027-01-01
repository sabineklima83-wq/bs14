function jubel(final=false){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
window.endParty?.()
const c=document.createElement('canvas'),ctx=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';c.setAttribute('aria-hidden','true');document.body.append(c)
let dots=[],start=performance.now(),id,colors=['#fdcf33','#30ffd7','#fff','#ff6088','#71baff','#d6ff4e','#ff922b','#c495ff']
window.endParty=()=>{cancelAnimationFrame(id);c.remove()}
for(let side of [-1,1])for(let j=0;j<(final?260:100);j++){
let rain=j>=135,s=5+Math.random()*9
dots.push({x:rain?Math.random()*w:side<0?0:w,y:rain?-20:h*.8,dx:rain?0:-side*w*(.11+Math.random()*.72),dy:rain?0:-h*(.8+Math.random()*1.23),s,delay:rain?.5+Math.random()*1.3:Math.floor(j/50)*.23+Math.random()*.11,r:3+Math.random()*10,color:colors[j%8],kind:j%7})}
function paint(now){let time=(now-start)/1000;ctx.clearRect(0,0,w,h)
for(let d of dots){let t=time-d.delay;if(t<0)continue;let y=d.y+d.dy*t+h*1.04*t*t;if(y>h+30)continue;ctx.save();ctx.translate(d.x+d.dx*t+18*Math.sin(t*d.r),y);ctx.rotate(d.r*t);ctx.scale(1,.3+.7*Math.abs(Math.sin(d.r*t)));ctx.fillStyle=d.color
if(!d.kind){ctx.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5,l=i%2?d.s*.45:d.s;ctx.lineTo(l*Math.cos(a),l*Math.sin(a))}ctx.fill()}else ctx.fillRect(-d.s/2,-3,d.s,d.kind===1?22:7);ctx.restore()}
if(time<(final?3.3:2.5))id=requestAnimationFrame(paint);else c.remove()}id=requestAnimationFrame(paint)}

;(()=>{if(document.getElementById("bs14-kli"))return;const style=document.createElement("style"),mark=document.createElement("span");style.textContent="#bs14-kli{display:block;width:max-content;box-sizing:border-box;margin:10px 14px 0 auto;padding:5px 11px 5px 13px;border-radius:8px;font:700 14px/1.2 Arial,sans-serif;letter-spacing:2px;color:#123449;background:#ffda80;box-shadow:0 1px 3px #142c401c;pointer-events:none}@media(min-width:1200px){#bs14-kli{position:fixed;top:8px;right:6px;z-index:90}}";document.head.append(style);mark.id="bs14-kli";mark.textContent="KLI";document.body.prepend(mark)})();
;(()=>{
const main=document.querySelector('main');
if(!main||document.getElementById('bs14-history'))return;
const host=document.createElement('div');host.id='bs14-history';main.before(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{display:block;position:relative;color:#14364b;font:16px/1.35 system-ui;text-align:left}
.bar{margin:4px auto;padding:0 12px;max-width:970px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
button{border:1px solid #00665f;border-radius:10px;padding:10px 14px;background:white;color:#005d56;font:700 15px/1.3 system-ui;cursor:pointer}
button:focus-visible,button:hover:not(:disabled){outline:3px solid #efb737;outline-offset:1px}
button:disabled{opacity:.55;cursor:default}
#resume{background:#00645e;color:white}
dialog{box-sizing:border-box;width:min(1120px,98vw);max-width:98vw;height:94vh;height:94dvh;max-height:97dvh;border:0;border-radius:16px;padding:0;box-shadow:0 8px 40px #001c3677;color:inherit;background:#f3f7fa}
dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#071d30bb}
header{background:#153950;color:white;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#detail{background:#fff3ce;padding:9px 14px;border-bottom:1px solid #d5b55d;overflow:auto;max-height:20vh;overflow-wrap:anywhere;white-space:pre-line}
iframe{width:100%;border:0;flex:1;min-height:0;background:white}
footer{padding:10px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;background:white}
@media(max-width:550px){button{font-size:14px;padding:10px 9px}header{font-size:14px}footer{padding:7px}#resume{width:100%;order:3}#detail{font-size:14px}.bar{padding:0 6px}}
</style><div class="bar"><button id="review" disabled>← Antwort ansehen</button></div>
<dialog aria-label="Rückblick auf Ihre Antworten"><header><b id="counter"></b><span>Nur zur Ansicht</span></header><div id="detail" aria-live="polite"></div><iframe title="Ihre frühere Aufgabe" sandbox="allow-same-origin"></iframe><footer><button id="prev">← Zurück</button><button id="resume" autofocus>Weiter üben</button><button id="forward">Vorwärts →</button></footer></dialog>`;
const get=x=>root.querySelector(x),open=get('#review'),dlg=get('dialog'),frame=get('iframe'),prev=get('#prev'),forward=get('#forward');
let entries=[],at=0,last=null,dragged=false;
const txt=b=>(b?.textContent||'').replace(/\s+/g,' ').trim();
const response=()=>[...main.querySelectorAll('#reply,#talk,#msg,#feedback,#hint,#info,#status,#note,#guide,[role=status]')].filter(e=>e.getClientRects().length).map(txt).filter(Boolean).join(' ');
function update(){open.disabled=!entries.length;open.textContent=entries.length?'← Antwort ansehen ('+entries.length+')':'← Antwort ansehen'}
function reset(){entries=[];last=null;if(dlg.open)dlg.close();update()}
window.addEventListener('hashchange',reset);
function view(n){
 at=n;const rec=entries[n];if(!rec)return;
 get('#counter').textContent='Rückblick · '+(n+1)+' von '+entries.length;
 get('#detail').textContent=rec.label+(rec.feedback?'\n'+rec.feedback:'');
 prev.disabled=n===0;forward.disabled=n===entries.length-1;
 const d=frame.contentDocument;d.documentElement.lang='de';
 d.head.replaceChildren(...Array.from(document.querySelectorAll('style,link[rel="stylesheet"]'),x=>d.importNode(x,true)));
 const css=d.createElement('style');css.textContent='html,body{overflow:auto!important;scroll-behavior:auto!important}body{margin-top:0!important}main{pointer-events:none!important}*{animation:none!important;transition:none!important}[data-bs-answer]{outline:4px solid #dc7500!important;outline-offset:-4px!important;box-shadow:inset 0 0 0 6px #fff3ce!important}';d.head.append(css)
 const v=d.importNode(rec.snap,true);v.inert=true;
 for(const e of v.querySelectorAll('*'))for(const a of e.getAttributeNames())if(a.startsWith('on')||a==='autofocus'||a==='href')e.removeAttribute(a);
 d.body.replaceChildren(v);
 frame.contentWindow.scrollTo(0,0);
 const target=v.querySelector('[data-bs-answer]');if(target&&target.getBoundingClientRect().bottom>frame.clientHeight)frame.contentWindow.scrollTo(0,Math.max(0,target.getBoundingClientRect().top-frame.clientHeight*.65))
}
open.onclick=()=>{if(entries.length){dlg.showModal();view(entries.length-1)}};
prev.onclick=()=>{if(at>0)view(at-1)};forward.onclick=()=>{if(at+1<entries.length)view(at+1)};
get('#resume').onclick=()=>dlg.close();
dlg.onclose=()=>{frame.contentDocument?.body?.replaceChildren();open.focus({preventScroll:true})};
function save(b,form,event){
 if(!b||!main.contains(b)||dlg.open||b.disabled||b.matches('.wide')&&!b.onclick)return;
 let name=b.getAttribute('aria-label')||txt(b)||b.querySelector('img')?.alt||'Markierte Auswahl';
 if(/^(Neu starten|Neue Reihenfolge|Neuer Fall|Neue Schicht|Neu spielen|Erneut üben|Wiederholen|Noch einmal|Neu ↻|Runden ☰|Alle Runden|Von vorne|Nochmal spielen)/i.test(name)){reset();return}
 if(b.closest('#next,#more,#pictures')||/^(Weiter(?:\s|$)|Nächste|Zur Packfolge|Auswerten|Ergebnis|Start$|Rechentipp|Befund als|Ganzes Bild|Zur Übersicht|Auflösen|Noch mal|Zurück|Los geht|TARA$|Restliche Ware|Kontrollscan starten|\d+ abgezählte Teile einlegen)/i.test(name)||['drag','ticket','full','skip'].includes(b.id))return;
 const fields=[...(form||main).querySelectorAll('input:not([type=range]),select,textarea')].filter(x=>x.getClientRects().length&&(!['checkbox','radio'].includes(x.type)||x.checked));
 let values=fields.map(x=>x.value.trim()).filter(Boolean);
 if(form&&fields.length&&!values.length)return;
 const chosen=[...main.querySelectorAll('[aria-pressed=true],button.selected,button.sel')].map(txt).filter(Boolean);
 const stamp=response();
 const snap=main.cloneNode(true);
 const controls='button,input,textarea,select,[role=button],.zone,[data-k],#scene,.wide';
 let pos=[...main.querySelectorAll(controls)].indexOf(b);
 if(pos>=0)snap.querySelectorAll(controls)[pos].setAttribute('data-bs-answer','');
 snap.querySelectorAll('script,iframe,canvas,video,audio').forEach(e=>e.remove());
 for(const e of snap.querySelectorAll('*'))for(const a of e.getAttributeNames())if(a.startsWith('on')||a==='autofocus'||a==='href')e.removeAttribute(a);
 if(event&&b.matches('#scene,.wide')&&pos>=0){
 const box=b.getBoundingClientRect(),marked=snap.querySelector('[data-bs-answer]');
 const dot=document.createElement('span');dot.style.cssText='position:absolute;z-index:999;border:4px solid white;box-shadow:0 0 0 3px #a00;border-radius:100%;width:24px;height:24px;background:#ca140c80;transform:translate(-50%,-50%);left:'+100*(event.clientX-box.left)/box.width+'%;top:'+100*(event.clientY-box.top)/box.height+'%';
 marked.style.position='relative';marked.append(dot);name='Markierte Stelle im Bild'
 }
 const label=values.length?'Ihre Eingabe: '+values.join(' · '):chosen.length&&/prüfen|einsetzen|nachweis|umfüllen/i.test(name)?'Ihre Auswahl: '+chosen.join(' · '):'Ihre Auswahl: '+name;
 const rec={snap,label,feedback:''};entries.push(rec);if(entries.length>150)entries.shift();last=rec;update();
 setTimeout(()=>{if(last!==rec)return;
 if(b.closest('.mem')||snap.querySelector('.mem [data-bs-answer]')||b.closest('#grid')){
 let after=main.cloneNode(true),a=after.querySelectorAll(controls)[pos];
 if(a){a.setAttribute('data-bs-answer','');after.querySelectorAll('script,iframe,canvas,video,audio').forEach(e=>e.remove());rec.snap=after;if(a.closest('.mem'))rec.label='Aufgedeckte Karte: '+(txt(a)||a.querySelector('img')?.alt||'Bildkarte')}
 }
 let r=response();if(r&&r!==stamp)rec.feedback=r.slice(0,500)},0)
}
window.addEventListener('click',e=>{
 if(!main.contains(e.target))return;
 const b=e.target.closest('button,[role=button],#scene,[data-k],.zone,.wide');
 if(!b||b.type==='submit'&&b.form&&!b.hasAttribute('onclick')||dragged&&b.id==='drag')return;
 save(b,null,e)
},true);
window.addEventListener('submit',e=>{if(main.contains(e.target))save(e.submitter||e.target.querySelector('input'),e.target)},true);
window.addEventListener('pointerdown',()=>dragged=false,true);
window.addEventListener('pointerup',e=>{if(!['ticket','drag'].includes(e.target.id))return;
 const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-k],[data-id],.zone,#zone,button');if(z&&z!==e.target){dragged=true;save(z)}},true)
})()
