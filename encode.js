importScripts('lame.js')
let enc,parts=[]
onmessage=({data})=>{
 if(data.rate)enc=new lamejs.Mp3Encoder(2,44100,data.rate)
 parts.push(enc.encodeBuffer(...data.pcm))
 if(data.last){
  parts.push(enc.flush())
  postMessage({blob:new Blob(parts,{type:'audio/mpeg'})})
 }else postMessage({progress:data.progress})
}
