;(()=>{
 const r=document.querySelector('.letter-r')
 if(document.documentElement.classList.contains('lite')||!r||!r.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const flip=r.animate([
  {transform:'perspective(650px) rotateY(0deg)',offset:0},
  {transform:'perspective(650px) rotateY(188deg)',offset:.8},
  {transform:'perspective(650px) rotateY(180deg)',offset:1}
 ],{duration:880,delay:420,easing:'cubic-bezier(.45,0,.25,1)',fill:'both'})
 flip.pause()
 const start=()=>requestAnimationFrame(()=>flip.play())
 if(r.complete)start()
 else r.addEventListener('load',start,{once:true})
})()
