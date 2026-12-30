"""Tempo de cada palavra + conferência da voz + legenda. Uso: python3 alinhar.py PASTA_DO_VIDEO
Precisa de fala.txt e narracao.wav. Cria tempos.js e legenda.srt e mostra o que a voz leu diferente do texto.
Usa transcricao.json se já existir; senão, chama a transcrição da OpenAI (OPENAI_API_KEY, tem custo pequeno)."""
import sys,os,json,re,difflib,subprocess,unicodedata
P=sys.argv[1]+'/'
def nz(s):return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def toks(s):return [nz(z) for z in re.split(r'[\s\-—]+',s) if nz(z)]
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',P+'narracao.wav'],capture_output=True,text=True,check=True).stdout)
if not os.path.exists(P+'transcricao.json'):
    subprocess.run(['ffmpeg','-v','error','-y','-i',P+'narracao.wav','-ac','1','-b:a','64k',P+'narracao_leve.mp3'],check=True)
    r=subprocess.run(['curl','-sS','--fail-with-body','-m','600','https://api.openai.com/v1/audio/transcriptions','-H','@-','-F','file=@'+P+'narracao_leve.mp3','-F','model=whisper-1','-F','language=en','-F','response_format=verbose_json','-F','timestamp_granularities[]=word'],input='Authorization: Bearer '+os.environ.get('OPENAI_API_KEY',''),capture_output=True,text=True)
    if r.returncode:sys.exit('Transcrição falhou: '+(r.stdout or r.stderr)[:400])
    open(P+'transcricao.json','w').write(r.stdout)
txt=open(P+'fala.txt',encoding='utf-8').read().strip()
A=[];W=[]  # tokens e palavras originais (com o primeiro token de cada uma)
for p in txt.split('\n\n'):
    for s in p.split():
        t=toks(s)
        if t:W.append([s,len(A),False]);A+=t
        elif W:W[-1][0]+=' '+s
    if W:W[-1][2]=True
B=[];T=[]
for q in json.load(open(P+'transcricao.json'))['words']:
    ts=toks(q['word'])
    for j,z in enumerate(ts):B.append(z);T.append(q['start']+(q['end']-q['start'])*j/len(ts))
sm=difflib.SequenceMatcher(None,A,B,autojunk=False);t=[None]*len(A)
for m in sm.get_matching_blocks():
    for j in range(m.size):t[m.a+j]=T[m.b+j]
k=[i for i,v in enumerate(t) if v is not None]
if len(k)<.8*len(A):sys.exit(f'Só {len(k)} de {len(A)} palavras bateram: a narração não é deste texto ou está incompleta.')
for i in range(len(A)):
    if t[i] is None:
        a=max([x for x in k if x<i],default=None);b=min([x for x in k if x>i],default=None)
        t[i]=t[b] if a is None else (min(dur,t[a]+.3*(i-a)) if b is None else t[a]+(t[b]-t[a])*(i-a)/(b-a))
d=dur+1.5;open(P+'tempos.js','w').write('const TEMPOS='+json.dumps({'w':[[a,round(v,3)] for a,v in zip(A,t)],'d':round(d,2)})+';\n')
print('Lido diferente do texto (ouça estes pontos; número por extenso é normal):')
for q,a,b,c,e in sm.get_opcodes():
    if q!='equal':print(f"  {t[min(a,len(t)-1)]:.1f}s  texto: {' '.join(A[a:b]) or '-'}  | voz: {' '.join(B[c:e]) or '-'}")
def h(s):s=max(0,s);return f'{int(s//3600):02}:{int(s%3600//60):02}:{int(s%60):02},{int(s*1000%1000):03}'
L=[];cur=[]
for i,(s,j,f) in enumerate(W):
    cur.append((s,t[j]));n=len(' '.join(x for x,_ in cur))
    prox=len(W[i+1][0]) if i+1<len(W) else 0
    if f or re.search(r'[.?!]["”’]?$',s) or n+1+prox>78 or (n>45 and s[-1] in ',;:'):L.append(cur);cur=[]
if cur:L.append(cur)
with open(P+'legenda.srt','w',encoding='utf-8') as o:
    for i,c in enumerate(L):
        fim=L[i+1][0][1]-.04 if i+1<len(L) else dur;fim=min(fim,c[-1][1]+1.6);s=' '.join(x for x,_ in c)
        if len(s)>42:
            m=min((q for q,ch in enumerate(s) if ch==' '),key=lambda q:abs(q-len(s)/2));s=s[:m]+'\n'+s[m+1:]
        o.write(f'{i+1}\n{h(c[0][1])} --> {h(max(fim,c[0][1]+.3))}\n{s}\n\n')
print(f'{len(A)} palavras, {dur:.1f} s de voz, vídeo de {d:.1f} s, {len(L)} legendas')
