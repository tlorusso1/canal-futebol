// Hook v2 (roteiro v2): base real (vídeo, foto, jornal, TV) + recorte animado. frame(i) devolve JPEG do quadro i (30 fps).
const LG=new URLSearchParams(location.search).get('lang')||'pt',EN=LG=='en';
const TX={'REAL MADRID 3 × 1 LIVERPOOL':'REAL MADRID 3-1 LIVERPOOL','KIEV, NOITE DA FINAL (BBC NEWS)':'KYIV, FINAL NIGHT (BBC NEWS)','TORCEDOR DO REAL MADRID, KIEV 2018':'REAL MADRID FAN, KYIV 2018','VOCÊ PERDEU.':'YOU LOST.','KIEV, 26 DE MAIO DE 2018':'KYIV, 26 MAY 2018','MAIO':'MAY','FOTO REAL':'REAL PHOTO','DESENHO DA JOGADA':'HOW IT HAPPENED (DRAWING)','DESENHO':'DRAWING','TORCIDA DO REAL MADRID, KIEV 2018':'REAL MADRID FANS, KYIV 2018','BBC NEWS: TORCEDORES DO LIVERPOOL EM KIEV':'BBC NEWS: LIVERPOOL FANS IN KYIV','BBC NEWS, KIEV, NOITE DA FINAL':'BBC NEWS, KYIV, FINAL NIGHT','AS, METRO E RTÉ, 26 E 27.05.2018':'AS, METRO, RTÉ, 26-27.05.2018','FOTO: BBC NEWS, 04.06.2018':'PHOTO: BBC NEWS, 04.06.2018','JÜRGEN KLOPP, TÉCNICO DO LIVERPOOL (BBC NEWS)':'JÜRGEN KLOPP, LIVERPOOL MANAGER (BBC NEWS)','FOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0':'PHOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0','DESFILE DO TÍTULO, 2005 (BBC NEWS)':'2005 TROPHY PARADE (BBC NEWS)','ÚLTIMA CHAMPIONS':'LAST EUROPEAN CUP','ÚLTIMO TÍTULO INGLÊS':'LAST LEAGUE TITLE','GOLS NA TEMPORADA':'GOALS THAT SEASON','JOGOS SEM SOFRER GOL':'CLEAN SHEETS','EM 19 NA LIGA':'IN 19 LEAGUE GAMES','BICAMPEÃO SEGUIDO':'BACK-TO-BACK CHAMPIONS','KARIUS CONTRA O CHELSEA, 2018':'KARIUS AT CHELSEA, 2018','TREINO EM KIEV (BBC NEWS)':'TRAINING IN KYIV (BBC NEWS)','FOTO: KLOPP E TIME (BBC NEWS)':'KLOPP AND THE TEAM (BBC NEWS)'};
const T_=s=>EN&&TX[s]||s;
const W=1920,H=1080,cv=document.getElementById('c'),g0=cv.getContext('2d');let g=g0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),3),L=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);return 1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const cache={};const img=n=>cache[n]||(cache[n]=fetch('m/'+n).then(r=>r.blob()).then(b=>createImageBitmap(b)));
const VN={riso:54,canto:72,sil:72,pai:69,jornal:60,er1:48,er2:36,taca:54,chao:45,choro:57,tel:51,klopp:48,dial:75,saida:72,chuva:15,onibus:108,carreata:84,ingresso:57,treino:78,estadio:102,zidane:81,bandeira:96,faixa:96,kabraco:84,kpunho:72,cachecol:78,realtre:90,ida:90,tela:78,andar:90};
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
let halft;async function reticula(){if(halft)return halft;const i=await img('873646.jpg');const s=mk(240,135,q=>q.drawImage(i,0,40,960,540,0,0,240,135)),d=s.getContext('2d').getImageData(0,0,240,135).data;
  return halft=mk(W+160,H+90,(q,w,h)=>{q.fillStyle='#b3121d';q.fillRect(0,0,w,h);q.fillStyle='#3d050b';const p=w/200;for(let y=0;y*p<h;y++)for(let x=0;x<200;x++){const o=(Math.min(134,Math.floor(y*1.2))*240+Math.min(239,Math.floor(x*1.2)))*4,l=(d[o]*.5+d[o+1]*.35+d[o+2]*.15)/255;const r=p*.74*Math.sqrt(cl(1.08-l*1.35));q.beginPath();q.arc((x+(y%2)/2)*p,y*p,r,0,7);q.fill()}})}
