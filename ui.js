
const $=s=>document.querySelector(s),c=$('canvas').getContext('2d'),panel=$('section'),go=$('#go'),help=$('#help'),pause=$('#pause'),sound=$('#sound'),full=$('#full'),note=$('#note')
const bg=['SKY','TOMB','MOON','CAST','BRIDGE'].map(src=>{let i=new Image;i.src='data:image/png;base64,'+src;return i})
const {sin,cos,abs,round,random,sign,min,max}=Math,clamp=(v,a,b)=>max(a,min(b,v))
let mix,volume=.75,reduced=false,ac,mute=false,beat=0
function tone(f,d=.2,v=.07,end=f,type='sine'){
 if(!ac||mute)return
 let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(ac.destination);o.start();o.stop(t+d)
}
function audio(){if(!ac&&window.AudioContext){ac=new AudioContext;mix=ac.createGain();mix.gain.value=volume;mix.connect(ac.createDynamicsCompressor()).connect(ac.destination);setInterval(()=>{
 if(mode!='play')return
 if(room===3){tone(82,.38,.2,28,"triangle");tone(123,.65,.09,60)}
 tone(room===4?110:55,3,.11,54);tone(82,2,.055,81);tone([220,233,165,147,110,116,165,110][beat++%8],2,.038,110,'triangle')
 },1040)}if(ac&&!mute)ac.resume()}
let mode='title',prior,room=0,p,enemies,shots,fx=[],clock=0,age,shake=0,freeze=0,keys={},tap={},deaths=0

const route=$('#route'),freshButton=$('#fresh')
function mapText(){
 const node=n=>n===room?'<b>◆ '+names[n]+'</b>':memory.seen.includes(n)?names[n]:'?'
 return node(0)+' ── '+node(1)+' ── '+node(4)+'<br>High arch ↓ '+(memory.shortcut?' • Ferry unlocked':'')+'<br>'+node(2)+' ── '+node(3)+'<br>'+objective()+'<br>'+(memory.feather?'Feather of Return':'No feather')+' · '+(memory.heart?'Mother’s heart':'Heart undiscovered')+(offline?' · Save unavailable':'')
}
function screen(next){
 mode=next;keys={};tap={};panel.hidden=next==='play';pause.hidden=route.hidden=!panel.hidden;panel.className=next==='title'?'':'dim'
 let [heading,body,action]=({
 title:['','',saved?'Continue · '+names[memory.at]:'Begin descent'],
 pause:['PAUSED',names[room]+'<br>'+ (offline?'Storage unavailable': 'Checkpoint at room entrance')+'<br>M · Map and relics','Resume'],
 dead:['HEART DEVOURED','The scales tip once more.','Rise again'],
 win:['THE SUN BLEEDS','The king whispers his name. For the first time in a thousand years, he dies.<br>Deaths &nbsp; '+deaths,'Return to title'],
 help:['CONTROLS','A / D &nbsp; Move &nbsp; · &nbsp; Hold Space to jump higher &nbsp; · &nbsp; J &nbsp; Strike<br>K &nbsp; Dash &nbsp; · &nbsp; L &nbsp; Parry &nbsp; · &nbsp; H &nbsp; Heal &nbsp; · &nbsp; E &nbsp; Interact<br>M &nbsp; Map &nbsp; · &nbsp; Esc &nbsp; Pause<br>Parry just before impact, then strike for a counter.','Back'],
 reset:['NEW DESCENT','Replace your saved journey and relics?','Replace save']
 })[next]||['','','']
 if(next==='map'){heading='PASSAGE OF SOULS';body=mapText();action='Return'}
 note.innerHTML=heading+'<small>'+body+'</small>';go.textContent=action
 help.hidden=!['title','pause','reset'].includes(next);help.textContent=next==='reset'?'Cancel':'Controls'
 freshButton.hidden=next!=='title'||!saved
 if(!panel.hidden)go.focus()
}
go.onclick=()=>{
 audio()
 if(mode==='title'||mode==='reset'){
 if(mode==='reset')memory=blank()
 deaths=memory.deaths;enter(memory.at,true)
 }else if(mode==='dead')enter(room,true)
 else screen(['help','map'].includes(mode)?prior:mode==='pause'?'play':'title')
}
freshButton.onclick=()=>screen('reset')
help.onclick=()=>{if(mode==='reset')screen('title');else{prior=mode;screen('help')}}
route.onclick=()=>{prior=mode;screen('map')}
$('#motion').onclick=e=>{reduced=!reduced;e.currentTarget.textContent='Motion · '+(reduced?'Low':'Full')}
$('#volume').onclick=e=>{volume=volume===1?.25:volume+.25;if(mix)mix.gain.value=volume;e.currentTarget.textContent='Volume · '+volume*100+'%'}
pause.onclick=()=>screen('pause')
sound.onclick=()=>{mute=!mute;audio();if(mute)ac?.suspend();else tone(330);sound.textContent=mute?'♫  Sound off':'♫  Sound on'}
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>full.textContent=document.fullscreenElement?'⛶  Exit fullscreen':'⛶  Fullscreen'
onblur=()=>{if(mode=='play')screen('pause')}
onkeydown=e=>{
 let k=e.code;if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(k==='KeyM'&&['map','play','pause'].includes(mode)){if(mode==='map')go.click();else route.click();return}
 if(k==='Escape'&&mode==='reset'){screen('title');return}
 if(k=='Escape'){if(mode=='play')screen('pause');else if(mode=='pause'||mode=='help'||mode==='map')go.click();return}
 if(mode!='play'){if(k=='Enter'&&document.activeElement.tagName!='BUTTON')go.click();return}
 e.preventDefault();keys[k]=tap[k]=1
}
onkeyup=e=>keys[e.code]=0

let previousButtons={}
function controller(){
 const pad=navigator.getGamepads?.()?.[0]
 const down=i=>!!pad?.buttons[i]?.pressed
 const now={ArrowLeft:down(14)||pad?.axes[0]<-.35,ArrowRight:down(15)||pad?.axes[0]>.35,Space:down(0),KeyJ:down(2),KeyK:down(1),KeyL:down(4),KeyH:down(3),KeyE:down(5),KeyM:down(8),Escape:down(9),ArrowUp:down(12),ArrowDown:down(13)}
 for(const [code,value] of Object.entries(now)){
 if(!value&&previousButtons[code])keys[code]=0
 if(!value||previousButtons[code])continue
 if(mode==='play'||code==='Escape'||code==='KeyM')onkeydown({code,preventDefault(){}})
 else if(code==='Space')document.activeElement?.click()
 else if(code==='KeyK'&&mode!=='title')onkeydown({code:'Escape'})
 else if(code.startsWith('Arrow')){
 let choices=[...document.querySelectorAll('section button')].filter(b=>!b.hidden)
 choices[(choices.indexOf(document.activeElement)+choices.length+(['ArrowUp','ArrowLeft'].includes(code)?-1:1))%choices.length].focus()
 }
 }
 previousButtons=now
}
