function burst(x,y,col,n=12){
 for(let i=0;i<n;i++)fx.push({x,y,vx:random()*5-2.5,vy:-random()*4,t:12+random()*19,col})
}
function harm(f,fall=false,source){
 if(!fall&&p.parry&&!p.inv){
  if(source){source.stun=36;source.wind=source.swing=0}
  p.counter=55;p.inv=18;freeze=5;p.atk=0
  burst(p.x,p.y-18,aqua,23);tone(1200,.45,.08,540);announce('Judgment  ·  J to counter',52);return
 }
 if(mode!=='play'||!fall&&(p.inv||p.dash))return
 p.hp--;p.inv=66;shake=7;tone(130,.45,.2,26,'triangle');burst(p.x,p.y-17,'#fd2335')
 if(fall){[p.x,p.y]=p.safe;p.vy=p.dash=0}
 else {p.x=clamp(p.x+f*11,9,470);p.vy=-2}
 if(p.hp<=0){deaths++;save();screen('dead')}
}

function update(){
 if(freeze){freeze--;return}
 age++;if(hintTime)hintTime--;shake=max(0,shake-1)
 for(let k of ['inv','atk','dash','cd','grace','buffer','parry','guard','counter','queue','chain','land','ritual'])p[k]=max(0,p[k]-1)
 let dir=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
 if(dir&&!p.dash&&p.atk<9)p.face=dir
 if(travel())return
 if(tap.KeyL&&!p.guard&&!p.dash){p.guard=35;p.parry=10;p.atk=0;tone(340,.15,.06,570)}
 if(tap.Space||tap.KeyW||tap.ArrowUp)p.buffer=tuning.buffer
 if(p.buffer&&!p.dash&&(p.grace||memory.feather&&p.air)){
 if(!p.grace){p.air=0;burst(p.x,p.y,aqua,16)}
 p.vy=-tuning.jump;p.grace=p.buffer=0;tone(120,.15,.05,280)}
 if(!keys.Space&&!keys.KeyW&&!keys.ArrowUp&&p.vy< -2.45)p.vy=-2.45
 if((tap.KeyK||tap.ShiftLeft)&&!p.cd){p.dash=tuning.dash;p.cd=tuning.cooldown;p.atk=0;tone(280,.22,.07,35,'triangle')}
 if(tap.KeyH&&p.heal&&p.hp<capacity()){p.ritual=20;p.hp=min(capacity(),p.hp+3);p.heal--;burst(p.x,p.y-12,'#6ffff2',28);tone(330,.8,.1,660)}
 if(tap.KeyJ)p.queue=8
 if((keys.KeyJ||p.queue)&&!p.atk&&!p.dash&&(!p.parry||p.counter)){
 p.combo=p.chain?p.combo%3+1:1;p.chain=39;p.queue=0;p.atk=21;p.power=p.counter?4:p.combo===3?2:1;p.counter=0;p.parry=0;tone(550,.13,.05,50,'triangle')}
 tap={}
 const target=dir*(p.atk&&p.ground?1.39:tuning.speed)
 const speed=p.ground?.72:.45
 p.vx+=clamp(target-p.vx,-speed,speed)
 p.walk=p.vx/tuning.speed;p.x=clamp(p.x+(p.dash?p.face*5:p.vx),5,475)
 look+=((p.x-240)*.035+p.face*2-look)*.045
  if(p.dash){p.vy=0;burst(p.x,p.y-5,'#e4b577',2)}
 else p.vy+=tuning.gravity
 p.ground=false
 for(let [x,y,w] of layouts[room])if(p.x>=x-3&&p.x<=x+w+3&&p.y<=y&&p.y+p.vy>=y){
 if(p.vy>3){p.land=5;burst(p.x,y,'#9a7256',5);tone(80,.1,.055,34)}
 p.y=y;p.vy=0;p.ground=true;p.air=1;p.grace=tuning.grace;p.safe=[clamp(p.x,x+14,x+w-14),y]}
 p.y+=p.vy
 if(p.y>274)harm(0,true)
 if(mode!='play')return
 for(let e of enemies){
 let dx=p.x-e.x,d=abs(dx),boss=e.k==2,range=boss?65:35
 if(e.hit)e.hit--;if(e.swing)e.swing--
 if(!(boss&&age<95)&&p.atk==16&&d<(boss?54:46)&&dx*p.face<10&&p.y>e.y-(boss?74:40)&&p.y<e.y+29){
 e.hp=max(0,e.hp-p.power);e.hit=9;if(!boss&&p.power>1){e.stun=16;e.wind=0};shake=4;freeze=3;burst(e.x,e.y-20,'#ce1124',24);burst(e.x,e.y-23,'#ffc463',9);tone(170,.23,.14,32,'sawtooth')
 if(!boss)e.x=clamp(e.x+p.face*6,e.l,e.r)
 if(!e.hp){burst(e.x,e.y-26,'#ffa953',38);continue}
 }
 if(boss&&age<95)continue
 if(boss&&e.hp<=16&&e.phase===1){
 e.phase=2;e.countdown=0;e.wind=e.swing=0;e.wait=20;e.stun=44;shots=[]
 burst(e.x,e.y-62,gold,42);tone(165,1,.21,36);announce('II   ·   The stolen hearts awaken',120)
 }
 if(e.stun){e.stun--;continue}
 if(boss&&e.phase===2&&!judgment&&e.countdown--<=0){
  judgment={x:clamp(round(p.x),26,454),life:58}
  e.countdown=165
  tone(175,.72,.06,610)
 }
 if(e.wind){
 if(!--e.wind){
 e.swing=12;tone(90,.4,.13,25,'triangle')
 if(e.cast){
 let a=Math.atan2(p.y-16-(e.y-26),p.x-e.x)
 for(let b of boss?(e.phase===2?[-.58,-.29,0,.29,.58]:[-.32,0,.32]):[0])shots.push({x:e.x,y:e.y-26,vx:2.15*cos(a+b),vy:2.15*sin(a+b)})
 }else{
 if(dx*e.face>=-6&&d<range&&abs(p.y-e.y)<(boss?46:31))harm(e.face,false,e)
 if(boss&&!e.stun){shake=6;for(let f of [-1,1])shots.push({x:e.x,y:e.y-5,vx:f*2.7,vy:0})}
 }
 e.wait=boss?(e.hp<12?25:43):55
 }
 }else if(!e.swing){
 e.face=sign(dx)||1;e.wait--
 if(e.wait<=0&&(boss||e.k==1||d<30&&abs(e.y-p.y)<33)){
 e.cast=e.k==1||boss&&(d>70||++e.count%3==0);e.wind=boss?32:26;tone(200,.24,.03,360)
 }else if(e.k!=1&&d>22&&d<(boss?500:177))e.x=clamp(e.x+e.face*(boss?1.36:.57),e.l,e.r)
 }
 if(mode!='play')return
 }
 enemies=enemies.filter(e=>e.hp)
 if(!enemies.length){shots=[];judgment=null}
 if(judgment){
  if(--judgment.life===12){
   burst(judgment.x,211,gold,24);tone(90,.36,.23,22);shake=5
   if(abs(p.x-judgment.x)<23)harm(sign(p.x-judgment.x))
   if(mode!=='play')return
  }
  if(!judgment.life)judgment=null
 }
 shots=shots.filter(s=>{
 s.x+=s.vx;s.y+=s.vy
 if(abs(p.x-s.x)<9&&abs(p.y-16-s.y)<16&&!p.dash){harm(sign(s.vx));return false}
 return s.x>0&&s.x<480&&s.y>0&&s.y<270
 })
 if(mode!='play')return
 for(let z of fx){z.x+=z.vx;z.y+=z.vy;z.vy+=.18;z.t--}fx=fx.filter(z=>z.t>0)
 if(!enemies.length&&!memory.clear.includes(room)&&room!==4){
 memory.clear.push(room);save();shots=[];tone(330,.7,.09,660)
 if(room===3){p.ritual=95;announce('His name was Henu.',100)}
 else announce(objective())
 }
 if(!enemies.length&&room===3&&!p.ritual)screen('win')
}
