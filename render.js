const gold='#e7ac58',bone='#fff2ca',ink='#0c0912',red='#c41931',aqua='#69efe0'
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),w,h)}
function poly(col,...pts){c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(round(pts[i]),round(pts[i+1]));c.fill()}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,g)}
function label(s,x,y,size=8,col=bone){c.font='bold '+size+'px Georgia';c.textAlign='center';c.fillStyle=ink;c.fillText(s,x+1,y+1);c.fillStyle=col;c.fillText(s,x,y)}
// Source bounds, foot pivot X and displayed height in world units.
const frames=[
 [8,0,285,278,148,49],[325,22,250,255,470,46],
 [655,28,253,240,794,43],[968,34,269,244,1126,44],
 [18,304,264,251,155,44],[328,294,222,296,459,52],
 [616,300,251,289,759,52],[906,370,348,219,1052,38],
 [32,593,245,307,119,52],[299,626,321,271,414,46],
 [640,608,224,291,753,51],[940,616,314,283,1052,50],
 [0,905,286,337,125,94],[289,899,279,342,446,98],
 [574,940,375,301,730,84],[950,905,304,342,1087,97]
]
function figure(e){
 const hero=e===p,boss=e.k===2,priest=e.k===1
 const attacking=hero?e.atk>=10&&e.atk<=16:e.swing&&!e.cast
 const moving=hero&&abs(p.walk)>.12
 let frame
 if(hero){
  if(e.dive)frame=7
  else if(e.charge)frame=6
  else if(e.dash)frame=4
  else if(e.atk>16||p.parry)frame=6
  else if(attacking)frame=7
  else if(!e.ground)frame=e.vy<0?4:5
  else frame=moving?[1,3,2,3][Math.floor(clock/5)%4]:0
 }else if(boss)frame=e.cast&&(e.wind||e.swing)?15:e.wind?13:e.swing?14:12
 else if(priest)frame=e.wind||e.swing?11:10
 else frame=attacking?9:8
 const [sx,sy,sw,sh,pivot,h]=frames[frame]
 const scale=h/sh, idle=!moving&&!attacking&&!e.wind
 c.save()
 c.translate(round(e.x),round(e.y))
 c.scale(e.face,1)
 if(!hero||p.ground){
  c.fillStyle='#05040bcc';c.beginPath();c.ellipse(0,0,boss?27:13,2,0,0,Math.PI*2);c.fill()
 }
 if(boss){
  glow(0,-71,42,e.phase===2?'#ff210b99':'#e98b3466')
  if(age<80)c.globalAlpha=.12+.88*age/80
 }
 if(hero){
  if(p.ritual&&p.ground&&!p.atk)c.translate(0,2*sin(p.ritual*.12))
  if(p.burstTime){
   c.save();c.globalAlpha=p.burstTime/16;c.strokeStyle=aqua;c.lineWidth=1.6
   c.beginPath();c.ellipse(0,-15,68*(1-p.burstTime/18),21,0,0,Math.PI*2);c.stroke();c.restore()
  }
  if(e.charge){
   rect(-12,-57,24,2,ink);rect(-12,-57,round(min(24,e.charge)),2,e.charge>=24?aqua:gold)
  }
  glow(0,-25,32,'#ff9a472b')
  if(p.ritual||p.counter||p.parry)glow(1,-22,32,'#56fff79c')
  if(p.inv&&!reduced)c.globalAlpha=.7+.28*cos(clock*.6)
  if(p.land)c.scale(1.04,.94)
  if(e.charge)glow(0,-29,e.charge*.72,'#ffe58baa')
  if(e.dive){c.translate(-15,-20);c.rotate(1.2)}
  if(e.dash){c.translate(0,-2);if(!reduced&&bg[3].naturalWidth){c.save();for(let i=1;i<=3;i++){c.globalAlpha=.36/i;c.drawImage(bg[3],sx,sy,sw,sh,(sx-pivot)*scale-i*9,-h+1,sw*scale,h)}c.restore()}}
 }
 if(!hero&&!reduced&&e.hit)c.translate(-e.hit*.32,0)
 if(e.k===3){
  glow(0,-27,19,'#e797263a')
  if(!e.swing&&!e.wind&&!e.stun){
   c.fillStyle='#31222a';c.strokeStyle=gold;c.lineWidth=1;c.beginPath();c.ellipse(10,-22,7,14,-.12,0,Math.PI*2);c.fill();c.stroke()
  }
 }
 if(e.wind){
  const hot=e.wind<10
  glow(8,-h*.65,hot?30:19,hot?'#ff1900cb':'#ff9c3080')
  label('!',0,-h-13,12,hot?bone:gold)
  if(!boss&&!priest)c.rotate(-.18)
 }
 if(idle)c.scale(1,1+.012*sin(clock*.075+e.x*.01))
 if(e.hit&&!reduced)c.filter='brightness(2.3)'
 if(bg[3].naturalWidth)c.drawImage(bg[3],sx,sy,sw,sh,(sx-pivot)*scale,-h+1,sw*scale,h)
 if(attacking){
  const radius=hero?(p.heavy?48:44):boss?69:36
  c.strokeStyle=hero?(p.power>1?aqua:bone):'#ff7e42'
  c.lineWidth=hero?(p.heavy?3:1.3):2
  c.globalAlpha=hero?(p.atk-9)/7:e.swing/12
  c.beginPath();c.arc(0,-h*.54,radius,-.83,.29);c.stroke()
 }
 if(hero&&p.parry){
  c.strokeStyle=aqua;c.lineWidth=1.5;c.beginPath();c.arc(0,-22,23,-1.3,1.3);c.stroke()
 }
 c.restore()
}
function floor(x,y,w){
 const bridge=bg[4]
 rect(x,y,w,128,ink)
 if(!bridge.naturalWidth)return
 const span=w>190?240:Math.max(146,w)
 c.save();c.beginPath();c.rect(x,y,w,122);c.clip()
 for(let left=x+(w-span)/2-2*span;left<x+w;left+=span){
  if(left+span<=x)continue
  c.drawImage(bridge,0,14,bridge.naturalWidth,bridge.naturalHeight-14,left,y,span,span*.33)
 }
 c.restore()
}
function flame(x,y){
 rect(x-2,y-23,4,23,ink)
 rect(x-1,y-22,1,21,'#96512b')
 for(let i=0;i<4;i++)rect(x-3,y-4-i*5,6,1,'#a9723d')
 poly(ink,x-7,y-27,x+7,y-27,x+3,y-20,x-3,y-20)
 rect(x-7,y-27,14,1,gold)
 glow(x,y-31,30+sin(clock*.18)*2,'#ff5500c9')
 for(let i=0;i<5;i++){
  let a=clock*.16+i*4,u=x+sin(a)*3
  poly(i<3?'#fb5314':'#ffdb69',x-4+i*.6,y-27,u-1,y-34,u+sin(a)*2,y-40+4*cos(a),u+2,y-33,x+4-i*.6,y-27)
 }
}
// Rebuild only on room/presentation changes. The lake samples this layer
// instead of copying from the active canvas into itself on every scanline.
let backdrop
function backgroundLayer(image,title){
 if(backdrop?.image===image&&backdrop.title===title)return backdrop.canvas
 const canvas=document.createElement('canvas')
 canvas.width=title?1602:1524;canvas.height=title?900:858
 const layer=canvas.getContext('2d')
 layer.drawImage(image,0,0,canvas.width,canvas.height)
 if(!title){layer.fillStyle='#08051355';layer.fillRect(0,0,canvas.width,canvas.height)}
 backdrop={image,title,canvas}
 return canvas
}
function draw(){
 let title=mode=='title'||mode=='help'&&prior=='title',im=bg[title||room<2?0:room===4?2:1]
 c.save();c.scale(3,3);rect(0,0,480,270,ink)
 if(!title&&shake&&!reduced)c.translate(round((random()-.5)*shake),round((random()-.5)*shake))
 const offset=title?0:-14-round(reduced?0:look)
 const layer=im.naturalWidth?backgroundLayer(im,title):null
 if(layer)c.drawImage(layer,offset,0,layer.width/3,layer.height/3)
 if(!title){

 if(room===4||room===2){
 for(let i=0;i<28;i++){
 let u=round(sin(clock*.035+i*.7)*3)
 if(layer)c.drawImage(layer,-offset*3,(204-i)*3,1440,3,u,206+i,480,1)
 rect(0,206+i,480,1,'#06213290')
 }
 }
 for(let [x,y,w] of layouts[room]){
 if(y===78||y===112){
 for(let end of [x+5,x+w-7]){
 for(let i=0;i<y;i+=6){
 rect(end,i,3,5,ink);rect(end+1,i+1,1,3,'#815037');rect(end+1,i+4,1,3,ink)
 }
 rect(end-2,y-3,7,4,'#754430');rect(end,y-2,3,1,gold)
 }
 c.save();c.beginPath();c.rect(x,y,w,14);c.clip();floor(x,y,w);c.restore()}
 else floor(x,y,w)
 }
 flame(15,layouts[room][0][1]);flame(462,layouts[room][room===1?3:room===2?2:0][1])
 if(room===4){
  const lit=memory.feather
  if(lit){
   glow(240,190,40,'#35e2ce88')
   for(let i=0;i<12;i++)rect(240+sin(i*21+clock*.02)*24,214-(clock*.48+i*9)%63,1,1,gold)
  }
  label('☥',240,191+sin(clock*.06)*2,15,lit?aqua:gold)
  glow(240,180,32,'#efb95988');for(let i of [-1,1])flame(240+i*36,218)}
 if(room===1){
 rect(200,46,30,32,ink);rect(197,44,36,3,gold)
 for(let x of [200,227])rect(x,46,3,32,'#ac7845')
 glow(215,62,18,memory.feather?'#29ffeab0':'#ff640d77');label('◆',215,65,10)
 }
 if(!room&&!memory.heart){glow(118,99,18,'#ff3232');label('♥',118,102,13)}
 if(!enemies.length&&room<3){glow(468,180,28,'#ffac44aa');label('➤',469,layouts[room][[0,3,2][room]][1]-45,13)}
 if(room===1||room===4)label('◀',13,166,10)
 if(judgment){
 let {life,x}=judgment
 if(life>12){
 rect(x-23,0,46,215,'#e789381c')
 for(let f of [-1,1])rect(x+f*23,0,1,215,'#eeba78a0')
 rect(x-23,211,46,3,red);rect(x-23,211,58-life,3,bone)
 label('◆',x,110+sin(clock*.13)*4,12,gold)
 }else{
 let w=round(life*1.9)
 rect(x-w,0,w*2,215,reduced?'#b04b2c88':'#ff591eaa')
 rect(x-w/2,0,w,215,reduced?gold:bone)
 }
 }
 for(let e of enemies){
 figure(e)
 if(e.k!=2&&!e.wind){rect(e.x-11,e.y-61,22,4,ink);rect(e.x-10,e.y-60,20*e.hp/e.max,2,'#eb4845')}
 else{label('THE SUNLESS KING',240,244,9,gold);rect(110,249,260,6,gold);rect(111,250,258,4,ink);rect(111,250,258*e.hp/e.max,4,red)}
 }
 figure(p)
 for(let s of shots){glow(s.x,s.y,13,'#ff3300');rect(s.x-3,s.y-3,6,6,'#ff5123');rect(s.x-2,s.y-2,4,4,bone)}
 for(let z of fx)rect(z.x,z.y,2,2,z.col)
 let width=capacity()*16+6
 rect(11,13,width,10,ink);rect(11,13,width,1,gold);rect(11,22,width,1,gold)
 for(let x of [11,10+width]){
 poly(gold,x-4,18,x,12,x+4,18,x,24);rect(x-1,17,2,2,ink)
 }
 for(let i=0;i<capacity();i++){rect(15+i*16,15,15,6,i<p.hp?red:'#38222b');if(i<p.hp)rect(15+i*16,15,15,1,'#ff7261')}
 rect(14,25,(width-5)*(1-p.cd/tuning.cooldown),2,aqua)
 for(let i=0;i<2;i++){let x=18+i*10;rect(x-2,31,4,2,gold);rect(x-3,33,6,7,gold);rect(x-2,34,4,5,i<p.heal?'#cf2032':ink)}
 for(let i=0;i<3;i++)label('◆',58+i*9,38,8,p.soul>i?gold:'#624544')
 if(p.soul===3)label(keyName('KeyR')+' · SUN BURST',101,38,6.5,gold)
 if(age<135)label(names[room].toUpperCase(),240,22,11)
 if(memory.feather)label('◆',40,39,9,p.air?aqua:ink)
 if(p.parry||p.guard)rect(14,28,98*(1-p.guard/35),1,gold)
 let prompt=room===4&&abs(p.x-240)<28&&!memory.feather?'E   ·   Take the feather':
 room===0&&p.y===112&&!memory.heart?'E   ·   Remember her':
 room===1&&p.y===78?'E   ·   Descend':
 room===2&&abs(p.x-35)<28?'E   ·   Return to the arch':
 room===2&&abs(p.x-407)<28&&!enemies.length?'E   ·   Open ferry to sanctuary':
 room===4&&memory.shortcut&&abs(p.x-416)<28?'E   ·   Ferry to lake':''
 if(room===4&&memory.feather&&abs(p.x-240)<28)prompt='E · Rest at the heart shrine'
 if(prompt||hintTime){
 let line=promptFor(p.ritual&&hintTime?hint:prompt||hint),w=line.length*4.7+18
 rect(240-w/2,30,w,16,'#090714df');label(line,240,41,9,bone)
 }
 if(room!==3)rect(0,242,480,28,'#06040bd9')
 if(room!==3&&(room!==0||age>=420))label(promptFor(objective()),240,253,9,gold)
 if(room==0&&age<420)label(['Space','KeyJ','KeyU','KeyK','KeyL','KeyH'].map((k,i)=>keyName(k)+' '+['Jump','Strike','Heavy','Dash','Parry','Heal'][i]).join('    '),240,255,8,gold)
 if(p.inv>55&&!reduced)rect(0,0,480,270,'#bf071e44')
 }
 for(let i=0;i<(reduced?12:66);i++){
 let x=(i*137+clock*.12+sin(clock*.012+i)*11)%480,y=270-((i*79+clock*(.1+i%5*.045))%270)
 c.globalAlpha=.55+.38*sin(i+clock*.04);rect(x,y,i%11?1:2,1,!title&&room>=2&&room!==3?'#9fffee':i%3?'#ff7138':'#ffd682')
 }
 c.restore()
}
c.canvas.width=1440;c.canvas.height=810
preferences();loadGame();screen('title')
let last=performance.now(),acc=0
function loop(t){
 controller();acc+=min(80,t-last);last=t
 while(acc>=1000/60){clock++;if(mode=='play')update();acc-=1000/60}
 draw();requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
