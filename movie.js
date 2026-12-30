// Read the movie index and copy only audio samples into a standalone file.
async function movieAudio(file,progress,readPart=part=>part.arrayBuffer()){
 const read=async(p,n)=>{
  if(!Number.isSafeInteger(p+n)||p<0||n<0||p+n>file.size)throw Error('Bad movie range')
  return new Uint8Array(await readPart(file.slice(p,p+n)))
 }
 const u=(b,i)=>new DataView(b.buffer,b.byteOffset,b.length).getUint32(i)
 const wide=(b,i)=>u(b,i)*4294967296+u(b,i+4)
 const str=(b,i)=>String.fromCharCode(...b.subarray(i,i+4))
 const put=(b,i,n)=>new DataView(b.buffer,b.byteOffset,b.length).setUint32(i,n)
 function box(b,i,end){
  let n=u(b,i)||end-i,h=8
  if(n===1){n=wide(b,i+8);h=16}
  if(n<h||i+n>end)throw Error('Incomplete movie')
  return {kind:str(b,i+4),n,h}
 }
 let m,header,ft=new Uint8Array()
 for(let i=0;i<file.size;){
  const b=await read(i,Math.min(16,file.size-i)),a=box(b,0,file.size-i)
  if(a.kind==='ftyp'&&a.n<4096)ft=await read(i,a.n)
  if(a.kind==='moov'){
   if(a.n>33554432)throw Error('Movie index too large')
   m=await read(i,a.n);header=a.h;break
  }
  i+=a.n
 }
 if(!m)throw Error('Missing movie index')
 function children({start,end},type){
  const list=[]
  for(let i=start;i+8<=end;){
   const {kind,n,h}=box(m,i,end)
   if(kind===type)list.push({i,start:i+h,end:i+n})
   i+=n
  }
  return list
 }
 const child=(p,t)=>children(p,t)[0]
 const root={start:header,end:m.length}
 if(child(root,'mvex'))throw Error('Fragmented movie')
 const tracks=children(root,'trak')
 const audio=tracks.filter(t=>{
  const md=child(t,'mdia'),hd=md&&child(md,'hdlr')
  return hd&&str(m,hd.start+8)==='soun'
 })
 if(!audio.length)throw Error('No audio track')
 const track=audio.find(t=>m[child(t,'tkhd').start+3]&1)||audio[0]
 for(const t of tracks)if(t!==track)m.set([102,114,101,101],t.i+4)
 const table=child(child(child(track,'mdia'),'minf'),'stbl')
 const small=child(table,'stco'),off=small||child(table,'co64'),width=small?4:8
 const sizes=child(table,'stsz'),map=child(table,'stsc')
 const count=u(m,off.start+4),runs=u(m,map.start+4),fixed=u(m,sizes.start+4),samples=u(m,sizes.start+8)
 if(!count||!runs||!samples||off.start+8+count*width>off.end||map.start+8+runs*12>map.end||(!fixed&&sizes.start+12+samples*4>sizes.end))throw Error('Invalid audio index')
 const chunks=[]
 let run=map.start+8,sample=0,total=0
 const base=ft.length+m.length+8
 for(let j=1;j<=count;j++){
  if(run+12<map.start+8+runs*12&&u(m,run+12)===j)run+=12
  const num=u(m,run+4),at=off.start+8+(j-1)*width,p=small?u(m,at):wide(m,at)
  if(sample+num>samples)throw Error('Invalid sample count')
  let n=fixed*num
  if(!fixed)for(let k=0;k<num;k++)n+=u(m,sizes.start+12+4*(sample+k))
  sample+=num
  if(!small)put(m,at,0)
  put(m,at+width-4,base+total)
  chunks.push({p,n,dest:base+total});total+=n
  if(total>file.size||total>268435456)throw Error('Audio too large')
 }
 if(sample!==samples||!total)throw Error('Incomplete audio')
 const out=new Uint8Array(base+total)
 out.set(ft);out.set(m,ft.length);put(out,base-8,total+8);out.set([109,100,97,116],base-4)
 // Batch nearby interleaved chunks without retaining video frames.
 for(let i=0;i<count;){
  const start=chunks[i].p
  let end=start+chunks[i].n,j=i+1
  while(j<count&&chunks[j].p>=end&&chunks[j].p-end<524288&&chunks[j].p+chunks[j].n-start<=4194304){
   end=chunks[j].p+chunks[j].n;j++
  }
  const data=await read(start,end-start)
  for(;i<j;i++){
   const {p,n,dest}=chunks[i]
   out.set(data.subarray(p-start,p-start+n),dest)
  }
  progress(Math.floor(i*100/count))
 }
 // QuickTime can nest AAC descriptors in a wave atom. Repackage them
 // as standard MPEG-4 audio, retaining timing and edit lists.
 function normalize(){
  const md=child(track,'mdia'),minf=child(md,'minf'),sd=child(table,'stsd')
  const copy=t=>m.subarray(t.i,t.end)
  const tag=s=>Uint8Array.from(s,c=>c.charCodeAt(0))
  function atom(name,...parts){
   const b=new Uint8Array(8+parts.reduce((n,p)=>n+p.length,0))
   put(b,0,b.length);b.set(tag(name),4)
   let i=8
   for(const p of parts){b.set(p,i);i+=p.length}
   return b
  }
  if(u(m,sd.start+4)!==1)return
  const entry=child({...sd,start:sd.start+8},'mp4a')
  if(!entry)return
  const v=m[entry.start+9]
  const ext={...entry,start:entry.start+28+(v===1?16:v===2?36:0)}
  const es=child(child(ext,'wave')||ext,'esds')
  if(!es||v>1)return
  const fields=m.slice(entry.start,entry.start+28)
  fields.fill(0,8,16);fields.fill(0,20,24)
  const desc=atom('stsd',m.subarray(sd.start,sd.start+8),atom('mp4a',fields,copy(es)))
  const stbl=atom('stbl',desc,...['stts','ctts','stsc','stsz','stco','co64'].flatMap(k=>children(table,k).map(copy)))
  const url=atom('url ',Uint8Array.of(0,0,0,1))
  const dinf=atom('dinf',atom('dref',Uint8Array.of(0,0,0,0,0,0,0,1),url))
  const media=atom('minf',atom('smhd',new Uint8Array(8)),dinf,stbl)
  const handler=atom('hdlr',new Uint8Array(8),tag('soun'),new Uint8Array(13))
  const tr=atom('trak',copy(child(track,'tkhd')),...children(track,'edts').map(copy),
    atom('mdia',copy(child(md,'mdhd')),handler,media))
  const moov=atom('moov',copy(child(root,'mvhd')),tr)
  const brand=atom('ftyp',tag('M4A '),new Uint8Array(4),tag('M4A isommp42'))
  const delta=moov.length+brand.length+8-base
  // The offset table is the final atom in the rebuilt index.
  for(let j=0;j<count;j++)put(moov,moov.length-(count-j-1)*width-4,chunks[j].dest+delta)
  const result=new Uint8Array(base+delta+total)
  result.set(brand);result.set(moov,brand.length);result.set(out.subarray(base-8),base+delta-8)
  return result.buffer
 }
 try{return normalize()||out.buffer}catch{return out.buffer}
}

