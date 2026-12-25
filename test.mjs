import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
const source=['ui','world','combat','render'].map(n=>readFileSync(n+'.js','utf8')).join('\n')
const store=new Map()
const ctx=new Proxy({canvas:{},createRadialGradient:gradient,createLinearGradient:gradient},{get:(t,k)=>t[k]||(()=>{})})
function gradient(){return {addColorStop(){}}}
const api={navigator:{getGamepads:()=>[]},console,assert,document:{querySelector:()=>({getContext:()=>ctx,focus(){},querySelectorAll:()=>[]})},Image:class{},performance,requestAnimationFrame(){},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}}
const test=String.raw`
function tick(actions='',pressed=''){
 keys={};tap={}
 for(let k of actions)keys[k===' '?'Space':'Key'+k]=1
 for(let k of pressed)tap[k===' '?'Space':'Key'+k]=1
 clock++;update()
 if(clock%15===0)draw()
}
function check(cond){if(!cond)throw Error(JSON.stringify({room,mode,p,enemies,age}))}
function until(done,move,n=600){
 for(let i=0;i<n&&!done();i++){check(mode==='play');move(i)}
 check(done())
}
function walk(x){until(()=>abs(p.x-x)<2,()=>tick(p.x<x?'D':'A'));tick();tick()}
function jump(x,twice=false){
 tick(' ',' ')
 until(()=>p.ground,i=>tick(' '+(abs(x-p.x)<3?'':p.x<x?'D':'A'),twice&&i===19?' ':''),110)
}
function fight(){
 until(()=>!enemies.length,()=>{
 const e=enemies[0],dx=e.x-p.x
 const move=Math.abs(dx)>28?(dx>0?'D':'A'):''
 const strike=Math.abs(dx)<42?'J':''
 tick(move+strike,p.hp<=3&&p.heal?'H':e.wind===5?'L':'')
 },1600)
}
function exit(right=true){const old=room;until(()=>room!==old,()=>tick(right?'D':'A'))}
// Verify falling and dodging independently of route automation.
enter(1,true);p.x=136;p.y=273;p.vy=5;tick()
check(p.hp===5&&p.x===32&&p.y===217)
enter(0,true);tick('','K');harm(1);check(p.hp===6&&p.dash)
enter(0,true);p.hp=3;tick('','H');check(p.hp===6&&p.heal===1)
enter(0,true)
tick(' ',' ');for(let i=0;i<15;i++)tick()
check(p.y>175)
enter(0,true);tick(' ',' ');for(let i=0;i<20;i++)tick(' ')
check(p.y<155)
enter(0,true);tick('','L');harm(1,false,enemies[0]);check(p.hp===6&&p.counter&&enemies[0].stun)
enter(0,true);fight();exit()
check(room===1)
walk(107);jump(184);check(p.y===179)
until(()=>enemies.length===1,()=>tick('J'))
walk(249);jump(324);check(p.y===148)
until(()=>!enemies.length,()=>tick('J'))
walk(365);jump(431);exit()
check(room===4);walk(240);tick('','E');check(memory.feather)
memory=blank();loadGame();check(memory.feather&&memory.at===4)
exit(false);walk(410);jump(331);check(p.y===148)
walk(304);jump(214);check(p.y===179)
jump(214,true);check(p.y===78)
walk(115);jump(48);exit(false)
check(room===0);walk(118);jump(118,true);tick('','E');check(capacity()===7)
exit();walk(106);jump(210,true);if(p.y!==78)jump(215,true)
check(p.y===78);tick('','E');check(room===2)
until(()=>enemies.length===1,()=>tick(p.x<100?'D':'J'))
walk(161);jump(254);walk(293);jump(388)
fight()
walk(407);tick('','E');check(room===4&&memory.shortcut);walk(415);tick('','E');check(room===2)
exit();check(room===3);until(()=>mode==='dead',()=>tick(),2500)
enter(room,true);check(p.hp===7&&p.heal===2);fight()
until(()=>mode==='win',()=>tick())
enter(3,true);age=100;enemies[0].hp=16
until(()=>!!judgment,()=>tick())
check(judgment.life>40)
const before=p.hp
until(()=>judgment.life===12,()=>tick())
check(p.hp===before-1)
enter(3,true);age=100;enemies[0].hp=16
until(()=>!!judgment,()=>tick())
until(()=>judgment.life===12,()=>tick('D'))
check(p.hp===capacity())
memory.heart=false
enter(3,true);fight();until(()=>mode==='win',()=>tick())
localStorage.setItem(saveKey,'{');memory=blank();loadGame();check(saved&&memory.feather);localStorage.setItem(saveKey+'.backup','{');loadGame()
check(offline&&memory.at===0)
setSlot(2);enter(4,true);p.x=240;tick('','E');tick('','E')
check(memory.feather&&memory.anchor[0]===240);setSlot(3);check(!saved)
setSlot(2);enter(4,true);check(p.x===240&&p.hp===6)
enter(0,true);tick('U','U');for(let i=0;i<24;i++)tick('U');tick()
check(p.heavy&&p.power===5)
enter(0,true);p.soul=3;enemies[0].x=61;tick('','R');check(p.soul===0&&p.burstTime===16&&enemies.length===1);while(freeze)tick();tick();check(p.burstTime===15)
enter(0,true);tick(' ',' ');for(let i=0;i<9;i++)tick(' ');tick('S','J');check(p.dive);until(()=>p.ground,()=>tick());check(!p.dive)
enter(0,true);p.cd=4;tick('','K');for(let i=0;i<3;i++)tick();check(p.dash)
enter(0,true);const pad={id:'Sony 054c Wireless Controller',index:2,axes:[1,0],buttons:Array.from({length:18},()=>({pressed:false}))}
navigator.getGamepads=()=>[null,null,pad];controller();check(device==='ps'&&keys.KeyD)
pad.buttons[0].pressed=true;controller();check(tap.Space);tap={};controller();check(!tap.Space)
enter(1);controller();check(keys.KeyD)
navigator.getGamepads=()=>[];controller();check(mode==='pause'&&!keys.KeyD)
enter(0,true);binding=3;capture('key','KeyZ');preferences();check(logical('KeyZ')==='KeyJ')
c.canvas.getBoundingClientRect=()=>({left:0,width:480})
c.canvas.onpointerdown({button:2,clientX:1,preventDefault(){}})
check(tap.KeyU&&p.face===-1);onpointerup({button:2});check(!keys.KeyU)
pad.id='Xbox';pad.axes=[0,0];pad.buttons[0].pressed=false;pad.buttons[4].pressed=true
navigator.getGamepads=()=>[pad];controller();check(device==='pad'&&tap.KeyL)
const press=code=>onkeydown({code,preventDefault(){}})
press('KeyD');check(keys.KeyD);enter(1);check(keys.KeyD);onkeyup({code:'KeyD'});check(!keys.KeyD)
press('KeyZ');check(tap.KeyJ);onkeyup({code:'KeyZ'})
press('Escape');check(mode==='pause');screen('play');check(!tap.KeyJ)
console.log('PASS • simulated controllers, disconnect, mouse, remap, shrine, slots, charged strike, burst, dive, buffered dodge')
console.log('PASS • full route, both relics, save reload, ferry, death, boss and ending',clock,'ticks')
`
runInNewContext(source+test,api,{timeout:6000})
