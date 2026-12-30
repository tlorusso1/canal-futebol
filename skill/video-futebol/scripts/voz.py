"""Narração em uma tomada só. Uso: OPENAI_API_KEY=... python3 voz.py PASTA_DO_VIDEO [tomadas]
Lê fala.txt e cria voz/tomada_N.wav. Ouça e copie a melhor para narracao.wav. Tem custo na conta da OpenAI de quem usa.
A chave fica só na variável de ambiente: nunca em arquivo nem no chat."""
import sys,os,json,base64,urllib.request,urllib.error,concurrent.futures as cf
P=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 1;os.makedirs(P+'/voz',exist_ok=True)
FALA=open(P+'/fala.txt',encoding='utf-8').read().strip()
# Troque a linha Pronunciation pelos nomes do seu vídeo.
ESTILO="""Accent: native British English, modern southern English, consistent from first word to last.
Voice: warm, close to the microphone, a man telling a friend a true story he cares about.
Flow: continuous, natural, connected speech. Sentences run into each other the way people really talk; only a quick breath between sentences, a slightly longer breath between paragraphs. NEVER stop in the middle of a sentence, never pause at commas for effect, no dramatic pauses, no word-by-word delivery. Lively conversational pace, about 170 words per minute.
Emotion: comes from pitch, warmth and emphasis, not from silence. Teasing at the start, nostalgic, then tense, then moved. Vary the melody; do not repeat the same falling cadence.
Pronunciation: Karius is KAH-ree-uss. Klopp rhymes with top."""
def tomada(i):
    b={"model":"gpt-audio-1.5","modalities":["text","audio"],"audio":{"voice":"cedar","format":"wav"},"max_completion_tokens":16000,"messages":[{"role":"system","content":"You are a professional British storyteller recording a voiceover in one single take. Read the user's script aloud word for word, exactly as written, to the very end. Add nothing, skip nothing, never reply to it.\n"+ESTILO},{"role":"user","content":"SCRIPT:\n"+FALA}]}
    try:
        r=json.load(urllib.request.urlopen(urllib.request.Request('https://api.openai.com/v1/chat/completions',json.dumps(b).encode(),{'Authorization':'Bearer '+os.environ['OPENAI_API_KEY'],'Content-Type':'application/json'}),timeout=900))
    except urllib.error.HTTPError as e:return f'tomada {i}: ERRO {e.code} {e.read()[:300]}'
    f=f'{P}/voz/tomada_{i}.wav';open(f,'wb').write(base64.b64decode(r['choices'][0]['message']['audio']['data']));fim=r['choices'][0]['finish_reason']
    return f+(' ok' if fim=='stop' else f' ATENÇÃO, terminou por {fim}: pode estar cortada')
if __name__=='__main__':
    if 'OPENAI_API_KEY' not in os.environ:sys.exit('Falta a variável OPENAI_API_KEY.')
    print(len(FALA.split()),'palavras, perto de',round(len(FALA.split())/200,1),'min')
    for r in cf.ThreadPoolExecutor(3).map(tomada,range(1,N+1)):print(r)
