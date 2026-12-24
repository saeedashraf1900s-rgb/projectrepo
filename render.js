const gold='#e7ac58',bone='#fff2ca',ink='#0c0912',red='#c41931',aqua='#69efe0'
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),w,h)}
function poly(col,...pts){c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(round(pts[i]),round(pts[i+1]));c.fill()}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,g)}
function label(s,x,y,size=8,col=bone){c.font='bold '+size+'px Georgia';c.textAlign='center';c.fillStyle=ink;c.fillText(s,x+1,y+1);c.fillStyle=col;c.fillText(s,x,y)}
function figure(e){
 let hero=e===p,b=e.k==2,m=e.k==1,atk=hero?e.atk>8&&e.atk<19:e.swing&&!e.cast,t=clock*.16,
 step=hero?!e.ground?4:e.walk?5*sin(t):0:e.wind?0:2*sin(t),light=hero?bone:m?aqua:gold,dark=hero?'#b9a17c':'#876044'
 c.save();c.translate(round(e.x),round(e.y));c.scale(e.face*(b?2.2:1),b?2.2:1)
 if(hero&&e.inv&&clock%6<3)c.globalAlpha=.46
 if(e.hit&&!reduced)c.filter='brightness(4)'
 if(e.dash)c.scale(1,.63)
 if(hero&&p.land)c.scale(1.08,.92)
 if(hero&&(p.parry||p.counter||p.ritual)){
 glow(1,-21,26,'#42ead879')
 if(p.parry)poly(aqua,8,-40,18,-32,21,-16,10,-4,18,-19,15,-31)
 }
 if(b){
 if(age<95)c.globalAlpha=clamp(age/80,.08,1)
 glow(0,-35,24,e.phase===2?'#f20b27aa':'#f5ad3866')
 for(let i=0;i<32;i++){
 let a=i*Math.PI/16
 rect(cos(a)*16,-34+sin(a)*16,1,1,e.phase===2?'#ff4833':gold)
 }
 poly('#5b1023',-4,-27,-16,-15,-21+sin(t)*2,0,-7,-6,3,-18)
 for(let i=-2;i<=2;i++)rect(i*2,-44+abs(i),1,9,gold)
 }
 for(let f of [-1,1]){
 let u=f*(4+step)
 poly(ink,-5,-15,5,-15,u+2,0,u-3,0)
 rect(u-2,-8,3,7,dark);rect(u-2,-6,3,1,light);rect(u-2,-2,6,2,ink);rect(u,-2,3,1,light)
 }
 c.translate(0,round(sin(t*.42)))
 if(hero){
 let w=sin(t)*3
 poly('#720c25',1,-29,-10,-28,-22,-23+w,-34,-26+w,-24,-19+w,-11,-17,-3,-9)
 poly('#fa2636',1,-29,-12,-28,-23,-22+w,-34,-26+w,-22,-20+w,-10,-25,0,-23)
 poly(red,-4,-24,-13,-16,-26,-13+w,-16,-13,-9,-15,-3,-18)
 }
 poly(ink,-8,-27,7,-27,5,-18,10,-7,0,-10,-10,-5,-5,-17)
 poly(dark,-4,-17,4,-18,7,-9,0,-11,-8,-7)
 poly(light,-3,-17,2,-17,-2,-10,-7,-8)
 rect(-5,-18,10,2,gold);rect(-1,-17,3,8,red)
 for(let j=0;j<3;j++)rect(-4,-24+j*2,8-j,1,dark)
 poly(gold,-9,-27,8,-27,1,-21,-6,-24);poly(ink,-6,-26,6,-26,1,-23)
 rect(-8,-25,4,7,dark);rect(-9,-23,5,2,light)
 if(hero){
 poly(ink,-7,-28,-5,-37,1,-40,7,-36,10,-31,5,-27)
 poly(bone,-8,-27,-5,-37,1,-39,6,-36,10,-32,6,-33,3,-29,0,-31)
 poly('#a98e72',-8,-27,-5,-36,2,-38,-2,-35,-1,-31)
 poly(ink,-2,-34,6,-35,3,-32,1,-32);rect(2,-34,2,1,aqua)
 poly('#73212c',-6,-26,-8,-22,-9,-13,-13,-8,-9,-10,-8,-6,-3,-14)
 rect(-6,-29,12,3,red);rect(-4,-29,9,1,'#ff5740')
 }else{
 poly(ink,-10,-23,-6,-36,6,-36,7,-27,1,-26,-3,-30)
 if(m){for(let i=0;i<4;i++)rect(-5,-36+2*i,11-i,1,i==2?ink:dark)}
 else{
 poly(ink,-5,-34,-8,-46,-2,-38,2,-37,3,-46,6,-35,14,-32,13,-30,3,-29)
 poly(gold,-7,-44,-3,-36,-5,-35);rect(-6,-36,11,1,gold)
 for(let i=0;i<5;i++)rect(-6-i,-34+2*i,3,1,gold)
 }
 rect(2,-33,4,1,e.wind?bone:m?aqua:'#ff4226')
 }
 if(e.wind){glow(7,-32,19,'#ff3e18');label('!',0,-46,10)}
 if(hero&&atk&&p.combo===2){c.translate(0,-45);c.scale(1,-1)}
 if(atk){
 poly(hero?(p.power>1?'#73ffeda8':'#ffdc8b99'):'#ff331688',4,-23,19,-44,35,-37,43,-23,39,-10,19,-4)
 poly(hero?bone:'#ff7a41',12,-45,32,-41,42,-31,44,-20,39,-11,28,-6,37,-13,39,-25,31,-37)
 }
 if(!m){
 c.save();c.translate(7,-20);c.rotate(atk?-.12:e.wind||e.atk>18?-1.65:hero?p.parry?-1.2:.46:.52)
 rect(-3,-1,13,2,gold);rect(5,-4,2,8,gold)
 poly(dark,7,-1,18,-1,25,-6,32,-6,36,-11,34,-3,26,-2,19,2,7,2)
 poly(light,7,1,18,0,25,-4,33,-5,36,-11,34,-3,25,-2,19,2,7,2);c.restore()
 }
 rect(4,-24,4,6,dark);rect(5,-21,5,2,light);c.restore()
}

