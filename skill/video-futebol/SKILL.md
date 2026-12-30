---
name: video-futebol
description: Cria vídeos longos (8 a 10 min) e Shorts de histórias reais de futebol para o YouTube, em inglês britânico, da ideia ao pacote de publicação. Usar para escolher tema, pesquisar fatos com fonte, escrever ou revisar roteiro, fazer título, capa, descrição e tags, gerar narração, montar e renderizar o vídeo com fotos reais e jogadas desenhadas, pôr música e efeitos e conferir antes de postar. Também para revisar um vídeo do canal que ficou fraco, lento ou exagerado.
---

# Vídeo de futebol: da ideia ao pacote de publicação

O canal conta histórias reais de futebol para o torcedor, em inglês britânico. A conversa com a pessoa é em português, simples e curta: ela costuma usar o celular.

Exemplo completo e aprovado: `videos/01-karius/` no repositório (roteiro, fatos, capa, publicação). Leia o roteiro dele antes de escrever o primeiro.

## Como trabalhar

Uma etapa por vez. Nas etapas marcadas com **[ok]**, mostre o resultado e espere a pessoa aprovar antes de seguir.

| # | Etapa | Ler | Entrega |
|---|---|---|---|
| 1 | Ideias **[ok]** | `references/roteiro.md` §1 | 5 ideias: acusado, antagonista, pergunta, times |
| 2 | Fatos | `references/fatos-e-direitos.md` | `fatos-e-fontes.md`, toda afirmação com link lido |
| 3 | Título e capa **[ok]** | `references/titulo-e-capa.md` | 5 títulos e o conceito da capa |
| 4 | Roteiro em português **[ok]** | `references/roteiro.md` | história inteira, com o final decidido |
| 5 | Fala em inglês **[ok]** | `references/roteiro.md` §6 | `fala.txt`, só o texto falado |
| 6 | Voz | `references/voz-e-som.md` | `narracao.wav`, uma tomada só |
| 7 | Imagens e cenas | `references/producao.md` | fotos, jornais, clipes, `cenas.js` |
| 8 | Abertura pronta **[ok]** | `references/producao.md` | os primeiros 60 a 90 s renderizados |
| 9 | Vídeo inteiro **[ok]** | `references/producao.md` | `video-final.mp4` conferido |
| 10 | Publicação | `references/publicacao.md` | título, descrição, tags, capa, legenda |

Antes de qualquer etapa, leia `references/aprendizados.md`: é o que já foi aprovado e o que já foi rejeitado neste canal.

Mudou o roteiro depois de aprovado? Avise antes e mostre o que muda. Mexer no texto sem avisar já deu problema.

## O que cada ambiente consegue fazer

- **Chat do Claude (inclusive grátis):** etapas 1 a 5 e 10.
- **Claude Code ou computador com Node, Playwright, ffmpeg e Python (numpy):** todas. A voz (etapa 6) precisa de uma chave própria da OpenAI e tem custo.

Se o ambiente não tem as ferramentas, diga isso logo e entregue o que dá: roteiro, lista de cenas e lista de imagens. Não finja que gerou vídeo ou áudio.

## Regras que não mudam

1. Não inventar fato, número, fala ou fonte. Sem fonte lida, sai do roteiro.
2. Não acusar pessoa real de intenção ou culpa sem prova. Separar provado, dito por alguém e possível.
3. Não usar gols nem lances da transmissão: a jogada é desenhada e leva "Reconstruction (drawing)".
4. Não clonar nem imitar a voz de pessoa real. Não alterar rosto, corpo ou ação de pessoa real em foto.
5. Não publicar, enviar ou gastar crédito sem um "sim" claro. Dizer o custo antes.
6. Chave de acesso nunca vai no chat nem em arquivo. O repositório é público.
7. Não dizer que está pronto sem ter olhado os quadros, medido o som e conferido a fala. O que não foi conferido, dizer.

## Montar o vídeo (Claude Code)

```bash
cp -r skill/video-futebol/motor trabalho/02-tema          # pasta "trabalho/" não vai para o GitHub
# em trabalho/02-tema: fala.txt, fotos em m/, sons em sons/, músicas em musica/, trilha.json
python3 skill/video-futebol/scripts/voz.py trabalho/02-tema 3      # tem custo; ouvir e copiar a melhor para narracao.wav
python3 skill/video-futebol/scripts/alinhar.py trabalho/02-tema    # tempo das palavras, erros de leitura e legenda
node skill/video-futebol/scripts/render.js trabalho/02-tema lista
node skill/video-futebol/scripts/render.js trabalho/02-tema foto 3.2 /tmp/quadro.jpg
node skill/video-futebol/scripts/render.js trabalho/02-tema video
python3 skill/video-futebol/scripts/som.py trabalho/02-tema
python3 skill/video-futebol/scripts/conferir.py trabalho/02-tema
```

`motor/cenas.js` já vem com seis cenas de exemplo que funcionam.
