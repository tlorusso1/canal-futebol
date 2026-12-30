// Montagem: cada cena começa na frase da narração a que pertence. tempos.js vem de scripts/alinhar.py.
// cena('frase exata do roteiro', async (t,k,D,e)=>{...}, [[segundos,'som.wav',dB,duração]])
//   t = segundos desde o início da cena; k = 0 a 1; D = duração; e('frase') = segundos até outra frase dentro da cena
const CENAS=[],SONS=[];const cena=(f,fn,s=[])=>CENAS.push({f,fn,s});
const norma=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[\s\-—]+/).map(q=>q.replace(/[^a-z0-9]/g,'')).filter(Boolean);
const achar=(f,t0=-1)=>{const q=norma(f),w=TEMPOS.w;for(let i=0;i<w.length;i++)if(w[i][1]>=t0-.02&&q.every((z,j)=>w[i+j]&&w[i+j][0]==z))return w[i][1];throw Error('frase não achada na narração: '+f)};
function pronta(){let u=-1;for(const c of CENAS){c.t=u<0?0:achar(c.f,u+.01);u=c.t}CENAS.forEach((c,i)=>{c.D=(i<CENAS.length-1?CENAS[i+1].t:TEMPOS.d)-c.t;if(c.D>8)console.log('AVISO cena longa ('+c.D.toFixed(1)+' s): '+c.f);for(const s of c.s)SONS.push([c.t+s[0],...s.slice(1)])});
  window.DUR=TEMPOS.d;window.SONS=SONS;window.LISTA=CENAS.map(c=>[+c.t.toFixed(2),+c.D.toFixed(2),c.f]);
  window.pronto=document.fonts.load('80px Anton').then(()=>document.fonts.ready).then(()=>{window.ok=1})}
window.frame=async(i,q=.93)=>{const t=i/30;let n=CENAS.findIndex((c,j)=>j==CENAS.length-1||t<CENAS[j+1].t-1e-6);const c=CENAS[n],u=t-c.t;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.setLineDash([]);g.fillStyle='#000';g.fillRect(0,0,W,H);
  await c.fn(u,cl(u/c.D),c.D,(f)=>achar(f,c.t)-c.t);fim(t,.45);return cv.toDataURL('image/jpeg',q)};
