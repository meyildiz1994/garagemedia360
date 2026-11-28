(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* başlığı harflere böl */
$$('.ph h1 .ln').forEach(ln=>{const t=ln.textContent;ln.textContent='';t.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){ln.append(' ');return}[...w].forEach(c=>{const s=document.createElement('span');s.className='ch';s.textContent=c;ln.append(s)})})});
/* iletişim formu: e-posta uygulamasında hazır mesaj açar */
const f=$('#cf');if(f){const m=$('#cfm');f.addEventListener('submit',e=>{e.preventDefault();let ok=true;f.querySelectorAll('[required]').forEach(i=>{const v=i.value.trim()&&(i.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value));i.classList.toggle('bad',!v);if(!v)ok=false});if(!ok){m.textContent='Lütfen işaretli alanları doldurun.';return}
 const d=new FormData(f),konu=d.getAll('konu').join(', ')||'Genel';const body=`Ad Soyad: ${d.get('ad')} ${d.get('soyad')}\nE-posta: ${d.get('eposta')}\nŞirket: ${d.get('sirket')||'-'}\nKonu: ${konu}\nBütçe: ${d.get('butce')}\n\n${d.get('mesaj')}`;
 location.href='mailto:garage@garagemedia360.com?subject='+encodeURIComponent('Web sitesi: '+konu)+'&body='+encodeURIComponent(body);m.textContent='E-posta uygulamanız açılıyor. Açılmazsa garage@garagemedia360.com adresine yazabilirsiniz.'})}
{const mq=matchMedia('(min-width:701px)'),fd=[...document.querySelectorAll('.fc details')],sync=()=>fd.forEach(d=>d.open=mq.matches);sync();mq.addEventListener('change',sync);fd.forEach(d=>d.querySelector('summary').addEventListener('click',e=>{if(mq.matches)e.preventDefault()}))}
document.querySelectorAll('.tg').forEach(b=>b.addEventListener('click',()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('gm-tema',r.dataset.theme)}catch(e){}}));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!window.gsap||reduce)return;
gsap.registerPlugin(ScrollTrigger);
let lenis=null;if(window.Lenis){lenis=new Lenis({duration:1.15});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=$(a.getAttribute('href'));if(!el)return;e.preventDefault();lenis?lenis.scrollTo(el,{offset:-96}):el.scrollIntoView({behavior:'smooth'})}));
gsap.timeline().from('.ph .k',{opacity:0,y:12,duration:.6,ease:'power3.out'}).from('.ph h1 .ch',{yPercent:110,duration:1.1,ease:'expo.out',stagger:.035},'-=.3').from('.ph .sub',{opacity:0,y:16,duration:.8,ease:'power3.out'},'-=.7');
$$('.rv').forEach(el=>gsap.from(el,{opacity:0,y:36,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
const toc=$$('.toc a');toc.forEach(a=>{const s=$(a.getAttribute('href'));if(s)ScrollTrigger.create({trigger:s,start:'top 40%',end:'bottom 40%',onToggle:x=>{if(x.isActive){toc.forEach(t=>t.classList.remove('on'));a.classList.add('on')}}})});
ScrollTrigger.create({start:0,onUpdate:s=>$('nav').classList.toggle('hide',s.direction===1&&s.scroll()>400)});
})();
