
const $=s=>document.querySelector(s),c=$('canvas').getContext('2d'),panel=$('section'),go=$('#go'),help=$('#help'),pause=$('#pause'),sound=$('#sound'),full=$('#full'),note=$('#note')
const bg=['SKY','TOMB','MOON','CAST','BRIDGE'].map(src=>{let i=new Image;i.src='data:image/png;base64,'+src;return i})
const {sin,cos,abs,round,random,sign,min,max}=Math,clamp=(v,a,b)=>max(a,min(b,v))
const clips={ash:'@ash@',king:'@king@',fx:'@fx@',impact:'@impact@',dash:'@dash@',slash:'@slash@',shrine:'@shrine@'}
let ac,mix,volume=.75,mute=false,reduced=false,music=.7,effects=.85
const decoded={},songs={}
function audio(){
 if(!globalThis.AudioContext||mute)return
 if(!ac){
  ac=new AudioContext()
  mix=ac.createGain();mix.gain.value=volume;mix.connect(ac.createDynamicsCompressor()).connect(ac.destination)
  for(const [id,str] of Object.entries(clips)){
   const bytes=Uint8Array.from(atob(str),ch=>ch.charCodeAt(0))
   ac.decodeAudioData(bytes.buffer).then(data=>{
    decoded[id]=data
    if(['ash','king'].includes(id))score()
   }).catch(()=>console.warn('Failed to decode '+id))
  }
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{})
}
function score(){
 if(!ac)return
 const selected=mode==='title'||mode==='dead'||mode==='win'?null:room===3?'king':'ash'
 for(const name of ['king','ash']){
  if(!decoded[name])continue
  let song=songs[name]
  if(!song&&selected===name){
   const source=ac.createBufferSource(),gain=ac.createGain()
   gain.gain.value=0;source.buffer=decoded[name];source.loop=true
   source.connect(gain).connect(mix);source.start()
   song=songs[name]={source,gain}
  }
  if(!song)continue
  clearTimeout(song.timer)
  const level=song.gain.gain
  level.cancelScheduledValues(ac.currentTime)
  level.setTargetAtTime(name===selected?music*(mode==='play'?.48:.12):0,ac.currentTime,.24)
  if(name!==selected)song.timer=setTimeout(()=>{song.source.stop();delete songs[name]},1600)
 }
}
function cue(name,amount=1){
 if(mute||!decoded[name])return
 const source=ac.createBufferSource(),gain=ac.createGain()
 source.buffer=decoded[name];source.playbackRate.value=.96+random()*.08
 gain.gain.value=amount*effects
 source.connect(gain).connect(mix)
 source.start(0,name==='fx'?.35:0,name==='fx'?1.9:source.buffer.duration)
}
let mode='title',prior,room=0,p,enemies,shots,fx=[],clock=0,age,shake=0,freeze=0,keys={},tap={},deaths=0

