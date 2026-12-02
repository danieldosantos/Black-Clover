"""Anúncios narrados, sem música; edge-tts é usado apenas para texto público."""
from pathlib import Path
import asyncio, json, subprocess, sys, zipfile, concurrent.futures
from PIL import Image,ImageOps,ImageDraw,ImageFont
import edge_tts
sys.path.insert(0,str(Path(__file__).parent))
from build_recruitment_videos import videos,AS,FONT,REG
OUT=AS/'recrutamento-tiktok-narrado';OUT.mkdir(exist_ok=True)
SCRIPTS=[
['Seu grimório está esperando. E a próxima história pode ser sua.',
 'Crie seu personagem, escolha sua magia e escreva sua própria história.',
 'Aprenda técnicas e descubra seu papel em uma equipe de magos.',
 'Encare missões e masmorras, em batalhas por turnos no WhatsApp.',
 'Quer jogar Black Clover RPG? Comente grimório e peça o convite.'],
['Você chegaria ao tesouro? Nesta masmorra, sua equipe encara três salas.',
 'Na primeira sala, vença a onda de inimigos e prepare o avanço.',
 'Na segunda, cuide dos recursos. Sua mana não volta entre salas.',
 'Na última, derrote a onda e o chefe para revelar o tesouro.',
 'Quem você levaria? Comente masmorra e peça o convite para jogar.'],
['Na batalha, você prefere causar dano ou salvar a sua equipe?',
 'Em Black Clover RPG, posição e alcance mudam a próxima jogada.',
 'Proteja aliados, controle ameaças ou abra caminho com sua mobilidade.',
 'Escolha sua especialização e aprenda técnicas nos marcos de evolução.',
 'Qual é o seu estilo? Comente magia e peça o convite.'],
['Toda grande história tem companheiros. O seu próximo grupo pode estar aqui.',
 'Crie vínculos e viva cenas que vão além das batalhas.',
 'Forme uma equipe, escolha uma missão e combine a próxima jogada.',
 'Treine, evolua e conquiste seu lugar em um esquadrão de magos.',
 'Venha viver essa história. Comente esquadrão e peça o convite.'],
['Você gosta de Black Clover? Que tal viver sua própria aventura?',
 'Aqui, você joga pelo WhatsApp, com personagens e magias por comandos.',
 'Encare missões, explore masmorras e participe de duelos consentidos.',
 'Treine atributos, aprenda técnicas e equipe itens para o próximo desafio.',
 'Aceita a convocação? Comente Clover e peça o convite para jogar.']]
def duration(path):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(path)]))
async def voices():
 sem=asyncio.Semaphore(2)
 async def one(v,i,text):
  p=OUT/f'{v:02d}-voz-{i+1}.mp3'
  if p.exists() and p.stat().st_size>1000:return
  async with sem:
   for attempt in range(3):
    try:
     await edge_tts.Communicate(text,'pt-BR-AntonioNeural',rate='+2%',pitch='-2Hz').save(str(p));break
    except Exception:
     if attempt==2:raise
     await asyncio.sleep(2)
  print('Voz pronta',v,i+1,flush=True)
 await asyncio.gather(*(one(v+1,i,t) for v,row in enumerate(SCRIPTS) for i,t in enumerate(row)))
def wrap(d,text,font,width):
 out=[]
 for paragraph in text.split('\n'):
  line=''
  for word in paragraph.split():
   candidate=(line+' '+word).strip()
   if d.textlength(candidate,font=font)>width and line:out.append(line);line=word
   else:line=candidate
  out.append(line)
 return '\n'.join(out)
