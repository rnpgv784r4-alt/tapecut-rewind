;(()=>{
 if(!recoveryMode)$('face').setAttribute('href',$('face').dataset.art)
 const audio=$('original'),home=$('home'),buttons=document.querySelectorAll('nav button[data-panel]')
 function show(id){
  if(id!=='home'){audio.pause();$('out').pause();stop()}
  if(id!=='shelf')$('player').pause()
  for(const b of buttons){
   const active=b.dataset.panel===id
   $(b.dataset.panel).hidden=!active
   if(active)b.setAttribute('aria-current','page')
   else b.removeAttribute('aria-current')
  }
  window.scrollTo(0,0)
 }
 buttons.forEach(b=>b.onclick=()=>show(b.dataset.panel))
 $('recent').onclick=()=>show('shelf')
 if(location.hash==='#shelf')show('shelf')
 const q=$('quality'),rate=$('rate')
 q.innerHTML=rate.innerHTML
 try{const saved=localStorage.getItem('mp3rate');if(['192','256','320'].includes(saved))q.value=rate.value=saved}catch{}
 q.onchange=()=>{rate.value=q.value;try{localStorage.setItem('mp3rate',q.value)}catch{}}
 $("recovery").addEventListener('click',e=>{if(e.target.textContent==='Resume')show('home')},true)
 const sync=()=>home.classList.toggle('working',!$('busy').hidden||!$('setup').hidden)
 const observer=new MutationObserver(sync)
 for(const id of ['busy','setup'])observer.observe($(id),{attributes:true,attributeFilter:['hidden']})
 sync()
 $('loadTape').onclick=()=>$('pick').click()
 $('play').onclick=()=>{
  if(!audio.getAttribute('src'))return $('pick').click()
  if(audio.paused)audio.play().catch(()=>{$('msg').textContent='Use the audio controls below to preview this file.'})
  else audio.pause()
 }
 $('halt').onclick=()=>{audio.pause();if(audio.src)audio.currentTime=0}
 for(const [id,n] of [['back',-10],['forward',10]])$(id).onclick=()=>{
  if(Number.isFinite(audio.duration))audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+n))
  else $('pick').click()
 }
 function playback(){
  const playing=!audio.paused&&!audio.ended
  home.classList.toggle('running',playing)
  $('play').setAttribute('aria-label',playing?'Pause':'Play')

 }
 for(const event of ['playing','pause','ended','emptied'])audio.addEventListener(event,playback)
})()

// Sample decoded PCM without routing playback through a second audio graph.
;(()=>{
 if(recoveryMode)return
 const audio=$('original'),home=$('home'),tips=[...document.querySelectorAll('.pointer')]
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const angle=[-33,-33]
 let last=0,frame=0
 function tick(now){
  if(home.hidden||document.hidden||reduce.matches||home.classList.contains("processing")){frame=0;return}
  frame=requestAnimationFrame(tick)
  if(now-last<30)return
  const dt=Math.min(100,now-last);last=now
  const playing=raw&&!audio.paused&&!audio.ended
  const end=playing?Math.min(raw.length,Math.floor(audio.currentTime*raw.sampleRate)):0
  tips.forEach((tip,i)=>{
   let target=-33
   if(playing){
    const pcm=raw.getChannelData(Math.min(i,raw.numberOfChannels-1))
    const start=Math.max(0,end-2205)
    let energy=0
    for(let j=start;j<end;j+=4)energy+=pcm[j]*pcm[j]
    const rms=Math.sqrt(energy/Math.max(1,Math.ceil((end-start)/4)))*(audio.muted?0:audio.volume)
    target=Math.max(-33,Math.min(34,38+38*Math.log10(Math.max(rms,.001))))
   }else if(!raw){
    const t=now/1000
    target=-26+5*Math.sin(4*t+i*.62)+3*Math.sin(9.2*t+i*2)+22*Math.pow(Math.max(0,Math.sin(t*2.1+i*.5)),6)
   }
   angle[i]+=(target-angle[i])*(1-Math.exp(-dt/(target>angle[i]?48:190)))
   tip.style.transform='rotate('+angle[i].toFixed(2)+'deg)'
  })
 }
 function sync(){
  if(reduce.matches)tips.forEach(t=>t.style.removeProperty('transform'))
  if(!frame&&!reduce.matches&&!document.hidden&&!home.hidden)frame=requestAnimationFrame(tick)
 }
 new MutationObserver(sync).observe(home,{attributes:true,attributeFilter:['hidden','class']})
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',sync)
 sync()
})()