const route=$('#route'),freshButton=$('#fresh')
function mapText(){
 const node=n=>n===room?'<b>◆ '+names[n]+'</b>':memory.seen.includes(n)?names[n]:'?'
 return node(0)+' ── '+node(1)+' ── '+node(4)+'<br>High arch ↓ '+(memory.shortcut?' • Ferry unlocked':'')+'<br>'+node(2)+' ── '+node(3)+'<br>'+objective()+'<br>'+(memory.feather?'Feather of Return':'No feather')+' · '+(memory.heart?'Mother’s heart':'Heart undiscovered')+(offline?' · Save unavailable':'')
}
function screen(next){
 if(next==='pause'&&mode==='play')save()
 mode=next;keys={};tap={};if(next==='play')for(const k of ['KeyA','KeyD','ArrowLeft','ArrowRight'])bind(k,false);panel.hidden=next==='play';pause.hidden=route.hidden=!panel.hidden;panel.className=next==='title'?'':'dim'
 let [heading,body,action]=({
 title:['','',saved?'Continue · '+names[memory.at]:'Begin descent'],
 pause:['PAUSED',names[room]+'<br>'+ (offline?'Storage unavailable': 'Checkpoint saved')+'<br>Map and relics','Resume'],
 dead:['HEART DEVOURED','The scales tip once more.','Rise again'],
 win:['THE SUN BLEEDS','The king whispers his name. For the first time in a thousand years, he dies.<br>Deaths &nbsp; '+deaths,'Return to title'],
 help:['CONTROLS',instructions(),'Back'],bindings:['','','Back'],
 reset:['NEW DESCENT',offline?'Unreadable save. Replace this slot?':'Replace your saved journey and relics?','Replace save']
 })[next]||['','','']
 if(next==='map'){heading='PASSAGE OF SOULS';body=promptFor(mapText());action='Return'}
 note.innerHTML=heading+'<small>'+body+'</small>';go.textContent=action
 help.hidden=!['title','pause','reset'].includes(next);help.textContent=next==='reset'?'Cancel':'Controls'
 freshButton.hidden=next!=='title'||!saved
 if(next==='bindings')showBindings()
 else binding=-1
 $('#remap').hidden=!['pause','title','bindings'].includes(next)
 refreshSettings();score()
 if(!panel.hidden)go.focus()
 if(next==='play')selectDevice(device)
}
go.onclick=()=>{
 audio()
 if(mode==='title'&&offline&&!saved){screen('reset');return}
 if(mode==='title'||mode==='reset'){
 if(mode==='reset')memory=blank()
 deaths=memory.deaths;enter(memory.at,true)
 }else if(mode==='dead')enter(room,true)
 else screen(['help','map','bindings'].includes(mode)?prior:mode==='pause'?'play':'title')
}
freshButton.onclick=()=>screen('reset')
help.onclick=()=>{if(mode==='reset')screen('title');else{prior=mode;screen('help')}}
route.onclick=()=>{prior=mode;screen('map')}
$('#motion').onclick=e=>{reduced=!reduced;e.currentTarget.textContent='Motion · '+(reduced?'Low':'Full');persist()}
$('#volume').onclick=e=>{volume=volume===1?.25:volume+.25;if(mix)mix.gain.value=volume;e.currentTarget.textContent='Volume · '+volume*100+'%';persist()}
pause.onclick=()=>screen('pause')
sound.onclick=()=>{mute=!mute;audio();if(mute)ac?.suspend();else cue('shrine');persist();sound.textContent=mute?'♫  Sound off':'♫  Sound on'}
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>full.textContent=document.fullscreenElement?'⛶  Exit fullscreen':'⛶  Fullscreen'
const actions=['KeyA','KeyD','Space','KeyJ','KeyU','KeyK','KeyL','KeyH','KeyR','KeyE','KeyM','Escape','KeyS']
const titles=['Left','Right','Jump','Strike','Heavy','Dodge','Parry','Heal','Sun burst','Interact','Map','Pause','Down']
const defaults=['KeyA','KeyD','Space','KeyJ','KeyU','ShiftLeft','KeyQ','KeyF','KeyR','KeyE','Tab','Escape','KeyS']
const padDefaults=[14,15,0,2,3,1,4,6,7,5,8,9,13]
let mapping=[...defaults],padMap=[...padDefaults],mouseMap=['KeyJ','KeyK','KeyU'],binding=-1
const aliases={KeyK:'KeyK',KeyL:'KeyL',KeyH:'KeyH',KeyM:'KeyM',ShiftRight:'KeyK'}
function persist(){
 try{localStorage.setItem('duat.options',JSON.stringify({mapping,padMap,mouseMap,reduced,mute,volume,music,effects,slot}))}catch{}
}
function refreshSettings(){
 $('#slot').textContent='Slot '+slot+(saved&&mode==='title'?' · '+Math.floor(memory.ticks/3600)+' min':'')
 $('#slot').hidden=mode!=='title'
 for(const [key,value] of Object.entries({music,effects,volume}))$('#'+key).textContent=key+' '+round(value*100)+'%'
 $('#motion').textContent=reduced?'Motion · Low':'Motion · Full'
 sound.textContent=mute?'Sound off':'Sound on'
}
function setSlot(n){
 slot=n;saveKey='duat.feather.v1'+(n===1?'':'.'+n);loadGame()
}
function preferences(){
 try{
 const data=JSON.parse(localStorage.getItem('duat.options')||'{}')
 if(data.mapping?.length===actions.length&&data.mapping.every(v=>typeof v==='string'))mapping=data.mapping
 if(data.padMap?.length===actions.length&&data.padMap.every(Number.isInteger))padMap=data.padMap
 if(data.mouseMap?.length===3&&data.mouseMap.every(v=>actions.includes(v)))mouseMap=data.mouseMap
 reduced=!!data.reduced;mute=!!data.mute
 if([data.volume,data.music,data.effects].every(v=>Number.isFinite(v)&&v>=0&&v<=1)){
  volume=data.volume;music=data.music;effects=data.effects
 }
 if([1,2,3].includes(data.slot))setSlot(data.slot)
 }catch{}
}
$('#slot').onclick=()=>{setSlot(slot%3+1);persist();screen('title')}
$('#music').onclick=()=>{music=music>=1?0:min(1,round(music*4)/4+.25);score();refreshSettings();persist()}
$('#effects').onclick=()=>{effects=effects>=1?0:min(1,round(effects*4)/4+.25);cue('slash');refreshSettings();persist()}
$('#remap').onclick=()=>{if(mode==='bindings'){binding=-1;screen(prior);return}
 if(!['pause','title'].includes(mode))return
 prior=mode;screen('bindings')}
