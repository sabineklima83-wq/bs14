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
