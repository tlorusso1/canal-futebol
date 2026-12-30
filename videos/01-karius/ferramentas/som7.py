# trilha + efeitos + voz do vídeo inteiro. Efeitos do hook/Parte 1: os mesmos eventos da v4; etapas 3-10: evs.json (cada som nasce de um evento na tela)
import json,subprocess,numpy as np
SR=48000;S='./trabalho/';W_=json.load(open('./trabalho/um/warp.json'));D=W_['D'];mp=lambda t:float(np.interp(t,[a for a,b in W_['P']],[b for a,b in W_['P']]));N=int(D*SR);C={}
def rd(p,ch):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').reshape(-1,ch).copy()
def som(f):
    if f not in C:
        x=rd(f'{S}sx/{f}.mp3' if f.isdigit() else f'{S}hook/sfx/{f}.wav',2);e=np.abs(x).max(1);k=np.argmax(e>e.max()*.04);x=x[max(0,k-240):];C[f]=x/np.abs(x).max()
    return C[f]
fx=np.zeros((N,2),'f4')
FORA=('boom','impact','riser','whoosh','tick_mechanical');FN={'1530','363','1438','1430','1489','1490','1492','494'}  # pancadas, estouros e cliques duros saem
def poe(t,f,db,dur,off,fi,fo):
    global Q
    if f.startswith(FORA) or f in FN:return
    if not f.startswith('tick_ui'):db-=7
    x=som(f)[int(off*SR):];x=x[:int(dur*SR)] if dur else x[:int(3*SR)];x=x.copy();n=len(x);a=min(n,int(fi*SR));b=min(n,int(fo*SR));x[:a]*=np.linspace(0,1,a)[:,None];x[n-b:]*=np.linspace(1,0,b)[:,None]
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*10**(db/20);Q+=1
Q=0;pt=lambda t,d:(mp(t),max(.15,mp(t+d)-mp(t)) if d and d>1 else d)
for t,f,db,dur,off,fi,fo in json.load(open(S+'hv5/evs_hook.json')):
    if t<3.9:continue
    a,b=pt(t,dur);poe(a,f,db,b,off,fi,fo)
for t,f,db,dur,off in json.load(open(S+'hv5/evs.json')):
    a,b=pt(t,dur);poe(a,f,db,b,off,.25 if f in('2110','2111','wind_winter-open-space_a','2996','2084') else .004,max(.12,(b or 1)*.3))
for t,f,db,dur,off,fi,fo in json.load(open(S+'hv5/evs_abre7.json')):poe(t,f,db,dur,off,fi,fo)
v=rd(S+'um/final.wav',1);v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N];v/=np.sqrt((v[np.abs(v)>.02]**2).mean())/.125
FW='sn/fut-musica-01-the-final-whistle.mp3'
# (arquivo, início no vídeo, fim, ponto da música, dB)
P=[[f,mp(a),D if b>=635 else mp(b),o,db] for f,a,b,o,db in json.load(open(S+'hv5/trilha7.json'))]
bed=np.zeros((N,2),'f4')
for f,a,b,o,db in P:
    m=rd(S+f,2);m/=np.sqrt((m**2).mean())/.125;L=int((b-a)*SR);x=m[int(o*SR):int(o*SR)+L];assert len(x)>=L-SR,(f,len(x)/SR,b-a);n=len(x);x=x.copy();fi=int(1.2*SR);x[:fi]*=np.sin(np.linspace(0,np.pi/2,fi))[:,None];x[n-fi:]*=np.cos(np.linspace(0,np.pi/2,fi))[:,None];i=int(a*SR);x=x[:N-i];bed[i:i+len(x)]+=x*10**(db/20)
f=np.ones(N)
for a,b,q in json.load(open(S+'hv5/silencios7.json')):f[int(mp(a)*SR):int(mp(b)*SR)]*=q
i=int((D-3)*SR);f[i:]*=np.linspace(1,0,N-i);kz=int(.12*SR);cs=np.cumsum(np.pad(f,(kz//2+1,kz-kz//2),'edge'));f=((cs[kz:]-cs[:-kz])/kz)[:N]
av=np.abs(v[:,0]);w=9600;cs=np.cumsum(np.pad(av,(w//2+1,w-w//2)));e=((cs[w:]-cs[:-w])/w)[:N];g=np.clip(e/.05,0,1)[:,None]
y=(v+bed*f[:,None]*(1-.45*g)+fx*(1-.3*g)).astype('f4');del bed,fx
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),S+'hv5/mix7.wav'],input=y.tobytes(),check=True);print(Q,'efeitos')
