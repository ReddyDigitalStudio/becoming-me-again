import ctypes as C, wave, random, math
from ctypes import c_void_p as P,c_int as I,c_double as D,c_char_p as S
l=C.CDLL('libfluidsynth.so.3')
def api(n,r,a):
 f=getattr(l,n);f.restype=r;f.argtypes=a;return f
settings=api('new_fluid_settings',P,[])()
api('fluid_settings_setnum',I,[P,S,D])(settings,b'synth.gain',.35)
api('fluid_settings_setnum',I,[P,S,D])(settings,b'synth.sample-rate',44100)
new=api('new_fluid_synth',P,[P])
load=api('fluid_synth_sfload',I,[P,S,I])
prog=api('fluid_synth_program_change',I,[P,I,I])
on=api('fluid_synth_noteon',I,[P,I,I,I]);off=api('fluid_synth_noteoff',I,[P,I,I])
cc=api('fluid_synth_cc',I,[P,I,I,I])
render=api('fluid_synth_write_s16',I,[P,I,P,I,I,P,I,I])
def song(path,progs,events,length):
 s=new(settings);load(s,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)
 for ch,p,vol in progs:prog(s,ch,p);cc(s,ch,7,vol);cc(s,ch,91,70)
 w=wave.open(path,'wb');w.setparams((2,2,44100,0,'NONE',''))
 pos=0
 def until(t):
  nonlocal pos
  target=int(t*44100)
  while pos<target:
   n=min(8192,target-pos);a=(C.c_short*(n*2))();render(s,n,a,0,2,a,1,2);w.writeframesraw(bytes(a));pos+=n
 for t,kind,ch,n,v in sorted(events):
  until(t);(on(s,ch,n,v) if kind else off(s,ch,n))
 until(length);w.close()
def note(ev,t,d,ch,n,v):
 ev.extend([(t,1,ch,n,v),(t+d,0,ch,n,0)])
random.seed(18)
e=[];beat=60/74
# Original 16-bar mellow ballad, changing chords and lyrical sax phrase.
chords=[(48,[55,59,62,64]),(45,[55,59,60,64]),(41,[53,57,60,64]),(43,[53,57,59,62]),(48,[55,59,62,64]),(47,[54,57,62,64]),(45,[55,59,60,64]),(43,[53,57,59,62]),(41,[53,57,60,64]),(45,[55,59,60,64]),(46,[53,57,60,62]),(43,[53,57,59,62]),(48,[55,59,62,64]),(45,[55,59,60,64]),(41,[53,57,60,64]),(43,[53,57,59,62])]
phrases=[[(.5,1.4,67),(2.15,.65,69),(3, .9,71)],[(0,1.8,72),(2.4,1.4,69)],[(.3,.7,69),(1.2,1.6,67),(3.1,.75,64)],[(0,2.3,62)],[(.5,.8,64),(1.5,.7,67),(2.5,1.35,71)],[(0,1.5,69),(2,.65,67),(3,.8,66)],[(.2,1,67),(1.5,.6,69),(2.4,1.4,72)],[(.1,2.5,71)],[(.5,1.5,72),(2.4,1.4,74)],[(0,1.6,76),(2.1,.6,74),(3,.8,72)],[(.4,.7,69),(1.3,1.35,70),(3,.8,72)],[(.1,2.6,71)],[(.8,.7,67),(1.7,1.4,71),(3.3,.6,72)],[(0,2.3,69),(2.7,.9,67)],[(0,1.4,64),(1.8,.6,65),(2.7,1,69)],[(.1,2.8,67)]]
for rep in range(2):
 for i,(root,chord) in enumerate(chords):
  t=(rep*64+i*4)*beat
  for b,d,p in [(0,1.6,root-12),(2,.82,root-5),(3,.8,root)]:
   note(e,t+b*beat,d*beat,2,p,65)
  for b in [0,2.45]:
   for j,p in enumerate(chord):note(e,t+b*beat+j*.027,1.4*beat,1,p,45+random.randrange(10))
  for b in [0,1,2,3]:note(e,t+b*beat,.11,9,42,33);note(e,t+(b+.56)*beat,.08,9,42,21)
  for b in [0,2.5]:note(e,t+b*beat,.12,9,36,49)
  for b in [1,3]:note(e,t+b*beat,.14,9,38,36)
  for b,d,p in phrases[i]:
   note(e,t+b*beat,d*beat,0,p,74+random.randrange(10))
song('/tmp/jazz.wav',[(0,64,106),(1,4,65),(2,33,77),(9,0,55)],e,128*beat+3)
e=[]
for i,chord in enumerate([[48,55,60,64,67],[45,52,57,60,64],[41,48,53,57,60],[43,50,55,60,62]]*3):
 t=i*8
 for j,n in enumerate(chord):note(e,t+j*.25,7.5,0,n,43)
 if i%2==0:note(e,t+1.5,3.5,1,chord[-1]+12,34)
song('/tmp/meditation.wav',[(0,89,75),(1,14,44)],e,100)
