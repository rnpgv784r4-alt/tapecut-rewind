const shelf=(()=>{
 let db
 function open(){
  if(!db)db=new Promise((resolve,reject)=>{
   const req=indexedDB.open('TapeCut',1)
   const limit=setTimeout(()=>reject(Error("Storage unavailable")),5000)
   req.onupgradeneeded=()=>['songs','files','jobs','chunks'].forEach(k=>req.result.createObjectStore(k))
   req.onsuccess=()=>{clearTimeout(limit);const d=req.result;d.onclose=()=>db=null;resolve(d)}
   req.onerror=()=>{clearTimeout(limit);reject(req.error)}
  }).catch(e=>{db=null;throw e})
  return db
 }
 async function tx(names,write,fn){
  const d=await open()
  return new Promise((resolve,reject)=>{
   const t=d.transaction(names,write?'readwrite':'readonly')
   const limit=setTimeout(()=>{try{t.abort()}catch{}reject(Error("Storage timeout"))},12000)
   t.onabort=()=>{clearTimeout(limit);reject(t.error)}
   t.oncomplete=()=>{clearTimeout(limit);resolve(req?.result)}
   let req
   try{req=fn(...names.map(n=>t.objectStore(n)))}catch(e){t.abort();reject(e)}
  })
 }
 const get=(n,id)=>tx([n],false,s=>id===undefined?s.getAll():s.get(id))
 const put=(n,id,v)=>tx([n],true,s=>s.put(v,id))
 const drop=id=>tx(['jobs','chunks'],true,(j,c)=>{j.delete(id);c.delete(IDBKeyRange.bound([id,-1],[id,Infinity]))})
 async function save(blob,name,id=crypto.randomUUID()){
  const bytes=await blob.arrayBuffer()
  await tx(['songs','files'],true,(s,f)=>{f.put(bytes,id);s.put({name,id,date:Date.now(),size:blob.size},id)})
  if(document.getElementById('shelf'))refresh()
 }
 let current,url
 function release(){
  $('player').pause();$('player').removeAttribute('src');$('player').hidden=true
  URL.revokeObjectURL(url);current=null
 }
 async function refresh(){
  try{
   const songs=(await get('songs')).sort((a,b)=>b.date-a.date)
   $('count').textContent=songs.length
   $('search').hidden=songs.length<2&&!$('search').value
   const rows=$('rows');rows.replaceChildren()
   for(const song of songs){
    const {name,id,size,date}=song
    if(!$('search').value.trim()||name.toLowerCase().includes($('search').value.trim().toLowerCase())){
     const row=document.createElement('div')
     row.innerHTML='<b></b><p></p><section><button>Play</button><button>Download</button><button>Delete</button></section>'
     row.querySelector('b').textContent=name
     row.querySelector('p').textContent=new Date(date).toLocaleDateString()+'  ·  '+(size/1e6).toFixed(2)+' MB'
     const [play,download,del]=row.querySelectorAll('button')
     async function action(fn){
      try{const data=await get('files',id);if(!data)throw Error();await fn(URL.createObjectURL(new Blob([data],{type:'audio/mpeg'})))}
      catch{$('notice').textContent='Could not open this track. Try downloading it again.'}
     }
     play.onclick=()=>action(async src=>{
      release();current=id;url=src;$('playing').textContent=name
      const p=$('player');p.src=url;p.hidden=false;await p.play()
     })
     download.onclick=()=>action(src=>{
      const a=document.createElement('a');a.href=src;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),60000)
     })
     del.onclick=async()=>{
      if(!confirm('Delete '+name+' from this library?'))return
      try{await tx(['songs','files'],true,(s,f)=>{s.delete(id);f.delete(id)})
       if(current===id){release();$('playing').textContent=''}refresh()
      }catch{$('notice').textContent='Could not delete this track.'}
     }
     rows.append(row)
    }
   }
   if(!rows.children.length)rows.textContent=songs.length?'No matching tracks.':'Export an MP3 to save your first track.'
  }catch{$('notice').textContent='Local storage unavailable. Download your exports to Files.'}
 }
 return {get,put,drop,save,refresh}
})()
