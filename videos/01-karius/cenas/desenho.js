// ---------- desenho das jogadas: mundo 3D simples (metros), campo liso, jogador sem rosto com contorno grosso, câmera que segue a bola.
// x = lateral (gol em x=0), y = altura, z = distância da linha do gol. Tudo desenhado do zero, sem traçar transmissão.
let LM=false; // modo só linha (a lápis)
const PAPEL='#ece5d6',TINTA='#17141c',co=c=>LM?PAPEL:c;
let C3={};const v3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
function camera(p,a,f=1.5,roll=0){f*=1.18;const F=nz(v3(a,p));let R=nz(crs(F,[0,1,0])),U=crs(R,F);if(roll){const c=Math.cos(roll),s=Math.sin(roll);[R,U]=[R.map((r,i)=>r*c+U[i]*s),U.map((u,i)=>u*c-R[i]*s)]}C3={p,F,R,U,f:f*H/2}}
const cs=q=>{const d=v3(q,C3.p);return[dot(d,C3.R),dot(d,C3.U),dot(d,C3.F)]},NEAR=.35;
const sc=c=>[W/2+c[0]*C3.f/c[2],H/2-c[1]*C3.f/c[2],C3.f/c[2]];
const pr=(x,y,z)=>{const c=cs([x,y,z]);return c[2]<NEAR?null:sc(c)};
function poly3(P,fill,st,lw=3){let A=P.map(cs),B=[];for(let i=0;i<A.length;i++){const a=A[i],b=A[(i+1)%A.length],ia=a[2]>=NEAR,ib=b[2]>=NEAR;if(ia)B.push(a);if(ia!=ib){const k=(NEAR-a[2])/(b[2]-a[2]);B.push(a.map((v,j)=>v+(b[j]-v)*k))}}
  if(B.length<3)return;g.beginPath();B.map(sc).forEach((p,i)=>i?g.lineTo(cl(p[0],-4e5,4e5),cl(p[1],-4e5,4e5)):g.moveTo(cl(p[0],-4e5,4e5),cl(p[1],-4e5,4e5)));g.closePath();if(fill){g.fillStyle=co(fill);g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.lineJoin='round';g.stroke()}}
function faixa3(x0,z0,x1,z1,w=.13){const d=nz([x1-x0,0,z1-z0]),n=[-d[2]*w/2,0,d[0]*w/2];poly3([[x0+n[0],0,z0+n[2]],[x1+n[0],0,z1+n[2]],[x1-n[0],0,z1-n[2]],[x0-n[0],0,z0-n[2]]],LM?null:'#f4f1e8',LM?'#6b6470':null,2)}
const arco=(cx,cz,r,a0,a1,n=22)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n;faixa3(cx+Math.cos(a)*r,cz+Math.sin(a)*r,cx+Math.cos(b)*r,cz+Math.sin(b)*r)}};
const ESTADIO={kiev:{ceu:['#3b4660','#76829a'],gr:'#3f9a4c',gr2:'#3a9146',arq:['#18233f','#1f2d50','#253660'],mu:'#10182c',pt:['#c9313b','#e8e4d8','#8a93ab','#c9313b']},
  schalke:{ceu:['#2b3f68','#6d86ad'],gr:'#429c50',gr2:'#3c9349',arq:['#123a7a','#174690','#1d53a6'],mu:'#0c2a5c',pt:['#e8e4d8','#2f6fd0','#8fb3ea','#e8e4d8']},
  dia:{ceu:['#8f9bab','#c3cad3'],gr:'#4da657',gr2:'#479e51',arq:['#26345a','#2d3e6b','#35487b'],mu:'#1b2745',pt:['#e8e4d8','#c9313b','#9aa4bc','#e8e4d8']},
  anfield:{ceu:['#2a2433','#5c5468'],gr:'#3f9a4c',gr2:'#3a9146',arq:['#5d1119','#74161f','#8c1b26'],mu:'#3b0a10',pt:['#e8e4d8','#d33a45','#f0c84a','#e8e4d8']}};
