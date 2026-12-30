"""Mistura voz + música + efeitos e junta com a imagem. Uso: python3 som.py PASTA_DO_VIDEO
trilha.json: [["musica/arquivo.mp3", início, fim, ponto da música, dB], ...] (dB perto de -15; fim null = até o final)
Os efeitos vêm das cenas (saida/sons.json, criado pelo render) e ficam em sons/. Cada um precisa de um motivo na tela.
Precisa de numpy. Cria saida/video-final.mp4."""
import sys,json,subprocess,os,numpy as np
P=sys.argv[1]+'/';SR=48000
def ler(p,ch=2):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').reshape(-1,ch).copy()
D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',P+'saida/mudo.mp4'],capture_output=True,text=True,check=True).stdout);N=int(D*SR)
def rms(x,p=.02):y=x[np.abs(x)>p];return float(np.sqrt((y**2).mean())) if len(y) else 1.
def rampa(x,a,b):
    a=min(len(x),int(a*SR));b=min(len(x),int(b*SR));x[:a]*=np.linspace(0,1,a)[:,None]
    if b:x[-b:]*=np.linspace(1,0,b)[:,None]
    return x
v=ler(P+'narracao.wav',1)[:N];v=np.pad(v,((0,N-len(v)),(0,0)))*.125/rms(v)
bed=np.zeros((N,2),'f4');fx=np.zeros((N,2),'f4')
for f,a,b,o,db in (json.load(open(P+'trilha.json')) if os.path.exists(P+'trilha.json') else []):
    b=D if b is None else min(b,D);x=ler(P+f);x*=.125/rms(x);x=x[int(o*SR):int((o+b-a)*SR)]
    if len(x)<(b-a-.5)*SR:print(f'AVISO: {f} acaba antes do fim pedido, sobra silêncio em {a+len(x)/SR:.1f}s')
    i=int(a*SR);x=rampa(x,1.2,2.5)[:N-i];bed[i:i+len(x)]+=x*10**(db/20)
S=json.load(open(P+'saida/sons.json'))
for s in S:
    t,f,db,du=(s+[None,None])[:4];x=ler(P+'sons/'+f);x/=max(1e-6,np.abs(x).max());x=x[:int((du or 3)*SR)];i=int(max(0,t)*SR);x=rampa(x,.004,min(.3,len(x)/SR*.3))[:max(0,N-i)];fx[i:i+len(x)]+=x*10**((db if db is not None else -22)/20)
w=9600;c=np.cumsum(np.pad(np.abs(v[:,0]),(w//2+1,w-w//2)));e=((c[w:]-c[:-w])/w)[:N];g=np.clip(e/.05,0,1)[:,None]  # música e efeitos abaixam quando há voz
y=(v+bed*(1-.45*g)+fx*(1-.3*g)).astype('f4')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar',str(SR),P+'saida/mix.wav'],input=y.tobytes(),check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',P+'saida/mudo.mp4','-i',P+'saida/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',P+'saida/video-final.mp4'],check=True)
print('pronto:',P+'saida/video-final.mp4,',len(S),'efeitos')
