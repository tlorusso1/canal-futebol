"""Confere o vídeo pronto. Uso: python3 conferir.py PASTA_DO_VIDEO
Mede duração, volume, tela preta e imagem congelada, e monta saida/folha-N.jpg (um quadro a cada 4 s) para olhar."""
import sys,subprocess,re,json
P=sys.argv[1]+'/saida/';V=P+'video-final.mp4'
def r(*a):return subprocess.run(a,capture_output=True,text=True).stderr
i=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration:stream=codec_type,width,height','-of','json',V],capture_output=True,text=True,check=True).stdout)
s=i['streams'];d=float(i['format']['duration']);print('duração',round(d,1),'s |',[(x.get('width'),x.get('height')) for x in s if x['codec_type']=='video'][0],'| tem áudio:',any(x['codec_type']=='audio' for x in s))
e=r('ffmpeg','-hide_banner','-i',V,'-af','ebur128=peak=true','-vf','blackdetect=d=0.2,freezedetect=n=-60dB:d=1.5','-f','null','-')
l=re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1];p=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1]
print('volume',l,'LUFS (alvo -14, aceitável -13 a -16) | pico',p,'dBFS (no máximo -1)')
print('tela preta:',re.findall(r'black_start:([\d.]+)',e) or 'nenhuma','| congelada:',re.findall(r'freeze_start: ([\d.]+)',e) or 'nenhuma')
subprocess.run(['ffmpeg','-v','error','-y','-i',V,'-vf','fps=1/4,scale=384:-1,tile=5x6',P+'folha-%d.jpg'],check=True)
print('Agora OLHE cada folha e ouça o vídeo inteiro. Os números acima não substituem isso.')