function floor(x,y,w){
 c.save();c.beginPath();c.rect(x,y,w,100);c.clip()
 rect(x,y,w,100,ink)
 for(let j=0;j<6;j++)for(let i=-1;i<w/24;i++){
 let a=x+i*24+j%2*12,h=y+11*j,k=abs(sin(a*19+h))
 rect(a,h,23,10,k>.5?'#302331':'#231d29');rect(a,h,23,1,'#594049')
 rect(a,h,1,9,'#49333d');rect(a+3,h+2,6*k,1,'#49333d')
 poly(ink,a+18,h,a+14,h+5,a+17,h+4,a+14,h+10,a+19,h+3,a+16,h+4)
 }
 rect(x,y,w,2,'#d49769');rect(x,y+3,w,1,'#7b4941');rect(x,y+9,w,5,'#140f17')
 for(let i=x;i<x+w;i+=8)poly('#976044',i,y+10,i+6,y+10,i+3,y+13)
 let g=c.createLinearGradient(0,y,0,y+46);g.addColorStop(0,'transparent');g.addColorStop(1,'#05040a');rect(x,y,w,110,g);c.restore()
}
function flame(x,y){
 rect(x-3,y-25,6,25,ink);rect(x-2,y-24,1,23,'#9a6240')
 poly(gold,x-8,y-26,x+8,y-26,x+3,y-21,x-3,y-21)
 glow(x,y-31,29,'#ff5009bb')
 for(let j=-4;j<=4;j++)rect(x+j,y-26,1,-9+abs(j)+round(3*sin(clock*.18+j*3)),abs(j)<2?'#ffeb87':'#ff6520')
}
function draw(){
 let title=mode=='title'||mode=='help'&&prior=='title',im=bg[title||room<2?0:room===4?2:1]
 c.save();rect(0,0,480,270,ink)
 if(!title&&shake&&!reduced)c.translate(round((random()-.5)*shake),round((random()-.5)*shake))
 if(im.naturalWidth)c.drawImage(im,title?0:-14-round(reduced?0:look),0,title?534:508,title?300:286)
 if(!title){
 rect(0,0,480,270,'#08051355')

 if(room===4||room===2){
 for(let i=0;i<28;i++){
 let u=round(sin(clock*.035+i*.7)*3)
 c.drawImage(c.canvas,0,204-i,480,1,u,206+i,480,1)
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
 if(room===4){glow(240,180,32,'#efb95988');for(let i=-2;i<=2;i++)flame(240+i*15,224+abs(i)*3)}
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
 if(e.k!=2){rect(e.x-11,e.y-61,22,4,ink);rect(e.x-10,e.y-60,20*e.hp/e.max,2,'#eb4845')}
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
 if(age<135)label(names[room].toUpperCase(),240,22,11)
 if(memory.feather)label('◆',40,39,9,p.air?aqua:ink)
 if(p.parry||p.guard)rect(14,28,98*(1-p.guard/35),1,gold)
 let prompt=room===4&&abs(p.x-240)<28&&!memory.feather?'E   ·   Take the feather':
 room===0&&p.y===112&&!memory.heart?'E   ·   Remember her':
 room===1&&p.y===78?'E   ·   Descend':
 room===2&&abs(p.x-35)<28?'E   ·   Return to the arch':
 room===2&&abs(p.x-407)<28&&!enemies.length?'E   ·   Open ferry to sanctuary':
 room===4&&memory.shortcut&&abs(p.x-416)<28?'E   ·   Ferry to lake':''
 if(prompt||hintTime){
 let line=prompt||hint,w=line.length*4.7+18
 rect(240-w/2,30,w,16,'#090714df');label(line,240,41,9,bone)
 }
 if(room!==3&&(room!==0||age>=420))label(objective(),240,253,9,gold)
 if(room==0&&age<420)label('A D   Move      SPACE   Jump      J   Strike      K   Dash      L   Parry      H   Heal',240,253,8,gold)
 if(p.inv>55&&!reduced)rect(0,0,480,270,'#bf071e44')
 }
 for(let i=0;i<(reduced?12:66);i++){
 let x=(i*137+clock*.12+sin(clock*.012+i)*11)%480,y=270-((i*79+clock*(.1+i%5*.045))%270)
 c.globalAlpha=.55+.38*sin(i+clock*.04);rect(x,y,i%11?1:2,1,!title&&room>=2&&room!==3?'#9fffee':i%3?'#ff7138':'#ffd682')
 }
 c.restore()
}
loadGame();screen('title')
let last=performance.now(),acc=0
function loop(t){
 controller();acc+=min(80,t-last);last=t
 while(acc>=1000/60){clock++;if(mode=='play')update();acc-=1000/60}
 draw();requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
