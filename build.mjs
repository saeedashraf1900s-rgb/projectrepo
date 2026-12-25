import {readFileSync,writeFileSync} from 'node:fs'
import {Script} from 'node:vm'
const read=name=>readFileSync(name,'utf8')
const code=['ui','world','combat','render'].map(n=>read(n+'.js')).join('\n')
new Script(code)
let html=read('shell.html')+'<script>\n'+code+'\n</script></html>'
for(const name of ['SKY','TOMB','MOON','CAST','BRIDGE']){
 const image=readFileSync('art/'+name+'.png')
 if(image.toString('ascii',1,4)!=='PNG')throw Error('Invalid background '+name)
 html=html.replace("'"+name+"'","'"+image.toString('base64')+"'")
}
for(const id of ['ash','king','fx','impact','dash','slash','shrine']){
 const clip=readFileSync('audio/'+id+'.mp3')
 if(!clip.length)throw Error('Missing audio '+id)
 html=html.replace('@'+id+'@',clip.toString('base64'))
}
writeFileSync('DUAT.html',html)
