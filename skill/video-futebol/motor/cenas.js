// EXEMPLO: seis cenas que mostram os recursos do canal. Apague e escreva as do seu vídeo.
// Troque os desenhos de exemplo por fotos, jornais e clipes reais sempre que der.
const FOTO_EX='PHOTO: OLGA SHCHERBYTSKA, CC BY-SA 4.0';
// 1. abertura: foto real com zoom lento e mensagens chegando na hora da fala
cena('You lost',async(t,k,D,e)=>{await foto('exemplo-estadio.jpg',[.5,.5,.95],[.5,.52,.8],sm(k),'brightness(.55)');
  balao('You lost.',980,330,92,false,(t-.05)/.25);balao('Get over it.',980,500,92,false,(t-e('Get over'))/.25);balao('Stop making excuses.',980,670,92,false,(t-e('Stop making'))/.25);tag(FOTO_EX)});
// 2. foto real em movimento
cena('If you support Liverpool',async(t,k)=>{await foto('exemplo-estadio.jpg',[.35,.55,.8],[.5,.5,.55],sm(k));tag(FOTO_EX)});
// 3. a foto vira desenho e a jogada acontece
cena('You remember where you were',async(t,k)=>{await foto('exemplo-estadio.jpg',[.5,.5,.6],[.5,.5,.6],0);const p=cl((t-.3)/.9);await viraDesenho(p,()=>{camE1b(.5*k);jErro1(1.2+t)});selo(p<.5?'REAL PHOTO':'DRAWING',p<.5?'#c2141f':'#ffd91e');if(p>=1)tag('RECONSTRUCTION (DRAWING)',1)});
// 4. nome em destaque, sem saltar na tela
cena('and you remember the name',async(t,k,D,e)=>{camE1a(k);jErro1(.6+t*.5);escuro(.45);faixaTxt('KARIUS','LIVERPOOL GOALKEEPER',t,e('Karius'),W/2,560,300)});
// 5. quadro com pinos: aqui as fotos precisam ser reais
cena('That night',async(t,k)=>{const im=await img('exemplo-estadio.jpg');quadro_(1.02+.06*k);[[520,430,-.05,'REAL PHOTO 1'],[1330,400,.04,'REAL PHOTO 2'],[930,760,.02,'REAL PHOTO 3']].forEach(([x,y,r,l])=>polaroid(im,x,y,520,r,l));luz();tag(FOTO_EX)});
// 6. página com marca-texto (coloque um print real em m/ e use pag + marca)
cena('Two mistakes',async(t,k)=>{pag(papel,960,540,1.05+.08*k,-.015,()=>{g.fillStyle='#17130f';g.font='120px Anton';g.textAlign='left';g.textBaseline='alphabetic';g.fillText('YOUR REAL ARTICLE GOES HERE',260,520);marca(255,410,1400,130,cl((t-.3)/.7),'rgba(255,217,20,.72)')});tag('SOURCE: NEWSPAPER, DATE')});