let EST='kiev';
function lado(a,b,out,seed,t,pul){const E=ESTADIO[EST],n=[out[0],out[1]],P=(k,y,o)=>[a[0]+(b[0]-a[0])*k+n[0]*o,y,a[1]+(b[1]-a[1])*k+n[1]*o];
  poly3([P(0,0,0),P(1,0,0),P(1,1.15,0),P(0,1.15,0)],E.mu,TINTA,4);
  for(let r=0;r<9;r++){const y0=1.15+r*1.55,o0=1+r*2.1;poly3([P(0,y0,o0),P(1,y0,o0),P(1,y0+1.6,o0+2.1),P(0,y0+1.6,o0+2.1)],E.arq[r%3],null)}
  poly3([P(0,15.1,20),P(1,15.1,20),P(1,17.2,20),P(0,17.2,20)],E.mu,TINTA,4);
  if(LM)return;const L0=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let r=0;r<9;r++){const m=Math.floor(L0/1.7);for(let i=0;i<m;i++){const h=rnd(i*3.1+r*17.7+seed);if(h>.62)continue;const k=(i+.5+rnd(i+r*9+seed)*.5)/m,ju=pul?Math.max(0,Math.sin(t*9+h*40))*.45*pul:0,q=P(k,2.35+r*1.55+ju,1.9+r*2.1),s=pr(...q);if(!s||s[0]<-30||s[0]>W+30||s[1]<-30||s[1]>H)continue;g.fillStyle=E.pt[Math.floor(h*6.4)%4];g.globalAlpha=.8;const R=Math.max(1.4,.3*s[2]);g.beginPath();g.ellipse(s[0],s[1],R*.8,R,0,0,7);g.fill()}}g.globalAlpha=1}
