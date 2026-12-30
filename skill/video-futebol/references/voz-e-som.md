# Voz, música e efeitos

## Voz
- Voz sintética "cedar", modelo `gpt-audio-1.5` da OpenAI, com a direção que está em `scripts/voz.py`. Foi a escolhida depois de testar várias.
- **Gravar o roteiro inteiro em uma tomada só.** Gerar frase por frase e emendar deixou pausas duras e tom diferente.
- Fazer de 3 a 5 tomadas, ouvir e escolher. Avisar o custo antes.
- Pôr a pronúncia dos nomes na direção.
- `alinhar.py` mostra o que a voz leu diferente do texto. Ouvir cada ponto. Número por extenso é diferença normal.
- Se só uma frase saiu errada, regravar o parágrafo inteiro com a mesma voz e trocar entre dois silêncios.
- Pausas: até 0,26 s dentro da frase, 0,42 s entre frases e 0,62 s entre parágrafos. Mais que isso soou travado.
- Sem ferramenta de voz, a pessoa pode gerar em outro serviço com o `fala.txt` e enviar o áudio.

## Música
Instrumental, tensão baixa, espaço para a voz. Entra de 15 a 18 dB abaixo da fala.

Trocar de faixa quando a história muda de fase, não por tempo. Deixar um instante de silêncio antes da revelação mais importante.

`musica/fut-musica-01-the-final-whistle.mp3` é a primeira faixa do canal. Ela cresce, pausa e volta forte aos 71 s.

Prompts para o Suno (instrumental, sem citar artista nem filme). Excluir sempre: `vocals, choir, lyrics, spoken word, dubstep, EDM drop, trap hi-hats, happy, cheesy`. Conferir no Suno se o plano usado permite uso comercial.

1. **Tensão que cresce:** Cinematic documentary tension underscore, instrumental, 95 BPM, D minor. Starts almost silent: low sub drone, soft ticking clock, muted heartbeat kick. Pulsing low strings ostinato enters at 15 seconds, tension rises every 20 seconds, distant brass swells, big impact and sudden silence near the end. Dark, restrained, modern, lots of space in the midrange for a voiceover.
2. **Contexto, nostalgia:** Nostalgic cinematic underscore, instrumental, 80 BPM, F major turning to D minor. Warm felt piano, soft tape hiss, gentle cello, quiet stadium-like reverb. Hopeful and bittersweet, slowly builds with soft strings and light toms, then the last 20 seconds turn darker and unresolved. Space for a voiceover.
3. **Jogo, pressão:** Urgent sports documentary tension, instrumental, 120 BPM, E minor. Driving muted low strings, tight taiko and tom pulse, ticking percussion, short brass stabs, no melody. Relentless pressure, rises in waves, two short stops with silence before the hit. Tight mix, midrange clear for a voiceover.
4. **Culpa, solidão:** Lonely minimal underscore, instrumental, 65 BPM, B minor. Sparse felt piano notes with long reverb, solo cello, cold ambient pad, distant low drone. Sad, guilty, intimate, never melodramatic. Barely moves, a small swell in the middle, ends on one unresolved note. Space for a voiceover.
5. **Investigação:** Investigative true-crime documentary underscore, instrumental, 100 BPM, C minor. Plucked muted strings, ticking clock rhythm, deep sub pulse, subtle analog synth arpeggio, eerie piano accents. Curious and suspicious, a new layer every 16 bars, ends on a cliffhanger rise and a hard cut. Space for a voiceover.
6. **Dúvida, dois lados:** Dark cat-and-mouse tension underscore, instrumental, 90 BPM, G minor. Upright bass groove, brushed snare, low pizzicato strings, sly bass clarinet, tense tremolo violins far behind. Provocative, sneaky, slightly ironic, never comic. Steady level, space for a voiceover.
7. **Redenção:** Epic redemption sports trailer music, instrumental, 110 BPM, starts in D minor and ends in D major. Quiet tense pulse for 30 seconds, long riser, one full second of silence, then huge release: soaring strings, warm brass, big drums, emotional and triumphant. Ends with a soft piano echo.
8. **Final reflexivo:** Reflective emotional ending underscore, instrumental, 75 BPM, D minor resolving to F major. Solo piano, warm strings, slow heartbeat pulse, dignified and thoughtful. Builds gently to one emotional peak, then falls to a single piano note with long reverb and an open ending. Space for a voiceover.

## Efeitos
- Sempre som **gravado**, nunca sintetizado.
- **Cada som precisa de algo na tela que o produza.** Sem evento, sem som.
- Telefone só toca se o telefone aparece. Tocar fora de hora foi o último erro corrigido no Karius.
- Bons: torcida, bola, rede, apito, papel, obturador em foto, mensagem chegando, vento de estádio vazio.
- Fora: pancada grave, "whoosh" em corte, subida artificial, estouro, clique em toda palavra.
- De 12 a 20 dB abaixo da voz. Na dúvida, tirar.

## Fechamento
Volume perto de −14 LUFS e pico de no máximo −1 dBFS. `som.py` faz e `conferir.py` mede. Depois, alguém ouve o vídeo inteiro.
