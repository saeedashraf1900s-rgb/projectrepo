const tuning={speed:2.03,gravity:.27,jump:6.1,dash:11,cooldown:43,buffer:8,grace:6}
const layouts=[
 [[0,217,480],[79,112,79]],
 [[0,217,116],[151,179,107],[296,148,76],[398,205,82],[181,78,68]],
 [[0,202,174],[210,163,92],[345,214,135]],
 [[0,215,480]],
 [[0,218,480]]]
const names=['The Ash Causeway','The Mouth of Night','Lake of the Unburied','The Weighing','Sanctuary of Lost Names']
const spawns=[[[245,0],[410,0,3]],[[216,1],[342,2,1]],[[128,0,1],[415,2,1]],[[360,0,2]],[]]
const blank=()=>({version:1,ticks:0,won:false,at:0,anchor:null,seen:[],clear:[],feather:false,heart:false,deaths:0,shortcut:false})
let slot=1,saveKey='duat.feather.v1'
let judgment=null
let memory=blank(),saved=false,offline=false,hint='',hintTime=0,look=0
function loadGame(){
 saved=false;offline=false;memory=blank()
 for(const key of [saveKey,saveKey+".backup"]){
 try{
 const data=JSON.parse(localStorage.getItem(key))
 if(data?.version!==1||!Number.isInteger(data.at)||!layouts[data.at]||!Array.isArray(data.seen)||!Array.isArray(data.clear)){if(data)offline=true;continue}
 if(data.at>=2&&data.at<=3&&data.feather!==true){offline=true;continue}
 memory={...blank(),at:data.at,ticks:Number(data.ticks)||0,won:!!data.won,anchor:validAnchor(data.at,data.anchor)?data.anchor:null,seen:data.seen.filter(Number.isInteger),clear:data.clear.filter(Number.isInteger),
 feather:data.feather===true,heart:data.heart===true,shortcut:data.shortcut===true,deaths:Math.max(0,Number(data.deaths)||0)}
 saved=true;offline=false;return
 }catch{offline=true}
 }
}
// Only restore positions on solid ground, never a mid-air or enemy coordinate.
function validAnchor(n,a){
 return Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&
 layouts[n].some(([x,y,w])=>a[1]===y&&a[0]>=x+10&&a[0]<=x+w-10)
}
function lightShrine(x,y){
 memory.anchor=[x,y];p.hp=capacity();p.heal=2;p.ritual=30
 burst(x,y-15,aqua,20);cue('shrine');save()
 announce(offline?'Restored · Saving unavailable':'Heart bound · Checkpoint saved')
}
function save(){
 memory.at=room;memory.deaths=deaths
 try{const raw=JSON.stringify(memory);localStorage.setItem(saveKey,raw);saved=true;offline=false;localStorage.setItem(saveKey+'.backup',raw)}catch{offline=true}
}
function announce(text,time=180){hint=text;hintTime=time}
function capacity(){return memory.heart?7:6}
function enter(n,retry=false,back=false){
 const previous=room
 judgment=null;room=n;age=0;shots=[];fx=[];shake=freeze=look=hintTime=0
 const fresh=!p||n===3||retry||n===4
 const x=back?443:32,y=layouts[n][back?[0,3,2][n]:0][1]
 p={x,y,burstTime:0,charge:0,soul:0,dashQueue:0,parryQueue:0,dive:false,vx:0,vy:0,face:back?-1:1,hp:fresh?capacity():p.hp,heal:fresh?2:p.heal,inv:0,atk:0,dash:0,cd:0,ground:true,safe:[x,y],grace:6,buffer:0,air:1,parry:0,guard:0,combo:0,chain:0,queue:0,counter:0,land:0,ritual:0}
 if(retry&&memory.at===n&&validAnchor(n,memory.anchor)){
  [p.x,p.y]=memory.anchor;p.safe=[p.x,p.y];p.face=p.x>320?-1:1
 }
 if(n===1&&previous===2&&!retry){p.x=215;p.y=78;p.safe=[215,78]}
 memory.anchor=[p.x,p.y]
 enemies=(memory.clear.includes(n)&&n!==3?[]:spawns[n]).map(([x,i,k=0])=>{
 let [l,y,w]=layouts[n][i],hp=[4,3,32,5][k]
 return {x,y,k,hp,max:hp,l:l+11,r:l+w-11,face:-1,wait:50,wind:0,hit:0,swing:0,count:0,stun:0,phase:1}
 })
 if(!memory.seen.includes(n))memory.seen.push(n)
 if(n===3)memory.clear=memory.clear.filter(i=>i!==3)
 if(n===3)announce('“I buried my name so death could never call me.”',132)
 if(n===4)announce(memory.feather?'The water remembers. Your blood is restored.':'Stand beneath the feather and press E.')
 if(n===1&&memory.feather)announce('Jump twice to the high arch. Press E to descend.')
 screen('play');save();score();if(retry)burst(p.x,p.y-28,gold,16)
}
function objective(){
 if(room===3)return 'Break the crown'
 if(room===4)return memory.feather?'Return left to the high arch':'Claim the feather at the altar'
 if(enemies.length)return 'Defeat the guardians'
 if(room===1&&memory.feather)return 'Double jump to the arch · E'
 return ['Follow the eclipse east','Seek the feather east','Enter the court to the east'][room]
}
function travel(){
 if(!p.ground)return false
 const use=tap.KeyE,near=x=>abs(x-p.x)<28
 if(use&&room===4&&near(240)){
  if(memory.feather){lightShrine(240,218);return false}
  memory.anchor=[240,218]
  memory.feather=true;save();p.ritual=30;burst(240,186,gold,35);cue('shrine')
  announce('Feather of Return  ·  Jump again in midair. Go left.',260)
 }
 if(use&&room===0&&p.y===112&&!memory.heart){
  memory.heart=true;p.hp=capacity();save();cue('shrine');burst(p.x,p.y,gold,26)
  announce('A mother’s heart  ·  “Let him live my years.”  +1 health',245)
 }
 if(use&&room===1&&p.y===78){
  if(!memory.feather||enemies.length)announce('The arch awaits the feather and silence.')
  else {enter(2);return true}
 }
 if(use&&room===2&&near(35)){enter(1);return true}
 if(use&&room===2&&near(407)&&!enemies.length){memory.shortcut=true;enter(4);return true}
 if(use&&room===4&&near(416)&&memory.shortcut){enter(2,false,true);return true}
 if(p.x<=6&&room===1){enter(0,false,true);return true}
 if(p.x<=6&&room===4){enter(1,false,true);return true}
 if(!enemies.length&&p.x>=474&&[0,1,2].includes(room)){enter([1,4,3][room]);return true}
 return false
}