function campo(t=0,pul=0){const E=ESTADIO[EST],hz=(()=>{const q=[C3.p[0]+C3.F[0]*4e3,0,C3.p[2]+C3.F[2]*4e3],s=pr(...q);return s?s[1]:H/2})();
  const gd=g.createLinearGradient(0,hz-H*.8,0,hz);gd.addColorStop(0,co(E.ceu[0]));gd.addColorStop(1,co(E.ceu[1]));g.fillStyle=gd;g.fillRect(0,0,W,H);
  {const x=C3.p[0],z=C3.p[2],x0=x<-41?x-60:-42.3,x1=x>41?x+60:42.3,z0=z<-6?z-60:-7.3,z1=z>111?z+60:112.3;for(let i=0;i<6;i++){const a=L(z0,z1,i/6),b=L(z0,z1,(i+1)/6)+.15;poly3([[x0,0,a],[x1,0,a],[x1,0,b],[x0,0,b]],E.gr)}}
  for(let i=0;i<10;i+=2)poly3([[-34,0,i*10.5],[34,0,i*10.5],[34,0,i*10.5+10.5],[-34,0,i*10.5+10.5]],LM?null:E.gr2);
  const S=[[[-42,-7],[42,-7],[0,-1],1],[[42,112],[-42,112],[0,1],2],[[-42,112],[-42,-7],[-1,0],3],[[42,-7],[42,112],[1,0],4]].sort((a,b)=>{const m=s=>Math.hypot((s[0][0]+s[1][0])/2-C3.p[0],(s[0][1]+s[1][1])/2-C3.p[2]);return m(b)-m(a)});
  for(const s of S){const d=[(s[0][0]+s[1][0])/2-C3.p[0],(s[0][1]+s[1][1])/2-C3.p[2]];if(d[0]*s[2][0]+d[1]*s[2][1]>0)lado(...s,t,pul)}
  // refletores
  for(const [x,z] of [[-52,-22],[52,-22],[-52,126],[52,126]]){const a=pr(x,0,z),b=pr(x,27,z);if(!a||!b)continue;g.strokeStyle=TINTA;g.lineWidth=Math.max(4,.5*b[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.globalCompositeOperation='destination-over';g.globalCompositeOperation='source-over';g.save();g.beginPath();const w=5.2*b[2],h=3*b[2];g.roundRect(b[0]-w/2,b[1]-h/2,w,h,h*.15);g.fillStyle=co('#1b2745');g.fill();g.lineWidth=3;g.stroke();g.fillStyle=co('#fff8dc');for(let i=0;i<8;i++){g.beginPath();g.arc(b[0]-w*.36+(i%4)*w*.24,b[1]-h*.2+(i>3)*h*.42,h*.16,0,7);g.fill()}g.restore()}
  const l=faixa3;l(-34,0,34,0);l(-34,105,34,105);l(-34,0,-34,105);l(34,0,34,105);l(-34,52.5,34,52.5);arco(0,52.5,9.15,0,6.2832,40);
  for(const s of [0,1]){const q=z=>s?105-z:z;l(-20.16,q(0),-20.16,q(16.5));l(20.16,q(0),20.16,q(16.5));l(-20.16,q(16.5),20.16,q(16.5));l(-9.16,q(0),-9.16,q(5.5));l(9.16,q(0),9.16,q(5.5));l(-9.16,q(5.5),9.16,q(5.5));arco(0,q(11),9.15,s?-2.498:.6435,s?-.6435:2.498)}arco(0,11,.16,0,6.3,6)}
function gol(bal=0){const X=3.66,Y=2.44,ln=(a,b,w,c)=>{const p=pr(...a),q=pr(...b);if(!p||!q)return;g.strokeStyle=c;g.lineWidth=w*(p[2]+q[2])/2;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};
  const c=LM?'rgba(60,52,66,.35)':'rgba(240,240,245,.5)',D=-2.1,b=(x,y)=>D-bal*Math.exp(-((x-(bal&&GX||0))**2)/1.2-((y-.7)**2)/1.2);
  for(let i=0;i<=24;i++){const x=-X+2*X*i/24;for(let j=0;j<8;j++)ln([x,Y*j/8,b(x,Y*j/8)],[x,Y*(j+1)/8,b(x,Y*(j+1)/8)],.02,c);ln([x,Y,0],[x,Y,D],.02,c)}
  for(let j=0;j<=8;j++)for(let i=0;i<12;i++){const x=-X+2*X*i/12,x2=-X+2*X*(i+1)/12,y=Y*j/8;ln([x,y,b(x,y)],[x2,y,b(x2,y)],.02,c)}
  for(const s of[-1,1])for(let j=0;j<=8;j++){ln([s*X,Y*j/8,0],[s*X,Y*j/8,D],.02,c);if(j<8)ln([s*X,0,D*j/8],[s*X,Y,D*j/8],.02,c)}
  for(const [w,k] of[[.24,TINTA],[.13,LM?PAPEL:'#fbfaf4']]){ln([-X,0,0],[-X,Y,0],w,k);ln([X,0,0],[X,Y,0],w,k);ln([-X,Y,0],[X,Y,0],w,k)}}
let GX=0;
function sombra(x,z,r,a=.28){if(LM)return;const p=pr(x,0,z);if(!p)return;const q=pr(x+C3.F[0]*.3,0,z+C3.F[2]*.3)||p,ry=Math.max(.12,Math.abs(q[1]-p[1])/(.3*p[2]));g.fillStyle=`rgba(10,20,20,${a})`;g.beginPath();g.ellipse(p[0],p[1],r*p[2],r*p[2]*Math.min(1,ry),0,0,7);g.fill()}
function bola(x,y,z,rot=0,R=.16){const p=pr(x,y+R,z);if(!p)return;bola2(p[0],p[1],R*p[2],rot)}
function bola2(X,Y,r,rot=0){g.save();g.translate(X,Y);g.rotate(rot);g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=co('#fdfcf6');g.fill();g.save();g.clip();g.fillStyle=TINTA;const pt=(cx,cy,s)=>{g.beginPath();for(let i=0;i<5;i++){const a=i*1.2566-1.5708;g.lineTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s)}g.closePath();g.fill()};pt(0,0,r*.34);for(let i=0;i<5;i++){const a=i*1.2566-1.5708;pt(Math.cos(a)*r*.92,Math.sin(a)*r*.92,r*.27);g.strokeStyle=TINTA;g.lineWidth=r*.07;g.beginPath();g.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);g.lineTo(Math.cos(a)*r*.7,Math.sin(a)*r*.7);g.stroke()}g.restore();g.lineWidth=Math.max(2.5,r*.2);g.strokeStyle=TINTA;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.restore()}