def artwork(v,i):
 slug,name,color,scenes=videos[v];title,_,art=scenes[i]
 image=ImageOps.fit(Image.open(AS/art).convert('RGB'),(1080,1920),centering=(.5,.45))
 image.save(OUT/f'{slug}-{i}-fundo.png')
 overlay=Image.new('RGBA',(1080,1920));d=ImageDraw.Draw(overlay)
 for y in range(1920):
  top=max(0,1-y/850)*220;bottom=max(0,(y-950)/550)*235
  d.line((0,y,1080,y),fill=(2,9,15,int(min(247,max(top,bottom)))))
 d.rounded_rectangle((72,150,835,210),radius=20,fill=(4,13,22,210))
 d.text((95,163),'BLACK CLOVER RPG  /  WHATSAPP',font=ImageFont.truetype(FONT,27),fill=color)
 f=ImageFont.truetype(FONT,86);text=wrap(d,title,f,810)
 while d.multiline_textbbox((0,0),text,font=f,spacing=9)[3]>350:
  f=ImageFont.truetype(FONT,f.size-2);text=wrap(d,title,f,810)
 d.multiline_text((72,255),text,font=f,spacing=9,fill='white',stroke_width=1,stroke_fill='black')
 sf=ImageFont.truetype(FONT,42);caption=wrap(d,SCRIPTS[v][i],sf,800)
 d.multiline_text((75,1320),caption,font=sf,spacing=15,fill='white',stroke_width=1,stroke_fill='black')
 d.rounded_rectangle((75,1260,195,1267),radius=3,fill=color)
 d.text((75,1620),'CAMPANHA DE FÃS  •  RPG POR TEXTO',font=ImageFont.truetype(REG,24),fill='#c7d4d0')
 for j in range(5):d.rounded_rectangle((75+j*157,1575,210+j*157,1581),radius=3,fill=color if j<=i else '#35483f')
 overlay.save(OUT/f'{slug}-{i}-texto.png')
 if i==0:
  preview=image.convert('RGBA');preview.alpha_composite(overlay);preview.convert('RGB').save(OUT/f'{slug}-capa.jpg')
def render(v):
 slug=videos[v][0]
 for i in range(5):artwork(v,i)
 cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-filter_complex_threads','1']
 for i in range(5):cmd+=['-i',str(OUT/f'{slug}-{i}-fundo.png')]
 for i in range(5):cmd+=['-loop','1','-framerate','24','-i',str(OUT/f'{slug}-{i}-texto.png')]
 for i in range(5):cmd+=['-i',str(OUT/f'{v+1:02d}-voz-{i+1}.mp3')]
 fl=[]
 for i in range(5):
  pan="iw/2-iw/zoom/2" if i%2==0 else "(iw-iw/zoom)*on/143"
  fl.append(f"[{i}:v]zoompan=z='1.08+0.06*on/143':x='{pan}':y='ih/2-ih/zoom/2':d=144:s=1080x1920:fps=24,setsar=1[b{i}]")
  fl.append(f'[{i+5}:v]format=rgba,trim=duration=6,setpts=PTS-STARTPTS[t{i}]')
  fl.append(f'[b{i}][t{i}]overlay=shortest=1,fade=t=in:st=0:d=0.12,fade=t=out:st=5.88:d=0.12[v{i}]')
  audio=OUT/f'{v+1:02d}-voz-{i+1}.mp3';speed=max(1,duration(audio)/5.5)
  fl.append(f'[{i+10}:a]atempo={speed:.5f},adelay=180:all=1,apad,atrim=duration=6,asetpts=PTS-STARTPTS[a{i}]')
 fl.append(''.join(f'[v{i}][a{i}]' for i in range(5))+'concat=n=5:v=1:a=1[vout][voice]')
 fl.append('[voice]loudnorm=I=-16:TP=-1.5:LRA=9[aout]')
 cmd+=['-filter_complex',';'.join(fl),'-map','[vout]','-map','[aout]','-t','30','-c:v','libx264','-preset','veryfast','-crf','20','-threads','2','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(OUT/f'{slug}-narrado.mp4')]
 subprocess.run(cmd,check=True)
 # Editable captions and narration allow music to be added independently in TikTok.
 def tc(s):return f'00:00:{s:02d},000'
 (OUT/f'{slug}.srt').write_text('\n\n'.join(f'{i+1}\n{tc(i*6)} --> {tc((i+1)*6)}\n{t}' for i,t in enumerate(SCRIPTS[v])))
 print('Vídeo narrado pronto:',slug,flush=True)
if __name__=='__main__':
 asyncio.run(voices())
 with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:list(pool.map(render,range(5)))
 (OUT/'roteiros.json').write_text(json.dumps([{'video':videos[v][0],'narracao':row} for v,row in enumerate(SCRIPTS)],ensure_ascii=False,indent=2))
 (OUT/'LEIA-ME.txt').write_text('5 vídeos de 30 segundos; 1080x1920; voz pt-BR-AntonioNeural.\nSem música. Adicione sua música pelo TikTok e ajuste o volume para preservar a fala.\nCampanha de fãs, artes da campanha. Convites por comentário são respondidos manualmente pelo organizador.\nOs arquivos SRT permitem editar as legendas. Nenhum vídeo foi publicado.\n')
 with zipfile.ZipFile(OUT/'5-videos-narrados-sem-musica.zip','w',compression=zipfile.ZIP_STORED) as z:
  for pattern in ['*.mp4','*.srt','*-capa.jpg','roteiros.json','LEIA-ME.txt']:
   for p in sorted(OUT.glob(pattern)):z.write(p,p.name)
 print('Pacote narrado finalizado.',flush=True)
