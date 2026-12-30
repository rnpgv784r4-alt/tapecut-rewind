const $=id=>document.getElementById(id),hz=44100,labels=['Vocals','Drums','Bass','Other'],colors=['#ff8961','#ffc361','#84d6c0','#b7adff']
let previewFile,job,raw,title,worker,stems=[],sources=[],ctx,started,loop=false,cancelled=false,abort
const tracks=labels.map((name,i)=>{
 $('tracks').insertAdjacentHTML('beforeend','<div class=strip style="--tint:'+colors[i]+'"><section><b>'+name+'</b><output id=o'+i+'></output><button id=m'+i+' aria-label="Mute '+name+'">Mute</button><button id=s'+i+' aria-label="Solo '+name+'">Solo</button></section><input aria-label="'+name+' volume" type=range id=v'+i+' min=0 max=100 value=100></div>')
 const t={v:$('v'+i),m:$('m'+i),s:$('s'+i)}
 t.v.oninput=update
 t.m.onclick=()=>{t.muted=!t.muted;if(t.muted)t.solo=false;update()}
 t.s.onclick=()=>{t.solo=!t.solo;if(t.solo)t.muted=false;update()}
 return t
})
function gains(){let solo=tracks.some(t=>t.solo);return tracks.map(t=>t.muted||(solo&&!t.solo)?0:t.v.value/100)}
function clear(){ $('out').pause();URL.revokeObjectURL($('download').href);$('download').removeAttribute('href');$('result').hidden=true;$('msg').textContent='' }
function update(){
 clear();const levels=gains()
 tracks.forEach((t,i)=>{
  t.m.setAttribute('aria-pressed',t.muted);t.s.setAttribute('aria-pressed',t.solo)
  $('o'+i).textContent=t.v.value+'%'
  if(sources[i])sources[i].gain.gain.setTargetAtTime(levels[i],ctx.currentTime,.012)
 })
 $('hint').textContent=!levels.some(Boolean)?'All tracks are silent. Raise a level or tap Reset.':tracks.some(t=>t.solo)?'Only solo tracks will play and export.':levels[0]?'Mute vocals to hear the backing track.':'Vocals muted. Raise or lower the other tracks to taste.'
}
function preset(mute){tracks.forEach((t,i)=>{t.v.value=100;t.solo=false;t.muted=mute&&i===0});update()}
$('karaoke').onclick=()=>preset(true)
$('reset').onclick=()=>preset(false)
function clock(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function display(){ $('time').textContent=clock(+$('seek').value)+' / '+clock(+$('seek').max) }
let section=10*hz
let playback
function stop(){
 clearTimeout(playback?.timer);playback=null
 for(const {nodes,gain} of sources){
  for(const node of nodes){node.onended=null;node.stop();node.disconnect()}
  gain.disconnect()
 }
 sources=[];$('listen').textContent='▶ Play mix'
}
// Read only the next section. Blob parts can be managed outside the JS heap.
async function readSection(k){
 const {blob,size:n,scales}=stems[k]
 const bytes=await blob.arrayBuffer()
 return Array.from({length:8},(_,i)=>{
  const src=new Int16Array(bytes,i*n*2,n),out=new Float32Array(n)
  for(let j=0;j<n;j++)out[j]=src[j]*scales[i]
  return out
 })
}
function play(){
 stop();$('original').pause();$('out').pause()
 const d=stems[0].duration,offset=+$('seek').value>=d-.005?0:+$('seek').value
 const run=playback={timer:null}
 sources=gains().map(level=>{
  const gain=ctx.createGain();gain.gain.value=level;gain.connect(ctx.destination)
  return {gain,nodes:new Set()}
 })
 $('listen').textContent='Ⅱ Pause'
 let cursor=Math.floor(offset*hz),at
 async function queue(){
  try{
   if(playback!==run)return
   if(at && at-ctx.currentTime>2){
    run.timer=setTimeout(queue,200);return
   }
   const k=Math.min(Math.floor(cursor/section),stems.length-1)
   const channels=await readSection(k)
   if(playback!==run)return
   const skip=cursor-k*section,n=channels[0].length-skip
   const buffers=labels.map((_,i)=>{
    const b=ctx.createBuffer(2,n,hz)
    for(let c=0;c<2;c++)b.copyToChannel(channels[2*i+c].subarray(skip),c)
    return b
   })
   if(!at||at<ctx.currentTime){at=ctx.currentTime+.06;started=at-cursor/hz}
   const last=k===stems.length-1&&!loop
   sources.forEach(({gain,nodes},i)=>{
    const src=ctx.createBufferSource();src.buffer=buffers[i];src.connect(gain);nodes.add(src)
    src.onended=()=>{nodes.delete(src);src.disconnect();if(last&&!i&&playback===run){stop();$('seek').value=0;display()}}
    src.start(at)
   })
   at+=n/hz;cursor=k===stems.length-1?0:cursor+n
   if(!last)run.timer=setTimeout(queue,100)
  }catch(e){if(playback===run){stop();$('msg').textContent='Preview unavailable. Try exporting your mix.'}}
 }
 started=ctx.currentTime-offset;queue()
}
setInterval(()=>{if(sources.length){$('seek').value=Math.max(0,ctx.currentTime-started)%stems[0].duration;display()}},100)
$('listen').onclick=async()=>{if(sources.length)return stop();try{ctx??=new AudioContext();await ctx.resume();if(stems.length)play()}catch{stop();$('msg').textContent='Playback unavailable. Try Safari or export your mix.'}}
$('seek').oninput=()=>{display();if(sources.length)play()}
$('loop').onclick=()=>{loop=!loop;$('loop').setAttribute('aria-pressed',loop);if(sources.length)play()}
$('original').onplay=()=>{stop();$('out').pause()}
$('out').onplay=()=>{stop();$('original').pause()}
function discard(){if(job){shelf.drop(job.id).catch(()=>{});job=null}stop();clear();stems=[];$('save').hidden=$('mixer').hidden=true}
$('pick').onclick=()=>{stop();$('file').click()}
$('file').onchange=async()=>{
 const f=$('file').files[0];if(!f)return
 discard();raw=null;previewFile=null;busy(true)
 URL.revokeObjectURL($('original').src);$('original').removeAttribute('src')
 $('info').textContent=f.name
 $('background').textContent='Keep TapeNoodle open. Files in iCloud may need to download first.'
 let timer,reader,fail
 const interrupted=new Promise((_,reject)=>{fail=reject})
 abort=fail
 function stage(label,n){
  clearTimeout(timer)
  timer=setTimeout(()=>fail(Error('timeout')),60000)
  if(n==null)$('progress').removeAttribute('value')
  else $('progress').value=n/100
  $('status').textContent=label+(n==null?'…':' · '+n+'%')
 }
 function read(part,show=false){
  return Promise.race([interrupted,new Promise((resolve,reject)=>{
   const r=reader=new FileReader()
   r.onload=()=>resolve(r.result)
   r.onerror=()=>reject(Error('read'))
   if(show)r.onprogress=e=>stage('Reading audio',e.total?Math.floor(100*e.loaded/e.total):undefined)
   r.readAsArrayBuffer(part)
  })])
 }
 try{
  if(!f.size)throw Error('read')
  let bytes,movie=false,type=f.type
  if(/\.(mov|mp4|m4v)$/i.test(f.name)||/^video\/(quicktime|mp4)/.test(f.type)){
   stage('Finding audio')
   try{
    bytes=await movieAudio(f,n=>stage('Extracting audio',n),read)
    type='audio/mp4';movie=true
   }catch(error){
    if(['cancel','timeout','read','No audio track'].includes(error.message)||f.size>64000000)throw error
   }
  }
  if(!bytes){stage('Reading audio');bytes=await read(f,true)}
  stage('Decoding audio')
  let preview=movie?new Blob([bytes],{type}):f,decoded
  const decode=data=>Promise.race([interrupted,new OfflineAudioContext(2,1,hz).decodeAudioData(data)])
  try{decoded=await decode(bytes)}
  catch(err){
   if(!movie||['cancel','timeout'].includes(err.message))throw err
   stage('Trying direct AAC audio')
   const packets=aacStream(await read(preview))
   preview=new Blob([packets],{type:'audio/aac'})
   decoded=await decode(packets)
  }
  raw=decoded;previewFile=preview;title=f.name.replace(/\.[^.]+$/,'')
  $('original').src=URL.createObjectURL(preview);$('pick').textContent='Change file'
  $('begin').value=0;$('end').value=Math.ceil(raw.duration*1000)/1000
  $('info').textContent=f.name+' · '+clock(raw.duration)+' · Ready to export'
 }catch(error){
  $('msg').textContent=cancelled?'Import canceled.':error.message==='No audio track'?'This video has no audio track. Check the recording in Photos.':['timeout','read'].includes(error.message)?'Import stalled. Save a local copy in Files under On My iPhone, then choose it again.':/\.(mov|mp4|m4v)$/i.test(f.name)?'Could not read this movie’s audio. Play it in Photos to check for sound. If it plays, try saving an audio-only copy with Shortcuts (Encode Media).':'Could not decode this file. Check that it plays with sound or choose an M4A, MP3 or WAV.'
 }finally{
  clearTimeout(timer);abort=null
  if(reader?.readyState===1)reader.abort()
  busy(false);$('exports').hidden=$('setup').hidden=!raw
  $('file').value=''
 }
}
$('full').onclick=()=>{discard();$('begin').value=0;$('end').value=Math.ceil(raw.duration*1000)/1000}
$('sample').onclick=()=>{discard();let p=Math.min($('original').currentTime||+$('begin').value||0,Math.max(0,raw.duration-10));$('begin').value=p.toFixed(3);$('end').value=Math.min(raw.duration,p+10).toFixed(3);$('split').click()}
$('begin').oninput=$('end').oninput=discard
$('rate').onchange=clear
function busy(active){
 $('home').classList.toggle('processing',active)
 $('busy').hidden=!active;$('exports').hidden=$('setup').hidden=active;$('pick').disabled=active;$('save').hidden=$('mixer').hidden=active||!stems.length
 if(active){$('player').pause();$('background').textContent='iOS may pause processing while you’re away. Return here to continue.';cancelled=false;$('original').pause();stop();clear();$('progress').removeAttribute('value')}
}
$('cancel').onclick=()=>{cancelled=true;abort?.(new Error('cancel'))}
$('saveName').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
// Share the app itself: the phone's own share menu, or the link is copied where there is none
if($('shareApp'))$('shareApp').onclick=async()=>{
 const url=location.origin+location.pathname,say=t=>{$('shareSaid').textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>$('shareSaid').textContent='Share',2500)}
 if(navigator.share){try{await navigator.share({title:'TapeNoodle',text:'Cut, mix and split audio right in your browser.',url})}catch(e){if(e.name!=='AbortError')say('Couldn’t share')}return}
 try{await navigator.clipboard.writeText(url);say('Link copied')}catch{say('Couldn’t copy')}
}
const recoveryMode=document.documentElement.classList.contains('lite')
const mobileDevice=recoveryMode||/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
let compact=false
if(mobileDevice){
 $('mode').value='safe'
 $('mode').parentElement.hidden=true
 $('modeHint').textContent='Low memory mode · One short section at a time. Keep TapeNoodle open. For an MP3 with all tracks, use Export original below.'
}
function parallelism(resuming,total){
 if(compact||resuming||total<2||$('mode').value==='safe')return 1
 if($('mode').value==='dual')return 2
 return navigator.deviceMemory>=8 && navigator.hardwareConcurrency>=6 && !document.hidden ? 2:1
}
function runSection(pool,slot,input){
 return new Promise((resolve,reject)=>{
  const w=pool[slot]??=new Worker(compact?'./compact.mjs?v=19':'./sep.mjs?v=18',{type:'module'})
  w.onerror=e=>reject(Error(e.message||'Worker failed'))
  w.onmessageerror=()=>reject(Error('Invalid worker response'))
  w.onmessage=({data})=>data.audio?resolve(data.audio):reject(Error(data.error))
  w.postMessage(input,input.map(c=>c.buffer))
 })
}
function selection(){
 const a=Math.round($('begin').valueAsNumber*hz),b=Math.min(raw.length,Math.round($('end').valueAsNumber*hz)),len=b-a
 if(!(a>=0&&len>0&&+$('end').value<=raw.duration+.001)){
  $('msg').textContent='Check your start and end times.'
  return null
 }
 return {a,len}
}
$('split').onclick=()=>split()
async function split(resuming=false){
 const range=selection()
 if(!range)return
 const {a,len}=range
 if(!resuming)discard()
 busy(true)
 $('status').textContent='Preparing tracks…'
 const pool=[]
 let generation=0
 function shutdown(){generation++;for(const w of pool)w?.terminate();pool.length=0}
 compact=mobileDevice||$('mode').value==='safe'||(resuming?!!job.compact:!(navigator.deviceMemory>=8)&&$('mode').value==='auto')
 // Existing recordings keep their saved section boundaries, even in recovery.
 const shortWindows=resuming?!!job.compact:compact
 const overlap=shortWindows?8820:hz,limit=shortWindows?88200:10*hz
 const total=Math.max(1,Math.ceil((len-overlap)/limit))
 const step=section=resuming?(job.step||limit):Math.min(limit,Math.ceil(len/total))
 let width=parallelism(resuming,total)
 if(!resuming)await checkpoint(false,step)
 const buffers=[]
 let tail
 async function load(k,slot){
  const token=generation
  const pos=k*step,n=Math.min(len-pos,step+overlap)
  let audio
  if(job)try{audio=await shelf.get('chunks',[job.id,k])}catch{}
  if(cancelled)throw Error('cancel')
  if(token!==generation)throw Error("Stopped")
  const valid=x=>x?.length===8&&x.every(ch=>ch.length===n)
  const cached=valid(audio)
  if(!cached){
   const input=Array.from({length:Math.min(2,raw.numberOfChannels)},(_,c)=>raw.getChannelData(c).slice(a+pos,a+pos+n))
   audio=await runSection(pool,slot,input)
   if(!valid(audio))throw Error('Invalid model output')
  }
  return {k,n,audio,cached}
 }
 try{
  for(let first=0;first<total;){
   if(cancelled)throw Error('cancel')
   const count=Math.min(width,total-first)
   $('status').textContent=(count===2?'Separating sections '+(first+1)+' and '+(first+2):'Separating section '+(first+1))+' of '+total
   const interrupted=new Promise((_,reject)=>{abort=reject})
   let batch
   try{
    batch=await Promise.race([interrupted,Promise.all(Array.from({length:count},(_,slot)=>load(first+slot,slot)))])
   }catch(e){
    shutdown()
    if(cancelled||width===1)throw e
    width=1
    $('background').textContent='Switched to one section at a time. Keep TapeNoodle open.'
    continue
   }finally{abort=null}
   for(const {k,n,audio,cached} of batch){
   if(cancelled)throw Error('cancel')
   if(job&&!cached)try{await shelf.put('chunks',[job.id,k],audio)}catch{await forget()}
   if(cancelled)throw Error('cancel')
   const size=k===total-1?n:step
   if(tail)audio.forEach((ch,j)=>{
    for(let i=0;i<overlap;i++)ch[i]=tail[j][i]*(1-i/overlap)+ch[i]*i/overlap
   })
   tail=audio.map(ch=>ch.slice(size))
   // Scale each channel independently so quiet parts keep their resolution.
   const scales=[]
   const packed=audio.map(ch=>{
    let peak=0
    for(let i=0;i<size;i++)peak=Math.max(peak,Math.abs(ch[i]))
    const scale=(peak||1)/32767
    scales.push(scale)
    const pcm=new Int16Array(size)
    for(let i=0;i<size;i++)pcm[i]=Math.round(ch[i]/scale)
    return pcm
   })
   buffers.push({blob:new Blob(packed),scales,size,length:len,duration:len/hz})
   $('progress').value=(k+1)/total
   }
   first+=count
  }
  stems=buffers;$('seek').max=len/hz;$('seek').value=0;display();preset(true)
 }catch(e){if(cancelled)await forget();console.error(e);$('msg').textContent=cancelled?'Separation canceled.':'Could not separate this clip. Try 10 seconds in Safari with a stable connection.'}
 finally{shutdown();abort=null;busy(false);if(stems.length)$('mixer').scrollIntoView({block:'start'})}
}
$('save').onclick=()=>encode(false)
$('direct').onclick=()=>encode(true)
async function encode(original){
 const range=original?selection():{a:0,len:stems[0].length}
 if(!range)return
 const {a,len}=range
 const levels=original?[1]:gains()
 if(!levels.some(Boolean))return $('msg').textContent='Unmute at least one track before exporting.'
 let watchdog,ack
 busy(true)
 try{
  $('status').textContent='Preparing MP3…'
  if(original&&!job?.original)await checkpoint(true)
  if(cancelled)return
  if(!original&&!job)await checkpoint(false)
  if(!original&&job){
   job.levels=levels;job.rate=$('rate').value
   try{await shelf.put('jobs',job.id,job)}catch{await forget()}
  }
   // The name can be changed while the MP3 is being made. Whatever the box holds when it finishes is the name it is saved under
  const tag=original?'original':levels.filter(Boolean).length===1?labels[levels.findIndex(Boolean)].toLowerCase():levels[0]?'mix':'instrumental',named=title+'-'+tag
  $('saveName').value=named;$('saveName').placeholder=named;$('nameRow').hidden=false
 worker=new Worker('./encode.js?v=12')
  const encoder=worker
  let blob
  encoder.onerror=()=>abort?.(Error('Encoder unavailable'))
  encoder.onmessage=({data})=>{
   clearTimeout(watchdog)
   if(data.blob)blob=data.blob
   else{
    $('progress').value=data.progress;$('status').textContent='Encoding MP3 · '+Math.round(100*data.progress)+'%'
   }
   ack()
  }
  $('status').textContent='Encoding MP3…'
  const selected=original?[0,1].map(c=>raw.getChannelData(Math.min(c,raw.numberOfChannels-1)).subarray(a,a+len)):null
  let sent=0
  for(let part=0;part<(original?1:stems.length);part++){
   const data=selected||await readSection(part)
   for(let j=0;j<data[0].length;j+=46080){
    if(cancelled)return
    const count=Math.min(46080,data[0].length-j)
    const pcm=[0,1].map(c=>{
     const out=new Int16Array(count)
     for(let i=0;i<count;i++){
      let v=original?data[c][i+j]:0
      if(!original)for(let k=0;k<4;k++)v+=levels[k]*data[2*k+c][i+j]
      out[i]=Math.max(-32768,Math.min(32767,Math.round(v*32767)))
     }
     return out
    })
    const next=new Promise((resolve,reject)=>{
     ack=resolve;abort=reject
     watchdog=setTimeout(()=>reject(Error('stall')),60000)
    })
    encoder.postMessage({pcm,rate:sent===0?+$('rate').value:0,last:sent+count===len,progress:(sent+count)/len},pcm.map(c=>c.buffer))
    sent+=count
    await next
   }
  }
  if(cancelled)return
  if(!blob)throw Error("Incomplete MP3")
  $('status').textContent='Saving MP3…';$('progress').value=1
  if(cancelled)return
  // Still typing the name: wait until the keyboard is put away, so half a name is never saved
  if(document.activeElement===$('saveName')){$('status').textContent='MP3 is ready. Finish the name, then tap Done on the keyboard.';await new Promise(done=>{const tick=setInterval(()=>{if(cancelled||document.activeElement!==$('saveName')){clearInterval(tick);done()}},150)});if(!cancelled)$('status').textContent='Saving MP3…'}
  if(cancelled)return
  const typed=$('saveName').value.replace(/[\\/:*?"<>|\u0000-\u001f]/g,'').replace(/\.mp3$/i,'').trim()
  $('download').download=(typed||named)+'.mp3'

  $('download').href=$('out').src=URL.createObjectURL(blob);$('result').hidden=false
  $('cancel').disabled=true
  try{
   await shelf.save(blob,$('download').download,job?.id)
   $('msg').textContent='Saved to your MP3 library.'
   await forget()
  }catch{$('msg').textContent='MP3 ready. Library storage unavailable or full. Download your copy now.'}
 }catch(e){$('msg').textContent=cancelled?'Export canceled.':e.message==='stall'?'Encoding stalled. Keep TapeNoodle open and try exporting again.':'MP3 export failed. Try a shorter clip.'}
 finally{
  clearTimeout(watchdog)
  worker?.terminate();worker=null;abort=null;$('cancel').disabled=false
  $('nameRow').hidden=true
  if(cancelled)await forget()
  busy(false);if(!$('result').hidden)$('result').scrollIntoView({block:'nearest'})
 }
}
async function forget(){
 const old=job;job=null
 if(old)await shelf.drop(old.id).catch(()=>{})
 $('background').textContent='Keep TapeNoodle open. Recovery storage is unavailable for this task.'
}
async function checkpoint(original,step=section){
 await forget()
 try{
  const id=crypto.randomUUID()
  const item={id,step,compact:!original&&compact&&step<=88200,original,title,type:previewFile.type,begin:$('begin').value,end:$('end').value,rate:$('rate').value}
  await shelf.put('chunks',[id,-1],previewFile.slice(0,previewFile.size,previewFile.type))
  try{await shelf.put('jobs',id,item)}catch(e){await shelf.drop(id);throw e}
  job=item
  $('background').textContent='iOS may pause work while you’re away. '+(original?'An interrupted export can restart when you return.':'Completed sections are saved on this device.')
 }catch{await forget()}
}
async function resume(item){
 if(!$('busy').hidden||$('pick').disabled)return
 discard();busy(true);$('status').textContent='Restoring '+item.title+'…'
 try{
  const saved=await shelf.get('chunks',[item.id,-1])
  previewFile=saved instanceof Blob?saved:new Blob([saved],{type:item.type})
  const bytes=saved instanceof Blob?await saved.arrayBuffer():saved
  raw=await new OfflineAudioContext(2,1,hz).decodeAudioData(bytes)
  title=item.title;$('info').textContent=title;$('pick').textContent='Change file'
  URL.revokeObjectURL($('original').src);$('original').src=URL.createObjectURL(previewFile)
  for(const key of ['begin','end','rate'])$(key).value=item[key]
  job=item
  if(cancelled){await forget();busy(false);return}
  if(item.original){busy(false);return encode(true)}
  await split(true)
  if(stems.length&&item.levels){
   tracks.forEach((t,i)=>{t.v.value=Math.round(item.levels[i]*100);t.muted=!item.levels[i];t.solo=false})
   update();await encode(false)
  }
 }catch{busy(false);$('exports').hidden=$('setup').hidden=!raw;$('msg').textContent='Unable to restore this song. Please choose the file again.'}
}
async function recover(){
 try{
  for(const item of await shelf.get('jobs')){
   const row=document.createElement('div')
   row.innerHTML='<p></p><section><button>Resume</button><button>Discard</button></section>'
   row.querySelector('p').textContent='Unfinished '+(item.original||item.levels?'MP3':'separation')+' · '+item.title
   const [run,del]=row.querySelectorAll('button')
   run.onclick=()=>{if($('busy').hidden&&!$('pick').disabled){row.remove();resume(item)}}
   del.onclick=async()=>{if(confirm('Discard unfinished work for '+item.title+'?')){await shelf.drop(item.id);row.remove()}}
   $('recovery').append(row)
  }
 }catch{}
}
$('search').oninput=shelf.refresh
$('player').onplay=()=>{stop();$('original').pause();$('out').pause()}
for(const id of ['original','out'])$(id).addEventListener('play',()=>$('player').pause())
$('listen').addEventListener('click',()=>$('player').pause())
shelf.refresh();recover()
$('mode').onchange=()=>{
 $('modeHint').textContent={
  dual:'Two sections use more memory and may crash a phone. If interrupted, Resume uses one at a time.',
  safe:'Shorter sections use less memory and may change separation quality. Keep TapeNoodle open while it works.',
  auto:'Auto uses one section at a time on phones with unknown memory. First use downloads about 25 MB.'
 }[$('mode').value]
}