// ---------- jogadores
const PELE={cl:'#e9b48c',mo:'#c98d62',es:'#7c4f34'};
const K={ // camisa, manga, calção, meia, chuteira, luva, pele, cabelo
 karius:{c:'#24242c',m:'#24242c',s:'#24242c',me:'#24242c',b:'#e23a3f',l:'#f2efe6',p:PELE.cl,h:'coque',hc:'#e8c25a',n:'1',nc:'#f2efe6',det:'#4c4c58'},
 karius26:{c:'#f07a24',m:'#f07a24',s:'#f07a24',me:'#f07a24',b:'#f2efe6',l:'#f2efe6',p:PELE.cl,h:'coque',hc:'#e8c25a',bb:'#cf9f4a',n:'1',nc:'#fff'},
 liv:{c:'#cf202c',m:'#cf202c',s:'#cf202c',me:'#cf202c',b:'#f2efe6',p:PELE.cl,h:'curto',hc:'#3a281d',nc:'#f6e9c8'},
 real:{c:'#f7f5ee',m:'#f7f5ee',s:'#f7f5ee',me:'#f7f5ee',b:'#2a2a34',p:PELE.cl,h:'curto',hc:'#2b1d16',nc:'#2a2a34'},
 bay:{c:'#d5202c',m:'#f4f1ea',s:'#d5202c',me:'#d5202c',b:'#24242c',p:PELE.cl,h:'curto',hc:'#6b4a2c',nc:'#fff'},
 sch:{c:'#1f55b5',m:'#1f55b5',s:'#f4f1ea',me:'#1f55b5',b:'#24242c',p:PELE.cl,h:'curto',hc:'#3a281d',nc:'#fff'},
 tra:{c:'#f4f1ea',m:'#2a63bd',s:'#2a63bd',me:'#f4f1ea',b:'#24242c',p:PELE.cl,h:'curto',hc:'#6b4a2c',nc:'#2a63bd'},
 juiz:{c:'#f2d129',m:'#f2d129',s:'#24242c',me:'#24242c',b:'#24242c',p:PELE.cl,h:'curto',hc:'#3a3a42',nc:'#24242c'},
 med:{c:'#f7f5ee',m:'#f7f5ee',s:'#5a6b86',me:'#5a6b86',b:'#24242c',p:PELE.cl,h:'curto',hc:'#8b8b93',nc:'#f7f5ee',ml:1,cal:1},
 civil:{c:'#4d5566',m:'#4d5566',s:'#2c3346',me:'#2c3346',b:'#e9e2d2',p:PELE.cl,h:'coque',hc:'#e8c25a',nc:'#4d5566',cal:1}};
