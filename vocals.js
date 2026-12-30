// Stereo center suppression. Pack L and R into one complex FFT.
function reducer(L,R,start,end,{amount,low,high,width,pan}){
 const N=2048,H=N/2,pi=Math.PI
 const array=fn=>Float64Array.from({length:N},(_,k)=>fn(k))
 const win=array(k=>Math.sin(pi*(k+.5)/N)),cos=array(k=>Math.cos(2*pi*k/N)),sin=array(k=>Math.sin(2*pi*k/N))
 const band=array(k=>Math.max(0,Math.min(1,(k*44100/N-low*.7)/(.3*low),(high*1.2-k*44100/N)/(.2*high))))
 const a=Math.cos((1+pan)*pi/4),b=Math.sin((1+pan)*pi/4)
 const x=new Float64Array(N),y=new Float64Array(N),tail=[new Float32Array(H),new Float32Array(H)]
 function fft(sign){
  for(let i=1,j=0;i<N;i++){
   let b=H;while(j&b){j^=b;b>>=1}j^=b
   if(i<j){let a=x[i],c=y[i];x[i]=x[j];y[i]=y[j];x[j]=a;y[j]=c}
  }
  for(let h=1;h<N;h*=2)for(let i=0;i<N;i+=2*h)for(let j=i,k=0;j<i+h;j++,k+=H/h){
   let q=j+h,c=cos[k],s=sign*sin[k],a=c*x[q]-s*y[q],b=s*x[q]+c*y[q]
   x[q]=x[j]-a;y[q]=y[j]-b;x[j]+=a;y[j]+=b
  }
 }
 function frame(pos,out,offset){
  for(let i=0;i<N;i++){let j=i+pos;x[i]=(L[j]||0)*win[i];y[i]=(R[j]||0)*win[i]}
  fft(-1)
  for(let k=1;k<H;k++){ if(!band[k])continue
   let q=N-k,lr=(x[k]+x[q])/2,li=(y[k]-y[q])/2,rr=(y[k]+y[q])/2,ri=(x[q]-x[k])/2
   let mr=a*lr+b*rr,mi=a*li+b*ri,sr=b*lr-a*rr,si=b*li-a*ri
   let m=mr*mr+mi*mi,s=sr*sr+si*si
   let cut=amount*band[k]*Math.max(0,1-(1-width)*4*s/(m+s+1e-15))
   x[k]-=cut*(a*mr-b*mi);y[k]-=cut*(a*mi+b*mr)
   x[q]-=cut*(a*mr+b*mi);y[q]-=cut*(b*mr-a*mi)
  }
  fft(1)
  for(let c=0;c<2;c++){
   let z=c?y:x
   for(let i=0;i<H;i++){
    if(out&&offset+i<out[c].length)out[c][offset+i]=tail[c][i]+z[i]*win[i]/N
    tail[c][i]=z[i+H]*win[i+H]/N
   }
  }
 }
 frame(start-H)
 return pos=>{
  let len=Math.min(46080,end-pos),out=[new Float32Array(len),new Float32Array(len)]
  for(let i=0;i<len;i+=H)frame(pos+i,out,i)
  return out
 }
}
