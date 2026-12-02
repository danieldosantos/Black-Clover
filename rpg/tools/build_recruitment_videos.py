"""Cinco anúncios verticais com artes da campanha e trilha sintetizada original."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
import math, wave, struct, subprocess, json, concurrent.futures, zipfile
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'rpg/assets/recrutamento-tiktok'; OUT.mkdir(exist_ok=True)
AS=ROOT/'rpg/assets'
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
REG='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
W,H=1080,1920
videos=[
('01-seu-grimorio','Seu grimório está esperando','#65f5b2',[
('SEU GRIMÓRIO\nESTÁ ESPERANDO.','E a próxima história pode ser sua.','branding/black-clover-rpg-identidade-v3-sem-espadas.png'),
('CRIE SEU\nPERSONAGEM.','Escolha sua magia. Escreva sua história.','player-book/editorial/cavaleiro-v1.png'),
('DÊ FORMA\nAO SEU PODER.','Especialização, técnicas e evolução.','player-book/grimorios-v1.png'),
('ENTRE NA\nAVENTURA.','Quests e batalhas por turnos no WhatsApp.','player-book/editorial/expedicao-v1.png'),
('SUA HISTÓRIA\nCOMEÇA AQUI.','Comente GRIMÓRIO para pedir o convite.','branding/black-clover-rpg-identidade-v3-sem-espadas.png')]),
('02-masmorras','Você chegaria ao tesouro?','#77dfff',[
('VOCÊ CHEGARIA\nAO TESOURO?','Uma masmorra. Três salas. Sua equipe.','player-book/masmorra-v1.png'),
('PRIMEIRA SALA:\nSOBREVIVA.','Encare a primeira onda de inimigos.','group-avatars/clover-portoes-masmorra-v1.png'),
('SEGUNDA SALA:\nRESISTA.','HP e mana não voltam entre as salas.','player-book/combate-v1.png'),
('ÚLTIMA SALA:\nDERROTE O BOSS.','Vença todos os inimigos para revelar o tesouro.','player-book/editorial/expedicao-v1.png'),
('QUEM VAI\nCOM VOCÊ?','Comente MASMORRA para pedir o convite.','branding/black-clover-rpg-identidade-v3-sem-espadas.png')]),
('03-estilo-de-combate','Qual é seu papel na batalha?','#dfb0ff',[
('QUAL É SEU PAPEL\nNA BATALHA?','Dano, defesa, controle, mobilidade ou recuperação?','player-book/grimorios-v1.png'),
('NÃO BASTA\nTER MANA.','Alcance, posição e iniciativa mudam suas escolhas.','player-book/combate-v1.png'),
('PROTEJA. CONTROLE.\nREPOSICIONE.','Cada especialização tem funções próprias.','group-avatars/clover-paginas-grimorio-v1.png'),
('CONSTRUA SEU\nREPERTÓRIO.','Escolha técnicas nos marcos de evolução.','player-book/editorial/grimorio-v1.png'),
('QUAL ESCOLA\nVOCÊ ESCOLHE?','Comente MAGIA para pedir o convite.','branding/black-clover-rpg-identidade-v3-sem-espadas.png')]),
('04-seu-esquadrao','Seu próximo esquadrão','#ffd077',[
('TODA GRANDE HISTÓRIA\nTEM COMPANHEIROS.','Encontre os seus no Reino de Clover.','player-book/editorial/expedicao-v1.png'),
('CRIE VÍNCULOS.\nVIVA SUAS CENAS.','Sua história também acontece entre as batalhas.','group-avatars/clover-fichas-esquadroes-v1.png'),
('FORME UMA EQUIPE.\nENCARE UMA QUEST.','Combine funções e decida a próxima jogada.','group-avatars/clover-aventuras-quests-v1.png'),
('CONQUISTE SEU\nLUGAR NO REINO.','Treine, evolua e participe de um esquadrão.','player-book/editorial/cavaleiro-v1.png'),
('SEU PRÓXIMO GRUPO\nPODE ESTAR AQUI.','Comente ESQUADRÃO para pedir o convite.','branding/black-clover-rpg-identidade-v3-sem-espadas.png')]),
('05-convocacao','Convocação para Clover','#90f59d',[
('FÃ DE\nBLACK CLOVER?','Que tal viver sua própria aventura?','branding/black-clover-rpg-identidade-v3-sem-espadas.png'),
('UM RPG\nNO WHATSAPP.','Personagens, magias e decisões por comandos.','player-book/editorial/grimorio-v1.png'),
('QUESTS. MASMORRAS.\nDUELOS CONSENTIDOS.','Escolha seu próximo desafio.','group-avatars/clover-arena-duelos-v1.png'),
('VOCÊ ESCOLHE\nCOMO EVOLUIR.','Treine atributos. Aprenda técnicas. Equipe itens.','group-avatars/clover-mercado-reino-v1.png'),
('ACEITA A\nCONVOCAÇÃO?','Comente CLOVER para pedir o convite.','branding/black-clover-rpg-identidade-v3-sem-espadas.png')])]
def wrapped(draw,text,font,maxwidth):
 lines=[]
 for paragraph in text.split('\n'):
  current=''
  for word in paragraph.split():
   test=(current+' '+word).strip()
   if draw.textlength(test,font=font)>maxwidth and current: lines.append(current);current=word
   else: current=test
  lines.append(current)
 return '\n'.join(lines)
def card(slug,i,title,sub,art,color):
 image=Image.open(AS/art).convert('RGB')
 bg=ImageOps.fit(image,(W,H),centering=(.5,.45)).filter(ImageFilter.GaussianBlur(16)).convert('RGBA')
 bg.alpha_composite(Image.new('RGBA',(W,H),(0,8,15,135)))
 hero=ImageOps.fit(image,(1000,1020),centering=(.5,.42)).convert('RGBA')
 bg.alpha_composite(hero,(40,350))
 gradient=Image.new('RGBA',(W,H));px=gradient.load()
 # Smooth lower shade keeps text readable over every source illustration.
 for y in range(850,H):
  a=int(min(250,max(0,(y-850)/650*245)))
  ImageDraw.Draw(gradient).line((0,y,W,y),fill=(3,10,17,a))
 bg.alpha_composite(gradient)
 d=ImageDraw.Draw(bg)
 d.rounded_rectangle((80,170,850,232),radius=25,fill=(4,16,22,225))
 d.text((105,181),'BLACK CLOVER RPG  /  WHATSAPP',font=ImageFont.truetype(FONT,29),fill=color)
 f=ImageFont.truetype(FONT,78)
 text=wrapped(d,title,f,850)
 while d.multiline_textbbox((0,0),text,font=f,spacing=12)[2]>850 or d.multiline_textbbox((0,0),text,font=f,spacing=12)[3]>245:
  f=ImageFont.truetype(FONT,f.size-2);text=wrapped(d,title,f,850)
 d.multiline_text((80,1100),text,font=f,fill='white',spacing=12,stroke_width=2,stroke_fill=(0,0,0))
 sf=ImageFont.truetype(REG,39); sub=wrapped(d,sub,sf,810)
 d.multiline_text((82,1405),sub,font=sf,fill=color,spacing=13)
 d.text((82,1595),f'{i+1:02d} / 05',font=ImageFont.truetype(FONT,27),fill='white')
 d.text((82,1660),'Campanha de fãs • RPG por texto',font=ImageFont.truetype(REG,25),fill='#c3d2cd')
 for j in range(5):d.rounded_rectangle((82+j*154,1570,220+j*154,1576),radius=3,fill=color if j<=i else '#34443e')
 p=OUT/f'{slug}-cena-{i+1}.png';bg.convert('RGB').save(p);return p

def soundtrack(path):
 rate=22050
 with wave.open(str(path),'wb') as w:
  w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate)
  data=bytearray();chords=[(110,130.81,164.81),(87.31,110,130.81),(130.81,164.81,196),(98,123.47,146.83)]
  for n in range(rate*30):
   t=n/rate;chord=chords[int(t/3)%4];beat=t%.5
   pad=sum(math.sin(2*math.pi*f*t)+.25*math.sin(2*math.pi*2*f*t) for f in chord)*.045
   pulse=math.exp(-beat*24)*math.sin(2*math.pi*(48*beat+1.6*(1-math.exp(-beat*25))))*.23
   note=chord[int(t*2)%3]*4;phase=t%.5
   lead=.075*math.exp(-phase*7)*math.sin(2*math.pi*note*t)
   envelope=min(1,t/1.2,(30-t)/1.8)
   data.extend(struct.pack('<h',int(max(-.95,min(.95,(pad+pulse+lead)*envelope))*32767)))
  w.writeframes(data)

def render(v):
 slug,title,color,scenes=v
 paths=[card(slug,i,*s,color) for i,s in enumerate(scenes)]
 cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-filter_complex_threads','1']
 for p in paths:cmd+=['-i',str(p)]
 cmd+=['-i',str(OUT/'trilha-original.wav')]
 filters=[]
 for i in range(5):
  filters.append(f"[{i}:v]zoompan=z='1+0.035*on/143':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=144:s=1080x1920:fps=24,setsar=1,fade=t=in:st=0:d=0.25,fade=t=out:st=5.75:d=0.25[v{i}]")
 filters.append(''.join(f'[v{i}]' for i in range(5))+'concat=n=5:v=1:a=0[out]')
 cmd+=['-filter_complex',';'.join(filters),'-map','[out]','-map','5:a','-t','30','-c:v','libx264','-preset','veryfast','-crf','21','-threads','2','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',str(OUT/f'{slug}.mp4')]
 subprocess.run(cmd,check=True)
 print('Criado:',slug,flush=True)
 return {'arquivo':slug+'.mp4','titulo':title,'cenas':[{'inicio':i*6,'fim':(i+1)*6,'titulo':s[0],'texto':s[1]} for i,s in enumerate(scenes)]}
if __name__=='__main__':
 soundtrack(OUT/'trilha-original.wav')
 with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:manifest=list(pool.map(render,videos))
 (OUT/'roteiros.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
 (OUT/'LEIA-ME.txt').write_text('5 vídeos verticais, 1080 × 1920, 24 fps, 30 segundos, H.264/AAC.\nArtes da campanha, textos de recrutamento e trilha sintetizada original. Sem locução.\nConvites por comentário exigem resposta manual do administrador. Não há automação de comentários.\nCampanha de fãs. Nenhum vídeo foi publicado.\n')
 with zipfile.ZipFile(OUT/'5-videos-recrutamento-clover.zip','w',compression=zipfile.ZIP_STORED) as z:
  for p in sorted(OUT.glob('*.mp4')):z.write(p,p.name)
  for name in ['roteiros.json','LEIA-ME.txt']:z.write(OUT/name,name)
 print('Pacote finalizado.',flush=True)
