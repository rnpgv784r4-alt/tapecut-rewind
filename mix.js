const $=id=>document.getElementById(id),specs=[
 ['amount','Reduction',0,100,1,85],['pan','Position',-100,100,1,0],['width','Cut width',0,100,1,65],['low','Lower limit',60,900,10,130],['high','Upper limit',1000,16000,100,8500]]
let buf,name,ctx,worker,timer,playing=false,mode=2,nodes=[],startAt,mono=false
for(let [id,label,min,max,step,value] of specs){
 $('faders').insertAdjacentHTML('beforeend','<label>'+label+'<output id="'+id+'Val"></output><input type=range id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>')
 $(id).oninput=()=>{labels();clearResult();if(id==='amount')levels();else refresh()}
}
const val=id=>+$(id).value
function settings(){return {amount:val('amount')/100,pan:val('pan')/100,width:val('width')/100,low:val('low'),high:val('high')}}
function labels(){
 for(let [id] of specs){
  const v=val(id)
  $(id+'Val').textContent=id==='pan'?(v===0?'Center':Math.abs(v)+'% '+(v<0?'L':'R')):v+(id==='low'||id==='high'?' Hz':'%')
 }
 $('time').textContent=val('cue').toFixed(1)+' s'
}
function clearResult(){ $('result').hidden=true;$('out').pause();URL.revokeObjectURL($('out').src);$('msg').textContent='' }
function levels(){
 const amount=settings().amount
 nodes.forEach(({gain},i)=>gain.gain.setTargetAtTime(i===0?(mode===1?0:1):mode===0?0:mode===1?1:-amount,ctx.currentTime,.012))
 $('status').textContent=['Unfiltered song','Full cut preview. Switch to Mix to hear your Reduction setting.','Hear the mix you’ll export'][mode]
}
function selectMode(i){
 mode=i;Array.from($('modes').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));levels()
}
Array.from($('modes').children).forEach((b,i)=>b.onclick=()=>{selectMode(i);if(!playing)$('listen').click()})
function reset(){
 for(const spec of specs){const id=spec[0];$(id).value=mono&&id==='amount'?35:spec[5]}
 selectMode(2);labels();clearResult();refresh()
}
$('reset').onclick=reset
$('cue').oninput=()=>{labels();refresh(true)}
function release(){
 for(const {src,gain} of nodes){gain.gain.setTargetAtTime(0,ctx.currentTime,.006);src.stop(ctx.currentTime+.04)}
 nodes=[]
}
function stop(){
 playing=false;clearTimeout(timer);worker?.terminate();release();$('listen').textContent='▶ Play loop';levels()
}
function refresh(restart=false){
 if(!playing)return
 clearTimeout(timer);worker?.terminate()
 if(restart){release();startAt=null}
 timer=setTimeout(render,90)
}
function fail(){stop();$('status').textContent='Loop unavailable. Try reopening the app in Safari.'}
function render(){
 try{
 const first=Math.round(val('cue')*44100),last=Math.min(buf.length,first+6*44100)
 const L=buf.getChannelData(0).slice(first,last),R=buf.getChannelData(buf.numberOfChannels>1?1:0).slice(first,last)
 $('status').textContent='Updating loop…'
 const w=worker=new Worker('loop.js')
 w.onerror=fail
 w.onmessage=({data})=>{
  if(!playing||worker!==w)return
  w.terminate()
  const pair=[[L,R],data].map(ch=>{
   const ab=ctx.createBuffer(2,L.length,44100)
   ch.forEach((x,i)=>ab.copyToChannel(x,i))
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   gain.gain.value=0;src.buffer=ab;src.loop=true;src.connect(gain).connect(ctx.destination)
   return {src,gain}
  })
  const t=ctx.currentTime+.008
  startAt??=t
  release();nodes=pair
  for(const {src} of nodes)src.start(t,(t-startAt)%src.buffer.duration)
  levels()
 }
 w.postMessage({L,R,settings:settings()})
 }catch{fail()}
}
$('listen').onclick=async()=>{
 if(playing)return stop()
 $('player').pause();$('out').pause()
 try{
 ctx??=new AudioContext();playing=true;startAt=null;$('listen').textContent='■ Stop loop'
 await ctx.resume();if(playing)render()
 }catch{fail()}
}
$('player').onplay=()=>{stop();$('out').pause()}
$('out').onplay=()=>{stop();$('player').pause()}
for(const id of ['begin','finish','rate'])$(id).oninput=clearResult
$('pick').onclick=()=>{stop();$('file').click()}
$('file').onchange=async()=>{
const f=$('file').files[0];if(!f)return
clearResult();$('player').pause();URL.revokeObjectURL($('player').src)
$('editor').hidden=true;$('pick').disabled=true;$('info').textContent=f.name;$('msg').textContent='Reading audio…';buf=null
try{
buf=await new OfflineAudioContext(2,1,44100).decodeAudioData(await f.arrayBuffer())
name=f.name.replace(/\.[^.]+$/,'')+'-cut.mp3'
let side=0,total=0
if(buf.numberOfChannels>=2){
 const l=buf.getChannelData(0),r=buf.getChannelData(1)
 for(let i=0;i<l.length;i+=17){side+=(l[i]-r[i])**2;total+=l[i]**2+r[i]**2}
}
mono=side<=total*1e-6
$('cue').max=Math.max(0,buf.duration-6);$('cue').value=0
$('tip').textContent=mono?'Mono track. The filter cuts all sounds in the selected band.':'Loop up to six seconds. Export saves the full mix unless you trim it.'
reset();lockMono()
$('begin').value=0;$('finish').value=Math.ceil(buf.duration*1000)/1000
$('player').src=URL.createObjectURL(f);$('editor').hidden=false;$('pick').textContent='Change file';$('pick').style.background='transparent';$('msg').textContent=''
}catch{$('msg').textContent='Couldn’t read this audio. Try a shorter clip or a standard WAV, MP3 or M4A file.'}
$('pick').disabled=false;$('file').value=''
}
$('make').onclick=async()=>{
stop();clearResult();let a=Math.round($('begin').valueAsNumber*44100),b=Math.round($('finish').valueAsNumber*44100)
if(!(a>=0&&b>a&&a<buf.length&&b<=buf.length+45))return $('msg').textContent='Enter a valid start and end within the track.'
b=Math.min(buf.length,b);const controls=document.querySelectorAll('input,button:not(#stop),select');controls.forEach(c=>c.disabled=true);$('player').pause()
try{
let n=Math.min(buf.numberOfChannels,2),enc=new lamejs.Mp3Encoder(n,44100,+$('rate').value),parts=[]
const process=val('amount')===0?()=>null:reducer(buf.getChannelData(0),buf.getChannelData(n-1),a,b,settings())
for(let j=a;j<b;j+=46080){
let filtered=process(j)
let pcm=k=>Int16Array.from(filtered?filtered[k]:buf.getChannelData(k).subarray(j,Math.min(b,j+46080)),x=>Math.max(-32768,Math.min(32767,x*32768)))
parts.push(enc.encodeBuffer(pcm(0),n===2?pcm(1):undefined))
$('msg').textContent='Encoding '+Math.floor(100*(j-a)/(b-a))+'%'
await new Promise(r=>setTimeout(r,0))
}
parts.push(enc.flush());let blob=new Blob(parts,{type:'audio/mpeg'})
$('save').download=name.replace(/-cut.mp3$/,'-mix.mp3');$('save').href=$('out').src=URL.createObjectURL(blob);$('result').hidden=false;$('msg').textContent='Your MP3 is ready · '+(blob.size/1e6).toFixed(2)+' MB';try{await shelf.save(blob,$('save').download);$('msg').textContent+=' · Saved to library'}catch{$('msg').textContent+=' · Library full or unavailable. Download now.'}
$('save').scrollIntoView({block:'nearest'})
}catch(e){$('msg').textContent='Could not encode. Try a shorter clip.'}finally{controls.forEach(c=>c.disabled=false);lockMono()}
}
function lockMono(){ $('width').disabled=$('pan').disabled=mono }