let sil;async function karius(){const i=await img('karius.png');if(!sil)sil=mk(i.width+60,i.height+60,q=>{q.filter='blur(1px)';for(let a=0;a<28;a++)q.drawImage(i,30+Math.cos(a*Math.PI/14)*11,30+Math.sin(a*Math.PI/14)*11);q.filter='none';q.globalCompositeOperation='source-in';q.fillStyle='#f4eee0';q.fillRect(0,0,9999,9999)});return i}
// fotos da folha de contato: [arquivo, centro x, centro y]
const FC=['873422.jpg','873398.jpg','t873434.jpg','873426.jpg','t873442.jpg','873450.jpg','t873490.jpg','873550.jpg','t873498.jpg','873462.jpg','t873514.jpg','t873518.jpg','873646.jpg','t873566.jpg','t873590.jpg','873638.jpg','t873630.jpg','873618.jpg','t873654.jpg','873390.jpg','t873682.jpg','t873466.jpg','kiev4.jpg','t873642.jpg'].filter(n=>n!='t873642.jpg');
let mesa;async function contato(){if(mesa)return mesa;const I=[];for(const n of FC)I.push(await img(n));const cw=520,ch=347,gx=560,gy=470,cols=6,rows=4;
  return mesa=mk(gx*cols+80,gy*rows+80,(q,w,h)=>{q.fillStyle='#f3efe2';q.fillRect(0,0,w,h);for(let r=0;r<rows;r++){const y=40+r*gy;q.fillStyle='#14110f';q.fillRect(0,y,w,gy-30);q.fillStyle='#f3efe2';for(let x=18;x<w;x+=62){q.beginPath();q.roundRect(x,y+12,34,24,5);q.roundRect(x,y+gy-66,34,24,5);q.fill()}
   for(let c=0;c<cols;c++){const k=r*cols+c,x=40+c*gx+20,yy=y+46;if(r==2&&c==3){q.fillStyle='#050505';q.fillRect(x,yy,cw,ch);continue}const i=I[(k-(k>15?1:0))%I.length];q.imageSmoothingQuality='high';const s=Math.max(cw/i.width,ch/i.height);const F=.7;q.drawImage(i,i.width*.29,i.height*(1-F)*.35,i.width*F,i.width*F*ch/cw,x,yy,cw,ch)}}})}
const VAZ=[40+3*560+20+260,40+2*470+46+173]; // centro do quadro preto
async function folha(t,cx,cy,z,lx,ly,lr,dim){const m=await contato();g.fillStyle='#0b0a09';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.rotate(-.035);g.scale(z,z);g.drawImage(m,-cx,-cy);g.restore();
  g.fillStyle=`rgba(8,7,6,${dim})`;g.fillRect(0,0,W,H);if(lr>0){const X=(lx-W/2),Y=(ly-H/2),co=Math.cos(.035),si=Math.sin(.035),mx=cx+(X*co-Y*si)/z,my=cy+(X*si+Y*co)/z;g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=50;g.shadowOffsetY=22;g.fillStyle='#191512';g.beginPath();g.arc(lx,ly,lr+20,0,7);g.fill();g.lineWidth=46;g.lineCap='round';g.strokeStyle='#241a14';g.beginPath();g.moveTo(lx+lr*.78,ly+lr*.78);g.lineTo(lx+lr*1.9,ly+lr*1.9);g.stroke();g.restore();
   g.save();g.beginPath();g.arc(lx,ly,lr,0,7);g.clip();g.translate(lx,ly);g.rotate(-.035);g.scale(z*1.4,z*1.4);g.drawImage(m,-mx,-my);g.restore();
   g.save();g.beginPath();g.arc(lx,ly,lr,0,7);const r=g.createRadialGradient(lx-lr*.4,ly-lr*.5,lr*.1,lx,ly,lr);r.addColorStop(0,'rgba(255,255,255,.16)');r.addColorStop(.6,'rgba(255,255,255,0)');r.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=r;g.fill();g.lineWidth=9;g.strokeStyle='#c9b9a0';g.stroke();g.restore()}}
const pino=(x,y,c='#d3202c')=>{g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.shadowOffsetX=8;g.shadowOffsetY=12;g.fillStyle=c;g.beginPath();g.arc(x,y,17,0,7);g.fill();g.restore();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x-5,y-6,5,0,7);g.fill()};
const print=(x,y,w,h,rot,f)=>{g.save();g.translate(x,y);g.rotate(rot);g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=34;g.shadowOffsetX=10;g.shadowOffsetY=20;g.fillStyle='#f1ecdf';g.fillRect(-w/2,-h/2,w,h);g.restore();f(w,h);g.restore()};
// mural: k0 = zoom/posição; giro = foto do Karius virando
async function mural(cx,cy,z,giro,q,t){const ka=await img('k2018.jpg'),rt=await img('rte.png'),me=await img('metro.png'),st=await img('873450.jpg'),tc=await img('873426.jpg'),kl=await img('873618.jpg');
  g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(cortica,-200,-150);
  print(250,250,430,300,-.07,(w,h)=>g.drawImage(st,40,60,880,560,-w/2+14,-h/2+14,w-28,h-28));
  print(1700,240,360,330,.06,(w,h)=>g.drawImage(tc,200,40,560,512,-w/2+14,-h/2+14,w-28,h-28));
  print(1690,840,470,330,-.05,(w,h)=>g.drawImage(kl,430,130,440,302,-w/2+14,-h/2+14,w-28,h-28));
  print(300,860,600,190,.045,(w,h)=>{g.fillStyle='#fff';g.fillRect(-w/2,-h/2,w,h);g.drawImage(rt,30,205,1420,250,-w/2+16,-h/2+44,w-32,(w-32)*250/1420)});
  g.lineWidth=5;g.strokeStyle='#c2141f';g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=6;g.shadowOffsetY=6;g.beginPath();[[250,125,690,215],[300,785,690,215],[690,215,1270,215],[1270,215,1700,100],[1270,215,1690,700]].forEach(a=>{g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+a[2])/2,(a[1]+a[3])/2+16,a[2],a[3])});g.stroke();g.restore();
  // foto do Karius
  print(690,540,470,640,-.03+giro*.05,(w,h)=>{const s=Math.cos(giro*Math.PI);g.fillStyle='#f1ecdf';if(giro>0){}g.drawImage(ka,60,0,470,560,-w/2+20,-h/2+20,w-40,(w-40)*560/470);g.font='62px Anton';g.fillStyle='#17130f';g.textAlign='center';g.textBaseline='middle';g.fillText('KARIUS',0,h/2-50)});
  // espaço vazio
  g.save();g.translate(1270,540);g.rotate(.025);g.fillStyle='rgba(30,18,8,.42)';g.fillRect(-235,-320,470,640);g.setLineDash([26,18]);g.lineWidth=7;g.strokeStyle='#f1ecdf';g.strokeRect(-235,-320,470,640);g.setLineDash([]);if(q>0){g.globalAlpha=cl(q*2);g.save();g.scale(L(1.05,1,eo(q)),L(1.05,1,eo(q)));g.font='380px Anton';g.textAlign='center';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle='#f1ecdf';g.setLineDash([1500*cl(q),3000]);g.strokeText('?',0,10);g.setLineDash([]);g.globalAlpha=cl(q*2-1);g.fillStyle='#f1ecdf';g.fillText('?',0,10);g.restore();g.globalAlpha=1}g.restore();
  [[250,125],[300,785],[690,215],[1270,215],[1700,100],[1690,700]].forEach(a=>pino(...a));g.restore();
  // luz de abajur
  const l=g.createRadialGradient(W*.52,H*.42,80,W*.52,H*.45,1050);l.addColorStop(0,'rgba(255,214,150,.10)');l.addColorStop(.55,'rgba(10,5,0,.28)');l.addColorStop(1,'rgba(4,2,0,.82)');g.fillStyle=l;g.fillRect(0,0,W,H)}
