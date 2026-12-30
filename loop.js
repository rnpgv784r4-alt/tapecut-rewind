importScripts('vocals.js')
onmessage=({data:{L,R,settings}})=>{
 const run=reducer(L,R,0,L.length,{...settings,amount:1})
 for(let j=0;j<L.length;j+=46080){
  const chunk=run(j)
  for(let i=0;i<chunk[0].length;i++){L[j+i]-=chunk[0][i];R[j+i]-=chunk[1][i]}
 }
 postMessage([L,R],[L.buffer,R.buffer])
}
