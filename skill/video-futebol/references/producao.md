# Produção: imagens, cenas e montagem

## Mistura de imagens
A maior parte é material real: foto, print de jornal, trecho curto de TV. O desenho mostra a jogada, que não pode vir da transmissão. Só animação foi rejeitado.

- **De foto para desenho:** a foto aparece com "REAL PHOTO", o lápis passa e vira desenho com "DRAWING". Quem vê precisa perceber a mudança.
- **Jornal:** manchete inteira → zoom na frase → marca-texto acompanhando a fala.
- **Foto parada:** aproximar devagar até o detalhe que importa. Nada de tremer.
- **Quadro com pinos:** só fotos reais das pessoas, com nome embaixo.
- **Mensagens:** balões de celular que chegam na hora da fala. Foi o efeito mais elogiado.
- **Nome ou número:** aparece no momento da palavra, com crescimento de 5%, sem pular na tela.
- **Recorte de pessoa:** corpo com braços e mãos inteiros. Conferir ampliado sobre fundo magenta; se cortou um braço, refazer.
- Cena de 1,5 a 5 s. Acima de 8 s, só se algo muda dentro dela.
- A imagem mostra o que está sendo dito naquele segundo. Times, cores, placar e estádio certos.

## Planejar as cenas
Tabela: frase da fala → o que aparece → fonte da imagem → som (se houver) → o que muda. Marcar o que falta achar. Não começar a renderizar com buraco.

## Escrever `cenas.js`
Cada cena nasce presa a uma frase da narração. Trocou a voz, roda `alinhar.py` de novo e as cenas se ajustam.

```js
cena('and you remember the name', async (t,k,D,e)=>{
  await foto('goleiro.jpg',[.5,.4,.9],[.5,.35,.6],sm(k));   // centro x, centro y, largura do recorte (frações): de → até
  faixaTxt('KARIUS','LIVERPOOL GOALKEEPER',t,e('Karius'),W/2,700,260);
  tag('PHOTO: AUTHOR, CC BY-SA 4.0');
}, [[0,'torcida.mp3',-22,2.5]]);                             // segundo dentro da cena, arquivo em sons/, dB, duração
```

`t` segundos na cena, `k` de 0 a 1, `D` duração, `e('frase')` quando outra frase é dita. As cenas vão na ordem da fala; frase que não existe na narração dá erro.

| Função | Para quê |
|---|---|
| `foto(arq,de,até,k,filtro)` | foto com aproximação |
| `vid('nome',t,zoom)` | clipe em quadros `m/nome_001.jpg`…; declarar antes `VN.nome=60` |
| `pag(img,cx,cy,zoom,giro,()=>marca(x,y,w,h,k))` | print de jornal com marca-texto, em pixels do print |
| `caneta(x,y,rx,ry,k)` | círculo de caneta |
| `quadro_(zoom)`, `polaroid(img,x,y,larg,giro,legenda)`, `luz()` | quadro com pinos (fotos em 16:9) |
| `balao(texto,x,y,tam,direita,(t-t0)/.25)` | mensagem de celular |
| `faixaTxt`, `txt`, `tarja`, `placar(['LIVERPOOL','#cf202c'],1,1,['REAL MADRID','#f7f5ee'],t)` | nome, texto, placar |
| `tag(texto,emCima)`, `selo(texto,cor)` | crédito e etiqueta |
| `viraDesenho(p,()=>{câmera;jogada})` | foto vira desenho, `p` de 0 a 1 |
| `escuro(0 a 1)` | escurecer o fundo |

Extrair um clipe: `ffmpeg -ss 12 -t 2 -i fonte.mp4 -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" m/nome_%03d.jpg`

## Desenhar uma jogada
`jogadas.js` tem jogadas prontas da final de 2018: `jErro1`, `jMane`, `jBic` (bicicleta), `chuteLonge`, `jEsc` (escanteio), cada uma com câmeras (`camE1a`, `camL2`…). Servem de modelo.

O campo é em metros: `x` lateral (gol em 0), `y` altura, `z` distância da linha do gol.

```js
K.novo={...K.liv,n:'7'};                                         // uniforme, número, cabelo: ver K em desenho.js
const jNova=t=>jogo([ jog('novo',PO.correr(t*9),num(t,[[0,4],[2,1]]),12,-1),
                      jog('karius',PO.espera,0,1,1), bl(num(t,[[0,3.6],[2,.4]]),0,11.6) ],{t});
cena('He ran through',async(t)=>{cam([-6,2,17],[0,1,6],1.6);jNova(t);tag('RECONSTRUCTION (DRAWING)',1)});
```

Poses em `PO`: correr, chutar, armar, espera, mergulho, umaMao, ajoelha, maosRosto, festa, reclama e outras. Bonecos sem rosto. Reconstruir pela descrição das fontes, sem traçar a transmissão. Se a posição exata não é conhecida, a etiqueta de reconstrução basta; não afirmar o detalhe na fala.

## Renderizar e conferir
1. `render.js lista`: tempos e cenas longas demais.
2. `render.js foto` em cada cena, no começo e perto do fim. **Olhar.**
3. Abertura primeiro. Só seguir depois do ok da pessoa.
4. `render.js video`: em partes de 10 s, retoma de onde parou. Mudou uma cena? Apagar só as partes dela em `saida/partes`.
5. `som.py`, depois `conferir.py`, e olhar todas as folhas.
6. Conferir: ninguém com braço cortado, nenhum texto fora da tela, créditos legíveis, foto certa para o nome dito, som com motivo.

Vídeo longo demora. Rodar em segundo plano e mandar a versão 720p (`video .6667`, com `saida/partes` vazia) para ver no celular. A final é 1080p.