K.ramos={...K.real,n:'4',h:'curto',hc:'#6b4526',bb:'#7d5230'};K.benzema={...K.real,n:'9',p:PELE.mo,h:'raspado',hc:'#3a2a20',bb:'#2b1d16'};K.bale={...K.real,n:'11',h:'coque',hc:'#4b2f1c'};
K.salah={...K.liv,n:'11',p:PELE.mo,h:'crespo',hc:'#1d1512',bb:'#1d1512'};K.mane={...K.liv,n:'19',p:PELE.es,h:'raspado',hc:'#17100d'};K.firmino={...K.liv,n:'9',p:PELE.mo,h:'curto',hc:'#1d1512',bb:'#1d1512'};K.kane={...K.bay,n:'9',hc:'#b98a4d',bb:'#a87a42'};
const P0={lean:4,hd:0,hA:6,kA:8,hB:-6,kB:8,sA:12,eA:22,sB:-10,eB:20,rot:0,v:0,up:0};
const pose=o=>({...P0,...o}),mix=(a,b,k)=>{const o={};for(const q in P0)o[q]=L(a[q],b[q],k);o.v=k<.5?a.v:b.v;return o};
const PO={parado:pose({}),correr:(f,q=1)=>{const s=Math.sin(f),c=Math.cos(f);return pose({lean:14*q,hA:46*s*q+6,kA:18+62*Math.max(0,c),hB:-46*s*q+6,kB:18+62*Math.max(0,-c),sA:-48*s*q,eA:78,sB:48*s*q,eB:78,up:.05*Math.abs(c)})},
 frente:pose({v:1,lean:0,hA:7,kA:0,hB:-7,kB:0,sA:16,eA:6,sB:-16,eB:-6}),
 armar:pose({lean:-10,hA:-58,kA:72,hB:14,kB:16,sA:58,eA:18,sB:-52,eB:18}),chutar:pose({lean:16,hA:66,kA:6,hB:-8,kB:12,sA:-58,eA:20,sB:62,eB:26,hd:10}),
 espera:pose({v:1,lean:0,hA:24,kA:38,hB:-24,kB:-38,sA:46,eA:48,sB:-46,eB:-48}),esperaL:pose({lean:24,hA:52,kA:74,hB:16,kB:62,sA:52,eA:34,sB:40,eB:36}),
 segura:pose({lean:4,sA:34,eA:86,sB:28,eB:92}),agacha:pose({lean:52,hA:74,kA:98,hB:-4,kB:78,sA:18,eA:8,sB:-34,eB:24,hd:-26}),rolar:pose({lean:50,hA:70,kA:88,hB:-12,kB:66,sA:88,eA:10,sB:-40,eB:26,hd:-28}),
 perna:pose({lean:-8,hA:72,kA:4,hB:-12,kB:30,sA:-40,eA:30,sB:50,eB:30}),salto:pose({lean:10,hA:30,kA:80,hB:-10,kB:50,sA:150,eA:10,sB:140,eB:14}),
 mergulho:pose({rot:76,lean:6,hA:14,kA:12,hB:-16,kB:44,sA:168,eA:4,sB:150,eB:10,hd:-22}),umaMao:pose({rot:68,lean:4,hA:10,kA:10,hB:-20,kB:52,sA:176,eA:0,sB:70,eB:50,hd:-20}),
 bic:pose({rot:-122,lean:12,hA:98,kA:6,hB:26,kB:70,sA:-70,eA:-10,sB:-40,eB:-10,hd:26}),
 ajoelha:pose({lean:20,hA:4,kA:92,hB:-4,kB:96,sA:20,eA:30,sB:14,eB:34,hd:30}),prostra:pose({lean:88,hA:80,kA:140,hB:76,kB:138,sA:150,eA:20,sB:140,eB:26,hd:34}),maosRosto:pose({lean:16,hA:4,kA:92,hB:-4,kB:96,sA:72,eA:112,sB:64,eB:118,hd:34}),
 deitado:pose({rot:-88,lean:0,hA:12,kA:20,hB:-6,kB:46,sA:40,eA:20,sB:-30,eB:10}),bruco:pose({rot:84,lean:0,hA:-4,kA:10,hB:6,kB:30,sA:150,eA:20,sB:60,eB:30}),sentado:pose({lean:-14,hA:78,kA:40,hB:66,kB:66,sA:-34,eA:4,sB:-28,eB:6,hd:10}),
 festa:pose({v:1,lean:0,hA:10,kA:0,hB:-10,kB:0,sA:150,eA:-8,sB:-150,eB:8}),aviao:pose({lean:12,hA:40,kA:20,hB:-34,kB:60,sA:88,eA:6,sB:-84,eB:-4}),desculpa:pose({v:1,lean:0,hA:6,kA:0,hB:-6,kB:0,sA:128,eA:26,sB:-128,eB:-26}),
 reclama:pose({lean:8,hA:16,kA:6,hB:-16,kB:10,sA:92,eA:12,sB:60,eB:88}),maoCabeca:pose({lean:14,hA:12,kA:16,hB:-10,kB:14,sA:118,eA:128,sB:-6,eB:22,hd:16}),caminha:(f)=>{const s=Math.sin(f);return pose({lean:9,hA:24*s,kA:10+22*Math.max(0,Math.cos(f)),hB:-24*s,kB:10+22*Math.max(0,-Math.cos(f)),sA:-16*s,eA:12,sB:16*s,eB:12,hd:24})},
 cotovelo:pose({lean:12,hA:30,kA:26,hB:-34,kB:24,sA:96,eA:78,sB:-30,eB:40}),cadeira:pose({lean:4,hA:88,kA:86,hB:80,kB:80,sA:28,eA:56,sB:22,eB:60}),palma:(t)=>pose({v:1,lean:0,hA:6,kA:0,hB:-6,kB:0,sA:36,eA:98+22*Math.sin(t*22),sB:-36,eB:-98-22*Math.sin(t*22)}),abraco:pose({lean:8,hA:12,kA:8,hB:-12,kB:10,sA:88,eA:34,sB:76,eB:40})};