// Fallback for AAC-LC recordings when the platform rejects MP4 timing or metadata.
function aacStream(buffer){
 const b=new Uint8Array(buffer),view=new DataView(buffer)
 const num=i=>view.getUint32(i)
 function find(start,end,name){
  for(let i=start;i+8<=end;){
   const n=num(i)
   if(n<8||i+n>end)break
   if(String.fromCharCode(...b.subarray(i+4,i+8))===name)return [i+8,i+n]
   i+=n
  }
  throw Error('Unsupported movie audio')
 }
 let range=[0,b.length]
 for(const key of ['moov','trak','mdia','minf','stbl'])range=find(...range,key)
 const [sd,end]=find(...range,'stsd')
 const [entry,limit]=find(sd+8,end,'mp4a')
 const [es,last]=find(entry+28,limit,'esds')
 let p=es+4
 function descriptor(tag){
  if(b[p++]!==tag)throw Error('AAC configuration')
  for(let i=0;i<4&&p<last;i++)if(!(b[p++]&128))return
  throw Error('AAC descriptor')
 }
 descriptor(3);p+=2
 const flags=b[p++]
 if(flags&128)p+=2
 if(flags&64)p+=1+b[p]
 if(flags&32)p+=2
 descriptor(4);p+=13;descriptor(5)
 const config=view.getUint16(p),rate=config>>7&15,ch=config>>3&15
 if(p+2>last||config>>11!==2||rate>12||!ch||ch>7)throw Error('Unsupported AAC profile')
 const [sz,stop]=find(...range,'stsz'),fixed=num(sz+4),count=num(sz+8)
 let [pos,until]=find(0,b.length,'mdat')
 if(count>until-pos||(!fixed&&sz+12+4*count>stop))throw Error('Invalid AAC sizes')
 const stream=new Uint8Array(until-pos+7*count)
 for(let j=0,d=0;j<count;j++){
  const n=fixed||num(sz+12+4*j),len=n+7
  if(!n||len>8191||pos+n>until)throw Error('Invalid AAC packet')
  stream.set([255,241,64|(rate<<2)|(ch>>2),((ch&3)<<6)|(len>>11),len>>3,((len&7)<<5)|31,252],d)
  stream.set(b.subarray(pos,pos+n),d+7);pos+=n;d+=len
 }
 if(pos!==until)throw Error('Incomplete AAC')
 return stream.buffer
}