const BBC='BBC NEWS, 27.05.2018',FOTO='FOTO: OLGA SHCHERBYTSKA';

// ---------- foto real <-> desenho: o lápis percorre os contornos tirados da própria foto (sketch.py)
const TR={};const tr=n=>TR[n]||(TR[n]=fetch('m/'+n+'.json').then(r=>r.json()));
const mA=mk(W,H,()=>{}),mB=mk(W,H,()=>{});
function lapis(x,y,a=-.75){g.save();g.translate(x,y);g.rotate(a);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=22;g.shadowOffsetX=16;g.shadowOffsetY=22;g.fillStyle='#e2b37a';g.beginPath();g.moveTo(0,0);g.lineTo(62,-23);g.lineTo(62,23);g.closePath();g.fill();g.shadowColor='transparent';
  g.fillStyle='#1c1b26';g.beginPath();g.moveTo(0,0);g.lineTo(20,-7.5);g.lineTo(20,7.5);g.closePath();g.fill();[['#f2b21c',-23,15],['#ffcf3f',-8,16],['#d9960c',8,15]].forEach(([c,y0,h])=>{g.fillStyle=c;g.fillRect(62,y0,430,h)});g.fillStyle='#c9ccd2';g.fillRect(492,-23,40,46);g.fillStyle='#e2707a';g.fillRect(532,-23,46,46);g.restore()}
// p: 0 = foto, 1 = desenho completo. inv: o desenho já está pronto e a foto volta por cima.
async function desenha(n,p,inv=false){const l=await img(n+'_l.png'),c=await img(n+'_c.jpg'),P=await tr(n);if(p<=0&&!inv)return;
  const X=-160+p*(W+680);const borda=(q,x,seed)=>{q.beginPath();q.moveTo(-10,-10);for(let y=-10;y<=H+30;y+=30)q.lineTo(x+(rnd(y*.37+seed)-.5)*120+60*Math.sin(y*.012+seed),y);q.lineTo(-10,H+30);q.closePath()};
  if(!inv){ // papel e cor chegam atrás do traço
    g.save();borda(g,X-60,3);g.clip();g.fillStyle='#e9e2d2';g.fillRect(0,0,W,H);g.restore();
    g.save();borda(g,X-330,8);g.clip();g.drawImage(c,0,0);g.restore();
    const q=mA.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);q.lineWidth=30;q.lineCap=q.lineJoin='round';q.strokeStyle='#000';let tip=null;
    for(const a of P){const s0=a[0][0]-40;if(X<s0)break;const k=Math.min(a.length,Math.ceil((X-s0)/260*a.length));if(k<2)continue;q.beginPath();q.moveTo(a[0][0],a[0][1]);for(let j=1;j<k;j++)q.lineTo(a[j][0],a[j][1]);q.stroke()}
    if(X>W-60){q.fillRect(0,0,Math.min(W,(X-W+60)*8),H)}
    q.globalCompositeOperation='source-in';q.drawImage(l,0,0);g.drawImage(mA,0,0);
    if(p<1){const y=H*.52+H*.34*Math.sin(p*17)+26*Math.sin(p*71);lapis(X-20+18*Math.sin(p*90),y)}
  }else{ // desenho por cima da foto, recuando
    const q=mB.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);q.drawImage(c,0,0);q.drawImage(l,0,0);if(p>0){q.globalCompositeOperation='destination-out';borda(q,X,5);q.fill()}g.drawImage(mB,0,0);
    if(p>0&&p<1){g.save();g.beginPath();for(let y=-10;y<=H+30;y+=30){const x=X+(rnd(y*.37+5)-.5)*120+60*Math.sin(y*.012+5);g.lineTo(x,y)}g.lineWidth=9;g.strokeStyle='rgba(255,255,255,.8)';g.stroke();g.restore()}}}