const seq=(t,q)=>{let i=0;while(i<q.length-1&&t>=q[i+1][0])i++;if(i>=q.length-1)return q[q.length-1][1];const a=q[i],b=q[i+1];return mix(a[1],b[1],sm((t-a[0])/(b[0]-a[0])))};
const num=(t,q)=>{let i=0;while(i<q.length-1&&t>=q[i+1][0])i++;if(i>=q.length-1)return q[q.length-1][1];const a=q[i],b=q[i+1],e=(b[2]||sm)((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>L(v,b[1][j],e)):L(a[1],b[1],e)};
const lin=x=>cl(x);
function boneco(k,p,X,Y,s,f=1,o={}){ // X,Y = pé no chão (tela), s = px por metro, f = lado
  k=typeof k=='string'?K[k]:k;const R=Math.PI/180,LT=.47,LS=.47,LA=.31,LF=.30,TR=.56,w=p.v?.2:.05,hw=p.v?.1:.03;
  const at=(b,a,l)=>[b[0]+Math.sin(a*R)*l,b[1]-Math.cos(a*R)*l];let pv=[0,0];const lados=p.v?-1:1; // no frontal o joelho dobra para fora
  const perna=(h,kn,dx)=>{const a=[pv[0]+dx,pv[1]],b=at(a,h,LT),c=at(b,h-kn,LS),d=p.v?[c[0]+Math.sign(dx||1)*.05,c[1]-.02]:at(c,h-kn+80,.15);return[a,b,c,d]};
  const ombro=[pv[0]+Math.sin(p.lean*R)*TR,pv[1]+Math.cos(p.lean*R)*TR],braco=(sa,e,dx)=>{const a=[ombro[0]+dx*Math.cos(p.lean*R),ombro[1]-.05-dx*Math.sin(p.lean*R)],b=at(a,sa+(p.v?0:p.lean*.3),LA),c=at(b,sa+e+(p.v?0:p.lean*.3),LF);return[a,b,c]};
  const pA=perna(p.hA,p.kA,hw),pB=perna(p.hB,p.kB,-hw),bA=braco(p.sA,p.eA,w),bB=braco(p.sB,p.eB,-w),pes=o.cab||[ombro[0]+Math.sin((p.lean+p.hd)*R)*.27,ombro[1]+Math.cos((p.lean+p.hd)*R)*.27];
  const r=p.rot*R,cR=Math.cos(r),sR=Math.sin(r),RT=q=>[q[0]*cR+q[1]*sR,-q[0]*sR+q[1]*cR];
  const all=[...pA,...pB,...bA,...bB,pes].map(RT);let mn=Math.min(...all.map(q=>q[1]))-.07;if(o.solto)mn=-(LT+LS+.02);
  const T=q=>{const a=RT(q);return[X+a[0]*f*s,Y-(a[1]-mn+p.up)*s]};const ol=Math.max(2.2,.034*s)*(o.ol||1);
  g.save();if(o.al!=null)g.globalAlpha*=o.al;g.lineCap='round';g.lineJoin='round';
  const linha=(P,wd,c)=>{g.strokeStyle=c;g.lineWidth=wd;g.beginPath();P.forEach((q,i)=>i?g.lineTo(...T(q)):g.moveTo(...T(q)));g.stroke()};
  const mid=(a,b,u)=>[L(a[0],b[0],u),L(a[1],b[1],u)];
  const dPe=(P)=>{linha(P.slice(0,3),.155*s+2*ol,TINTA);linha([P[2],P[3]],.125*s+2*ol,TINTA);linha([P[1],P[2]],.135*s,co(k.cal?k.s:k.me));linha([P[0],P[1]],.155*s,co(k.cal?k.s:k.p));if(!k.cal){linha([P[1],mid(P[1],P[2],.18)],.135*s,co(k.p));linha([mid(P[1],P[2],.3),P[2]],.135*s,co(k.me))}linha([P[2],P[3]],.115*s,co(k.b));linha([P[0],mid(P[0],P[1],k.cal?.9:.66)],.185*s+(k.cal?0:2*ol),k.cal?co(k.s):TINTA);linha([P[0],mid(P[0],P[1],k.cal?.9:.62)],.185*s,co(k.s))};
  const dBr=(P)=>{const m=k.ml||k.l;linha(P,.115*s+2*ol,TINTA);if(k.l){const c=T(P[2]);g.fillStyle=TINTA;g.beginPath();g.arc(c[0],c[1],.1*s+ol,0,7);g.fill()}linha(P,.115*s,co(m?k.m:k.p));if(!m){linha([P[0],mid(P[0],P[1],.72)],.135*s+1.2*ol,TINTA);linha([P[0],mid(P[0],P[1],.66)],.135*s,co(k.m))}
    const c=T(P[2]);g.fillStyle=co(k.l||k.p);g.beginPath();g.arc(c[0],c[1],(k.l?.1:.066)*s,0,7);g.fill()};
  const lp=o.perto=='B';dBr(lp?bA:bB);dPe(lp?pA:pB);if(!p.v||1)dPe(lp?pB:pA);
  // tronco
  const ws=p.v?.215:.135,wh=p.v?.15:.115,n=[Math.cos(p.lean*R),-Math.sin(p.lean*R)],tq=[[ombro[0]-n[0]*ws,ombro[1]-n[1]*ws],[ombro[0]+n[0]*ws,ombro[1]+n[1]*ws],[pv[0]+n[0]*wh,pv[1]+n[1]*wh-.02],[pv[0]-n[0]*wh,pv[1]-n[1]*wh-.02]];
  linha([ombro,pes],.12*s+2*ol,TINTA);linha([ombro,pes],.12*s,co(k.p));
  const tr=(wd,c)=>{g.beginPath();tq.map(T).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.lineWidth=wd;g.strokeStyle=c;g.stroke();g.fillStyle=c;g.fill()};tr(.1*s+2*ol,TINTA);tr(.1*s,co(k.c));
  if(!LM){g.save();g.beginPath();tq.map(T).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.clip();linha([mid(tq[0],tq[0],0),tq[3]],.13*s,'rgba(0,0,0,.13)');g.restore()}
  if(p.v&&k.n){const c=T([ombro[0]*.45,ombro[1]*.52]);g.save();g.translate(c[0],c[1]);g.rotate(r*f);g.font=`${.3*s}px Anton`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=LM?TINTA:k.nc;g.fillText(k.n,0,0);g.restore()}
  cabeca(k,p,T,pes,s,f,ol,(p.lean+p.hd+p.rot)*R*f,o);dBr(lp?bB:bA);
  g.restore();return{maoA:T(bA[2]),maoB:T(bB[2]),cab:T(pes),peA:T(pA[3]),peB:T(pB[3]),quadril:T(pv)}}
function cabeca(k,p,T,pes,s,f,ol,a,o){const c=T(pes),r=.155*s;g.save();g.translate(c[0],c[1]);g.rotate(a);g.scale(f,1);const E=(x,y,rx,ry,c,st=1)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);if(st){g.lineWidth=2*ol;g.strokeStyle=TINTA;g.stroke()}g.fillStyle=co(c);g.fill()};
  const h=co(k.hc),costas=o.costas;
  if(k.h=='coque'){E(costas||p.v?0:-r*1.02,costas||p.v?-r*1.02:-r*.42,r*.36,r*.33,k.hc)}
  if(k.h=='crespo'){for(let i=0;i<9;i++){const b=-2.9+i*.36;g.beginPath();g.arc(Math.cos(b)*r*.86-r*.08,Math.sin(b)*r*.9-r*.1,r*.46,0,7);g.lineWidth=2*ol;g.strokeStyle=TINTA;g.stroke()}for(let i=0;i<9;i++){const b=-2.9+i*.36;g.beginPath();g.arc(Math.cos(b)*r*.86-r*.08,Math.sin(b)*r*.9-r*.1,r*.46,0,7);g.fillStyle=h;g.fill()}}
  E(0,0,r*.92,r*1.08,k.p);
  g.save();g.beginPath();g.ellipse(0,0,r*.92,r*1.08,0,0,7);g.clip();
  if(costas){g.fillStyle=h;g.fillRect(-2*r,-2*r,4*r,2.5*r)}else{
   if(k.bb){g.fillStyle=co(k.bb);g.beginPath();if(p.v){g.moveTo(-r,r*.05);g.quadraticCurveTo(-r*.6,r*.5,0,r*.42);g.quadraticCurveTo(r*.6,r*.5,r,r*.05)}else{g.moveTo(-r*.35,-r*.1);g.lineTo(-r*.1,r*.35);g.lineTo(r,r*.36)}g.lineTo(r,2*r);g.lineTo(-r,2*r);g.closePath();g.fill()}
   if(k.h!='raspado'){g.fillStyle=h;g.beginPath();if(p.v){g.moveTo(-r*1.1,r*.05);g.quadraticCurveTo(-r*.75,-r*.5,-r*.3,-r*.5);g.quadraticCurveTo(r*.3,-r*.62,r*.72,-r*.42);g.lineTo(r*1.1,r*.05)}else{g.moveTo(-r*1.1,r*.75);g.lineTo(-r*.42,r*.3);g.lineTo(-r*.3,-r*.18);g.quadraticCurveTo(r*.2,-r*.52,r*.95,-r*.5)}g.lineTo(r*1.2,-2*r);g.lineTo(-r*1.2,-2*r);g.closePath();g.fill()}else{g.globalAlpha*=.55;g.fillStyle=h;g.beginPath();g.moveTo(-r,r*.2);g.quadraticCurveTo(0,-r*.75,r,-r*.45);g.lineTo(r,-2*r);g.lineTo(-r,-2*r);g.closePath();g.fill()}}
  g.restore();if(!costas&&!p.v){g.lineWidth=ol*.75;g.strokeStyle=TINTA;g.beginPath();g.ellipse(-r*.34,r*.14,r*.15,r*.21,0,1.2,5.1);g.stroke()}
  if(k.bone){g.fillStyle=co(k.bone);g.strokeStyle=TINTA;g.lineWidth=ol*1.4;g.beginPath();g.moveTo(-r*.98,-r*.3);g.quadraticCurveTo(-r*.9,-r*1.3,0,-r*1.25);g.quadraticCurveTo(r*.9,-r*1.2,r*.95,-r*.42);g.lineTo(r*(p.v?.95:1.5),-r*.3);g.closePath();g.fill();g.stroke()}
  if(k.ocu&&!LM){g.strokeStyle=TINTA;g.lineWidth=ol;const x=p.v?[-.4,.4]:[.45];for(const q of x){g.beginPath();g.ellipse(q*r,0,r*.27,r*.2,0,0,7);g.stroke()}}
  g.restore()}