function showBindings(){
 const rows=titles.map((name,i)=>'<button data-i="'+i+'">'+name+' · '+prettyKey(mapping[i])+' / '+padName(padMap[i])+'</button>')
 note.innerHTML='BINDINGS<small>'+(binding>=0?'Press a key, mouse button or pad button for '+titles[binding]:'Select an action · duplicate keys swap')+'<br>'+rows.map((v,i)=>v+((i+1)%3?'':'<br>')).join('')+'<button id="restore">Defaults</button></small>'
 for(const button of note.querySelectorAll('[data-i]'))button.onclick=()=>{binding=Number(button.dataset.i);showBindings()}
 $('#restore').onclick=()=>{binding=-1;mapping=[...defaults];padMap=[...padDefaults];mouseMap=['KeyJ','KeyK','KeyU'];persist();showBindings()}
}
function capture(type,code){
 if(binding<0)return false
 if(type==='mouse')mouseMap[code]=actions[binding]
 else{
  const list=type==='pad'?padMap:mapping,old=list.indexOf(code)
  if(old>=0)list[old]=list[binding]
  list[binding]=code
 }
 binding=-1;persist();showBindings();go.focus();return true
}
function padName(i){
 return (device==='ps'?['Cross','Circle','Square','Triangle','L1','R1','L2','R2','Share','Options','L3','R3','Up','Down','Left','Right','PS','Touchpad']:['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','Up','Down','Left','Right'])[i]||'Btn '+i
}
function prettyKey(code){return code.replace(/^Key/,'').replace('ShiftLeft','Shift').replace('ShiftRight','R Shift').replace('Escape','Esc')}
function keyName(code){
 const i=actions.indexOf(code)
 return device==='keyboard'?prettyKey(mapping[i]):padName(padMap[i])
}
function logical(code){
 return actions[mapping.indexOf(code)]||aliases[code]||(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW'].includes(code)?code:'')
}
let device='keyboard',padIndex=-1,lastButtons={},keyboard={},mouse={},buttons={}
const bind=(k,v)=>{keys[k]=!!(keyboard[k]||mouse[k]||buttons[k]);if(v)tap[k]=1}
function instructions(){
 const [jump,hit,dash,block,heal,use,map,menu]=['Space','KeyJ','KeyK','KeyL','KeyH','KeyE','KeyM','Escape'].map(keyName)
 return (device==='keyboard'?'A/D or arrows':'Stick or D-pad')+' · Move　 '+jump+' · Jump　 '+dash+' · Dash<br>'+
 hit+' · Strike　 '+block+' · Parry　 '+heal+' · Heal　 '+use+' · Use<br>'+
 map+' · Map　 '+menu+' · Pause　 Down + strike · Dive　 '+keyName('KeyU')+' · Heavy　 '+keyName('KeyR')+' · Burst<br>'+
 (device==='keyboard'?'Mouse · '+mouseMap.map(k=>titles[actions.indexOf(k)]).join(' / ')+' (left / middle / right)':'Heavy · '+keyName('KeyU')+'　 Burst · '+keyName('KeyR')+'')
}
function selectDevice(next){
 device=next
 route.textContent='Map · '+keyName('KeyM');pause.textContent='Ⅱ '+keyName('Escape')
 if(mode==='help')note.innerHTML='CONTROLS<small>'+instructions()+'</small>'
}
function promptFor(line){
 return line.replace(/\bE\b/g,keyName('KeyE')).replace(/\bJ\b/g,keyName('KeyJ'))
}
function action(code){
 if(code==='KeyM'&&['map','play','pause'].includes(mode)){if(mode==='map')go.click();else route.click();return}
 if(code==='Escape'){
  if(mode==='reset')screen('title')
  else if(mode==='play')screen('pause')
  else if(['pause','map','help','bindings'].includes(mode))go.click()
  return
 }
 if(mode==='play'){bind(code,true);return}
 if(code==='Space'||code==='Enter')(document.activeElement?.tagName==='BUTTON'?document.activeElement:go).click()
 else if(code==='KeyK')action('Escape')
 else if(code.startsWith('Arrow')){
  const items=[...document.querySelectorAll('section button')].filter(b=>!b.hidden)
  const offset=['ArrowUp','ArrowLeft'].includes(code)?-1:1
  items[(items.indexOf(document.activeElement)+items.length+offset)%items.length]?.focus()
 }
}
onblur=()=>{for(const k in pressed)delete pressed[k];keyboard={};mouse={};buttons={};if(mode==='play')screen('pause')}
const pressed={}
onkeydown=e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(e.repeat){if(pressed[e.code])e.preventDefault();return}
 if(binding>=0){e.preventDefault();capture('key',e.code);return}
 const code=mode==='play'||(mode==='map'&&logical(e.code)==='KeyM')?logical(e.code):e.code
 if(!code||code==='Tab'||mode!=='play'&&!['Enter','Escape','Space','KeyM','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(code))return
 e.preventDefault();selectDevice('keyboard');pressed[e.code]=code;keyboard[code]=true;action(code)
 if(!mute)audio()
}
onkeyup=e=>{const k=pressed[e.code];delete pressed[e.code];if(k){keyboard[k]=Object.values(pressed).includes(k);bind(k,false)}}
document.onmousedown=e=>{if(binding>=0&&e.button<3){e.preventDefault();capture('mouse',e.button)}}
c.canvas.oncontextmenu=e=>e.preventDefault()
c.canvas.onpointerdown=e=>{
 const key=mouseMap[e.button]
 if(mode!=='play'||!key)return
 e.preventDefault();audio();selectDevice('keyboard')
 if(!p.dash&&!p.atk){
  const box=c.canvas.getBoundingClientRect()
  p.face=(e.clientX-box.left)*480/box.width<p.x?-1:1
 }
 mouse[key]=true;action(key)
}
onpointerup=e=>{const key=mouseMap[e.button];if(key){mouse[key]=false;bind(key,false)}}
onpointercancel=()=>{mouse={};mouseMap.forEach(key=>bind(key,false))}
function readPad(pad){
 const down=i=>!!pad.buttons[i]?.pressed
 const x=pad.axes[0]||0,y=pad.axes[1]||0
 const now=Object.fromEntries(actions.map((a,i)=>[a,down(padMap[i])]))
 if(mode!=='play')return {ArrowUp:down(12)||y<-.65,ArrowDown:down(13)||y>.55,ArrowLeft:down(14)||x<-.5,ArrowRight:down(15)||x>.5,Space:down(0),KeyK:down(1),Escape:down(9),KeyM:down(8)||down(17)}
 now.KeyA||=x<-.32;now.KeyD||=x>.32;now.KeyS||=y>.55
 if(padMap[10]===8)now.KeyM||=down(17)
 return now
}
function controller(){
 const pads=Array.from(navigator.getGamepads?.()||[]).filter(Boolean)
 if(padIndex>=0&&!pads.some(p=>p.index===padIndex)){
  for(const code of Object.keys(buttons)){buttons[code]=false;bind(code,false)}
  if(device!=='keyboard'&&mode==='play')screen('pause')
  padIndex=-1;selectDevice('keyboard')
 }
 const next={}
 for(const pad of pads){
  if(binding>=0){
   const i=pad.buttons.findIndex(b=>b.pressed)
   next[pad.index]=readPad(pad)
   if(i>=0&&!lastButtons[pad.index]?.Space)capture('pad',i)
   continue
  }
  const now=next[pad.index]=readPad(pad),old=lastButtons[pad.index]||{}
  const edges=Object.keys(now).filter(k=>now[k]&&!old[k])
  if(edges.length){
   padIndex=pad.index
   selectDevice(/054c|dualshock|dualsense|sony|wireless controller|playstation/i.test(pad.id)?'ps':'pad')
  }
  if(pad.index!==padIndex)continue
  buttons=now
  for(const code of Object.keys(now))bind(code,false)
  for(const code of edges){
   if(mode==='play'&&code==='ArrowUp')continue
   const before=mode;action(code)
   if(mode!==before){next[pad.index]=readPad(pad);break}
  }
 }
 lastButtons=next
}
function rumble(duration,strength){
 if(device==='keyboard'||reduced)return
 const motor=navigator.getGamepads?.()?.[padIndex]?.vibrationActuator
 motor?.playEffect?.('dual-rumble',{duration,strongMagnitude:strength,weakMagnitude:strength*.6})?.catch(()=>{})
}