// caminho da bola: pontos de curva, desenhado aos poucos, com seta
function rota(pts,k,cor='#ffd91e',dash=null){if(k<=0)return;const S=[];for(let i=0;i<=60;i++){const u=i/60,a=1-u;S.push([a*a*pts[0]+2*a*u*pts[2]+u*u*pts[4],a*a*pts[1]+2*a*u*pts[3]+u*u*pts[5]])}const n=Math.max(2,Math.round(61*cl(k)));
  for(const [w,c] of [[30,'rgba(20,16,14,.9)'],[16,cor]]){g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;if(dash)g.setLineDash(dash);g.beginPath();S.slice(0,n).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.restore()}
  const e=S[n-1],b=S[Math.max(0,n-4)],a=Math.atan2(e[1]-b[1],e[0]-b[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);g.fillStyle=cor;g.strokeStyle='rgba(20,16,14,.9)';g.lineWidth=9;g.lineJoin='round';g.beginPath();g.moveTo(44,0);g.lineTo(-22,-36);g.lineTo(-22,36);g.closePath();g.stroke();g.fill();g.restore()}
// círculo de caneta, com sobra no fim
function caneta(x,y,rx,ry,k,rot=-.05,w=11,c='#e01b28'){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();const N=70,m=Math.ceil(N*cl(k));for(let i=0;i<=m;i++){const u=i/N,a=-2.3+u*7.1,f=1+.055*u+.012*Math.sin(u*19);g.lineTo(Math.cos(a)*rx*f,Math.sin(a)*ry*f+u*7)}g.stroke();g.restore()}
const selo=(s,c,Y=0)=>{s=T_(s);g.save();g.translate(0,Y);g.font='34px Anton';g.letterSpacing='2px';const w=g.measureText(s).width;g.fillStyle=c;g.fillRect(W-w-104,H-100,w+56,58);g.fillStyle=c=='#ffd91e'?'#17130f':'#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(s,W-w-76,H-70);g.letterSpacing='0px';g.restore()};
// página de matéria real: câmera em coordenadas do print
const pag=(im,cx,cy,z,rot,f)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.rotate(rot);g.scale(z,z);g.translate(-cx,-cy);g.imageSmoothingQuality='high';g.drawImage(im,0,0);f();g.restore()};
// [início, fim, desenho(t local, k 0-1)]
const sombraH=a=>{const q=g.createLinearGradient(0,430,0,H);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${a})`);g.fillStyle=q;g.fillRect(0,0,W,H)};
const bate=(s,t,t0,x,y,px)=>{const u=t-t0;if(u<0)return;const e=L(1.05,1,eo(u/.13));g.save();g.translate(x,y);g.scale(e,e);txt(s,0,0,px);g.restore()};
const bolha=(s,x,y,k,esq=true)=>{if(k<=0)return;const e=eo(k);g.save();g.globalAlpha=e;g.translate(0,26*(1-e));g.font='500 74px Helvetica, Arial, sans-serif';g.textAlign='left';g.textBaseline='middle';const w=g.measureText(s).width+104;g.fillStyle=esq?'#e9e9eb':'#c2141f';g.beginPath();g.roundRect(x,y,w,136,56);g.fill();g.fillStyle=esq?'#111':'#fff';g.fillText(s,x+52,y+70);g.restore()};
const cap=(s)=>{g.save();g.font='500 54px Helvetica, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=18;g.fillStyle='#fff';g.fillText(s,W/2,H-130);g.restore()};
const abre=async(T,n,k)=>{await vid('choro',T*.55,1.14+.03*T/3,1,.25);const q=g.createLinearGradient(850,0,W,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=q;g.fillRect(0,0,W,H);['You lost.','Get over it.','Stop making excuses.'].forEach((s,j)=>bolha(s,1010,290+j*166,j<n?1:j==n?k:0));tag('BBC NEWS, 04.06.2018')};
const CUTS=[
[0,1.62,async(t,k)=>{await abre(t*.6,0,(t-.1)/.25)}],
[1.62,2.52,async(t,k)=>{await abre(.96+t*.93,1,t/.2)}],
[2.52,3.5,async(t,k)=>{await abre(1.8+t*1.24,2,t/.2)}],
[3.5,5.62,async(t,k)=>{await vid('canto',t,1.02+.05*k);tag('BBC NEWS: TORCEDORES DO LIVERPOOL EM KIEV')}],
[5.62,7.0,async(t,k)=>{await foto('873646.jpg',[.64,.62,.72],[.65,.57,.6],sm(k),'contrast(1.12) brightness(1.1)')}],
[7.0,8.4,async(t,k)=>{await foto('873422.jpg',[.64,.42,.74],[.66,.45,.6],sm(k));const e=eo((t-.12)/.25);if(e>0){g.save();g.globalAlpha=e;txt('KIEV, 26 DE MAIO DE 2018',W/2,900-20*(1-e),104);g.restore()}}],
[8.4,10.42,async(t,k)=>{await vid('sil',t,1.03+.1*k,.5,.6)}],
[10.42,12.32,async(t,k)=>{await vid('pai',t,1.03+.04*k);tag('BBC NEWS, KIEV, NOITE DA FINAL')}],
[12.32,15.3,async(t,k)=>{const b=await reticula(),i=await karius(),a=eo(t/.45);g.drawImage(b,-80+50*k,-40);const x=L(W+500,W*.765,a)-40*k,z=.86+.05*k,w=i.width*z,h=i.height*z,y=70-30*k,r=.012*Math.sin(t*1.6);
   const nm=t>1.98;g.save();if(nm){const s=L(1.05,1,eo((t-1.98)/.14));g.translate(565,H*.5);g.scale(s,s);txt('KARIUS',0,0,430,'#f4eee0','center',0,0)}g.restore();
   g.save();g.translate(x,y+h/2);g.rotate(r);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=50;g.shadowOffsetX=-24;g.shadowOffsetY=16;g.drawImage(sil,-w/2-30*z,-h/2-30*z,(i.width+60)*z,(i.height+60)*z);g.shadowColor='transparent';g.drawImage(i,-w/2,-h/2,w,h);g.restore()}],
[15.3,16.6,async(t,k)=>{const z=1.04+.5*sm((t-.25)/.6);await vid('jornal',t,z,.3,.12);const e=(t-.55)/.35;if(e>0)caneta(L(1010,1090,k),L(255,235,k),L(500,560,k),215,eo(e),-.02,15);tag(BBC)}],
[16.6,17.5,async(t,k)=>{const m=await img('metro.png'),e=sm(t/.75);pag(m,L(560,560,e),L(1010,770,e),L(1.5,1.66,e),-.025,()=>{marca(560,634,308,56,eo((t-.22)/.3),'rgba(255,217,20,.72)');marca(32,764,250,56,eo((t-.5)/.25),'rgba(255,217,20,.72)')});fim(t,.25);if(!EN)tarja('"PESADELO NA FINAL"',W/2,960,84);tag('METRO, 27.05.2018',1)}],
[17.5,18.68,async(t,k)=>{const m=await img('as.png'),e=sm(t/.55);pag(m,900,L(700,640,e),L(1.08,1.3,e),.02,()=>{marca(222,654,436,50,eo((t-.1)/.25),'rgba(255,217,20,.72)');caneta(440,678,258,56,eo((t-.28)/.3),-.02,8)});
   const u=(t-.62)/.2;if(u>0){g.fillStyle=`rgba(12,8,6,${.72*cl(u)})`;g.fillRect(0,0,W,H);const s=L(.55,1,back(u))+.05*k;g.save();g.translate(W/2,H/2-10);g.scale(s,s);rasgo('#fffdf4',0,0,1660,300,-.03,41,(X,Y,w,h)=>{g.fillStyle='#fffdf4';g.fillRect(X,Y,w,h);g.drawImage(m,212,650,452,62,X+60,Y+46,1540,211);marca(X+478,Y+66,1100,168,1,'rgba(255,217,20,.72)')});g.restore()}if(!EN&&u>0)tarja('"OS ERROS DE LORIS KARIUS"',W/2,800,84);tag('DIARIO AS')}],
[18.68,20.15,async(t,k)=>{const f=Math.min(24,20+Math.floor(t*30));g.drawImage(await img(`er1_${String(f).padStart(3,'0')}.jpg`),0,0);const p=cl((t-.15)/.4);await viraDesenho(p,()=>{camE1b(.2+.5*k);jErro1(num(t,[[.3,2.05,lin],[1.47,3.5,lin]]))});txt('1',1770,300,250,'#ffd91e');selo(p<.5?'FOTO REAL':'DESENHO DA JOGADA',p<.5?'#c2141f':'#ffd91e',-930);tag('FOTO: BBC NEWS, 04.06.2018',1)}],
[20.15,21.4,async(t,k)=>{const f=Math.min(18,9+Math.floor(t*30));g.drawImage(await img(`er2_${String(f).padStart(3,'0')}.jpg`),0,0);const p=cl((t-.14)/.36);await viraDesenho(p,()=>{camL2(.3+.5*k);chuteLonge(num(t,[[.25,1.8,lin],[1.25,2.5,lin]]),KY)});txt('2',150,175,250,'#ffd91e');selo(p<.5?'FOTO REAL':'DESENHO DA JOGADA',p<.5?'#c2141f':'#ffd91e');tag('FOTO: BBC NEWS, 04.06.2018')}],
[21.4,22.35,async(t,k)=>{await vid('taca',t+.3,1.03+.07*k,.4,.3);tag(BBC)}],
[22.35,24.0,async(t,k)=>{await vid('choro',t,1.02+.05*k,.5,.3);tag('BBC NEWS, 04.06.2018')}],
[24.0,26.42,async(t,k)=>{await foto('873450.jpg',[.5,.5,.95],[.5,.52,.8],k,'brightness(.42) blur(3px)');const fl=[.72,1.02,1.32,1.62];let n=26;for(const f of fl)if(t>=f)n++;
   const fol=(d,dx,dy,r,al)=>{g.save();g.globalAlpha=al;g.translate(W/2+dx,H/2+20+dy);g.rotate(r);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=50;g.shadowOffsetY=20;g.fillStyle='#f3eddd';g.fillRect(-330,-400,660,800);g.shadowColor='transparent';g.fillStyle='#c2141f';g.fillRect(-330,-400,660,170);g.font='104px Anton';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f3eddd';g.fillText(T_('MAIO'),0,-308);g.font='500px Anton';g.fillStyle='#17130f';g.fillText(d,0,92);g.restore()};
   const z=1+.04*k;g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);fol(n,0,0,-.012,1);fl.forEach((f,j)=>{const u=(t-f)/.42;if(u>=0&&u<1)fol(26+j,(j%2?-1:1)*900*u*u+80*u,-260*u+900*u*u,(j%2?-1:1)*.9*u,1-cl((u-.7)/.3))});g.restore()}],
[26.42,27.6,async(t,k)=>{const j=Math.floor(t*30)%2?2:-2;await vid('tel',t,1.06+.14*k,.6,.55);g.save();g.globalAlpha=.06*(1+Math.sin(t*60));g.fillStyle='#bcd3ff';g.fillRect(0,0,W,H);g.restore()}],
[27.6,28.66,async(t,k)=>{await vid('klopp',t,1.03+.06*k,.45,.3);tag('JÜRGEN KLOPP, TÉCNICO DO LIVERPOOL (BBC NEWS)')}],
[28.66,30.92,async(t,k)=>{await vid('dial',t,1.03+.08*k,.7,.6)}],
[30.92,33.0,async(t,k)=>{const e=sm(k);await folha(t,L(1100,1900,e),L(760,1000,e),L(.68,.8,e),0,0,0,.12)}],
[33.0,35.25,async(t,k)=>{const e=sm(k);await folha(t,L(620,1980,e),729,1.05,W/2,H/2,300,.5)}],
[35.25,37.32,async(t,k)=>{const z=L(1.5,1.72,sm(k)),e=eo(t/.7);await folha(t,VAZ[0],VAZ[1]+20,z,0,0,0,.3);const u=eo((t-.45)/.5);if(u>0){g.save();g.translate(W/2,H/2);g.rotate(-.1);g.lineWidth=17;g.lineCap='round';g.strokeStyle='#e01b28';g.beginPath();g.ellipse(0,0,520,345,0,-1.2,-1.2+6.6*u);g.stroke();g.restore()}}],
[37.32,40.22,async(t,k)=>{const i=await img('rte.png');const c=await(cache.rtef||(cache.rtef=createImageBitmap(i,44,455,1470,827)));await foto(c,[.5,.47,1],[.5,.42,.78],sm(k));tag('RTÉ SPORT, 26.05.2018')}],
[40.22,43.55,async(t,k)=>{const e=sm((t-1.1)/1.9);await mural(L(930,1130,e),L(540,545,e),L(1.02,1.42,e),0,(t-2.4)/.5,t)}],
[43.55,45.55,async(t,k)=>{await vid('saida',t,1.03+.06*k,.6,.6);tag('BBC NEWS, KIEV, NOITE DA FINAL')}],
[45.55,47.42,async(t,k)=>{await foto('873638.jpg',[.64,.58,.74],[.64,.58,.74],0);const p=cl((t-.55)/.75);await viraDesenho(p,()=>{cam([-1.4,1.5,17],[-.6,1.15,4],1.75);jogo([jog('bale',PO.aviao,-3.4,8,-1),jog('liv',PO.prostra,1.5,8.6,-1)],{t:1,pul:.8})},true);selo(p<.5?'DESENHO':'FOTO REAL',p<.5?'#ffd91e':'#c2141f');tag('FOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0')}],
[47.42,50.87,async(t,k)=>{const e=sm(t/3.1);await mural(L(1120,1270,e),L(560,545,e),L(1.25,2.05,e),0,1,t);}]];

// ---------- PARTE 1 (Contexto). Mesma forma: [chave, duração nominal, desenho]
const tarja=(q,x,y,px,c='#fff')=>{q=T_(q);g.save();g.font=px+'px Anton';const w=g.measureText(q).width;g.fillStyle='rgba(14,11,16,.88)';g.fillRect(x-w/2-26,y-px*.72,w+52,px*1.44);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(q,x,y+2);g.restore()};
const faixaTxt=(n,sub,t,t0,x=W/2,y=700,px=300)=>{const u=(t-t0)/.18;if(u<=0)return;const s=L(1.05,1,eo(u));g.save();g.globalAlpha=cl(u*2);g.translate(x,y);g.scale(s,s);txt(n,0,0,px,'#ffd91e');tarja(sub,0,px*.48+68,66);g.restore()};
const escuro=a=>{g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)};
const golzinho=(x,y,w,k,ok)=>{if(k<=0)return;const h=w*.6;g.save();g.translate(x,y);g.lineCap='round';g.strokeStyle='#efe9da';g.lineWidth=7;g.setLineDash([(w+2*h)*cl(k),9999]);g.beginPath();g.moveTo(-w/2,h/2);g.lineTo(-w/2,-h/2);g.lineTo(w/2,-h/2);g.lineTo(w/2,h/2);g.stroke();g.setLineDash([]);
  if(k>=1){g.globalAlpha=.35;g.lineWidth=2;for(let i=1;i<7;i++){g.beginPath();g.moveTo(-w/2+w*i/7,-h/2);g.lineTo(-w/2+w*i/7,h/2);g.stroke()}for(let i=1;i<4;i++){g.beginPath();g.moveTo(-w/2,-h/2+h*i/4);g.lineTo(w/2,-h/2+h*i/4);g.stroke()}g.globalAlpha=1}
  if(ok>0){const s=back(ok);g.scale(s,s);g.fillStyle='#ffd91e';g.beginPath();g.arc(0,0,h*.42,0,7);g.fill();g.strokeStyle='#17130f';g.lineWidth=11;g.lineJoin='round';g.beginPath();g.moveTo(-h*.2,0);g.lineTo(-h*.04,h*.17);g.lineTo(h*.23,-h*.17);g.stroke()}g.restore()};
const emp=async(z,f)=>{g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);await f();g.restore()};
const P1=[
['ingresso',2.0,async(t,k)=>{await vid('ingresso',t,1.03+.12*k,.45,.4);tag('BBC NEWS, 25.05.2018')}],
['estadio',2.6,async(t,k)=>{await vid('estadio',t+.35,1.02+.04*k);tag('BBC NEWS, 25.05.2018')}],
['onibus',3.0,async(t,k)=>{await vid('onibus',t+.3,1.02+.06*k);faixaTxt('2005','ÚLTIMA CHAMPIONS',t,M(2,1.7));tag('DESFILE DO TÍTULO, 2005 (BBC NEWS)',1)}],
['faixa',2.0,async(t,k)=>{await vid('faixa',t+.6,1.05+.06*k,.5,.3);escuro(.18);faixaTxt('1990','ÚLTIMO TÍTULO INGLÊS',t,M(3,.6));tag('BBC NEWS, 26.05.2018',1)}],
['carreata',2.0,async(t,k)=>{await vid('carreata',t,1.03+.05*k);tag('DESFILE DO TÍTULO, 2005 (BBC NEWS)')}],
['andar',2.2,async(t,k)=>{await vid('andar',t,1.03+.05*k);tag('BBC NEWS, 27.05.2018')}],
['kabraco',2.0,async(t,k)=>{await vid('kabraco',t,1.04+.05*k,.5,.3);tag('BBC NEWS, 26.05.2018')}],
['salah',3.0,async(t,k)=>{await emp(1.09+.05*k,()=>foto('873442.jpg',[.6,.42,.72],[.6,.42,.72],0));const p=cl((t-.35)/.7);await emp(1.09+.05*k,()=>viraDesenho(p,()=>{cam([-.6,1.4,13],[1.5,1.35,4],1.7);jogo([jog('salah',{...PO.correr(t*9),sA:120,eA:30},-1.2+.5*t,7.4,1)],{t,pul:1})}));const T4=M(7,2.02),u=cl((t-T4+1)/1);if(t>T4-1){const n=Math.round(44*eo(u));g.save();const s=1+.12*Math.max(0,1-Math.abs(t-T4)/.1);g.translate(1440,470);g.scale(s,s);txt(String(n),0,0,560,'#ffd91e');tarja('GOLS NA TEMPORADA',0,345,76);g.restore()}selo(p<.5?'FOTO REAL':'DESENHO',p<.5?'#c2141f':'#ffd91e');tag('FOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0')}],
['cachecol',1.8,async(t,k)=>{await vid('cachecol',t,1.05+.05*k,.5,.3);tag('BBC NEWS, 26.05.2018')}],
['treino',2.8,async(t,k)=>{await vid('treino',t,1.03+.06*k);tag('TREINO EM KIEV (BBC NEWS)')}],
['entra',2.4,async(t,k)=>{const e=sm(t/1.3);await foto('chelsea.jpg',[.5,.5,1],[.885,.45,.23],e);tag('KARIUS CONTRA O CHELSEA, 2018')}],
['chelsea',3.4,async(t,k)=>{const e=sm(t/1.1);await foto('chelsea2.jpg',[.5,.5,1],[.16,.30,.30],e);const p=cl((t-1.35)/.7);await emp(1+.09*sm((t-1.5)/3),()=>viraDesenho(p,()=>{cam([-3.4,1.5,10.4],[-.3,1.25,1],1.75);jogo([jog('karius',{...PO.espera,up:.03*Math.sin(t*5)},-1.0,2.2,1),jog('liv',PO.parado,3.4,5,-1)],{t})}));if(p<=0&&t>.95)caneta(L(700,400,e),430,300,390,eo((t-.95)/.3),-.03,13);selo(p<.5?'FOTO REAL':'DESENHO',p<.5?'#c2141f':'#ffd91e');tag('KARIUS CONTRA O CHELSEA, 2018',1)}],
['dez',4.2,async(t,k)=>{await emp(1+.07*k,async()=>{cam([-3.4,1.5,10.4],[-.3,1.25,1],1.75);jogo([jog('karius',PO.espera,-1,2.2,1)],{t:0});escuro(.7);let n=0;for(let i=0;i<19;i++){const r=i<10?0:1,cx=r?i-10:i,x=(r?W/2-4*178:W/2-4.5*178)+cx*178,y=r?860:700,k0=(t-.05-i*.045)/.3,ok=i<10?(t-M(12,2.5)+1.1-i*.12)/.16:0;if(i<10&&ok>.4)n++;golzinho(x,y,146,k0,ok)}
   if(n>0){txt(String(n),W/2-390,330,430,'#ffd91e');txt('JOGOS SEM SOFRER GOL',W/2-140,270,84,'#fff','left');txt('EM 19 NA LIGA',W/2-140,390,84,'#efe9da','left')}})}],
['hino',4.0,async(t,k)=>{const N=M(13,1.9),e=sm(t/Math.max(.8,N));await foto('873474.jpg',[.645,.5,.68],[.80,.47,.34],e,'contrast(1.05)');if(t>N)caneta(1000,400,185,330,eo((t-N)/.35),-.02,13);tag('FOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0')}],
['recorte',3.0,async(t,k)=>{g.filter='blur(5px) brightness(.5) saturate(.8)';await vid('estadio',2.2+t*.3,1.1);g.filter='none';const i=await karius(),a=eo(t/.4);const z=.9+.06*k,w=i.width*z,h=i.height*z,x=L(-W*.4,W*.26,a)+30*k,y=60-30*k;g.save();g.translate(x,y+h/2);g.rotate(-.01*Math.sin(t*1.6));g.scale(z,z);g.drawImage(sil,-i.width/2-30,-i.height/2-30);g.drawImage(i,-i.width/2,-i.height/2);g.restore();golzinho(1330,470,820,cl((t-.1)/.5),0);tag('FOTO: A. ZAITSEV, CC BY-SA 3.0',1)}],
['tela',1.6,async(t,k)=>{await vid('tela',t,1.02+.08*k,.4,.5);tag('BBC NEWS, 25.05.2018')}],
['realtre',1.9,async(t,k)=>{await vid('realtre',t,1.03+.05*k);tag('BBC NEWS, 25.05.2018')}],
['zidane',2.0,async(t,k)=>{await vid('zidane',t+.27,1.03+.05*k);faixaTxt('2016 · 2017','BICAMPEÃO SEGUIDO',t,M(17,.45),445,540,165);tag('BBC NEWS, 25.05.2018',1)}],
['ramos',6.0,async(t,k)=>{const C1=1.75;if(t<C1){const im=await img('equipe.jpg'),e=sm(t/C1),z=L(1.02,1.5,e),X=L(W/2,640,e),Y=L(H/2,400,e);g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cl(X,W/2/z,W-W/2/z),-cl(Y,H/2/z,H-H/2/z));g.drawImage(im,0,0);g.restore()}
   else{const u=t-C1,im=await img('ramos4.jpg'),r=await img('ramosk.png'),s=2.3+.12*sm(u/4),cx=475,cy=242,X0=W/2-cx*s,Y0=H/2-cy*s;g.imageSmoothingQuality='high';g.drawImage(im,X0,Y0,960*s,640*s);const p=cl((u-.45)/.95);await viraDesenho(p,()=>{cam([0,1.5,15.4],[0,1.5,9],1.75);campo(t,.1)});const d=.6*sm((u-1.35)/.5);if(d>0)escuro(d);if(p>0){g.save();if(p>=1){g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40}g.drawImage(r,X0+230*s,Y0+28*s,472*s,594*s);g.restore()}selo(p<.5?'FOTO REAL':'DESENHO',p<.5?'#c2141f':'#ffd91e')}
   const q=(t-RAMOS)/.16;if(q>0){const s=L(1.05,1,eo(q));g.save();g.translate(W/2,930);g.scale(s,s);tarja('SERGIO RAMOS',0,0,170,'#ffd91e');g.restore()}tag('FOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0',1);const o=cl((t-(window.__fim||99))/.3);if(o>0)escuro(o)}]];

// Tempos reais por idioma: tempos.js => TEMPOS[lang] = {hook:[início de cada corte], p1:[...], dur, ramos}
const TT=TEMPOS[LG],RAMOS=TT.ramos,DUR=TT.dur;
const M=(i,d)=>TT.mk&&TT.mk[i]!=null?Math.max(.1,TT.mk[i]):d;
const LISTA=[...CUTS.map((c,i)=>({t:TT.hook[i],d:c[1]-c[0],f:c[2]})),...P1.map((c,i)=>({t:TT.p1[i],d:c[1],f:c[2]}))];LISTA.forEach((c,i)=>c.e=i<LISTA.length-1?LISTA[i+1].t:DUR);window.__fim=LISTA.at(-1).e-LISTA.at(-1).t-.35;
window.LISTA=LISTA;window.DUR=DUR;
window.frame=async(i,q=.95)=>{const t=i/30;let n=LISTA.findIndex(c=>t>=c.t-1e-6&&t<c.e-1e-6);if(n<0)n=LISTA.length-1;const c=LISTA[n];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.setLineDash([]);g.fillStyle='#000';g.fillRect(0,0,W,H);
 const u=t-c.t,D=c.e-c.t;{const nm=n>=CUTS.length&&P1[n-CUTS.length][0];ESP=nm&&VN[nm]?Math.min(1,(VN[nm]/30-.65)/D):1}
 if((n==6||n==CUTS.length+2)&&u<.09)await vid('chuva',u);else{const hk=n<CUTS.length,v=hk?u*c.d/D:u;await c.f(v,cl(u/D));fim(t,.45)}return cv.toDataURL('image/jpeg',q)};
window.pronto=document.fonts.load('80px Anton').then(()=>document.fonts.ready);