// jogador no mundo
let LX=470;const jog=(k,p,x,z,f=1,o={})=>({z,x,d(){const a=pr(x,o.y||0,z);if(!a||a[2]>(o.mx||LX))return;const b=pr(x,0,z);if(!o.ns)sombra(x,z,.42);const r=boneco(k,p,a[0],a[1],a[2],f,o);if(o.ref)o.ref(r,a[2]);}});
const bl=(x,y,z,r=0)=>({z,x,d(){sombra(x,z,.17,.3);bola(x,y,z,r)}});
function jogo(els,{t=0,pul=0,bal=0,semgol=0}={}){campo(t,pul);const D=e=>-cs([e.x,0,e.z])[2],G={z:0,x:0,d(){gol(bal)}};const E=[...els,...(semgol?[]:[G])].sort((a,b)=>D(a)-D(b));for(const e of E)e.d()}
// rastro da bola
function rastro(pts,cor='#ffd91e'){if(LM||pts.length<2)return;const S=pts.map(q=>pr(q[0],q[1]+.16,q[2])).filter(Boolean);for(let i=1;i<S.length;i++){g.globalAlpha=.75*i/S.length;g.strokeStyle=cor;g.lineWidth=.2*S[i][2]*i/S.length;g.lineCap='round';g.beginPath();g.moveTo(S[i-1][0],S[i-1][1]);g.lineTo(S[i][0],S[i][1]);g.stroke()}g.globalAlpha=1}
// impacto estilo quadrinho
function impacto(x,y,r,k,c='#ffb51e'){return;/*SEMIMP*/g.save();g.translate(x,y);g.globalAlpha=1-k*k;g.beginPath();const n=11;for(let i=0;i<n*2;i++){const a=i*Math.PI/n+.2,q=r*eo(k*2)*(i%2?.45:1*(.85+rnd(i)*.4));g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.strokeStyle=TINTA;g.lineWidth=7;g.lineJoin='round';g.stroke();g.fill();g.restore()}
// foto -> desenho: linha a lápis, depois cor
const oA=document.createElement('canvas');oA.width=W;oA.height=H;
async function noutro(f){const q=oA.getContext('2d'),v=g;q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);g=q;try{await f()}finally{g=v}return oA}
async function viraDesenho(p,cena,inv=false){if(p<=0&&!inv)return;const X=-160+p*(W+680),borda=(x,seed)=>{g.beginPath();g.moveTo(-10,-10);for(let y=-10;y<=H+30;y+=30)g.lineTo(x+(rnd(y*.37+seed)-.5)*120+60*Math.sin(y*.012+seed),y);g.lineTo(-10,H+30);g.closePath()};
  if(inv){if(p>=1)return;await noutro(cena);g.save();g.beginPath();g.rect(-10,-10,W+20,H+20);if(p>0){for(let y=H+30;y>=-10;y-=30)g.lineTo(X+(rnd(y*.37+5)-.5)*120+60*Math.sin(y*.012+5),y);g.lineTo(-10,-10);g.lineTo(-10,H+30)}g.clip('evenodd');g.drawImage(oA,0,0);g.restore();return}
  if(p>=1){await cena();return}
  LM=true;await noutro(cena);LM=false;g.save();borda(X-40,3);g.clip();g.drawImage(oA,0,0);g.restore();await noutro(cena);g.save();borda(X-380,8);g.clip();g.drawImage(oA,0,0);g.restore();
  lapis(X-20+18*Math.sin(p*90),H*.52+H*.34*Math.sin(p*17)+26*Math.sin(p*71))}
