// Base do motor: canvas 1920x1080, 30 quadros por segundo. Textos e etiquetas em inglês.
const T_=s=>s;
const W=1920,H=1080,cv=document.getElementById('c'),g0=cv.getContext('2d');let g=g0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),3),L=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);return 1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const cache={};const img=n=>cache[n]||(cache[n]=fetch('m/'+n).then(r=>r.blob()).then(b=>createImageBitmap(b)));
// VN: quantos quadros tem cada clipe extraído em m/ (nome_001.jpg, nome_002.jpg...). Preencher em cenas.js: VN.chuva=60
const VN={};
let ESP=1;async function vid(n,t,z=1,cx=.5,cy=.5,sp=1){sp*=ESP;const k=Math.min(VN[n],1+Math.max(0,Math.floor(t*30*sp+1e-4))),f=`${n}_${String(k).padStart(3,'0')}.jpg`,i=await img(f);
  const w=W*z,h=H*z;g.drawImage(i,(W-w)*cx,(H-h)*cy,w,h);for(const q in cache)if(q.startsWith(n+'_')&&q!==f)delete cache[q]}
// foto: recorte 16:9 por centro (fração da imagem) e largura (fração), indo de a para b
async function foto(n,a,b,k,f){const i=typeof n=='string'?await img(n):n,x=L(a[0],b[0],k)*i.width,y=L(a[1],b[1],k)*i.height;let w=L(a[2],b[2],k)*i.width,h=w*H/W;
  const sx=cl(x-w/2,0,i.width-w),sy=cl(y-h/2,0,i.height-h);g.imageSmoothingQuality='high';if(f)g.filter=f;g.drawImage(i,sx,sy,w,h,0,0,W,H);g.filter='none'}
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const noise=(w,h,a,seed,c=null)=>mk(w,h,(q)=>{const d=q.createImageData(w,h);let s=seed;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=a}q.putImageData(d,0,0)});
const GR=[1,2,3,4,5].map(k=>noise(960,540,20,k*7919+13));
const papel=mk(W,H,(q)=>{q.fillStyle='#e9e2d2';q.fillRect(0,0,W,H);q.globalCompositeOperation='multiply';q.drawImage(noise(W,H,26,991),0,0);q.globalAlpha=.25;q.drawImage(noise(240,135,60,77),0,0,W,H)});
const cortica=mk(W+400,H+300,(q,w,h)=>{q.fillStyle='#8a6238';q.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const r=rnd(i),x=rnd(i+.3)*w,y=rnd(i+.7)*h;q.fillStyle=r<.45?'rgba(58,36,16,.35)':r<.8?'rgba(196,150,96,.4)':'rgba(120,80,40,.5)';q.beginPath();q.ellipse(x,y,1+rnd(i+.1)*5,1+rnd(i+.2)*3,r*6,0,7);q.fill()}});
function fim(t,vg=.5){const v=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.05);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${vg})`);g.fillStyle=v;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='overlay';g.drawImage(GR[Math.floor(t*15)%5],0,0,W,H);g.globalCompositeOperation='source-over'}
const tag=(s,top)=>{s=T_(s);const Y0=top?48:H-92;g.font='28px Anton';g.letterSpacing='1px';const w=g.measureText(s).width;g.fillStyle='rgba(8,8,10,.72)';g.fillRect(48,Y0,w+36,46);g.fillStyle='#f2ede2';g.textAlign='left';g.textBaseline='middle';g.fillText(s,66,Y0+24);g.letterSpacing='0px'};
function txt(s,x,y,px,c='#fff',al='center',rot=0,sh=1){s=T_(s);g.save();g.translate(x,y);g.rotate(rot);g.font=px+'px Anton';g.textAlign=al;g.textBaseline='middle';if(sh){g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=26;g.shadowOffsetY=6}g.fillStyle=c;g.fillText(s,0,0);g.restore()}
// papel recortado: imagem com borda rasgada, sombra e rotação
function rasgo(c,x,y,w,h,rot,seed,draw){g.save();g.translate(x,y);g.rotate(rot);const P=(o)=>{g.beginPath();const n=26,m=Math.round(n*h/w)+3;let k=seed;const j=()=>(rnd(k++)-.5)*o;
  for(let i=0;i<=n;i++)g.lineTo(-w/2+w*i/n,-h/2+j());for(let i=1;i<=m;i++)g.lineTo(w/2+j(),-h/2+h*i/m);for(let i=n-1;i>=0;i--)g.lineTo(-w/2+w*i/n,h/2+j());for(let i=m-1;i>0;i--)g.lineTo(-w/2+j(),-h/2+h*i/m);g.closePath()};
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.shadowOffsetY=18;g.fillStyle=c;P(16);g.fill();g.restore();g.save();P(11);g.clip();draw(-w/2,-h/2,w,h);g.restore();g.restore()}
const marca=(x,y,w,h,k,c='rgba(255,220,30,.62)')=>{if(k<=0)return;g.save();g.globalCompositeOperation='multiply';g.fillStyle=c;g.beginPath();g.moveTo(x-6,y+4);g.lineTo(x+(w+8)*k,y-2);g.lineTo(x+(w+4)*k,y+h);g.lineTo(x-9,y+h+4);g.closePath();g.fill();g.restore()};
const pino=(x,y,c='#d3202c')=>{g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.shadowOffsetX=8;g.shadowOffsetY=12;g.fillStyle=c;g.beginPath();g.arc(x,y,17,0,7);g.fill();g.restore();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x-5,y-6,5,0,7);g.fill()};
const print=(x,y,w,h,rot,f)=>{g.save();g.translate(x,y);g.rotate(rot);g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=34;g.shadowOffsetX=10;g.shadowOffsetY=20;g.fillStyle='#f1ecdf';g.fillRect(-w/2,-h/2,w,h);g.restore();f(w,h);g.restore()};
// caminho da bola: pontos de curva, desenhado aos poucos, com seta
function rota(pts,k,cor='#ffd91e',dash=null){if(k<=0)return;const S=[];for(let i=0;i<=60;i++){const u=i/60,a=1-u;S.push([a*a*pts[0]+2*a*u*pts[2]+u*u*pts[4],a*a*pts[1]+2*a*u*pts[3]+u*u*pts[5]])}const n=Math.max(2,Math.round(61*cl(k)));
  for(const [w,c] of [[30,'rgba(20,16,14,.9)'],[16,cor]]){g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;if(dash)g.setLineDash(dash);g.beginPath();S.slice(0,n).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.restore()}
  const e=S[n-1],b=S[Math.max(0,n-4)],a=Math.atan2(e[1]-b[1],e[0]-b[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);g.fillStyle=cor;g.strokeStyle='rgba(20,16,14,.9)';g.lineWidth=9;g.lineJoin='round';g.beginPath();g.moveTo(44,0);g.lineTo(-22,-36);g.lineTo(-22,36);g.closePath();g.stroke();g.fill();g.restore()}
// círculo de caneta, com sobra no fim
function caneta(x,y,rx,ry,k,rot=-.05,w=11,c='#e01b28'){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();const N=70,m=Math.ceil(N*cl(k));for(let i=0;i<=m;i++){const u=i/N,a=-2.3+u*7.1,f=1+.055*u+.012*Math.sin(u*19);g.lineTo(Math.cos(a)*rx*f,Math.sin(a)*ry*f+u*7)}g.stroke();g.restore()}
const selo=(s,c,Y=0)=>{s=T_(s);g.save();g.translate(0,Y);g.font='34px Anton';g.letterSpacing='2px';const w=g.measureText(s).width;g.fillStyle=c;g.fillRect(W-w-104,H-100,w+56,58);g.fillStyle=c=='#ffd91e'?'#17130f':'#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(s,W-w-76,H-70);g.letterSpacing='0px';g.restore()};
// página de matéria real: câmera em coordenadas do print
const pag=(im,cx,cy,z,rot,f)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.rotate(rot);g.scale(z,z);g.translate(-cx,-cy);g.imageSmoothingQuality='high';g.drawImage(im,0,0);f();g.restore()};
const tarja=(q,x,y,px,c='#fff')=>{q=T_(q);g.save();g.font=px+'px Anton';const w=g.measureText(q).width;g.fillStyle='rgba(14,11,16,.88)';g.fillRect(x-w/2-26,y-px*.72,w+52,px*1.44);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(q,x,y+2);g.restore()};
const faixaTxt=(n,sub,t,t0,x=W/2,y=700,px=300)=>{const u=(t-t0)/.18;if(u<=0)return;const s=L(1.05,1,eo(u));g.save();g.globalAlpha=cl(u*2);g.translate(x,y);g.scale(s,s);txt(n,0,0,px,'#ffd91e');tarja(sub,0,px*.48+68,66);g.restore()};
const escuro=a=>{g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)};
const placar=(a,x,y,b,t=9,t0=0,Y=110)=>{const u=eo((t-t0)/.3);if(u<=0)return;g.save();g.translate(W/2,L(-120,Y,u));g.font='58px Anton';g.textBaseline='middle';const w=350;g.fillStyle='#17141c';g.fillRect(-w-110,-50,2*w+220,100);g.fillStyle=a[1];g.fillRect(-w-110,-50,16,100);g.fillStyle=b[1];g.fillRect(w+94,-50,16,100);g.fillStyle='#f4f1e8';g.textAlign='center';g.fillText(a[0],-w/2-91,4);g.fillText(b[0],w/2+91,4);g.fillStyle='#ffd91e';g.fillRect(-88,-50,176,100);g.fillStyle='#17141c';g.font='66px Anton';g.fillText(x===''?'V':x+' - '+y,0,5);g.restore()};
const polaroid=(c,x,y,w,rot,leg,s=1,pin=1)=>{print(x,y,w*s,w*.72*s,rot,(a,b)=>{const m=w*.04*s;g.drawImage(c,-a/2+m,-b/2+m,a-2*m,(a-2*m)*9/16);if(leg){g.font=`${w*.075*s}px Anton`;g.fillStyle='#17130f';g.textAlign='center';g.textBaseline='middle';g.fillText(leg,0,b/2-w*.055*s)}});if(pin)pino(x,y-w*.36*s*.93)};
const quadro_=(z=1)=>{g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);g.drawImage(cortica,-200,-150);g.restore()};
const luz=()=>{const l=g.createRadialGradient(W*.5,H*.45,200,W*.5,H*.45,1150);l.addColorStop(0,'rgba(255,214,150,.08)');l.addColorStop(1,'rgba(4,2,0,.75)');g.fillStyle=l;g.fillRect(0,0,W,H)};
const balao=(s,x,y,px,eu,u,cor)=>{if(u<=0)return;const e=eo(u);px*=.86;g.save();g.globalAlpha=e;g.translate(x,y+26*(1-e));g.font=`500 ${px}px Helvetica, Arial, sans-serif`;const w=g.measureText(s).width+px*1.3,h=px*1.75;g.fillStyle=cor||(eu?'#c2141f':'#e9e9eb');g.beginPath();g.roundRect(eu?-w:0,-h/2,w,h,h*.42);g.fill();g.fillStyle=eu&&!cor?'#fff':'#111';g.textBaseline='middle';g.textAlign='left';g.fillText(s,(eu?-w:0)+px*.65,px*.05);g.restore()};
const RM=['REAL MADRID','#f7f5ee'],LV=['LIVERPOOL','#cf202c'],SC=['SCHALKE','#1f55b5'],BY=['BAYERN','#d5202c'];
// lápis da passagem de foto para desenho
function lapis(x,y,a=-.75){g.save();g.translate(x,y);g.rotate(a);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=22;g.shadowOffsetX=16;g.shadowOffsetY=22;g.fillStyle='#e2b37a';g.beginPath();g.moveTo(0,0);g.lineTo(62,-23);g.lineTo(62,23);g.closePath();g.fill();g.shadowColor='transparent';
  g.fillStyle='#1c1b26';g.beginPath();g.moveTo(0,0);g.lineTo(20,-7.5);g.lineTo(20,7.5);g.closePath();g.fill();[['#f2b21c',-23,15],['#ffcf3f',-8,16],['#d9960c',8,15]].forEach(([c,y0,h])=>{g.fillStyle=c;g.fillRect(62,y0,430,h)});g.fillStyle='#c9ccd2';g.fillRect(492,-23,40,46);g.fillStyle='#e2707a';g.fillRect(532,-23,46,46);g.restore()}
