var rI=Object.defineProperty;var xt=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Qo=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Yo=(e,t)=>{for(var n in t)rI(e,n,{get:t[n],enumerable:!0})};var Ff={};Yo(Ff,{InferenceSession:()=>Gs,TRACE:()=>ua,TRACE_FUNC_BEGIN:()=>an,TRACE_FUNC_END:()=>sn,Tensor:()=>Qt,default:()=>DI,env:()=>Ge,registerBackend:()=>Bi});var Us,uI,lI,dI,pI,De,Vs,cI,Xc,Pi,zr,Bi,Dc,Zc,Jc,fI,Qc,hI,Is,Bt,Yc,Ge,mI,ef,tf,gI,ra,rf,nf,of,af,sf,bI,on,Ri,Ss,uf,yI,lf,df,wI,Tt,qs,Qt,pf,ua,Os,an,sn,cf,ff,_I,Gs,vI,xI,$I,TI,II,mf,ni,Ws,gf,Es,As,bf,SI,ks,Cc,Nc,$t,Hs,na,zc,Rc,Ps,Bc,Ds,yf,Cs,wf,Ks,Ns,ia,Di,zs,Mc,Fc,jc,Xs,Xe,ii,Jt,la,Ue,Zs,_f,OI,Lc,Uc,Vc,Ci,qc,vf,EI,ti,sa,ri,xf,$f,Js,Qs,Tf,If,Ys,Sf,Gc,eu,tu,tn,Wc,Rs,da,ru,nu,Bs,iu,ou,au,Of,Rr,Rt,ei,Ni,zi,oa,Ms,aa,rn,nn,Hc,Ef,Af,kf,Pf,Df,Cf,Nf,zf,Fs,Kc,Rf,AI,Bf,js,Ls,Mf,kI,PI,DI,su=Qo(()=>{Us=Object.defineProperty,uI=Object.getOwnPropertyDescriptor,lI=Object.getOwnPropertyNames,dI=Object.prototype.hasOwnProperty,pI=(e=>typeof xt<"u"?xt:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof xt<"u"?xt:t)[n]}):e)(function(e){if(typeof xt<"u")return xt.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),De=(e,t)=>()=>(e&&(t=e(e=0)),t),Vs=(e,t)=>{for(var n in t)Us(e,n,{get:t[n],enumerable:!0})},cI=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of lI(t))!dI.call(e,u)&&u!==n&&Us(e,u,{get:()=>t[u],enumerable:!(i=uI(t,u))||i.enumerable});return e},Xc=e=>cI(Us({},"__esModule",{value:!0}),e),Jc=De(()=>{"use strict";Pi=new Map,zr=[],Bi=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Pi.get(e);if(i===void 0)Pi.set(e,{backend:t,priority:n});else{if(i.priority>n)return;if(i.priority===n&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=zr.indexOf(e);u!==-1&&zr.splice(u,1);for(let p=0;p<zr.length;p++)if(Pi.get(zr[p]).priority<=n){zr.splice(p,0,e);return}zr.push(e)}return}throw new TypeError("not a valid backend")},Dc=async e=>{let t=Pi.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return n||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Zc=async e=>{let t=e.executionProviders||[],n=t.map(o=>typeof o=="string"?o:o.name),i=n.length===0?zr:n,u,p=[],l=new Set;for(let o of i){let r=await Dc(o);typeof r=="string"?p.push({name:o,err:r}):(u||(u=r),u===r&&l.add(o))}if(!u)throw new Error(`no available backend found. ERR: ${p.map(o=>`[${o.name}] ${o.err}`).join(", ")}`);for(let{name:o,err:r}of p)n.includes(o)&&console.warn(`removing requested execution provider "${o}" from session options because it is not available: ${r}`);let d=t.filter(o=>l.has(typeof o=="string"?o:o.name));return[u,new Proxy(e,{get:(o,r)=>r==="executionProviders"?d:Reflect.get(o,r)})]}}),fI=De(()=>{"use strict";Jc()}),hI=De(()=>{"use strict";Qc="1.22.0"}),Yc=De(()=>{"use strict";hI(),Is="warning",Bt={wasm:{},webgl:{},webgpu:{},versions:{common:Qc},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Is=e}},get logLevel(){return Is}},Object.defineProperty(Bt,"logLevel",{enumerable:!0})}),mI=De(()=>{"use strict";Yc(),Ge=Bt}),gI=De(()=>{"use strict";ef=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let i=n.getContext("2d");if(i!=null){let u,p;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],p=e.dims[3]):(u=e.dims[3],p=e.dims[2]);let l=t?.format!==void 0?t.format:"RGB",d=t?.norm,o,r;d===void 0||d.mean===void 0?o=[255,255,255,255]:typeof d.mean=="number"?o=[d.mean,d.mean,d.mean,d.mean]:(o=[d.mean[0],d.mean[1],d.mean[2],0],d.mean[3]!==void 0&&(o[3]=d.mean[3])),d===void 0||d.bias===void 0?r=[0,0,0,0]:typeof d.bias=="number"?r=[d.bias,d.bias,d.bias,d.bias]:(r=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(r[3]=d.bias[3]));let a=p*u,s=0,c=a,f=a*2,h=-1;l==="RGBA"?(s=0,c=a,f=a*2,h=a*3):l==="RGB"?(s=0,c=a,f=a*2):l==="RBG"&&(s=0,f=a,c=a*2);for(let g=0;g<p;g++)for(let _=0;_<u;_++){let w=(e.data[s++]-r[0])*o[0],b=(e.data[c++]-r[1])*o[1],v=(e.data[f++]-r[2])*o[2],x=h===-1?255:(e.data[h++]-r[3])*o[3];i.fillStyle="rgba("+w+","+b+","+v+","+x+")",i.fillRect(_,g,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},tf=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(n!=null){let u,p,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],p=e.dims[1],l=e.dims[3]):(u=e.dims[3],p=e.dims[2],l=e.dims[1]);let d=t!==void 0&&t.format!==void 0?t.format:"RGB",o=t?.norm,r,a;o===void 0||o.mean===void 0?r=[255,255,255,255]:typeof o.mean=="number"?r=[o.mean,o.mean,o.mean,o.mean]:(r=[o.mean[0],o.mean[1],o.mean[2],255],o.mean[3]!==void 0&&(r[3]=o.mean[3])),o===void 0||o.bias===void 0?a=[0,0,0,0]:typeof o.bias=="number"?a=[o.bias,o.bias,o.bias,o.bias]:(a=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(a[3]=o.bias[3]));let s=p*u;if(t!==void 0&&(t.format!==void 0&&l===4&&t.format!=="RGBA"||l===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,f=0,h=1,g=2,_=3,w=0,b=s,v=s*2,x=-1;d==="RGBA"?(w=0,b=s,v=s*2,x=s*3):d==="RGB"?(w=0,b=s,v=s*2):d==="RBG"&&(w=0,v=s,b=s*2),i=n.createImageData(u,p);for(let T=0;T<p*u;f+=c,h+=c,g+=c,_+=c,T++)i.data[f]=(e.data[w++]-a[0])*r[0],i.data[h]=(e.data[b++]-a[1])*r[1],i.data[g]=(e.data[v++]-a[2])*r[2],i.data[_]=x===-1?255:(e.data[x++]-a[3])*r[3]}else throw new Error("Can not access image data");return i}}),bI=De(()=>{"use strict";qs(),ra=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:i}=t,u=t.norm??{mean:255,bias:0},p,l;typeof u.mean=="number"?p=[u.mean,u.mean,u.mean,u.mean]:p=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?l=[u.bias,u.bias,u.bias,u.bias]:l=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let d=t.format!==void 0?t.format:"RGBA",o=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*i,a=o==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,c=0,f=1,h=2,g=3,_=0,w=r,b=r*2,v=-1;d==="RGB"&&(s=3,c=0,f=1,h=2,g=-1),o==="RGBA"?v=r*3:o==="RBG"?(_=0,b=r,w=r*2):o==="BGR"&&(b=0,w=r,_=r*2);for(let x=0;x<r;x++,c+=s,h+=s,f+=s,g+=s)a[_++]=(e[c]+l[0])/p[0],a[w++]=(e[f]+l[1])/p[1],a[b++]=(e[h]+l[2])/p[2],v!==-1&&g!==-1&&(a[v++]=(e[g]+l[3])/p[3]);return o==="RGBA"?new Tt("float32",a,[1,4,n,i]):new Tt("float32",a,[1,3,n,i])},rf=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,p=typeof e=="string",l,d=t??{},o=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=a=>typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||a instanceof OffscreenCanvas?a.getContext("2d"):null;if(n){let a=o();a.width=e.width,a.height=e.height;let s=r(a);if(s!=null){let c=e.height,f=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,f=t.resizedWidth),t!==void 0){if(d=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");d.tensorFormat="RGBA",d.height=c,d.width=f}else d.tensorFormat="RGBA",d.height=c,d.width=f;s.drawImage(e,0,0),l=s.getImageData(0,0,f,c).data}else throw new Error("Can not access image data")}else if(i){let a,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(a=t.resizedHeight,s=t.resizedWidth):(a=e.height,s=e.width),t!==void 0&&(d=t),d.format="RGBA",d.height=a,d.width=s,t!==void 0){let c=o();c.width=s,c.height=a;let f=r(c);if(f!=null)f.putImageData(e,0,0),l=f.getImageData(0,0,s,a).data;else throw new Error("Can not access image data")}else l=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let a=o();a.width=e.width,a.height=e.height;let s=r(a);if(s!=null){let c=e.height,f=e.width;return s.drawImage(e,0,0,f,c),l=s.getImageData(0,0,f,c).data,d.height=c,d.width=f,ra(l,d)}else throw new Error("Can not access image data")}else{if(p)return new Promise((a,s)=>{let c=o(),f=r(c);if(!e||!f)return s();let h=new Image;h.crossOrigin="Anonymous",h.src=e,h.onload=()=>{c.width=h.width,c.height=h.height,f.drawImage(h,0,0,c.width,c.height);let g=f.getImageData(0,0,c.width,c.height);d.height=c.height,d.width=c.width,a(ra(g.data,d))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(l!==void 0)return ra(l,d);throw new Error("Input data provided is not supported - aborted tensor creation")},nf=(e,t)=>{let{width:n,height:i,download:u,dispose:p}=t,l=[1,i,n,4];return new Tt({location:"texture",type:"float32",texture:e,dims:l,download:u,dispose:p})},of=(e,t)=>{let{dataType:n,dims:i,download:u,dispose:p}=t;return new Tt({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:i,download:u,dispose:p})},af=(e,t)=>{let{dataType:n,dims:i,download:u,dispose:p}=t;return new Tt({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:i,download:u,dispose:p})},sf=(e,t,n)=>new Tt({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),yI=De(()=>{"use strict";on=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ri=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ss=!1,uf=()=>{if(!Ss){Ss=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,i=typeof n<"u"&&n.from;e&&(on.set("int64",BigInt64Array),Ri.set(BigInt64Array,"int64")),t&&(on.set("uint64",BigUint64Array),Ri.set(BigUint64Array,"uint64")),i?(on.set("float16",n),Ri.set(n,"float16")):on.set("float16",Uint16Array)}}}),wI=De(()=>{"use strict";qs(),lf=e=>{let t=1;for(let n=0;n<e.length;n++){let i=e[n];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${n}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${i}`);t*=i}return t},df=(e,t)=>{switch(e.location){case"cpu":return new Tt(e.type,e.data,t);case"cpu-pinned":return new Tt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Tt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Tt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Tt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),qs=De(()=>{"use strict";gI(),bI(),yI(),wI(),Tt=class{constructor(e,t,n){uf();let i,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,u=e.dims,e.location){case"cpu-pinned":{let l=on.get(i);if(!l)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof l))throw new TypeError(`buffer should be of type ${l.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let l,d;if(typeof e=="string")if(i=e,d=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");l=t}else{let o=on.get(e);if(o===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&o===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${o.name} as data.`);e==="uint64"||e==="int64"?l=o.from(t,BigInt):l=o.from(t)}else if(t instanceof o)l=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")l=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&o!==Uint16Array)l=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${o}`)}else if(d=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let o=typeof e[0];if(o==="string")i="string",l=e;else if(o==="boolean")i="bool",l=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${o}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",l=Uint8Array.from(e);else{let o=Ri.get(e.constructor);if(o===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=o,l=e}if(d===void 0)d=[l.length];else if(!Array.isArray(d))throw new TypeError("A tensor's dims must be a number array");u=d,this.cpuData=l,this.dataLocation="cpu"}let p=lf(u);if(this.cpuData&&p!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(p/2)===this.cpuData.length))throw new Error(`Tensor's size(${p}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=u,this.size=p}static async fromImage(e,t){return rf(e,t)}static fromTexture(e,t){return nf(e,t)}static fromGpuBuffer(e,t){return of(e,t)}static fromMLTensor(e,t){return af(e,t)}static fromPinnedBuffer(e,t,n){return sf(e,t,n)}toDataURL(e){return ef(this,e)}toImageData(e){return tf(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return df(this,e)}}}),pf=De(()=>{"use strict";qs(),Qt=Tt}),cf=De(()=>{"use strict";Yc(),ua=(e,t)=>{(typeof Bt.trace>"u"?!Bt.wasm.trace:!Bt.trace)||console.timeStamp(`${e}::ORT::${t}`)},Os=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let u=0;u<n.length;u++){if(i&&!n[u].includes("TRACE_FUNC")){let p=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(p+=`::${t}`),ua("CPU",p);return}n[u].includes("TRACE_FUNC")&&(i=!0)}},an=e=>{(typeof Bt.trace>"u"?!Bt.wasm.trace:!Bt.trace)||Os("BEGIN",e)},sn=e=>{(typeof Bt.trace>"u"?!Bt.wasm.trace:!Bt.trace)||Os("END",e)}}),_I=De(()=>{"use strict";Jc(),pf(),cf(),ff=class hf{constructor(t){this.handler=t}async run(t,n,i){an();let u={},p={};if(typeof t!="object"||t===null||t instanceof Qt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let l=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof Qt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");l=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof i=="object"&&i!==null)p=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,a=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(a.indexOf(s)!==-1){let c=n[s];(c===null||c instanceof Qt)&&(r=!0,l=!1,u[s]=c)}if(r){if(typeof i=="object"&&i!==null)p=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else p=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(l)for(let r of this.outputNames)u[r]=null;let d=await this.handler.run(t,u,p),o={};for(let r in d)if(Object.hasOwnProperty.call(d,r)){let a=d[r];a instanceof Qt?o[r]=a:o[r]=new Qt(a.type,a.data,a.dims)}return sn(),o}async release(){return this.handler.dispose()}static async create(t,n,i,u){an();let p,l={};if(typeof t=="string"){if(p=t,typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(p=t,typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let a=t,s=0,c=t.byteLength;if(typeof n=="object"&&n!==null)l=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=a.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${a.byteLength}).`);if(c=t.byteLength-s,typeof i=="number"){if(c=i,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||s+c>a.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${a.byteLength-s}].`);if(typeof u=="object"&&u!==null)l=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");p=new Uint8Array(a,s,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[d,o]=await Zc(l),r=await d.createInferenceSessionHandler(p,o);return sn(),new hf(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),vI=De(()=>{"use strict";_I(),Gs=ff}),xI=De(()=>{"use strict"}),$I=De(()=>{"use strict"}),TI=De(()=>{"use strict"}),II=De(()=>{"use strict"}),mf={};Vs(mf,{InferenceSession:()=>Gs,TRACE:()=>ua,TRACE_FUNC_BEGIN:()=>an,TRACE_FUNC_END:()=>sn,Tensor:()=>Qt,env:()=>Ge,registerBackend:()=>Bi});ni=De(()=>{"use strict";fI(),mI(),vI(),pf(),xI(),$I(),cf(),TI(),II()}),Ws=De(()=>{"use strict"}),gf={};Vs(gf,{default:()=>bf});SI=De(()=>{"use strict";Of(),ii(),Ks(),Es="ort-wasm-proxy-worker",As=globalThis.self?.name===Es,As&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":Xs(n.wasm).then(()=>{eu(n).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:u}=n;tu(u,i).then(()=>{postMessage({type:t})},p=>{postMessage({type:t,err:p})});break}case"copy-from":{let{buffer:i}=n,u=da(i);postMessage({type:t,out:u});break}case"create":{let{model:i,options:u}=n;ru(i,u).then(p=>{postMessage({type:t,out:p})},p=>{postMessage({type:t,err:p})});break}case"release":nu(n),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:u,inputs:p,outputIndices:l,options:d}=n;iu(i,u,p,l,new Array(l.length).fill(null),d).then(o=>{o.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:o},au([...p,...o]))},o=>{postMessage({type:t,err:o})});break}case"end-profiling":ou(n),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),bf=As?null:e=>new Worker(e??$t,{type:"module",name:Es})}),Ks=De(()=>{"use strict";Ws(),ks=typeof location>"u"?void 0:location.origin,Cc=import.meta.url>"file:"&&import.meta.url<"file;",Nc=()=>{if(Cc){let e=URL;return new URL(new e("ort.wasm.bundle.min.mjs",import.meta.url).href,ks).href}return import.meta.url},$t=Nc(),Hs=()=>{if($t&&!$t.startsWith("blob:"))return $t.substring(0,$t.lastIndexOf("/")+1)},na=(e,t)=>{try{let n=t??$t;return(n?new URL(e,n):new URL(e)).origin===ks}catch{return!1}},zc=(e,t)=>{let n=t??$t;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},Rc=(e,t)=>`${t??"./"}${e}`,Ps=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Bc=async e=>(await import(e)).default,Ds=(SI(),Xc(gf)).default,yf=async()=>{if(!$t)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(na($t))return[void 0,Ds()];let e=await Ps($t);return[e,Ds(e)]},Cs=void 0,wf=async(e,t,n)=>{if(!e&&!t&&Cs&&$t&&na($t))return[void 0,Cs];{let i="ort-wasm-simd-threaded.mjs",u=e??zc(i,t),p=n&&u&&!na(u,t),l=p?await Ps(u):u??Rc(i,t);return[p?l:void 0,await Bc(l)]}}}),ii=De(()=>{"use strict";Ks(),ia=!1,Di=!1,zs=!1,Mc=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Fc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},jc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Xs=async e=>{if(ia)return Promise.resolve();if(Di)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(zs)throw new Error("previous call to 'initializeWebAssembly()' failed.");Di=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!jc())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Fc())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Mc();n>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let u=e.wasmPaths,p=typeof u=="string"?u:void 0,l=u?.mjs,d=l?.href??l,o=u?.wasm,r=o?.href??o,a=e.wasmBinary,[s,c]=await wf(d,p,n>1),f=!1,h=[];if(t>0&&h.push(new Promise(g=>{setTimeout(()=>{f=!0,g()},t)})),h.push(new Promise((g,_)=>{let w={numThreads:n};if(a)w.wasmBinary=a;else if(r||p)w.locateFile=b=>r??p+b;else if(d&&d.indexOf("blob:")!==0)w.locateFile=b=>new URL(b,d).href;else if(s){let b=Hs();b&&(w.locateFile=v=>b+v)}c(w).then(b=>{Di=!1,ia=!0,Ns=b,g(),s&&URL.revokeObjectURL(s)},b=>{Di=!1,zs=!0,_(b)})})),await Promise.race(h),f)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Xe=()=>{if(ia&&Ns)return Ns;throw new Error("WebAssembly is not initialized yet.")}}),Zs=De(()=>{"use strict";ii(),Jt=(e,t)=>{let n=Xe(),i=n.lengthBytesUTF8(e)+1,u=n._malloc(i);return n.stringToUTF8(e,u,i),t.push(u),u},la=(e,t,n,i)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([u,p])=>{let l=t?t+u:u;if(typeof p=="object")la(p,l+".",n,i);else if(typeof p=="string"||typeof p=="number")i(l,p.toString());else if(typeof p=="boolean")i(l,p?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof p}`)})},Ue=e=>{let t=Xe(),n=t.stackSave();try{let i=t.PTR_SIZE,u=t.stackAlloc(2*i);t._OrtGetLastError(u,u+i);let p=Number(t.getValue(u,i===4?"i32":"i64")),l=t.getValue(u+i,"*"),d=l?t.UTF8ToString(l):"";throw new Error(`${e} ERROR_CODE: ${p}, ERROR_MESSAGE: ${d}`)}finally{t.stackRestore(n)}}}),OI=De(()=>{"use strict";ii(),Zs(),_f=e=>{let t=Xe(),n=0,i=[],u=e||{};try{if(e?.logSeverityLevel===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(u.terminate=!1);let p=0;return e?.tag!==void 0&&(p=Jt(e.tag,i)),n=t._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,p),n===0&&Ue("Can't create run options."),e?.extra!==void 0&&la(e.extra,"",new WeakSet,(l,d)=>{let o=Jt(l,i),r=Jt(d,i);t._OrtAddRunConfigEntry(n,o,r)!==0&&Ue(`Can't set a run config entry: ${l} - ${d}.`)}),[n,i]}catch(p){throw n!==0&&t._OrtReleaseRunOptions(n),i.forEach(l=>t._free(l)),p}}}),EI=De(()=>{"use strict";ii(),Zs(),Lc=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Uc=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Vc=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},Ci=(e,t,n,i)=>{let u=Jt(t,i),p=Jt(n,i);Xe()._OrtAddSessionConfigEntry(e,u,p)!==0&&Ue(`Can't set a session config entry: ${t} - ${n}.`)},qc=async(e,t,n)=>{for(let i of t){let u=typeof i=="string"?i:i.name,p=[];switch(u){case"webnn":if(u="WEBNN",typeof i!="string"){let a=i?.deviceType;a&&Ci(e,"deviceType",a,n)}break;case"webgpu":if(u="JS",typeof i!="string"){let a=i;if(a?.preferredLayout){if(a.preferredLayout!=="NCHW"&&a.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${a.preferredLayout}`);Ci(e,"preferredLayout",a.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${u}`)}let l=Jt(u,n),d=p.length,o=0,r=0;if(d>0){o=Xe()._malloc(d*Xe().PTR_SIZE),n.push(o),r=Xe()._malloc(d*Xe().PTR_SIZE),n.push(r);for(let a=0;a<d;a++)Xe().setValue(o+a*Xe().PTR_SIZE,p[a][0],"*"),Xe().setValue(r+a*Xe().PTR_SIZE,p[a][1],"*")}await Xe()._OrtAppendExecutionProvider(e,l,o,r,d)!==0&&Ue(`Can't append execution provider: ${u}.`)}},vf=async e=>{let t=Xe(),n=0,i=[],u=e||{};Vc(u);try{let p=Lc(u.graphOptimizationLevel??"all"),l=Uc(u.executionMode??"sequential"),d=typeof u.logId=="string"?Jt(u.logId,i):0,o=u.logSeverityLevel??2;if(!Number.isInteger(o)||o<0||o>4)throw new Error(`log serverity level is not valid: ${o}`);let r=u.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let a=typeof u.optimizedModelFilePath=="string"?Jt(u.optimizedModelFilePath,i):0;if(n=t._OrtCreateSessionOptions(p,!!u.enableCpuMemArena,!!u.enableMemPattern,l,!!u.enableProfiling,0,d,o,r,a),n===0&&Ue("Can't create session options."),u.executionProviders&&await qc(n,u.executionProviders,i),u.enableGraphCapture!==void 0){if(typeof u.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${u.enableGraphCapture}`);Ci(n,"enableGraphCapture",u.enableGraphCapture.toString(),i)}if(u.freeDimensionOverrides)for(let[s,c]of Object.entries(u.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let f=Jt(s,i);t._OrtAddFreeDimensionOverride(n,f,c)!==0&&Ue(`Can't set a free dimension override: ${s} - ${c}.`)}return u.extra!==void 0&&la(u.extra,"",new WeakSet,(s,c)=>{Ci(n,s,c,i)}),[n,i]}catch(p){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Ue("Can't release session options."),i.forEach(l=>t._free(l)),p}}}),If=De(()=>{"use strict";ti=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},sa=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},ri=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((u,p)=>u*p,1);return n>0?Math.ceil(i*n):void 0},xf=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},$f=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Js=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Qs=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Tf=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Sf=De(()=>{"use strict";Ws(),Ys=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),i=n?parseInt(n,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let u=t.body.getReader(),p;try{p=new ArrayBuffer(i)}catch(d){if(d instanceof RangeError){let o=Math.ceil(i/65536);p=new WebAssembly.Memory({initial:o,maximum:o}).buffer}else throw d}let l=0;for(;;){let{done:d,value:o}=await u.read();if(d)break;let r=o.byteLength;new Uint8Array(p,l,r).set(o),l+=r}return new Uint8Array(p,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Of=De(()=>{"use strict";OI(),EI(),If(),ii(),Zs(),Sf(),Gc=(e,t)=>{Xe()._OrtInit(e,t)!==0&&Ue("Can't initialize onnxruntime.")},eu=async e=>{Gc(e.wasm.numThreads,$f(e.logLevel))},tu=async(e,t)=>{Xe().asyncInit?.()},tn=new Map,Wc=e=>{let t=Xe(),n=t.stackSave();try{let i=t.PTR_SIZE,u=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,u,u+i)!==0&&Ue("Can't get session input/output count.");let p=i===4?"i32":"i64";return[Number(t.getValue(u,p)),Number(t.getValue(u+i,p))]}finally{t.stackRestore(n)}},Rs=(e,t)=>{let n=Xe(),i=n.stackSave(),u=0;try{let p=n.PTR_SIZE,l=n.stackAlloc(2*p);n._OrtGetInputOutputMetadata(e,t,l,l+p)!==0&&Ue("Can't get session input/output metadata.");let d=Number(n.getValue(l,"*"));u=Number(n.getValue(l+p,"*"));let o=n.HEAP32[u/4];if(o===0)return[d,0];let r=n.HEAPU32[u/4+1],a=[];for(let s=0;s<r;s++){let c=Number(n.getValue(u+8+s*p,"*"));a.push(c!==0?n.UTF8ToString(c):Number(n.getValue(u+8+(s+r)*p,"*")))}return[d,o,a]}finally{n.stackRestore(i),u!==0&&n._OrtFree(u)}},da=e=>{let t=Xe(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},ru=async(e,t)=>{let n,i,u=Xe();Array.isArray(e)?[n,i]=e:e.buffer===u.HEAPU8.buffer?[n,i]=[e.byteOffset,e.byteLength]:[n,i]=da(e);let p=0,l=0,d=0,o=[],r=[],a=[];try{if([l,o]=await vf(t),t?.externalData&&u.mountExternalData){let v=[];for(let x of t.externalData){let T=typeof x=="string"?x:x.path;v.push(Ys(typeof x=="string"?x:x.data).then(S=>{u.mountExternalData(T,S)}))}await Promise.all(v)}for(let v of t?.executionProviders??[])if((typeof v=="string"?v:v.name)==="webnn"){if(u.shouldTransferToMLTensor=!1,typeof v!="string"){let x=v,T=x?.context,S=x?.gpuDevice,O=x?.deviceType,A=x?.powerPreference;T?u.currentContext=T:S?u.currentContext=await u.webnnCreateMLContext(S):u.currentContext=await u.webnnCreateMLContext({deviceType:O,powerPreference:A})}else u.currentContext=await u.webnnCreateMLContext();break}p=await u._OrtCreateSession(n,i,l),u.webgpuOnCreateSession?.(p),p===0&&Ue("Can't create a session."),u.jsepOnCreateSession?.(),u.currentContext&&(u.webnnRegisterMLContext(p,u.currentContext),u.currentContext=void 0,u.shouldTransferToMLTensor=!0);let[s,c]=Wc(p),f=!!t?.enableGraphCapture,h=[],g=[],_=[],w=[],b=[];for(let v=0;v<s;v++){let[x,T,S]=Rs(p,v);x===0&&Ue("Can't get an input name."),r.push(x);let O=u.UTF8ToString(x);h.push(O),_.push(T===0?{name:O,isTensor:!1}:{name:O,isTensor:!0,type:sa(T),shape:S})}for(let v=0;v<c;v++){let[x,T,S]=Rs(p,v+s);x===0&&Ue("Can't get an output name."),a.push(x);let O=u.UTF8ToString(x);g.push(O),w.push(T===0?{name:O,isTensor:!1}:{name:O,isTensor:!0,type:sa(T),shape:S})}return tn.set(p,[p,r,a,null,f,!1]),[p,h,g,_,w]}catch(s){throw r.forEach(c=>u._OrtFree(c)),a.forEach(c=>u._OrtFree(c)),d!==0&&u._OrtReleaseBinding(d)!==0&&Ue("Can't release IO binding."),p!==0&&u._OrtReleaseSession(p)!==0&&Ue("Can't release session."),s}finally{u._free(n),l!==0&&u._OrtReleaseSessionOptions(l)!==0&&Ue("Can't release session options."),o.forEach(s=>u._free(s)),u.unmountExternalData?.()}},nu=e=>{let t=Xe(),n=tn.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,u,p,l,d]=n;l&&(d&&t._OrtClearBoundOutputs(l.handle)!==0&&Ue("Can't clear bound outputs."),t._OrtReleaseBinding(l.handle)!==0&&Ue("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),u.forEach(o=>t._OrtFree(o)),p.forEach(o=>t._OrtFree(o)),t._OrtReleaseSession(i)!==0&&Ue("Can't release session."),tn.delete(e)},Bs=async(e,t,n,i,u,p,l=!1)=>{if(!e){t.push(0);return}let d=Xe(),o=d.PTR_SIZE,r=e[0],a=e[1],s=e[3],c=s,f,h;if(r==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(l&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${p} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let w=e[2].gpuBuffer;h=ri(ti(r),a);{let b=d.jsepRegisterBuffer;if(!b)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');f=b(i,p,w,h)}}else if(s==="ml-tensor"){let w=e[2].mlTensor;h=ri(ti(r),a);let b=d.webnnRegisterMLTensor;if(!b)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');f=b(i,w,ti(r),a)}else{let w=e[2];if(Array.isArray(w)){h=o*w.length,f=d._malloc(h),n.push(f);for(let b=0;b<w.length;b++){if(typeof w[b]!="string")throw new TypeError(`tensor data at index ${b} is not a string`);d.setValue(f+b*o,Jt(w[b],n),"*")}}else{let b=d.webnnIsGraphInput,v=d.webnnIsGraphOutput;if(r!=="string"&&b&&v){let x=d.UTF8ToString(u);if(b(i,x)||v(i,x)){let T=ti(r);h=ri(T,a),c="ml-tensor";let S=d.webnnCreateTemporaryTensor,O=d.webnnUploadTensor;if(!S||!O)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let A=await S(i,T,a);O(A,new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),f=A}else h=w.byteLength,f=d._malloc(h),n.push(f),d.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,h),f)}else h=w.byteLength,f=d._malloc(h),n.push(f),d.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,h),f)}}let g=d.stackSave(),_=d.stackAlloc(4*a.length);try{a.forEach((b,v)=>d.setValue(_+v*o,b,o===4?"i32":"i64"));let w=d._OrtCreateTensor(ti(r),f,h,_,a.length,Tf(c));w===0&&Ue(`Can't create tensor for input/output. session=${i}, index=${p}.`),t.push(w)}finally{d.stackRestore(g)}},iu=async(e,t,n,i,u,p)=>{let l=Xe(),d=l.PTR_SIZE,o=tn.get(e);if(!o)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=o[0],a=o[1],s=o[2],c=o[3],f=o[4],h=o[5],g=t.length,_=i.length,w=0,b=[],v=[],x=[],T=[],S=l.stackSave(),O=l.stackAlloc(g*d),A=l.stackAlloc(g*d),P=l.stackAlloc(_*d),C=l.stackAlloc(_*d);try{[w,b]=_f(p);for(let k=0;k<g;k++)await Bs(n[k],v,T,e,a[t[k]],t[k],f);for(let k=0;k<_;k++)await Bs(u[k],x,T,e,s[i[k]],g+i[k],f);for(let k=0;k<g;k++)l.setValue(O+k*d,v[k],"*"),l.setValue(A+k*d,a[t[k]],"*");for(let k=0;k<_;k++)l.setValue(P+k*d,x[k],"*"),l.setValue(C+k*d,s[i[k]],"*");l.jsepOnRunStart?.(r),l.webnnOnRunStart?.(r);let R;R=await l._OrtRun(r,A,O,g,C,_,P,w),R!==0&&Ue("failed to call OrtRun().");let N=[],G=[];for(let k=0;k<_;k++){let U=Number(l.getValue(P+k*d,"*"));if(U===x[k]){N.push(u[k]);continue}let W=l.stackSave(),M=l.stackAlloc(4*d),ee=!1,H,Z=0;try{l._OrtGetTensorData(U,M,M+d,M+2*d,M+3*d)!==0&&Ue(`Can't access output tensor data on index ${k}.`);let B=d===4?"i32":"i64",K=Number(l.getValue(M,B));Z=l.getValue(M+d,"*");let re=l.getValue(M+d*2,"*"),z=Number(l.getValue(M+d*3,B)),ne=[];for(let he=0;he<z;he++)ne.push(Number(l.getValue(re+he*d,B)));l._OrtFree(re)!==0&&Ue("Can't free memory for tensor dims.");let $e=ne.reduce((he,ce)=>he*ce,1);H=sa(K);let Qe=c?.outputPreferredLocations[i[k]];if(H==="string"){if(Qe==="gpu-buffer"||Qe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let he=[];for(let ce=0;ce<$e;ce++){let Te=l.getValue(Z+ce*d,"*"),it=l.getValue(Z+(ce+1)*d,"*"),_r=ce===$e-1?void 0:it-Te;he.push(l.UTF8ToString(Te,_r))}N.push([H,ne,he,"cpu"])}else if(Qe==="gpu-buffer"&&$e>0){let he=l.jsepGetBuffer;if(!he)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ce=he(Z),Te=ri(K,$e);if(Te===void 0||!Js(H))throw new Error(`Unsupported data type: ${H}`);ee=!0,N.push([H,ne,{gpuBuffer:ce,download:l.jsepCreateDownloader(ce,Te,H),dispose:()=>{l._OrtReleaseTensor(U)!==0&&Ue("Can't release tensor.")}},"gpu-buffer"])}else if(Qe==="ml-tensor"&&$e>0){let he=l.webnnEnsureTensor,ce=l.webnnIsGraphInputOutputTypeSupported;if(!he||!ce)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(ri(K,$e)===void 0||!Qs(H))throw new Error(`Unsupported data type: ${H}`);if(!ce(e,H,!1))throw new Error(`preferredLocation "ml-tensor" for ${H} output is not supported by current WebNN Context.`);let Te=await he(e,Z,K,ne,!1);ee=!0,N.push([H,ne,{mlTensor:Te,download:l.webnnCreateMLTensorDownloader(Z,H),dispose:()=>{l.webnnReleaseTensorId(Z),l._OrtReleaseTensor(U)}},"ml-tensor"])}else if(Qe==="ml-tensor-cpu-output"&&$e>0){let he=l.webnnCreateMLTensorDownloader(Z,H)(),ce=N.length;ee=!0,G.push((async()=>{let Te=[ce,await he];return l.webnnReleaseTensorId(Z),l._OrtReleaseTensor(U),Te})()),N.push([H,ne,[],"cpu"])}else{let he=xf(H),ce=new he($e);new Uint8Array(ce.buffer,ce.byteOffset,ce.byteLength).set(l.HEAPU8.subarray(Z,Z+ce.byteLength)),N.push([H,ne,ce,"cpu"])}}finally{l.stackRestore(W),H==="string"&&Z&&l._free(Z),ee||l._OrtReleaseTensor(U)}}c&&!f&&(l._OrtClearBoundOutputs(c.handle)!==0&&Ue("Can't clear bound outputs."),tn.set(e,[r,a,s,c,f,!1]));for(let[k,U]of await Promise.all(G))N[k][2]=U;return N}finally{l.webnnOnRunEnd?.(r),l.stackRestore(S),v.forEach(R=>l._OrtReleaseTensor(R)),x.forEach(R=>l._OrtReleaseTensor(R)),T.forEach(R=>l._free(R)),w!==0&&l._OrtReleaseRunOptions(w),b.forEach(R=>l._free(R))}},ou=e=>{let t=Xe(),n=tn.get(e);if(!n)throw new Error("invalid session id");let i=n[0],u=t._OrtEndProfiling(i);u===0&&Ue("Can't get an profile file name."),t._OrtFree(u)},au=e=>{let t=[];for(let n of e){let i=n[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),zf=De(()=>{"use strict";ni(),Of(),ii(),Ks(),Rr=()=>!!Ge.wasm.proxy&&typeof document<"u",ei=!1,Ni=!1,zi=!1,aa=new Map,rn=(e,t)=>{let n=aa.get(e);n?n.push(t):aa.set(e,[t])},nn=()=>{if(ei||!Ni||zi||!Rt)throw new Error("worker not ready")},Hc=e=>{switch(e.data.type){case"init-wasm":ei=!1,e.data.err?(zi=!0,Ms[1](e.data.err)):(Ni=!0,Ms[0]()),oa&&(URL.revokeObjectURL(oa),oa=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=aa.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Ef=async()=>{if(!Ni){if(ei)throw new Error("multiple calls to 'initWasm()' detected.");if(zi)throw new Error("previous call to 'initWasm()' failed.");if(ei=!0,Rr())return new Promise((e,t)=>{Rt?.terminate(),yf().then(([n,i])=>{try{Rt=i,Rt.onerror=p=>t(p),Rt.onmessage=Hc,Ms=[e,t];let u={type:"init-wasm",in:Ge};if(!u.in.wasm.wasmPaths&&n){let p=Hs();p&&(u.in.wasm.wasmPaths=p)}Rt.postMessage(u),oa=n}catch(u){t(u)}},t)});try{await Xs(Ge.wasm),await eu(Ge),Ni=!0}catch(e){throw zi=!0,e}finally{ei=!1}}},Af=async e=>{if(Rr())return nn(),new Promise((t,n)=>{rn("init-ep",[t,n]);let i={type:"init-ep",in:{epName:e,env:Ge}};Rt.postMessage(i)});await tu(Ge,e)},kf=async e=>Rr()?(nn(),new Promise((t,n)=>{rn("copy-from",[t,n]);let i={type:"copy-from",in:{buffer:e}};Rt.postMessage(i,[e.buffer])})):da(e),Pf=async(e,t)=>{if(Rr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return nn(),new Promise((n,i)=>{rn("create",[n,i]);let u={type:"create",in:{model:e,options:{...t}}},p=[];e instanceof Uint8Array&&p.push(e.buffer),Rt.postMessage(u,p)})}else return ru(e,t)},Df=async e=>{if(Rr())return nn(),new Promise((t,n)=>{rn("release",[t,n]);let i={type:"release",in:e};Rt.postMessage(i)});nu(e)},Cf=async(e,t,n,i,u,p)=>{if(Rr()){if(n.some(l=>l[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(u.some(l=>l))throw new Error("pre-allocated output tensor is not supported for proxy.");return nn(),new Promise((l,d)=>{rn("run",[l,d]);let o=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:o,outputIndices:i,options:p}};Rt.postMessage(r,au(o))})}else return iu(e,t,n,i,u,p)},Nf=async e=>{if(Rr())return nn(),new Promise((t,n)=>{rn("end-profiling",[t,n]);let i={type:"end-profiling",in:e};Rt.postMessage(i)});ou(e)}}),AI=De(()=>{"use strict";ni(),zf(),If(),Ws(),Sf(),Fs=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Kc=e=>{switch(e[3]){case"cpu":return new Qt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Js(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:i,dispose:u}=e[2];return Qt.fromGpuBuffer(n,{dataType:t,dims:e[1],download:i,dispose:u})}case"ml-tensor":{let t=e[0];if(!Qs(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:i,dispose:u}=e[2];return Qt.fromMLTensor(n,{dataType:t,dims:e[1],download:i,dispose:u})}default:throw new Error(`invalid data location: ${e[3]}`)}},Rf=class{async fetchModelAndCopyToWasmMemory(e){return kf(await Ys(e))}async loadModel(e,t){an();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Pf(n,t),sn()}async dispose(){return Df(this.sessionId)}async run(e,t,n){an();let i=[],u=[];Object.entries(e).forEach(s=>{let c=s[0],f=s[1],h=this.inputNames.indexOf(c);if(h===-1)throw new Error(`invalid input '${c}'`);i.push(f),u.push(h)});let p=[],l=[];Object.entries(t).forEach(s=>{let c=s[0],f=s[1],h=this.outputNames.indexOf(c);if(h===-1)throw new Error(`invalid output '${c}'`);p.push(f),l.push(h)});let d=i.map((s,c)=>Fs(s,()=>`input "${this.inputNames[u[c]]}"`)),o=p.map((s,c)=>s?Fs(s,()=>`output "${this.outputNames[l[c]]}"`):null),r=await Cf(this.sessionId,u,d,l,o,n),a={};for(let s=0;s<r.length;s++)a[this.outputNames[l[s]]]=p[s]??Kc(r[s]);return sn(),a}startProfiling(){}endProfiling(){Nf(this.sessionId)}}}),Bf={};Vs(Bf,{OnnxruntimeWebAssemblyBackend:()=>Ls,initializeFlags:()=>js,wasmBackend:()=>Mf});kI=De(()=>{"use strict";ni(),zf(),AI(),js=()=>{(typeof Ge.wasm.initTimeout!="number"||Ge.wasm.initTimeout<0)&&(Ge.wasm.initTimeout=0);let e=Ge.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ge.wasm.simd=!1),typeof Ge.wasm.proxy!="boolean"&&(Ge.wasm.proxy=!1),typeof Ge.wasm.trace!="boolean"&&(Ge.wasm.trace=!1),typeof Ge.wasm.numThreads!="number"||!Number.isInteger(Ge.wasm.numThreads)||Ge.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ge.wasm.numThreads=1;else{let t=typeof navigator>"u"?pI("node:os").cpus().length:navigator.hardwareConcurrency;Ge.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Ls=class{async init(e){js(),await Ef(),await Af(e)}async createInferenceSessionHandler(e,t){let n=new Rf;return await n.loadModel(e,t),n}},Mf=new Ls});ni();ni();ni();PI="1.22.0",DI=mf;{let e=(kI(),Xc(Bf)).wasmBackend;Bi("cpu",e,10),Bi("wasm",e,10)}Object.defineProperty(Ge.versions,"web",{value:PI,enumerable:!0})});var t_={};Yo(t_,{InferenceSession:()=>Sl,TRACE:()=>to,TRACE_FUNC_BEGIN:()=>ar,TRACE_FUNC_END:()=>jt,Tensor:()=>or,default:()=>QS,env:()=>Ve,registerBackend:()=>mn});var Tl,CI,NI,zI,RI,Q,li,BI,eo,Mi,Br,mn,jf,yb,wb,MI,_b,FI,uu,Ft,vb,Ve,jI,xb,$b,LI,pa,Tb,Ib,Sb,Ob,Eb,UI,cn,Xi,lu,Ab,VI,kb,Pb,qI,St,Il,or,Db,to,du,ar,jt,Cb,Nb,GI,Sl,WI,HI,KI,XI,ZI,Rb,sr,Ol,Bb,pu,cu,Mb,JI,Fb,fu,hu,jb,Lf,QI,mu,ul,Uf,It,Lb,ca,Vf,qf,gu,Gf,bu,Ub,yu,Vb,El,wu,fa,Fi,_u,Wf,Hf,Kf,Al,Le,wn,ir,Sa,Ne,kl,qb,YI,Xf,Zf,Jf,ji,Qf,Gb,eS,fn,Sr,hn,Ca,Oa,Pl,Dl,ll,fe,Cl,Wb,Yf,eh,th,rh,Nl,nh,ve,Or,ih,si,F,Ea,Hb,Kb,Xb,me,zl,Zb,vu,dl,xu,oh,$u,ah,Tu,Iu,Su,sh,Jb,tS,Li,uh,Qb,rS,Rl,Ou,ha,ma,lh,dh,Eu,pl,ph,Yb,nS,ch,Pe,et,ui,ga,ot,ht,le,Je,cl,ai,jr,se,Ui,q,oe,ey,Bl,fh,ty,ge,hh,Au,mh,gh,bh,yh,Ot,ry,ny,Lr,wh,_h,vh,xh,$h,Th,Ih,Sh,Oh,Eh,Yt,iy,oy,ay,sy,uy,ly,dy,py,cy,fy,iS,er,Ah,Aa,fl,tr,kh,Ph,Dh,Ch,Nh,zh,Rh,Bh,Mh,Fh,rr,hy,my,gy,by,yy,wy,_y,vy,xy,$y,Ml,ku,Ty,Iy,hl,oS,jh,ba,Lh,Uh,Vh,ro,qh,Sy,Fl,Gh,Wh,Hh,Oy,aS,Kh,Xh,Ey,sS,Zh,Ae,Ay,ky,Py,Dy,Cy,Ny,zy,Ry,By,Jh,My,Fy,jy,Ly,Ji,Uy,Ia,Vy,qy,Gy,Wy,Hy,Ky,Xy,Zy,Jy,Qy,Yy,e0,t0,r0,n0,i0,Pu,o0,ml,gl,a0,s0,u0,Qh,Yh,l0,jl,em,tm,d0,uS,rm,nm,nr,p0,c0,f0,h0,m0,g0,b0,y0,w0,_0,lS,im,om,am,sm,v0,x0,dS,gn,bn,yn,Ll,_n,st,$0,Ul,T0,pS,Yi,Vl,ql,um,lm,bl,Du,dm,yl,pm,ka,Gl,cm,I0,cS,fm,Cu,Vi,hm,Nu,mm,S0,O0,fS,E0,A0,hS,gm,ya,bm,wa,wl,zu,ym,wm,_l,mS,k0,gS,_m,vm,xm,Ru,P0,$m,Bu,Tm,D0,bS,Im,C0,N0,yS,Sm,Om,Em,z0,R0,wS,_a,qi,Mu,Am,km,Pm,Dm,Fu,Cm,B0,M0,_S,Nm,ju,zm,Rm,F0,vS,Bm,j0,xS,Mm,Fm,L0,U0,$S,jm,V0,q0,TS,Lm,Um,G0,W0,IS,Vm,qm,H0,K0,SS,Gm,Wm,X0,Z0,OS,gr,Ir,un,ln,Hm,Km,Xm,Zm,Jm,Qm,Ym,eg,J0,Q0,ES,yt,tg,Y0,Lu,rg,Qi,ew,tw,ng,ig,og,ag,vl,rw,nw,iw,sg,Pa,ow,aw,ug,lg,Uu,dg,sw,AS,Vu,pg,cg,uw,kS,fg,hg,lw,PS,mg,dw,DS,gg,bg,yg,pw,cw,CS,wg,_g,vg,xg,$g,Tg,Ig,Sg,fw,NS,Gi,qu,Gu,Wu,Hu,Og,Eg,Ku,Xu,hw,mw,Zu,gw,bw,Ju,yw,ww,_w,vw,zS,Ag,kg,xw,$w,RS,Pg,Dg,Tw,BS,Cg,Qu,Yu,Ng,Iw,Sw,MS,zg,Rg,Bg,el,Mg,Fg,jg,Lg,Ug,Vg,qg,Gg,tl,Wg,Hg,Kg,Xg,Zg,Ow,Ew,FS,Jg,Qg,Aw,jS,Yg,Wi,eb,rl,tb,rb,kw,Pw,LS,nb,ib,Dw,Cw,US,nl,ob,ab,sb,Nw,VS,ub,lb,zw,qS,Rw,GS,Bw,WS,Mw,db,pb,cb,Fw,HS,jw,va,fb,Lw,KS,hb,Wl,Hl,Mr,mb,il,Da,Kl,Xl,ol,Zl,Jl,Ql,Vw,Fr,Mt,oi,Hi,Ki,xa,al,$a,dn,pn,gb,qw,Gw,Ww,Hw,Kw,Xw,Zw,Jw,sl,bb,Qw,XS,Yw,xl,$l,e_,ZS,JS,QS,r_=Qo(()=>{Tl=Object.defineProperty,CI=Object.getOwnPropertyDescriptor,NI=Object.getOwnPropertyNames,zI=Object.prototype.hasOwnProperty,RI=(e=>typeof xt<"u"?xt:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof xt<"u"?xt:t)[n]}):e)(function(e){if(typeof xt<"u")return xt.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Q=(e,t)=>()=>(e&&(t=e(e=0)),t),li=(e,t)=>{for(var n in t)Tl(e,n,{get:t[n],enumerable:!0})},BI=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of NI(t))!zI.call(e,u)&&u!==n&&Tl(e,u,{get:()=>t[u],enumerable:!(i=CI(t,u))||i.enumerable});return e},eo=e=>BI(Tl({},"__esModule",{value:!0}),e),wb=Q(()=>{"use strict";Mi=new Map,Br=[],mn=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Mi.get(e);if(i===void 0)Mi.set(e,{backend:t,priority:n});else{if(i.priority>n)return;if(i.priority===n&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=Br.indexOf(e);u!==-1&&Br.splice(u,1);for(let p=0;p<Br.length;p++)if(Mi.get(Br[p]).priority<=n){Br.splice(p,0,e);return}Br.push(e)}return}throw new TypeError("not a valid backend")},jf=async e=>{let t=Mi.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return n||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},yb=async e=>{let t=e.executionProviders||[],n=t.map(o=>typeof o=="string"?o:o.name),i=n.length===0?Br:n,u,p=[],l=new Set;for(let o of i){let r=await jf(o);typeof r=="string"?p.push({name:o,err:r}):(u||(u=r),u===r&&l.add(o))}if(!u)throw new Error(`no available backend found. ERR: ${p.map(o=>`[${o.name}] ${o.err}`).join(", ")}`);for(let{name:o,err:r}of p)n.includes(o)&&console.warn(`removing requested execution provider "${o}" from session options because it is not available: ${r}`);let d=t.filter(o=>l.has(typeof o=="string"?o:o.name));return[u,new Proxy(e,{get:(o,r)=>r==="executionProviders"?d:Reflect.get(o,r)})]}}),MI=Q(()=>{"use strict";wb()}),FI=Q(()=>{"use strict";_b="1.22.0"}),vb=Q(()=>{"use strict";FI(),uu="warning",Ft={wasm:{},webgl:{},webgpu:{},versions:{common:_b},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);uu=e}},get logLevel(){return uu}},Object.defineProperty(Ft,"logLevel",{enumerable:!0})}),jI=Q(()=>{"use strict";vb(),Ve=Ft}),LI=Q(()=>{"use strict";xb=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let i=n.getContext("2d");if(i!=null){let u,p;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],p=e.dims[3]):(u=e.dims[3],p=e.dims[2]);let l=t?.format!==void 0?t.format:"RGB",d=t?.norm,o,r;d===void 0||d.mean===void 0?o=[255,255,255,255]:typeof d.mean=="number"?o=[d.mean,d.mean,d.mean,d.mean]:(o=[d.mean[0],d.mean[1],d.mean[2],0],d.mean[3]!==void 0&&(o[3]=d.mean[3])),d===void 0||d.bias===void 0?r=[0,0,0,0]:typeof d.bias=="number"?r=[d.bias,d.bias,d.bias,d.bias]:(r=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(r[3]=d.bias[3]));let a=p*u,s=0,c=a,f=a*2,h=-1;l==="RGBA"?(s=0,c=a,f=a*2,h=a*3):l==="RGB"?(s=0,c=a,f=a*2):l==="RBG"&&(s=0,f=a,c=a*2);for(let g=0;g<p;g++)for(let _=0;_<u;_++){let w=(e.data[s++]-r[0])*o[0],b=(e.data[c++]-r[1])*o[1],v=(e.data[f++]-r[2])*o[2],x=h===-1?255:(e.data[h++]-r[3])*o[3];i.fillStyle="rgba("+w+","+b+","+v+","+x+")",i.fillRect(_,g,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},$b=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(n!=null){let u,p,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],p=e.dims[1],l=e.dims[3]):(u=e.dims[3],p=e.dims[2],l=e.dims[1]);let d=t!==void 0&&t.format!==void 0?t.format:"RGB",o=t?.norm,r,a;o===void 0||o.mean===void 0?r=[255,255,255,255]:typeof o.mean=="number"?r=[o.mean,o.mean,o.mean,o.mean]:(r=[o.mean[0],o.mean[1],o.mean[2],255],o.mean[3]!==void 0&&(r[3]=o.mean[3])),o===void 0||o.bias===void 0?a=[0,0,0,0]:typeof o.bias=="number"?a=[o.bias,o.bias,o.bias,o.bias]:(a=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(a[3]=o.bias[3]));let s=p*u;if(t!==void 0&&(t.format!==void 0&&l===4&&t.format!=="RGBA"||l===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,f=0,h=1,g=2,_=3,w=0,b=s,v=s*2,x=-1;d==="RGBA"?(w=0,b=s,v=s*2,x=s*3):d==="RGB"?(w=0,b=s,v=s*2):d==="RBG"&&(w=0,v=s,b=s*2),i=n.createImageData(u,p);for(let T=0;T<p*u;f+=c,h+=c,g+=c,_+=c,T++)i.data[f]=(e.data[w++]-a[0])*r[0],i.data[h]=(e.data[b++]-a[1])*r[1],i.data[g]=(e.data[v++]-a[2])*r[2],i.data[_]=x===-1?255:(e.data[x++]-a[3])*r[3]}else throw new Error("Can not access image data");return i}}),UI=Q(()=>{"use strict";Il(),pa=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:i}=t,u=t.norm??{mean:255,bias:0},p,l;typeof u.mean=="number"?p=[u.mean,u.mean,u.mean,u.mean]:p=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?l=[u.bias,u.bias,u.bias,u.bias]:l=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let d=t.format!==void 0?t.format:"RGBA",o=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*i,a=o==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,c=0,f=1,h=2,g=3,_=0,w=r,b=r*2,v=-1;d==="RGB"&&(s=3,c=0,f=1,h=2,g=-1),o==="RGBA"?v=r*3:o==="RBG"?(_=0,b=r,w=r*2):o==="BGR"&&(b=0,w=r,_=r*2);for(let x=0;x<r;x++,c+=s,h+=s,f+=s,g+=s)a[_++]=(e[c]+l[0])/p[0],a[w++]=(e[f]+l[1])/p[1],a[b++]=(e[h]+l[2])/p[2],v!==-1&&g!==-1&&(a[v++]=(e[g]+l[3])/p[3]);return o==="RGBA"?new St("float32",a,[1,4,n,i]):new St("float32",a,[1,3,n,i])},Tb=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,p=typeof e=="string",l,d=t??{},o=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=a=>typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||a instanceof OffscreenCanvas?a.getContext("2d"):null;if(n){let a=o();a.width=e.width,a.height=e.height;let s=r(a);if(s!=null){let c=e.height,f=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,f=t.resizedWidth),t!==void 0){if(d=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");d.tensorFormat="RGBA",d.height=c,d.width=f}else d.tensorFormat="RGBA",d.height=c,d.width=f;s.drawImage(e,0,0),l=s.getImageData(0,0,f,c).data}else throw new Error("Can not access image data")}else if(i){let a,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(a=t.resizedHeight,s=t.resizedWidth):(a=e.height,s=e.width),t!==void 0&&(d=t),d.format="RGBA",d.height=a,d.width=s,t!==void 0){let c=o();c.width=s,c.height=a;let f=r(c);if(f!=null)f.putImageData(e,0,0),l=f.getImageData(0,0,s,a).data;else throw new Error("Can not access image data")}else l=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let a=o();a.width=e.width,a.height=e.height;let s=r(a);if(s!=null){let c=e.height,f=e.width;return s.drawImage(e,0,0,f,c),l=s.getImageData(0,0,f,c).data,d.height=c,d.width=f,pa(l,d)}else throw new Error("Can not access image data")}else{if(p)return new Promise((a,s)=>{let c=o(),f=r(c);if(!e||!f)return s();let h=new Image;h.crossOrigin="Anonymous",h.src=e,h.onload=()=>{c.width=h.width,c.height=h.height,f.drawImage(h,0,0,c.width,c.height);let g=f.getImageData(0,0,c.width,c.height);d.height=c.height,d.width=c.width,a(pa(g.data,d))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(l!==void 0)return pa(l,d);throw new Error("Input data provided is not supported - aborted tensor creation")},Ib=(e,t)=>{let{width:n,height:i,download:u,dispose:p}=t,l=[1,i,n,4];return new St({location:"texture",type:"float32",texture:e,dims:l,download:u,dispose:p})},Sb=(e,t)=>{let{dataType:n,dims:i,download:u,dispose:p}=t;return new St({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:i,download:u,dispose:p})},Ob=(e,t)=>{let{dataType:n,dims:i,download:u,dispose:p}=t;return new St({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:i,download:u,dispose:p})},Eb=(e,t,n)=>new St({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),VI=Q(()=>{"use strict";cn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Xi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),lu=!1,Ab=()=>{if(!lu){lu=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,i=typeof n<"u"&&n.from;e&&(cn.set("int64",BigInt64Array),Xi.set(BigInt64Array,"int64")),t&&(cn.set("uint64",BigUint64Array),Xi.set(BigUint64Array,"uint64")),i?(cn.set("float16",n),Xi.set(n,"float16")):cn.set("float16",Uint16Array)}}}),qI=Q(()=>{"use strict";Il(),kb=e=>{let t=1;for(let n=0;n<e.length;n++){let i=e[n];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${n}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${i}`);t*=i}return t},Pb=(e,t)=>{switch(e.location){case"cpu":return new St(e.type,e.data,t);case"cpu-pinned":return new St({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new St({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new St({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new St({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Il=Q(()=>{"use strict";LI(),UI(),VI(),qI(),St=class{constructor(e,t,n){Ab();let i,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,u=e.dims,e.location){case"cpu-pinned":{let l=cn.get(i);if(!l)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof l))throw new TypeError(`buffer should be of type ${l.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let l,d;if(typeof e=="string")if(i=e,d=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");l=t}else{let o=cn.get(e);if(o===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&o===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${o.name} as data.`);e==="uint64"||e==="int64"?l=o.from(t,BigInt):l=o.from(t)}else if(t instanceof o)l=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")l=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&o!==Uint16Array)l=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${o}`)}else if(d=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let o=typeof e[0];if(o==="string")i="string",l=e;else if(o==="boolean")i="bool",l=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${o}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",l=Uint8Array.from(e);else{let o=Xi.get(e.constructor);if(o===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=o,l=e}if(d===void 0)d=[l.length];else if(!Array.isArray(d))throw new TypeError("A tensor's dims must be a number array");u=d,this.cpuData=l,this.dataLocation="cpu"}let p=kb(u);if(this.cpuData&&p!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(p/2)===this.cpuData.length))throw new Error(`Tensor's size(${p}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=u,this.size=p}static async fromImage(e,t){return Tb(e,t)}static fromTexture(e,t){return Ib(e,t)}static fromGpuBuffer(e,t){return Sb(e,t)}static fromMLTensor(e,t){return Ob(e,t)}static fromPinnedBuffer(e,t,n){return Eb(e,t,n)}toDataURL(e){return xb(this,e)}toImageData(e){return $b(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Pb(this,e)}}}),Db=Q(()=>{"use strict";Il(),or=St}),Cb=Q(()=>{"use strict";vb(),to=(e,t)=>{(typeof Ft.trace>"u"?!Ft.wasm.trace:!Ft.trace)||console.timeStamp(`${e}::ORT::${t}`)},du=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let u=0;u<n.length;u++){if(i&&!n[u].includes("TRACE_FUNC")){let p=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(p+=`::${t}`),to("CPU",p);return}n[u].includes("TRACE_FUNC")&&(i=!0)}},ar=e=>{(typeof Ft.trace>"u"?!Ft.wasm.trace:!Ft.trace)||du("BEGIN",e)},jt=e=>{(typeof Ft.trace>"u"?!Ft.wasm.trace:!Ft.trace)||du("END",e)}}),GI=Q(()=>{"use strict";wb(),Db(),Cb(),Nb=class zb{constructor(t){this.handler=t}async run(t,n,i){ar();let u={},p={};if(typeof t!="object"||t===null||t instanceof or||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let l=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof or)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");l=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof i=="object"&&i!==null)p=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,a=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(a.indexOf(s)!==-1){let c=n[s];(c===null||c instanceof or)&&(r=!0,l=!1,u[s]=c)}if(r){if(typeof i=="object"&&i!==null)p=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else p=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(l)for(let r of this.outputNames)u[r]=null;let d=await this.handler.run(t,u,p),o={};for(let r in d)if(Object.hasOwnProperty.call(d,r)){let a=d[r];a instanceof or?o[r]=a:o[r]=new or(a.type,a.data,a.dims)}return jt(),o}async release(){return this.handler.dispose()}static async create(t,n,i,u){ar();let p,l={};if(typeof t=="string"){if(p=t,typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(p=t,typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let a=t,s=0,c=t.byteLength;if(typeof n=="object"&&n!==null)l=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=a.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${a.byteLength}).`);if(c=t.byteLength-s,typeof i=="number"){if(c=i,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||s+c>a.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${a.byteLength-s}].`);if(typeof u=="object"&&u!==null)l=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");p=new Uint8Array(a,s,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[d,o]=await yb(l),r=await d.createInferenceSessionHandler(p,o);return jt(),new zb(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),WI=Q(()=>{"use strict";GI(),Sl=Nb}),HI=Q(()=>{"use strict"}),KI=Q(()=>{"use strict"}),XI=Q(()=>{"use strict"}),ZI=Q(()=>{"use strict"}),Rb={};li(Rb,{InferenceSession:()=>Sl,TRACE:()=>to,TRACE_FUNC_BEGIN:()=>ar,TRACE_FUNC_END:()=>jt,Tensor:()=>or,env:()=>Ve,registerBackend:()=>mn});sr=Q(()=>{"use strict";MI(),jI(),WI(),Db(),HI(),KI(),Cb(),XI(),ZI()}),Ol=Q(()=>{"use strict"}),Bb={};li(Bb,{default:()=>Mb});JI=Q(()=>{"use strict";Vw(),wn(),El(),pu="ort-wasm-proxy-worker",cu=globalThis.self?.name===pu,cu&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":Al(n.wasm).then(()=>{Wl(n).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:u}=n;Hl(u,i).then(()=>{postMessage({type:t})},p=>{postMessage({type:t,err:p})});break}case"copy-from":{let{buffer:i}=n,u=Da(i);postMessage({type:t,out:u});break}case"create":{let{model:i,options:u}=n;Kl(i,u).then(p=>{postMessage({type:t,out:p})},p=>{postMessage({type:t,err:p})});break}case"release":Xl(n),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:u,inputs:p,outputIndices:l,options:d}=n;Zl(i,u,p,l,new Array(l.length).fill(null),d).then(o=>{o.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:o},Ql([...p,...o]))},o=>{postMessage({type:t,err:o})});break}case"end-profiling":Jl(n),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),Mb=cu?null:e=>new Worker(e??It,{type:"module",name:pu})}),Fb={};li(Fb,{default:()=>jb});QI=Q(()=>{"use strict";hu=(fu=import.meta.url,async function(e={}){var t,n,i=e,u=new Promise((m,y)=>{t=m,n=y}),p=typeof window=="object",l=typeof WorkerGlobalScope<"u",d=l&&self.name?.startsWith("em-pthread");i.mountExternalData=(m,y)=>{m.startsWith("./")&&(m=m.substring(2)),(i.Fb||(i.Fb=new Map)).set(m,y)},i.unmountExternalData=()=>{delete i.Fb};var o=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,qc:!0}).buffer.constructor;let r=m=>async(...y)=>{try{if(i.Gb)throw Error("Session already started");let $=i.Gb={ec:y[0],errors:[]},I=await m(...y);if(i.Gb!==$)throw Error("Session mismatch");i.Kb?.flush();let E=$.errors;if(0<E.length){let D=await Promise.all(E);if(D=D.filter(V=>V),0<D.length)throw Error(D.join(`
`))}return I}finally{i.Gb=null}};i.jsepInit=(m,y)=>{if(m==="webgpu"){[i.Kb,i.Vb,i.Zb,i.Lb,i.Yb,i.kb,i.$b,i.bc,i.Wb,i.Xb,i.ac]=y;let $=i.Kb;i.jsepRegisterBuffer=(I,E,D,V)=>$.registerBuffer(I,E,D,V),i.jsepGetBuffer=I=>$.getBuffer(I),i.jsepCreateDownloader=(I,E,D)=>$.createDownloader(I,E,D),i.jsepOnCreateSession=I=>{$.onCreateSession(I)},i.jsepOnReleaseSession=I=>{$.onReleaseSession(I)},i.jsepOnRunStart=I=>$.onRunStart(I),i.cc=(I,E)=>{$.upload(I,E)}}else if(m==="webnn"){let $=y[0];[i.oc,i.Ob,i.webnnEnsureTensor,i.Pb,i.webnnDownloadTensor]=y.slice(1),i.webnnReleaseTensorId=i.Ob,i.webnnUploadTensor=i.Pb,i.webnnOnRunStart=I=>$.onRunStart(I),i.webnnOnRunEnd=$.onRunEnd.bind($),i.webnnRegisterMLContext=(I,E)=>{$.registerMLContext(I,E)},i.webnnOnReleaseSession=I=>{$.onReleaseSession(I)},i.webnnCreateMLTensorDownloader=(I,E)=>$.createMLTensorDownloader(I,E),i.webnnRegisterMLTensor=(I,E,D,V)=>$.registerMLTensor(I,E,D,V),i.webnnCreateMLContext=I=>$.createMLContext(I),i.webnnRegisterMLConstant=(I,E,D,V,J,te)=>$.registerMLConstant(I,E,D,V,J,i.Fb,te),i.webnnRegisterGraphInput=$.registerGraphInput.bind($),i.webnnIsGraphInput=$.isGraphInput.bind($),i.webnnRegisterGraphOutput=$.registerGraphOutput.bind($),i.webnnIsGraphOutput=$.isGraphOutput.bind($),i.webnnCreateTemporaryTensor=$.createTemporaryTensor.bind($),i.webnnIsGraphInputOutputTypeSupported=$.isGraphInputOutputTypeSupported.bind($)}};let a=()=>{let m=(y,$,I)=>(...E)=>{let D=hr,V=$?.();E=y(...E);let J=$?.();return V!==J&&(y=J,I(V),$=I=null),hr!=D?new Promise((te,ue)=>{bs={resolve:te,reject:ue}}):E};(()=>{for(let y of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])i[y]=m(i[y],()=>i[y],$=>i[y]=$)})(),r!==void 0&&(i._OrtRun=r(i._OrtRun),i._OrtRunWithBinding=r(i._OrtRunWithBinding)),a=void 0};i.asyncInit=()=>{a?.()};var s,c,f=Object.assign({},i),h=(m,y)=>{throw y},g="";(p||l)&&(l?g=self.location.href:typeof document<"u"&&document.currentScript&&(g=document.currentScript.src),fu&&(g=fu),g=g.startsWith("blob:")?"":g.slice(0,g.replace(/[?#].*/,"").lastIndexOf("/")+1),l&&(c=m=>{var y=new XMLHttpRequest;return y.open("GET",m,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),s=async m=>{if(H(m))return new Promise(($,I)=>{var E=new XMLHttpRequest;E.open("GET",m,!0),E.responseType="arraybuffer",E.onload=()=>{E.status==200||E.status==0&&E.response?$(E.response):I(E.status)},E.onerror=I,E.send(null)});var y=await fetch(m,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw Error(y.status+" : "+y.url)});var _=console.log.bind(console),w=console.error.bind(console),b=_,v=w;Object.assign(i,f),f=null;var x,T,S,O,A,P,C,R,N,G,k,U,W,M=i.wasmBinary,ee=!1,H=m=>m.startsWith("file://");function Z(){return x.buffer!=O.buffer&&it(),O}function B(){return x.buffer!=O.buffer&&it(),A}function K(){return x.buffer!=O.buffer&&it(),P}function re(){return x.buffer!=O.buffer&&it(),C}function z(){return x.buffer!=O.buffer&&it(),R}function ne(){return x.buffer!=O.buffer&&it(),N}function $e(){return x.buffer!=O.buffer&&it(),G}function Qe(){return x.buffer!=O.buffer&&it(),W}if(d){let m=function(y){try{var $=y.data,I=$.Cb;if(I==="load"){let E=[];self.onmessage=D=>E.push(D),self.startWorker=()=>{postMessage({Cb:"loaded"});for(let D of E)m(D);self.onmessage=m};for(let D of $.Sb)i[D]&&!i[D].proxy||(i[D]=(...V)=>{postMessage({Cb:"callHandler",Rb:D,args:V})},D=="print"&&(b=i[D]),D=="printErr"&&(v=i[D]));x=$.lc,it(),ce($.mc)}else if(I==="run"){us($.Bb),vs($.Bb,0,0,1,0,0),zo(),ms($.Bb),Te||(cc(),Te=!0);try{ls($.hc,$.Ib)}catch(E){if(E!="unwind")throw E}}else $.target!=="setimmediate"&&(I==="checkMailbox"?Te&&Lo():I&&(v(`worker: received unknown command ${I}`),v($)))}catch(E){throw fc(),E}};var he=m,ce,Te=!1;v=function(...y){y=y.join(" "),console.error(y)},self.alert=function(...y){postMessage({Cb:"alert",text:y.join(" "),jc:Xo()})},self.onunhandledrejection=y=>{throw y.reason||y},self.onmessage=m}function it(){var m=x.buffer;i.HEAP8=O=new Int8Array(m),i.HEAP16=P=new Int16Array(m),i.HEAPU8=A=new Uint8Array(m),i.HEAPU16=C=new Uint16Array(m),i.HEAP32=R=new Int32Array(m),i.HEAPU32=N=new Uint32Array(m),i.HEAPF32=G=new Float32Array(m),i.HEAPF64=W=new Float64Array(m),i.HEAP64=k=new BigInt64Array(m),i.HEAPU64=U=new BigUint64Array(m)}function _r(){d?startWorker(i):pe.Da()}d||(x=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),it());var Pr,vr=0,xr=null;function Vn(){if(--vr==0&&xr){var m=xr;xr=null,m()}}function Ht(m){throw v(m="Aborted("+m+")"),ee=!0,m=new WebAssembly.RuntimeError(m+". Build with -sASSERTIONS for more info."),n(m),m}function Ti(){return{a:{L:Do,Aa:Gn,b:vt,$:Xt,A:Bo,pa:Mo,X:Jn,Z:en,qa:L,na:j,ga:ae,ma:Be,J:Se,Y:Ye,V:qe,oa:gt,W:dt,va:fr,E:UT,Q:VT,O:GT,D:HT,v:KT,r:XT,P:ZT,z:n3,R:i3,ja:o3,T:a3,aa:s3,M:u3,F:l3,ia:ms,sa:d3,t:p3,Ca:c3,w:m3,o:g3,m:y3,c:cs,Ba:w3,n:_3,j:$3,u:T3,p:I3,f:S3,s:O3,l:E3,e:A3,k:k3,h:P3,g:D3,d:C3,da:N3,ea:z3,fa:R3,ba:Qp,ca:Yp,N:ec,xa:M3,ua:L3,i:U3,C:V3,G:q3,ta:F3,x:G3,ra:W3,U:H3,q:B3,y:K3,K:X3,S:Z3,za:J3,ya:Q3,ka:ic,la:oc,_:Yr,B:ac,I:sc,ha:uc,H:lc,a:x,wa:Ct}}}var qn={840156:(m,y,$,I,E)=>{if(i===void 0||!i.Fb)return 1;if((m=Ze(Number(m>>>0))).startsWith("./")&&(m=m.substring(2)),!(m=i.Fb.get(m)))return 2;if(y=Number(y>>>0),$=Number($>>>0),I=Number(I>>>0),y+$>m.byteLength)return 3;try{let D=m.subarray(y,y+$);switch(E){case 0:B().set(D,I>>>0);break;case 1:i.nc?i.nc(I,D):i.cc(I,D);break;default:return 4}return 0}catch{return 4}},840980:(m,y,$)=>{i.Pb(m,B().subarray(y>>>0,y+$>>>0))},841044:()=>i.oc(),841086:m=>{i.Ob(m)},841123:()=>{i.Wb()},841154:()=>{i.Xb()},841183:()=>{i.ac()},841208:m=>i.Vb(m),841241:m=>i.Zb(m),841273:(m,y,$)=>{i.Lb(Number(m),Number(y),Number($),!0)},841336:(m,y,$)=>{i.Lb(Number(m),Number(y),Number($))},841393:()=>typeof wasmOffsetConverter<"u",841450:m=>{i.kb("Abs",m,void 0)},841501:m=>{i.kb("Neg",m,void 0)},841552:m=>{i.kb("Floor",m,void 0)},841605:m=>{i.kb("Ceil",m,void 0)},841657:m=>{i.kb("Reciprocal",m,void 0)},841715:m=>{i.kb("Sqrt",m,void 0)},841767:m=>{i.kb("Exp",m,void 0)},841818:m=>{i.kb("Erf",m,void 0)},841869:m=>{i.kb("Sigmoid",m,void 0)},841924:(m,y,$)=>{i.kb("HardSigmoid",m,{alpha:y,beta:$})},842003:m=>{i.kb("Log",m,void 0)},842054:m=>{i.kb("Sin",m,void 0)},842105:m=>{i.kb("Cos",m,void 0)},842156:m=>{i.kb("Tan",m,void 0)},842207:m=>{i.kb("Asin",m,void 0)},842259:m=>{i.kb("Acos",m,void 0)},842311:m=>{i.kb("Atan",m,void 0)},842363:m=>{i.kb("Sinh",m,void 0)},842415:m=>{i.kb("Cosh",m,void 0)},842467:m=>{i.kb("Asinh",m,void 0)},842520:m=>{i.kb("Acosh",m,void 0)},842573:m=>{i.kb("Atanh",m,void 0)},842626:m=>{i.kb("Tanh",m,void 0)},842678:m=>{i.kb("Not",m,void 0)},842729:(m,y,$)=>{i.kb("Clip",m,{min:y,max:$})},842798:m=>{i.kb("Clip",m,void 0)},842850:(m,y)=>{i.kb("Elu",m,{alpha:y})},842908:m=>{i.kb("Gelu",m,void 0)},842960:m=>{i.kb("Relu",m,void 0)},843012:(m,y)=>{i.kb("LeakyRelu",m,{alpha:y})},843076:(m,y)=>{i.kb("ThresholdedRelu",m,{alpha:y})},843146:(m,y)=>{i.kb("Cast",m,{to:y})},843204:m=>{i.kb("Add",m,void 0)},843255:m=>{i.kb("Sub",m,void 0)},843306:m=>{i.kb("Mul",m,void 0)},843357:m=>{i.kb("Div",m,void 0)},843408:m=>{i.kb("Pow",m,void 0)},843459:m=>{i.kb("Equal",m,void 0)},843512:m=>{i.kb("Greater",m,void 0)},843567:m=>{i.kb("GreaterOrEqual",m,void 0)},843629:m=>{i.kb("Less",m,void 0)},843681:m=>{i.kb("LessOrEqual",m,void 0)},843740:(m,y,$,I,E)=>{i.kb("ReduceMean",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},843915:(m,y,$,I,E)=>{i.kb("ReduceMax",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},844089:(m,y,$,I,E)=>{i.kb("ReduceMin",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},844263:(m,y,$,I,E)=>{i.kb("ReduceProd",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},844438:(m,y,$,I,E)=>{i.kb("ReduceSum",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},844612:(m,y,$,I,E)=>{i.kb("ReduceL1",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},844785:(m,y,$,I,E)=>{i.kb("ReduceL2",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},844958:(m,y,$,I,E)=>{i.kb("ReduceLogSum",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},845135:(m,y,$,I,E)=>{i.kb("ReduceSumSquare",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},845315:(m,y,$,I,E)=>{i.kb("ReduceLogSumExp",m,{keepDims:!!y,noopWithEmptyAxes:!!$,axes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},845495:m=>{i.kb("Where",m,void 0)},845548:(m,y,$)=>{i.kb("Transpose",m,{perm:y?Array.from(z().subarray(Number(y)>>>0,Number($)>>>0)):[]})},845672:(m,y,$,I)=>{i.kb("DepthToSpace",m,{blocksize:y,mode:Ze($),format:I?"NHWC":"NCHW"})},845805:(m,y,$,I)=>{i.kb("DepthToSpace",m,{blocksize:y,mode:Ze($),format:I?"NHWC":"NCHW"})},845938:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt,Yn)=>{i.kb("ConvTranspose",m,{format:te?"NHWC":"NCHW",autoPad:y,dilations:[$],group:I,kernelShape:[E],pads:[D,V],strides:[J],wIsConst:()=>!!Z()[ue>>>0],outputPadding:be?Array.from(z().subarray(Number(be)>>>0,Number(Ee)>>>0)):[],outputShape:Fe?Array.from(z().subarray(Number(Fe)>>>0,Number(pt)>>>0)):[],activation:Ze(Yn)})},846371:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt)=>{i.kb("ConvTranspose",m,{format:J?"NHWC":"NCHW",autoPad:y,dilations:Array.from(z().subarray(Number($)>>>0,2+(Number($)>>>0)>>>0)),group:I,kernelShape:Array.from(z().subarray(Number(E)>>>0,2+(Number(E)>>>0)>>>0)),pads:Array.from(z().subarray(Number(D)>>>0,4+(Number(D)>>>0)>>>0)),strides:Array.from(z().subarray(Number(V)>>>0,2+(Number(V)>>>0)>>>0)),wIsConst:()=>!!Z()[te>>>0],outputPadding:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],outputShape:Ee?Array.from(z().subarray(Number(Ee)>>>0,Number(Fe)>>>0)):[],activation:Ze(pt)})},847032:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt,Yn)=>{i.kb("ConvTranspose",m,{format:te?"NHWC":"NCHW",autoPad:y,dilations:[$],group:I,kernelShape:[E],pads:[D,V],strides:[J],wIsConst:()=>!!Z()[ue>>>0],outputPadding:be?Array.from(z().subarray(Number(be)>>>0,Number(Ee)>>>0)):[],outputShape:Fe?Array.from(z().subarray(Number(Fe)>>>0,Number(pt)>>>0)):[],activation:Ze(Yn)})},847465:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt)=>{i.kb("ConvTranspose",m,{format:J?"NHWC":"NCHW",autoPad:y,dilations:Array.from(z().subarray(Number($)>>>0,2+(Number($)>>>0)>>>0)),group:I,kernelShape:Array.from(z().subarray(Number(E)>>>0,2+(Number(E)>>>0)>>>0)),pads:Array.from(z().subarray(Number(D)>>>0,4+(Number(D)>>>0)>>>0)),strides:Array.from(z().subarray(Number(V)>>>0,2+(Number(V)>>>0)>>>0)),wIsConst:()=>!!Z()[te>>>0],outputPadding:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],outputShape:Ee?Array.from(z().subarray(Number(Ee)>>>0,Number(Fe)>>>0)):[],activation:Ze(pt)})},848126:(m,y)=>{i.kb("GlobalAveragePool",m,{format:y?"NHWC":"NCHW"})},848217:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt)=>{i.kb("AveragePool",m,{format:pt?"NHWC":"NCHW",auto_pad:y,ceil_mode:$,count_include_pad:I,storage_order:E,dilations:D?Array.from(z().subarray(Number(D)>>>0,Number(V)>>>0)):[],kernel_shape:J?Array.from(z().subarray(Number(J)>>>0,Number(te)>>>0)):[],pads:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],strides:Ee?Array.from(z().subarray(Number(Ee)>>>0,Number(Fe)>>>0)):[]})},848696:(m,y)=>{i.kb("GlobalAveragePool",m,{format:y?"NHWC":"NCHW"})},848787:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt)=>{i.kb("AveragePool",m,{format:pt?"NHWC":"NCHW",auto_pad:y,ceil_mode:$,count_include_pad:I,storage_order:E,dilations:D?Array.from(z().subarray(Number(D)>>>0,Number(V)>>>0)):[],kernel_shape:J?Array.from(z().subarray(Number(J)>>>0,Number(te)>>>0)):[],pads:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],strides:Ee?Array.from(z().subarray(Number(Ee)>>>0,Number(Fe)>>>0)):[]})},849266:(m,y)=>{i.kb("GlobalMaxPool",m,{format:y?"NHWC":"NCHW"})},849353:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt)=>{i.kb("MaxPool",m,{format:pt?"NHWC":"NCHW",auto_pad:y,ceil_mode:$,count_include_pad:I,storage_order:E,dilations:D?Array.from(z().subarray(Number(D)>>>0,Number(V)>>>0)):[],kernel_shape:J?Array.from(z().subarray(Number(J)>>>0,Number(te)>>>0)):[],pads:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],strides:Ee?Array.from(z().subarray(Number(Ee)>>>0,Number(Fe)>>>0)):[]})},849828:(m,y)=>{i.kb("GlobalMaxPool",m,{format:y?"NHWC":"NCHW"})},849915:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt)=>{i.kb("MaxPool",m,{format:pt?"NHWC":"NCHW",auto_pad:y,ceil_mode:$,count_include_pad:I,storage_order:E,dilations:D?Array.from(z().subarray(Number(D)>>>0,Number(V)>>>0)):[],kernel_shape:J?Array.from(z().subarray(Number(J)>>>0,Number(te)>>>0)):[],pads:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],strides:Ee?Array.from(z().subarray(Number(Ee)>>>0,Number(Fe)>>>0)):[]})},850390:(m,y,$,I,E)=>{i.kb("Gemm",m,{alpha:y,beta:$,transA:I,transB:E})},850494:m=>{i.kb("MatMul",m,void 0)},850548:(m,y,$,I)=>{i.kb("ArgMax",m,{keepDims:!!y,selectLastIndex:!!$,axis:I})},850656:(m,y,$,I)=>{i.kb("ArgMin",m,{keepDims:!!y,selectLastIndex:!!$,axis:I})},850764:(m,y)=>{i.kb("Softmax",m,{axis:y})},850827:(m,y)=>{i.kb("Concat",m,{axis:y})},850887:(m,y,$,I,E)=>{i.kb("Split",m,{axis:y,numOutputs:$,splitSizes:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},851043:m=>{i.kb("Expand",m,void 0)},851097:(m,y)=>{i.kb("Gather",m,{axis:Number(y)})},851168:(m,y)=>{i.kb("GatherElements",m,{axis:Number(y)})},851247:(m,y)=>{i.kb("GatherND",m,{batch_dims:Number(y)})},851326:(m,y,$,I,E,D,V,J,te,ue,be)=>{i.kb("Resize",m,{antialias:y,axes:$?Array.from(z().subarray(Number($)>>>0,Number(I)>>>0)):[],coordinateTransformMode:Ze(E),cubicCoeffA:D,excludeOutside:V,extrapolationValue:J,keepAspectRatioPolicy:Ze(te),mode:Ze(ue),nearestMode:Ze(be)})},851688:(m,y,$,I,E,D,V)=>{i.kb("Slice",m,{starts:y?Array.from(z().subarray(Number(y)>>>0,Number($)>>>0)):[],ends:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[],axes:D?Array.from(z().subarray(Number(D)>>>0,Number(V)>>>0)):[]})},851952:m=>{i.kb("Tile",m,void 0)},852004:(m,y,$)=>{i.kb("InstanceNormalization",m,{epsilon:y,format:$?"NHWC":"NCHW"})},852118:(m,y,$)=>{i.kb("InstanceNormalization",m,{epsilon:y,format:$?"NHWC":"NCHW"})},852232:m=>{i.kb("Range",m,void 0)},852285:(m,y)=>{i.kb("Einsum",m,{equation:Ze(y)})},852366:(m,y,$,I,E)=>{i.kb("Pad",m,{mode:y,value:$,pads:I?Array.from(z().subarray(Number(I)>>>0,Number(E)>>>0)):[]})},852509:(m,y,$,I,E,D)=>{i.kb("BatchNormalization",m,{epsilon:y,momentum:$,spatial:!!E,trainingMode:!!I,format:D?"NHWC":"NCHW"})},852678:(m,y,$,I,E,D)=>{i.kb("BatchNormalization",m,{epsilon:y,momentum:$,spatial:!!E,trainingMode:!!I,format:D?"NHWC":"NCHW"})},852847:(m,y,$)=>{i.kb("CumSum",m,{exclusive:Number(y),reverse:Number($)})},852944:(m,y,$)=>{i.kb("DequantizeLinear",m,{axis:y,blockSize:$})},853034:(m,y,$,I,E)=>{i.kb("GridSample",m,{align_corners:y,mode:Ze($),padding_mode:Ze(I),format:E?"NHWC":"NCHW"})},853204:(m,y,$,I,E)=>{i.kb("GridSample",m,{align_corners:y,mode:Ze($),padding_mode:Ze(I),format:E?"NHWC":"NCHW"})},853374:(m,y)=>{i.kb("ScatterND",m,{reduction:Ze(y)})},853459:(m,y,$,I,E,D,V,J,te)=>{i.kb("Attention",m,{numHeads:y,isUnidirectional:$,maskFilterValue:I,scale:E,doRotary:D,qkvHiddenSizes:V?Array.from(z().subarray(Number(J)>>>0,Number(J)+V>>>0)):[],pastPresentShareBuffer:!!te})},853731:m=>{i.kb("BiasAdd",m,void 0)},853786:m=>{i.kb("BiasSplitGelu",m,void 0)},853847:m=>{i.kb("FastGelu",m,void 0)},853903:(m,y,$,I,E,D,V,J,te,ue,be,Ee,Fe,pt,Yn,tI)=>{i.kb("Conv",m,{format:Ee?"NHWC":"NCHW",auto_pad:y,dilations:$?Array.from(z().subarray(Number($)>>>0,Number(I)>>>0)):[],group:E,kernel_shape:D?Array.from(z().subarray(Number(D)>>>0,Number(V)>>>0)):[],pads:J?Array.from(z().subarray(Number(J)>>>0,Number(te)>>>0)):[],strides:ue?Array.from(z().subarray(Number(ue)>>>0,Number(be)>>>0)):[],w_is_const:()=>!!Z()[Number(Fe)>>>0],activation:Ze(pt),activation_params:Yn?Array.from($e().subarray(Number(Yn)>>>0,Number(tI)>>>0)):[]})},854487:m=>{i.kb("Gelu",m,void 0)},854539:(m,y,$,I,E,D,V,J,te)=>{i.kb("GroupQueryAttention",m,{numHeads:y,kvNumHeads:$,scale:I,softcap:E,doRotary:D,rotaryInterleaved:V,smoothSoftmax:J,localWindowSize:te})},854756:(m,y,$,I)=>{i.kb("LayerNormalization",m,{axis:y,epsilon:$,simplified:!!I})},854867:(m,y,$,I)=>{i.kb("LayerNormalization",m,{axis:y,epsilon:$,simplified:!!I})},854978:(m,y,$,I,E,D)=>{i.kb("MatMulNBits",m,{k:y,n:$,accuracyLevel:I,bits:E,blockSize:D})},855105:(m,y,$,I,E,D)=>{i.kb("MultiHeadAttention",m,{numHeads:y,isUnidirectional:$,maskFilterValue:I,scale:E,doRotary:D})},855264:(m,y)=>{i.kb("QuickGelu",m,{alpha:y})},855328:(m,y,$,I,E)=>{i.kb("RotaryEmbedding",m,{interleaved:!!y,numHeads:$,rotaryEmbeddingDim:I,scale:E})},855467:(m,y,$)=>{i.kb("SkipLayerNormalization",m,{epsilon:y,simplified:!!$})},855569:(m,y,$)=>{i.kb("SkipLayerNormalization",m,{epsilon:y,simplified:!!$})},855671:(m,y,$,I)=>{i.kb("GatherBlockQuantized",m,{gatherAxis:y,quantizeAxis:$,blockSize:I})},855792:m=>{i.$b(m)},855826:(m,y)=>i.bc(Number(m),Number(y),i.Gb.ec,i.Gb.errors)};function Gn(m,y,$){return Wp(async()=>{await i.Yb(Number(m),Number(y),Number($))})}function Do(){return typeof wasmOffsetConverter<"u"}class Wn{name="ExitStatus";constructor(y){this.message=`Program terminated with exit(${y})`,this.status=y}}var Ii=m=>{m.terminate(),m.onmessage=()=>{}},Hn=[],Si=m=>{lt.length==0&&(Ro(),Kn(lt[0]));var y=lt.pop();if(!y)return 6;_t.push(y),ft[m.Bb]=y,y.Bb=m.Bb;var $={Cb:"run",hc:m.fc,Ib:m.Ib,Bb:m.Bb};return y.postMessage($,m.Nb),0},pr=0,je=(m,y,...$)=>{for(var I=2*$.length,E=Ts(),D=$s(8*I),V=D>>>3,J=0;J<$.length;J++){var te=$[J];typeof te=="bigint"?(k[V+2*J]=1n,k[V+2*J+1]=te):(k[V+2*J]=0n,Qe()[V+2*J+1>>>0]=te)}return m=hc(m,0,I,D,y),Jo(E),m};function Ct(m){if(d)return je(0,1,m);if(S=m,!(0<pr)){for(var y of _t)Ii(y);for(y of lt)Ii(y);lt=[],_t=[],ft={},ee=!0}h(0,new Wn(m))}function Kt(m){if(d)return je(1,0,m);Yr(m)}var Yr=m=>{if(S=m,d)throw Kt(m),"unwind";Ct(m)},lt=[],_t=[],Co=[],ft={},No=m=>{var y=m.Bb;delete ft[y],lt.push(m),_t.splice(_t.indexOf(m),1),m.Bb=0,mc(y)};function zo(){Co.forEach(m=>m())}var Kn=m=>new Promise(y=>{m.onmessage=E=>{var D=(E=E.data).Cb;if(E.Hb&&E.Hb!=Xo()){var V=ft[E.Hb];V?V.postMessage(E,E.Nb):v(`Internal error! Worker sent a message "${D}" to target pthread ${E.Hb}, but that thread no longer exists!`)}else D==="checkMailbox"?Lo():D==="spawnThread"?Si(E):D==="cleanupThread"?No(ft[E.ic]):D==="loaded"?(m.loaded=!0,y(m)):D==="alert"?alert(`Thread ${E.jc}: ${E.text}`):E.target==="setimmediate"?m.postMessage(E):D==="callHandler"?i[E.Rb](...E.args):D&&v(`worker sent an unknown command ${D}`)},m.onerror=E=>{throw v(`worker sent an error! ${E.filename}:${E.lineno}: ${E.message}`),E};var $,I=[];for($ of[])i.propertyIsEnumerable($)&&I.push($);m.postMessage({Cb:"load",Sb:I,lc:x,mc:T})});function Ro(){var m=new Worker((()=>{let y=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new y("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});lt.push(m)}var us=m=>{it();var y=ne()[m+52>>>2>>>0];m=ne()[m+56>>>2>>>0],yc(y,y-m),Jo(y)},ls=(m,y)=>{pr=0,m=wc(m,y),0<pr?S=m:xs(m)};class Xn{constructor(y){this.Jb=y-24}}function vt(m,y,$){var I=new Xn(m>>>=0);throw y>>>=0,$>>>=0,ne()[I.Jb+16>>>2>>>0]=0,ne()[I.Jb+4>>>2>>>0]=y,ne()[I.Jb+8>>>2>>>0]=$,m}function Dr(m,y,$,I){return d?je(2,1,m,y,$,I):Xt(m,y,$,I)}function Xt(m,y,$,I){if(m>>>=0,$>>>=0,I>>>=0,o===void 0)return 6;var E=[];return d&&E.length===0?Dr(m,y>>>=0,$,I):(m={fc:$,Bb:m,Ib:I,Nb:E},d?(m.Cb="spawnThread",postMessage(m,E),0):Si(m))}var cr=typeof TextDecoder<"u"?new TextDecoder:void 0,Zn=(m,y=0,$=NaN)=>{var I=(y>>>=0)+$;for($=y;m[$]&&!($>=I);)++$;if(16<$-y&&m.buffer&&cr)return cr.decode(m.buffer instanceof ArrayBuffer?m.subarray(y,$):m.slice(y,$));for(I="";y<$;){var E=m[y++];if(128&E){var D=63&m[y++];if((224&E)==192)I+=String.fromCharCode((31&E)<<6|D);else{var V=63&m[y++];65536>(E=(240&E)==224?(15&E)<<12|D<<6|V:(7&E)<<18|D<<12|V<<6|63&m[y++])?I+=String.fromCharCode(E):(E-=65536,I+=String.fromCharCode(55296|E>>10,56320|1023&E))}}else I+=String.fromCharCode(E)}return I},Ze=(m,y)=>(m>>>=0)?Zn(B(),m,y):"";function Bo(m,y,$){return d?je(3,1,m,y,$):0}function Mo(m,y){if(d)return je(4,1,m,y)}var Fo=m=>{for(var y=0,$=0;$<m.length;++$){var I=m.charCodeAt($);127>=I?y++:2047>=I?y+=2:55296<=I&&57343>=I?(y+=4,++$):y+=3}return y},$r=(m,y,$)=>{var I=B();if(y>>>=0,0<$){var E=y;$=y+$-1;for(var D=0;D<m.length;++D){var V=m.charCodeAt(D);if(55296<=V&&57343>=V&&(V=65536+((1023&V)<<10)|1023&m.charCodeAt(++D)),127>=V){if(y>=$)break;I[y++>>>0]=V}else{if(2047>=V){if(y+1>=$)break;I[y++>>>0]=192|V>>6}else{if(65535>=V){if(y+2>=$)break;I[y++>>>0]=224|V>>12}else{if(y+3>=$)break;I[y++>>>0]=240|V>>18,I[y++>>>0]=128|V>>12&63}I[y++>>>0]=128|V>>6&63}I[y++>>>0]=128|63&V}}I[y>>>0]=0,m=y-E}else m=0;return m};function Jn(m,y){if(d)return je(5,1,m,y)}function en(m,y,$){if(d)return je(6,1,m,y,$)}function L(m,y,$){return d?je(7,1,m,y,$):0}function j(m,y){if(d)return je(8,1,m,y)}function ae(m,y,$){if(d)return je(9,1,m,y,$)}function Be(m,y,$,I){if(d)return je(10,1,m,y,$,I)}function Se(m,y,$,I){if(d)return je(11,1,m,y,$,I)}function Ye(m,y,$,I){if(d)return je(12,1,m,y,$,I)}function qe(m){if(d)return je(13,1,m)}function gt(m,y){if(d)return je(14,1,m,y)}function dt(m,y,$){if(d)return je(15,1,m,y,$)}var Me,Oe,fr=()=>Ht(""),Nt=m=>{for(var y="";B()[m>>>0];)y+=Me[B()[m++>>>0]];return y},Oi={},Ei={},ds={};function Zt(m,y,$={}){return(function(I,E,D={}){var V=E.name;if(!I)throw new Oe(`type "${V}" must have a positive integer typeid pointer`);if(Ei.hasOwnProperty(I)){if(D.Tb)return;throw new Oe(`Cannot register type '${V}' twice`)}Ei[I]=E,delete ds[I],Oi.hasOwnProperty(I)&&(E=Oi[I],delete Oi[I],E.forEach(J=>J()))})(m,y,$)}var jo=(m,y,$)=>{switch(y){case 1:return $?I=>Z()[I>>>0]:I=>B()[I>>>0];case 2:return $?I=>K()[I>>>1>>>0]:I=>re()[I>>>1>>>0];case 4:return $?I=>z()[I>>>2>>>0]:I=>ne()[I>>>2>>>0];case 8:return $?I=>k[I>>>3]:I=>U[I>>>3];default:throw new TypeError(`invalid integer width (${y}): ${m}`)}};function UT(m,y,$){$>>>=0,Zt(m>>>=0,{name:y=Nt(y>>>0),fromWireType:I=>I,toWireType:function(I,E){if(typeof E!="bigint"&&typeof E!="number")throw E=E===null?"null":(I=typeof E)=="object"||I==="array"||I==="function"?E.toString():""+E,new TypeError(`Cannot convert "${E}" to ${this.name}`);return typeof E=="number"&&(E=BigInt(E)),E},Db:Cr,readValueFromPointer:jo(y,$,y.indexOf("u")==-1),Eb:null})}var Cr=8;function VT(m,y,$,I){Zt(m>>>=0,{name:y=Nt(y>>>0),fromWireType:function(E){return!!E},toWireType:function(E,D){return D?$:I},Db:Cr,readValueFromPointer:function(E){return this.fromWireType(B()[E>>>0])},Eb:null})}var ps=[],Tr=[];function cs(m){9<(m>>>=0)&&--Tr[m+1]==0&&(Tr[m]=void 0,ps.push(m))}var bt=m=>{if(!m)throw new Oe("Cannot use deleted val. handle = "+m);return Tr[m]},zt=m=>{switch(m){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let y=ps.pop()||Tr.length;return Tr[y]=m,Tr[y+1]=1,y}};function fs(m){return this.fromWireType(ne()[m>>>2>>>0])}var qT={name:"emscripten::val",fromWireType:m=>{var y=bt(m);return cs(m),y},toWireType:(m,y)=>zt(y),Db:Cr,readValueFromPointer:fs,Eb:null};function GT(m){return Zt(m>>>0,qT)}var WT=(m,y)=>{switch(y){case 4:return function($){return this.fromWireType($e()[$>>>2>>>0])};case 8:return function($){return this.fromWireType(Qe()[$>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${m}`)}};function HT(m,y,$){$>>>=0,Zt(m>>>=0,{name:y=Nt(y>>>0),fromWireType:I=>I,toWireType:(I,E)=>E,Db:Cr,readValueFromPointer:WT(y,$),Eb:null})}function KT(m,y,$,I,E){if(m>>>=0,$>>>=0,y=Nt(y>>>0),E===-1&&(E=4294967295),E=J=>J,I===0){var D=32-8*$;E=J=>J<<D>>>D}var V=y.includes("unsigned")?function(J,te){return te>>>0}:function(J,te){return te};Zt(m,{name:y,fromWireType:E,toWireType:V,Db:Cr,readValueFromPointer:jo(y,$,I!==0),Eb:null})}function XT(m,y,$){function I(D){var V=ne()[D>>>2>>>0];return D=ne()[D+4>>>2>>>0],new E(Z().buffer,D,V)}var E=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][y];Zt(m>>>=0,{name:$=Nt($>>>0),fromWireType:I,Db:Cr,readValueFromPointer:I},{Tb:!0})}function ZT(m,y){Zt(m>>>=0,{name:y=Nt(y>>>0),fromWireType:function($){for(var I,E=ne()[$>>>2>>>0],D=$+4,V=D,J=0;J<=E;++J){var te=D+J;J!=E&&B()[te>>>0]!=0||(V=Ze(V,te-V),I===void 0?I=V:(I+="\0",I+=V),V=te+1)}return mr($),I},toWireType:function($,I){I instanceof ArrayBuffer&&(I=new Uint8Array(I));var E=typeof I=="string";if(!(E||I instanceof Uint8Array||I instanceof Uint8ClampedArray||I instanceof Int8Array))throw new Oe("Cannot pass non-string to std::string");var D=E?Fo(I):I.length,V=Zo(4+D+1),J=V+4;if(ne()[V>>>2>>>0]=D,E)$r(I,J,D+1);else if(E)for(E=0;E<D;++E){var te=I.charCodeAt(E);if(255<te)throw mr(V),new Oe("String has UTF-16 code units that do not fit in 8 bits");B()[J+E>>>0]=te}else for(E=0;E<D;++E)B()[J+E>>>0]=I[E];return $!==null&&$.push(mr,V),V},Db:Cr,readValueFromPointer:fs,Eb($){mr($)}})}var Lp=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,JT=(m,y)=>{for(var $=m>>1,I=$+y/2;!($>=I)&&re()[$>>>0];)++$;if(32<($<<=1)-m&&Lp)return Lp.decode(B().slice(m,$));for($="",I=0;!(I>=y/2);++I){var E=K()[m+2*I>>>1>>>0];if(E==0)break;$+=String.fromCharCode(E)}return $},QT=(m,y,$)=>{if($??=2147483647,2>$)return 0;var I=y;$=($-=2)<2*m.length?$/2:m.length;for(var E=0;E<$;++E){var D=m.charCodeAt(E);K()[y>>>1>>>0]=D,y+=2}return K()[y>>>1>>>0]=0,y-I},YT=m=>2*m.length,e3=(m,y)=>{for(var $=0,I="";!($>=y/4);){var E=z()[m+4*$>>>2>>>0];if(E==0)break;++$,65536<=E?(E-=65536,I+=String.fromCharCode(55296|E>>10,56320|1023&E)):I+=String.fromCharCode(E)}return I},t3=(m,y,$)=>{if(y>>>=0,$??=2147483647,4>$)return 0;var I=y;$=I+$-4;for(var E=0;E<m.length;++E){var D=m.charCodeAt(E);if(55296<=D&&57343>=D&&(D=65536+((1023&D)<<10)|1023&m.charCodeAt(++E)),z()[y>>>2>>>0]=D,(y+=4)+4>$)break}return z()[y>>>2>>>0]=0,y-I},r3=m=>{for(var y=0,$=0;$<m.length;++$){var I=m.charCodeAt($);55296<=I&&57343>=I&&++$,y+=4}return y};function n3(m,y,$){if(m>>>=0,y>>>=0,$=Nt($>>>=0),y===2)var I=JT,E=QT,D=YT,V=J=>re()[J>>>1>>>0];else y===4&&(I=e3,E=t3,D=r3,V=J=>ne()[J>>>2>>>0]);Zt(m,{name:$,fromWireType:J=>{for(var te,ue=ne()[J>>>2>>>0],be=J+4,Ee=0;Ee<=ue;++Ee){var Fe=J+4+Ee*y;Ee!=ue&&V(Fe)!=0||(be=I(be,Fe-be),te===void 0?te=be:(te+="\0",te+=be),be=Fe+y)}return mr(J),te},toWireType:(J,te)=>{if(typeof te!="string")throw new Oe(`Cannot pass non-string to C++ string type ${$}`);var ue=D(te),be=Zo(4+ue+y);return ne()[be>>>2>>>0]=ue/y,E(te,be+4,ue+y),J!==null&&J.push(mr,be),be},Db:Cr,readValueFromPointer:fs,Eb(J){mr(J)}})}function i3(m,y){Zt(m>>>=0,{Ub:!0,name:y=Nt(y>>>0),Db:0,fromWireType:()=>{},toWireType:()=>{}})}function o3(m){vs(m>>>0,!l,1,!p,131072,!1),zo()}var hs=m=>{if(!ee)try{if(m(),!(0<pr))try{d?xs(S):Yr(S)}catch(y){y instanceof Wn||y=="unwind"||h(0,y)}}catch(y){y instanceof Wn||y=="unwind"||h(0,y)}};function ms(m){m>>>=0,typeof Atomics.kc=="function"&&(Atomics.kc(z(),m>>>2,m).value.then(Lo),m+=128,Atomics.store(z(),m>>>2,1))}var Lo=()=>{var m=Xo();m&&(ms(m),hs(bc))};function a3(m,y){(m>>>=0)==y>>>0?setTimeout(Lo):d?postMessage({Hb:m,Cb:"checkMailbox"}):(m=ft[m])&&m.postMessage({Cb:"checkMailbox"})}var gs=[];function s3(m,y,$,I,E){for(y>>>=0,I/=2,gs.length=I,$=E>>>0>>>3,E=0;E<I;E++)gs[E]=k[$+2*E]?k[$+2*E+1]:Qe()[$+2*E+1>>>0];return(y?qn[y]:eI[m])(...gs)}var u3=()=>{pr=0};function l3(m){m>>>=0,d?postMessage({Cb:"cleanupThread",ic:m}):No(ft[m])}function d3(m){}var Uo=(m,y)=>{var $=Ei[m];if($===void 0)throw m=pc(m),$=Nt(m),mr(m),new Oe(`${y} has unknown type ${$}`);return $},Up=(m,y,$)=>{var I=[];return m=m.toWireType(I,$),I.length&&(ne()[y>>>2>>>0]=zt(I)),m};function p3(m,y,$){return y>>>=0,$>>>=0,m=bt(m>>>0),y=Uo(y,"emval::as"),Up(y,$,m)}function c3(m,y){return y>>>=0,m=bt(m>>>0),(y=Uo(y,"emval::as")).toWireType(null,m)}var Vo=m=>{try{m()}catch(y){Ht(y)}},Nr=0,hr=null,Vp=0,qo=[],qp={},Gp={},f3=0,bs=null,h3=[];function Wp(m){return(function(y){if(!ee){if(Nr===0){var $=!1,I=!1;y((E=0)=>{if(!ee&&(Vp=E,$=!0,I)){Nr=2,Vo(()=>xc(hr)),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.resume(),E=!1;try{var D=(function(){var te=z()[hr+8>>>2>>>0];return te=pe[Gp[te]],--pr,te()})()}catch(te){D=te,E=!0}var V=!1;if(!hr){var J=bs;J&&(bs=null,(E?J.reject:J.resolve)(D),V=!0)}if(E&&!V)throw D}}),I=!0,$||(Nr=1,hr=(function(){var E=Zo(65548),D=E+12;ne()[E>>>2>>>0]=D,ne()[E+4>>>2>>>0]=D+65536,D=qo[0];var V=qp[D];return V===void 0&&(V=f3++,qp[D]=V,Gp[V]=D),D=V,z()[E+8>>>2>>>0]=D,E})(),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.pause(),Vo(()=>_c(hr)))}else Nr===2?(Nr=0,Vo($c),mr(hr),hr=null,h3.forEach(hs)):Ht(`invalid state: ${Nr}`);return Vp}})(y=>{m().then(y)})}function m3(m){return m>>>=0,Wp(async()=>{var y=await bt(m);return zt(y)})}var Go=[];function g3(m,y,$,I){return $>>>=0,I>>>=0,(m=Go[m>>>0])(null,y=bt(y>>>0),$,I)}var b3={},Wo=m=>{var y=b3[m];return y===void 0?Nt(m):y};function y3(m,y,$,I,E){return $>>>=0,I>>>=0,E>>>=0,(m=Go[m>>>0])(y=bt(y>>>0),y[$=Wo($)],I,E)}function w3(m,y){return y>>>=0,(m=bt(m>>>0))==bt(y)}var Hp=()=>typeof globalThis=="object"?globalThis:Function("return this")();function _3(m){return(m>>>=0)==0?zt(Hp()):(m=Wo(m),zt(Hp()[m]))}var v3=m=>{var y=Go.length;return Go.push(m),y},x3=(m,y)=>{for(var $=Array(m),I=0;I<m;++I)$[I]=Uo(ne()[y+4*I>>>2>>>0],"parameter "+I);return $},Kp=(m,y)=>Object.defineProperty(y,"name",{value:m});function $3(m,y,$){var I=(y=x3(m,y>>>0)).shift();m--;var E=`return function (obj, func, destructorsRef, args) {
`,D=0,V=[];$===0&&V.push("obj");for(var J=["retType"],te=[I],ue=0;ue<m;++ue)V.push("arg"+ue),J.push("argType"+ue),te.push(y[ue]),E+=`  var arg${ue} = argType${ue}.readValueFromPointer(args${D?"+"+D:""});
`,D+=y[ue].Db;return E+=`  var rv = ${$===1?"new func":"func.call"}(${V.join(", ")});
`,I.Ub||(J.push("emval_returnValue"),te.push(Up),E+=`  return emval_returnValue(retType, destructorsRef, rv);
`),J.push(E+`};
`),m=(function(be){var Ee=Function;if(!(Ee instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof Ee} which is not a function`);var Fe=Kp(Ee.name||"unknownFunctionName",function(){});return Fe.prototype=Ee.prototype,Fe=new Fe,(be=Ee.apply(Fe,be))instanceof Object?be:Fe})(J)(...te),$=`methodCaller<(${y.map(be=>be.name).join(", ")}) => ${I.name}>`,v3(Kp($,m))}function T3(m){return m=Wo(m>>>0),zt(i[m])}function I3(m,y){return y>>>=0,m=bt(m>>>0),y=bt(y),zt(m[y])}function S3(m){9<(m>>>=0)&&(Tr[m+1]+=1)}function O3(){return zt([])}function E3(m){m=bt(m>>>0);for(var y=Array(m.length),$=0;$<m.length;$++)y[$]=m[$];return zt(y)}function A3(m){return zt(Wo(m>>>0))}function k3(){return zt({})}function P3(m){for(var y=bt(m>>>=0);y.length;){var $=y.pop();y.pop()($)}cs(m)}function D3(m,y,$){y>>>=0,$>>>=0,m=bt(m>>>0),y=bt(y),$=bt($),m[y]=$}function C3(m,y){return y>>>=0,m=(m=Uo(m>>>0,"_emval_take_value")).readValueFromPointer(y),zt(m)}function N3(m,y){m=-9007199254740992>m||9007199254740992<m?NaN:Number(m),y>>>=0,m=new Date(1e3*m),z()[y>>>2>>>0]=m.getUTCSeconds(),z()[y+4>>>2>>>0]=m.getUTCMinutes(),z()[y+8>>>2>>>0]=m.getUTCHours(),z()[y+12>>>2>>>0]=m.getUTCDate(),z()[y+16>>>2>>>0]=m.getUTCMonth(),z()[y+20>>>2>>>0]=m.getUTCFullYear()-1900,z()[y+24>>>2>>>0]=m.getUTCDay(),m=(m.getTime()-Date.UTC(m.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,z()[y+28>>>2>>>0]=m}var Xp=m=>m%4==0&&(m%100!=0||m%400==0),Zp=[0,31,60,91,121,152,182,213,244,274,305,335],Jp=[0,31,59,90,120,151,181,212,243,273,304,334];function z3(m,y){m=-9007199254740992>m||9007199254740992<m?NaN:Number(m),y>>>=0,m=new Date(1e3*m),z()[y>>>2>>>0]=m.getSeconds(),z()[y+4>>>2>>>0]=m.getMinutes(),z()[y+8>>>2>>>0]=m.getHours(),z()[y+12>>>2>>>0]=m.getDate(),z()[y+16>>>2>>>0]=m.getMonth(),z()[y+20>>>2>>>0]=m.getFullYear()-1900,z()[y+24>>>2>>>0]=m.getDay();var $=(Xp(m.getFullYear())?Zp:Jp)[m.getMonth()]+m.getDate()-1|0;z()[y+28>>>2>>>0]=$,z()[y+36>>>2>>>0]=-60*m.getTimezoneOffset(),$=new Date(m.getFullYear(),6,1).getTimezoneOffset();var I=new Date(m.getFullYear(),0,1).getTimezoneOffset();m=0|($!=I&&m.getTimezoneOffset()==Math.min(I,$)),z()[y+32>>>2>>>0]=m}function R3(m){m>>>=0;var y=new Date(z()[m+20>>>2>>>0]+1900,z()[m+16>>>2>>>0],z()[m+12>>>2>>>0],z()[m+8>>>2>>>0],z()[m+4>>>2>>>0],z()[m>>>2>>>0],0),$=z()[m+32>>>2>>>0],I=y.getTimezoneOffset(),E=new Date(y.getFullYear(),6,1).getTimezoneOffset(),D=new Date(y.getFullYear(),0,1).getTimezoneOffset(),V=Math.min(D,E);return 0>$?z()[m+32>>>2>>>0]=+(E!=D&&V==I):0<$!=(V==I)&&(E=Math.max(D,E),y.setTime(y.getTime()+6e4*((0<$?V:E)-I))),z()[m+24>>>2>>>0]=y.getDay(),$=(Xp(y.getFullYear())?Zp:Jp)[y.getMonth()]+y.getDate()-1|0,z()[m+28>>>2>>>0]=$,z()[m>>>2>>>0]=y.getSeconds(),z()[m+4>>>2>>>0]=y.getMinutes(),z()[m+8>>>2>>>0]=y.getHours(),z()[m+12>>>2>>>0]=y.getDate(),z()[m+16>>>2>>>0]=y.getMonth(),z()[m+20>>>2>>>0]=y.getYear(),m=y.getTime(),BigInt(isNaN(m)?-1:m/1e3)}function Qp(m,y,$,I,E,D,V){return d?je(16,1,m,y,$,I,E,D,V):-52}function Yp(m,y,$,I,E,D){if(d)return je(17,1,m,y,$,I,E,D)}var Ai={},B3=()=>performance.timeOrigin+performance.now();function ec(m,y){if(d)return je(18,1,m,y);if(Ai[m]&&(clearTimeout(Ai[m].id),delete Ai[m]),!y)return 0;var $=setTimeout(()=>{delete Ai[m],hs(()=>gc(m,performance.timeOrigin+performance.now()))},y);return Ai[m]={id:$,rc:y},0}function M3(m,y,$,I){m>>>=0,y>>>=0,$>>>=0,I>>>=0;var E=new Date().getFullYear(),D=new Date(E,0,1).getTimezoneOffset();E=new Date(E,6,1).getTimezoneOffset();var V=Math.max(D,E);ne()[m>>>2>>>0]=60*V,z()[y>>>2>>>0]=+(D!=E),m=(y=J=>{var te=Math.abs(J);return`UTC${0<=J?"-":"+"}${String(Math.floor(te/60)).padStart(2,"0")}${String(te%60).padStart(2,"0")}`})(D),y=y(E),E<D?($r(m,$,17),$r(y,I,17)):($r(m,I,17),$r(y,$,17))}var F3=()=>Date.now(),j3=1;function L3(m,y,$){if(!(0<=m&&3>=m))return 28;if(m===0)m=Date.now();else{if(!j3)return 52;m=performance.timeOrigin+performance.now()}return k[$>>>0>>>3]=BigInt(Math.round(1e6*m)),0}var ys=[],tc=(m,y)=>{ys.length=0;for(var $;$=B()[m++>>>0];){var I=$!=105;y+=(I&=$!=112)&&y%8?4:0,ys.push($==112?ne()[y>>>2>>>0]:$==106?k[y>>>3]:$==105?z()[y>>>2>>>0]:Qe()[y>>>3>>>0]),y+=I?8:4}return ys};function U3(m,y,$){return m>>>=0,y=tc(y>>>0,$>>>0),qn[m](...y)}function V3(m,y,$){return m>>>=0,y=tc(y>>>0,$>>>0),qn[m](...y)}var q3=()=>{};function G3(m,y){return v(Ze(m>>>0,y>>>0))}var W3=()=>{throw pr+=1,"unwind"};function H3(){return 4294901760}var K3=()=>navigator.hardwareConcurrency;function X3(){return Ht("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function Z3(m){m>>>=0;var y=B().length;if(m<=y||4294901760<m)return!1;for(var $=1;4>=$;$*=2){var I=y*(1+.2/$);I=Math.min(I,m+100663296);e:{I=(Math.min(4294901760,65536*Math.ceil(Math.max(m,I)/65536))-x.buffer.byteLength+65535)/65536|0;try{x.grow(I),it();var E=1;break e}catch{}E=void 0}if(E)return!0}return!1}var Ho=()=>(Ht("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),Qn={},rc=m=>{m.forEach(y=>{var $=Ho();$&&(Qn[$]=y)})};function J3(){var m=Error().stack.toString().split(`
`);return m[0]=="Error"&&m.shift(),rc(m),Qn.Mb=Ho(),Qn.dc=m,Qn.Mb}function Q3(m,y,$){if(m>>>=0,y>>>=0,Qn.Mb==m)var I=Qn.dc;else(I=Error().stack.toString().split(`
`))[0]=="Error"&&I.shift(),rc(I);for(var E=3;I[E]&&Ho()!=m;)++E;for(m=0;m<$&&I[m+E];++m)z()[y+4*m>>>2>>>0]=Ho();return m}var ws,_s={},nc=()=>{if(!ws){var m,y={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(m in _s)_s[m]===void 0?delete y[m]:y[m]=_s[m];var $=[];for(m in y)$.push(`${m}=${y[m]}`);ws=$}return ws};function ic(m,y){if(d)return je(19,1,m,y);m>>>=0,y>>>=0;var $=0;return nc().forEach((I,E)=>{var D=y+$;for(E=ne()[m+4*E>>>2>>>0]=D,D=0;D<I.length;++D)Z()[E++>>>0]=I.charCodeAt(D);Z()[E>>>0]=0,$+=I.length+1}),0}function oc(m,y){if(d)return je(20,1,m,y);m>>>=0,y>>>=0;var $=nc();ne()[m>>>2>>>0]=$.length;var I=0;return $.forEach(E=>I+=E.length+1),ne()[y>>>2>>>0]=I,0}function ac(m){return d?je(21,1,m):52}function sc(m,y,$,I){return d?je(22,1,m,y,$,I):52}function uc(m,y,$,I){return d?je(23,1,m,y,$,I):70}var Y3=[null,[],[]];function lc(m,y,$,I){if(d)return je(24,1,m,y,$,I);y>>>=0,$>>>=0,I>>>=0;for(var E=0,D=0;D<$;D++){var V=ne()[y>>>2>>>0],J=ne()[y+4>>>2>>>0];y+=8;for(var te=0;te<J;te++){var ue=B()[V+te>>>0],be=Y3[m];ue===0||ue===10?((m===1?b:v)(Zn(be)),be.length=0):be.push(ue)}E+=J}return ne()[I>>>2>>>0]=E,0}d||(function(){for(var m=i.numThreads-1;m--;)Ro();Hn.unshift(()=>{vr++,(function(y){d?y():Promise.all(lt.map(Kn)).then(y)})(()=>Vn())})})();for(var dc=Array(256),Ko=0;256>Ko;++Ko)dc[Ko]=String.fromCharCode(Ko);Me=dc,Oe=i.BindingError=class extends Error{constructor(m){super(m),this.name="BindingError"}},i.InternalError=class extends Error{constructor(m){super(m),this.name="InternalError"}},Tr.push(0,1,void 0,1,null,1,!0,1,!1,1),i.count_emval_handles=()=>Tr.length/2-5-ps.length;var pe,eI=[Ct,Kt,Dr,Bo,Mo,Jn,en,L,j,ae,Be,Se,Ye,qe,gt,dt,Qp,Yp,ec,ic,oc,ac,sc,uc,lc];(async function(){function m(I,E){return pe=I.exports,pe=(function(){var D=pe,V={};for(let[J,te]of Object.entries(D))V[J]=typeof te=="function"?(...ue)=>{qo.push(J);try{return te(...ue)}finally{ee||(qo.pop(),hr&&Nr===1&&qo.length===0&&(Nr=0,pr+=1,Vo(vc),typeof Fibers<"u"&&Fibers.sc()))}}:te;return V})(),pe=(function(){var D=pe,V=te=>ue=>te(ue)>>>0,J=te=>()=>te()>>>0;return(D=Object.assign({},D)).Ea=V(D.Ea),D.gb=J(D.gb),D.ib=V(D.ib),D.ub=V(D.ub),D.vb=J(D.vb),D.__cxa_get_exception_ptr=V(D.__cxa_get_exception_ptr),D})(),Co.push(pe.jb),T=E,Vn(),pe}vr++;var y=Ti();if(i.instantiateWasm)return new Promise(I=>{i.instantiateWasm(y,(E,D)=>{m(E,D),I(E.exports)})});if(d)return new Promise(I=>{ce=E=>{var D=new WebAssembly.Instance(E,Ti());I(m(D,E))}});Pr??=i.locateFile?i.locateFile?i.locateFile("ort-wasm-simd-threaded.jsep.wasm",g):g+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href;try{var $=await(async function(I){var E=Pr;if(!M&&typeof WebAssembly.instantiateStreaming=="function"&&!H(E))try{var D=fetch(E,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(D,I)}catch(V){v(`wasm streaming compile failed: ${V}`),v("falling back to ArrayBuffer instantiation")}return(async function(V,J){try{var te=await(async function(ue){if(!M)try{var be=await s(ue);return new Uint8Array(be)}catch{}if(ue==Pr&&M)ue=new Uint8Array(M);else{if(!c)throw"both async and sync fetching of the wasm failed";ue=c(ue)}return ue})(V);return await WebAssembly.instantiate(te,J)}catch(ue){v(`failed to asynchronously prepare wasm: ${ue}`),Ht(ue)}})(E,I)})(y);return m($.instance,$.module)}catch(I){return n(I),Promise.reject(I)}})();var pc=m=>(pc=pe.Ea)(m),cc=()=>(cc=pe.Fa)();i._OrtInit=(m,y)=>(i._OrtInit=pe.Ga)(m,y),i._OrtGetLastError=(m,y)=>(i._OrtGetLastError=pe.Ha)(m,y),i._OrtCreateSessionOptions=(m,y,$,I,E,D,V,J,te,ue)=>(i._OrtCreateSessionOptions=pe.Ia)(m,y,$,I,E,D,V,J,te,ue),i._OrtAppendExecutionProvider=(m,y,$,I,E)=>(i._OrtAppendExecutionProvider=pe.Ja)(m,y,$,I,E),i._OrtAddFreeDimensionOverride=(m,y,$)=>(i._OrtAddFreeDimensionOverride=pe.Ka)(m,y,$),i._OrtAddSessionConfigEntry=(m,y,$)=>(i._OrtAddSessionConfigEntry=pe.La)(m,y,$),i._OrtReleaseSessionOptions=m=>(i._OrtReleaseSessionOptions=pe.Ma)(m),i._OrtCreateSession=(m,y,$)=>(i._OrtCreateSession=pe.Na)(m,y,$),i._OrtReleaseSession=m=>(i._OrtReleaseSession=pe.Oa)(m),i._OrtGetInputOutputCount=(m,y,$)=>(i._OrtGetInputOutputCount=pe.Pa)(m,y,$),i._OrtGetInputOutputMetadata=(m,y,$,I)=>(i._OrtGetInputOutputMetadata=pe.Qa)(m,y,$,I),i._OrtFree=m=>(i._OrtFree=pe.Ra)(m),i._OrtCreateTensor=(m,y,$,I,E,D)=>(i._OrtCreateTensor=pe.Sa)(m,y,$,I,E,D),i._OrtGetTensorData=(m,y,$,I,E)=>(i._OrtGetTensorData=pe.Ta)(m,y,$,I,E),i._OrtReleaseTensor=m=>(i._OrtReleaseTensor=pe.Ua)(m),i._OrtCreateRunOptions=(m,y,$,I)=>(i._OrtCreateRunOptions=pe.Va)(m,y,$,I),i._OrtAddRunConfigEntry=(m,y,$)=>(i._OrtAddRunConfigEntry=pe.Wa)(m,y,$),i._OrtReleaseRunOptions=m=>(i._OrtReleaseRunOptions=pe.Xa)(m),i._OrtCreateBinding=m=>(i._OrtCreateBinding=pe.Ya)(m),i._OrtBindInput=(m,y,$)=>(i._OrtBindInput=pe.Za)(m,y,$),i._OrtBindOutput=(m,y,$,I)=>(i._OrtBindOutput=pe._a)(m,y,$,I),i._OrtClearBoundOutputs=m=>(i._OrtClearBoundOutputs=pe.$a)(m),i._OrtReleaseBinding=m=>(i._OrtReleaseBinding=pe.ab)(m),i._OrtRunWithBinding=(m,y,$,I,E)=>(i._OrtRunWithBinding=pe.bb)(m,y,$,I,E),i._OrtRun=(m,y,$,I,E,D,V,J)=>(i._OrtRun=pe.cb)(m,y,$,I,E,D,V,J),i._OrtEndProfiling=m=>(i._OrtEndProfiling=pe.db)(m),i._JsepOutput=(m,y,$)=>(i._JsepOutput=pe.eb)(m,y,$),i._JsepGetNodeName=m=>(i._JsepGetNodeName=pe.fb)(m);var Xo=()=>(Xo=pe.gb)(),mr=i._free=m=>(mr=i._free=pe.hb)(m),Zo=i._malloc=m=>(Zo=i._malloc=pe.ib)(m),vs=(m,y,$,I,E,D)=>(vs=pe.lb)(m,y,$,I,E,D),fc=()=>(fc=pe.mb)(),hc=(m,y,$,I,E)=>(hc=pe.nb)(m,y,$,I,E),mc=m=>(mc=pe.ob)(m),xs=m=>(xs=pe.pb)(m),gc=(m,y)=>(gc=pe.qb)(m,y),bc=()=>(bc=pe.rb)(),yc=(m,y)=>(yc=pe.sb)(m,y),Jo=m=>(Jo=pe.tb)(m),$s=m=>($s=pe.ub)(m),Ts=()=>(Ts=pe.vb)(),wc=i.dynCall_ii=(m,y)=>(wc=i.dynCall_ii=pe.wb)(m,y),_c=m=>(_c=pe.xb)(m),vc=()=>(vc=pe.yb)(),xc=m=>(xc=pe.zb)(m),$c=()=>($c=pe.Ab)();return i.stackSave=()=>Ts(),i.stackRestore=m=>Jo(m),i.stackAlloc=m=>$s(m),i.setValue=function(m,y,$="i8"){switch($.endsWith("*")&&($="*"),$){case"i1":case"i8":Z()[m>>>0]=y;break;case"i16":K()[m>>>1>>>0]=y;break;case"i32":z()[m>>>2>>>0]=y;break;case"i64":k[m>>>3]=BigInt(y);break;case"float":$e()[m>>>2>>>0]=y;break;case"double":Qe()[m>>>3>>>0]=y;break;case"*":ne()[m>>>2>>>0]=y;break;default:Ht(`invalid type for setValue: ${$}`)}},i.getValue=function(m,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":return Z()[m>>>0];case"i16":return K()[m>>>1>>>0];case"i32":return z()[m>>>2>>>0];case"i64":return k[m>>>3];case"float":return $e()[m>>>2>>>0];case"double":return Qe()[m>>>3>>>0];case"*":return ne()[m>>>2>>>0];default:Ht(`invalid type for getValue: ${y}`)}},i.UTF8ToString=Ze,i.stringToUTF8=$r,i.lengthBytesUTF8=Fo,(function m(){if(0<vr)xr=m;else if(d)t(i),_r();else{for(;0<Hn.length;)Hn.shift()(i);0<vr?xr=m:(i.calledRun=!0,ee||(_r(),t(i)))}})(),i.PTR_SIZE=4,u}),jb=hu,Lf=globalThis.self?.name?.startsWith("em-pthread"),Lf&&hu()}),El=Q(()=>{"use strict";Ol(),mu=typeof location>"u"?void 0:location.origin,ul=import.meta.url>"file:"&&import.meta.url<"file;",Uf=()=>{if(ul){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,mu).href}return import.meta.url},It=Uf(),Lb=()=>{if(It&&!It.startsWith("blob:"))return It.substring(0,It.lastIndexOf("/")+1)},ca=(e,t)=>{try{let n=t??It;return(n?new URL(e,n):new URL(e)).origin===mu}catch{return!1}},Vf=(e,t)=>{let n=t??It;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},qf=(e,t)=>`${t??"./"}${e}`,gu=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Gf=async e=>(await import(e)).default,bu=(JI(),eo(Bb)).default,Ub=async()=>{if(!It)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(ca(It))return[void 0,bu()];let e=await gu(It);return[e,bu(e)]},yu=(QI(),eo(Fb)).default,Vb=async(e,t,n)=>{if(!e&&!t&&yu&&It&&ca(It))return[void 0,yu];{let i="ort-wasm-simd-threaded.jsep.mjs",u=e??Vf(i,t),p=n&&u&&!ca(u,t),l=p?await gu(u):u??qf(i,t);return[p?l:void 0,await Gf(l)]}}}),wn=Q(()=>{"use strict";El(),fa=!1,Fi=!1,_u=!1,Wf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Hf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Kf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Al=async e=>{if(fa)return Promise.resolve();if(Fi)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(_u)throw new Error("previous call to 'initializeWebAssembly()' failed.");Fi=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Kf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Hf())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Wf();n>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let u=e.wasmPaths,p=typeof u=="string"?u:void 0,l=u?.mjs,d=l?.href??l,o=u?.wasm,r=o?.href??o,a=e.wasmBinary,[s,c]=await Vb(d,p,n>1),f=!1,h=[];if(t>0&&h.push(new Promise(g=>{setTimeout(()=>{f=!0,g()},t)})),h.push(new Promise((g,_)=>{let w={numThreads:n};if(a)w.wasmBinary=a;else if(r||p)w.locateFile=b=>r??p+b;else if(d&&d.indexOf("blob:")!==0)w.locateFile=b=>new URL(b,d).href;else if(s){let b=Lb();b&&(w.locateFile=v=>b+v)}c(w).then(b=>{Fi=!1,fa=!0,wu=b,g(),s&&URL.revokeObjectURL(s)},b=>{Fi=!1,_u=!0,_(b)})})),await Promise.race(h),f)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Le=()=>{if(fa&&wu)return wu;throw new Error("WebAssembly is not initialized yet.")}}),kl=Q(()=>{"use strict";wn(),ir=(e,t)=>{let n=Le(),i=n.lengthBytesUTF8(e)+1,u=n._malloc(i);return n.stringToUTF8(e,u,i),t.push(u),u},Sa=(e,t,n,i)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([u,p])=>{let l=t?t+u:u;if(typeof p=="object")Sa(p,l+".",n,i);else if(typeof p=="string"||typeof p=="number")i(l,p.toString());else if(typeof p=="boolean")i(l,p?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof p}`)})},Ne=e=>{let t=Le(),n=t.stackSave();try{let i=t.PTR_SIZE,u=t.stackAlloc(2*i);t._OrtGetLastError(u,u+i);let p=Number(t.getValue(u,i===4?"i32":"i64")),l=t.getValue(u+i,"*"),d=l?t.UTF8ToString(l):"";throw new Error(`${e} ERROR_CODE: ${p}, ERROR_MESSAGE: ${d}`)}finally{t.stackRestore(n)}}}),YI=Q(()=>{"use strict";wn(),kl(),qb=e=>{let t=Le(),n=0,i=[],u=e||{};try{if(e?.logSeverityLevel===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(u.terminate=!1);let p=0;return e?.tag!==void 0&&(p=ir(e.tag,i)),n=t._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,p),n===0&&Ne("Can't create run options."),e?.extra!==void 0&&Sa(e.extra,"",new WeakSet,(l,d)=>{let o=ir(l,i),r=ir(d,i);t._OrtAddRunConfigEntry(n,o,r)!==0&&Ne(`Can't set a run config entry: ${l} - ${d}.`)}),[n,i]}catch(p){throw n!==0&&t._OrtReleaseRunOptions(n),i.forEach(l=>t._free(l)),p}}}),eS=Q(()=>{"use strict";wn(),kl(),Xf=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Zf=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Jf=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},ji=(e,t,n,i)=>{let u=ir(t,i),p=ir(n,i);Le()._OrtAddSessionConfigEntry(e,u,p)!==0&&Ne(`Can't set a session config entry: ${t} - ${n}.`)},Qf=async(e,t,n)=>{for(let i of t){let u=typeof i=="string"?i:i.name,p=[];switch(u){case"webnn":if(u="WEBNN",typeof i!="string"){let a=i?.deviceType;a&&ji(e,"deviceType",a,n)}break;case"webgpu":if(u="JS",typeof i!="string"){let a=i;if(a?.preferredLayout){if(a.preferredLayout!=="NCHW"&&a.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${a.preferredLayout}`);ji(e,"preferredLayout",a.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${u}`)}let l=ir(u,n),d=p.length,o=0,r=0;if(d>0){o=Le()._malloc(d*Le().PTR_SIZE),n.push(o),r=Le()._malloc(d*Le().PTR_SIZE),n.push(r);for(let a=0;a<d;a++)Le().setValue(o+a*Le().PTR_SIZE,p[a][0],"*"),Le().setValue(r+a*Le().PTR_SIZE,p[a][1],"*")}await Le()._OrtAppendExecutionProvider(e,l,o,r,d)!==0&&Ne(`Can't append execution provider: ${u}.`)}},Gb=async e=>{let t=Le(),n=0,i=[],u=e||{};Jf(u);try{let p=Xf(u.graphOptimizationLevel??"all"),l=Zf(u.executionMode??"sequential"),d=typeof u.logId=="string"?ir(u.logId,i):0,o=u.logSeverityLevel??2;if(!Number.isInteger(o)||o<0||o>4)throw new Error(`log serverity level is not valid: ${o}`);let r=u.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let a=typeof u.optimizedModelFilePath=="string"?ir(u.optimizedModelFilePath,i):0;if(n=t._OrtCreateSessionOptions(p,!!u.enableCpuMemArena,!!u.enableMemPattern,l,!!u.enableProfiling,0,d,o,r,a),n===0&&Ne("Can't create session options."),u.executionProviders&&await Qf(n,u.executionProviders,i),u.enableGraphCapture!==void 0){if(typeof u.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${u.enableGraphCapture}`);ji(n,"enableGraphCapture",u.enableGraphCapture.toString(),i)}if(u.freeDimensionOverrides)for(let[s,c]of Object.entries(u.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let f=ir(s,i);t._OrtAddFreeDimensionOverride(n,f,c)!==0&&Ne(`Can't set a free dimension override: ${s} - ${c}.`)}return u.extra!==void 0&&Sa(u.extra,"",new WeakSet,(s,c)=>{ji(n,s,c,i)}),[n,i]}catch(p){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Ne("Can't release session options."),i.forEach(l=>t._free(l)),p}}}),fe=Q(()=>{"use strict";fn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Sr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},hn=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((u,p)=>u*p,1);return n>0?Math.ceil(i*n):void 0},Ca=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Oa=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Pl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Dl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",ll=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Wb=Q(()=>{"use strict";Ol(),Cl=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),i=n?parseInt(n,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let u=t.body.getReader(),p;try{p=new ArrayBuffer(i)}catch(d){if(d instanceof RangeError){let o=Math.ceil(i/65536);p=new WebAssembly.Memory({initial:o,maximum:o}).buffer}else throw d}let l=0;for(;;){let{done:d,value:o}=await u.read();if(d)break;let r=o.byteLength;new Uint8Array(p,l,r).set(o),l+=r}return new Uint8Array(p,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Or=Q(()=>{"use strict";fe(),Yf=["V","I","W","E","F"],eh=(e,t)=>{console.log(`[${Yf[e]},${new Date().toISOString()}]${t}`)},Nl=(e,t)=>{th=e,rh=t},nh=(e,t)=>{let n=Oa(e),i=Oa(th);n>=i&&eh(n,typeof t=="function"?t():t)},ve=(...e)=>{rh&&nh(...e)}}),me=Q(()=>{"use strict";ih=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},si=class{static calcShape(e,t,n=!1){let i=e.length,u=t.length;if(i===0)return t;if(u===0)return e;let p=Math.max(e.length,t.length),l=new Array(p);if(n){if(i<2||u<2)return;let d=ih.calcMatMulShape([e[i-2],e[i-1]],[t[u-2],t[u-1]]);if(d===void 0)return;[l[p-2],l[p-1]]=d}for(let d=n?3:1;d<=p;d++){let o=i-d<0?1:e[i-d],r=u-d<0?1:t[u-d];if(o!==r&&o>1&&r>1)return;let a=Math.max(o,r);if(o&&r)l[p-d]=Math.max(o,r);else{if(a>1)return;l[p-d]=0}}return l}static isValidBroadcast(e,t){let n=e.length,i=t.length;if(n>i)return!1;for(let u=1;u<=n;u++)if(e[n-u]!==1&&e[n-u]!==t[i-u])return!1;return!0}},F=class Ta{static size(t){return Ta.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let i=t.length;if(i===0)return[];let u=new Array(i),p=i-1;for(;p>=0;){if(t[p]%n===0){u[p]=t[p]/n;break}if(n%t[p]!==0)throw new Error("cannot convert shape");u[p]=1,n/=t[p],p--}for(p--;p>=0;p--)u[p]=t[p];return u}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Ta.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Ta.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,i){let u=1;for(let p=n;p<i;p++){if(t[p]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");u*=Number(t[p])}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let i=new Array(n);i[n-1]=1,i[n-2]=t[n-1];for(let u=n-3;u>=0;--u)i[u]=i[u+1]*t[u+1];return i}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(i=>this.normalizeAxis(i,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(i=>t[i]):t.slice().reverse()}static padShape(t,n){let i=t.length;return t.map((u,p)=>u+n[p]+n[p+i])}static areEqual(t,n){return t.length!==n.length?!1:t.every((i,u)=>i===n[u])}},Ea=class Zi{static adjustPoolAttributes(t,n,i,u,p,l){if(!t&&i.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let d=0;d<n.length-2;d++)d>=i.length?i.push(n[d+2]):i[d]=n[d+2];for(let d=0;d<i.length;d++)if(d<u.length){if(u[d]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let d=0;d<i.length;d++)if(d<p.length){if(p[d]<0)throw new Error("dilations should be greater than or equal to 1")}else p.push(1);for(let d=0;d<i.length*2;d++)if(d<l.length){if(l[d]<0)throw new Error("pad should be greater than or equal to 1")}else l.push(0);for(let d=0;d<i.length;d++){if(i[d]<=0)throw new Error("kernel shapes need to be greater than 0");if(l[d]>=i[d]||l[d+i.length]>=i[d])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,i,u,p,l,d){if(d){if(p.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let o=0;o<t.length-2;o++)Zi.adjustPadAndReturnShape(t[o+(l?1:2)],n[o],i[o],u[o],p,o,o+t.length-2,d)}}static computePoolOutputShape(t,n,i,u,p,l,d){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let o=[n[0],n[1]];return Zi.computeShapeHelper(t,n,o,i,u,p,l,d),o}static computeConvOutputShape(t,n,i,u,p,l,d){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],n[0]];return Zi.computeShapeHelper(!1,t,o,i,u,p,l,d),o}static computeShapeHelper(t,n,i,u,p,l,d,o){if(t)for(let r=0;r<n.length-2;r++)i.push(1);else for(let r=0;r<n.length-2;r++)i.push(Zi.adjustPadAndReturnShape(n[r+2],u[r],p[r],l[r],d,r,r+n.length-2,o))}static adjustPadAndReturnShape(t,n,i,u,p,l,d,o){let r=i*(u-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return p[l]=0,p[d]=0,Math.floor((t-r)/n+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let a=((t+n-1)/n-1)*n+u-t;return p[l]=Math.floor(o==="SAME_LOWER"?(a+1)/2:a/2),p[d]=a-p[l],Math.floor((t+a-u)/n+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+p[l]+p[d]-r)/n+1)}},Hb=class{static getShapeOfGemmResult(e,t,n,i,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let p,l,d;t?(p=e[1],l=e[0]):(p=e[0],l=e[1]);let o=-1;if(i?(d=n[0],o=1):(d=n[1],o=0),n[o]!==l)throw new Error("dimension mismatch");if(p<=0||d<=0||l<=0)throw new Error("invalid shape specified");if(u&&!si.isValidBroadcast(u,[p,d]))throw new Error("gemm: invalid bias shape for broadcast");return[p,d,l]}},Kb=-34028234663852886e22,Xb=34028234663852886e22}),Zb=Q(()=>{"use strict";fe(),zl=(e,t)=>new(Ca(t))(e)}),tS=Q(()=>{"use strict";fe(),Or(),vu=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),dl=(e,t)=>{if(t==="int32")return e;let n=vu.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let i=n/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let u=e.byteLength/i,p=new(Ca(t))(e.buffer,e.byteOffset,u);switch(t){case"int64":case"uint64":{let l=new Int32Array(u);for(let d=0;d<u;d++){let o=p[d];if(o>2147483647n||o<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");l[d]=Number(o)}return new Uint8Array(l.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&p.some(d=>d>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let l=Int32Array.from(p,Number);return new Uint8Array(l.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},xu=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let u=BigInt64Array.from(i,BigInt);return new Uint8Array(u.buffer)}case"uint64":{if(i.some(p=>p<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let u=BigUint64Array.from(i,BigInt);return new Uint8Array(u.buffer)}case"int8":{if(i.some(p=>p<-128||p>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let u=Int8Array.from(i,Number);return new Uint8Array(u.buffer)}case"uint8":{if(i.some(u=>u<0||u>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(p=>p<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let u=Uint32Array.from(i,Number);return new Uint8Array(u.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},oh=1,$u=()=>oh++,ah=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Tu=(e,t)=>{let n=vu.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,u)=>i*u)*n/8):0},Iu=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:i,dataType:u,shape:p,fallbackDataType:l}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=i,this.dataType=u,this.tensorShape=p,this.fallbackDataType=l}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Tu(this.dataType,this.tensorShape)}destroy(){ve("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=xu(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return n.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((i,u)=>i===n[u])}setIsDataConverted(e){this.isDataConverted=e}},Su=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,i){let u=this.tensorManager.getMLContext(e),p;if(!u.opSupportLimits().input.dataTypes.includes(t)){if(p=ah.get(t),!p||!u.opSupportLimits().input.dataTypes.includes(p))throw new Error(`WebNN backend does not support data type: ${t}`);ve("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${p}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(u,t,n))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Tu(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let l=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,l,!0,!0,p),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=dl(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ve("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?xu(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},sh=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=$u();return this.tensorTrackersById.set(e,new Su(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,i,u){ve("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${i}, copyOld: ${u}}`);let p=this.tensorTrackersById.get(t);if(!p)throw new Error("Tensor not found.");return p.ensureTensor(e,n,i,u)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){ve("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,i){let u=this.getMLContext(e),p=$u(),l=new Iu({sessionId:e,context:u,tensor:t,dataType:n,shape:i});return this.tensorTrackersById.set(p,new Su(this,l)),this.externalTensors.add(l),p}async getCachedTensor(e,t,n,i,u,p,l){let d=this.getMLContext(e);for(let[r,a]of this.freeTensors.entries())if(a.canReuseTensor(d,t,n)){ve("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${l?`fallbackDataType: ${l},`:""} shape: ${n}`);let s=this.freeTensors.splice(r,1)[0];return s.sessionId=e,s}ve("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${l?`fallbackDataType: ${l},`:""} shape: ${n}}`);let o=await d.createTensor({dataType:l??t,shape:n,dimensions:n,usage:i,writable:u,readable:p});return new Iu({sessionId:e,context:d,tensor:o,dataType:t,shape:n,fallbackDataType:l})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Jb=(...e)=>new sh(...e)}),rS=Q(()=>{"use strict";fe(),wn(),Zb(),tS(),Or(),Li=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),uh=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),i=Object.keys(t).sort();return n.length===i.length&&n.every((u,p)=>u===i[p]&&e[u]===t[u])},Qb=class{constructor(e){this.tensorManager=Jb(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,Nl(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ve("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ve("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)ve("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let n=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(n=>uh(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(u=>u.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ve("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,i,u){let p=Li.get(n);if(!p)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,p,i,u)}async createTemporaryTensor(e,t,n){ve("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let i=Li.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let u=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,u,i,n,!1);let p=this.temporarySessionTensorIds.get(e);return p?p.push(u):this.temporarySessionTensorIds.set(e,[u]),u}uploadTensor(e,t){if(!Le().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ve("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return zl(n,t)}}registerMLTensor(e,t,n,i){let u=Li.get(n);if(!u)throw new Error(`Unsupported ONNX data type: ${n}`);let p=this.tensorManager.registerTensor(e,t,u,i);return ve("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${u}, dimensions: ${i}} -> {tensorId: ${p}}`),p}registerMLConstant(e,t,n,i,u,p,l=!1){if(!p)throw new Error("External mounted files are not available.");let d=e;e.startsWith("./")&&(d=e.substring(2));let o=p.get(d);if(!o)throw new Error(`File with name ${d} not found in preloaded files.`);if(t+n>o.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let r=o.slice(t,t+n).buffer,a;switch(u.dataType){case"float32":a=new Float32Array(r);break;case"float16":a=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(r):new Uint16Array(r);break;case"int32":a=new Int32Array(r);break;case"uint32":a=new Uint32Array(r);break;case"int64":if(l){let s=dl(new Uint8Array(r),"int64");a=new Int32Array(s.buffer),u.dataType="int32"}else a=new BigInt64Array(r);break;case"uint64":a=new BigUint64Array(r);break;case"int8":a=new Int8Array(r);break;case"int4":case"uint4":case"uint8":a=new Uint8Array(r);break;default:throw new Error(`Unsupported data type: ${u.dataType} in creating WebNN Constant from external data.`)}return ve("verbose",()=>`[WebNN] registerMLConstant {dataType: ${u.dataType}, shape: ${u.shape}}} ${l?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),i.constant(u,a)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let i=this.mlContextBySessionId.get(e),u=Li.get(fn(t));return typeof u>"u"?!1:n?!!i?.opSupportLimits().input.dataTypes.includes(u):!!i?.opSupportLimits().output.dataTypes.includes(u)}flush(){}}}),Rl=Q(()=>{"use strict"}),nS=Q(()=>{"use strict";Or(),Rl(),Ou=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),ha=[],ma=e=>Math.ceil(Number(e)/16)*16,lh=e=>{for(let t=0;t<ha.length;t++){let n=ha[t];if(e<=n)return n}return Math.ceil(e/16)*16},dh=1,Eu=()=>dh++,pl=async(e,t,n,i)=>{let u=ma(n),p=e.device.createBuffer({size:u,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let l=e.getCommandEncoder();e.endComputePass(),l.copyBufferToBuffer(t,0,p,0,u),e.flush(),await p.mapAsync(GPUMapMode.READ);let d=p.getMappedRange();if(i){let o=i();return o.set(new Uint8Array(d,0,n)),o}else return new Uint8Array(d.slice(0,n))}finally{p.destroy()}},ph=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Ou)ha.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,i=t.byteOffset,u=t.byteLength,p=ma(u),l=this.storageCache.get(e);if(!l)throw new Error("gpu data for uploading does not exist");if(Number(l.originalSize)!==u)throw new Error(`inconsistent data size. gpu data size=${l.originalSize}, data size=${u}`);let d=this.backend.device.createBuffer({mappedAtCreation:!0,size:p,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),o=d.getMappedRange();new Uint8Array(o).set(new Uint8Array(n,i,u)),d.unmap();let r=this.backend.device.createCommandEncoder();r.copyBufferToBuffer(d,0,l.gpuData.buffer,0,p),this.backend.device.queue.submit([r.finish()]),d.destroy(),ve("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let u=ma(n.originalSize),p=this.backend.getCommandEncoder();this.backend.endComputePass(),p.copyBufferToBuffer(n.gpuData.buffer,0,i.gpuData.buffer,0,u)}registerExternalBuffer(e,t,n){let i;if(n){if(i=n[0],e===n[1])return ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Eu();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ve("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=lh(e),i,u=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,p=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(u||p){let d=(u?this.freeBuffers:this.freeUniformBuffers).get(n);d?d.length>0?i=d.pop():i=this.backend.device.createBuffer({size:n,usage:t}):i=this.backend.device.createBuffer({size:n,usage:t})}else i=this.backend.device.createBuffer({size:n,usage:t});let l={id:Eu(),type:0,buffer:i};return this.storageCache.set(l.id,{gpuData:l,originalSize:Number(e)}),ve("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${l.id}`),l}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ve("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await pl(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Ou.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ve("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Yb=(...e)=>new ph(...e)}),et=Q(()=>{"use strict";ch=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Pe=e=>new ch(e)}),ge=Q(()=>{"use strict";fe(),me(),ui=64,ga=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ot=(e,t=1)=>{let n=ga(e,t);return typeof n=="string"?n:n[0]},ht=(e,t=1)=>{let n=ga(e,t);return typeof n=="string"?n:n[1]},le=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:F.computeStrides(n)})}),t},Je=e=>e%4===0?4:e%2===0?2:1,cl=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,ai=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,jr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,se=(e,t,n,i)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,Ui=(e,t,n,i,u)=>{let p=typeof n=="number",l=p?n:n.length,d=[...new Array(l).keys()],o=l<2?"u32":l<=4?`vec${l}<u32>`:`array<u32, ${l}>`,r=ga(t,u),a=typeof r=="string"?r:r[1],s=typeof r=="string"?r:r[0],c={indices:o,value:a,storage:s,tensor:t},f=B=>typeof B=="string"?B:`${B}u`,h={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},g=p?"uniforms.":"",_=`${g}${e}_shape`,w=`${g}${e}_strides`,b="";for(let B=0;B<l-1;B++)b+=`
    let dim${B} = current / ${se(w,B,l)};
    let rest${B} = current % ${se(w,B,l)};
    indices[${B}] = dim${B};
    current = rest${B};
    `;b+=`indices[${l-1}] = current;`;let v=l<2?"":`
  fn o2i_${e}(offset: u32) -> ${c.indices} {
    var indices: ${c.indices};
    var current = offset;
    ${b}
    return indices;
  }`,x=B=>(h.offsetToIndices=!0,l<2?B:`o2i_${e}(${B})`),T=[];if(l>=2)for(let B=l-1;B>=0;B--)T.push(`${se(w,B,l)} * (indices[${B}])`);let S=l<2?"":`
  fn i2o_${e}(indices: ${c.indices}) -> u32 {
    return ${T.join("+")};
  }`,O=B=>(h.indicesToOffset=!0,l<2?B:`i2o_${e}(${B})`),A=(...B)=>l===0?"0u":`${c.indices}(${B.map(f).join(",")})`,P=(B,K)=>l<2?`${B}`:`${se(B,K,l)}`,C=(B,K,re)=>l<2?`${B}=${re};`:`${se(B,K,l)}=${re};`,R={},N=(B,K)=>{h.broadcastedIndicesToOffset=!0;let re=`${K.name}broadcastedIndicesTo${e}Offset`;if(re in R)return`${re}(${B})`;let z=[];for(let ne=l-1;ne>=0;ne--){let $e=K.indicesGet("outputIndices",ne+K.rank-l);z.push(`${P(w,ne)} * (${$e} % ${P(_,ne)})`)}return R[re]=`fn ${re}(outputIndices: ${K.type.indices}) -> u32 {
             return ${z.length>0?z.join("+"):"0u"};
           }`,`${re}(${B})`},G=(B,K)=>(()=>{if(c.storage===c.value)return`${e}[${B}]=${K};`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`${e}[${B}]=vec2<u32>(u32(${K}), select(0u, 0xFFFFFFFFu, ${K} < 0));`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`${e}[${B}]=vec2<u32>(u32(${K}), 0u);`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`${e}[${B}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${K}));`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),k=B=>(()=>{if(c.storage===c.value)return`${e}[${B}]`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`i32(${e}[${B}].x)`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`u32(${e}[${B}].x)`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${B}] & 0xFFu), bool(${e}[${B}] & 0xFF00u), bool(${e}[${B}] & 0xFF0000u), bool(${e}[${B}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),U=l<2?"":`
  fn get_${e}ByIndices(indices: ${c.indices}) -> ${a} {
    return ${k(`i2o_${e}(indices)`)};
  }`,W=l<2?"":(()=>{let B=d.map(re=>`d${re}: u32`).join(", "),K=d.map(re=>`d${re}`).join(", ");return`
  fn get_${e}(${B}) -> ${a} {
    return get_${e}ByIndices(${A(K)});
  }`})(),M=(...B)=>{if(B.length!==l)throw new Error(`indices length must be ${l}`);let K=B.map(f).join(",");return l===0?k("0u"):l===1?k(K[0]):(h.get=!0,h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}(${K})`)},ee=B=>l<2?k(B):(h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}ByIndices(${B})`),H=l<2?"":`
  fn set_${e}ByIndices(indices: ${c.indices}, value: ${a}) {
    ${G(`i2o_${e}(indices)`,"value")}
  }`,Z=l<2?"":(()=>{let B=d.map(re=>`d${re}: u32`).join(", "),K=d.map(re=>`d${re}`).join(", ");return`
  fn set_${e}(${B}, value: ${a}) {
    set_${e}ByIndices(${A(K)}, value);
  }`})();return{impl:()=>{let B=[],K=!1;return h.offsetToIndices&&(B.push(v),K=!0),h.indicesToOffset&&(B.push(S),K=!0),h.broadcastedIndicesToOffset&&(Object.values(R).forEach(re=>B.push(re)),K=!0),h.set&&(B.push(Z),K=!0),h.setByIndices&&(B.push(H),K=!0),h.get&&(B.push(W),K=!0),h.getByIndices&&(B.push(U),K=!0),!p&&K&&B.unshift(`const ${_} = ${c.indices}(${n.join(",")});`,`const ${w} = ${c.indices}(${F.computeStrides(n).join(",")});`),B.join(`
`)},type:c,offsetToIndices:x,indicesToOffset:O,broadcastedIndicesToOffset:N,indices:A,indicesGet:P,indicesSet:C,set:(...B)=>{if(B.length!==l+1)throw new Error(`indices length must be ${l}`);let K=B[l];if(typeof K!="string")throw new Error("value must be string");let re=B.slice(0,l).map(f).join(",");return l===0?G("0u",K):l===1?G(re[0],K):(h.set=!0,h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}(${re}, ${K})`)},setByOffset:G,setByIndices:(B,K)=>l<2?G(B,K):(h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}ByIndices(${B}, ${K});`),get:M,getByOffset:k,getByIndices:ee,usage:i,name:e,strides:w,shape:_,rank:l}},q=(e,t,n,i=1)=>Ui(e,t,n,"input",i),oe=(e,t,n,i=1)=>Ui(e,t,n,"output",i),ey=(e,t,n)=>Ui(e,t,n,"atomicOutput",1),Bl=(e,t,n,i=1)=>Ui(e,t,n,"internal",i),fh=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=ui){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let u=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,p=u?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,l=u?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${n}, ${i})
  fn main(${p}) {
    ${l}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:n,length:i}of this.uniforms)if(i&&i>4)n==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(i/4)}>`);else{let u=i==null||i===1?n:`vec${i}<${n}>`;e.push(`${t}:${u}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},ty=(e,t)=>new fh(e,t)}),Lr=Q(()=>{"use strict";fe(),me(),et(),ge(),hh=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Au=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),mh=(e,t)=>F.sortBasedOnPerm(e,Au(e.length,t)),gh=(e,t,n,i)=>{let u=`fn perm(i: ${i.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let p=0;p<t;++p)u+=`a[${e[p]}]=i[${p}];`;return u+="return a;}"},bh=(e,t)=>{let n=[],i=[];for(let u=0;u<e.length;++u)e[u]!==1&&n.push(e[u]),e[t[u]]!==1&&i.push(t[u]);return{newShape:n,newPerm:i}},yh=(e,t)=>{let n=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<n)return!1;n=e[i]}return!0},Ot=(e,t)=>{let n=e.dataType,i=e.dims.length,u=Au(i,t),p=mh(e.dims,u),l=e.dims,d=p,o=i<2||yh(u,e.dims),r;if(o)return r=h=>{let g=q("input",n,l,4),_=oe("output",n,d,4);return`
  ${h.registerUniform("output_size","u32").declareVariables(g,_)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let h=F.size(p);return{outputs:[{dims:p,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(h/4)}]}},getShaderSource:r};let{newShape:a,newPerm:s}=bh(e.dims,u),c=F.areEqual(s,[2,3,1]),f=F.areEqual(s,[3,1,2]);if(a.length===2||c||f){l=c?[a[0],a[1]*a[2]]:f?[a[0]*a[1],a[2]]:a,d=[l[1],l[0]];let h=16;return r=g=>{let _=q("a",n,l.length),w=oe("output",n,d.length);return`
  ${g.registerUniform("output_size","u32").declareVariables(_,w)}
  var<workgroup> tile : array<array<${w.type.value}, ${h+1}>, ${h}>;
  ${g.mainStart([h,h,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${h} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${h}u + local_id.x;
    let input_row = workgroup_id_x * ${h}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${_.getByIndices(`${_.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${h}u + local_id.x;
    let output_row = workgroup_id_y * ${h}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${w.setByIndices(`${w.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let g=F.size(p);return{outputs:[{dims:p,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(d[1]/h),y:Math.ceil(d[0]/h)},programUniforms:[{type:12,data:g},...le(l,d)]}},getShaderSource:r}}return r=h=>{let g=q("a",n,l.length),_=oe("output",n,d.length);return`
  ${h.registerUniform("output_size","u32").declareVariables(g,_)}

  ${gh(u,i,g,_)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${_.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${_.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let h=F.size(p);return{outputs:[{dims:p,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...le(l,d)]}},getShaderSource:r}},ry=(e,t)=>{hh(e.inputs,t.perm),e.compute(Ot(e.inputs[0],t.perm))},ny=e=>Pe({perm:e.perm})}),iS=Q(()=>{"use strict";fe(),me(),ge(),Ml(),Lr(),wh={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},_h={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},vh={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},xh={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},$h=(e,t)=>{let n=[];for(let i=t-e;i<t;++i)n.push(i);return n},Th=(e,t)=>{let n=[],i=e.length;for(let p=0;p<i;p++)t.indexOf(p)===-1&&n.push(e[p]);let u=t.map(p=>e[p]);return[n,u]},Ih=(e,t)=>{let n=e.length+t.length,i=[],u=0;for(let p=0;p<n;p++)t.indexOf(p)===-1?i.push(e[u++]):i.push(1);return i},Sh=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},Oh=(e,t)=>{let n=[];if(!Sh(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&n.push(i);e.forEach(i=>n.push(i))}return n},Eh=(e,t,n,i,u,p,l)=>{let d=n[0].dims,o=F.size(p),r=F.size(l),a=q("_A",n[0].dataType,d),s=oe("output",u,p),c=64;o===1&&(c=256);let f=`
          var<workgroup> aBestValues : array<f32, ${c}>;
       `,h=g=>`
        ${g.registerUniform("reduceSize","u32").declareVariables(a,s)}
        ${f}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${g.mainStart(c)}

          let outputIndex = global_idx / ${c};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${vh[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${c}) {
           let candidate = f32(${a.getByOffset("offset + k")});
           bestValue = ${wh[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${c}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${_h[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${s.setByOffset("outputIndex",`${i==="mean"?`${s.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${s.type.storage}(${xh[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${c}`,inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:p,dataType:u}],dispatchGroup:{x:o},programUniforms:[{type:12,data:r}]})}},Yt=(e,t,n,i)=>{let u=e.inputs.length===1?n:fl(e.inputs,n),p=u.axes;p.length===0&&!u.noopWithEmptyAxes&&(p=e.inputs[0].dims.map((f,h)=>h));let l=F.normalizeAxes(p,e.inputs[0].dims.length),d=l,o=e.inputs[0],r=Oh(d,e.inputs[0].dims.length);r.length>0&&(o=e.compute(Ot(e.inputs[0],r),{inputs:[0],outputs:[-1]})[0],d=$h(d.length,o.dims.length));let[a,s]=Th(o.dims,d),c=a;u.keepDims&&(c=Ih(a,l)),e.compute(Eh(t,u.cacheKey,[o],i,e.inputs[0].dataType,c,s),{inputs:[o]})},iy=(e,t)=>{Yt(e,"ReduceMeanShared",t,"mean")},oy=(e,t)=>{Yt(e,"ReduceL1Shared",t,"l1")},ay=(e,t)=>{Yt(e,"ReduceL2Shared",t,"l2")},sy=(e,t)=>{Yt(e,"ReduceLogSumExpShared",t,"logSumExp")},uy=(e,t)=>{Yt(e,"ReduceMaxShared",t,"max")},ly=(e,t)=>{Yt(e,"ReduceMinShared",t,"min")},dy=(e,t)=>{Yt(e,"ReduceProdShared",t,"prod")},py=(e,t)=>{Yt(e,"ReduceSumShared",t,"sum")},cy=(e,t)=>{Yt(e,"ReduceSumSquareShared",t,"sumSquare")},fy=(e,t)=>{Yt(e,"ReduceLogSumShared",t,"logSum")}}),Ml=Q(()=>{"use strict";fe(),me(),et(),ge(),iS(),er=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Ah=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Aa=(e,t,n,i,u,p,l=!1,d=!1)=>{let o=[],r=n[0].dims,a=r.length,s=F.normalizeAxes(u,a),c=!d&&s.length===0;r.forEach((g,_)=>{c||s.indexOf(_)>=0?l&&o.push(1):o.push(g)});let f=o.length,h=F.size(o);return{name:e,shaderCache:t,getShaderSource:g=>{let _=[],w=q("_A",n[0].dataType,a),b=oe("output",p,f),v=i(w,b,s),x=v[2];for(let T=0,S=0;T<a;T++)c||s.indexOf(T)>=0?(l&&S++,x=`for(var j${T}: u32 = 0; j${T} < ${r[T]}; j${T}++) {
                  ${v[2].includes("last_index")?`let last_index = j${T};`:""}
                  ${w.indicesSet("input_indices",T,`j${T}`)}
                  ${x}
                }`):(_.push(`${w.indicesSet("input_indices",T,b.indicesGet("output_indices",S))};`),S++);return`

        ${g.registerUniform("output_size","u32").declareVariables(w,b)}

        ${g.mainStart()}
          ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${w.type.indices};
          let output_indices = ${b.offsetToIndices("global_idx")};

          ${_.join(`
`)}
          ${v[0]}       // init ops for reduce max/min
          ${v[1]}
          ${x}
          ${v[3]}
          ${v.length===4?b.setByOffset("global_idx","value"):v.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:o,dataType:p}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...le(r,o)]})}},fl=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>n.push(Number(i))),Pe({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},tr=(e,t,n,i)=>{let u=e.inputs,p=u.length===1?n:fl(u,n);e.compute(Aa(t,{hint:p.cacheKey,inputDependencies:["rank"]},[u[0]],p.noopWithEmptyAxes&&p.axes.length===0?Ah:i,p.axes,u[0].dataType,p.keepDims,p.noopWithEmptyAxes),{inputs:[0]})},kh=(e,t)=>{er(e.inputs),tr(e,"ReduceLogSum",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},Ph=(e,t)=>{er(e.inputs),tr(e,"ReduceL1",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},Dh=(e,t)=>{er(e.inputs),tr(e,"ReduceL2",t,(n,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Ch=(e,t)=>{er(e.inputs),tr(e,"ReduceLogSumExp",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},Nh=(e,t)=>{er(e.inputs),tr(e,"ReduceMax",t,(n,i,u)=>{let p=[];for(let l=0;l<n.rank;l++)(u.indexOf(l)>=0||u.length===0)&&p.push(n.indicesSet("input_indices",l,0));return[`${p.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},zh=(e,t)=>{er(e.inputs),tr(e,"ReduceMean",t,(n,i,u)=>{let p=1;for(let l=0;l<n.rank;l++)(u.indexOf(l)>=0||u.length===0)&&(p*=e.inputs[0].dims[l]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${p});`]})},Rh=(e,t)=>{er(e.inputs),tr(e,"ReduceMin",t,(n,i,u)=>{let p=[];for(let l=0;l<n.rank;l++)(u.indexOf(l)>=0||u.length===0)&&p.push(`input_indices[${l}] = 0;`);return[`${p.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},Bh=(e,t)=>{er(e.inputs),tr(e,"ReduceProd",t,(n,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},Mh=(e,t)=>{er(e.inputs),tr(e,"ReduceSum",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},Fh=(e,t)=>{er(e.inputs),tr(e,"ReduceSumSquare",t,(n,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},rr=(e,t,n)=>{if(t.length===0)return n;let i=1,u=1;for(let p=0;p<t.length;p++)t.indexOf(p)===-1?i*=e[p]:u*=e[p];return u<32&&i>1024},hy=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?zh(e,t):iy(e,t)},my=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ph(e,t):oy(e,t)},gy=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Dh(e,t):ay(e,t)},by=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ch(e,t):sy(e,t)},yy=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Nh(e,t):uy(e,t)},wy=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Rh(e,t):ly(e,t)},_y=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bh(e,t):dy(e,t)},vy=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Mh(e,t):py(e,t)},xy=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fh(e,t):cy(e,t)},$y=(e,t)=>{rr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?kh(e,t):fy(e,t)}}),oS=Q(()=>{"use strict";fe(),et(),Ml(),ku=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Ty=(e,t)=>{ku(e.inputs);let n=(i,u,p)=>{let l=[];for(let d=0;d<i.rank;d++)(p.indexOf(d)>=0||p.length===0)&&l.push(`input_indices[${d}] = 0;`);return[`${l.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(Aa("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Iy=(e,t)=>{ku(e.inputs);let n=(i,u,p)=>{let l=[];for(let d=0;d<i.rank;d++)(p.indexOf(d)>=0||p.length===0)&&l.push(`input_indices[${d}] = 0;`);return[`${l.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(Aa("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},hl=e=>Pe(e)}),Fl=Q(()=>{"use strict";fe(),me(),Rl(),ge(),jh=(e,t)=>{let n=e[0],i=e[1],u=e[2],p=e[3],l=e[4],d=e[5];if(l&&d)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let o=n.dims[0],r=n.dims[1],a=n.dims[2];if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==a)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(u.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let s=u.dims[0]/3,c=s,f=c;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let v of t.qkvHiddenSizes)if(v%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");s=t.qkvHiddenSizes[0],c=t.qkvHiddenSizes[1],f=t.qkvHiddenSizes[2]}let h=r;if(s!==c)throw new Error("qkv_hidden_sizes first element should be same as the second");if(u.dims[0]!==s+c+f)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let g=0;if(l){if(c!==f)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(l.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(l.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(l.dims[1]!==o)throw new Error('Input "past" second dimension must be batch_size');if(l.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(l.dims[4]!==c/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(g=l.dims[3])}let _=h+g,w=-1,b=0;if(p)throw new Error("Mask not supported");if(l)throw new Error("past is not supported");if(d){if(d.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(d.dims[0]!==o||d.dims[1]!==t.numHeads||d.dims[2]!==r||d.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:o,sequenceLength:r,pastSequenceLength:g,kvSequenceLength:h,totalSequenceLength:_,maxSequenceLength:w,inputHiddenSize:a,hiddenSize:s,vHiddenSize:f,headSize:Math.floor(s/t.numHeads),vHeadSize:Math.floor(f/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},ba=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Lh=(e,t,n,i,u,p,l,d)=>{let o=Je(l?1:p),r=64,a=p/o;a<r&&(r=32);let s=Math.ceil(p/o/r),c=[{type:12,data:t},{type:12,data:n},{type:12,data:i},{type:12,data:u},{type:12,data:a},{type:12,data:s}],f=ot(e.dataType,o),h=ht(1,o),g=["type"];l&&g.push("type"),d&&g.push("type");let _=w=>{let b=oe("x",e.dataType,e.dims,o),v=[b],x=l?q("seq_lens",l.dataType,l.dims):void 0;x&&v.push(x);let T=d?q("total_sequence_length_input",d.dataType,d.dims):void 0;T&&v.push(T);let S=ht(e.dataType),O=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${r}>;
  var<workgroup> thread_sum: array<f32, ${r}>;
  ${w.registerUniforms(O).declareVariables(...v)}
  ${w.mainStart([r,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${ba(x,T,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${r}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${l?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${h}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${h}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(o){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${r}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${h}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${h}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(o){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${r}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${S}(1.0) / ${S}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${h}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${l?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${S}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${r};${f};${o}`,inputDependencies:g},getShaderSource:_,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:u,z:t*n},programUniforms:c})}},Uh=(e,t,n,i,u,p,l,d,o)=>{let r=l+p.kvSequenceLength,a=[p.batchSize,p.numHeads,p.sequenceLength,r],s=e>1&&i,c=p.kvNumHeads?p.kvNumHeads:p.numHeads,f=s?[p.batchSize,c,r,p.headSize]:void 0,h=p.nReps?p.nReps:1,g=p.scale===0?1/Math.sqrt(p.headSize):p.scale,_=Je(p.headSize),w=p.headSize/_,b=12,v={x:Math.ceil(r/b),y:Math.ceil(p.sequenceLength/b),z:p.batchSize*p.numHeads},x=[{type:12,data:p.sequenceLength},{type:12,data:w},{type:12,data:r},{type:12,data:p.numHeads},{type:12,data:p.headSize},{type:1,data:g},{type:12,data:l},{type:12,data:p.kvSequenceLength},{type:12,data:h}],T=s&&i&&F.size(i.dims)>0,S=["type","type"];T&&S.push("type"),u&&S.push("type"),d&&S.push("type"),o&&S.push("type");let O=[{dims:a,dataType:t.dataType,gpuDataType:0}];s&&O.push({dims:f,dataType:t.dataType,gpuDataType:0});let A=P=>{let C=q("q",t.dataType,t.dims,_),R=q("key",n.dataType,n.dims,_),N=[C,R];if(T){let H=q("past_key",i.dataType,i.dims,_);N.push(H)}u&&N.push(q("attention_bias",u.dataType,u.dims));let G=d?q("seq_lens",d.dataType,d.dims):void 0;G&&N.push(G);let k=o?q("total_sequence_length_input",o.dataType,o.dims):void 0;k&&N.push(k);let U=oe("output",t.dataType,a),W=[U];s&&W.push(oe("present_key",t.dataType,f,_));let M=ht(1,_),ee=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;

  var<workgroup> tileQ: array<${C.type.storage}, ${b*b}>;
  var<workgroup> tileK: array<${C.type.storage}, ${b*b}>;
  ${P.registerUniforms(ee).declareVariables(...N,...W)}
  ${P.mainStart([b,b,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${h===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${h===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${ba(G,k,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${T&&s?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${s?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${M}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${T&&s?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${s?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${M}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(_){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${_}`)}})()};
        output[outputIdx] = ${U.type.value} (sum * uniforms.alpha) + ${u?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${_};${u!==void 0};${i!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:O,dispatchGroup:v,programUniforms:x}),getShaderSource:A}},Vh=(e,t,n,i,u,p,l=void 0,d=void 0)=>{let o=p+u.kvSequenceLength,r=u.nReps?u.nReps:1,a=u.vHiddenSize*r,s=e>1&&i,c=u.kvNumHeads?u.kvNumHeads:u.numHeads,f=s?[u.batchSize,c,o,u.headSize]:void 0,h=[u.batchSize,u.sequenceLength,a],g=12,_={x:Math.ceil(u.vHeadSize/g),y:Math.ceil(u.sequenceLength/g),z:u.batchSize*u.numHeads},w=[{type:12,data:u.sequenceLength},{type:12,data:o},{type:12,data:u.vHeadSize},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:12,data:a},{type:12,data:p},{type:12,data:u.kvSequenceLength},{type:12,data:r}],b=s&&i&&F.size(i.dims)>0,v=["type","type"];b&&v.push("type"),l&&v.push("type"),d&&v.push("type");let x=[{dims:h,dataType:t.dataType,gpuDataType:0}];s&&x.push({dims:f,dataType:t.dataType,gpuDataType:0});let T=S=>{let O=q("probs",t.dataType,t.dims),A=q("v",n.dataType,n.dims),P=[O,A];b&&P.push(q("past_value",i.dataType,i.dims));let C=l?q("seq_lens",l.dataType,l.dims):void 0;l&&P.push(C);let R=d?q("total_sequence_length_input",d.dataType,d.dims):void 0;d&&P.push(R);let N=[oe("output",t.dataType,h)];s&&N.push(oe("present_value",t.dataType,f));let G=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${g}u;
  var<workgroup> tileQ: array<${O.type.value}, ${g*g}>;
  var<workgroup> tileV: array<${O.type.value}, ${g*g}>;
  ${S.registerUniforms(G).declareVariables(...P,...N)}
  ${S.mainStart([g,g,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${r===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${r===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${ba(C,R,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${b&&s?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${s?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${O.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${b&&s?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${s?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:v},getRunData:()=>({outputs:x,dispatchGroup:_,programUniforms:w}),getShaderSource:T}},ro=(e,t,n,i,u,p,l,d,o,r,a=void 0,s=void 0)=>{let c=Math.min(e.outputCount,1+(l?1:0)+(d?1:0)),f=c>1?r.pastSequenceLength:0,h=f+r.kvSequenceLength,g=o&&F.size(o.dims)>0?o:void 0,_=[t,n];c>1&&l&&F.size(l.dims)>0&&_.push(l),g&&_.push(g),a&&_.push(a),s&&_.push(s);let w=e.compute(Uh(c,t,n,l,g,r,f,a,s),{inputs:_,outputs:c>1?[-1,1]:[-1]})[0];e.compute(Lh(w,r.batchSize,r.numHeads,f,r.sequenceLength,h,a,s),{inputs:a&&s?[w,a,s]:[w],outputs:[]});let b=[w,i];c>1&&d&&F.size(d.dims)>0&&b.push(d),a&&b.push(a),s&&b.push(s),e.compute(Vh(c,w,i,d,r,f,a,s),{inputs:b,outputs:c>1?[0,2]:[0]})},qh=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,u=t.inputHiddenSize,p=t.headSize,l=12,d={x:Math.ceil(t.headSize/l),y:Math.ceil(t.sequenceLength/l),z:t.batchSize*t.numHeads},o=[e.inputs[0],e.inputs[1],e.inputs[2]],r=[{type:12,data:i},{type:12,data:u},{type:12,data:p},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],a=s=>{let c=oe("output_q",o[0].dataType,n),f=oe("output_k",o[0].dataType,n),h=oe("output_v",o[0].dataType,n),g=q("input",o[0].dataType,o[0].dims),_=q("weight",o[1].dataType,o[1].dims),w=q("bias",o[2].dataType,o[2].dims),b=g.type.storage,v=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${l}u;
  var<workgroup> tileInput: array<${b}, ${l*l}>;
  var<workgroup> tileWeightQ: array<${b}, ${l*l}>;
  var<workgroup> tileWeightK: array<${b}, ${l*l}>;
  var<workgroup> tileWeightV: array<${b}, ${l*l}>;
  ${s.registerUniforms(v).declareVariables(g,_,w,c,f,h)}
  ${s.mainStart([l,l,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${b}(0);
    var valueK = ${b}(0);
    var valueV = ${b}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:d,programUniforms:r}),getShaderSource:a},{inputs:o,outputs:[-1,-1,-1]})},Sy=(e,t)=>{let n=jh(e.inputs,t),[i,u,p]=qh(e,n);return ro(e,i,u,p,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),aS=Q(()=>{"use strict";sr(),fe(),me(),et(),ge(),Gh=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(i,u,p)=>{let l=u.length;if(l!==i.length)throw new Error(`${p}: num dimensions != ${l}`);u.forEach((d,o)=>{if(d!==i[o])throw new Error(`${p}: dim[${o}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,i,"Invalid input scale"),n(e[2].dims,i,"Invalid input B"),n(e[3].dims,i,"Invalid input mean"),n(e[4].dims,i,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},Wh=(e,t)=>{let{epsilon:n,spatial:i,format:u}=t,p=e[0].dims,l=i?Je(p[p.length-1]):1,d=u==="NHWC"&&p.length>1?l:1,o=F.size(p)/l,r=i,a=r?p.length:p,s=q("x",e[0].dataType,e[0].dims,l),c=q("scale",e[1].dataType,e[1].dims,d),f=q("bias",e[2].dataType,e[2].dims,d),h=q("inputMean",e[3].dataType,e[3].dims,d),g=q("inputVar",e[4].dataType,e[4].dims,d),_=oe("y",e[0].dataType,a,l),w=()=>{let v="";if(i)v=`let cOffset = ${p.length===1?"0u":u==="NHWC"?`outputIndices[${p.length-1}] / ${l}`:"outputIndices[1]"};`;else if(u==="NCHW")v=`
            ${_.indicesSet("outputIndices","0","0")}
            let cOffset = ${_.indicesToOffset("outputIndices")};`;else{v=`var cIndices = ${c.type.indices}(0);
                       cIndices[0] = outputIndices[${p.length-1}];`;for(let x=1;x<c.rank;x++)v+=`cIndices[${x}] = outputIndices[${x}];`;v+=`let cOffset = ${c.indicesToOffset("cIndices")};`}return v},b=v=>`
  const epsilon = ${n};
  ${v.registerUniform("outputSize","u32").declareVariables(s,c,f,h,g,_)}
  ${v.mainStart()}
  ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${_.offsetToIndices(`global_idx * ${l}`)};
    ${w()}
    let scale = ${c.getByOffset("cOffset")};
    let bias = ${f.getByOffset("cOffset")};
    let inputMean = ${h.getByOffset("cOffset")};
    let inputVar = ${g.getByOffset("cOffset")};
    let x = ${s.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${_.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${l}`,inputDependencies:r?["rank","type","type","type","type"]:void 0},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:r?[{type:12,data:o},...le(p)]:[{type:12,data:o}]})}},Hh=e=>Pe(e),Oy=(e,t)=>{let{inputs:n,outputCount:i}=e,u=Hh({...t,outputCount:i});if(Ve.webgpu.validateInputContent&&Gh(n,u),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Wh(n,u))}}),sS=Q(()=>{"use strict";me(),ge(),Kh=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Xh=e=>{let t=e[0].dims,n=e[0].dims[2],i=F.size(t)/4,u=e[0].dataType,p=q("input",u,t,4),l=q("bias",u,[n],4),d=q("residual",u,t,4),o=oe("output",u,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:r=>`
  const channels = ${n}u / 4;
  ${r.declareVariables(p,l,d,o)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${p.getByOffset("global_idx")}
      + ${l.getByOffset("global_idx % channels")} + ${d.getByOffset("global_idx")};
    ${o.setByOffset("global_idx","value")}
  }`}},Ey=e=>{Kh(e.inputs),e.compute(Xh(e.inputs))}}),jl=Q(()=>{"use strict";fe(),me(),et(),ge(),Zh=(e,t,n,i,u,p,l)=>{let d=Math.ceil(t/4),o="";typeof u=="string"?o=`${u}(a)`:o=u("a");let r=q("inputData",n,[d],4),a=oe("outputData",i,[d],4),s=[{name:"vec_size",type:"u32"}];return l&&s.push(...l),`
      ${e.registerUniforms(s).declareVariables(r,a)}

  ${p??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${r.getByOffset("global_idx")};
    ${a.setByOffset("global_idx",o)}
  }`},Ae=(e,t,n,i,u,p=e.dataType,l,d)=>{let o=[{type:12,data:Math.ceil(F.size(e.dims)/4)}];return l&&o.push(...l),{name:t,shaderCache:{hint:u,inputDependencies:["type"]},getShaderSource:r=>Zh(r,F.size(e.dims),e.dataType,p,n,i,d),getRunData:r=>({outputs:[{dims:e.dims,dataType:p}],dispatchGroup:{x:Math.ceil(F.size(r[0].dims)/64/4)},programUniforms:o})}},Ay=e=>{e.compute(Ae(e.inputs[0],"Abs","abs"))},ky=e=>{e.compute(Ae(e.inputs[0],"Acos","acos"))},Py=e=>{e.compute(Ae(e.inputs[0],"Acosh","acosh"))},Dy=e=>{e.compute(Ae(e.inputs[0],"Asin","asin"))},Cy=e=>{e.compute(Ae(e.inputs[0],"Asinh","asinh"))},Ny=e=>{e.compute(Ae(e.inputs[0],"Atan","atan"))},zy=e=>{e.compute(Ae(e.inputs[0],"Atanh","atanh"))},Ry=e=>Pe(e),By=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Ae(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},Jh=e=>{let t,n,i=e.length>=2&&e[1].data!==0,u=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,n=u?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,n=u?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Pe({min:t,max:n})},My=(e,t)=>{let n=t||Jh(e.inputs),i=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Clip",u=>`clamp(${u}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},Fy=e=>{e.compute(Ae(e.inputs[0],"Ceil","ceil"))},jy=e=>{e.compute(Ae(e.inputs[0],"Cos","cos"))},Ly=e=>{e.compute(Ae(e.inputs[0],"Cosh","cosh"))},Ji=e=>Pe(e),Uy=(e,t)=>{let n=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Ia=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Vy=e=>{let t=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,Ia(t)))},qy=e=>{e.compute(Ae(e.inputs[0],"Exp","exp"))},Gy=e=>{e.compute(Ae(e.inputs[0],"Floor","floor"))},Wy=e=>{let t=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,Ia(t)))},Hy=(e,t)=>{let n=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},Ky=e=>{e.compute(Ae(e.inputs[0],"Not",t=>`!${t}`))},Xy=e=>{e.compute(Ae(e.inputs[0],"Neg",t=>`-${t}`))},Zy=e=>{e.compute(Ae(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Jy=e=>{let t=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},Qy=e=>{e.compute(Ae(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Yy=e=>Pe(e),e0=(e,t)=>{let n=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"HardSigmoid",i=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${i} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},t0=e=>{e.compute(Ae(e.inputs[0],"Sin","sin"))},r0=e=>{e.compute(Ae(e.inputs[0],"Sinh","sinh"))},n0=e=>{e.compute(Ae(e.inputs[0],"Sqrt","sqrt"))},i0=e=>{e.compute(Ae(e.inputs[0],"Tan","tan"))},Pu=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,o0=e=>{e.compute(Ae(e.inputs[0],"Tanh",Pu))},ml=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Pu("v")};
}
`,gl=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,a0=e=>{let t=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"FastGelu",gl,ml(t),void 0,e.inputs[0].dataType))},s0=(e,t)=>{let n=ht(e.inputs[0].dataType);return e.compute(Ae(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${n}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},u0=e=>{e.compute(Ae(e.inputs[0],"Log","log"))},Qh=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Yh=e=>`quick_gelu_impl(${e})`,l0=(e,t)=>{let n=ht(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"QuickGelu",Yh,Qh(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),uS=Q(()=>{"use strict";me(),ge(),jl(),em=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},tm=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=q("input",e[0].dataType,e[0].dims,4),i=q("bias",e[0].dataType,[e[0].dims[2]],4),u=oe("output",e[0].dataType,t,4),p=F.size(t)/4,l=ot(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)}}),getShaderSource:d=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${d.declareVariables(n,i,u)}

  ${Ia(l)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(p)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${u.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},d0=e=>{em(e.inputs),e.compute(tm(e.inputs))}}),lS=Q(()=>{"use strict";fe(),me(),ge(),rm=(e,t,n,i,u,p,l,d,o,r,a,s)=>{let c,f;typeof d=="string"?c=f=(b,v)=>`${d}((${b}),(${v}))`:typeof d=="function"?c=f=d:(c=d.scalar,f=d.vector);let h=oe("outputData",a,i.length,4),g=q("aData",o,t.length,4),_=q("bData",r,n.length,4),w;if(u)if(p){let b=F.size(t)===1,v=F.size(n)===1,x=t.length>0&&t[t.length-1]%4===0,T=n.length>0&&n[n.length-1]%4===0;b||v?w=h.setByOffset("global_idx",f(b?`${g.type.value}(${g.getByOffset("0")}.x)`:g.getByOffset("global_idx"),v?`${_.type.value}(${_.getByOffset("0")}.x)`:_.getByOffset("global_idx"))):w=`
            let outputIndices = ${h.offsetToIndices("global_idx * 4u")};
            let offsetA = ${g.broadcastedIndicesToOffset("outputIndices",h)};
            let offsetB = ${_.broadcastedIndicesToOffset("outputIndices",h)};
            ${h.setByOffset("global_idx",f(l||x?g.getByOffset("offsetA / 4u"):`${g.type.value}(${g.getByOffset("offsetA / 4u")}[offsetA % 4u])`,l||T?_.getByOffset("offsetB / 4u"):`${_.type.value}(${_.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else w=h.setByOffset("global_idx",f(g.getByOffset("global_idx"),_.getByOffset("global_idx")));else{if(!p)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let b=(v,x,T="")=>{let S=`aData[indexA${x}][componentA${x}]`,O=`bData[indexB${x}][componentB${x}]`;return`
            let outputIndices${x} = ${h.offsetToIndices(`global_idx * 4u + ${x}u`)};
            let offsetA${x} = ${g.broadcastedIndicesToOffset(`outputIndices${x}`,h)};
            let offsetB${x} = ${_.broadcastedIndicesToOffset(`outputIndices${x}`,h)};
            let indexA${x} = offsetA${x} / 4u;
            let indexB${x} = offsetB${x} / 4u;
            let componentA${x} = offsetA${x} % 4u;
            let componentB${x} = offsetB${x} % 4u;
            ${v}[${x}] = ${T}(${c(S,O)});
          `};a===9?w=`
            var data = vec4<u32>(0);
            ${b("data",0,"u32")}
            ${b("data",1,"u32")}
            ${b("data",2,"u32")}
            ${b("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:w=`
            ${b("outputData[global_idx]",0)}
            ${b("outputData[global_idx]",1)}
            ${b("outputData[global_idx]",2)}
            ${b("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(g,_,h)}

        ${s??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${w}
      }`},nm=(e,t,n,i,u,p,l=n.dataType)=>{let d=n.dims.map(g=>Number(g)??1),o=i.dims.map(g=>Number(g)??1),r=!F.areEqual(d,o),a=d,s=F.size(d),c=!1,f=!1,h=[r];if(r){let g=si.calcShape(d,o,!1);if(!g)throw new Error("Can't perform binary op on the given tensors");a=g.slice(),s=F.size(a);let _=F.size(d)===1,w=F.size(o)===1,b=d.length>0&&d[d.length-1]%4===0,v=o.length>0&&o[o.length-1]%4===0;h.push(_),h.push(w),h.push(b),h.push(v);let x=1;for(let T=1;T<a.length;T++){let S=d[d.length-T],O=o[o.length-T];if(S===O)x*=S;else break}x%4===0?(f=!0,c=!0):(_||w||b||v)&&(c=!0)}else c=!0;return h.push(c),{name:e,shaderCache:{hint:t+h.map(g=>g.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:g=>rm(g,d,o,a,c,r,f,u,n.dataType,i.dataType,l,p),getRunData:()=>({outputs:[{dims:a,dataType:l}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:Math.ceil(F.size(a)/4)},...le(d,o,a)]})}},nr=(e,t,n,i,u,p)=>{e.compute(nm(t,u??"",e.inputs[0],e.inputs[1],n,i,p))},p0=e=>{nr(e,"Add",(t,n)=>`${t}+${n}`)},c0=e=>{nr(e,"Div",(t,n)=>`${t}/${n}`)},f0=e=>{nr(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},h0=e=>{nr(e,"Mul",(t,n)=>`${t}*${n}`)},m0=e=>{let t=q("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;nr(e,"Pow",{scalar:(n,i)=>`pow_custom(${n},${i})`,vector:(n,i)=>`pow_vector_custom(${n},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},g0=e=>{nr(e,"Sub",(t,n)=>`${t}-${n}`)},b0=e=>{nr(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},y0=e=>{nr(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},w0=e=>{nr(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},_0=e=>{nr(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),dS=Q(()=>{"use strict";fe(),me(),et(),ge(),im=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,i=e[n],u=i.dataType,p=i.dims.length;e.forEach((l,d)=>{if(d!==n){if(l.dataType!==u)throw new Error("input tensors should be one type");if(l.dims.length!==p)throw new Error("input tensors should have the same shape");l.dims.forEach((o,r)=>{if(r!==t&&o!==i.dims[r])throw new Error("non concat dimensions must match")})}})},om=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,am=(e,t)=>{let n=e.length,i=[];for(let u=0;u<n;++u){let p=t.setByOffset("global_idx",e[u].getByIndices("indices"));n===1?i.push(p):u===0?i.push(`if (inputIndex == ${u}u) { ${p} }`):u===n-1?i.push(`else { ${p} }`):i.push(`else if (inputIndex == ${u}) { ${p} }`)}return i.join(`
`)},sm=(e,t,n,i)=>{let u=F.size(n),p=new Array(e.length),l=new Array(e.length),d=0,o=[],r=[],a=[{type:12,data:u}];for(let g=0;g<e.length;++g)d+=e[g].dims[t],p[g]=d,r.push(e[g].dims.length),l[g]=q(`input${g}`,i,r[g]),o.push("rank"),a.push({type:12,data:p[g]});for(let g=0;g<e.length;++g)a.push(...le(e[g].dims));a.push(...le(n));let s=oe("output",i,n.length),c=s.indicesGet("indices",t),f=Array.from(Array(p.length).keys()).map(g=>`uniforms.sizeInConcatAxis${g}`).join(","),h=g=>`

  ${(()=>{g.registerUniform("outputSize","u32");for(let _=0;_<e.length;_++)g.registerUniform(`sizeInConcatAxis${_}`,"u32");return g.declareVariables(...l,s)})()}

  ${om(p.length,f)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${s.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${c});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${p.length}u>(${f});
      ${c} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${am(l,s)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:a}),getShaderSource:h}},v0=(e,t)=>{let n=e.inputs,i=n[0].dims,u=F.normalizeAxis(t.axis,i.length);im(n,u);let p=i.slice();p[u]=n.reduce((d,o)=>d+(o.dims.length>u?o.dims[u]:0),0);let l=n.filter(d=>F.size(d.dims)>0);e.compute(sm(l,u,p,n[0].dataType),{inputs:l})},x0=e=>Pe({axis:e.axis})}),_n=Q(()=>{"use strict";fe(),me(),gn=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},bn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},yn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Ll=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:i}}else if(t==="Clip"){let[n,i]=e?.activation_params||[Kb,Xb];return{activation:t,clipMax:i,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Ul=Q(()=>{"use strict";st=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},$0=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),pS=Q(()=>{"use strict";T0=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),ql=Q(()=>{"use strict";fe(),me(),ge(),_n(),Yi=(e,t,n,i,u)=>{let p=i-n;return`
      ${Array.from({length:n}).map((l,d)=>`
      if (${se(t.shape,d,t.rank)} != 1) {
        ${t.indicesSet(e,d,se(u,d+p,i))}
      } else {
        ${t.indicesSet(e,d,0)}
      }`).join("")}
`},Vl=(e,t,n,i,u=!1,p)=>{let l=e[0].dims,d=e[1].dims,o=l[l.length-2],r=d[d.length-1],a=l[l.length-1],s=Je(r),c=Je(a),f=Je(o),h=F.size(n)/s/f,g=e.length>2,_=i?i.slice(0,-2):n.slice(0,-2),w=[F.size(_),o,r],b=[{type:12,data:h},{type:12,data:o},{type:12,data:r},{type:12,data:a}];bn(t,b),b.push(...le(_,l,d)),g&&b.push(...le(e[2].dims)),b.push(...le(w));let v=x=>{let T=Bl("batch_dims",e[0].dataType,_.length),S=q("a",e[0].dataType,l.length,c),O=q("b",e[1].dataType,d.length,s),A=oe("output",e[0].dataType,w.length,s),P=ot(A.type.tensor),C=gn(t,A.type.value,P),R=[S,O],N="";if(g){let U=u?s:1;R.push(q("bias",e[2].dataType,e[2].dims.length,U)),N=`${u?`value += bias[col / ${U}];`:`value += ${A.type.value}(bias[row + i]);`}`}let G=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];yn(t,G);let k=()=>{let U=`var a_data: ${S.type.value};`;for(let W=0;W<c;W++)U+=`
              let b_data${W} = b[(b_offset + (k + ${W}) * uniforms.N + col) / ${s}];`;for(let W=0;W<f;W++){U+=`a_data = a[(a_offset + (row + ${W}) * uniforms.K + k) / ${c}];`;for(let M=0;M<c;M++)U+=`
            values[${W}] = fma(${O.type.value}(a_data${c===1?"":`[${M}]`}), b_data${M}, values[${W}]);
`}return U};return`
  ${x.registerUniforms(G).registerInternalVariables(T).declareVariables(...R,A)}
  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${s})) * ${s};
    var index1 = global_idx / (uniforms.N / ${s});
    let stride1 = uniforms.M / ${f};
    let row = (index1 % stride1) * ${f};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${T.offsetToIndices("batch")};`}

    var a_indices: ${S.type.indices};
    ${Yi("a_indices",S,S.rank-2,T.rank,"batch_indices")}
    ${S.indicesSet("a_indices",S.rank-2,0)}
    ${S.indicesSet("a_indices",S.rank-1,0)}
    let a_offset = ${S.indicesToOffset("a_indices")};

    var b_indices: ${O.type.indices};
    ${Yi("b_indices",O,O.rank-2,T.rank,"batch_indices")}
    ${O.indicesSet("b_indices",O.rank-2,0)}
    ${O.indicesSet("b_indices",O.rank-1,0)}
    let b_offset = ${O.indicesToOffset("b_indices")};
    var values: array<${A.type.value}, ${f}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${c}) {
      ${k()}
    }
    for (var i = 0u; i < ${f}u; i++) {
      var value = values[i];
      ${N}
      ${C}
      let cur_indices = ${A.type.indices}(batch, row + i, col);
      let offset = ${A.indicesToOffset("cur_indices")};
      ${A.setByOffset(`offset / ${s}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${s};${c};${f};${u}`,inputDependencies:g?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:p?p(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:b}),getShaderSource:v}}}),Gl=Q(()=>{"use strict";fe(),me(),ge(),_n(),ql(),Ul(),um=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,lm=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,bl=(e,t,n="f32",i,u=!1,p=32,l=!1,d=32)=>{let o=t[1]*e[1],r=t[0]*e[0],a=u?o:p,s=u?p:o,c=a/t[0],f=p/t[1];if(!((u&&c===4&&e[1]===4||!u&&(c===3||c===4))&&a%t[0]===0&&p%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${u} is true, innerElementSize ${c} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${c} must be 3 or 4.
  tileAWidth ${a} must be divisible by workgroupSize[0]${t[0]}. tileInner ${p} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${c}<${n}>, ${a/c}>, ${s}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${r/e[0]}>, ${p}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${c};
const tileInner = ${p};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${l?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${o};

  let num_tiles = ${l?`${Math.ceil(d/p)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${l?`i32(globalId.z) * ${d}`:"0"};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${f};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${um(u,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${f}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${c===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${lm(u,c)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Du=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,dm=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",yl=(e,t,n="f32",i,u=!1,p=32,l=!1,d=32,o=!1)=>{let r=e[1]*t[1],a=e[0]*t[0],s=u?r:p,c=u?p:r;if(!(c%t[1]===0&&s%t[0]===0&&p%t[1]===0))throw new Error(`tileAHight ${c} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${s} must be divisible by workgroupSize[0]${t[0]}, tileInner ${p} must be divisible by workgroupSize[1]${t[1]}`);let f=c/t[1],h=s/t[0],g=p/t[1],_=o?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${r};
    let globalColStart = i32(workgroupId.x) * ${a};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${c}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${s}; inputCol = inputCol + ${t[0]}) {
          ${Du(u,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${p}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${a}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${u?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${r};

let tileRowA = i32(localId.y) * ${f};
let tileColA = i32(localId.x) * ${h};
let tileRowB = i32(localId.y) * ${g};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${f}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${h}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Du(u,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${dm(u)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${s}>, ${c}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${a}>, ${p}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${p};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${l?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${l?`${Math.ceil(d/p)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${l?`i32(globalId.z) * ${d}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${_}
  }
`},pm=(e,t,n,i,u=!1)=>{let[p,l,d,o]=i,r=ot(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${p.type.indices}) -> ${st(e,r)} {
      var value = ${st(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${l.type.indices};
        ${Yi("aIndices",l,l.rank-2,p.rank,"batchIndices")}
        ${l.indicesSet("aIndices",l.rank-2,"u32(row)")}
        ${l.indicesSet("aIndices",l.rank-1,"u32(colIn)")}
        value = ${l.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${p.type.indices}) -> ${st(e,r)} {
      var value = ${st(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${d.type.indices};
        ${Yi("bIndices",d,d.rank-2,p.rank,"batchIndices")}
        ${d.indicesSet("bIndices",d.rank-2,"u32(row)")}
        ${d.indicesSet("bIndices",d.rank-1,"u32(colIn)")}
        value = ${d.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${st(e,r)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${u?"bias[colIn]":`${st(e,r)}(bias[row])`};`:""}
        ${n}
        ${o.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},ka=(e,t,n,i,u=!1,p)=>{let l=e[0].dims,d=e[1].dims,o=l.slice(0,-2),r=d.slice(0,-2),a=i?i.slice(0,-2):n.slice(0,-2),s=F.size(a),c=l[l.length-2],f=l[l.length-1],h=d[d.length-1],g=f%4===0&&h%4===0,_=c<=8?[4,1,1]:[4,4,1],w=[8,8,1],b=[Math.ceil(h/w[0]/_[0]),Math.ceil(c/w[1]/_[1]),Math.ceil(s/w[2]/_[2])],v=g?4:1,x=[...o,c,f/v],T=x.length,S=[...r,f,h/v],O=S.length,A=[s,c,h/v],P=[{type:6,data:c},{type:6,data:h},{type:6,data:f}];bn(t,P),P.push(...le(a,x,S));let C=["rank","rank"],R=e.length>2;R&&(P.push(...le(e[2].dims)),C.push("rank")),P.push(...le(A));let N=G=>{let k=a.length,U=Bl("batchDims",e[0].dataType,k,1),W=ot(e[0].dataType),M=q("a",e[0].dataType,T,v),ee=q("b",e[1].dataType,O,v),H=oe("result",e[0].dataType,A.length,v),Z=[M,ee];if(R){let ne=u?v:1;Z.push(q("bias",e[2].dataType,e[2].dims.length,ne))}let B=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];yn(t,B);let K=ot(H.type.tensor),re=gn(t,H.type.value,K),z=pm(v,R,re,[U,M,ee,H],u);return`
  ${G.registerUniforms(B).registerInternalVariables(U).declareVariables(...Z,H)}
  ${z}
  ${g?bl(_,w,W,U):yl(_,w,W,U)}
                   `};return{name:"MatMul",shaderCache:{hint:`${_};${t.activation};${g};${u}`,inputDependencies:C},getRunData:()=>({outputs:[{dims:p?p(n):n,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:P}),getShaderSource:N}}}),cS=Q(()=>{"use strict";fe(),Or(),ge(),_n(),Ul(),pS(),Gl(),cm=(e,t,n,i,u=!1,p,l=4,d=4,o=4,r="f32")=>{let a=P=>{switch(P){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${r}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},s=P=>{switch(P){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},c=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,f=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,h=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",g=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",_=e?"row":"col",w=e?"col":"row",b=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${_} / outWidth;
    let outCol = ${_} % outWidth;

    let WRow = ${w} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${w} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${w} % inChannels;
    var resData = ${st(l,r)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${h} && xCol >= 0 && xCol < ${g}) {
      ${c}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${a(l)}
    }
    return resData;`,v=e?t&&i?`
    let col = colIn * ${l};
    ${b}`:`
    let col = colIn * ${l};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${b}
    }
    return ${st(l,r)}(0.0);`:i&&n?`
    let col = colIn * ${l};
    ${b}`:`
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${b}
    }
    return ${st(l,r)}(0.0);`,x=e?i&&n?s(d):`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${s(d)}
    }
    return ${st(d,r)}(0.0);`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${s(d)}
    }
    return ${st(d,r)}(0.0);`,T=st(o,r),S=st(e?l:d,r),O=st(e?d:l,r),A=gn(p,T,r);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${S} {
      ${e?v:x}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${O} {
      ${e?x:v}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${T}) {
      let col = colIn * ${o};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${f}
      ${$0(u)}
      ${A}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},I0=(e,t,n,i,u,p,l,d,o)=>{let r=t.format==="NHWC",a=r?e[0].dims[3]:e[0].dims[1],s=n[0],c=r?n[2]:n[3],f=r?n[1]:n[2],h=r?n[3]:n[1],g=r&&(a%4===0||a%3===0)&&h%4===0,_=r?h:c*f,w=r?c*f:h,b=[8,8,1],v=i<=8?[4,1,1]:[4,4,1],x=[Math.ceil(_/b[0]/v[0]),Math.ceil(w/b[1]/v[1]),Math.ceil(s/b[2]/v[2])];ve("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${x}`);let T=g?r&&a%4!==0?3:4:1,S=b[1]*v[1],O=b[0]*v[0],A=Math.max(b[0]*T,b[1]),P=i%S===0,C=u%O===0,R=p%A===0,N=g?[T,4,4]:[1,1,1],G=[{type:6,data:i},{type:6,data:u},{type:6,data:p},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];bn(t,G),G.push(...le(e[0].dims,e[1].dims));let k=["rank","rank"];l&&(G.push(...le(e[2].dims)),k.push("rank")),G.push(...le(n));let U=W=>{let M=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];yn(t,M);let ee=g?4:1,H=ot(e[0].dataType),Z=`
      fn setOutputAtIndex(flatIndex : i32, value : ${g?`vec4<${H}>`:H}) {
        result[flatIndex] = ${g?`vec4<${H}>`:H}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${g?`vec4<${H}>`:H}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${g?"/ 4":""}, value);
      }`,B=q("x",e[0].dataType,e[0].dims.length,T===3?1:T),K=q("w",e[1].dataType,e[1].dims.length,ee),re=[B,K],z=oe("result",e[0].dataType,n.length,ee);if(l){let ne=q("bias",e[2].dataType,e[2].dims.length,ee);re.push(ne),Z+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${g?`vec4<${H}>`:H} {
          return bias[coords.${r?"w":"y"}${g?"/ 4":""}];
        }`}return`
        ${T0("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${W.registerUniforms(M).declareVariables(...re,z)}
        ${Z}
        ${cm(r,P,C,R,l,t,N[0],N[1],N[2],H)}
        ${g?bl(v,b,H,void 0,!r,A):yl(v,b,H,void 0,!r,A,!1,void 0,d)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${T};${g};${P};${C};${R};${S};${O};${A}`,inputDependencies:k},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:G}),getShaderSource:U}}}),fS=Q(()=>{"use strict";fe(),Or(),me(),ge(),_n(),Ul(),fm=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},Cu=e=>typeof e=="number"?[e,e,e]:e,Vi=(e,t)=>t<=1?e:e+(e-1)*(t-1),hm=(e,t,n,i=1)=>{let u=Vi(t,i);return Math.floor((e[0]*(n-1)-n+u)/2)},Nu=(e,t,n,i,u)=>{u==null&&(u=hm(e,t[0],i[0]));let p=[0,0,0,n];for(let l=0;l<3;l++)e[l]+2*u>=t[l]&&(p[l]=Math.trunc((e[l]-t[l]+2*u)/i[l]+1));return p},mm=(e,t,n,i,u,p,l,d,o,r)=>{let a,s,c,f;if(e==="VALID"&&(e=0),typeof e=="number"){a={top:e,bottom:e,left:e,right:e,front:e,back:e};let h=Nu([t,n,i,1],[d,o,r],1,[u,p,l],e);s=h[0],c=h[1],f=h[2]}else if(Array.isArray(e)){if(!e.every((g,_,w)=>g===w[0]))throw Error(`Unsupported padding parameter: ${e}`);a={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let h=Nu([t,n,i,1],[d,o,r],1,[u,p,l],e[0]);s=h[0],c=h[1],f=h[2]}else if(e==="SAME_UPPER"){s=Math.ceil(t/u),c=Math.ceil(n/p),f=Math.ceil(i/l);let h=(s-1)*u+d-t,g=(c-1)*p+o-n,_=(f-1)*l+r-i,w=Math.floor(h/2),b=h-w,v=Math.floor(g/2),x=g-v,T=Math.floor(_/2),S=_-T;a={top:v,bottom:x,left:T,right:S,front:w,back:b}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:a,outDepth:s,outHeight:c,outWidth:f}},S0=(e,t,n,i,u,p=!1,l="channelsLast")=>{let d,o,r,a,s;if(l==="channelsLast")[d,o,r,a,s]=e;else if(l==="channelsFirst")[d,s,o,r,a]=e;else throw new Error(`Unknown dataFormat ${l}`);let[c,,f,h,g]=t,[_,w,b]=Cu(n),[v,x,T]=Cu(i),S=Vi(f,v),O=Vi(h,x),A=Vi(g,T),{padInfo:P,outDepth:C,outHeight:R,outWidth:N}=mm(u,o,r,a,_,w,b,S,O,A),G=p?c*s:c,k=[0,0,0,0,0];return l==="channelsFirst"?k=[d,G,C,R,N]:l==="channelsLast"&&(k=[d,C,R,N,G]),{batchSize:d,dataFormat:l,inDepth:o,inHeight:r,inWidth:a,inChannels:s,outDepth:C,outHeight:R,outWidth:N,outChannels:G,padInfo:P,strideDepth:_,strideHeight:w,strideWidth:b,filterDepth:f,filterHeight:h,filterWidth:g,effectiveFilterDepth:S,effectiveFilterHeight:O,effectiveFilterWidth:A,dilationDepth:v,dilationHeight:x,dilationWidth:T,inShape:e,outShape:k,filterShape:t}},O0=(e,t,n,i,u,p)=>{let l=p==="channelsLast",d=l?e[0].dims[3]:e[0].dims[1],o=!1,r=[64,1,1],a={x:n.map((b,v)=>v)},s=[Math.ceil(fm(a.x.map(b=>n[b]))/r[0]),1,1];ve("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${s}`);let c=o?l&&d%4!==0?3:4:1,f=F.size(n),h=[{type:12,data:f},{type:12,data:i},{type:12,data:u},{type:12,data:t.strides},{type:12,data:t.dilations}];bn(t,h),h.push(...le(e[0].dims,e[1].dims));let g=["rank","rank"],_=e.length===3;_&&(h.push(...le(e[2].dims)),g.push("rank")),h.push(...le(n));let w=b=>{let v=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:u.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];yn(t,v);let x=o?4:1,T=ot(e[0].dataType),S=q("x",e[0].dataType,e[0].dims.length,c===3?1:c),O=q("W",e[1].dataType,e[1].dims.length,x),A=[S,O],P=oe("result",e[0].dataType,n.length,x),C="";if(_){let G=q("bias",e[2].dataType,e[2].dims.length,x);A.push(G),C+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${o?`vec4<${T}>`:T} {
          return bias[${l?se("coords",4,5):se("coords",1,5)}${o?"/ 4":""}];
        }`}let R=st(c,T),N=gn(t,R,T);return`
            ${C}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${O.getByIndices("aIndices")};
            }
          ${b.registerUniforms(v).declareVariables(...A,P)}
          ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${P.offsetToIndices("global_idx")};
              let batch = ${se("coords",0,S.rank)};
              let d2 = ${l?se("coords",S.rank-1,S.rank):se("coords",1,S.rank)};
              let xFRCCorner = vec3<u32>(${l?se("coords",1,S.rank):se("coords",2,S.rank)},
              ${l?se("coords",2,S.rank):se("coords",3,S.rank)},
              ${l?se("coords",3,S.rank):se("coords",4,S.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${l?se("uniforms.x_shape",1,S.rank):se("uniforms.x_shape",2,S.rank)};
              let xShapeZ = ${l?se("uniforms.x_shape",2,S.rank):se("uniforms.x_shape",3,S.rank)};
              let xShapeW = ${l?se("uniforms.x_shape",3,S.rank):se("uniforms.x_shape",4,S.rank)};
              let xShapeU = ${l?se("uniforms.x_shape",4,S.rank):se("uniforms.x_shape",1,S.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${l?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${l?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${l?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${l?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${_?"value = value + getBiasByOutputCoords(coords)":""};
              ${N}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${l};${c};${_}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:h}),getShaderSource:w}}}),hS=Q(()=>{"use strict";fe(),me(),ge(),_n(),E0=(e,t,n,i)=>{let u=e.length>2,p=u?"value += b[output_channel];":"",l=e[0].dims,d=e[1].dims,o=t.format==="NHWC",r=o?n[3]:n[1],a=r/t.group,s=o&&a>=4?Je(r):1,c=F.size(n)/s,f=[{type:12,data:c},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:a}];bn(t,f),f.push(...le(l,[d[0],d[1],d[2],d[3]/s]));let h=u?["rank","rank","rank"]:["rank","rank"];f.push(...le([n[0],n[1],n[2],n[3]/s]));let g=_=>{let w=oe("output",e[0].dataType,n.length,s),b=ot(w.type.tensor),v=gn(t,w.type.value,b),x=q("x",e[0].dataType,l.length),T=q("w",e[1].dataType,d.length,s),S=[x,T];u&&S.push(q("b",e[2].dataType,e[2].dims,s));let O=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];yn(t,O);let A=o?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${x.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${T.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${x.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${T.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${_.registerUniforms(O).declareVariables(...S,w)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${w.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${o?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${o?1:2}], outputIndices[${o?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${s} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${o?2:1}];

    var value: ${w.type.value} = ${w.type.value}(0);
    ${A}
    ${p}
    ${v}
    ${w.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${s}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:i?i(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:g}},A0=(e,t,n,i)=>{let u=e.length>2,p=Je(n[3]),l=Je(n[2]),d=F.size(n)/p/l,o=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/p],r=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/p],a=[n[0],n[1],n[2],n[3]/p],s=[{type:12,data:d},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];bn(t,s),s.push(...le(o,r,a));let c=(l-1)*t.strides[1]+r[1],f=h=>{let g=oe("output",e[0].dataType,a.length,p),_=ot(g.type.tensor),w=gn(t,g.type.value,_),b=q("x",e[0].dataType,o.length,p),v=q("w",e[1].dataType,r.length,p),x=[b,v];u&&x.push(q("b",e[2].dataType,e[2].dims,p));let T=u?"value += b[output_channel];":"",S=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return yn(t,S),`
  ${h.registerUniforms(S).declareVariables(...x,g)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${l}u;
    let col = (index1 % width1) * ${l}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${b.type.value}, ${c}>;
    var values: array<${g.type.value}, ${l}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${r[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${c}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${b.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${b.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${r[1]}; w_width++) {
          let w_val = ${v.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${l}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${l}u; i++) {
      var value = values[i];
      ${T}
      ${w}
      ${g.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${p};${l};${c};${r[0]};${r[1]}`,inputDependencies:u?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:s}),getShaderSource:f}}}),mS=Q(()=>{"use strict";me(),cS(),fS(),Gl(),hS(),_n(),ql(),Lr(),gm=(e,t,n,i,u,p)=>{let l=e[0],d=e.slice(p?1:2,p?3:4),o=d.length,r=t[0],a=t.slice(2).map((c,f)=>c+(c-1)*(n[f]-1)),s=d.map((c,f)=>c+i[f]+i[f+o]).map((c,f)=>Math.floor((c-a[f]+u[f])/u[f]));return s.splice(0,0,l),s.splice(p?3:1,0,r),s},ya=[2,3,1,0],bm=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(n!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},wa=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let p=2;p<t[1].dims.length;++p)n[p-2]===0&&(n[p-2]=t[1].dims[p]);let i=e.pads.slice();Ea.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,i,e.format==="NHWC",e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:i}),u},wl=e=>{let t=Ll(e),n=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],u=e.dilations,p=e.group,l=e.kernel_shape,d=e.pads,o=e.strides,r=e.w_is_const();return{autoPad:i,format:n,dilations:u,group:p,kernelShape:l,pads:d,strides:o,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},zu=(e,t,n,i)=>{let u=n.format==="NHWC",p=gm(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,u);if(n.group!==1){let S=[t[0]];if(u){let O=e.kernelCustomData.wT??e.compute(Ot(t[1],ya),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=O),S.push(O)}else S.push(t[1]);t.length===3&&S.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&u&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(A0(S,n,p,i),{inputs:S}):e.compute(E0(S,n,p,i),{inputs:S});return}let l=t.length===3,d=t[0].dims[u?1:2],o=t[0].dims[u?2:3],r=t[0].dims[u?3:1],a=t[1].dims[2],s=t[1].dims[3],c=p[u?1:2],f=p[u?2:3],h=p[u?3:1],g=u&&a===d&&s===o&&n.pads[0]===0&&n.pads[1]===0;if(g||a===1&&s===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let S=p[0],O,A,P,C=[];if(u){let G=e.kernelCustomData.wT??e.compute(Ot(t[1],ya),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=G),g){let k=d*o*r;O=t[0].reshape([1,S,k]),A=G.reshape([1,k,h]),P=[1,S,h]}else O=t[0].reshape([S,d*o,r]),A=G.reshape([1,r,h]),P=[S,c*f,h];C.push(O),C.push(A)}else O=t[0].reshape([S,r,d*o]),A=t[1].reshape([1,h,r]),P=[S,h,c*f],C.push(A),C.push(O);l&&C.push(t[2]);let R=P[2],N=C[0].dims[C[0].dims.length-1];R<8&&N<8?e.compute(Vl(C,n,p,P,u,i),{inputs:C}):e.compute(ka(C,n,p,P,u,i),{inputs:C});return}let _=!0,w=e.kernelCustomData.wT??e.compute(Ot(t[1],ya),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=w);let b=[t[0],w];l&&b.push(t[2]);let v=u?c*f:h,x=u?h:c*f,T=a*s*r;e.compute(I0(b,n,p,v,x,T,l,_,i),{inputs:b})},ym=(e,t)=>{let n=t.format==="NHWC",i=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let u=[0,t.pads[0],0,t.pads[1]],p=[1].concat(t.strides),l=[1].concat(t.dilations),d=[1].concat(t.kernelShape),o=wa({...t,pads:u,strides:p,dilations:l,kernelShape:d},i);zu(e,i,o,r=>n?[r[0],r[2],r[3]]:[r[0],r[1],r[3]])},wm=(e,t,n)=>{let i=n.format==="NHWC"?"channelsLast":"channelsFirst",u=wa(n,t),p=n.autoPad==="NOTSET"?n.pads:n.autoPad,l=S0(t[0].dims,t[1].dims,n.strides,n.dilations,p,!1,i);e.compute(O0(t,u,l.outShape,[l.filterDepth,l.filterHeight,l.filterWidth],[l.padInfo.front,l.padInfo.top,l.padInfo.left],i))},_l=(e,t)=>{if(bm(e.inputs,t),e.inputs[0].dims.length===3)ym(e,t);else if(e.inputs[0].dims.length===5)wm(e,e.inputs,t);else{let n=wa(t,e.inputs);zu(e,e.inputs,n)}}}),gS=Q(()=>{"use strict";fe(),Or(),me(),ge(),k0=(e,t,n)=>{let i=e.length>2,u=t.outputShape,p=t.format==="NHWC",l=t.group,d=e[1].dims,o=d[2]/l,r=d[3],a=p?Je(o):1,s=p&&r===1&&o>=4,c=s?Math.floor(o/4)*4:Math.floor(o/a)*a,f=o-c,h=p?Je(r):1,g=p?r===1?a:h:1,_=F.size(u)/h,w=[Math.ceil(_/64),1,1];ve("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let b=["rank","rank"],v=[t.strides[0],t.strides[1]],x=[t.kernelShape[p?1:2],t.kernelShape[p?2:3]],T=[t.dilations[0],t.dilations[1]],S=[x[0]+(t.dilations[0]<=1?0:(t.kernelShape[p?1:2]-1)*(t.dilations[0]-1)),x[1]+(t.dilations[1]<=1?0:(t.kernelShape[p?2:3]-1)*(t.dilations[1]-1))],O=[S[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),S[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],A=[{type:12,data:_},{type:12,data:v},{type:12,data:x},{type:12,data:T},{type:12,data:S},{type:6,data:O},{type:12,data:c},{type:12,data:o},{type:12,data:r},...le(e[0].dims,e[1].dims)];i&&(A.push(...le(e[2].dims)),b.push("rank")),A.push(...le(u));let P=C=>{let R=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:v.length},{name:"filter_dims",type:"u32",length:x.length},{name:"dilations",type:"u32",length:x.length},{name:"effective_filter_dims",type:"u32",length:S.length},{name:"pads",type:"i32",length:O.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],N=ot(e[0].dataType),G=p?1:2,k=p?2:3,U=p?3:1,W=q("W",e[1].dataType,e[1].dims.length,g),M=q("Dy",e[0].dataType,e[0].dims.length,a),ee=[M,W];i&&ee.push(q("bias",e[2].dataType,[u[U]].length,h));let H=oe("result",e[0].dataType,u.length,h),Z=()=>{let re="";if(s)a===4?re+=`
        let xValue = ${M.getByOffset("x_offset")};
        let wValue = ${W.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:a===2?re+=`
          dotProd = dotProd + dot(vec4<${N}>(${M.getByOffset("x_offset")}, ${M.getByOffset("x_offset + 1u")}), vec4<${N}>(${W.getByOffset("w_offset")}, ${W.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:a===1&&(re+=`
          dotProd = dotProd + dot(vec4<${N}>(${M.getByOffset("x_offset")}, ${M.getByOffset("x_offset + 1u")}, ${M.getByOffset("x_offset + 2u")}, ${M.getByOffset("x_offset + 3u")}), vec4<${N}>(${W.getByOffset("w_offset")}, ${W.getByOffset("w_offset + 1u")}, ${W.getByOffset("w_offset + 2u")}, ${W.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(re+=`
                  let xValue = ${p?M.getByOffset(`${M.indicesToOffset(`${M.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${a}`):M.get("batch","inputChannel","idyR","idyC")};
        `,a===1)re+=`
          let w_offset = ${W.indicesToOffset(`${W.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${W.getByOffset(`w_offset / ${g}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let z=0;z<a;z++)re+=`
            let wValue${z} = ${W.getByOffset(`${W.indicesToOffset(`${W.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${z}, wOutChannel)`)} / ${g}`)};
            dotProd = dotProd + xValue[${z}] * wValue${z};`;return re},B=()=>{if(f===0)return"";if(!s)throw new Error(`packInputAs4 ${s} is not true.`);let re="";if(a===1){re+="dotProd = dotProd";for(let z=0;z<f;z++)re+=`
            + ${M.getByOffset(`x_offset + ${z}`)} * ${W.getByOffset(`w_offset + ${z}`)}`;re+=";"}else if(a===2){if(f!==2)throw new Error(`Invalid inputChannelsRemainder ${f}.`);re+=`
          let xValue = ${M.getByOffset("x_offset")};
          let wValue = ${W.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return re},K=`
            let outputIndices = ${H.offsetToIndices(`global_idx * ${h}`)};
            let batch = ${H.indicesGet("outputIndices",0)};
            let d1 = ${H.indicesGet("outputIndices",U)};
            let r = ${H.indicesGet("outputIndices",G)};
            let c = ${H.indicesGet("outputIndices",k)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${H.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${N}(dyRCorner) + ${N}(wR)) / ${N}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${N}(uniforms.Dy_shape[${G}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${N}(dyCCorner) + ${N}(wC)) / ${N}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${N}(uniforms.Dy_shape[${k}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${s?`
                var x_offset = ${M.indicesToOffset(`${M.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${a};
                var w_offset = ${W.indicesToOffset(`${W.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${g};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${s?4:a}) {
                  ${Z()}
                  inputChannel = inputChannel + ${s?4:a};
                }
                ${B()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${h}]`:""};
            ${H.setByOffset("global_idx","value")};
          `;return`
    ${C.registerUniforms(R).declareVariables(...ee,H)}
      ${C.mainStart()}
      ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${K}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${a}${g}${h}${s}${f}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:n?n(u):u,dataType:e[0].dataType}],programUniforms:A}),getShaderSource:P}}}),bS=Q(()=>{"use strict";gS(),_n(),Lr(),_m=(e,t,n,i,u,p)=>(e-1)*t+n+(i-1)*u+1-p,vm=(e,t,n,i,u)=>{let p=Math.floor(e/2);t==="SAME_UPPER"?(n[i]=p,n[u]=e-p):t==="SAME_LOWER"&&(n[i]=e-p,n[u]=p)},xm=(e,t,n,i,u,p,l,d,o,r)=>{let a=e.length-2,s=r.length===0;o.length<a&&o.push(...Array(a-o.length).fill(0));let c=e[0],f=t[d?3:1]*u;for(let h=0,g=e.length-a-(d?1:0);h<a;++h,++g){let _=e[g],w=s?_*l[h]:r[h],b=_m(_,l[h],p[h],t[g],n[h],w);vm(b,i,p,h,h+a),s&&r.push(l[h]*(_-1)+o[h]+(t[g]-1)*n[h]+1-p[h]-p[h+a])}r.splice(0,0,c),r.splice(d?3:1,0,f)},Ru=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((s,c)=>s*c,1)===0){n.length=0;for(let s=2;s<t[1].dims.length;++s)n.push(t[1].dims[s])}let i=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(i?3:1,0,t[1].dims[1]);let u=e.pads.slice(),p=e.outputShape.slice(),l=e.outputPadding.slice(),d=t[0].dims,o=e.dilations.slice();if(o.reduce((s,c)=>s+c,0)===0){let s=t[0].dims.length-2;o=new Array(s).fill(1)}let r=e.strides.slice();if(r.reduce((s,c)=>s+c,0)===0){let s=t[0].dims.length-2;r=new Array(s).fill(1)}xm(d,n,o,e.autoPad,e.group,u,r,i,l,p);let a=Object.assign({},e);return Object.assign(a,{kernelShape:n,pads:u,outputPadding:l,outputShape:p,dilations:o,strides:r}),a},P0=e=>{let t=Ll(e),n=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],u=e.dilations,p=e.group,l=e.kernelShape,d=e.pads,o=e.strides,r=e.wIsConst(),a=e.outputPadding,s=e.outputShape;return{autoPad:i,format:n,dilations:u,group:p,kernelShape:l,outputPadding:a,outputShape:s,pads:d,strides:o,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},$m=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(n!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let p=e[0].dims.length-2;if(t.dilations.reduce((l,d)=>l+d,0)>0&&t.dilations.length!==p)throw new Error(`dilations should be ${p}D`);if(t.strides.reduce((l,d)=>l+d,0)>0&&t.strides.length!==p)throw new Error(`strides should be ${p}D`);if(t.pads.reduce((l,d)=>l+d,0)>0&&t.pads.length!==p*2)throw new Error(`pads should be ${p*2}D`);if(t.outputPadding.length!==p&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${p}D`);if(t.kernelShape.reduce((l,d)=>l+d,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Bu=(e,t,n,i)=>{let u=e.kernelCustomData.wT??e.compute(Ot(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=u);let p=[t[0],u];t.length===3&&p.push(t[2]),e.compute(k0(p,n,i),{inputs:p})},Tm=(e,t)=>{let n=t.format==="NHWC",i=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let u=t.kernelShape;(u.length===0||u[0]===0)&&(u=[e.inputs[1].dims[2]]);let p=t.dilations;(p.length===0||p[0]===0)&&(p=[1]);let l=t.strides;(l.length===0||l[0]===0)&&(l=[1]);let d=t.pads;d.length===0&&(d=[0,0]),d=[0,d[0],0,d[1]],l=[1].concat(l),p=[1].concat(p),u=[1].concat(u);let o=t.outputPadding;o=[0].concat(o);let r=Ru({...t,pads:d,strides:l,dilations:p,kernelShape:u,outputPadding:o},i);Bu(e,i,r,a=>n?[a[0],a[2],a[3]]:[a[0],a[1],a[3]])},D0=(e,t)=>{if($m(e.inputs,t),e.inputs[0].dims.length===3)Tm(e,t);else{let n=Ru(t,e.inputs);Bu(e,e.inputs,n)}}}),yS=Q(()=>{"use strict";fe(),me(),et(),ge(),Im=(e,t,n,i)=>{let u=F.size(t),p=t.length,l=q("input",e,p),d=oe("output",e,p),o=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),r=F.normalizeAxis(o,p),a=s=>{let c=` i32(${l.indicesGet("inputIndices","uniforms.axis")}) `,f=se("uniforms.input_shape","uniforms.axis",p),h=i.reverse?c+(i.exclusive?" + 1":""):"0",g=i.reverse?f:c+(i.exclusive?"":" + 1");return`
                ${s.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(l,d)}
                ${s.mainStart()}
                  ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${d.offsetToIndices("global_idx")};
                  var sum = ${d.type.value}(0);
                  let first : i32 = ${h};
                  let last : i32 = ${g};
                  for (var i : i32 = first; i < last; i++) {
                    ${l.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${l.getByIndices("inputIndices")};
                  }
                  ${d.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},{type:12,data:r},...le(t,t)]}),getShaderSource:a}},C0=(e,t)=>{let n=e.inputs[0].dims,i=e.inputs[0].dataType,u=e.inputs[1];e.compute(Im(i,n,u,t),{inputs:[0]})},N0=e=>{let t=e.exclusive===1,n=e.reverse===1;return Pe({exclusive:t,reverse:n})}}),wS=Q(()=>{"use strict";fe(),me(),et(),ge(),Sm=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Om=(e,t,n,i)=>{let u=[];u.push(`fn perm(i: ${i.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let p=0;p<t;++p)u.push(n.indicesSet("a",e[p],`i[${p}]`));return u.push("return a;}"),u.join(`
`)},Em=(e,t)=>{let n,i,u,p,l,d,o=t.format==="NHWC",r=t.blocksize,a=t.mode==="DCR";o?([n,i,u,p]=e.dims,l=a?[n,i,u,r,r,p/r**2]:[n,i,u,p/r**2,r,r],d=a?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,i,u,p]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],l=a?[n,r,r,p/r**2,i,u]:[n,p/r**2,r,r,i,u],d=a?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let s=e.reshape(l),c=s.dims.length,f=e.dataType,h=q("a",f,c),g=oe("output",f,c),_=w=>`
  ${w.registerUniform("output_size","u32").declareVariables(h,g)}

  ${Om(d,c,h,g)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${g.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${g.setByOffset("global_idx",h.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:w=>{let b=o?[n,i*r,u*r,p/r**2]:[n,p/r**2,i*r,u*r],v=F.size(b),x=s.dims,T=F.sortBasedOnPerm(x,d);return{outputs:[{dims:b,dataType:w[0].dataType}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:[{type:12,data:v},...le(x,T)]}},getShaderSource:_}},z0=(e,t)=>{Sm(e.inputs),e.compute(Em(e.inputs[0],t))},R0=e=>Pe({blocksize:e.blocksize,mode:e.mode,format:e.format})}),_S=Q(()=>{"use strict";fe(),me(),et(),ge(),_a="[a-zA-Z]|\\.\\.\\.",qi="("+_a+")+",Mu="^"+qi+"$",Am="("+qi+",)*"+qi,km="^"+Am+"$",Pm=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},Dm=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,i]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(km)))throw new Error("Invalid LHS term");if(n.split(",").forEach((u,p)=>{let l=e[p].dims.slice();if(!u.match(RegExp(Mu)))throw new Error("Invalid LHS term");let d=this.processTerm(u,!0,l,p);this.lhs.push(d)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([u,p])=>p.count===1||u==="...").map(([u])=>u).join("");else if(!i.match(RegExp(qi)))throw new Error("Invalid RHS");i.match(RegExp(_a,"g"))?.forEach(u=>{if(u==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let p=this.symbolToInfo.get(u);if(p===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(p.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,n){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(n)}else i={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,i)}processTerm(e,t,n,i=-1){let u=n.length,p=!1,l=[],d=0;if(!e.match(RegExp(Mu))&&!t&&e!=="")throw new Error("Invalid LHS term");let o=e.match(RegExp(_a,"g")),r=new Pm(i);return o?.forEach((a,s)=>{if(a==="..."){if(p)throw new Error("Only one ellipsis is allowed per input term");p=!0;let c=u-o.length+1;if(c<0)throw new Error("Ellipsis out of bounds");if(l=n.slice(d,d+c),this.hasEllipsis){if(this.ellipsisDims.length!==l.length||this.ellipsisDims.toString()!==l.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=l;else throw new Error("Ellipsis must be specified in the LHS");for(let f=0;f<l.length;f++){let h=String.fromCharCode(48+f);r.addSymbol(h,s+f),this.addSymbol(h,n[d++],i)}}else r.addSymbol(a,s+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(a,n[d++],i)}),r}},Fu=e=>e+"_max",Cm=(e,t,n,i)=>{let u=e.map(r=>r.length).map((r,a)=>q(`input${a}`,t,r)),p=F.size(i),l=oe("output",t,i.length),d=[...n.symbolToInfo.keys()].filter(r=>!n.rhs.symbolToIndices.has(r)),o=r=>{let a=[],s="var prod = 1.0;",c="var sum = 0.0;",f="sum += prod;",h=[],g=[],_=[],w=[],b=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((x,T)=>{if(n.rhs.symbolToIndices.has(T)){let S=n.rhs.symbolToIndices.get(T)?.[0];S!==void 0&&n.lhs.forEach((O,A)=>{if(x.inputIndices.includes(A)){let P=O.symbolToIndices.get(T);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(C=>{a.push(`${u[A].indicesSet(`input${A}Indices`,C,l.indicesGet("outputIndices",S))}`)})}})}else n.lhs.forEach((S,O)=>{if(x.inputIndices.includes(O)){let A=S.symbolToIndices.get(T);if(A===void 0)throw new Error("Invalid symbol error");A.forEach(P=>{h.push(`${u[O].indicesSet(`input${O}Indices`,P,`${T}`)}`)}),w.push(`prod *= ${u[O].getByIndices(`input${O}Indices`)};`)}}),g.push(`for(var ${T}: u32 = 0; ${T} < uniforms.${Fu(T)}; ${T}++) {`),_.push("}")});let v=b?[...a,`let sum = ${u.map((x,T)=>x.getByIndices(`input${T}Indices`)).join(" * ")};`]:[...a,c,...g,...h,s,...w,f,..._];return`
            ${r.registerUniforms(d.map(x=>({name:`${Fu(x)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...u,l)}

            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${l.offsetToIndices("global_idx")};
            ${u.map((x,T)=>`var input${T}Indices: ${u[T].type.indices};`).join(`
`)}
            ${v.join(`
`)};
            ${l.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let r=d.filter(s=>n.symbolToInfo.has(s)).map(s=>({type:12,data:n.symbolToInfo.get(s)?.dimValue||0}));r.push({type:12,data:p});let a=e.map((s,c)=>[...le(s)]).reduce((s,c)=>s.concat(c),r);return a.push(...le(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:a}},getShaderSource:o}},B0=(e,t)=>{let n=new Dm(e.inputs,t.equation),i=n.outputDims,u=e.inputs.map((p,l)=>p.dims);e.compute(Cm(u,e.inputs[0].dataType,n,i))},M0=e=>{let t=e.equation.replace(/\s+/g,"");return Pe({equation:t})}}),vS=Q(()=>{"use strict";fe(),me(),ge(),Nm=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),i=n.length<t.length?0:n.length-t.length,u=t.length<n.length?0:t.length-n.length;for(;i<n.length&&u<t.length;++i,++u)if(n[i]!==t[u]&&n[i]!==1&&t[u]!==1)throw new Error("Expand requires shape to be broadcastable to input")},ju=(e,t)=>{let n=e.length-t.length,i=[];for(let u=0;u<n;++u)i.push(e[u]);for(let u=0;u<t.length;++u)i.push(t[u]===1?e[u+n]:t[u]);return i},zm=(e,t)=>e.length>t.length?ju(e,t):ju(t,e),Rm=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),i=zm(t,n),u=e[0].dataType,p=u===9||F.size(t)===1,l=u===9||t.length>0&&t[t.length-1]%4===0?4:1,d=p||i.length>0&&i[i.length-1]%4===0?4:1,o=Math.ceil(F.size(i)/d),r=s=>{let c=q("input",u,t.length,l),f=oe("output",u,i.length,d),h;if(u===9){let g=(_,w,b="")=>`
          let outputIndices${w} = ${f.offsetToIndices(`outputOffset + ${w}u`)};
          let offset${w} = ${c.broadcastedIndicesToOffset(`outputIndices${w}`,f)};
          let index${w} = offset${w} / 4u;
          let component${w} = offset${w} % 4u;
          ${_}[${w}] = ${b}(${c.getByOffset(`index${w}`)}[component${w}]);
        `;h=`
        let outputOffset = global_idx * ${d};
        var data = vec4<u32>(0);
        ${g("data",0,"u32")}
        ${g("data",1,"u32")}
        ${g("data",2,"u32")}
        ${g("data",3,"u32")}
        ${f.setByOffset("global_idx","data")}
      }`}else h=`
        let outputIndices = ${f.offsetToIndices(`global_idx * ${d}`)};
        let inputOffset = ${c.broadcastedIndicesToOffset("outputIndices",f)};
        let data = ${f.type.value}(${c.getByOffset(`inputOffset / ${l}`)});
        ${f.setByOffset("global_idx","data")}
      }`;return`
    ${s.registerUniform("vec_size","u32").declareVariables(c,f)}
    ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${h}`},a=[{type:12,data:o},...le(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${l}${d}`,inputDependencies:["rank"]},getShaderSource:r,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:a})}},F0=e=>{Nm(e.inputs),e.compute(Rm(e.inputs),{inputs:[0]})}}),xS=Q(()=>{"use strict";fe(),me(),ge(),jl(),Bm=e=>{let t=e[0].dataType,n=F.size(e[0].dims),i=F.size(e[1].dims),u=i%4===0,p=l=>{let d=q("x",t,[1],4),o=q("bias",t,[1],4),r=oe("y",t,[1],4),a=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],s=f=>`
      let bias${f}_offset: u32 = (global_idx * 4 + ${f}) % uniforms.bias_size;
      let bias${f} = ${o.getByOffset(`bias${f}_offset / 4`)}[bias${f}_offset % 4];`,c=u?`
      let bias = ${o.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${d.type.value}(bias0, bias1, bias2, bias3);`;return`${l.registerUniforms(a).declareVariables(d,o,r)}

    ${ml(ht(t))}

    ${l.mainStart(ui)}
      ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${d.getByOffset("global_idx")};
      ${c}
      let x_in = x + bias;
      ${r.setByOffset("global_idx",gl("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${u}`,inputDependencies:["type","type"]},getShaderSource:p,getRunData:l=>({outputs:[{dims:l[0].dims,dataType:l[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(n/ui/4)}})}},j0=e=>{e.inputs.length<2||F.size(e.inputs[1].dims)===0?a0(e):e.compute(Bm(e.inputs))}}),$S=Q(()=>{"use strict";fe(),me(),et(),ge(),Mm=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Fm=(e,t)=>{let n=e[0].dims,i=e[1].dims,u=n.length,p=F.normalizeAxis(t.axis,u),l=n.slice(0);l.splice(p,1,...i);let d=n[p],o=e[0].dataType===9?4:1,r=Math.ceil(F.size(l)/o),a=[{type:12,data:r},{type:6,data:d},{type:12,data:p},...le(e[0].dims,e[1].dims,l)],s=c=>{let f=q("data",e[0].dataType,e[0].dims.length,o),h=q("inputIndices",e[1].dataType,e[1].dims.length),g=oe("output",e[0].dataType,l.length,o),_=b=>{let v=i.length,x=`var indicesIndices${b}  = ${h.type.indices}(0);`;for(let T=0;T<v;T++)x+=`${v>1?`indicesIndices${b}[${T}]`:`indicesIndices${b}`} = ${l.length>1?`outputIndices${b}[uniforms.axis + ${T}]`:`outputIndices${b}`};`;x+=`
          var idx${b} = ${h.getByIndices(`indicesIndices${b}`)};
          if (idx${b} < 0) {
            idx${b} = idx${b} + uniforms.axisDimLimit;
          }
          var dataIndices${b} : ${f.type.indices};
        `;for(let T=0,S=0;T<u;T++)T===p?(x+=`${u>1?`dataIndices${b}[${T}]`:`dataIndices${b}`} = u32(idx${b});`,S+=v):(x+=`${u>1?`dataIndices${b}[${T}]`:`dataIndices${b}`} = ${l.length>1?`outputIndices${b}[${S}]`:`outputIndices${b}`};`,S++);return x},w;if(e[0].dataType===9){let b=(v,x,T="")=>`
          let outputIndices${x} = ${g.offsetToIndices(`outputOffset + ${x}u`)};
          ${_(x)};
          let offset${x} = ${f.indicesToOffset(`dataIndices${x}`)};
          let index${x} = offset${x} / 4u;
          let component${x} = offset${x} % 4u;
          ${v}[${x}] = ${T}(${f.getByOffset(`index${x}`)}[component${x}]);
        `;w=`
        let outputOffset = global_idx * ${o};
        var value = vec4<u32>(0);
        ${b("value",0,"u32")}
        ${b("value",1,"u32")}
        ${b("value",2,"u32")}
        ${b("value",3,"u32")}
        ${g.setByOffset("global_idx","value")}
      `}else w=`
      let outputIndices = ${g.offsetToIndices("global_idx")};
      ${_("")};
      let value = ${f.getByIndices("dataIndices")};
      ${g.setByOffset("global_idx","value")};
      `;return`
      ${c.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,g)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${w}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:a}),getShaderSource:s}},L0=e=>Pe({axis:e.axis}),U0=(e,t)=>{let n=e.inputs;Mm(n),e.compute(Fm(e.inputs,t))}}),TS=Q(()=>{"use strict";fe(),me(),ge(),jm=(e,t,n,i,u,p,l,d,o)=>{let r=[{type:12,data:p},{type:12,data:i},{type:12,data:u},{type:12,data:n},{type:12,data:l},{type:12,data:d},{type:12,data:o}],a=[p];r.push(...le(t.dims,a));let s=c=>{let f=q("indices_data",t.dataType,t.dims.length),h=oe("input_slice_offsets_data",12,1,1),g=[f,h],_=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:u.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${c.registerUniforms(_).declareVariables(...g)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${u.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${n.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${u.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:r}),getShaderSource:s},{inputs:[t],outputs:[-1]})[0]},V0=(e,t)=>{let n=e.inputs,i=n[0].dims,u=n[0].dataType,p=n[1].dims,l=p[p.length-1],d=F.sizeToDimension(p,p.length-1),o=F.sizeFromDimension(i,t.batchDims+l),r=F.sizeToDimension(i,t.batchDims),a=F.sizeFromDimension(i,t.batchDims),s=d/r,c=new Array(l),f=o;for(let x=0;x<l;++x)c[l-1-x]=f,f*=i[t.batchDims+l-1-x];let h=jm(e,n[1],c,t.batchDims,i,d,s,a,l),g=t.batchDims+l;if(g>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let _=p.slice(0,-1).concat(i.slice(g)),w=F.size(_),b=[{type:12,data:w},{type:12,data:o},...le(n[0].dims,h.dims,_)],v=x=>{let T=q("data",n[0].dataType,n[0].dims.length),S=q("slice_offsets",12,h.dims.length),O=oe("output",n[0].dataType,_.length);return`
          ${x.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(T,S,O)}
            ${x.mainStart()}
            ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:_,dataType:u}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:b}),getShaderSource:v},{inputs:[n[0],h]})},q0=e=>({batchDims:e.batch_dims,cacheKey:""})}),IS=Q(()=>{"use strict";fe(),me(),et(),ge(),Lm=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=F.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,u=e[0],p=e[2],l=e.length===4?e[3]:void 0;if(p.dims.length!==u.dims.length||!u.dims.map((d,o)=>o===n?Math.ceil(d/i)===p.dims[o]:d===p.dims[o]).reduce((d,o)=>d&&o,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(l){if(l.dataType!==u.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(l.dims.length!==p.dims.length||!l.dims.map((d,o)=>d===p.dims[o]).reduce((d,o)=>d&&o,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Um=(e,t)=>{let n=e[0].dims,i=e[1].dims,u=n.length,p=F.normalizeAxis(t.gatherAxis,u),l=F.normalizeAxis(t.quantizeAxis,u),d=n.slice(0);d.splice(p,1,...i);let o=F.size(d),r=e[2].dataType,a=e[0].dataType===22,s=[{type:12,data:o},{type:12,data:l},{type:12,data:p},{type:12,data:t.blockSize},...le(...e.map((f,h)=>f.dims),d)],c=f=>{let h=q("data",e[0].dataType,e[0].dims.length),g=q("inputIndices",e[1].dataType,e[1].dims.length),_=q("scales",e[2].dataType,e[2].dims.length),w=e.length>3?q("zeroPoint",e[3].dataType,e[3].dims.length):void 0,b=oe("output",r,d.length),v=[h,g,_];w&&v.push(w);let x=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${f.registerUniforms(x).declareVariables(...v,b)}
        ${f.mainStart()}
        let output_indices = ${b.offsetToIndices("global_idx")};
        var indices_indices = ${g.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${b.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${g.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${b.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${h.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${b.indicesGet("output_indices","i")};
          ${h.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${g.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${n[p]};
        }
        ${h.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${d.length}; i++) {
          let index = ${b.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${h.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${h.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${h.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${a?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${_.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${_.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${_.getByIndices("scale_indices")};
        ${w?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${w.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${w.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${a?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${ht(r)}(quantized_data - zero_point) * scale;
        ${b.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((f,h)=>h!==1).map(f=>f.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(f,h)=>"rank")},getRunData:()=>({outputs:[{dims:d,dataType:r}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:c}},G0=(e,t)=>{let n=e.inputs;Lm(n,t),e.compute(Um(e.inputs,t))},W0=e=>Pe({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),SS=Q(()=>{"use strict";fe(),me(),et(),ge(),Vm=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},qm=(e,t)=>{let n=e[0].dims,i=e[0].dataType,u=n.length,p=e[1].dims,l=e[1].dataType,d=F.normalizeAxis(t.axis,u),o=n[d],r=p.slice(0),a=F.size(r),s=q("input",i,u),c=q("indicesInput",l,p.length),f=oe("output",i,r.length),h=[{type:12,data:a},{type:6,data:o},{type:12,data:d}];return h.push(...le(n,p,r)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:h}),getShaderSource:g=>`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(s,c,f)}
      ${g.mainStart()}
      ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${f.offsetToIndices("global_idx")};

      var idx = ${c.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${s.type.indices}(outputIndices);
      ${s.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${s.getByIndices("inputIndices")};

      ${f.setByOffset("global_idx","value")};
  }`}},H0=e=>Pe({axis:e.axis}),K0=(e,t)=>{let n=e.inputs;Vm(n),e.compute(qm(e.inputs,t))}}),OS=Q(()=>{"use strict";fe(),me(),ge(),Gm=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Wm=(e,t)=>{let n=e[0].dims.slice(),i=e[1].dims.slice(),[u,p,l]=Hb.getShapeOfGemmResult(n,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),d=[u,p];if(!d)throw new Error("Can't use gemm on the given tensors");let o=16,r=Math.ceil(p/o),a=Math.ceil(u/o),s=!0,c=F.size(d),f=[{type:12,data:s?r:c},{type:12,data:u},{type:12,data:p},{type:12,data:l},{type:1,data:t.alpha},{type:1,data:t.beta}],h=["type","type"];e.length===3&&(f.push(...le(e[2].dims)),h.push("rank")),f.push(...le(d));let g=w=>{let b="";t.transA&&t.transB?b="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?b="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?b="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(b="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let v=t.alpha===1?"":"value *= uniforms.alpha;",x=q("a",e[0].dataType,e[0].dims),T=q("b",e[1].dataType,e[1].dims),S=x.type.value,O=null,A=[x,T];e.length===3&&(O=q("c",e[2].dataType,e[2].dims.length),A.push(O));let P=oe("output",e[0].dataType,d.length);A.push(P);let C=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${w.registerUniforms(C).declareVariables(...A)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${S}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${b}
    }

    ${v}
    ${O!=null?`let cOffset = ${O.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${S}(uniforms.beta) * ${O.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},_=w=>{let b=q("a",e[0].dataType,e[0].dims),v=q("b",e[1].dataType,e[1].dims),x=null,T=[b,v];e.length===3&&(x=q("c",e[2].dataType,e[2].dims.length),T.push(x));let S=oe("output",e[0].dataType,d.length);T.push(S);let O=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],A="",P="";t.transA&&t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,A="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,A="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,A="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,A="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let C=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${w.registerUniforms(O).declareVariables(...T)}
  var<workgroup> tile_a: array<array<${b.type.storage}, ${o}>, ${o}>;
  var<workgroup> tile_b: array<array<${v.type.storage}, ${o}>, ${o}>;
  ${w.mainStart([o,o,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${o};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${o};
    let num_tiles = (uniforms.K - 1) / ${o} + 1;
    var k_start = 0u;
    var value = ${S.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${P}
      k_start = k_start + ${o};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${o}; k++) {
        ${A}
      }
      workgroupBarrier();
    }

    ${C}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${x!=null?`let cOffset = ${x.broadcastedIndicesToOffset("vec2(m, n)",S)}; value += ${S.type.value}(uniforms.beta) * ${x.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return s?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:r*a},programUniforms:f}),getShaderSource:_}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:g}},X0=e=>{let t=e.transA,n=e.transB,i=e.alpha,u=e.beta;return{transA:t,transB:n,alpha:i,beta:u,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Z0=(e,t)=>{Gm(e.inputs),e.compute(Wm(e.inputs,t))}}),ES=Q(()=>{"use strict";fe(),me(),et(),ge(),[gr,Ir,un,ln]=[0,1,2,3],Hm=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Km=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Xm=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Zm=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Jm=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Qm=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${gr}] = batch;
     indices[${Ir}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${un}] = u32(r);
            indices[${ln}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${un}] = u32(clamp(r, 0, H - 1));
          indices[${ln}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${un}] = gs_reflect(r, border[1], border[3]);
          indices[${ln}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Ym=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${gr}], indices[${Ir}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${gr}], indices[${Ir}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${gr}], indices[${Ir}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${gr}], indices[${Ir}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${gr}], indices[${Ir}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${gr}], indices[${Ir}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,eg=(e,t)=>{let n=q("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],u=q("grid",e[1].dataType,i.length,2),p=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(p=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[gr,Ir,un,ln]=[0,3,1,2]);let l=oe("output",e[0].dataType,p.length),d=n.type.value,o=F.size(p),r=[{type:12,data:o},...le(e[0].dims,i,p)],a=s=>`
  ${s.registerUniform("output_size","u32").declareVariables(n,u,l)}
  ${Km}
  ${Xm(d)}
  ${Zm(t)}
  ${Jm(t)}
  ${Qm(n,d,t)}

  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${un}]);
      let W_in = i32(uniforms.x_shape[${ln}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${l.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${gr}], indices[${un}], indices[${ln}]);
      let nxy = ${u.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Ym(l,d,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:s=>{let c=F.size(p);return{outputs:[{dims:p,dataType:s[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:r}},getShaderSource:a}},J0=(e,t)=>{Hm(e.inputs),e.compute(eg(e.inputs,t))},Q0=e=>Pe({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),tw=Q(()=>{"use strict";fe(),me(),et(),Rl(),Fl(),ge(),Lr(),yt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,tg=(e,t)=>{let n=e[0],i=yt(e,1),u=yt(e,2),p=yt(e,3),l=yt(e,4),d=yt(e,5),o=yt(e,6),r=yt(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let a=n.dims[0],s=n.dims[1],c=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],f=s,h=0,g=0,_=Math.floor(c/t.numHeads);if(o&&r&&F.size(o.dims)&&F.size(r.dims)){if(o.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims[0]!==a||o.dims[1]!==t.numHeads||o.dims[3]!==_)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(r.dims[0]!==a||r.dims[1]!==t.numHeads||r.dims[3]!==_)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(o.dims[2]!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(r.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=o.dims[2],g=o.dims[2]}else if(o&&F.size(o.dims)||r&&F.size(r.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w;if(i&&F.size(i.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');w=2,f=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');w=5,f=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');w=0,f=i.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}if(p&&F.size(p.dims)>0){if(p.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let b=h+f,v=0;if(l&&F.size(l.dims)>0){v=8;let O=l.dims;throw O.length===1?O[0]===a?v=1:O[0]===3*a+2&&(v=3):O.length===2&&O[0]===a&&O[1]===b&&(v=5),v===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let x=!1,T=c;if(u&&F.size(u.dims)>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(f!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=u.dims[2]}else{if(f!==u.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');T=u.dims[1]*u.dims[3],x=!0}}let S=!1;if(l&&F.size(l.dims)>0)throw new Error("Key padding mask is not supported");if(d&&F.size(d.dims)>0){if(d.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(d.dims[0]!==a||d.dims[1]!==t.numHeads||d.dims[2]!==s||d.dims[3]!==b)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:a,sequenceLength:s,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:b,maxSequenceLength:g,inputHiddenSize:0,hiddenSize:c,vHiddenSize:T,headSize:_,vHeadSize:Math.floor(T/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:v,scale:t.scale,broadcastResPosBias:S,passPastInKv:x,qkvFormat:w}},Y0=e=>Pe({...e}),Lu=Pe({perm:[0,2,1,3]}),rg=(e,t,n,i,u,p,l)=>{let d=[i,u,p],o=F.size(d),r=[{type:12,data:o},{type:12,data:l},{type:12,data:p}],a=s=>{let c=oe("qkv_with_bias",t.dataType,d),f=q("qkv",t.dataType,d),h=q("bias",n.dataType,d),g=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${s.registerUniforms(g).declareVariables(f,h,c)}
  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:d,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:r}),getShaderSource:a},{inputs:[t,n],outputs:[-1]})[0]},Qi=(e,t,n,i,u,p,l,d)=>{let o=p;if(l&&F.size(l.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return o=rg(e,p,l,t,i,n*u,d),o=o.reshape([t,i,n,u]),n===1||i===1?o:e.compute(Ot(o,Lu.perm),{inputs:[o],outputs:[-1]})[0]}else return p.dims.length===3&&(o=p.reshape([t,i,n,u])),n===1||i===1?o:e.compute(Ot(o,Lu.perm),{inputs:[o],outputs:[-1]})[0]},ew=(e,t)=>{let n=tg(e.inputs,t),i=e.inputs[0],u=yt(e.inputs,1),p=yt(e.inputs,2),l=yt(e.inputs,3),d=yt(e.inputs,4),o=yt(e.inputs,5),r=yt(e.inputs,6),a=yt(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(u?.dims.length===5)throw new Error("Packed KV is not implemented");let s=u&&p&&u.dims.length===4&&p.dims.length===4,c=Qi(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,i,l,0);if(s)return ro(e,c,u,p,d,void 0,r,a,o,n);if(!u||!p)throw new Error("key and value must be provided");let f=Qi(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,u,l,n.hiddenSize),h=Qi(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,p,l,2*n.hiddenSize);ro(e,c,f,h,d,void 0,r,a,o,n)}}),iw=Q(()=>{"use strict";fe(),me(),et(),ge(),ng=e=>{if(!e||e.length<1)throw new Error("too few inputs")},ig=(e,t)=>{let n=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(u=>n.push(Number(u))),i=n.length),Pe({numOutputs:i,axis:t.axis,splitSizes:n})},og=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${se("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,ag=e=>{let t=e.length,n=[];for(let i=0;i<t;++i){let u=e[i].setByIndices("indices","input[global_idx]");t===1?n.push(u):i===0?n.push(`if (output_number == ${i}u) { ${u} }`):i===t-1?n.push(`else { ${u} }`):n.push(`else if (output_number == ${i}) { ${u} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},vl=(e,t)=>{let n=e[0].dims,i=F.size(n),u=e[0].dataType,p=F.normalizeAxis(t.axis,n.length),l=new Array(t.numOutputs),d=q("input",u,n.length),o=new Array(t.numOutputs),r=[],a=[],s=0,c=[{type:12,data:i}];for(let h=0;h<t.numOutputs;h++){s+=t.splitSizes[h],o[h]=s;let g=n.slice();g[p]=t.splitSizes[h],a.push(g),l[h]=oe(`output${h}`,u,g.length),r.push({dims:a[h],dataType:e[0].dataType})}c.push({type:12,data:o},...le(n,...a));let f=h=>`
  ${h.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",o.length).declareVariables(d,...l)}
  ${og(o.length)}
  ${ag(l)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${d.offsetToIndices("global_idx")};
    var index = ${d.indicesGet("indices",p)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${se("uniforms.size_in_split_axis","output_number - 1u",o.length)};
      ${d.indicesSet("indices",p,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:f,getRunData:()=>({outputs:r,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:c})}},rw=(e,t)=>{ng(e.inputs);let n=e.inputs.length===1?t:ig(e.inputs,t);e.compute(vl(e.inputs,n),{inputs:[0]})},nw=e=>{let t=e.axis,n=e.splitSizes,i=e.numOutputs<0?n.length:e.numOutputs;if(i!==n.length)throw new Error("numOutputs and splitSizes lengh must be equal");return Pe({axis:t,numOutputs:i,splitSizes:n})}}),aw=Q(()=>{"use strict";fe(),me(),et(),ge(),sg=(e,t)=>{let[n,i,u,p]=e,{numHeads:l,rotaryEmbeddingDim:d}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!F.areEqual(i.dims,[])&&!F.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(p.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${p.dims.length}`);if(!F.areEqual(u.dims,p.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(d>0&&l===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let o=n.dims[0],r=n.dims[n.dims.length-2],a=u.dims[0],s=F.sizeFromDimension(n.dims,1)/r,c=d===0?u.dims[1]*2:s/l;if(d>c)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(o!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(r!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(c/2!==u.dims[1]&&d/2!==u.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${u.dims[1]}`);if(r>a)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},Pa=(e,t)=>{let{interleaved:n,numHeads:i,rotaryEmbeddingDim:u,scale:p}=t,l=e[0].dims[0],d=F.sizeFromDimension(e[0].dims,1),o=e[0].dims[e[0].dims.length-2],r=d/o,a=e[2].dims[1],s=u===0?a*2:r/i,c=new Array(l,o,r/s,s-a),f=F.computeStrides(c),h=[{type:1,data:p},{type:12,data:c},{type:12,data:f},...e[0].dims.length===3?new Array({type:12,data:[d,r,s,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[d,s,o*s,1]}):[],...le(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],g=_=>{let w=q("input",e[0].dataType,e[0].dims.length),b=q("position_ids",e[1].dataType,e[1].dims.length),v=q("cos_cache",e[2].dataType,e[2].dims.length),x=q("sin_cache",e[3].dataType,e[3].dims.length),T=oe("output",e[0].dataType,e[0].dims.length);return _.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:c.length},{name:"global_strides",type:"u32",length:f.length},{name:"input_output_strides",type:"u32",length:f.length}]),`
        ${_.declareVariables(w,b,v,x,T)}

        ${_.mainStart(ui)}
          let half_rotary_emb_dim = uniforms.${v.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${b.broadcastedIndicesToOffset("bsnh.xy",oe("",b.type.tensor,2))};
            let position_id =
                u32(${b.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${w.getByOffset("i")} * ${v.get("position_id","bsnh[3]")} -
                ${w.getByOffset("j")} * ${x.get("position_id","bsnh[3]")};
            ${T.setByOffset("i","re")}
            let im = ${w.getByOffset("i")} * ${x.get("position_id","bsnh[3]")} +
                ${w.getByOffset("j")} * ${v.get("position_id","bsnh[3]")};
            ${T.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${T.setByOffset("k",w.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Pe({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(c)/ui)},programUniforms:h})}},ow=(e,t)=>{sg(e.inputs,t),e.compute(Pa(e.inputs,t))}}),AS=Q(()=>{"use strict";et(),fe(),Fl(),tw(),iw(),Lr(),aw(),ge(),ug=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],i=e[1],u=e[2],p=e[3],l=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let d=!1,o=n.dims[0],r=n.dims[1],a=n.dims.length===3?d?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],s=r,c=0,f=!i||i.dims.length===0,h=Math.floor(f?a/(t.numHeads+2*t.kvNumHeads):a/t.numHeads);f&&(a=h*t.numHeads);let g=p&&p.dims.length!==0,_=l&&l.dims.length!==0;if(g&&p.dims.length===4&&p.dims[0]===o&&p.dims[1]!==t.kvNumHeads&&p.dims[2]===t.kvNumHeads&&p.dims[3]===h)throw new Error("BSNH pastKey/pastValue is not supported");if(g&&_){if(p.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');c=p.dims[2]}else if(g||_)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w=1;if(i&&i.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(n.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');s=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==h)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');s=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==h)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');s=i.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}let b=0,v=!1,x=t.kvNumHeads?h*t.kvNumHeads:a;if(u&&u.dims.length>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(s!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');x=u.dims[2]}else{if(s!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');x=u.dims[1]*u.dims[3],v=!0}}let T=e.length>4?e[5]:void 0;if(T&&T.dims.length!==1&&T.dims[0]!==o)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:o,sequenceLength:r,pastSequenceLength:c,kvSequenceLength:s,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:a,vHiddenSize:x,headSize:h,vHeadSize:Math.floor(x/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:v,qkvFormat:w}},lg=Pe({perm:[0,2,1,3]}),Uu=(e,t,n)=>{let i=t,u=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(i=t.reshape([n.batchSize,n.kvSequenceLength,u,n.headSize]),i=e.compute(Ot(i,lg.perm),{inputs:[i],outputs:[-1]})[0]),i},dg=(e,t,n,i)=>{let u=7,p=["type","type"],l=[e*t],d=e*t,o=[{type:12,data:d},{type:12,data:t},{type:12,data:e}],r=a=>{let s=q("seq_lens",n.dataType,n.dims),c=q("total_seq_lens",i.dataType,i.dims),f=oe("pos_ids",u,l),h=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${a.registerUniforms(h).declareVariables(s,c,f)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${s.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${f.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${f.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${f.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:l,dataType:u}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:o}),getShaderSource:r}},sw=(e,t)=>{let n=ug(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],u=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,p=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,l=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,d=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,o=e.inputs.length>4?e.inputs[5]:void 0,r=e.inputs.length>5?e.inputs[6]:void 0,a=n.kvNumHeads?n.kvNumHeads:n.numHeads,s=Pe({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,a*n.headSize,a*n.headSize]}),[c,f,h]=!u&&!p?e.compute(vl([i],s),{inputs:[i],outputs:[-1,-1,-1]}):[i,u,p],g,_;if(t.doRotary){let x=e.compute(dg(n.batchSize,n.sequenceLength,o,r),{inputs:[o,r],outputs:[-1]})[0],T=e.inputs[7],S=e.inputs[8],O=Pe({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),A=[c,x,T,S],P=[-1];g=e.compute(Pa(A,O),{inputs:A,outputs:P})[0],A.splice(0,1,f);let C=Pe({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});_=e.compute(Pa(A,C),{inputs:A,outputs:P})[0]}let w=Qi(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?g:c,void 0,0),b=Uu(e,t.doRotary?_:f,n),v=Uu(e,h,n);ro(e,w,b,v,void 0,void 0,l,d,void 0,n,o,r)}}),kS=Q(()=>{"use strict";fe(),me(),Lr(),ge(),Vu=(e,t,n,i,u,p,l,d)=>{let o=Je(p),r=o===1?"f32":`vec${o}f`,a=o===1?"vec2f":`mat2x${o}f`,s=u*l,c=64;s===1&&(c=256);let f=[u,l,p/o],h=[u,l,2],g=["rank","type","type"],_=[];_.push(...le(f,h));let w=b=>{let v=q("x",t.dataType,3,o),x=q("scale",n.dataType,n.dims),T=q("bias",i.dataType,i.dims),S=oe("output",1,3,2),O=[v,x,T,S];return`
  var<workgroup> workgroup_shared : array<${a}, ${c}>;
  const workgroup_size = ${c}u;
  ${b.declareVariables(...O)}
  ${b.mainStart(c)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${r}(0);
    var squared_sum = ${r}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${r}(${v.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${a}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${jr("workgroup_shared[0][0]",o)} / f32(hight * ${o});
      let squared_sum_final = ${jr("workgroup_shared[0][1]",o)} / f32(hight * ${o});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${d}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${o};${d};${c}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:h,dataType:1}],dispatchGroup:{x:s},programUniforms:_}),getShaderSource:w},{inputs:[t,n,i],outputs:[-1]})[0]},pg=(e,t,n)=>{let i=t[0].dims,u=i,p=2,l=i[0],d=i[1],o=F.sizeFromDimension(i,p),r=Je(o),a=F.size(u)/r,s=Vu(e,t[0],t[1],t[2],l,o,d,n.epsilon),c=[l,d,o/r],f=[l,d],h=["type","none"],g=_=>{let w=q("x",t[0].dataType,c.length,r),b=q("scale_shift",1,f.length,2),v=oe("output",t[0].dataType,c.length,r),x=[w,b,v];return`
  ${_.registerUniform("output_size","u32").declareVariables(...x)}
  ${_.mainStart()}
  ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${v.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${b.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${w.getByOffset("global_idx")} * ${v.type.value}(scale_shift.x) + ${v.type.value}(scale_shift.y);
      ${v.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${r}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...le(c,f,c)]}),getShaderSource:g},{inputs:[t[0],s]})},cg=(e,t,n)=>{let i=t[0].dims,u=i,p=i[0],l=i[i.length-1],d=F.sizeFromDimension(i,1)/l,o=Je(l),r=F.size(u)/o,a=[{type:12,data:d},{type:12,data:Math.floor(l/o)}],s=["type","type"],c=!1,f=[0,i.length-1];for(let w=0;w<i.length-2;w++)c=c||i[w+1]!==1,f.push(w+1);c=c&&i[i.length-1]!==1;let h=c?e.compute(Ot(e.inputs[0],f),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(w,b)=>i[f[b]])),g=Vu(e,h,t[1],t[2],p,d,l,n.epsilon),_=w=>{let b=ot(t[0].dataType),v=o===1?"vec2f":`mat${o}x2f`,x=O=>{let A=O===0?"x":"y",P=o===1?"f32":`vec${o}f`;switch(o){case 1:return`${b}(${P}(scale.${A}))`;case 2:return`vec2<${b}>(${P}(scale[0].${A}, scale[1].${A}))`;case 4:return`vec4<${b}>(${P}(scale[0].${A}, scale[1].${A}, scale[2].${A}, scale[3].${A}))`;default:throw new Error(`Not supported compoents ${o}`)}},T=q("input",t[0].dataType,t[0].dims,o),S=oe("output",t[0].dataType,u,o);return`
  @group(0) @binding(0) var<storage, read> input : array<${T.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${v}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${S.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${w.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${x(0)}, ${x(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${o}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:a}),getShaderSource:_},{inputs:[t[0],g]})},uw=(e,t)=>{t.format==="NHWC"?cg(e,e.inputs,t):pg(e,e.inputs,t)}}),PS=Q(()=>{"use strict";fe(),me(),ge(),fg=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},hg=(e,t,n)=>{let i=t.simplified,u=e[0].dims,p=e[1],l=!i&&e[2],d=u,o=F.normalizeAxis(t.axis,u.length),r=F.sizeToDimension(u,o),a=F.sizeFromDimension(u,o),s=F.size(p.dims),c=l?F.size(l.dims):0;if(s!==a||l&&c!==a)throw new Error(`Size of X.shape()[axis:] == ${a}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${s} and bias size of ${c}`);let f=[];for(let T=0;T<u.length;++T)T<o?f.push(u[T]):f.push(1);let h=Je(a),g=["type","type"],_=[{type:12,data:r},{type:1,data:a},{type:12,data:Math.floor(a/h)},{type:1,data:t.epsilon}];l&&g.push("type");let w=n>1,b=n>2,v=T=>{let S=ot(e[0].dataType),O=[q("x",e[0].dataType,e[0].dims,h),q("scale",p.dataType,p.dims,h)];l&&O.push(q("bias",l.dataType,l.dims,h)),O.push(oe("output",e[0].dataType,d,h)),w&&O.push(oe("mean_data_output",1,f)),b&&O.push(oe("inv_std_output",1,f));let A=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${T.registerUniforms(A).declareVariables(...O)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${cl("f32",h)};
    var mean_square_vector = ${cl("f32",h)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${ai(S,h,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${jr("mean_vector",h)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${jr("mean_square_vector",h)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${ai(S,h,"x[j + offset]")};
      let f32scale = ${ai(S,h,"scale[j]")};
      output[j + offset] = ${O[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${l?`+ ${ai(S,h,"bias[j]")}`:""}
      );
    }

    ${w?"mean_data_output[global_idx] = mean":""};
    ${b?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},x=[{dims:d,dataType:e[0].dataType}];return w&&x.push({dims:f,dataType:1}),b&&x.push({dims:f,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${h};${n};${i}`,inputDependencies:g},getRunData:()=>({outputs:x,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:_}),getShaderSource:v}},lw=(e,t)=>{fg(e.inputs),e.compute(hg(e.inputs,t,e.outputCount))}}),DS=Q(()=>{"use strict";me(),ql(),Gl(),mg=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},dw=e=>{mg(e.inputs);let t=si.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&i<8)e.compute(Vl(e.inputs,{activation:""},t));else{let u=t[t.length-2],p=F.size(e.inputs[0].dims.slice(0,-2)),l=F.size(e.inputs[1].dims.slice(0,-2));if(p!==1&&u===1&&l===1){let d=e.inputs[0].reshape([1,p,i]),o=e.inputs[1].reshape([1,i,n]),r=[1,p,n],a=[d,o];e.compute(ka(a,{activation:""},t,r),{inputs:a})}else e.compute(ka(e.inputs,{activation:""},t))}}}),CS=Q(()=>{"use strict";fe(),me(),et(),ge(),gg=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],i=n.dims.length;if(n.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let u=Math.floor((t.k+t.blockSize-1)/t.blockSize),p=t.blockSize/8*t.bits,l=e[1];if(!F.areEqual(l.dims,[t.n,u,p]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let d=e[2].dims;if(F.size(d)!==t.n*u)throw new Error("scales input size error.");if(e.length===4){let o=e[3].dims,r=t.bits>4?t.n*u:t.n*Math.floor((u+1)/2);if(F.size(o)!==r)throw new Error("zeroPoints input size error.")}},bg=(e,t)=>{let n=e[0].dims,i=n.length,u=n[i-2],p=t.k,l=t.n,d=n.slice(0,i-2),o=F.size(d),r=e[1].dims[2]/4,a=e[0].dataType,s=Je(t.k),c=Je(r),f=Je(l),h=d.concat([u,l]),g=u>1&&l/f%2===0?2:1,_=F.size(h)/f/g,w=64,b=[],v=[o,u,p/s],x=F.convertShape(e[1].dims).slice();x.splice(-1,1,r/c),b.push(...le(v)),b.push(...le(x)),b.push(...le(e[2].dims)),e.length===4&&b.push(...le(F.convertShape(e[3].dims)));let T=[o,u,l/f];b.push(...le(T));let S=O=>{let A=v.length,P=q("a",e[0].dataType,A,s),C=q("b",12,x.length,c),R=q("scales",e[2].dataType,e[2].dims.length),N=[P,C,R],G=e.length===4?q("zero_points",12,e[3].dims.length):void 0;G&&N.push(G);let k=T.length,U=oe("output",e[0].dataType,k,f),W=ot(e[0].dataType),M=(()=>{switch(s){case 1:return`array<${W}, 8>`;case 2:return`mat4x2<${W}>`;case 4:return`mat2x4<${W}>`;default:throw new Error(`${s}-component is not supported.`)}})(),ee=()=>{let B=`
          // reuse a data
            var input_offset = ${P.indicesToOffset(`${P.type.indices}(batch, row, word_offset)`)};
            var a_data: ${M};
            for (var j: u32 = 0; j < ${8/s}; j++) {
              a_data[j] = ${P.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let K=0;K<f*g;K++)B+=`
            b_value = ${c===1?`b${K}_data`:`b${K}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${M}(${Array.from({length:4},(re,z)=>`${W}(b_value_lower[${z}]), ${W}(b_value_upper[${z}])`).join(", ")});
            b_dequantized_values = ${s===1?`${M}(${Array.from({length:8},(re,z)=>`(b_quantized_values[${z}] - ${G?`zero_point${K}`:"zero_point"}) * scale${K}`).join(", ")});`:`(b_quantized_values - ${M}(${Array(8).fill(`${G?`zero_point${K}`:"zero_point"}`).join(",")})) * scale${K};`};
            workgroup_shared[local_id.x * ${g} + ${Math.floor(K/f)}]${f>1?`[${K%f}]`:""} += ${Array.from({length:8/s},(re,z)=>`${s===1?`a_data[${z}] * b_dequantized_values[${z}]`:`dot(a_data[${z}], b_dequantized_values[${z}])`}`).join(" + ")};
          `;return B},H=()=>{let B=`
            var col_index = col * ${f};
            ${G?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${W}(8);`}
            `;for(let K=0;K<f*g;K++)B+=`
            let scale${K} = ${R.getByOffset("col_index * nBlocksPerCol + block")};
            ${G?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${G.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${K} = ${W}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return B},Z=()=>{let B=`col_index = col * ${f};`;for(let K=0;K<f*g;K++)B+=`
            let b${K}_data = ${C.getByIndices(`${C.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return B+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${M};
            var b_dequantized_values: ${M};`,B};return`
        var<workgroup> workgroup_shared: array<${U.type.value}, ${g*w}>;
        ${O.declareVariables(...N,U)}
        ${O.mainStart([w,1,1])}
          let output_indices = ${U.offsetToIndices(`(global_idx / ${w}) * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${w}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/s};
            ${H()}
            for (var word: u32 = 0; word < ${r}; word += ${c}) {
              ${Z()}
              for (var i: u32 = 0; i < ${c}; i++) {
                ${ee()}
                word_offset += ${8/s};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${g}) {
            var output_value: ${U.type.value} = ${U.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${w}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${g};
            }
            ${U.setByIndices(`${U.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${s};${c};${f};${g};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:a}],dispatchGroup:{x:_},programUniforms:b}),getShaderSource:S}},yg=(e,t)=>{let n=e[0].dims,i=n.length,u=n[i-2],p=t.k,l=t.n,d=n.slice(0,i-2),o=F.size(d),r=e[1].dims[2]/4,a=e[0].dataType,s=Je(t.k),c=Je(r),f=d.concat([u,l]),h=128,g=l%8===0?8:l%4===0?4:1,_=h/g,w=_*c*8,b=w/s,v=w/t.blockSize,x=F.size(f)/g,T=[],S=[o,u,p/s],O=F.convertShape(e[1].dims).slice();O.splice(-1,1,r/c),T.push(...le(S)),T.push(...le(O)),T.push(...le(e[2].dims)),e.length===4&&T.push(...le(F.convertShape(e[3].dims)));let A=[o,u,l];T.push(...le(A));let P=C=>{let R=S.length,N=q("a",e[0].dataType,R,s),G=q("b",12,O.length,c),k=q("scales",e[2].dataType,e[2].dims.length),U=[N,G,k],W=e.length===4?q("zero_points",12,e[3].dims.length):void 0;W&&U.push(W);let M=A.length,ee=oe("output",e[0].dataType,M),H=ot(e[0].dataType),Z=()=>{switch(s){case 1:return`
          let a_data0 = vec4<${H}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${H}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${H}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${H}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${s}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${N.type.value}, ${b}>;
        var<workgroup> inter_results: array<array<${ee.type.value}, ${_}>, ${g}>;
        ${C.declareVariables(...U,ee)}
        ${C.mainStart([_,g,1])}
          let output_indices = ${ee.offsetToIndices(`workgroup_index * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${v} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${b};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${b}; a_offset += ${h})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${N.getByIndices(`${N.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${N.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${v} + local_id.x;
            ${W?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${W.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${H}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${H}(8);`}
            let scale = ${k.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${G.getByIndices(`${G.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/s};
            for (var i: u32 = 0; i < ${c}; i++) {
              ${Z()}
              let b_value = ${c===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${H}>(${Array.from({length:4},(B,K)=>`${H}(b_value_lower[${K}]), ${H}(b_value_upper[${K}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${H}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(B,K)=>`${`dot(a_data${K}, b_dequantized_values[${K}])`}`).join(" + ")};
              word_offset += ${8/s};
            }
            workgroupBarrier();
          }

          if (local_idx < ${g}) {
            var output_value: ${ee.type.value} = ${ee.type.value}(0);
            for (var b = 0u; b < ${_}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${ee.setByIndices(`${ee.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${s};${c};${_};${g}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:f,dataType:a}],dispatchGroup:{x},programUniforms:T}),getShaderSource:P}},pw=(e,t)=>{gg(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(yg(e.inputs,t)):e.compute(bg(e.inputs,t))},cw=e=>Pe(e)}),NS=Q(()=>{"use strict";fe(),me(),ge(),wg=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},_g=(e,t,n)=>{let i="";for(let u=t-1;u>=0;--u)i+=`
            k = i32(${e.indicesGet("indices",u)}) - ${se("uniforms.pads",u,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${se("uniforms.x_shape",u,t)})) {
              break;
            }
            offset += k * i32(${se("uniforms.x_strides",u,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},vg=(e,t,n)=>{let i="";for(let u=t-1;u>=0;--u)i+=`
                k = i32(${e.indicesGet("indices",u)}) - ${se("uniforms.pads",u,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${se("uniforms.x_shape",u,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${se("uniforms.x_shape",u,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${se("uniforms.x_strides",u,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},xg=(e,t,n)=>{let i="";for(let u=t-1;u>=0;--u)i+=`
                k = i32(${e.indicesGet("indices",u)}) - ${se("uniforms.pads",u,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${se("uniforms.x_shape",u,t)})) {
                  k = i32(${se("uniforms.x_shape",u,t)}) - 1;
                }
                offset += k * i32(${se("uniforms.x_strides",u,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},$g=(e,t,n)=>{let i="";for(let u=t-1;u>=0;--u)i+=`
                k = i32(${e.indicesGet("indices",u)}) - ${se("uniforms.pads",u,n)};
                if (k < 0)  {
                  k += i32(${se("uniforms.x_shape",u,t)}]);
                }
                if (k >= i32(${se("uniforms.x_shape",u,t)})) {
                  k -= i32(${se("uniforms.x_shape",u,t)});
                }
                offset += k * i32(${se("uniforms.x_strides",u,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Tg=(e,t,n)=>{switch(n.mode){case 0:return _g(e,t,n.pads.length);case 1:return vg(e,t,n.pads.length);case 2:return xg(e,t,n.pads.length);case 3:return $g(e,t,n.pads.length);default:throw new Error("Invalid mode")}},Ig=(e,t)=>{let n=F.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,u=F.size(n),p=[{type:12,data:u},{type:6,data:t.pads}],l=e.length>=3&&e[2].data;t.mode===0&&p.push({type:l?e[2].dataType:1,data:t.value}),p.push(...le(e[0].dims,n));let d=["rank"],o=r=>{let a=oe("output",e[0].dataType,n.length),s=q("x",e[0].dataType,i.length),c=s.type.value,f=Tg(a,i.length,t),h=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&h.push({name:"constant_value",type:l?c:"f32"}),`
            ${r.registerUniforms(h).declareVariables(s,a)}
            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${a.offsetToIndices("global_idx")};

            var value = ${c}(0);
            ${f}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${l}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(n)/64)},programUniforms:p}),getShaderSource:o}},Sg=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,u=e[0].dims.length,p=new Int32Array(2*u).fill(0);if(e.length>=4){let d=e[3].getBigInt64Array();for(let o=0;o<d.length;o++)p[Number(d[o])]=Number(n[o]),p[Number(d[o])+u]=Number(n[o+d.length])}else n.forEach((d,o)=>p[Number(o)]=Number(d));let l=[];return p.forEach(d=>l.push(d)),{mode:t.mode,value:i,pads:l}}else return t},fw=(e,t)=>{wg(e.inputs);let n=Sg(e.inputs,t);e.compute(Ig(e.inputs,n),{inputs:[0]})}}),zS=Q(()=>{"use strict";sr(),fe(),me(),ge(),Gi=e=>{if(Ve.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},qu=(e,t,n)=>{let i=t.format==="NHWC",u=e.dims.slice();i&&u.splice(1,0,u.pop());let p=Object.hasOwnProperty.call(t,"dilations"),l=t.kernelShape.slice(),d=t.strides.slice(),o=p?t.dilations.slice():[],r=t.pads.slice();Ea.adjustPoolAttributes(n,u,l,d,o,r);let a=Ea.computePoolOutputShape(n,u,d,o,l,r,t.autoPad),s=Object.assign({},t);p?Object.assign(s,{kernelShape:l,strides:d,pads:r,dilations:o,cacheKey:t.cacheKey}):Object.assign(s,{kernelShape:l,strides:d,pads:r,cacheKey:t.cacheKey});let c=a.slice();return c.push(c.splice(1,1)[0]),[s,i?c:a]},Gu=(e,t)=>{let n=t.format==="NHWC",i=F.size(e),u=F.size(t.kernelShape),p=[{type:12,data:i},{type:12,data:u}],l=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],o=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],a=t.pads[t.pads.length-1],s=!!(r+a);p.push({type:12,data:d},{type:12,data:o},{type:12,data:r},{type:12,data:a}),l.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let c=!1;if(t.kernelShape.length===2){let f=t.kernelShape[t.kernelShape.length-2],h=t.strides[t.strides.length-2],g=t.pads[t.pads.length/2-2],_=t.pads[t.pads.length-2];c=!!(g+_),p.push({type:12,data:f},{type:12,data:h},{type:12,data:g},{type:12,data:_}),l.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[p,l,!0,s,c]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let d=F.computeStrides(t.kernelShape);p.push({type:12,data:d},{type:12,data:t.pads},{type:12,data:t.strides}),l.push({name:"kernelStrides",type:"u32",length:d.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let o=t.pads.reduce((r,a)=>r+a);return[p,l,!!o,!1,!1]}},Wu=(e,t,n,i,u,p,l,d,o,r,a,s)=>{let c=u.format==="NHWC",f=t.type.value,h=oe("output",t.type.tensor,i);if(u.kernelShape.length<=2){let g="",_="",w="",b=n-(c?2:1);if(a?g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${b}] < 0 || xIndices[${b}]
                      >= uniforms.x_shape[${b}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${p}
                }`:g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${p}
                }`,u.kernelShape.length===2){let v=n-(c?3:2);s?_=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${v}] = indices[${v}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${v}] < 0 || xIndices[${v}] >= uniforms.x_shape[${v}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:_=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${v}] = indices[${v}] * uniforms.sh - uniforms.phStart + j;
                `,w=`
              }
            `}return`
            ${e.registerUniforms(o).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var value = ${f}(${d});
              var pad = 0;
              ${_}
              ${g}
              ${w}
              ${l}

              output[global_idx] = value;
            }`}else{if(c)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let g=u.kernelShape.length,_=u.pads.length,w="";return r?w=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${p}
              }`:w=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${p}
            `,`
            ${e.registerUniforms(o).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var offsets: array<u32, ${g}>;

              var value = ${f}(${d});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${g-1}u; j++) {
                  offsets[j] = offset / ${se("uniforms.kernelStrides","j",g)};
                  offset -= offsets[j] * ${se("uniforms.kernelStrides","j",g)};
                }
                offsets[${g-1}] = offset;

                isPad = false;
                for (var j = ${n-g}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${se("uniforms.strides",`j - ${n-g}u`,g)}
                    + offsets[j - ${n-g}u] - ${se("uniforms.pads","j - 2u",_)};
                  ${w}
              }
              ${l}

              output[global_idx] = value;
            }`}},Hu=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Og=e=>`${Hu(e)};${e.countIncludePad}`,Eg=e=>`${Hu(e)};${e.storageOrder};${e.dilations}`,Ku=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Xu=(e,t,n,i)=>{let[u,p]=qu(t,i,n),l=q("x",t.dataType,t.dims.length),d=l.type.value,o="value += x_val;",r="";u.countIncludePad?r+=`value /= ${d}(uniforms.kernelSize);`:r+=`value /= ${d}(i32(uniforms.kernelSize) - pad);`;let[a,s,c,f,h]=Gu(p,u);a.push(...le(t.dims,p));let g=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${c};${f};${h}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:p,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(p)/64)},programUniforms:a}),getShaderSource:_=>Wu(_,l,t.dims.length,p.length,u,o,r,0,s,c,f,h)}},hw=e=>{let t=e.count_include_pad!==0,n=Ku(e);if(n.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...n,cacheKey:""};return{...i,cacheKey:Og(i)}},mw=(e,t)=>{Gi(e.inputs),e.compute(Xu("AveragePool",e.inputs[0],!1,t))},Zu={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},gw=e=>{let t=e.format;return{format:t,...Zu,cacheKey:t}},bw=(e,t)=>{Gi(e.inputs),e.compute(Xu("GlobalAveragePool",e.inputs[0],!0,t))},Ju=(e,t,n,i)=>{let[u,p]=qu(t,i,n),l=`
      value = max(x_val, value);
    `,d="",o=q("x",t.dataType,t.dims.length),r=["rank"],[a,s,c,f,h]=Gu(p,u);return a.push(...le(t.dims,p)),{name:e,shaderCache:{hint:`${i.cacheKey};${c};${f};${h}`,inputDependencies:r},getRunData:()=>({outputs:[{dims:p,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(p)/64)},programUniforms:a}),getShaderSource:g=>Wu(g,o,t.dims.length,p.length,u,l,d,t.dataType===10?-65504:-1e5,s,c,f,h)}},yw=(e,t)=>{Gi(e.inputs),e.compute(Ju("MaxPool",e.inputs[0],!1,t))},ww=e=>{let t=e.storage_order,n=e.dilations,i=Ku(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let u={storageOrder:t,dilations:n,...i,cacheKey:""};return{...u,cacheKey:Eg(u)}},_w=e=>{let t=e.format;return{format:t,...Zu,cacheKey:t}},vw=(e,t)=>{Gi(e.inputs),e.compute(Ju("GlobalMaxPool",e.inputs[0],!0,t))}}),RS=Q(()=>{"use strict";fe(),me(),et(),ge(),Ag=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,i)=>n===e[2].dims[i]).reduce((n,i)=>n&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((u,p)=>p===t.axis||u===e[0].dims[p]).reduce((u,p)=>u&&p,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/i)||t.blockSize>Math.ceil(n/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},kg=(e,t)=>{let n=F.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,u=i===3,p=e[0].dims,l=e[1].dataType,d=F.size(p),o=i===3||i===2,r=o?[Math.ceil(F.size(e[0].dims)/4)]:e[0].dims,a=e[1].dims,s=e.length>2?e[2]:void 0,c=s?o?[Math.ceil(F.size(s.dims)/4)]:s.dims:void 0,f=a.length===0||a.length===1&&a[0]===1,h=f===!1&&a.length===1,g=Je(d),_=f&&(!o||g===4),w=_?g:1,b=_&&!o?g:1,v=q("input",o?12:i,r.length,b),x=q("scale",l,a.length),T=s?q("zero_point",o?12:i,c.length):void 0,S=oe("output",l,p.length,w),O=[v,x];T&&O.push(T);let A=[r,a];s&&A.push(c);let P=[{type:12,data:d/w},{type:12,data:n},{type:12,data:t.blockSize},...le(...A,p)],C=R=>{let N=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${R.registerUniforms(N).declareVariables(...O,S)}
      ${R.mainStart()}
          ${R.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${S.offsetToIndices("global_idx")};

          // Set input x
          ${o?`
            let input = ${v.getByOffset("global_idx / 4")};
            let x_vec = ${u?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${w===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${v.getByOffset("global_idx")};`};

          // Set scale input
          ${f?`let scale_value= ${x.getByOffset("0")}`:h?`
            let scale_index = ${S.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${x.getByOffset("scale_index")};`:`
            var scale_indices: ${x.type.indices} = output_indices;
            let index = ${x.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${x.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${x.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${T?f?o?`
                let zero_point_input = ${T.getByOffset("0")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${T.getByOffset("0")}`:h?o?`
                let zero_point_index = ${S.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${T.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${S.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${T.getByOffset("zero_point_index")};`:o?`
                let zero_point_offset = ${x.indicesToOffset("scale_indices")};
                let zero_point_input = ${T.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${T.getByIndices("scale_indices")};`:`let zero_point_value = ${o?u?"i32":"u32":v.type.value}(0);`};
      // Compute and write output
      ${S.setByOffset("global_idx",`${S.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:T?["rank","rank","rank"]:["rank","rank"]},getShaderSource:C,getRunData:()=>({outputs:[{dims:p,dataType:l}],dispatchGroup:{x:Math.ceil(d/w/64),y:1,z:1},programUniforms:P})}},xw=(e,t)=>{Ag(e.inputs,t),e.compute(kg(e.inputs,t))},$w=e=>Pe({axis:e.axis,blockSize:e.blockSize})}),BS=Q(()=>{"use strict";sr(),fe(),ge(),Pg=(e,t,n)=>{let i=e===t,u=e<t&&n<0,p=e>t&&n>0;if(i||u||p)throw new Error("Range these inputs' contents are invalid.")},Dg=(e,t,n,i)=>{let u=Math.abs(Math.ceil((t-e)/n)),p=[u],l=u,d=[{type:12,data:l},{type:i,data:e},{type:i,data:n},...le(p)],o=r=>{let a=oe("output",i,p.length),s=a.type.value,c=[{name:"outputSize",type:"u32"},{name:"start",type:s},{name:"delta",type:s}];return`
        ${r.registerUniforms(c).declareVariables(a)}
        ${r.mainStart()}
        ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${s}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:o,getRunData:()=>({outputs:[{dims:p,dataType:i}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d})}},Tw=e=>{let t=0,n=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),Ve.webgpu.validateInputContent&&Pg(t,n,i),e.compute(Dg(t,n,i,e.inputs[0].dataType),{inputs:[]})}}),MS=Q(()=>{"use strict";fe(),me(),et(),ge(),Cg=(e,t,n,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let u=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,p=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${n};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${n}));`:`
              ${u}bitcast<${i}>(oldValue) + (${n})${p}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${n}));`:`
                ${u}max(bitcast<f32>(oldValue), (${n}))${p}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${n}));`:`${u}min(bitcast<${i}>(oldValue), (${n}))${p}`;case"mul":return`${u}(bitcast<${i}>(oldValue) * (${n}))${p}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Qu=(e,t)=>`${e===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[${t?"i - indices_start":"i"}];
    let dim_value = uniforms.output_shape[${t?"i - indices_start":"i"} + uniforms.last_index_dimension];`}
    
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));`,Yu=(e,t,n)=>`for (var i = 0u; i < uniforms.num_updates_elements; i++) {
        let value = updates[uniforms.num_updates_elements * ${n?"global_idx":"idx"} + i];
        ${Cg(e.reduction,"output[data_offset + i]","value",t)}
      }`,Ng=(e,t)=>{let n=e[0].dims,i=e[1].dims,u=n,p=1,l=Math.ceil(F.size(i)/p),d=i[i.length-1],o=F.sizeFromDimension(n,d),r=F.sizeFromDimension(i,0)/d,a=[{type:12,data:l},{type:12,data:d},{type:12,data:o},...le(e[1].dims,e[2].dims,u)],s=c=>{let f=q("indices",e[1].dataType,e[1].dims.length),h=q("updates",e[2].dataType,e[2].dims.length,p),g=t.reduction!=="none"&&t.reduction!==""?ey("output",e[0].dataType,u.length):oe("output",e[0].dataType,u.length,p);return`
      ${c.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(f,h,g)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    for (var i = 0; i < ${r}; i = i + 1) {
      for (var j = i + 1; j < ${r}; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    // Process each index-update pair individually when duplicates exist
    for (var idx = 0u; idx < ${r}u; idx++) {
      var data_offset = 0u;
      for (var i = 0u; i < uniforms.last_index_dimension; i++) {
        var index = i32(indices[idx * uniforms.last_index_dimension + i].x);
        ${Qu(n.length,!1)}
      }
      ${Yu(t,g.type.value,!1)}
    }
    return;
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  var indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${Qu(n.length,!0)}
  }
  ${Yu(t,g.type.value,!0)}
  }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:a}),getShaderSource:s}},Iw=e=>Pe({reduction:e.reduction}),Sw=(e,t)=>{e.compute(Ng(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),FS=Q(()=>{"use strict";fe(),me(),et(),ge(),zg=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Rg=(e,t,n)=>{t.every(u=>u>=0&&u<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(n).fill(1);return t.forEach((u,p)=>i[u]=e[p]),i},Bg=(e,t,n,i,u,p)=>{let[l,d,o]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],r=e[0].dims.length;if(l>0&&e.length>l&&e[l].dims.length>0)e[l].getFloat32Array().forEach(a=>p.push(a));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0){if(e[d].getFloat32Array().forEach(a=>i.push(a)),i.length!==0&&i.length!==r&&n>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");zg(i,t),t.axes.length>0&&Rg(i,t.axes,r).forEach((a,s)=>i[s]=a)}if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0&&(e[o].getBigInt64Array().forEach(a=>u.push(Number(a))),u.length!==0&&u.length!==r&&n>=18&&u.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(u.length!==0&&u.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof u<"u"&&i.length>0&&u.length>r)throw new Error("Resize requires only of scales or sizes to be specified")},el=(e,t,n,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${n}));
  let fract = ${i}(big % (${n})) / ${i}(${n});
  return whole + fract;
`,Mg=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${el("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${el("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Fg=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",jg=(e,t,n)=>{let i=new Array(n).fill(0).concat(new Array(n).fill(1)),u=e.length===0?i:e.slice();return t.length>0?(t.forEach((p,l)=>{i[p]=u[l],i[l+n]=u[t.length+l]}),i):u},Lg=(e,t,n,i)=>{let u=[];if(n.length>0)if(i.length>0){if(e.forEach(p=>u.push(p)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((p,l)=>u[p]=n[l])}else n.forEach(p=>u.push(p));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");u=e.map((p,l)=>Math.round(p*t[l]))}return u},Ug=(e,t,n)=>{let i=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(p=>t[p]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(p=>t[p]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let u=e.slice();return n.axes.length>0?(n.axes.forEach(p=>t[p]=i),n.axes.forEach(p=>u[p]=Math.round(e[p]*t[p]))):(t.fill(i,0,t.length),u.forEach((p,l)=>u[l]=Math.round(p*t[l]))),u},Vg=(e,t,n,i,u)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${se("uniforms.scales","i",i)};
        var roi_low = ${se("uniforms.roi","i",u)};
        var roi_hi = ${se("uniforms.roi",`i + ${t.length}`,u)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${se("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${se("uniforms.output_shape","i",n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,qg=(e,t,n,i,u,p,l)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${se("uniforms.scales","i",u)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${se("uniforms.roi","i",p)};
          var roi_hi = ${se("uniforms.roi",`i + ${n.length}`,p)};
          var input_shape_i = ${se("uniforms.input_shape","i",n.length)};
          var output_shape_i = ${se("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${l} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Gg=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${se("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,tl=(e,t,n,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",Wg=(e,t,n,i,u)=>{let[p,l,d,o]=n.length===2?[-1,0,1,-1]:[0,2,3,1],r=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${r} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",l,`max(0, min(row, ${n[l]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(col, ${n[d]} - 1))`)};
      ${tl(e,o,p,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${r} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${r} = originalIndices[${l}];
      var col:${r} = originalIndices[${d}];
      ${i?`if (row < 0 || row > (${n[l]} - 1) || col < 0 || col > (${n[d]} - 1)) {
        return ${u};
      }`:""};
      row = max(0, min(row, ${n[l]} - 1));
      col = max(0, min(col, ${n[d]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${o}])`:"0"};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${p}])`:"0"};
      var x11: ${r} = getInputValue(batch, channel, row1, col1);
      var x12: ${r} = getInputValue(batch, channel, row1, col2);
      var x21: ${r} = getInputValue(batch, channel, row2, col1);
      var x22: ${r} = getInputValue(batch, channel, row2, col2);
      var dx1: ${r} = abs(row - ${r}(row1));
      var dx2: ${r} = abs(${r}(row2) - row);
      var dy1: ${r} = abs(col - ${r}(col1));
      var dy2: ${r} = abs(${r}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Hg=(e,t,n,i,u,p,l,d,o,r)=>{let a=n.length===2,s=!0,[c,f]=a?[0,1]:s?[2,3]:[1,2],h=e.type.value,g=_=>{let w=_===c?"row":"col";return`
      fn ${w}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${h} {
        var output_index = ${t.indicesGet("output_indices",_)};
        var originalIdx: ${h} = getOriginalCoordinateFromResizedCoordinate(output_index, ${u[_]},
        ${i[_]}, ${n[_]}, ${p[_]}, ${p[_]} + ${n.length});
        var fractOriginalIdx: ${h} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${d} && (originalIdx < 0 || originalIdx > (${n[_]} - 1))) {
          return ${o};
        }
        var data: array<${h}, 4> = array<${h}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${w}: ${h} = originalIdx + ${h}(i);
          if (${w} < 0 || ${w} >= ${n[_]}) {
            ${r?`coefs[i + 1] = 0.0;
                        continue;`:d?`return ${o};`:`${w} = max(0, min(${w}, ${n[_]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",_,`u32(${w})`)};
          data[i + 1] = ${_===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${g(c)};
    ${g(f)};
  fn getCubicInterpolationCoefs(s: ${h}) -> array<${h}, 4> {
    var absS = abs(s);
    var coeffs: array<${h}, 4> = array<${h}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${h} = 1.0 - absS;
    var twoMinusAbsS: ${h} = 2.0 - absS;
    var onePlusAbsS: ${h} = 1.0 + absS;
    coeffs[0] = ((${l} * onePlusAbsS - 5 * ${l}) * onePlusAbsS + 8 * ${l}) * onePlusAbsS - 4 * ${l};
    coeffs[1] = ((${l} + 2) * absS - (${l} + 3)) * absS * absS + 1;
    coeffs[2] = ((${l} + 2) * oneMinusAbsS - (${l} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${l} * twoMinusAbsS - 5 * ${l}) * twoMinusAbsS + 8 * ${l}) * twoMinusAbsS - 4 * ${l};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${h}, 4>, coefs: array<${h}, 4>) -> ${h} {
    var coefsSum: ${h} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${h} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Kg=(e,t,n,i,u)=>{let[p,l,d,o,r]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],a=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${a} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",l,`max(0, min(depth, ${n[l]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(height, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(width, ${n[o]} - 1))`)};
      ${tl(e,r,p,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${a} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${a} = originalIndices[${l}];
      var height:${a} = originalIndices[${d}];
      var width:${a} = originalIndices[${o}];
      ${i?`if (depth < 0 || depth > (${n[l]} - 1) || height < 0 || height > (${n[d]} - 1) || width < 0 || (width > ${n[o]} - 1)) {
      return ${u};
        }`:""};

    depth = max(0, min(depth, ${n[l]} - 1));
      height = max(0, min(height, ${n[d]} - 1));
      width = max(0, min(width, ${n[o]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${r}])`:"0"};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${p}])`:"0"};

      var x111: ${a} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${a} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${a} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${a} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${a} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${a} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${a} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${a} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${a} = abs(depth - ${a}(depth1));
      var dx2: ${a} = abs(${a}(depth2) - depth);
      var dy1: ${a} = abs(height - ${a}(height1));
      var dy2: ${a} = abs(${a}(height2) - height);
      var dz1: ${a} = abs(width - ${a}(width1));
      var dz2: ${a} = abs(${a}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Xg=(e,t,n,i,u,p)=>{let l=e.dims,d=jg(p,t.axes,l.length),o=Lg(l,i,u,t.axes),r=i.slice();i.length===0&&(r=l.map((b,v)=>b===0?1:o[v]/b),t.keepAspectRatioPolicy!=="stretch"&&(o=Ug(l,r,t)));let a=oe("output",e.dataType,o.length),s=q("input",e.dataType,l.length),c=F.size(o),f=l.length===o.length&&l.every((b,v)=>b===o[v]),h=t.coordinateTransformMode==="tf_crop_and_resize",g=t.extrapolationValue,_=s.type.value,w=b=>`
      ${f?"":`
      ${Mg(t.coordinateTransformMode,_)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Gg(s,l)};
              ${Fg(t.nearestMode,n,_)};
              ${qg(s,a,l,o,r.length,d.length,h)};
              `;case"linear":return`
              ${Vg(a,l,o,r.length,d.length)};
              ${(()=>{if(l.length===2||l.length===4)return`${Wg(s,a,l,h,g)}`;if(l.length===3||l.length===5)return`${Kg(s,a,l,h,g)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(l.length===2||l.length===4)return`${Hg(s,a,l,o,r,d,t.cubicCoeffA,h,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${b.registerUniform("output_size","u32").registerUniform("scales","f32",r.length).registerUniform("roi","f32",d.length).declareVariables(s,a)}
      ${b.mainStart()}
        ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${f?"output[global_idx] = input[global_idx];":`
        let output_indices = ${a.offsetToIndices("global_idx")};
        var input_indices: ${s.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${s.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${l.length===2||l.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${r.length>0?t.mode==="cubic"?r:r.length:""}|${u.length>0?u:""}|${d.length>0?d:""}|${f}|${t.mode==="nearest"?l.length:l}`,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},{type:1,data:r},{type:1,data:d},...le(l,o)]})}},Zg=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Ow=(e,t)=>{let n=[],i=[],u=[],p=Zg(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Bg(e.inputs,t,p,n,i,u),e.compute(Xg(e.inputs[0],t,p,n,i,u),{inputs:[0]})},Ew=e=>{let t=e.antialias,n=e.axes,i=e.coordinateTransformMode,u=e.cubicCoeffA,p=e.excludeOutside!==0,l=e.extrapolationValue,d=e.keepAspectRatioPolicy,o=e.mode,r=e.nearestMode===""?"simple":e.nearestMode;return Pe({antialias:t,axes:n,coordinateTransformMode:i,cubicCoeffA:u,excludeOutside:p,extrapolationValue:l,keepAspectRatioPolicy:d,mode:o,nearestMode:r})}}),jS=Q(()=>{"use strict";fe(),me(),ge(),Jg=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],i=e[2];if(t.dataType!==n.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let u=t.dims[t.dims.length-1],p=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==u)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==p)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==u)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let l=e[3];if(l.dims.length!==1)throw new Error("Beta must be 1D");if(l.dims[l.dims.length-1]!==u)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let l=e[4];if(l.dims.length!==1)throw new Error("Bias must be 1D");if(l.dims[l.dims.length-1]!==u)throw new Error("Bias must have the same hidden size as input")}},Qg=(e,t,n,i)=>{let u=t.simplified,p=e[0].dims,l=F.size(p),d=p,o=l,r=p.slice(-1)[0],a=i?p.slice(0,-1).concat(1):[],s=!u&&e.length>3,c=e.length>4,f=i&&n>1,h=i&&n>2,g=n>3,_=64,w=Je(r),b=[{type:12,data:o},{type:12,data:w},{type:12,data:r},{type:1,data:t.epsilon}],v=T=>{let S=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],O=[q("x",e[0].dataType,e[0].dims,w),q("skip",e[1].dataType,e[1].dims,w),q("gamma",e[2].dataType,e[2].dims,w)];s&&O.push(q("beta",e[3].dataType,e[3].dims,w)),c&&O.push(q("bias",e[4].dataType,e[4].dims,w)),O.push(oe("output",e[0].dataType,d,w)),f&&O.push(oe("mean_output",1,a)),h&&O.push(oe("inv_std_output",1,a)),g&&O.push(oe("input_skip_bias_sum",e[0].dataType,d,w));let A=ot(e[0].dataType),P=ot(1,w);return`

      ${T.registerUniforms(S).declareVariables(...O)}
      var<workgroup> sum_shared : array<${P}, ${_}>;
      var<workgroup> sum_squared_shared : array<${P}, ${_}>;

      ${T.mainStart([_,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${_};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${_};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${_-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${c?"bias[offset1d + i]":A+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${g?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${ai(A,w,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${_};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${jr("sum",w)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${jr("square_sum",w)} / f32(uniforms.hidden_size) ${u?"":"- mean * mean"} + uniforms.epsilon);
        ${f?"mean_output[global_idx] = mean;":""}
        ${h?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${u?"":`- ${A}(mean)`}) *
            ${A}(inv_std_dev) * gamma[offset1d + i]
            ${s?"+ beta[offset1d + i]":""};
        }
      }`},x=[{dims:d,dataType:e[0].dataType}];return n>1&&x.push({dims:a,dataType:1}),n>2&&x.push({dims:a,dataType:1}),n>3&&x.push({dims:p,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${w};${f};${h};${g}`,inputDependencies:e.map((T,S)=>"type")},getShaderSource:v,getRunData:()=>({outputs:x,dispatchGroup:{x:Math.ceil(o/r)},programUniforms:b})}},Aw=(e,t)=>{Jg(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(Qg(e.inputs,t,e.outputCount,!1),{outputs:n})}}),LS=Q(()=>{"use strict";fe(),me(),et(),ge(),Yg=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},Wi=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>n.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>n.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},eb=(e,t)=>{if(e.length>1){let n=Wi(e,1),i=Wi(e,2),u=Wi(e,3);return u.length===0&&(u=[...Array(e[0].dims.length).keys()]),Pe({starts:n,ends:i,axes:u})}else return t},rl=(e,t,n,i,u)=>{let p=e;return e<0&&(p+=n[i[t]]),u[t]<0?Math.max(0,Math.min(p,n[i[t]]-1)):Math.max(0,Math.min(p,n[i[t]]))},tb=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length}; i >= 0; i--) {
            let input_shape_i = ${se("uniforms.input_shape","i",n.length)};
            let steps_i = ${se("uniforms.steps","i",n.length)};
            let signs_i = ${se("uniforms.signs","i",n.length)};
            let starts_i = ${se("uniforms.starts","i",n.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,rb=(e,t)=>{let n=e[0].dims,i=F.size(n),u=t.axes.length>0?F.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],p=Wi(e,4);p.forEach(w=>w!==0||(()=>{throw new Error("step cannot be 0")})),p.length===0&&(p=Array(u.length).fill(1));let l=t.starts.map((w,b)=>rl(w,b,n,u,p)),d=t.ends.map((w,b)=>rl(w,b,n,u,p));if(u.length!==l.length||u.length!==d.length)throw new Error("start, ends and axes should have the same number of elements");if(u.length!==n.length)for(let w=0;w<n.length;++w)u.includes(w)||(l.splice(w,0,0),d.splice(w,0,n[w]),p.splice(w,0,1));let o=p.map(w=>Math.sign(w));p.forEach((w,b,v)=>{if(w<0){let x=(d[b]-l[b])/w,T=l[b],S=T+x*p[b];l[b]=S,d[b]=T,v[b]=-w}});let r=n.slice(0);u.forEach((w,b)=>{r[w]=Math.ceil((d[w]-l[w])/p[w])});let a={dims:r,dataType:e[0].dataType},s=oe("output",e[0].dataType,r.length),c=q("input",e[0].dataType,e[0].dims.length),f=F.size(r),h=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:l.length},{name:"signs",type:"i32",length:o.length},{name:"steps",type:"u32",length:p.length}],g=[{type:12,data:f},{type:12,data:l},{type:6,data:o},{type:12,data:p},...le(e[0].dims,r)],_=w=>`
      ${w.registerUniforms(h).declareVariables(c,s)}
        ${tb(c,s,n)}
        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${s.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${s.setByOffset("global_idx",c.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${o.length}_${l.length}_${p.length}`,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:[a],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:g})}},kw=(e,t)=>{Yg(e.inputs,t);let n=eb(e.inputs,t);e.compute(rb(e.inputs,n),{inputs:[0]})},Pw=e=>{let t=e.starts,n=e.ends,i=e.axes;return Pe({starts:t,ends:n,axes:i})}}),US=Q(()=>{"use strict";fe(),me(),et(),Lr(),ge(),nb=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},ib=(e,t)=>{let n=e.inputs[0],i=n.dims,u=F.size(i),p=i.length,l=F.normalizeAxis(t.axis,p),d=l<i.length-1,o,r=[];d?(r=Array.from({length:p},(O,A)=>A),r[l]=p-1,r[p-1]=l,o=e.compute(Ot(n,r),{inputs:[n],outputs:[-1]})[0]):o=n;let a=o.dims,s=a[p-1],c=u/s,f=Je(s),h=s/f,g=64;c===1&&(g=256);let _=(O,A)=>A===4?`max(max(${O}.x, ${O}.y), max(${O}.z, ${O}.w))`:A===2?`max(${O}.x, ${O}.y)`:A===3?`max(max(${O}.x, ${O}.y), ${O}.z)`:O,w=q("x",o.dataType,o.dims,f),b=oe("result",o.dataType,o.dims,f),v=w.type.value,x=ot(o.dataType)==="f32"?`var threadMax = ${v}(-3.402823e+38f);`:`var threadMax = ${v}(-65504.0h);`,T=O=>`
      var<workgroup> rowMaxShared : ${v};
      var<workgroup> rowSumShared : ${v};
      var<workgroup> threadShared : array<${v}, ${g}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${v} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${v}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${O.registerUniform("packedCols","i32").declareVariables(w,b)}
      ${O.mainStart(g)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${g};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${x}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${v}(${_("threadShared[0]",f)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${v}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${v}(${jr("threadShared[0]",f)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,S=e.compute({name:"Softmax",shaderCache:{hint:`${f};${g}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:a,dataType:o.dataType}],dispatchGroup:{x:c},programUniforms:[{type:6,data:h}]}),getShaderSource:T},{inputs:[o],outputs:[d?-1:0]})[0];d&&e.compute(Ot(S,r),{inputs:[S]})},Dw=(e,t)=>{nb(e.inputs),ib(e,t)},Cw=e=>Pe({axis:e.axis})}),VS=Q(()=>{"use strict";fe(),me(),ge(),nl=e=>Array.from(e.getBigInt64Array(),Number),ob=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(nl(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},ab=(e,t)=>{let n=[];for(let i=0;i<e.length;++i)n.push(e[i]*t[i]);return n},sb=(e,t)=>{let n=e[0].dims,i=t??nl(e[1]),u=ab(n,i),p=F.size(u),l=e[0].dataType,d=q("input",l,n.length),o=oe("output",l,u.length),r=a=>`
      const inputShape = ${d.indices(...n)};
      ${a.registerUniform("output_size","u32").declareVariables(d,o)}
      ${a.mainStart()}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${o.offsetToIndices("global_idx")};
      var input_indices: ${d.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${d.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${o.indicesGet("output_indices","i")}  % input_dim_i;

        ${d.indicesSet("input_indices","i","input_dim_value")}
      }
      ${o.setByOffset("global_idx",d.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...le(e[0].dims,u)]}),getShaderSource:r}},Nw=e=>{ob(e.inputs),e.compute(sb(e.inputs),{inputs:[0]})}}),qS=Q(()=>{"use strict";fe(),me(),ge(),ub=(e,t,n,i,u)=>{let p=oe("output_data",u,n.length,4),l=q("a_data",t[1].dataType,t[1].dims.length,4),d=q("b_data",t[2].dataType,t[2].dims.length,4),o=q("c_data",t[0].dataType,t[0].dims.length,4),r,a=(s,c,f)=>`select(${c}, ${s}, ${f})`;if(!i)r=p.setByOffset("global_idx",a(l.getByOffset("global_idx"),d.getByOffset("global_idx"),o.getByOffset("global_idx")));else{let s=(c,f,h="")=>{let g=`a_data[index_a${f}][component_a${f}]`,_=`b_data[index_b${f}][component_b${f}]`,w=`bool(c_data[index_c${f}] & (0xffu << (component_c${f} * 8)))`;return`
            let output_indices${f} = ${p.offsetToIndices(`global_idx * 4u + ${f}u`)};
            let offset_a${f} = ${l.broadcastedIndicesToOffset(`output_indices${f}`,p)};
            let offset_b${f} = ${d.broadcastedIndicesToOffset(`output_indices${f}`,p)};
            let offset_c${f} = ${o.broadcastedIndicesToOffset(`output_indices${f}`,p)};
            let index_a${f} = offset_a${f} / 4u;
            let index_b${f} = offset_b${f} / 4u;
            let index_c${f} = offset_c${f} / 4u;
            let component_a${f} = offset_a${f} % 4u;
            let component_b${f} = offset_b${f} % 4u;
            let component_c${f} = offset_c${f} % 4u;
            ${c}[${f}] = ${h}(${a(g,_,w)});
          `};u===9?r=`
            var data = vec4<u32>(0);
            ${s("data",0,"u32")}
            ${s("data",1,"u32")}
            ${s("data",2,"u32")}
            ${s("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:r=`
            ${s("output_data[global_idx]",0)}
            ${s("output_data[global_idx]",1)}
            ${s("output_data[global_idx]",2)}
            ${s("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(o,l,d,p)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`},lb=e=>{let t=e[1].dims,n=e[2].dims,i=e[0].dims,u=e[1].dataType,p=!(F.areEqual(t,n)&&F.areEqual(n,i)),l=t,d=F.size(t);if(p){let r=si.calcShape(si.calcShape(t,n,!1),i,!1);if(!r)throw new Error("Can't perform where op on the given tensors");l=r,d=F.size(l)}let o=Math.ceil(d/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:r=>ub(r,e,l,p,u),getRunData:()=>({outputs:[{dims:l,dataType:u}],dispatchGroup:{x:Math.ceil(d/64/4)},programUniforms:[{type:12,data:o},...le(i,t,n,l)]})}},zw=e=>{e.compute(lb(e.inputs))}}),GS=Q(()=>{"use strict";oS(),Fl(),aS(),sS(),uS(),lS(),dS(),mS(),bS(),yS(),wS(),_S(),vS(),xS(),$S(),TS(),IS(),SS(),OS(),ES(),AS(),kS(),PS(),DS(),CS(),tw(),NS(),zS(),RS(),BS(),MS(),Ml(),FS(),aw(),jS(),LS(),US(),iw(),VS(),Lr(),jl(),qS(),Rw=new Map([["Abs",[Ay]],["Acos",[ky]],["Acosh",[Py]],["Add",[p0]],["ArgMax",[Iy,hl]],["ArgMin",[Ty,hl]],["Asin",[Dy]],["Asinh",[Cy]],["Atan",[Ny]],["Atanh",[zy]],["Attention",[Sy]],["AveragePool",[mw,hw]],["BatchNormalization",[Oy]],["BiasAdd",[Ey]],["BiasSplitGelu",[d0]],["Cast",[By,Ry]],["Ceil",[Fy]],["Clip",[My]],["Concat",[v0,x0]],["Conv",[_l,wl]],["ConvTranspose",[D0,P0]],["Cos",[jy]],["Cosh",[Ly]],["CumSum",[C0,N0]],["DepthToSpace",[z0,R0]],["DequantizeLinear",[xw,$w]],["Div",[c0]],["Einsum",[B0,M0]],["Elu",[Uy,Ji]],["Equal",[f0]],["Erf",[Vy]],["Exp",[qy]],["Expand",[F0]],["FastGelu",[j0]],["Floor",[Gy]],["FusedConv",[_l,wl]],["Gather",[U0,L0]],["GatherElements",[K0,H0]],["GatherBlockQuantized",[G0,W0]],["GatherND",[V0,q0]],["Gelu",[Wy]],["Gemm",[Z0,X0]],["GlobalAveragePool",[bw,gw]],["GlobalMaxPool",[vw,_w]],["Greater",[b0]],["GreaterOrEqual",[w0]],["GridSample",[J0,Q0]],["GroupQueryAttention",[sw]],["HardSigmoid",[e0,Yy]],["InstanceNormalization",[uw]],["LayerNormalization",[lw]],["LeakyRelu",[Hy,Ji]],["Less",[y0]],["LessOrEqual",[_0]],["Log",[u0]],["MatMul",[dw]],["MatMulNBits",[pw,cw]],["MaxPool",[yw,ww]],["Mul",[h0]],["MultiHeadAttention",[ew,Y0]],["Neg",[Xy]],["Not",[Ky]],["Pad",[fw]],["Pow",[m0]],["QuickGelu",[l0,Ji]],["Range",[Tw]],["Reciprocal",[Zy]],["ReduceMin",[wy]],["ReduceMean",[hy]],["ReduceMax",[yy]],["ReduceSum",[vy]],["ReduceProd",[_y]],["ReduceL1",[my]],["ReduceL2",[gy]],["ReduceLogSum",[$y]],["ReduceLogSumExp",[by]],["ReduceSumSquare",[xy]],["Relu",[Jy]],["Resize",[Ow,Ew]],["RotaryEmbedding",[ow]],["ScatterND",[Sw,Iw]],["Sigmoid",[Qy]],["Sin",[t0]],["Sinh",[r0]],["Slice",[kw,Pw]],["SkipLayerNormalization",[Aw]],["Split",[rw,nw]],["Sqrt",[n0]],["Softmax",[Dw,Cw]],["Sub",[g0]],["Tan",[i0]],["Tanh",[o0]],["ThresholdedRelu",[s0,Ji]],["Tile",[Nw]],["Transpose",[ry,ny]],["Where",[zw]]])}),WS=Q(()=>{"use strict";sr(),Or(),ge(),Bw=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,i,u){ar(e.programInfo.name);let p=this.backend.device,l=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let d=[];for(let r of t)d.push({binding:d.length,resource:{buffer:r.buffer}});for(let r of n)d.push({binding:d.length,resource:{buffer:r.buffer}});u&&d.push({binding:d.length,resource:u});let o=p.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:d,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let r={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:o,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(r)}l.setPipeline(e.computePipeline),l.setBindGroup(0,o),l.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),jt(e.programInfo.name)}dispose(){}build(e,t){ar(e.name);let n=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(r=>{n.features.has(r.feature)&&i.push(`enable ${r.extension};`)});let u=ty(t,this.backend.device.limits),p=e.getShaderSource(u),l=`${i.join(`
`)}
${u.additionalImplementations}
${p}`,d=n.createShaderModule({code:l,label:e.name});ve("verbose",()=>`[WebGPU] ${e.name} shader code: ${l}`);let o=n.createComputePipeline({compute:{module:d,entryPoint:"main"},layout:"auto",label:e.name});return jt(e.name),{programInfo:e,computePipeline:o,uniformVariablesInfo:u.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,u=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=u&&n<=u&&i<=u)return[t,n,i];let p=t*n*i,l=Math.ceil(Math.sqrt(p));if(l>u){if(l=Math.ceil(Math.cbrt(p)),l>u)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[l,l,l]}else return[l,l,1]}}}),Mw={};li(Mw,{WebGpuBackend:()=>Fw});HS=Q(()=>{"use strict";sr(),fe(),Or(),Zb(),nS(),GS(),WS(),db=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let i=0;i<e.length;++i){let u=e[i].dataType;switch(t[i]){case"none":{n.push("");break}case"type":{n.push(`${u}`);break}case"rank":{let p=e[i].dims.length;n.push(`${u};${p}`);break}case"dims":{let p=e[i].dims.join(",");n.push(`${u};${p}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return n.join("|")},pb=(e,t,n)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+n+`:${db(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},cb=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Fw=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},u=p=>t.features.has(p)&&n.push(p)&&!0;u("chromium-experimental-timestamp-query-inside-passes")||u("timestamp-query"),u("shader-f16"),u("subgroups"),this.device=await t.requestDevice(i),this.adapterInfo=new cb(t.info||await t.requestAdapterInfo()),this.gpuDataManager=Yb(this),this.programManager=new Bw(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Nl(e.logLevel,!!e.debug),this.device.onuncapturederror=p=>{p.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${p.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;ar(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let u=n[i],p=u.kernelId,l=this.kernels.get(p),d=l.kernelType,o=l.kernelName,r=u.programName,a=u.inputTensorViews,s=u.outputTensorViews,c=t[i*2],f=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=c);let h=Number(c-this.queryTimeBase),g=Number(f-this.queryTimeBase);if(!Number.isSafeInteger(h)||!Number.isSafeInteger(g))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:a.map(_=>({dims:_.dims,dataType:Sr(_.dataType)})),outputsMetadata:s.map(_=>({dims:_.dims,dataType:Sr(_.dataType)})),kernelId:p,kernelType:d,kernelName:o,programName:r,startTime:h,endTime:g});else{let _="";a.forEach((b,v)=>{_+=`input[${v}]: [${b.dims}] | ${Sr(b.dataType)}, `});let w="";s.forEach((b,v)=>{w+=`output[${v}]: [${b.dims}] | ${Sr(b.dataType)}, `}),console.log(`[profiling] kernel "${p}|${d}|${o}|${r}" ${_}${w}execution time: ${g-h} ns`)}to("GPU",`${r}::${c}::${f}`)}e.unmap(),this.pendingQueries.delete(e)}),jt()}run(e,t,n,i,u,p){ar(e.name);let l=[];for(let b=0;b<t.length;++b){let v=t[b].data;if(v===0)continue;let x=this.gpuDataManager.get(v);if(!x)throw new Error(`no GPU data for input: ${v}`);l.push(x)}let{outputs:d,dispatchGroup:o,programUniforms:r}=e.getRunData(t),a=n.length===0?d.map((b,v)=>v):n;if(a.length!==d.length)throw new Error(`Output size ${a.length} must be equal to ${d.length}.`);let s=[],c=[];for(let b=0;b<d.length;++b){if(!Number.isInteger(a[b])||a[b]<-3||a[b]>=p)throw new Error(`Invalid output index: ${a[b]}`);if(a[b]===-3)continue;let v=a[b]===-1,x=a[b]===-2,T=v||x?u(d[b].dataType,d[b].dims):i(a[b],d[b].dataType,d[b].dims);if(s.push(T),T.data===0)continue;let S=this.gpuDataManager.get(T.data);if(!S)throw new Error(`no GPU data for output: ${T.data}`);if(v&&this.temporaryData.push(S),x){let O=this.kernelPersistentData.get(this.currentKernelId);O||(O=[],this.kernelPersistentData.set(this.currentKernelId,O)),O.push(S)}c.push(S)}if(l.length!==t.length||c.length!==s.length){if(c.length===0)return jt(e.name),s;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let f;if(r){let b=0,v=[];r.forEach(O=>{let A=typeof O.data=="number"?[O.data]:O.data;if(A.length===0)return;let P=O.type===10?2:4,C,R;O.type===10?(R=A.length>4?16:A.length>2?8:A.length*P,C=A.length>4?16:P*A.length):(R=A.length<=2?A.length*P:16,C=16),b=Math.ceil(b/R)*R,v.push(b);let N=O.type===10?8:4;b+=A.length>4?Math.ceil(A.length/N)*C:A.length*P});let x=16;b=Math.ceil(b/x)*x;let T=new ArrayBuffer(b);r.forEach((O,A)=>{let P=v[A],C=typeof O.data=="number"?[O.data]:O.data;if(O.type===6)new Int32Array(T,P,C.length).set(C);else if(O.type===12)new Uint32Array(T,P,C.length).set(C);else if(O.type===10)new Uint16Array(T,P,C.length).set(C);else if(O.type===1)new Float32Array(T,P,C.length).set(C);else throw new Error(`Unsupported uniform type: ${Sr(O.type)}`)});let S=this.gpuDataManager.create(b,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(S.buffer,0,T,0,b),this.gpuDataManager.release(S.id),f={offset:0,size:b,buffer:S.buffer}}let h=this.programManager.normalizeDispatchGroupSize(o),g=h[1]===1&&h[2]===1,_=pb(e,t,g),w=this.programManager.getArtifact(_);if(w||(w=this.programManager.build(e,h),this.programManager.setArtifact(_,w),ve("info",()=>`[artifact] key: ${_}, programName: ${e.name}`)),r&&w.uniformVariablesInfo){if(r.length!==w.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${w.uniformVariablesInfo.length}, got ${r.length} in program "${w.programInfo.name}".`);for(let b=0;b<r.length;b++){let v=r[b],x=v.type,T=typeof v.data=="number"?1:v.data.length,[S,O]=w.uniformVariablesInfo[b];if(x!==S||T!==O)throw new Error(`Uniform variable ${b} mismatch: expect type ${S} with size ${O}, got type ${x} with size ${T} in program "${w.programInfo.name}".`)}}if(ve("info",()=>`[ProgramManager] run "${e.name}" (key=${_}) with ${h[0]}x${h[1]}x${h[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let b={kernelId:this.currentKernelId,programName:w.programInfo.name,inputTensorViews:t,outputTensorViews:s};this.pendingKernels.push(b),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(b)}return this.programManager.run(w,l,c,h,f),jt(e.name),s}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,i){let u=Rw.get(e);if(!u)throw new Error(`kernel not implemented: ${e}`);let p={kernelType:e,kernelName:i,kernelEntry:u[0],attributes:[u[1],n]};this.kernels.set(t,p)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let u=i.kernelType,p=i.kernelName,l=i.kernelEntry,d=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${u}] ${p}" is not allowed to be called recursively`);this.currentKernelId=e,d[0]&&(d[1]=d[0](d[1]),d[0]=void 0),ve("info",()=>`[WebGPU] Start to run kernel "[${u}] ${p}"...`);let o=this.env.debug;this.temporaryData=[];try{return o&&this.device.pushErrorScope("validation"),l(t,d[1]),0}catch(r){return n.push(Promise.resolve(`[WebGPU] Kernel "[${u}] ${p}" failed. ${r}`)),1}finally{o&&n.push(this.device.popErrorScope().then(r=>r?`GPU validation error for kernel "[${u}] ${p}": ${r.message}`:null));for(let r of this.temporaryData)this.gpuDataManager.release(r.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,i){let u=this.sessionExternalDataMapping.get(e);u||(u=new Map,this.sessionExternalDataMapping.set(e,u));let p=u.get(t),l=this.gpuDataManager.registerExternalBuffer(n,i,p);return u.set(t,[l,n]),l}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let i=await pl(this,e,t);return zl(i.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ve("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ve("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ve("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let i=0;i<n;i++){let u=this.getComputePassEncoder(),p=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),u.setPipeline(p.computePipeline),u.setBindGroup(0,p.bindGroup),u.dispatchWorkgroups(...p.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),jw={};li(jw,{init:()=>Lw});KS=Q(()=>{"use strict";fe(),Or(),me(),rS(),va=class Uw{constructor(t,n,i,u){this.module=t,this.dataType=n,this.data=i,this.dims=u}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(F.size(t)!==F.size(this.dims))throw new Error("Invalid new shape");return new Uw(this.module,this.dataType,this.data,t)}},fb=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.PTR_SIZE,u=n/e.PTR_SIZE,p=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*u++,p));let l=Number(e.getValue(i*u++,p));this.outputCount=Number(e.getValue(i*u++,p)),this.customDataOffset=Number(e.getValue(i*u++,"*")),this.customDataSize=Number(e.getValue(i*u++,p));let d=[];for(let o=0;o<l;o++){let r=Number(e.getValue(i*u++,p)),a=Number(e.getValue(i*u++,"*")),s=Number(e.getValue(i*u++,p)),c=[];for(let f=0;f<s;f++)c.push(Number(e.getValue(i*u++,p)));d.push(new va(e,r,a,c))}this.inputs=d}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(l=>typeof l=="number"?this.inputs[l]:l)??this.inputs,i=t?.outputs??[],u=(l,d,o)=>new va(this.module,d,this.output(l,o),o),p=(l,d)=>{let o=hn(l,d);if(!o)throw new Error(`Unsupported data type: ${l}`);let r=o>0?this.backend.gpuDataManager.create(o).id:0;return new va(this.module,l,r,d)};return this.backend.run(e,n,i,u,p,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let i=this.module.PTR_SIZE,u=i===4?"i32":"i64",p=this.module.stackAlloc((1+t.length)*i);this.module.setValue(p,t.length,u);for(let l=0;l<t.length;l++)this.module.setValue(p+i*(l+1),t[l],u);return this.module._JsepOutput(this.opKernelContext,e,p)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(n)}}},Lw=async(e,t,n,i)=>{let u=t.jsepInit;if(!u)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let p=(HS(),eo(Mw)).WebGpuBackend,l=new p;await l.initialize(n,i),u("webgpu",[l,d=>l.alloc(Number(d)),d=>l.free(d),(d,o,r,a=!1)=>{if(a)ve("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(d)}, dst=${Number(o)}, size=${Number(r)}`),l.memcpy(Number(d),Number(o));else{ve("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(d)}, gpuDataId=${Number(o)}, size=${Number(r)}`);let s=t.HEAPU8.subarray(Number(d>>>0),Number(d>>>0)+Number(r));l.upload(Number(o),s)}},async(d,o,r)=>{ve("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${d}, dataOffset=${o}, size=${r}`),await l.download(Number(d),()=>t.HEAPU8.subarray(Number(o)>>>0,Number(o+r)>>>0))},(d,o,r)=>l.createKernel(d,Number(o),r,t.UTF8ToString(t._JsepGetNodeName(Number(o)))),d=>l.releaseKernel(d),(d,o,r,a)=>{ve("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${d}, contextDataOffset=${o}`);let s=new fb(t,l,Number(o));return l.computeKernel(Number(d),s,a)},()=>l.captureBegin(),()=>l.captureEnd(),()=>l.replay()])}else{let p=new Qb(n);u("webnn",[p,()=>p.reserveTensorId(),l=>p.releaseTensorId(l),async(l,d,o,r,a)=>p.ensureTensor(l,d,o,r,a),(l,d)=>{p.uploadTensor(l,d)},async(l,d)=>p.downloadTensor(l,d)])}}}),Vw=Q(()=>{"use strict";YI(),eS(),fe(),wn(),kl(),Wb(),hb=(e,t)=>{Le()._OrtInit(e,t)!==0&&Ne("Can't initialize onnxruntime.")},Wl=async e=>{hb(e.wasm.numThreads,Oa(e.logLevel))},Hl=async(e,t)=>{Le().asyncInit?.();{let n=(KS(),eo(jw)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let i=e.webgpu.adapter;if(i){if(typeof i.limits!="object"||typeof i.features!="object"||typeof i.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let u=e.webgpu.powerPreference;if(u!==void 0&&u!=="low-power"&&u!=="high-performance")throw new Error(`Invalid powerPreference setting: "${u}"`);let p=e.webgpu.forceFallbackAdapter;if(p!==void 0&&typeof p!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${p}"`);if(i=await navigator.gpu.requestAdapter({powerPreference:u,forceFallbackAdapter:p}),!i)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await n("webgpu",Le(),e,i)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await n("webnn",Le(),e)}}},Mr=new Map,mb=e=>{let t=Le(),n=t.stackSave();try{let i=t.PTR_SIZE,u=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,u,u+i)!==0&&Ne("Can't get session input/output count.");let p=i===4?"i32":"i64";return[Number(t.getValue(u,p)),Number(t.getValue(u+i,p))]}finally{t.stackRestore(n)}},il=(e,t)=>{let n=Le(),i=n.stackSave(),u=0;try{let p=n.PTR_SIZE,l=n.stackAlloc(2*p);n._OrtGetInputOutputMetadata(e,t,l,l+p)!==0&&Ne("Can't get session input/output metadata.");let d=Number(n.getValue(l,"*"));u=Number(n.getValue(l+p,"*"));let o=n.HEAP32[u/4];if(o===0)return[d,0];let r=n.HEAPU32[u/4+1],a=[];for(let s=0;s<r;s++){let c=Number(n.getValue(u+8+s*p,"*"));a.push(c!==0?n.UTF8ToString(c):Number(n.getValue(u+8+(s+r)*p,"*")))}return[d,o,a]}finally{n.stackRestore(i),u!==0&&n._OrtFree(u)}},Da=e=>{let t=Le(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},Kl=async(e,t)=>{let n,i,u=Le();Array.isArray(e)?[n,i]=e:e.buffer===u.HEAPU8.buffer?[n,i]=[e.byteOffset,e.byteLength]:[n,i]=Da(e);let p=0,l=0,d=0,o=[],r=[],a=[];try{if([l,o]=await Gb(t),t?.externalData&&u.mountExternalData){let x=[];for(let T of t.externalData){let S=typeof T=="string"?T:T.path;x.push(Cl(typeof T=="string"?T:T.data).then(O=>{u.mountExternalData(S,O)}))}await Promise.all(x)}for(let x of t?.executionProviders??[])if((typeof x=="string"?x:x.name)==="webnn"){if(u.shouldTransferToMLTensor=!1,typeof x!="string"){let T=x,S=T?.context,O=T?.gpuDevice,A=T?.deviceType,P=T?.powerPreference;S?u.currentContext=S:O?u.currentContext=await u.webnnCreateMLContext(O):u.currentContext=await u.webnnCreateMLContext({deviceType:A,powerPreference:P})}else u.currentContext=await u.webnnCreateMLContext();break}p=await u._OrtCreateSession(n,i,l),u.webgpuOnCreateSession?.(p),p===0&&Ne("Can't create a session."),u.jsepOnCreateSession?.(),u.currentContext&&(u.webnnRegisterMLContext(p,u.currentContext),u.currentContext=void 0,u.shouldTransferToMLTensor=!0);let[s,c]=mb(p),f=!!t?.enableGraphCapture,h=[],g=[],_=[],w=[],b=[];for(let x=0;x<s;x++){let[T,S,O]=il(p,x);T===0&&Ne("Can't get an input name."),r.push(T);let A=u.UTF8ToString(T);h.push(A),_.push(S===0?{name:A,isTensor:!1}:{name:A,isTensor:!0,type:Sr(S),shape:O})}for(let x=0;x<c;x++){let[T,S,O]=il(p,x+s);T===0&&Ne("Can't get an output name."),a.push(T);let A=u.UTF8ToString(T);g.push(A),w.push(S===0?{name:A,isTensor:!1}:{name:A,isTensor:!0,type:Sr(S),shape:O});{if(f&&t?.preferredOutputLocation===void 0){b.push("gpu-buffer");continue}let P=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[A]??"cpu",C=u.webnnIsGraphOutput;if(P==="cpu"&&C&&C(p,A)){b.push("ml-tensor-cpu-output");continue}if(P!=="cpu"&&P!=="cpu-pinned"&&P!=="gpu-buffer"&&P!=="ml-tensor")throw new Error(`Not supported preferred output location: ${P}.`);if(f&&P!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${P}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);b.push(P)}}let v=null;return b.some(x=>x==="gpu-buffer"||x==="ml-tensor"||x==="ml-tensor-cpu-output")&&(d=u._OrtCreateBinding(p),d===0&&Ne("Can't create IO binding."),v={handle:d,outputPreferredLocations:b,outputPreferredLocationsEncoded:b.map(x=>x==="ml-tensor-cpu-output"?"ml-tensor":x).map(x=>ll(x))}),Mr.set(p,[p,r,a,v,f,!1]),[p,h,g,_,w]}catch(s){throw r.forEach(c=>u._OrtFree(c)),a.forEach(c=>u._OrtFree(c)),d!==0&&u._OrtReleaseBinding(d)!==0&&Ne("Can't release IO binding."),p!==0&&u._OrtReleaseSession(p)!==0&&Ne("Can't release session."),s}finally{u._free(n),l!==0&&u._OrtReleaseSessionOptions(l)!==0&&Ne("Can't release session options."),o.forEach(s=>u._free(s)),u.unmountExternalData?.()}},Xl=e=>{let t=Le(),n=Mr.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,u,p,l,d]=n;l&&(d&&t._OrtClearBoundOutputs(l.handle)!==0&&Ne("Can't clear bound outputs."),t._OrtReleaseBinding(l.handle)!==0&&Ne("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),u.forEach(o=>t._OrtFree(o)),p.forEach(o=>t._OrtFree(o)),t._OrtReleaseSession(i)!==0&&Ne("Can't release session."),Mr.delete(e)},ol=async(e,t,n,i,u,p,l=!1)=>{if(!e){t.push(0);return}let d=Le(),o=d.PTR_SIZE,r=e[0],a=e[1],s=e[3],c=s,f,h;if(r==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(l&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${p} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let w=e[2].gpuBuffer;h=hn(fn(r),a);{let b=d.jsepRegisterBuffer;if(!b)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');f=b(i,p,w,h)}}else if(s==="ml-tensor"){let w=e[2].mlTensor;h=hn(fn(r),a);let b=d.webnnRegisterMLTensor;if(!b)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');f=b(i,w,fn(r),a)}else{let w=e[2];if(Array.isArray(w)){h=o*w.length,f=d._malloc(h),n.push(f);for(let b=0;b<w.length;b++){if(typeof w[b]!="string")throw new TypeError(`tensor data at index ${b} is not a string`);d.setValue(f+b*o,ir(w[b],n),"*")}}else{let b=d.webnnIsGraphInput,v=d.webnnIsGraphOutput;if(r!=="string"&&b&&v){let x=d.UTF8ToString(u);if(b(i,x)||v(i,x)){let T=fn(r);h=hn(T,a),c="ml-tensor";let S=d.webnnCreateTemporaryTensor,O=d.webnnUploadTensor;if(!S||!O)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let A=await S(i,T,a);O(A,new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),f=A}else h=w.byteLength,f=d._malloc(h),n.push(f),d.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,h),f)}else h=w.byteLength,f=d._malloc(h),n.push(f),d.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,h),f)}}let g=d.stackSave(),_=d.stackAlloc(4*a.length);try{a.forEach((b,v)=>d.setValue(_+v*o,b,o===4?"i32":"i64"));let w=d._OrtCreateTensor(fn(r),f,h,_,a.length,ll(c));w===0&&Ne(`Can't create tensor for input/output. session=${i}, index=${p}.`),t.push(w)}finally{d.stackRestore(g)}},Zl=async(e,t,n,i,u,p)=>{let l=Le(),d=l.PTR_SIZE,o=Mr.get(e);if(!o)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=o[0],a=o[1],s=o[2],c=o[3],f=o[4],h=o[5],g=t.length,_=i.length,w=0,b=[],v=[],x=[],T=[],S=l.stackSave(),O=l.stackAlloc(g*d),A=l.stackAlloc(g*d),P=l.stackAlloc(_*d),C=l.stackAlloc(_*d);try{[w,b]=qb(p);for(let k=0;k<g;k++)await ol(n[k],v,T,e,a[t[k]],t[k],f);for(let k=0;k<_;k++)await ol(u[k],x,T,e,s[i[k]],g+i[k],f);for(let k=0;k<g;k++)l.setValue(O+k*d,v[k],"*"),l.setValue(A+k*d,a[t[k]],"*");for(let k=0;k<_;k++)l.setValue(P+k*d,x[k],"*"),l.setValue(C+k*d,s[i[k]],"*");if(c&&!h){let{handle:k,outputPreferredLocations:U,outputPreferredLocationsEncoded:W}=c;if(a.length!==g)throw new Error(`input count from feeds (${g}) is expected to be always equal to model's input count (${a.length}).`);for(let M=0;M<g;M++){let ee=t[M];await l._OrtBindInput(k,a[ee],v[M])!==0&&Ne(`Can't bind input[${M}] for session=${e}.`)}for(let M=0;M<_;M++){let ee=i[M];u[M]?.[3]?l._OrtBindOutput(k,s[ee],x[M],0)!==0&&Ne(`Can't bind pre-allocated output[${M}] for session=${e}.`):l._OrtBindOutput(k,s[ee],0,W[ee])!==0&&Ne(`Can't bind output[${M}] to ${U[M]} for session=${e}.`)}Mr.set(e,[r,a,s,c,f,!0])}l.jsepOnRunStart?.(r),l.webnnOnRunStart?.(r);let R;c?R=await l._OrtRunWithBinding(r,c.handle,_,P,w):R=await l._OrtRun(r,A,O,g,C,_,P,w),R!==0&&Ne("failed to call OrtRun().");let N=[],G=[];for(let k=0;k<_;k++){let U=Number(l.getValue(P+k*d,"*"));if(U===x[k]){N.push(u[k]);continue}let W=l.stackSave(),M=l.stackAlloc(4*d),ee=!1,H,Z=0;try{l._OrtGetTensorData(U,M,M+d,M+2*d,M+3*d)!==0&&Ne(`Can't access output tensor data on index ${k}.`);let B=d===4?"i32":"i64",K=Number(l.getValue(M,B));Z=l.getValue(M+d,"*");let re=l.getValue(M+d*2,"*"),z=Number(l.getValue(M+d*3,B)),ne=[];for(let he=0;he<z;he++)ne.push(Number(l.getValue(re+he*d,B)));l._OrtFree(re)!==0&&Ne("Can't free memory for tensor dims.");let $e=ne.reduce((he,ce)=>he*ce,1);H=Sr(K);let Qe=c?.outputPreferredLocations[i[k]];if(H==="string"){if(Qe==="gpu-buffer"||Qe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let he=[];for(let ce=0;ce<$e;ce++){let Te=l.getValue(Z+ce*d,"*"),it=l.getValue(Z+(ce+1)*d,"*"),_r=ce===$e-1?void 0:it-Te;he.push(l.UTF8ToString(Te,_r))}N.push([H,ne,he,"cpu"])}else if(Qe==="gpu-buffer"&&$e>0){let he=l.jsepGetBuffer;if(!he)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ce=he(Z),Te=hn(K,$e);if(Te===void 0||!Pl(H))throw new Error(`Unsupported data type: ${H}`);ee=!0,N.push([H,ne,{gpuBuffer:ce,download:l.jsepCreateDownloader(ce,Te,H),dispose:()=>{l._OrtReleaseTensor(U)!==0&&Ne("Can't release tensor.")}},"gpu-buffer"])}else if(Qe==="ml-tensor"&&$e>0){let he=l.webnnEnsureTensor,ce=l.webnnIsGraphInputOutputTypeSupported;if(!he||!ce)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(hn(K,$e)===void 0||!Dl(H))throw new Error(`Unsupported data type: ${H}`);if(!ce(e,H,!1))throw new Error(`preferredLocation "ml-tensor" for ${H} output is not supported by current WebNN Context.`);let Te=await he(e,Z,K,ne,!1);ee=!0,N.push([H,ne,{mlTensor:Te,download:l.webnnCreateMLTensorDownloader(Z,H),dispose:()=>{l.webnnReleaseTensorId(Z),l._OrtReleaseTensor(U)}},"ml-tensor"])}else if(Qe==="ml-tensor-cpu-output"&&$e>0){let he=l.webnnCreateMLTensorDownloader(Z,H)(),ce=N.length;ee=!0,G.push((async()=>{let Te=[ce,await he];return l.webnnReleaseTensorId(Z),l._OrtReleaseTensor(U),Te})()),N.push([H,ne,[],"cpu"])}else{let he=Ca(H),ce=new he($e);new Uint8Array(ce.buffer,ce.byteOffset,ce.byteLength).set(l.HEAPU8.subarray(Z,Z+ce.byteLength)),N.push([H,ne,ce,"cpu"])}}finally{l.stackRestore(W),H==="string"&&Z&&l._free(Z),ee||l._OrtReleaseTensor(U)}}c&&!f&&(l._OrtClearBoundOutputs(c.handle)!==0&&Ne("Can't clear bound outputs."),Mr.set(e,[r,a,s,c,f,!1]));for(let[k,U]of await Promise.all(G))N[k][2]=U;return N}finally{l.webnnOnRunEnd?.(r),l.stackRestore(S),v.forEach(R=>l._OrtReleaseTensor(R)),x.forEach(R=>l._OrtReleaseTensor(R)),T.forEach(R=>l._free(R)),w!==0&&l._OrtReleaseRunOptions(w),b.forEach(R=>l._free(R))}},Jl=e=>{let t=Le(),n=Mr.get(e);if(!n)throw new Error("invalid session id");let i=n[0],u=t._OrtEndProfiling(i);u===0&&Ne("Can't get an profile file name."),t._OrtFree(u)},Ql=e=>{let t=[];for(let n of e){let i=n[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),Jw=Q(()=>{"use strict";sr(),Vw(),wn(),El(),Fr=()=>!!Ve.wasm.proxy&&typeof document<"u",oi=!1,Hi=!1,Ki=!1,$a=new Map,dn=(e,t)=>{let n=$a.get(e);n?n.push(t):$a.set(e,[t])},pn=()=>{if(oi||!Hi||Ki||!Mt)throw new Error("worker not ready")},gb=e=>{switch(e.data.type){case"init-wasm":oi=!1,e.data.err?(Ki=!0,al[1](e.data.err)):(Hi=!0,al[0]()),xa&&(URL.revokeObjectURL(xa),xa=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=$a.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},qw=async()=>{if(!Hi){if(oi)throw new Error("multiple calls to 'initWasm()' detected.");if(Ki)throw new Error("previous call to 'initWasm()' failed.");if(oi=!0,Fr())return new Promise((e,t)=>{Mt?.terminate(),Ub().then(([n,i])=>{try{Mt=i,Mt.onerror=p=>t(p),Mt.onmessage=gb,al=[e,t];let u={type:"init-wasm",in:Ve};!u.in.wasm.wasmPaths&&(n||ul)&&(u.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),Mt.postMessage(u),xa=n}catch(u){t(u)}},t)});try{await Al(Ve.wasm),await Wl(Ve),Hi=!0}catch(e){throw Ki=!0,e}finally{oi=!1}}},Gw=async e=>{if(Fr())return pn(),new Promise((t,n)=>{dn("init-ep",[t,n]);let i={type:"init-ep",in:{epName:e,env:Ve}};Mt.postMessage(i)});await Hl(Ve,e)},Ww=async e=>Fr()?(pn(),new Promise((t,n)=>{dn("copy-from",[t,n]);let i={type:"copy-from",in:{buffer:e}};Mt.postMessage(i,[e.buffer])})):Da(e),Hw=async(e,t)=>{if(Fr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return pn(),new Promise((n,i)=>{dn("create",[n,i]);let u={type:"create",in:{model:e,options:{...t}}},p=[];e instanceof Uint8Array&&p.push(e.buffer),Mt.postMessage(u,p)})}else return Kl(e,t)},Kw=async e=>{if(Fr())return pn(),new Promise((t,n)=>{dn("release",[t,n]);let i={type:"release",in:e};Mt.postMessage(i)});Xl(e)},Xw=async(e,t,n,i,u,p)=>{if(Fr()){if(n.some(l=>l[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(u.some(l=>l))throw new Error("pre-allocated output tensor is not supported for proxy.");return pn(),new Promise((l,d)=>{dn("run",[l,d]);let o=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:o,outputIndices:i,options:p}};Mt.postMessage(r,Ql(o))})}else return Zl(e,t,n,i,u,p)},Zw=async e=>{if(Fr())return pn(),new Promise((t,n)=>{dn("end-profiling",[t,n]);let i={type:"end-profiling",in:e};Mt.postMessage(i)});Jl(e)}}),XS=Q(()=>{"use strict";sr(),Jw(),fe(),Ol(),Wb(),sl=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},bb=e=>{switch(e[3]){case"cpu":return new or(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Pl(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:i,dispose:u}=e[2];return or.fromGpuBuffer(n,{dataType:t,dims:e[1],download:i,dispose:u})}case"ml-tensor":{let t=e[0];if(!Dl(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:i,dispose:u}=e[2];return or.fromMLTensor(n,{dataType:t,dims:e[1],download:i,dispose:u})}default:throw new Error(`invalid data location: ${e[3]}`)}},Qw=class{async fetchModelAndCopyToWasmMemory(e){return Ww(await Cl(e))}async loadModel(e,t){ar();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Hw(n,t),jt()}async dispose(){return Kw(this.sessionId)}async run(e,t,n){ar();let i=[],u=[];Object.entries(e).forEach(s=>{let c=s[0],f=s[1],h=this.inputNames.indexOf(c);if(h===-1)throw new Error(`invalid input '${c}'`);i.push(f),u.push(h)});let p=[],l=[];Object.entries(t).forEach(s=>{let c=s[0],f=s[1],h=this.outputNames.indexOf(c);if(h===-1)throw new Error(`invalid output '${c}'`);p.push(f),l.push(h)});let d=i.map((s,c)=>sl(s,()=>`input "${this.inputNames[u[c]]}"`)),o=p.map((s,c)=>s?sl(s,()=>`output "${this.outputNames[l[c]]}"`):null),r=await Xw(this.sessionId,u,d,l,o,n),a={};for(let s=0;s<r.length;s++)a[this.outputNames[l[s]]]=p[s]??bb(r[s]);return jt(),a}startProfiling(){}endProfiling(){Zw(this.sessionId)}}}),Yw={};li(Yw,{OnnxruntimeWebAssemblyBackend:()=>$l,initializeFlags:()=>xl,wasmBackend:()=>e_});ZS=Q(()=>{"use strict";sr(),Jw(),XS(),xl=()=>{(typeof Ve.wasm.initTimeout!="number"||Ve.wasm.initTimeout<0)&&(Ve.wasm.initTimeout=0);let e=Ve.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ve.wasm.simd=!1),typeof Ve.wasm.proxy!="boolean"&&(Ve.wasm.proxy=!1),typeof Ve.wasm.trace!="boolean"&&(Ve.wasm.trace=!1),typeof Ve.wasm.numThreads!="number"||!Number.isInteger(Ve.wasm.numThreads)||Ve.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ve.wasm.numThreads=1;else{let t=typeof navigator>"u"?RI("node:os").cpus().length:navigator.hardwareConcurrency;Ve.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},$l=class{async init(e){xl(),await qw(),await Gw(e)}async createInferenceSessionHandler(e,t){let n=new Qw;return await n.loadModel(e,t),n}},e_=new $l});sr();sr();sr();JS="1.22.0",QS=Rb;{let e=(ZS(),eo(Yw)).wasmBackend;mn("webgpu",e,5),mn("webnn",e,5),mn("cpu",e,10),mn("wasm",e,10)}Object.defineProperty(Ve.versions,"web",{value:JS,enumerable:!0});});var $T={};Yo($T,{InferenceSession:()=>$p,TRACE:()=>La,TRACE_FUNC_BEGIN:()=>xo,TRACE_FUNC_END:()=>$o,Tensor:()=>Ar,default:()=>A4,env:()=>at,registerBackend:()=>Ha});function zn(e,t,n,i){if(t===void 0)return yO(e);if(n===void 0)za(e,t,1);else if(typeof n=="number"&&i===void 0)za(e,t,n);else if(typeof n=="string"&&i===void 0)za(e,n,1,t);else if(typeof n=="string"&&typeof i=="number")za(e,n,i,t);else throw new TypeError("input is valid")}function yO(e){return{verbose:zn.verbose.bind(null,e),info:zn.info.bind(null,e),warning:zn.warning.bind(null,e),error:zn.error.bind(null,e),fatal:zn.fatal.bind(null,e)}}function za(e,t,n,i){let u=hi[i||""]||hi[""];Dd[e]<Dd[u.minimalSeverity]||(u.logDateTime&&(t=`${new Date().toISOString()}|${t}`),u.logSourceLocation,U1[u.provider].log(e,t,i))}function wO(e,t,n){for(let i of n){let u=i[0],p=i[1],l=i[2],d=i[3],o=i[4];if(e.opType===u){for(let r of t)if((r.domain===p||r.domain==="ai.onnx"&&p==="")&&_O(r.version,l))return{opImpl:d,opInit:o}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(i=>`${i.domain||"ai.onnx"} v${i.version}`).join(", ")}`)}function _O(e,t){if(t.endsWith("+")){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}else if(t.split("-").length===2){let n=t.split("-"),i=Number.parseInt(n[0],10),u=Number.parseInt(n[1],10);return!isNaN(i)&&!isNaN(u)&&i<=e&&e<=u}else return Number.parseInt(t,10)===e}function He(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function mt(e){return(e&&e.__isLong__)===!0}function a_(e){var t=Math.clz32(e&-e);return e?31-t:t}function vn(e,t){var n,i,u;return t?(e>>>=0,(u=0<=e&&e<256)&&(i=Nd[e],i)?i:(n=Ce(e,0,!0),u&&(Nd[e]=n),n)):(e|=0,(u=-128<=e&&e<128)&&(i=Cd[e],i)?i:(n=Ce(e,e<0?-1:0,!1),u&&(Cd[e]=n),n))}function Gt(e,t){if(isNaN(e))return t?br:qt;if(t){if(e<0)return br;if(e>=zd)return Md}else{if(e<=-Rd)return wt;if(e+1>=Rd)return Bd}return e<0?Gt(-e,t).neg():Ce(e%Rn|0,e/Rn|0,t)}function Ce(e,t,n){return new He(e,t,n)}function Tp(e,t,n){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(n=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?br:qt;if(n=n||10,n<2||36<n)throw RangeError("radix");var i;if((i=e.indexOf("-"))>0)throw Error("interior hyphen");if(i===0)return Tp(e.substring(1),t,n).neg();for(var u=Gt(yo(n,8)),p=qt,l=0;l<e.length;l+=8){var d=Math.min(8,e.length-l),o=parseInt(e.substring(l,l+d),n);if(d<8){var r=Gt(yo(n,d));p=p.mul(r).add(Gt(o))}else p=p.mul(u),p=p.add(Gt(o))}return p.unsigned=t,p}function ur(e,t){return typeof e=="number"?Gt(e,t):typeof e=="string"?Tp(e,t):Ce(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}function Ua(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function Zd(e){return new TextDecoder().decode(e)}function bE(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function l_(e){switch(e){case _e.onnx.TensorProto.DataType.UINT8:case _e.onnx.TensorProto.DataType.INT8:case _e.onnx.TensorProto.DataType.BOOL:return 1;case _e.onnx.TensorProto.DataType.UINT16:case _e.onnx.TensorProto.DataType.INT16:return 2;case _e.onnx.TensorProto.DataType.FLOAT:case _e.onnx.TensorProto.DataType.INT32:case _e.onnx.TensorProto.DataType.UINT32:return 4;case _e.onnx.TensorProto.DataType.INT64:case _e.onnx.TensorProto.DataType.DOUBLE:case _e.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${_e.onnx.TensorProto.DataType[e]}`)}}function yE(e,t){return new(R2(t))(e)}function R2(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function Yd(e,t){if(t===_e.onnx.TensorProto.DataType.INT64||t===Fa.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===_e.onnx.TensorProto.DataType.UINT32||t===Fa.TensorDataType.UINT32||t===_e.onnx.TensorProto.DataType.UINT64||t===Fa.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${_e.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function d_(e,t,n){switch(t){case _e.onnx.TensorProto.DataType.BOOL:case _e.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case _e.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case _e.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case _e.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case _e.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case _e.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case _e.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case _e.onnx.TensorProto.DataType.INT64:return Yd(Bn.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case _e.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case _e.onnx.TensorProto.DataType.UINT64:return Yd(Bn.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${_e.onnx.TensorProto.DataType[t]}`)}}function Ie(e){return e===1?B2:M2}function wE(e){let t=Ie(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function _E(e){let t=Ie(e);return`${t.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${t.varyingFrag} vec2 TexCoords;
    ${t.outputDeclaration}
    const vec2 halfCR = vec2(0.5, 0.5);

    // Custom vector types to handle higher dimenalities.
    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    `}function vE(e,t){let n=Ie(e);return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${n.output} = result;
  }
  `}async function c_(e,t=i=>0,n){return new Promise((i,u)=>{let p=0,l=()=>{if(e()){i();return}p++;let d=t(p);if(n!=null&&p>=n){u();return}setTimeout(l,d)};l()})}function ud(e){return Ua(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function xE(e){return Ua(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function oo(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function ao(e,t){return t.map(n=>e[n]).join(", ")}function Xr(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function gi(e=6){return["x","y","z","w","u","v"].slice(0,e)}function $E(e,t){return gi(t).map(n=>`${e}.${n}`)}function Sp(e,t){return t===1?[e]:$E(e,t)}function Eo(){return`
    float getChannel(vec4 frag, int dim) {
      int modCoord = imod(dim, 2);
      return modCoord == 0 ? frag.r : frag.g;
    }

    float getChannel(vec4 frag, vec2 innerDims) {
      vec2 modCoord = mod(innerDims, 2.);
      return modCoord.x == 0. ?
        (modCoord.y == 0. ? frag.r : frag.g) :
        (modCoord.y == 0. ? frag.b : frag.a);
    }
  `}function TE(e,t,n){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let i="";for(let u=e-2;u<e;u++)i+=`${n[u]} >= ${t[u-e+2]}`,u<e-1&&(i+="||");return i}function IE(e,t){let n=e.length;if(n===0)return"getA(), 0, 0, 0";if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let i="r, c",u="r, cp1",p="rp1, c",l="rp1, cp1",d="";if(n>2)for(let o=0;o<n-2;++o)d=d+`${t[o]},`;return`getA(${d}${i}),
          rEdge ? 0. : getA(${d}${p}),
          cEdge ? 0. : getA(${d}${u}),
          rEdge || cEdge ? 0. : getA(${d}${l})`}function SE(e,t,n,i){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${i};
    bool cEdge = cp1 >= ${n};
    `}function h_(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function EE(e,t){let n=!1;return e.length===0||t.length===0?n=!0:e.length<2||t.length<2?n=e[e.length-1]===t[t.length-1]:n=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function AE(e){let t=we.computeStrides(e),n=["b","r","c"],i="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((u,p)=>{let l=`int ${n[p]} = ${i} / ${u}`,d=p===t.length-1?`int ${n[p+1]} = ${i} - ${n[p]} * ${u}`:`index -= ${n[p]} * ${u}`;return`${l}; ${d};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function kE(e){let t=we.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}function CE(e,t){if(e===1)return"rc";let n="";for(let i=0;i<e;i++)n+=t[i],i<e-1&&(n+=",");return n}function ME(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function FE(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function jE(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function LE(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function UE(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function VE(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function qE(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function GE(){let e="and_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) && bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r && b2.r ,
                b1.g && b2.g,
                b1.b && b2.b,
                b1.a && b2.a );
  }
  `,name:e,type:0}}function WE(){let e="or_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) || bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r || b2.r ,
                b1.g || b2.g,
                b1.b || b2.b,
                b1.a || b2.a );
  }
  `,name:e,type:0}}function HE(){let e="xor_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) ^^ bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r ^^ b2.r ,
                b1.g ^^ b2.g,
                b1.b ^^ b2.b,
                b1.a ^^ b2.a );
  }
  `,name:e,type:0}}function KE(){return ZE("pow")}function XE(){let e="prelu_";return{body:`
  float ${e}(float a, float b) {
    return a < 0.0 ? a * b: a;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(
      v1.r < 0.0 ? v1.r * v2.r: v1.r,
      v1.g < 0.0 ? v1.g * v2.g: v1.g,
      v1.b < 0.0 ? v1.b * v2.b: v1.b,
      v1.a < 0.0 ? v1.a * v2.a: v1.a
      );
  }
  `,name:e,type:0}}function ZE(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}function tA(){return Wt("abs")}function rA(){return Wt("acos")}function nA(){return Wt("asin")}function iA(){return Wt("atan")}function oA(){return Wt("ceil")}function aA(){return Wt("cos")}function sA(e){let t="elu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function uA(){return Wt("exp")}function lA(){return Wt("floor")}function fx(e,t){let n="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function dA(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function pA(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function cA(){return Wt("log")}function fA(){let e="neg";return{body:`
  float ${e}_(float a) {
    return -a;
  }
  vec4 ${e}_(vec4 v) {
    return -v;
  }
  `,name:e,type:0}}function hA(){let e="not";return{body:`
  float ${e}_(float a) {
    return float( ! bool(a) );
  }
  bool ${e}_(bool a) {
    return !a;
  }
  vec4 ${e}_(vec4 v) {
    return vec4(!bool(v.x), !bool(v.y), !bool(v.z), !bool(v.w));
  }
  bvec4 ${e}_(bvec4 v) {
    return bvec4(!v.x, !v.y, !v.z, !v.w);
  }
  `,name:e,type:0}}function mA(){return Wt("sin")}function hx(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function mx(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function gA(){return Wt("sqrt")}function bA(){return Wt("tan")}function yA(){let e="tanh";return{body:`
  float ${e}_(float a) {
    a = clamp(a, -10., 10.);
    a = exp(2.*a);
    return (a - 1.) / (a + 1.);
  }
  vec4 ${e}_(vec4 v) {
    v = clamp(v, -10., 10.);
    v = exp(2.*v);
    return (v - 1.) / (v + 1.);
  }
  `,name:e,type:0}}function Wt(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}function Ao(e){let t;switch(e.activation){case"Relu":t=hx();break;case"Sigmoid":t=mx();break;case"Clip":t=fx(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let n=t.name,i=t.body,u=`value = ${n}_(value);`;return{activationFunction:i,applyActivation:u}}function vA(e,t,n){let i=t[0].dims,u=t[1].dims,p=wr.calcShape(i,u,!0);if(!p)throw new Error("Can't use matmul on the given tensors");let l=Xr(p.length),d=gi(),{activationFunction:o,applyActivation:r}=Ao(n),a=t.length>2,s=a?"value += getBiasForMatmul();":"",c=a?`${Vx(l,d,t[2].dims,p,!1)}`:"",f=p.length,h=i.length,g=u.length,_=i[i.length-1],w=`
    ${o}
    ${c}
    float process(int indices[${f}]) {
        int a[${h}];
        int b[${g}];
        bcastMatmulIndices_A(indices, a);
        bcastMatmulIndices_B(indices, b);

        float value;
        for (int k=0; k<${_}; ++k) {
            a[${h-1}] = k;
            b[${g-2}] = k;
            value += _A(a) * _B(b);
        }
        ${s}
        ${r}
        return value;
    }`;return{...e,output:{dims:p,type:t[0].type,textureType:0},shaderSource:w}}function Ux(e,t){let n=Wx(e.length>2,t.activationCacheKey);return{...n,get:()=>vA(n,e,t)}}function Vx(e,t,n,i,u){let p="",l=n.length,d=i.length,o=d-l;d<2&&l>0?p="coords":p=n.map((c,f)=>`coords.${t[f+o]}`).join(", ");let r=wr.getBroadcastDims(n,i).map(c=>`coords.${t[c+o]} = 0;`).join(`
`),a=we.size(n)===1,s="vec4(outputValue.xx, outputValue.yy)";return a&&(s="vec4(outputValue.x)"),u?`
vec4 getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${r}
  vec4 outputValue = getBias(${p});
  return ${s};
}`:`
float getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${r}
  return getBias(coords.x);
}`}function xA(e,t,n,i){let u=[],p=[],l=n[0].dims,d=n[1].dims,o=l.length,r=d.length,a=i.length,s=a-o,c=a-r;u=l.map((b,v)=>`coords.${t[v+s]}`),u[o-1]="i*2",u.join(", "),p=d.map((b,v)=>`coords.${t[v+c]}`),p[r-2]="i*2",p.join(", ");let f=wr.getBroadcastDims(l,i),h=wr.getBroadcastDims(d,i),g=f.map(b=>`coords.${t[b+s]} = 0;`).join(`
`),_=h.map(b=>`coords.${t[b+c]} = 0;`).join(`
`),w=`int lastDim = coords.${t[a-1]};
  coords.${t[a-1]} = coords.${t[a-2]};
  coords.${t[a-2]} = lastDim;`;return`
vec4 getAAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${w}
  ${g}
  vec4 outputValue = getA(${u});
  return outputValue;
}

vec4 getBAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${w}
  ${_}
  vec4 outputValue = getB(${p});
  return outputValue;
}`}function $A(e,t){let n="";for(let i=0;i<t-2;i++)n+=`rc.${e[i]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function TA(e,t){let n="";for(let i=0;i<t-2;i++)n+=`rc.${e[i]}, `;return n+=`i*2, rc.${e[t-1]}`,n}function NA(e,t){let n=e[0].dims[1],i=e[0].dims.length,u=-Math.floor((t.size-1)/2),p=Math.ceil((t.size-1)/2),l=`float(${t.alpha}) / float(${t.size})`,d=`float(${t.bias})`,o=`float(${t.beta})`,r=`
    float process(int indices[${i}]) {
        int c = indices[1];
        float x = _X(indices);
        float square_sum = 0.0;

        for (int i = ${u}; i <= ${p}; i++) {
          int idx = c + i;
          if (c >= 0 && c < ${n}) {
            indices[1] = idx;
            float j = _X(indices);
            square_sum += j * j;
          }
        }
        return x / pow(${d} + ${l} * square_sum, ${o});
    }`;return{...Pp,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:r}}function zA(e,t){return{...Pp,cacheHint:t.cacheKey,get:()=>NA(e,t)}}function JA(e){let t={},n;for(;(n=gp.exec(e))!==null;){let i=n[3].split(",").map(u=>{let p=u.trim().split(" ");return p&&p.length===2?{type:p[0],name:p[1]}:null}).filter(u=>u!==null);t[n[2]]={params:i,body:n[4]}}for(let i in t){let u=tT.replace("__FUNC__",i),p=new RegExp(u,"gm");for(;(n=p.exec(e))!==null;){let l=n[1],d=n[2],o=n[3].split(","),r=l?`${l} ${d};`:"",a=t[i].body,s="";t[i].params.forEach((f,h)=>{f&&(s+=`${f.type} ${f.name} = ${o[h]};
`)}),a=`${s}
 ${a}`,a=a.replace("return",`${d} = `);let c=`
      ${r}
      {
        ${a}
      }
      `;e=e.replace(n[0],c)}}return e=e.replace(gp,""),e}function mo(e,t){let n=[],i=[],u=t!=null&&Array.isArray(t)&&t.length===0,p=t==null||u?null:YA(t,e).sort(),l=0;for(let d=0;d<e.length;++d){if(p!=null){if(p[l]===d&&e[d]!==1)throw new Error(`Can't squeeze axis ${d} since its dim '${e[d]}' is not 1`);(p[l]==null||p[l]>d)&&e[d]===1&&(n.push(e[d]),i.push(d)),p[l]<=d&&l++}e[d]!==1&&(n.push(e[d]),i.push(d))}return{newShape:n,keptDims:i}}function YA(e,t){let n=t.length;return e=e==null?t.map((i,u)=>u):[].concat(e),Ua(e.every(i=>i>=-n&&i<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),Ua(e.every(e4),()=>`All values in axis param must be integers but got axis ${e}`),e.map(i=>i<0?n+i:i)}function e4(e){return e%1===0}function t4(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function h1(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}function c4(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}function fT(e){let t;if((!e||e==="webgl2")&&"webgl2"in Cn?t=Cn.webgl2:(!e||e==="webgl")&&"webgl"in Cn&&(t=Cn.webgl),!t)try{let i=m4();t=m1(i,e)}catch{let i=h4();t=m1(i,e)}e=e||t.version===1?"webgl":"webgl2";let n=t.gl;return Cn[e]=t,n.isContextLost()?(delete Cn[e],fT(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function m1(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},i,u=n;if((!t||t==="webgl2")&&(i=e.getContext("webgl2",u),i))try{return new wp(i,2)}catch(p){nt.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${p}`)}if((!t||t==="webgl")&&(i=e.getContext("webgl",u)||e.getContext("experimental-webgl",u),i))try{return new wp(i,1)}catch(p){nt.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${p}`)}throw new Error("WebGL is not supported")}function h4(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function m4(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}async function mT(e){if(e){let t=typeof e=="string"?[e]:e;for(let n of t){let i=Dp.get(n);if(i)return i;let u=await y4(n);if(u)return u}}else return mT(["webgl"]);throw new Error("no available backend to use")}async function y4(e){let t=gT;if(typeof t[e]<"u"&&w4(t[e])){let n=t[e],i=n.initialize();if(typeof i=="object"&&"then"in i&&(i=await i),i)return Dp.set(e,n),n}}function w4(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var YS,Wa,eO,tO,rO,nO,X,de,v1,x1,ye,iO,no,Ur,Ha,n_,$1,T1,oO,I1,aO,Yl,Vt,S1,at,sO,O1,E1,uO,Na,A1,k1,P1,D1,C1,lO,Nn,po,ed,N1,dO,z1,R1,pO,Pt,xp,Ar,B1,La,td,xo,$o,M1,F1,cO,$p,fO,hO,mO,gO,bO,L1,Mn,i_,o_,Dd,U1,rd,hi,nt,nd,id,V1,io,dr,vO,xO,Et,Cd,Nd,yo,od,s_,Rn,zd,Rd,ad,qt,br,xn,sd,Ra,Bd,Md,wt,Y,Bn,q1,G1,mi,W1,H1,K1,$O,ze,J1,Q1,Y1,e2,t2,r2,n2,i2,o2,a2,Ka,Xa,s2,u2,l2,d2,p2,c2,f2,h2,m2,Za,g2,Ip,b2,y2,TO,w2,_2,v2,x2,$2,T2,I2,S2,IO,SO,OO,Xd,lr,EO,AO,kO,PO,DO,CO,NO,zO,O2,E2,RO,BO,MO,FO,A2,jO,LO,UO,VO,qO,GO,WO,HO,KO,XO,ZO,JO,QO,Fa,k2,YO,P2,eE,tE,Ja,rE,nE,iE,oE,aE,sE,uE,lE,Fn,D2,dE,C2,pE,cE,fE,hE,mE,gE,Oo,We,co,u_,wr,N2,kt,yr,we,Jd,Va,To,Io,Re,p_,_e,Dt,bi,B2,M2,tt,ke,kr,yi,ld,f_,F2,OE,m_,g_,j2,PE,ep,DE,dd,b_,L2,NE,U2,tp,V2,qa,wo,q2,rp,zE,y_,G2,RE,w_,Ke,ct,pd,W2,H2,__,v_,BE,K2,wi,ie,np,X2,Zr,At,x_,Z2,J2,Q2,Y2,ex,tx,rx,nx,ix,ox,ax,sx,JE,ux,lx,$_,QE,T_,I_,dx,so,YE,px,S_,O_,E_,cd,A_,k_,P_,cx,D_,eA,C_,rt,gx,bx,yx,wx,ip,_x,vx,N_,xx,$x,Tx,Ix,Sx,Ox,op,Ex,Ax,kx,Px,Dx,Cx,Nx,zx,Rx,Bx,Mx,Fx,Qa,_i,z_,R_,jx,wA,B_,M_,Lx,_A,qx,Gx,Wx,F_,Op,j_,L_,Ep,Hx,Kx,IA,U_,V_,Xx,ap,Zx,q_,G_,Jx,SA,_o,sp,W_,H_,K_,X_,up,Z_,Ap,J_,Q_,Y_,Qx,ev,tv,rv,nv,iv,ov,Yx,av,OA,fd,So,e$,sv,hd,uv,lv,dv,kp,t$,r$,pv,EA,n$,i$,cv,AA,ko,Ya,o$,a$,fv,hv,mv,gv,kA,lp,md,s$,u$,bv,yv,wv,PA,l$,d$,_v,vv,xv,$v,Tv,DA,p$,c$,gd,Iv,Sv,Ov,Ev,Av,kv,CA,f$,h$,Pp,Pv,RA,Dv,dp,m$,g$,b$,Cv,Nv,zv,Rv,Bv,Mv,Fv,jv,BA,y$,w$,bd,_$,v$,x$,$$,yd,wd,Lv,_d,T$,uo,vd,lo,Uv,MA,Vr,Kr,Vv,qv,I$,S$,O$,E$,A$,k$,P$,FA,D$,jA,xd,pp,C$,N$,vo,Gv,cp,Ga,z$,Ba,fp,R$,B$,Wv,Hv,Kv,Xv,LA,M$,Zv,UA,Ma,F$,j$,$d,Jv,L$,Qv,Yv,VA,Td,Id,Sd,U$,V$,q$,G$,Od,e1,t1,r1,Ed,qA,Ad,W$,H$,n1,i1,o1,GA,hp,K$,X$,a1,s1,WA,Z$,u1,l1,HA,J$,d1,p1,KA,mp,Q$,Y$,c1,f1,XA,eT,ZA,gp,tT,QA,rT,nT,iT,r4,oT,n4,aT,i4,sT,o4,uT,a4,yp,s4,lT,u4,dT,l4,pT,d4,cT,p4,wp,f4,Cn,g4,hT,b4,Dp,gT,_4,g1,bT,v4,xe,_p,x4,kd,vp,Er,Pd,b1,$4,y1,w1,yT,T4,wT,I4,_T,S4,vT,_1,xT,O4,E4,A4,TT=Qo(()=>{YS=Object.create,Wa=Object.defineProperty,eO=Object.getOwnPropertyDescriptor,tO=Object.getOwnPropertyNames,rO=Object.getPrototypeOf,nO=Object.prototype.hasOwnProperty,X=(e,t)=>()=>(e&&(t=e(e=0)),t),de=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),v1=(e,t)=>{for(var n in t)Wa(e,n,{get:t[n],enumerable:!0})},x1=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of tO(t))!nO.call(e,u)&&u!==n&&Wa(e,u,{get:()=>t[u],enumerable:!(i=eO(t,u))||i.enumerable});return e},ye=(e,t,n)=>(n=e!=null?YS(rO(e)):{},x1(t||!e||!e.__esModule?Wa(n,"default",{value:e,enumerable:!0}):n,e)),iO=e=>x1(Wa({},"__esModule",{value:!0}),e),T1=X(()=>{"use strict";no=new Map,Ur=[],Ha=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=no.get(e);if(i===void 0)no.set(e,{backend:t,priority:n});else{if(i.priority>n)return;if(i.priority===n&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=Ur.indexOf(e);u!==-1&&Ur.splice(u,1);for(let p=0;p<Ur.length;p++)if(no.get(Ur[p]).priority<=n){Ur.splice(p,0,e);return}Ur.push(e)}return}throw new TypeError("not a valid backend")},n_=async e=>{let t=no.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return n||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},$1=async e=>{let t=e.executionProviders||[],n=t.map(o=>typeof o=="string"?o:o.name),i=n.length===0?Ur:n,u,p=[],l=new Set;for(let o of i){let r=await n_(o);typeof r=="string"?p.push({name:o,err:r}):(u||(u=r),u===r&&l.add(o))}if(!u)throw new Error(`no available backend found. ERR: ${p.map(o=>`[${o.name}] ${o.err}`).join(", ")}`);for(let{name:o,err:r}of p)n.includes(o)&&console.warn(`removing requested execution provider "${o}" from session options because it is not available: ${r}`);let d=t.filter(o=>l.has(typeof o=="string"?o:o.name));return[u,new Proxy(e,{get:(o,r)=>r==="executionProviders"?d:Reflect.get(o,r)})]}}),oO=X(()=>{"use strict";T1()}),aO=X(()=>{"use strict";I1="1.22.0"}),S1=X(()=>{"use strict";aO(),Yl="warning",Vt={wasm:{},webgl:{},webgpu:{},versions:{common:I1},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Yl=e}},get logLevel(){return Yl}},Object.defineProperty(Vt,"logLevel",{enumerable:!0})}),sO=X(()=>{"use strict";S1(),at=Vt}),uO=X(()=>{"use strict";O1=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let i=n.getContext("2d");if(i!=null){let u,p;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],p=e.dims[3]):(u=e.dims[3],p=e.dims[2]);let l=t?.format!==void 0?t.format:"RGB",d=t?.norm,o,r;d===void 0||d.mean===void 0?o=[255,255,255,255]:typeof d.mean=="number"?o=[d.mean,d.mean,d.mean,d.mean]:(o=[d.mean[0],d.mean[1],d.mean[2],0],d.mean[3]!==void 0&&(o[3]=d.mean[3])),d===void 0||d.bias===void 0?r=[0,0,0,0]:typeof d.bias=="number"?r=[d.bias,d.bias,d.bias,d.bias]:(r=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(r[3]=d.bias[3]));let a=p*u,s=0,c=a,f=a*2,h=-1;l==="RGBA"?(s=0,c=a,f=a*2,h=a*3):l==="RGB"?(s=0,c=a,f=a*2):l==="RBG"&&(s=0,f=a,c=a*2);for(let g=0;g<p;g++)for(let _=0;_<u;_++){let w=(e.data[s++]-r[0])*o[0],b=(e.data[c++]-r[1])*o[1],v=(e.data[f++]-r[2])*o[2],x=h===-1?255:(e.data[h++]-r[3])*o[3];i.fillStyle="rgba("+w+","+b+","+v+","+x+")",i.fillRect(_,g,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},E1=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(n!=null){let u,p,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],p=e.dims[1],l=e.dims[3]):(u=e.dims[3],p=e.dims[2],l=e.dims[1]);let d=t!==void 0&&t.format!==void 0?t.format:"RGB",o=t?.norm,r,a;o===void 0||o.mean===void 0?r=[255,255,255,255]:typeof o.mean=="number"?r=[o.mean,o.mean,o.mean,o.mean]:(r=[o.mean[0],o.mean[1],o.mean[2],255],o.mean[3]!==void 0&&(r[3]=o.mean[3])),o===void 0||o.bias===void 0?a=[0,0,0,0]:typeof o.bias=="number"?a=[o.bias,o.bias,o.bias,o.bias]:(a=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(a[3]=o.bias[3]));let s=p*u;if(t!==void 0&&(t.format!==void 0&&l===4&&t.format!=="RGBA"||l===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,f=0,h=1,g=2,_=3,w=0,b=s,v=s*2,x=-1;d==="RGBA"?(w=0,b=s,v=s*2,x=s*3):d==="RGB"?(w=0,b=s,v=s*2):d==="RBG"&&(w=0,v=s,b=s*2),i=n.createImageData(u,p);for(let T=0;T<p*u;f+=c,h+=c,g+=c,_+=c,T++)i.data[f]=(e.data[w++]-a[0])*r[0],i.data[h]=(e.data[b++]-a[1])*r[1],i.data[g]=(e.data[v++]-a[2])*r[2],i.data[_]=x===-1?255:(e.data[x++]-a[3])*r[3]}else throw new Error("Can not access image data");return i}}),lO=X(()=>{"use strict";xp(),Na=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:i}=t,u=t.norm??{mean:255,bias:0},p,l;typeof u.mean=="number"?p=[u.mean,u.mean,u.mean,u.mean]:p=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?l=[u.bias,u.bias,u.bias,u.bias]:l=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let d=t.format!==void 0?t.format:"RGBA",o=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*i,a=o==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,c=0,f=1,h=2,g=3,_=0,w=r,b=r*2,v=-1;d==="RGB"&&(s=3,c=0,f=1,h=2,g=-1),o==="RGBA"?v=r*3:o==="RBG"?(_=0,b=r,w=r*2):o==="BGR"&&(b=0,w=r,_=r*2);for(let x=0;x<r;x++,c+=s,h+=s,f+=s,g+=s)a[_++]=(e[c]+l[0])/p[0],a[w++]=(e[f]+l[1])/p[1],a[b++]=(e[h]+l[2])/p[2],v!==-1&&g!==-1&&(a[v++]=(e[g]+l[3])/p[3]);return o==="RGBA"?new Pt("float32",a,[1,4,n,i]):new Pt("float32",a,[1,3,n,i])},A1=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,p=typeof e=="string",l,d=t??{},o=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=a=>typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||a instanceof OffscreenCanvas?a.getContext("2d"):null;if(n){let a=o();a.width=e.width,a.height=e.height;let s=r(a);if(s!=null){let c=e.height,f=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,f=t.resizedWidth),t!==void 0){if(d=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");d.tensorFormat="RGBA",d.height=c,d.width=f}else d.tensorFormat="RGBA",d.height=c,d.width=f;s.drawImage(e,0,0),l=s.getImageData(0,0,f,c).data}else throw new Error("Can not access image data")}else if(i){let a,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(a=t.resizedHeight,s=t.resizedWidth):(a=e.height,s=e.width),t!==void 0&&(d=t),d.format="RGBA",d.height=a,d.width=s,t!==void 0){let c=o();c.width=s,c.height=a;let f=r(c);if(f!=null)f.putImageData(e,0,0),l=f.getImageData(0,0,s,a).data;else throw new Error("Can not access image data")}else l=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let a=o();a.width=e.width,a.height=e.height;let s=r(a);if(s!=null){let c=e.height,f=e.width;return s.drawImage(e,0,0,f,c),l=s.getImageData(0,0,f,c).data,d.height=c,d.width=f,Na(l,d)}else throw new Error("Can not access image data")}else{if(p)return new Promise((a,s)=>{let c=o(),f=r(c);if(!e||!f)return s();let h=new Image;h.crossOrigin="Anonymous",h.src=e,h.onload=()=>{c.width=h.width,c.height=h.height,f.drawImage(h,0,0,c.width,c.height);let g=f.getImageData(0,0,c.width,c.height);d.height=c.height,d.width=c.width,a(Na(g.data,d))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(l!==void 0)return Na(l,d);throw new Error("Input data provided is not supported - aborted tensor creation")},k1=(e,t)=>{let{width:n,height:i,download:u,dispose:p}=t,l=[1,i,n,4];return new Pt({location:"texture",type:"float32",texture:e,dims:l,download:u,dispose:p})},P1=(e,t)=>{let{dataType:n,dims:i,download:u,dispose:p}=t;return new Pt({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:i,download:u,dispose:p})},D1=(e,t)=>{let{dataType:n,dims:i,download:u,dispose:p}=t;return new Pt({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:i,download:u,dispose:p})},C1=(e,t,n)=>new Pt({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),dO=X(()=>{"use strict";Nn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),po=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ed=!1,N1=()=>{if(!ed){ed=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,i=typeof n<"u"&&n.from;e&&(Nn.set("int64",BigInt64Array),po.set(BigInt64Array,"int64")),t&&(Nn.set("uint64",BigUint64Array),po.set(BigUint64Array,"uint64")),i?(Nn.set("float16",n),po.set(n,"float16")):Nn.set("float16",Uint16Array)}}}),pO=X(()=>{"use strict";xp(),z1=e=>{let t=1;for(let n=0;n<e.length;n++){let i=e[n];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${n}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${i}`);t*=i}return t},R1=(e,t)=>{switch(e.location){case"cpu":return new Pt(e.type,e.data,t);case"cpu-pinned":return new Pt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Pt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Pt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Pt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),xp=X(()=>{"use strict";uO(),lO(),dO(),pO(),Pt=class{constructor(e,t,n){N1();let i,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,u=e.dims,e.location){case"cpu-pinned":{let l=Nn.get(i);if(!l)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof l))throw new TypeError(`buffer should be of type ${l.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let l,d;if(typeof e=="string")if(i=e,d=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");l=t}else{let o=Nn.get(e);if(o===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&o===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${o.name} as data.`);e==="uint64"||e==="int64"?l=o.from(t,BigInt):l=o.from(t)}else if(t instanceof o)l=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")l=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&o!==Uint16Array)l=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${o}`)}else if(d=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let o=typeof e[0];if(o==="string")i="string",l=e;else if(o==="boolean")i="bool",l=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${o}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",l=Uint8Array.from(e);else{let o=po.get(e.constructor);if(o===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=o,l=e}if(d===void 0)d=[l.length];else if(!Array.isArray(d))throw new TypeError("A tensor's dims must be a number array");u=d,this.cpuData=l,this.dataLocation="cpu"}let p=z1(u);if(this.cpuData&&p!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(p/2)===this.cpuData.length))throw new Error(`Tensor's size(${p}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=u,this.size=p}static async fromImage(e,t){return A1(e,t)}static fromTexture(e,t){return k1(e,t)}static fromGpuBuffer(e,t){return P1(e,t)}static fromMLTensor(e,t){return D1(e,t)}static fromPinnedBuffer(e,t,n){return C1(e,t,n)}toDataURL(e){return O1(this,e)}toImageData(e){return E1(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return R1(this,e)}}}),B1=X(()=>{"use strict";xp(),Ar=Pt}),M1=X(()=>{"use strict";S1(),La=(e,t)=>{(typeof Vt.trace>"u"?!Vt.wasm.trace:!Vt.trace)||console.timeStamp(`${e}::ORT::${t}`)},td=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let u=0;u<n.length;u++){if(i&&!n[u].includes("TRACE_FUNC")){let p=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(p+=`::${t}`),La("CPU",p);return}n[u].includes("TRACE_FUNC")&&(i=!0)}},xo=e=>{(typeof Vt.trace>"u"?!Vt.wasm.trace:!Vt.trace)||td("BEGIN",e)},$o=e=>{(typeof Vt.trace>"u"?!Vt.wasm.trace:!Vt.trace)||td("END",e)}}),cO=X(()=>{"use strict";T1(),B1(),M1(),F1=class j1{constructor(t){this.handler=t}async run(t,n,i){xo();let u={},p={};if(typeof t!="object"||t===null||t instanceof Ar||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let l=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof Ar)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");l=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof i=="object"&&i!==null)p=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,a=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(a.indexOf(s)!==-1){let c=n[s];(c===null||c instanceof Ar)&&(r=!0,l=!1,u[s]=c)}if(r){if(typeof i=="object"&&i!==null)p=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else p=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(l)for(let r of this.outputNames)u[r]=null;let d=await this.handler.run(t,u,p),o={};for(let r in d)if(Object.hasOwnProperty.call(d,r)){let a=d[r];a instanceof Ar?o[r]=a:o[r]=new Ar(a.type,a.data,a.dims)}return $o(),o}async release(){return this.handler.dispose()}static async create(t,n,i,u){xo();let p,l={};if(typeof t=="string"){if(p=t,typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(p=t,typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let a=t,s=0,c=t.byteLength;if(typeof n=="object"&&n!==null)l=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=a.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${a.byteLength}).`);if(c=t.byteLength-s,typeof i=="number"){if(c=i,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||s+c>a.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${a.byteLength-s}].`);if(typeof u=="object"&&u!==null)l=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");p=new Uint8Array(a,s,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[d,o]=await $1(l),r=await d.createInferenceSessionHandler(p,o);return $o(),new j1(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),fO=X(()=>{"use strict";cO(),$p=F1}),hO=X(()=>{"use strict"}),mO=X(()=>{"use strict"}),gO=X(()=>{"use strict"}),bO=X(()=>{"use strict"}),L1={};v1(L1,{InferenceSession:()=>$p,TRACE:()=>La,TRACE_FUNC_BEGIN:()=>xo,TRACE_FUNC_END:()=>$o,Tensor:()=>Ar,env:()=>at,registerBackend:()=>Ha});Mn=X(()=>{"use strict";oO(),sO(),fO(),B1(),hO(),mO(),M1(),gO(),bO()});dr=X(()=>{"use strict";i_=class{log(e,t,n){}},o_=class{log(e,t,n){console.log(`${this.color(e)} ${n?"\x1B[35m"+n+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},Dd={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},U1={none:new i_,console:new o_},rd={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},hi={"":rd},(e=>{function t(r,a){e("verbose",r,a)}e.verbose=t;function n(r,a){e("info",r,a)}e.info=n;function i(r,a){e("warning",r,a)}e.warning=i;function u(r,a){e("error",r,a)}e.error=u;function p(r,a){e("fatal",r,a)}e.fatal=p;function l(r){hi={},d("",r||{})}e.reset=l;function d(r,a){if(r==="*")l(a);else{let s=hi[r]||rd;hi[r]={provider:a.provider||s.provider,minimalSeverity:a.minimalSeverity||s.minimalSeverity,logDateTime:a.logDateTime===void 0?s.logDateTime:a.logDateTime,logSourceLocation:a.logSourceLocation===void 0?s.logSourceLocation:a.logSourceLocation}}}e.set=d;function o(r){let a={};r.logLevel&&(a.minimalSeverity=r.logLevel),d("",a)}e.setWithEnv=o})(zn||={}),nt=zn,nd=class{constructor(e,t,n,i,u,p){this.category=e,this.name=t,this.startTime=n,this.endCallback=i,this.timer=u,this.ctx=p}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},id=class{constructor(e,t,n,i){this.category=e,this.name=t,this.startTime=n,this.endTime=i}},V1=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=io(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,i){let u=this._started?this.begin(e,t,i):void 0,p=!1,l=n();if(l&&typeof l.then=="function")return p=!0,new Promise((d,o)=>{l.then(async r=>{u&&await u.end(),d(r)},async r=>{u&&await u.end(),o(r)})});if(!p&&u){let d=u.end();if(d&&typeof d.then=="function")return new Promise((o,r)=>{d.then(()=>{o(l)},a=>{r(a)})})}return l}begin(e,t,n){if(!this._started)throw new Error("profiler is not started yet");if(n===void 0){let i=io();return this.flush(i),new nd(e,t,i,u=>this.endSync(u))}else{let i=n.beginTimer();return new nd(e,t,0,async u=>this.end(u),i,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new id(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=io();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new id(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){nt.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=io()}}get started(){return this._started}},io=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});vO=X(()=>{"use strict"}),xO=de(e=>{"use strict";e.__esModule=!0;var t=(function(){function n(i){if(!i)throw new TypeError("Invalid argument; `value` has no value.");this.value=n.EMPTY,i&&n.isGuid(i)&&(this.value=i)}return n.isGuid=function(i){var u=i.toString();return i&&(i instanceof n||n.validator.test(u))},n.create=function(){return new n([n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-"))},n.createEmpty=function(){return new n("emptyguid")},n.parse=function(i){return new n(i)},n.raw=function(){return[n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-")},n.gen=function(i){for(var u="",p=0;p<i;p++)u+=((1+Math.random())*65536|0).toString(16).substring(1);return u},n.prototype.equals=function(i){return n.isGuid(i)&&this.value===i.toString()},n.prototype.isEmpty=function(){return this.value===n.EMPTY},n.prototype.toString=function(){return this.value},n.prototype.toJSON=function(){return{value:this.value}},n.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),n.EMPTY="00000000-0000-0000-0000-000000000000",n})();e.Guid=t});q1=X(()=>{Et=null;try{Et=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}He.prototype.__isLong__,Object.defineProperty(He.prototype,"__isLong__",{value:!0}),He.isLong=mt,Cd={},Nd={},He.fromInt=vn,He.fromNumber=Gt,He.fromBits=Ce,yo=Math.pow,He.fromString=Tp,He.fromValue=ur,od=65536,s_=1<<24,Rn=od*od,zd=Rn*Rn,Rd=zd/2,ad=vn(s_),qt=vn(0),He.ZERO=qt,br=vn(0,!0),He.UZERO=br,xn=vn(1),He.ONE=xn,sd=vn(1,!0),He.UONE=sd,Ra=vn(-1),He.NEG_ONE=Ra,Bd=Ce(-1,2147483647,!1),He.MAX_VALUE=Bd,Md=Ce(-1,-1,!0),He.MAX_UNSIGNED_VALUE=Md,wt=Ce(0,-2147483648,!1),He.MIN_VALUE=wt,Y=He.prototype,Y.toInt=function(){return this.unsigned?this.low>>>0:this.low},Y.toNumber=function(){return this.unsigned?(this.high>>>0)*Rn+(this.low>>>0):this.high*Rn+(this.low>>>0)},Y.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(wt)){var t=Gt(e),n=this.div(t),i=n.mul(t).sub(this);return n.toString(e)+i.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var u=Gt(yo(e,6),this.unsigned),p=this,l="";;){var d=p.div(u),o=p.sub(d.mul(u)).toInt()>>>0,r=o.toString(e);if(p=d,p.isZero())return r+l;for(;r.length<6;)r="0"+r;l=""+r+l}},Y.getHighBits=function(){return this.high},Y.getHighBitsUnsigned=function(){return this.high>>>0},Y.getLowBits=function(){return this.low},Y.getLowBitsUnsigned=function(){return this.low>>>0},Y.getNumBitsAbs=function(){if(this.isNegative())return this.eq(wt)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},Y.isZero=function(){return this.high===0&&this.low===0},Y.eqz=Y.isZero,Y.isNegative=function(){return!this.unsigned&&this.high<0},Y.isPositive=function(){return this.unsigned||this.high>=0},Y.isOdd=function(){return(this.low&1)===1},Y.isEven=function(){return(this.low&1)===0},Y.equals=function(e){return mt(e)||(e=ur(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},Y.eq=Y.equals,Y.notEquals=function(e){return!this.eq(e)},Y.neq=Y.notEquals,Y.ne=Y.notEquals,Y.lessThan=function(e){return this.comp(e)<0},Y.lt=Y.lessThan,Y.lessThanOrEqual=function(e){return this.comp(e)<=0},Y.lte=Y.lessThanOrEqual,Y.le=Y.lessThanOrEqual,Y.greaterThan=function(e){return this.comp(e)>0},Y.gt=Y.greaterThan,Y.greaterThanOrEqual=function(e){return this.comp(e)>=0},Y.gte=Y.greaterThanOrEqual,Y.ge=Y.greaterThanOrEqual,Y.compare=function(e){if(mt(e)||(e=ur(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},Y.comp=Y.compare,Y.negate=function(){return!this.unsigned&&this.eq(wt)?wt:this.not().add(xn)},Y.neg=Y.negate,Y.add=function(e){mt(e)||(e=ur(e));var t=this.high>>>16,n=this.high&65535,i=this.low>>>16,u=this.low&65535,p=e.high>>>16,l=e.high&65535,d=e.low>>>16,o=e.low&65535,r=0,a=0,s=0,c=0;return c+=u+o,s+=c>>>16,c&=65535,s+=i+d,a+=s>>>16,s&=65535,a+=n+l,r+=a>>>16,a&=65535,r+=t+p,r&=65535,Ce(s<<16|c,r<<16|a,this.unsigned)},Y.subtract=function(e){return mt(e)||(e=ur(e)),this.add(e.neg())},Y.sub=Y.subtract,Y.multiply=function(e){if(this.isZero())return this;if(mt(e)||(e=ur(e)),Et){var t=Et.mul(this.low,this.high,e.low,e.high);return Ce(t,Et.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?br:qt;if(this.eq(wt))return e.isOdd()?wt:qt;if(e.eq(wt))return this.isOdd()?wt:qt;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(ad)&&e.lt(ad))return Gt(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,i=this.high&65535,u=this.low>>>16,p=this.low&65535,l=e.high>>>16,d=e.high&65535,o=e.low>>>16,r=e.low&65535,a=0,s=0,c=0,f=0;return f+=p*r,c+=f>>>16,f&=65535,c+=u*r,s+=c>>>16,c&=65535,c+=p*o,s+=c>>>16,c&=65535,s+=i*r,a+=s>>>16,s&=65535,s+=u*o,a+=s>>>16,s&=65535,s+=p*d,a+=s>>>16,s&=65535,a+=n*r+i*o+u*d+p*l,a&=65535,Ce(c<<16|f,a<<16|s,this.unsigned)},Y.mul=Y.multiply,Y.divide=function(e){if(mt(e)||(e=ur(e)),e.isZero())throw Error("division by zero");if(Et){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?Et.div_u:Et.div_s)(this.low,this.high,e.low,e.high);return Ce(t,Et.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?br:qt;var n,i,u;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return br;if(e.gt(this.shru(1)))return sd;u=br}else{if(this.eq(wt)){if(e.eq(xn)||e.eq(Ra))return wt;if(e.eq(wt))return xn;var p=this.shr(1);return n=p.div(e).shl(1),n.eq(qt)?e.isNegative()?xn:Ra:(i=this.sub(e.mul(n)),u=n.add(i.div(e)),u)}else if(e.eq(wt))return this.unsigned?br:qt;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();u=qt}for(i=this;i.gte(e);){n=Math.max(1,Math.floor(i.toNumber()/e.toNumber()));for(var l=Math.ceil(Math.log(n)/Math.LN2),d=l<=48?1:yo(2,l-48),o=Gt(n),r=o.mul(e);r.isNegative()||r.gt(i);)n-=d,o=Gt(n,this.unsigned),r=o.mul(e);o.isZero()&&(o=xn),u=u.add(o),i=i.sub(r)}return u},Y.div=Y.divide,Y.modulo=function(e){if(mt(e)||(e=ur(e)),Et){var t=(this.unsigned?Et.rem_u:Et.rem_s)(this.low,this.high,e.low,e.high);return Ce(t,Et.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},Y.mod=Y.modulo,Y.rem=Y.modulo,Y.not=function(){return Ce(~this.low,~this.high,this.unsigned)},Y.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},Y.clz=Y.countLeadingZeros,Y.countTrailingZeros=function(){return this.low?a_(this.low):a_(this.high)+32},Y.ctz=Y.countTrailingZeros,Y.and=function(e){return mt(e)||(e=ur(e)),Ce(this.low&e.low,this.high&e.high,this.unsigned)},Y.or=function(e){return mt(e)||(e=ur(e)),Ce(this.low|e.low,this.high|e.high,this.unsigned)},Y.xor=function(e){return mt(e)||(e=ur(e)),Ce(this.low^e.low,this.high^e.high,this.unsigned)},Y.shiftLeft=function(e){return mt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Ce(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Ce(0,this.low<<e-32,this.unsigned)},Y.shl=Y.shiftLeft,Y.shiftRight=function(e){return mt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Ce(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Ce(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},Y.shr=Y.shiftRight,Y.shiftRightUnsigned=function(e){return mt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Ce(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?Ce(this.high,0,this.unsigned):Ce(this.high>>>e-32,0,this.unsigned)},Y.shru=Y.shiftRightUnsigned,Y.shr_u=Y.shiftRightUnsigned,Y.rotateLeft=function(e){var t;return mt(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Ce(this.high,this.low,this.unsigned):e<32?(t=32-e,Ce(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,Ce(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},Y.rotl=Y.rotateLeft,Y.rotateRight=function(e){var t;return mt(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Ce(this.high,this.low,this.unsigned):e<32?(t=32-e,Ce(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,Ce(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},Y.rotr=Y.rotateRight,Y.toSigned=function(){return this.unsigned?Ce(this.low,this.high,!1):this},Y.toUnsigned=function(){return this.unsigned?this:Ce(this.low,this.high,!0)},Y.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},Y.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},Y.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},He.fromBytes=function(e,t,n){return n?He.fromBytesLE(e,t):He.fromBytesBE(e,t)},He.fromBytesLE=function(e,t){return new He(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},He.fromBytesBE=function(e,t){return new He(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},Bn=He}),G1=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(n){n[n.INPUT=0]="INPUT",n[n.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),mi=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),W1=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),H1=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(n){n[n.UTF8_BYTES=1]="UTF8_BYTES",n[n.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),K1=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=mi(),n=W1(),i=H1(),u=class X1{constructor(l){this.bytes_=l,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(l){return new X1(new Uint8Array(l))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(l){this.position_=l}capacity(){return this.bytes_.length}readInt8(l){return this.readUint8(l)<<24>>24}readUint8(l){return this.bytes_[l]}readInt16(l){return this.readUint16(l)<<16>>16}readUint16(l){return this.bytes_[l]|this.bytes_[l+1]<<8}readInt32(l){return this.bytes_[l]|this.bytes_[l+1]<<8|this.bytes_[l+2]<<16|this.bytes_[l+3]<<24}readUint32(l){return this.readInt32(l)>>>0}readInt64(l){return BigInt.asIntN(64,BigInt(this.readUint32(l))+(BigInt(this.readUint32(l+4))<<BigInt(32)))}readUint64(l){return BigInt.asUintN(64,BigInt(this.readUint32(l))+(BigInt(this.readUint32(l+4))<<BigInt(32)))}readFloat32(l){return n.int32[0]=this.readInt32(l),n.float32[0]}readFloat64(l){return n.int32[n.isLittleEndian?0:1]=this.readInt32(l),n.int32[n.isLittleEndian?1:0]=this.readInt32(l+4),n.float64[0]}writeInt8(l,d){this.bytes_[l]=d}writeUint8(l,d){this.bytes_[l]=d}writeInt16(l,d){this.bytes_[l]=d,this.bytes_[l+1]=d>>8}writeUint16(l,d){this.bytes_[l]=d,this.bytes_[l+1]=d>>8}writeInt32(l,d){this.bytes_[l]=d,this.bytes_[l+1]=d>>8,this.bytes_[l+2]=d>>16,this.bytes_[l+3]=d>>24}writeUint32(l,d){this.bytes_[l]=d,this.bytes_[l+1]=d>>8,this.bytes_[l+2]=d>>16,this.bytes_[l+3]=d>>24}writeInt64(l,d){this.writeInt32(l,Number(BigInt.asIntN(32,d))),this.writeInt32(l+4,Number(BigInt.asIntN(32,d>>BigInt(32))))}writeUint64(l,d){this.writeUint32(l,Number(BigInt.asUintN(32,d))),this.writeUint32(l+4,Number(BigInt.asUintN(32,d>>BigInt(32))))}writeFloat32(l,d){n.float32[0]=d,this.writeInt32(l,n.int32[0])}writeFloat64(l,d){n.float64[0]=d,this.writeInt32(l,n.int32[n.isLittleEndian?0:1]),this.writeInt32(l+4,n.int32[n.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let l="";for(let d=0;d<t.FILE_IDENTIFIER_LENGTH;d++)l+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+d));return l}__offset(l,d){let o=l-this.readInt32(l);return d<this.readInt16(o)?this.readInt16(o+d):0}__union(l,d){return l.bb_pos=d+this.readInt32(d),l.bb=this,l}__string(l,d){l+=this.readInt32(l);let o=this.readInt32(l);l+=t.SIZEOF_INT;let r=this.bytes_.subarray(l,l+o);return d===i.Encoding.UTF8_BYTES?r:this.text_decoder_.decode(r)}__union_with_string(l,d){return typeof l=="string"?this.__string(d):this.__union(l,d)}__indirect(l){return l+this.readInt32(l)}__vector(l){return l+this.readInt32(l)+t.SIZEOF_INT}__vector_len(l){return this.readInt32(l+this.readInt32(l))}__has_identifier(l){if(l.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let d=0;d<t.FILE_IDENTIFIER_LENGTH;d++)if(l.charCodeAt(d)!=this.readInt8(this.position()+t.SIZEOF_INT+d))return!1;return!0}createScalarList(l,d){let o=[];for(let r=0;r<d;++r){let a=l(r);a!==null&&o.push(a)}return o}createObjList(l,d){let o=[];for(let r=0;r<d;++r){let a=l(r);a!==null&&o.push(a.unpack())}return o}};e.ByteBuffer=u}),$O=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=K1(),n=mi(),i=class Z1{constructor(p){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let l;p?l=p:l=1024,this.bb=t.ByteBuffer.allocate(l),this.space=l}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(p){this.force_defaults=p}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(p,l){p>this.minalign&&(this.minalign=p);let d=~(this.bb.capacity()-this.space+l)+1&p-1;for(;this.space<d+p+l;){let o=this.bb.capacity();this.bb=Z1.growByteBuffer(this.bb),this.space+=this.bb.capacity()-o}this.pad(d)}pad(p){for(let l=0;l<p;l++)this.bb.writeInt8(--this.space,0)}writeInt8(p){this.bb.writeInt8(this.space-=1,p)}writeInt16(p){this.bb.writeInt16(this.space-=2,p)}writeInt32(p){this.bb.writeInt32(this.space-=4,p)}writeInt64(p){this.bb.writeInt64(this.space-=8,p)}writeFloat32(p){this.bb.writeFloat32(this.space-=4,p)}writeFloat64(p){this.bb.writeFloat64(this.space-=8,p)}addInt8(p){this.prep(1,0),this.writeInt8(p)}addInt16(p){this.prep(2,0),this.writeInt16(p)}addInt32(p){this.prep(4,0),this.writeInt32(p)}addInt64(p){this.prep(8,0),this.writeInt64(p)}addFloat32(p){this.prep(4,0),this.writeFloat32(p)}addFloat64(p){this.prep(8,0),this.writeFloat64(p)}addFieldInt8(p,l,d){(this.force_defaults||l!=d)&&(this.addInt8(l),this.slot(p))}addFieldInt16(p,l,d){(this.force_defaults||l!=d)&&(this.addInt16(l),this.slot(p))}addFieldInt32(p,l,d){(this.force_defaults||l!=d)&&(this.addInt32(l),this.slot(p))}addFieldInt64(p,l,d){(this.force_defaults||l!==d)&&(this.addInt64(l),this.slot(p))}addFieldFloat32(p,l,d){(this.force_defaults||l!=d)&&(this.addFloat32(l),this.slot(p))}addFieldFloat64(p,l,d){(this.force_defaults||l!=d)&&(this.addFloat64(l),this.slot(p))}addFieldOffset(p,l,d){(this.force_defaults||l!=d)&&(this.addOffset(l),this.slot(p))}addFieldStruct(p,l,d){l!=d&&(this.nested(l),this.slot(p))}nested(p){if(p!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(p){this.vtable!==null&&(this.vtable[p]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(p){let l=p.capacity();if(l&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let d=l<<1,o=t.ByteBuffer.allocate(d);return o.setPosition(d-l),o.bytes().set(p.bytes(),d-l),o}addOffset(p){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-p+n.SIZEOF_INT)}startObject(p){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=p;for(let l=0;l<p;l++)this.vtable[l]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let p=this.offset(),l=this.vtable_in_use-1;for(;l>=0&&this.vtable[l]==0;l--);let d=l+1;for(;l>=0;l--)this.addInt16(this.vtable[l]!=0?p-this.vtable[l]:0);let o=2;this.addInt16(p-this.object_start);let r=(d+o)*n.SIZEOF_SHORT;this.addInt16(r);let a=0,s=this.space;e:for(l=0;l<this.vtables.length;l++){let c=this.bb.capacity()-this.vtables[l];if(r==this.bb.readInt16(c)){for(let f=n.SIZEOF_SHORT;f<r;f+=n.SIZEOF_SHORT)if(this.bb.readInt16(s+f)!=this.bb.readInt16(c+f))continue e;a=this.vtables[l];break}}return a?(this.space=this.bb.capacity()-p,this.bb.writeInt32(this.space,a-p)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-p,this.offset()-p)),this.isNested=!1,p}finish(p,l,d){let o=d?n.SIZE_PREFIX_LENGTH:0;if(l){let r=l;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+o),r.length!=n.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+n.FILE_IDENTIFIER_LENGTH);for(let a=n.FILE_IDENTIFIER_LENGTH-1;a>=0;a--)this.writeInt8(r.charCodeAt(a))}this.prep(this.minalign,n.SIZEOF_INT+o),this.addOffset(p),o&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(p,l){this.finish(p,l,!0)}requiredField(p,l){let d=this.bb.capacity()-p,o=d-this.bb.readInt32(d);if(!(l<this.bb.readInt16(o)&&this.bb.readInt16(o+l)!=0))throw new TypeError("FlatBuffers: field "+l+" must be set")}startVector(p,l,d){this.notNested(),this.vector_num_elems=l,this.prep(n.SIZEOF_INT,p*l),this.prep(d,p*l)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(p){if(!p)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(p))return this.string_maps.get(p);let l=this.createString(p);return this.string_maps.set(p,l),l}createString(p){if(p==null)return 0;let l;return p instanceof Uint8Array?l=p:l=this.text_encoder.encode(p),this.addInt8(0),this.startVector(1,l.length,1),this.bb.setPosition(this.space-=l.length),this.bb.bytes().set(l,this.space),this.endVector()}createByteVector(p){return p==null?0:(this.startVector(1,p.length,1),this.bb.setPosition(this.space-=p.length),this.bb.bytes().set(p,this.space),this.endVector())}createObjectOffset(p){return p===null?0:typeof p=="string"?this.createString(p):p.pack(this)}createObjectOffsetList(p){let l=[];for(let d=0;d<p.length;++d){let o=p[d];if(o!==null)l.push(this.createObjectOffset(o));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return l}createStructOffsetList(p,l){return l(this,p.length),this.createObjectOffsetList(p.slice().reverse()),this.endVector()}};e.Builder=i}),ze=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=e.Builder=e.Encoding=e.isLittleEndian=e.float64=e.float32=e.int32=e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0;var t=mi();Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}});var n=mi();Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return n.SIZEOF_INT}});var i=mi();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return i.FILE_IDENTIFIER_LENGTH}});var u=mi();Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return u.SIZE_PREFIX_LENGTH}});var p=W1();Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return p.int32}}),Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return p.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return p.float64}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return p.isLittleEndian}});var l=H1();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return l.Encoding}});var d=$O();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return d.Builder}});var o=K1();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return o.ByteBuffer}})}),J1=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var u=i(ze()),p=G1(),l=class $n{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsArgTypeAndIndex(o,r){return(r||new $n).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsArgTypeAndIndex(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new $n).__init(o.readInt32(o.position())+o.position(),o)}argType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):p.ArgType.INPUT}index(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint32(this.bb_pos+o):0}static startArgTypeAndIndex(o){o.startObject(2)}static addArgType(o,r){o.addFieldInt8(0,r,p.ArgType.INPUT)}static addIndex(o,r){o.addFieldInt32(1,r,0)}static endArgTypeAndIndex(o){return o.endObject()}static createArgTypeAndIndex(o,r,a){return $n.startArgTypeAndIndex(o),$n.addArgType(o,r),$n.addIndex(o,a),$n.endArgTypeAndIndex(o)}};e.ArgTypeAndIndex=l}),Q1=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.INT=2]="INT",n[n.STRING=3]="STRING",n[n.TENSOR=4]="TENSOR",n[n.GRAPH=5]="GRAPH",n[n.FLOATS=6]="FLOATS",n[n.INTS=7]="INTS",n[n.STRINGS=8]="STRINGS",n[n.TENSORS=9]="TENSORS",n[n.GRAPHS=10]="GRAPHS",n[n.SPARSE_TENSOR=11]="SPARSE_TENSOR",n[n.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),Y1=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(n){n[n.Primitive=0]="Primitive",n[n.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),e2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,a,s){s===void 0&&(s=a);var c=Object.getOwnPropertyDescriptor(r,a);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[a]}}),Object.defineProperty(o,s,c)}:function(o,r,a,s){s===void 0&&(s=a),o[s]=r[a]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),i=e&&e.__importStar||function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var a in o)a!=="default"&&Object.prototype.hasOwnProperty.call(o,a)&&t(r,o,a);return n(r,o),r};Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var u=i(ze()),p=b2(),l=Y1(),d=class ut{constructor(){this.bb=null,this.bb_pos=0}__init(r,a){return this.bb_pos=r,this.bb=a,this}static getRootAsNode(r,a){return(a||new ut).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsNode(r,a){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(a||new ut).__init(r.readInt32(r.position())+r.position(),r)}name(r){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,r):null}docString(r){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__string(this.bb_pos+a,r):null}domain(r){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__string(this.bb_pos+a,r):null}sinceVersion(){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt32(this.bb_pos+r):0}index(){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint32(this.bb_pos+r):0}opType(r){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.__string(this.bb_pos+a,r):null}type(){let r=this.bb.__offset(this.bb_pos,16);return r?this.bb.readInt32(this.bb_pos+r):l.NodeType.Primitive}executionProviderType(r){let a=this.bb.__offset(this.bb_pos,18);return a?this.bb.__string(this.bb_pos+a,r):null}inputs(r,a){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,a):null}inputsLength(){let r=this.bb.__offset(this.bb_pos,20);return r?this.bb.__vector_len(this.bb_pos+r):0}outputs(r,a){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,a):null}outputsLength(){let r=this.bb.__offset(this.bb_pos,22);return r?this.bb.__vector_len(this.bb_pos+r):0}attributes(r,a){let s=this.bb.__offset(this.bb_pos,24);return s?(a||new p.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}attributesLength(){let r=this.bb.__offset(this.bb_pos,24);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCounts(r){let a=this.bb.__offset(this.bb_pos,26);return a?this.bb.readInt32(this.bb.__vector(this.bb_pos+a)+r*4):0}inputArgCountsLength(){let r=this.bb.__offset(this.bb_pos,26);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCountsArray(){let r=this.bb.__offset(this.bb_pos,26);return r?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+r),this.bb.__vector_len(this.bb_pos+r)):null}implicitInputs(r,a){let s=this.bb.__offset(this.bb_pos,28);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,a):null}implicitInputsLength(){let r=this.bb.__offset(this.bb_pos,28);return r?this.bb.__vector_len(this.bb_pos+r):0}static startNode(r){r.startObject(13)}static addName(r,a){r.addFieldOffset(0,a,0)}static addDocString(r,a){r.addFieldOffset(1,a,0)}static addDomain(r,a){r.addFieldOffset(2,a,0)}static addSinceVersion(r,a){r.addFieldInt32(3,a,0)}static addIndex(r,a){r.addFieldInt32(4,a,0)}static addOpType(r,a){r.addFieldOffset(5,a,0)}static addType(r,a){r.addFieldInt32(6,a,l.NodeType.Primitive)}static addExecutionProviderType(r,a){r.addFieldOffset(7,a,0)}static addInputs(r,a){r.addFieldOffset(8,a,0)}static createInputsVector(r,a){r.startVector(4,a.length,4);for(let s=a.length-1;s>=0;s--)r.addOffset(a[s]);return r.endVector()}static startInputsVector(r,a){r.startVector(4,a,4)}static addOutputs(r,a){r.addFieldOffset(9,a,0)}static createOutputsVector(r,a){r.startVector(4,a.length,4);for(let s=a.length-1;s>=0;s--)r.addOffset(a[s]);return r.endVector()}static startOutputsVector(r,a){r.startVector(4,a,4)}static addAttributes(r,a){r.addFieldOffset(10,a,0)}static createAttributesVector(r,a){r.startVector(4,a.length,4);for(let s=a.length-1;s>=0;s--)r.addOffset(a[s]);return r.endVector()}static startAttributesVector(r,a){r.startVector(4,a,4)}static addInputArgCounts(r,a){r.addFieldOffset(11,a,0)}static createInputArgCountsVector(r,a){r.startVector(4,a.length,4);for(let s=a.length-1;s>=0;s--)r.addInt32(a[s]);return r.endVector()}static startInputArgCountsVector(r,a){r.startVector(4,a,4)}static addImplicitInputs(r,a){r.addFieldOffset(12,a,0)}static createImplicitInputsVector(r,a){r.startVector(4,a.length,4);for(let s=a.length-1;s>=0;s--)r.addOffset(a[s]);return r.endVector()}static startImplicitInputsVector(r,a){r.startVector(4,a,4)}static endNode(r){return r.endObject()}static createNode(r,a,s,c,f,h,g,_,w,b,v,x,T,S){return ut.startNode(r),ut.addName(r,a),ut.addDocString(r,s),ut.addDomain(r,c),ut.addSinceVersion(r,f),ut.addIndex(r,h),ut.addOpType(r,g),ut.addType(r,_),ut.addExecutionProviderType(r,w),ut.addInputs(r,b),ut.addOutputs(r,v),ut.addAttributes(r,x),ut.addInputArgCounts(r,T),ut.addImplicitInputs(r,S),ut.endNode(r)}};e.Node=d}),t2=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(n,i){return this.bb_pos=n,this.bb=i,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(n,i,u,p){return n.prep(4,12),n.writeInt32(p),n.writeInt32(u),n.writeInt32(i),n.offset()}};e.EdgeEnd=t}),r2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var u=i(ze()),p=t2(),l=class qr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsNodeEdge(o,r){return(r||new qr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsNodeEdge(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new qr).__init(o.readInt32(o.position())+o.position(),o)}nodeIndex(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb_pos+o):0}inputEdges(o,r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new p.EdgeEnd).__init(this.bb.__vector(this.bb_pos+a)+o*12,this.bb):null}inputEdgesLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}outputEdges(o,r){let a=this.bb.__offset(this.bb_pos,8);return a?(r||new p.EdgeEnd).__init(this.bb.__vector(this.bb_pos+a)+o*12,this.bb):null}outputEdgesLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startNodeEdge(o){o.startObject(3)}static addNodeIndex(o,r){o.addFieldInt32(0,r,0)}static addInputEdges(o,r){o.addFieldOffset(1,r,0)}static startInputEdgesVector(o,r){o.startVector(12,r,4)}static addOutputEdges(o,r){o.addFieldOffset(2,r,0)}static startOutputEdgesVector(o,r){o.startVector(12,r,4)}static endNodeEdge(o){return o.endObject()}static createNodeEdge(o,r,a,s){return qr.startNodeEdge(o),qr.addNodeIndex(o,r),qr.addInputEdges(o,a),qr.addOutputEdges(o,s),qr.endNodeEdge(o)}};e.NodeEdge=l}),n2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(l,d,o,r){r===void 0&&(r=o);var a=Object.getOwnPropertyDescriptor(d,o);(!a||("get"in a?!d.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(l,r,a)}:function(l,d,o,r){r===void 0&&(r=o),l[r]=d[o]}),n=e&&e.__setModuleDefault||(Object.create?function(l,d){Object.defineProperty(l,"default",{enumerable:!0,value:d})}:function(l,d){l.default=d}),i=e&&e.__importStar||function(l){if(l&&l.__esModule)return l;var d={};if(l!=null)for(var o in l)o!=="default"&&Object.prototype.hasOwnProperty.call(l,o)&&t(d,l,o);return n(d,l),d};Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var u=i(ze()),p=class Lt{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsNodesToOptimizeIndices(d,o){return(o||new Lt).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsNodesToOptimizeIndices(d,o){return d.setPosition(d.position()+u.SIZE_PREFIX_LENGTH),(o||new Lt).__init(d.readInt32(d.position())+d.position(),d)}nodeIndices(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+d*4):0}nodeIndicesLength(){let d=this.bb.__offset(this.bb_pos,4);return d?this.bb.__vector_len(this.bb_pos+d):0}nodeIndicesArray(){let d=this.bb.__offset(this.bb_pos,4);return d?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+d),this.bb.__vector_len(this.bb_pos+d)):null}numInputs(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.readUint32(this.bb_pos+d):0}numOutputs(){let d=this.bb.__offset(this.bb_pos,8);return d?this.bb.readUint32(this.bb_pos+d):0}hasVariadicInput(){let d=this.bb.__offset(this.bb_pos,10);return d?!!this.bb.readInt8(this.bb_pos+d):!1}hasVariadicOutput(){let d=this.bb.__offset(this.bb_pos,12);return d?!!this.bb.readInt8(this.bb_pos+d):!1}numVariadicInputs(){let d=this.bb.__offset(this.bb_pos,14);return d?this.bb.readUint32(this.bb_pos+d):0}numVariadicOutputs(){let d=this.bb.__offset(this.bb_pos,16);return d?this.bb.readUint32(this.bb_pos+d):0}static startNodesToOptimizeIndices(d){d.startObject(7)}static addNodeIndices(d,o){d.addFieldOffset(0,o,0)}static createNodeIndicesVector(d,o){d.startVector(4,o.length,4);for(let r=o.length-1;r>=0;r--)d.addInt32(o[r]);return d.endVector()}static startNodeIndicesVector(d,o){d.startVector(4,o,4)}static addNumInputs(d,o){d.addFieldInt32(1,o,0)}static addNumOutputs(d,o){d.addFieldInt32(2,o,0)}static addHasVariadicInput(d,o){d.addFieldInt8(3,+o,0)}static addHasVariadicOutput(d,o){d.addFieldInt8(4,+o,0)}static addNumVariadicInputs(d,o){d.addFieldInt32(5,o,0)}static addNumVariadicOutputs(d,o){d.addFieldInt32(6,o,0)}static endNodesToOptimizeIndices(d){return d.endObject()}static createNodesToOptimizeIndices(d,o,r,a,s,c,f,h){return Lt.startNodesToOptimizeIndices(d),Lt.addNodeIndices(d,o),Lt.addNumInputs(d,r),Lt.addNumOutputs(d,a),Lt.addHasVariadicInput(d,s),Lt.addHasVariadicOutput(d,c),Lt.addNumVariadicInputs(d,f),Lt.addNumVariadicOutputs(d,h),Lt.endNodesToOptimizeIndices(d)}};e.NodesToOptimizeIndices=p}),i2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var u=i(ze()),p=n2(),l=class Fd{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizationRecord(o,r){return(r||new Fd).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecord(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Fd).__init(o.readInt32(o.position())+o.position(),o)}actionId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}nodesToOptimizeIndices(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new p.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}producedOpIds(o,r){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.__string(this.bb.__vector(this.bb_pos+a)+o*4,r):null}producedOpIdsLength(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecord(o){o.startObject(4)}static addActionId(o,r){o.addFieldOffset(0,r,0)}static addNodesToOptimizeIndices(o,r){o.addFieldOffset(1,r,0)}static addProducedOpIds(o,r){o.addFieldOffset(3,r,0)}static createProducedOpIdsVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startProducedOpIdsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizationRecord(o){return o.endObject()}};e.RuntimeOptimizationRecord=l}),o2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var u=i(ze()),p=i2(),l=class Tn{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizationRecordContainerEntry(o,r){return(r||new Tn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Tn).__init(o.readInt32(o.position())+o.position(),o)}optimizerName(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}runtimeOptimizationRecords(o,r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new p.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+o*4),this.bb):null}runtimeOptimizationRecordsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecordContainerEntry(o){o.startObject(2)}static addOptimizerName(o,r){o.addFieldOffset(0,r,0)}static addRuntimeOptimizationRecords(o,r){o.addFieldOffset(1,r,0)}static createRuntimeOptimizationRecordsVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startRuntimeOptimizationRecordsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizationRecordContainerEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createRuntimeOptimizationRecordContainerEntry(o,r,a){return Tn.startRuntimeOptimizationRecordContainerEntry(o),Tn.addOptimizerName(o,r),Tn.addRuntimeOptimizationRecords(o,a),Tn.endRuntimeOptimizationRecordContainerEntry(o)}};e.RuntimeOptimizationRecordContainerEntry=l}),a2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var u=i(ze()),p=o2(),l=class di{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizations(o,r){return(r||new di).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizations(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new di).__init(o.readInt32(o.position())+o.position(),o)}records(o,r){let a=this.bb.__offset(this.bb_pos,4);return a?(r||new p.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+o*4),this.bb):null}recordsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizations(o){o.startObject(1)}static addRecords(o,r){o.addFieldOffset(0,r,0)}static createRecordsVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startRecordsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizations(o){return o.endObject()}static createRuntimeOptimizations(o,r){return di.startRuntimeOptimizations(o),di.addRecords(o,r),di.endRuntimeOptimizations(o)}};e.RuntimeOptimizations=l}),Ka=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.UINT8=2]="UINT8",n[n.INT8=3]="INT8",n[n.UINT16=4]="UINT16",n[n.INT16=5]="INT16",n[n.INT32=6]="INT32",n[n.INT64=7]="INT64",n[n.STRING=8]="STRING",n[n.BOOL=9]="BOOL",n[n.FLOAT16=10]="FLOAT16",n[n.DOUBLE=11]="DOUBLE",n[n.UINT32=12]="UINT32",n[n.UINT64=13]="UINT64",n[n.COMPLEX64=14]="COMPLEX64",n[n.COMPLEX128=15]="COMPLEX128",n[n.BFLOAT16=16]="BFLOAT16",n[n.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",n[n.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",n[n.FLOAT8E5M2=19]="FLOAT8E5M2",n[n.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),Xa=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var u=i(ze()),p=Ka(),l=class Ut{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsTensor(o,r){return(r||new Ut).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTensor(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Ut).__init(o.readInt32(o.position())+o.position(),o)}name(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}docString(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}dims(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}dataType(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.readInt32(this.bb_pos+o):p.TensorDataType.UNDEFINED}rawData(o){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint8(this.bb.__vector(this.bb_pos+r)+o):0}rawDataLength(){let o=this.bb.__offset(this.bb_pos,12);return o?this.bb.__vector_len(this.bb_pos+o):0}rawDataArray(){let o=this.bb.__offset(this.bb_pos,12);return o?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+o),this.bb.__vector_len(this.bb_pos+o)):null}stringData(o,r){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.__string(this.bb.__vector(this.bb_pos+a)+o*4,r):null}stringDataLength(){let o=this.bb.__offset(this.bb_pos,14);return o?this.bb.__vector_len(this.bb_pos+o):0}externalDataOffset(){let o=this.bb.__offset(this.bb_pos,16);return o?this.bb.readInt64(this.bb_pos+o):BigInt("-1")}static startTensor(o){o.startObject(7)}static addName(o,r){o.addFieldOffset(0,r,0)}static addDocString(o,r){o.addFieldOffset(1,r,0)}static addDims(o,r){o.addFieldOffset(2,r,0)}static createDimsVector(o,r){o.startVector(8,r.length,8);for(let a=r.length-1;a>=0;a--)o.addInt64(r[a]);return o.endVector()}static startDimsVector(o,r){o.startVector(8,r,8)}static addDataType(o,r){o.addFieldInt32(3,r,p.TensorDataType.UNDEFINED)}static addRawData(o,r){o.addFieldOffset(4,r,0)}static createRawDataVector(o,r){o.startVector(1,r.length,1);for(let a=r.length-1;a>=0;a--)o.addInt8(r[a]);return o.endVector()}static startRawDataVector(o,r){o.startVector(1,r,1)}static addStringData(o,r){o.addFieldOffset(5,r,0)}static createStringDataVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startStringDataVector(o,r){o.startVector(4,r,4)}static addExternalDataOffset(o,r){o.addFieldInt64(6,r,BigInt("-1"))}static endTensor(o){return o.endObject()}static createTensor(o,r,a,s,c,f,h,g){return Ut.startTensor(o),Ut.addName(o,r),Ut.addDocString(o,a),Ut.addDims(o,s),Ut.addDataType(o,c),Ut.addRawData(o,f),Ut.addStringData(o,h),Ut.addExternalDataOffset(o,g),Ut.endTensor(o)}};e.Tensor=l}),s2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var u=i(ze()),p=Xa(),l=class jd{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsSparseTensor(o,r){return(r||new jd).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSparseTensor(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new jd).__init(o.readInt32(o.position())+o.position(),o)}values(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new p.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}indices(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new p.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dims(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startSparseTensor(o){o.startObject(3)}static addValues(o,r){o.addFieldOffset(0,r,0)}static addIndices(o,r){o.addFieldOffset(1,r,0)}static addDims(o,r){o.addFieldOffset(2,r,0)}static createDimsVector(o,r){o.startVector(8,r.length,8);for(let a=r.length-1;a>=0;a--)o.addInt64(r[a]);return o.endVector()}static startDimsVector(o,r){o.startVector(8,r,8)}static endSparseTensor(o){return o.endObject()}};e.SparseTensor=l}),u2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,a,s){s===void 0&&(s=a);var c=Object.getOwnPropertyDescriptor(r,a);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[a]}}),Object.defineProperty(o,s,c)}:function(o,r,a,s){s===void 0&&(s=a),o[s]=r[a]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),i=e&&e.__importStar||function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var a in o)a!=="default"&&Object.prototype.hasOwnProperty.call(o,a)&&t(r,o,a);return n(r,o),r};Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var u=i(ze()),p=Ka(),l=Za(),d=class Ld{constructor(){this.bb=null,this.bb_pos=0}__init(r,a){return this.bb_pos=r,this.bb=a,this}static getRootAsMapType(r,a){return(a||new Ld).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsMapType(r,a){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(a||new Ld).__init(r.readInt32(r.position())+r.position(),r)}keyType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):p.TensorDataType.UNDEFINED}valueType(r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}static startMapType(r){r.startObject(2)}static addKeyType(r,a){r.addFieldInt32(0,a,p.TensorDataType.UNDEFINED)}static addValueType(r,a){r.addFieldOffset(1,a,0)}static endMapType(r){return r.endObject()}};e.MapType=d}),l2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var u=i(ze()),p=Za(),l=class pi{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsSequenceType(o,r){return(r||new pi).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSequenceType(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new pi).__init(o.readInt32(o.position())+o.position(),o)}elemType(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new p.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startSequenceType(o){o.startObject(1)}static addElemType(o,r){o.addFieldOffset(0,r,0)}static endSequenceType(o){return o.endObject()}static createSequenceType(o,r){return pi.startSequenceType(o),pi.addElemType(o,r),pi.endSequenceType(o)}};e.SequenceType=l}),d2=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.VALUE=1]="VALUE",n[n.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),p2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var u=i(ze()),p=d2(),l=class Gr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDimensionValue(o,r){return(r||new Gr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimensionValue(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Gr).__init(o.readInt32(o.position())+o.position(),o)}dimType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):p.DimensionValueType.UNKNOWN}dimValue(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readInt64(this.bb_pos+o):BigInt("0")}dimParam(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__string(this.bb_pos+r,o):null}static startDimensionValue(o){o.startObject(3)}static addDimType(o,r){o.addFieldInt8(0,r,p.DimensionValueType.UNKNOWN)}static addDimValue(o,r){o.addFieldInt64(1,r,BigInt("0"))}static addDimParam(o,r){o.addFieldOffset(2,r,0)}static endDimensionValue(o){return o.endObject()}static createDimensionValue(o,r,a,s){return Gr.startDimensionValue(o),Gr.addDimType(o,r),Gr.addDimValue(o,a),Gr.addDimParam(o,s),Gr.endDimensionValue(o)}};e.DimensionValue=l}),c2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var u=i(ze()),p=p2(),l=class In{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDimension(o,r){return(r||new In).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimension(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new In).__init(o.readInt32(o.position())+o.position(),o)}value(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new p.DimensionValue).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}denotation(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}static startDimension(o){o.startObject(2)}static addValue(o,r){o.addFieldOffset(0,r,0)}static addDenotation(o,r){o.addFieldOffset(1,r,0)}static endDimension(o){return o.endObject()}static createDimension(o,r,a){return In.startDimension(o),In.addValue(o,r),In.addDenotation(o,a),In.endDimension(o)}};e.Dimension=l}),f2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var u=i(ze()),p=c2(),l=class ci{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsShape(o,r){return(r||new ci).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsShape(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new ci).__init(o.readInt32(o.position())+o.position(),o)}dim(o,r){let a=this.bb.__offset(this.bb_pos,4);return a?(r||new p.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+o*4),this.bb):null}dimLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startShape(o){o.startObject(1)}static addDim(o,r){o.addFieldOffset(0,r,0)}static createDimVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startDimVector(o,r){o.startVector(4,r,4)}static endShape(o){return o.endObject()}static createShape(o,r){return ci.startShape(o),ci.addDim(o,r),ci.endShape(o)}};e.Shape=l}),h2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,a,s){s===void 0&&(s=a);var c=Object.getOwnPropertyDescriptor(r,a);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[a]}}),Object.defineProperty(o,s,c)}:function(o,r,a,s){s===void 0&&(s=a),o[s]=r[a]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),i=e&&e.__importStar||function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var a in o)a!=="default"&&Object.prototype.hasOwnProperty.call(o,a)&&t(r,o,a);return n(r,o),r};Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var u=i(ze()),p=f2(),l=Ka(),d=class Ud{constructor(){this.bb=null,this.bb_pos=0}__init(r,a){return this.bb_pos=r,this.bb=a,this}static getRootAsTensorTypeAndShape(r,a){return(a||new Ud).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsTensorTypeAndShape(r,a){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(a||new Ud).__init(r.readInt32(r.position())+r.position(),r)}elemType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):l.TensorDataType.UNDEFINED}shape(r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new p.Shape).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}static startTensorTypeAndShape(r){r.startObject(2)}static addElemType(r,a){r.addFieldInt32(0,a,l.TensorDataType.UNDEFINED)}static addShape(r,a){r.addFieldOffset(1,a,0)}static endTensorTypeAndShape(r){return r.endObject()}};e.TensorTypeAndShape=d}),m2=de(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.unionListToTypeInfoValue=e.unionToTypeInfoValue=e.TypeInfoValue=void 0;var t=u2(),n=l2(),i=h2(),u;(function(d){d[d.NONE=0]="NONE",d[d.tensor_type=1]="tensor_type",d[d.sequence_type=2]="sequence_type",d[d.map_type=3]="map_type"})(u||(e.TypeInfoValue=u={}));function p(d,o){switch(u[d]){case"NONE":return null;case"tensor_type":return o(new i.TensorTypeAndShape);case"sequence_type":return o(new n.SequenceType);case"map_type":return o(new t.MapType);default:return null}}e.unionToTypeInfoValue=p;function l(d,o,r){switch(u[d]){case"NONE":return null;case"tensor_type":return o(r,new i.TensorTypeAndShape);case"sequence_type":return o(r,new n.SequenceType);case"map_type":return o(r,new t.MapType);default:return null}}e.unionListToTypeInfoValue=l}),Za=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var u=i(ze()),p=m2(),l=class Wr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsTypeInfo(o,r){return(r||new Wr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTypeInfo(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Wr).__init(o.readInt32(o.position())+o.position(),o)}denotation(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}valueType(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint8(this.bb_pos+o):p.TypeInfoValue.NONE}value(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(o,this.bb_pos+r):null}static startTypeInfo(o){o.startObject(3)}static addDenotation(o,r){o.addFieldOffset(0,r,0)}static addValueType(o,r){o.addFieldInt8(1,r,p.TypeInfoValue.NONE)}static addValue(o,r){o.addFieldOffset(2,r,0)}static endTypeInfo(o){return o.endObject()}static createTypeInfo(o,r,a,s){return Wr.startTypeInfo(o),Wr.addDenotation(o,r),Wr.addValueType(o,a),Wr.addValue(o,s),Wr.endTypeInfo(o)}};e.TypeInfo=l}),g2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var u=i(ze()),p=Za(),l=class Vd{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsValueInfo(o,r){return(r||new Vd).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsValueInfo(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Vd).__init(o.readInt32(o.position())+o.position(),o)}name(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}docString(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}type(o){let r=this.bb.__offset(this.bb_pos,8);return r?(o||new p.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startValueInfo(o){o.startObject(3)}static addName(o,r){o.addFieldOffset(0,r,0)}static addDocString(o,r){o.addFieldOffset(1,r,0)}static addType(o,r){o.addFieldOffset(2,r,0)}static endValueInfo(o){return o.endObject()}};e.ValueInfo=l}),Ip=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,f,h,g){g===void 0&&(g=h);var _=Object.getOwnPropertyDescriptor(f,h);(!_||("get"in _?!f.__esModule:_.writable||_.configurable))&&(_={enumerable:!0,get:function(){return f[h]}}),Object.defineProperty(c,g,_)}:function(c,f,h,g){g===void 0&&(g=h),c[g]=f[h]}),n=e&&e.__setModuleDefault||(Object.create?function(c,f){Object.defineProperty(c,"default",{enumerable:!0,value:f})}:function(c,f){c.default=f}),i=e&&e.__importStar||function(c){if(c&&c.__esModule)return c;var f={};if(c!=null)for(var h in c)h!=="default"&&Object.prototype.hasOwnProperty.call(c,h)&&t(f,c,h);return n(f,c),f};Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var u=i(ze()),p=e2(),l=r2(),d=a2(),o=s2(),r=Xa(),a=g2(),s=class qd{constructor(){this.bb=null,this.bb_pos=0}__init(f,h){return this.bb_pos=f,this.bb=h,this}static getRootAsGraph(f,h){return(h||new qd).__init(f.readInt32(f.position())+f.position(),f)}static getSizePrefixedRootAsGraph(f,h){return f.setPosition(f.position()+u.SIZE_PREFIX_LENGTH),(h||new qd).__init(f.readInt32(f.position())+f.position(),f)}initializers(f,h){let g=this.bb.__offset(this.bb_pos,4);return g?(h||new r.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+f*4),this.bb):null}initializersLength(){let f=this.bb.__offset(this.bb_pos,4);return f?this.bb.__vector_len(this.bb_pos+f):0}nodeArgs(f,h){let g=this.bb.__offset(this.bb_pos,6);return g?(h||new a.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+f*4),this.bb):null}nodeArgsLength(){let f=this.bb.__offset(this.bb_pos,6);return f?this.bb.__vector_len(this.bb_pos+f):0}nodes(f,h){let g=this.bb.__offset(this.bb_pos,8);return g?(h||new p.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+f*4),this.bb):null}nodesLength(){let f=this.bb.__offset(this.bb_pos,8);return f?this.bb.__vector_len(this.bb_pos+f):0}maxNodeIndex(){let f=this.bb.__offset(this.bb_pos,10);return f?this.bb.readUint32(this.bb_pos+f):0}nodeEdges(f,h){let g=this.bb.__offset(this.bb_pos,12);return g?(h||new l.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+f*4),this.bb):null}nodeEdgesLength(){let f=this.bb.__offset(this.bb_pos,12);return f?this.bb.__vector_len(this.bb_pos+f):0}inputs(f,h){let g=this.bb.__offset(this.bb_pos,14);return g?this.bb.__string(this.bb.__vector(this.bb_pos+g)+f*4,h):null}inputsLength(){let f=this.bb.__offset(this.bb_pos,14);return f?this.bb.__vector_len(this.bb_pos+f):0}outputs(f,h){let g=this.bb.__offset(this.bb_pos,16);return g?this.bb.__string(this.bb.__vector(this.bb_pos+g)+f*4,h):null}outputsLength(){let f=this.bb.__offset(this.bb_pos,16);return f?this.bb.__vector_len(this.bb_pos+f):0}sparseInitializers(f,h){let g=this.bb.__offset(this.bb_pos,18);return g?(h||new o.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+f*4),this.bb):null}sparseInitializersLength(){let f=this.bb.__offset(this.bb_pos,18);return f?this.bb.__vector_len(this.bb_pos+f):0}runtimeOptimizations(f){let h=this.bb.__offset(this.bb_pos,20);return h?(f||new d.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+h),this.bb):null}static startGraph(f){f.startObject(9)}static addInitializers(f,h){f.addFieldOffset(0,h,0)}static createInitializersVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startInitializersVector(f,h){f.startVector(4,h,4)}static addNodeArgs(f,h){f.addFieldOffset(1,h,0)}static createNodeArgsVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startNodeArgsVector(f,h){f.startVector(4,h,4)}static addNodes(f,h){f.addFieldOffset(2,h,0)}static createNodesVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startNodesVector(f,h){f.startVector(4,h,4)}static addMaxNodeIndex(f,h){f.addFieldInt32(3,h,0)}static addNodeEdges(f,h){f.addFieldOffset(4,h,0)}static createNodeEdgesVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startNodeEdgesVector(f,h){f.startVector(4,h,4)}static addInputs(f,h){f.addFieldOffset(5,h,0)}static createInputsVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startInputsVector(f,h){f.startVector(4,h,4)}static addOutputs(f,h){f.addFieldOffset(6,h,0)}static createOutputsVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startOutputsVector(f,h){f.startVector(4,h,4)}static addSparseInitializers(f,h){f.addFieldOffset(7,h,0)}static createSparseInitializersVector(f,h){f.startVector(4,h.length,4);for(let g=h.length-1;g>=0;g--)f.addOffset(h[g]);return f.endVector()}static startSparseInitializersVector(f,h){f.startVector(4,h,4)}static addRuntimeOptimizations(f,h){f.addFieldOffset(8,h,0)}static endGraph(f){return f.endObject()}};e.Graph=s}),b2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,a,s,c){c===void 0&&(c=s);var f=Object.getOwnPropertyDescriptor(a,s);(!f||("get"in f?!a.__esModule:f.writable||f.configurable))&&(f={enumerable:!0,get:function(){return a[s]}}),Object.defineProperty(r,c,f)}:function(r,a,s,c){c===void 0&&(c=s),r[c]=a[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,a){Object.defineProperty(r,"default",{enumerable:!0,value:a})}:function(r,a){r.default=a}),i=e&&e.__importStar||function(r){if(r&&r.__esModule)return r;var a={};if(r!=null)for(var s in r)s!=="default"&&Object.prototype.hasOwnProperty.call(r,s)&&t(a,r,s);return n(a,r),a};Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var u=i(ze()),p=Q1(),l=Ip(),d=Xa(),o=class Gd{constructor(){this.bb=null,this.bb_pos=0}__init(a,s){return this.bb_pos=a,this.bb=s,this}static getRootAsAttribute(a,s){return(s||new Gd).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsAttribute(a,s){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(s||new Gd).__init(a.readInt32(a.position())+a.position(),a)}name(a){let s=this.bb.__offset(this.bb_pos,4);return s?this.bb.__string(this.bb_pos+s,a):null}docString(a){let s=this.bb.__offset(this.bb_pos,6);return s?this.bb.__string(this.bb_pos+s,a):null}type(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.readInt32(this.bb_pos+a):p.AttributeType.UNDEFINED}f(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.readFloat32(this.bb_pos+a):0}i(){let a=this.bb.__offset(this.bb_pos,12);return a?this.bb.readInt64(this.bb_pos+a):BigInt("0")}s(a){let s=this.bb.__offset(this.bb_pos,14);return s?this.bb.__string(this.bb_pos+s,a):null}t(a){let s=this.bb.__offset(this.bb_pos,16);return s?(a||new d.Tensor).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}g(a){let s=this.bb.__offset(this.bb_pos,18);return s?(a||new l.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}floats(a){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.readFloat32(this.bb.__vector(this.bb_pos+s)+a*4):0}floatsLength(){let a=this.bb.__offset(this.bb_pos,20);return a?this.bb.__vector_len(this.bb_pos+a):0}floatsArray(){let a=this.bb.__offset(this.bb_pos,20);return a?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+a),this.bb.__vector_len(this.bb_pos+a)):null}ints(a){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.readInt64(this.bb.__vector(this.bb_pos+s)+a*8):BigInt(0)}intsLength(){let a=this.bb.__offset(this.bb_pos,22);return a?this.bb.__vector_len(this.bb_pos+a):0}strings(a,s){let c=this.bb.__offset(this.bb_pos,24);return c?this.bb.__string(this.bb.__vector(this.bb_pos+c)+a*4,s):null}stringsLength(){let a=this.bb.__offset(this.bb_pos,24);return a?this.bb.__vector_len(this.bb_pos+a):0}tensors(a,s){let c=this.bb.__offset(this.bb_pos,26);return c?(s||new d.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+a*4),this.bb):null}tensorsLength(){let a=this.bb.__offset(this.bb_pos,26);return a?this.bb.__vector_len(this.bb_pos+a):0}graphs(a,s){let c=this.bb.__offset(this.bb_pos,28);return c?(s||new l.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+a*4),this.bb):null}graphsLength(){let a=this.bb.__offset(this.bb_pos,28);return a?this.bb.__vector_len(this.bb_pos+a):0}static startAttribute(a){a.startObject(13)}static addName(a,s){a.addFieldOffset(0,s,0)}static addDocString(a,s){a.addFieldOffset(1,s,0)}static addType(a,s){a.addFieldInt32(2,s,p.AttributeType.UNDEFINED)}static addF(a,s){a.addFieldFloat32(3,s,0)}static addI(a,s){a.addFieldInt64(4,s,BigInt("0"))}static addS(a,s){a.addFieldOffset(5,s,0)}static addT(a,s){a.addFieldOffset(6,s,0)}static addG(a,s){a.addFieldOffset(7,s,0)}static addFloats(a,s){a.addFieldOffset(8,s,0)}static createFloatsVector(a,s){a.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)a.addFloat32(s[c]);return a.endVector()}static startFloatsVector(a,s){a.startVector(4,s,4)}static addInts(a,s){a.addFieldOffset(9,s,0)}static createIntsVector(a,s){a.startVector(8,s.length,8);for(let c=s.length-1;c>=0;c--)a.addInt64(s[c]);return a.endVector()}static startIntsVector(a,s){a.startVector(8,s,8)}static addStrings(a,s){a.addFieldOffset(10,s,0)}static createStringsVector(a,s){a.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)a.addOffset(s[c]);return a.endVector()}static startStringsVector(a,s){a.startVector(4,s,4)}static addTensors(a,s){a.addFieldOffset(11,s,0)}static createTensorsVector(a,s){a.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)a.addOffset(s[c]);return a.endVector()}static startTensorsVector(a,s){a.startVector(4,s,4)}static addGraphs(a,s){a.addFieldOffset(12,s,0)}static createGraphsVector(a,s){a.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)a.addOffset(s[c]);return a.endVector()}static startGraphsVector(a,s){a.startVector(4,s,4)}static endAttribute(a){return a.endObject()}};e.Attribute=o}),y2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(l,d,o,r){r===void 0&&(r=o);var a=Object.getOwnPropertyDescriptor(d,o);(!a||("get"in a?!d.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(l,r,a)}:function(l,d,o,r){r===void 0&&(r=o),l[r]=d[o]}),n=e&&e.__setModuleDefault||(Object.create?function(l,d){Object.defineProperty(l,"default",{enumerable:!0,value:d})}:function(l,d){l.default=d}),i=e&&e.__importStar||function(l){if(l&&l.__esModule)return l;var d={};if(l!=null)for(var o in l)o!=="default"&&Object.prototype.hasOwnProperty.call(l,o)&&t(d,l,o);return n(d,l),d};Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var u=i(ze()),p=class Sn{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsDeprecatedKernelCreateInfos(d,o){return(o||new Sn).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(d,o){return d.setPosition(d.position()+u.SIZE_PREFIX_LENGTH),(o||new Sn).__init(d.readInt32(d.position())+d.position(),d)}nodeIndices(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+d*4):0}nodeIndicesLength(){let d=this.bb.__offset(this.bb_pos,4);return d?this.bb.__vector_len(this.bb_pos+d):0}nodeIndicesArray(){let d=this.bb.__offset(this.bb_pos,4);return d?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+d),this.bb.__vector_len(this.bb_pos+d)):null}kernelDefHashes(d){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint64(this.bb.__vector(this.bb_pos+o)+d*8):BigInt(0)}kernelDefHashesLength(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.__vector_len(this.bb_pos+d):0}static startDeprecatedKernelCreateInfos(d){d.startObject(2)}static addNodeIndices(d,o){d.addFieldOffset(0,o,0)}static createNodeIndicesVector(d,o){d.startVector(4,o.length,4);for(let r=o.length-1;r>=0;r--)d.addInt32(o[r]);return d.endVector()}static startNodeIndicesVector(d,o){d.startVector(4,o,4)}static addKernelDefHashes(d,o){d.addFieldOffset(1,o,0)}static createKernelDefHashesVector(d,o){d.startVector(8,o.length,8);for(let r=o.length-1;r>=0;r--)d.addInt64(o[r]);return d.endVector()}static startKernelDefHashesVector(d,o){d.startVector(8,o,8)}static endDeprecatedKernelCreateInfos(d){return d.endObject()}static createDeprecatedKernelCreateInfos(d,o,r){return Sn.startDeprecatedKernelCreateInfos(d),Sn.addNodeIndices(d,o),Sn.addKernelDefHashes(d,r),Sn.endDeprecatedKernelCreateInfos(d)}};e.DeprecatedKernelCreateInfos=p}),TO=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(l,d,o,r){r===void 0&&(r=o);var a=Object.getOwnPropertyDescriptor(d,o);(!a||("get"in a?!d.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(l,r,a)}:function(l,d,o,r){r===void 0&&(r=o),l[r]=d[o]}),n=e&&e.__setModuleDefault||(Object.create?function(l,d){Object.defineProperty(l,"default",{enumerable:!0,value:d})}:function(l,d){l.default=d}),i=e&&e.__importStar||function(l){if(l&&l.__esModule)return l;var d={};if(l!=null)for(var o in l)o!=="default"&&Object.prototype.hasOwnProperty.call(l,o)&&t(d,l,o);return n(d,l),d};Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var u=i(ze()),p=class On{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(d,o){return(o||new On).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(d,o){return d.setPosition(d.position()+u.SIZE_PREFIX_LENGTH),(o||new On).__init(d.readInt32(d.position())+d.position(),d)}nodeIndex(){let d=this.bb.__offset(this.bb_pos,4);return d?this.bb.readUint32(this.bb_pos+d):0}kernelDefHash(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.readUint64(this.bb_pos+d):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(d){d.startObject(2)}static addNodeIndex(d,o){d.addFieldInt32(0,o,0)}static addKernelDefHash(d,o){d.addFieldInt64(1,o,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(d){return d.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(d,o,r){return On.startDeprecatedNodeIndexAndKernelDefHash(d),On.addNodeIndex(d,o),On.addKernelDefHash(d,r),On.endDeprecatedNodeIndexAndKernelDefHash(d)}};e.DeprecatedNodeIndexAndKernelDefHash=p}),w2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var u=i(ze()),p=_2(),l=class Wd{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDeprecatedSubGraphSessionState(o,r){return(r||new Wd).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Wd).__init(o.readInt32(o.position())+o.position(),o)}graphId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}sessionState(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new p.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startDeprecatedSubGraphSessionState(o){o.startObject(2)}static addGraphId(o,r){o.addFieldOffset(0,r,0)}static addSessionState(o,r){o.addFieldOffset(1,r,0)}static endDeprecatedSubGraphSessionState(o){let r=o.endObject();return o.requiredField(r,4),r}};e.DeprecatedSubGraphSessionState=l}),_2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,a,s){s===void 0&&(s=a);var c=Object.getOwnPropertyDescriptor(r,a);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[a]}}),Object.defineProperty(o,s,c)}:function(o,r,a,s){s===void 0&&(s=a),o[s]=r[a]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),i=e&&e.__importStar||function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var a in o)a!=="default"&&Object.prototype.hasOwnProperty.call(o,a)&&t(r,o,a);return n(r,o),r};Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var u=i(ze()),p=y2(),l=w2(),d=class En{constructor(){this.bb=null,this.bb_pos=0}__init(r,a){return this.bb_pos=r,this.bb=a,this}static getRootAsDeprecatedSessionState(r,a){return(a||new En).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsDeprecatedSessionState(r,a){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(a||new En).__init(r.readInt32(r.position())+r.position(),r)}kernels(r){let a=this.bb.__offset(this.bb_pos,4);return a?(r||new p.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}subGraphSessionStates(r,a){let s=this.bb.__offset(this.bb_pos,6);return s?(a||new l.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}subGraphSessionStatesLength(){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__vector_len(this.bb_pos+r):0}static startDeprecatedSessionState(r){r.startObject(2)}static addKernels(r,a){r.addFieldOffset(0,a,0)}static addSubGraphSessionStates(r,a){r.addFieldOffset(1,a,0)}static createSubGraphSessionStatesVector(r,a){r.startVector(4,a.length,4);for(let s=a.length-1;s>=0;s--)r.addOffset(a[s]);return r.endVector()}static startSubGraphSessionStatesVector(r,a){r.startVector(4,a,4)}static endDeprecatedSessionState(r){return r.endObject()}static createDeprecatedSessionState(r,a,s){return En.startDeprecatedSessionState(r),En.addKernels(r,a),En.addSubGraphSessionStates(r,s),En.endDeprecatedSessionState(r)}};e.DeprecatedSessionState=d}),v2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var u=i(ze()),p=J1(),l=class An{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsKernelTypeStrArgsEntry(o,r){return(r||new An).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new An).__init(o.readInt32(o.position())+o.position(),o)}kernelTypeStr(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}args(o,r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new p.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+o*4),this.bb):null}argsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrArgsEntry(o){o.startObject(2)}static addKernelTypeStr(o,r){o.addFieldOffset(0,r,0)}static addArgs(o,r){o.addFieldOffset(1,r,0)}static createArgsVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startArgsVector(o,r){o.startVector(4,r,4)}static endKernelTypeStrArgsEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createKernelTypeStrArgsEntry(o,r,a){return An.startKernelTypeStrArgsEntry(o),An.addKernelTypeStr(o,r),An.addArgs(o,a),An.endKernelTypeStrArgsEntry(o)}};e.KernelTypeStrArgsEntry=l}),x2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var u=i(ze()),p=v2(),l=class kn{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsOpIdKernelTypeStrArgsEntry(o,r){return(r||new kn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new kn).__init(o.readInt32(o.position())+o.position(),o)}opId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}kernelTypeStrArgs(o,r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new p.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+o*4),this.bb):null}kernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startOpIdKernelTypeStrArgsEntry(o){o.startObject(2)}static addOpId(o,r){o.addFieldOffset(0,r,0)}static addKernelTypeStrArgs(o,r){o.addFieldOffset(1,r,0)}static createKernelTypeStrArgsVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startKernelTypeStrArgsVector(o,r){o.startVector(4,r,4)}static endOpIdKernelTypeStrArgsEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createOpIdKernelTypeStrArgsEntry(o,r,a){return kn.startOpIdKernelTypeStrArgsEntry(o),kn.addOpId(o,r),kn.addKernelTypeStrArgs(o,a),kn.endOpIdKernelTypeStrArgsEntry(o)}};e.OpIdKernelTypeStrArgsEntry=l}),$2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,r,a){a===void 0&&(a=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(d,a,s)}:function(d,o,r,a){a===void 0&&(a=r),d[a]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),i=e&&e.__importStar||function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var r in d)r!=="default"&&Object.prototype.hasOwnProperty.call(d,r)&&t(o,d,r);return n(o,d),o};Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var u=i(ze()),p=x2(),l=class fi{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsKernelTypeStrResolver(o,r){return(r||new fi).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrResolver(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new fi).__init(o.readInt32(o.position())+o.position(),o)}opKernelTypeStrArgs(o,r){let a=this.bb.__offset(this.bb_pos,4);return a?(r||new p.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+o*4),this.bb):null}opKernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrResolver(o){o.startObject(1)}static addOpKernelTypeStrArgs(o,r){o.addFieldOffset(0,r,0)}static createOpKernelTypeStrArgsVector(o,r){o.startVector(4,r.length,4);for(let a=r.length-1;a>=0;a--)o.addOffset(r[a]);return o.endVector()}static startOpKernelTypeStrArgsVector(o,r){o.startVector(4,r,4)}static endKernelTypeStrResolver(o){return o.endObject()}static createKernelTypeStrResolver(o,r){return fi.startKernelTypeStrResolver(o),fi.addOpKernelTypeStrArgs(o,r),fi.endKernelTypeStrResolver(o)}};e.KernelTypeStrResolver=l}),T2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(l,d,o,r){r===void 0&&(r=o);var a=Object.getOwnPropertyDescriptor(d,o);(!a||("get"in a?!d.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(l,r,a)}:function(l,d,o,r){r===void 0&&(r=o),l[r]=d[o]}),n=e&&e.__setModuleDefault||(Object.create?function(l,d){Object.defineProperty(l,"default",{enumerable:!0,value:d})}:function(l,d){l.default=d}),i=e&&e.__importStar||function(l){if(l&&l.__esModule)return l;var d={};if(l!=null)for(var o in l)o!=="default"&&Object.prototype.hasOwnProperty.call(l,o)&&t(d,l,o);return n(d,l),d};Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var u=i(ze()),p=class Pn{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsOperatorSetId(d,o){return(o||new Pn).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsOperatorSetId(d,o){return d.setPosition(d.position()+u.SIZE_PREFIX_LENGTH),(o||new Pn).__init(d.readInt32(d.position())+d.position(),d)}domain(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,d):null}version(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.readInt64(this.bb_pos+d):BigInt("0")}static startOperatorSetId(d){d.startObject(2)}static addDomain(d,o){d.addFieldOffset(0,o,0)}static addVersion(d,o){d.addFieldInt64(1,o,BigInt("0"))}static endOperatorSetId(d){return d.endObject()}static createOperatorSetId(d,o,r){return Pn.startOperatorSetId(d),Pn.addDomain(d,o),Pn.addVersion(d,r),Pn.endOperatorSetId(d)}};e.OperatorSetId=p}),I2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(l,d,o,r){r===void 0&&(r=o);var a=Object.getOwnPropertyDescriptor(d,o);(!a||("get"in a?!d.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(l,r,a)}:function(l,d,o,r){r===void 0&&(r=o),l[r]=d[o]}),n=e&&e.__setModuleDefault||(Object.create?function(l,d){Object.defineProperty(l,"default",{enumerable:!0,value:d})}:function(l,d){l.default=d}),i=e&&e.__importStar||function(l){if(l&&l.__esModule)return l;var d={};if(l!=null)for(var o in l)o!=="default"&&Object.prototype.hasOwnProperty.call(l,o)&&t(d,l,o);return n(d,l),d};Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var u=i(ze()),p=class Dn{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsStringStringEntry(d,o){return(o||new Dn).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsStringStringEntry(d,o){return d.setPosition(d.position()+u.SIZE_PREFIX_LENGTH),(o||new Dn).__init(d.readInt32(d.position())+d.position(),d)}key(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,d):null}value(d){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__string(this.bb_pos+o,d):null}static startStringStringEntry(d){d.startObject(2)}static addKey(d,o){d.addFieldOffset(0,o,0)}static addValue(d,o){d.addFieldOffset(1,o,0)}static endStringStringEntry(d){return d.endObject()}static createStringStringEntry(d,o,r){return Dn.startStringStringEntry(d),Dn.addKey(d,o),Dn.addValue(d,r),Dn.endStringStringEntry(d)}};e.StringStringEntry=p}),S2=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,a,s,c){c===void 0&&(c=s);var f=Object.getOwnPropertyDescriptor(a,s);(!f||("get"in f?!a.__esModule:f.writable||f.configurable))&&(f={enumerable:!0,get:function(){return a[s]}}),Object.defineProperty(r,c,f)}:function(r,a,s,c){c===void 0&&(c=s),r[c]=a[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,a){Object.defineProperty(r,"default",{enumerable:!0,value:a})}:function(r,a){r.default=a}),i=e&&e.__importStar||function(r){if(r&&r.__esModule)return r;var a={};if(r!=null)for(var s in r)s!=="default"&&Object.prototype.hasOwnProperty.call(r,s)&&t(a,r,s);return n(a,r),a};Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var u=i(ze()),p=Ip(),l=T2(),d=I2(),o=class Hd{constructor(){this.bb=null,this.bb_pos=0}__init(a,s){return this.bb_pos=a,this.bb=s,this}static getRootAsModel(a,s){return(s||new Hd).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsModel(a,s){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(s||new Hd).__init(a.readInt32(a.position())+a.position(),a)}irVersion(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt64(this.bb_pos+a):BigInt("0")}opsetImport(a,s){let c=this.bb.__offset(this.bb_pos,6);return c?(s||new l.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+a*4),this.bb):null}opsetImportLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}producerName(a){let s=this.bb.__offset(this.bb_pos,8);return s?this.bb.__string(this.bb_pos+s,a):null}producerVersion(a){let s=this.bb.__offset(this.bb_pos,10);return s?this.bb.__string(this.bb_pos+s,a):null}domain(a){let s=this.bb.__offset(this.bb_pos,12);return s?this.bb.__string(this.bb_pos+s,a):null}modelVersion(){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.readInt64(this.bb_pos+a):BigInt("0")}docString(a){let s=this.bb.__offset(this.bb_pos,16);return s?this.bb.__string(this.bb_pos+s,a):null}graph(a){let s=this.bb.__offset(this.bb_pos,18);return s?(a||new p.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}graphDocString(a){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb_pos+s,a):null}metadataProps(a,s){let c=this.bb.__offset(this.bb_pos,22);return c?(s||new d.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+a*4),this.bb):null}metadataPropsLength(){let a=this.bb.__offset(this.bb_pos,22);return a?this.bb.__vector_len(this.bb_pos+a):0}static startModel(a){a.startObject(10)}static addIrVersion(a,s){a.addFieldInt64(0,s,BigInt("0"))}static addOpsetImport(a,s){a.addFieldOffset(1,s,0)}static createOpsetImportVector(a,s){a.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)a.addOffset(s[c]);return a.endVector()}static startOpsetImportVector(a,s){a.startVector(4,s,4)}static addProducerName(a,s){a.addFieldOffset(2,s,0)}static addProducerVersion(a,s){a.addFieldOffset(3,s,0)}static addDomain(a,s){a.addFieldOffset(4,s,0)}static addModelVersion(a,s){a.addFieldInt64(5,s,BigInt("0"))}static addDocString(a,s){a.addFieldOffset(6,s,0)}static addGraph(a,s){a.addFieldOffset(7,s,0)}static addGraphDocString(a,s){a.addFieldOffset(8,s,0)}static addMetadataProps(a,s){a.addFieldOffset(9,s,0)}static createMetadataPropsVector(a,s){a.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)a.addOffset(s[c]);return a.endVector()}static startMetadataPropsVector(a,s){a.startVector(4,s,4)}static endModel(a){return a.endObject()}};e.Model=o}),IO=de(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,a,s){s===void 0&&(s=a);var c=Object.getOwnPropertyDescriptor(r,a);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[a]}}),Object.defineProperty(o,s,c)}:function(o,r,a,s){s===void 0&&(s=a),o[s]=r[a]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),i=e&&e.__importStar||function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var a in o)a!=="default"&&Object.prototype.hasOwnProperty.call(o,a)&&t(r,o,a);return n(r,o),r};Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var u=i(ze()),p=$2(),l=S2(),d=class Kd{constructor(){this.bb=null,this.bb_pos=0}__init(r,a){return this.bb_pos=r,this.bb=a,this}static getRootAsInferenceSession(r,a){return(a||new Kd).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsInferenceSession(r,a){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(a||new Kd).__init(r.readInt32(r.position())+r.position(),r)}static bufferHasIdentifier(r){return r.__has_identifier("ORTM")}ortVersion(r){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,r):null}model(r){let a=this.bb.__offset(this.bb_pos,6);return a?(r||new l.Model).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}kernelTypeStrResolver(r){let a=this.bb.__offset(this.bb_pos,10);return a?(r||new p.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}static startInferenceSession(r){r.startObject(4)}static addOrtVersion(r,a){r.addFieldOffset(0,a,0)}static addModel(r,a){r.addFieldOffset(1,a,0)}static addKernelTypeStrResolver(r,a){r.addFieldOffset(3,a,0)}static endInferenceSession(r){return r.endObject()}static finishInferenceSessionBuffer(r,a){r.finish(a,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(r,a){r.finish(a,"ORTM",!0)}};e.InferenceSession=d}),tE=X(()=>{"use strict";SO=ye(G1()),OO=ye(J1()),Xd=ye(b2()),lr=ye(Q1()),EO=ye(y2()),AO=ye(TO()),kO=ye(_2()),PO=ye(w2()),DO=ye(c2()),CO=ye(p2()),NO=ye(d2()),zO=ye(t2()),O2=ye(Ip()),E2=ye(IO()),RO=ye(v2()),BO=ye($2()),MO=ye(u2()),FO=ye(S2()),A2=ye(e2()),jO=ye(r2()),LO=ye(Y1()),UO=ye(n2()),VO=ye(x2()),qO=ye(T2()),GO=ye(i2()),WO=ye(o2()),HO=ye(a2()),KO=ye(l2()),XO=ye(f2()),ZO=ye(s2()),JO=ye(I2()),QO=ye(Xa()),Fa=ye(Ka()),k2=ye(h2()),YO=ye(Za()),P2=ye(m2()),eE=ye(g2())}),Ja=X(()=>{"use strict";tE()}),rE=de((e,t)=>{"use strict";t.exports=n;function n(i,u){for(var p=new Array(arguments.length-1),l=0,d=2,o=!0;d<arguments.length;)p[l++]=arguments[d++];return new Promise(function(r,a){p[l]=function(s){if(o)if(o=!1,s)a(s);else{for(var c=new Array(arguments.length-1),f=0;f<c.length;)c[f++]=arguments[f];r.apply(null,c)}};try{i.apply(u||null,p)}catch(s){o&&(o=!1,a(s))}})}}),nE=de(e=>{"use strict";var t=e;t.length=function(l){var d=l.length;if(!d)return 0;for(var o=0;--d%4>1&&l.charAt(d)==="=";)++o;return Math.ceil(l.length*3)/4-o};var n=new Array(64),i=new Array(123);for(u=0;u<64;)i[n[u]=u<26?u+65:u<52?u+71:u<62?u-4:u-59|43]=u++;var u;t.encode=function(l,d,o){for(var r=null,a=[],s=0,c=0,f;d<o;){var h=l[d++];switch(c){case 0:a[s++]=n[h>>2],f=(h&3)<<4,c=1;break;case 1:a[s++]=n[f|h>>4],f=(h&15)<<2,c=2;break;case 2:a[s++]=n[f|h>>6],a[s++]=n[h&63],c=0;break}s>8191&&((r||(r=[])).push(String.fromCharCode.apply(String,a)),s=0)}return c&&(a[s++]=n[f],a[s++]=61,c===1&&(a[s++]=61)),r?(s&&r.push(String.fromCharCode.apply(String,a.slice(0,s))),r.join("")):String.fromCharCode.apply(String,a.slice(0,s))};var p="invalid encoding";t.decode=function(l,d,o){for(var r=o,a=0,s,c=0;c<l.length;){var f=l.charCodeAt(c++);if(f===61&&a>1)break;if((f=i[f])===void 0)throw Error(p);switch(a){case 0:s=f,a=1;break;case 1:d[o++]=s<<2|(f&48)>>4,s=f,a=2;break;case 2:d[o++]=(s&15)<<4|(f&60)>>2,s=f,a=3;break;case 3:d[o++]=(s&3)<<6|f,a=0;break}}if(a===1)throw Error(p);return o-r},t.test=function(l){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(l)}}),iE=de((e,t)=>{"use strict";t.exports=n;function n(){this._listeners={}}n.prototype.on=function(i,u,p){return(this._listeners[i]||(this._listeners[i]=[])).push({fn:u,ctx:p||this}),this},n.prototype.off=function(i,u){if(i===void 0)this._listeners={};else if(u===void 0)this._listeners[i]=[];else for(var p=this._listeners[i],l=0;l<p.length;)p[l].fn===u?p.splice(l,1):++l;return this},n.prototype.emit=function(i){var u=this._listeners[i];if(u){for(var p=[],l=1;l<arguments.length;)p.push(arguments[l++]);for(l=0;l<u.length;)u[l].fn.apply(u[l++].ctx,p)}return this}}),oE=de((e,t)=>{"use strict";t.exports=n(n);function n(d){return typeof Float32Array<"u"?(function(){var o=new Float32Array([-0]),r=new Uint8Array(o.buffer),a=r[3]===128;function s(g,_,w){o[0]=g,_[w]=r[0],_[w+1]=r[1],_[w+2]=r[2],_[w+3]=r[3]}function c(g,_,w){o[0]=g,_[w]=r[3],_[w+1]=r[2],_[w+2]=r[1],_[w+3]=r[0]}d.writeFloatLE=a?s:c,d.writeFloatBE=a?c:s;function f(g,_){return r[0]=g[_],r[1]=g[_+1],r[2]=g[_+2],r[3]=g[_+3],o[0]}function h(g,_){return r[3]=g[_],r[2]=g[_+1],r[1]=g[_+2],r[0]=g[_+3],o[0]}d.readFloatLE=a?f:h,d.readFloatBE=a?h:f})():(function(){function o(a,s,c,f){var h=s<0?1:0;if(h&&(s=-s),s===0)a(1/s>0?0:2147483648,c,f);else if(isNaN(s))a(2143289344,c,f);else if(s>34028234663852886e22)a((h<<31|2139095040)>>>0,c,f);else if(s<11754943508222875e-54)a((h<<31|Math.round(s/1401298464324817e-60))>>>0,c,f);else{var g=Math.floor(Math.log(s)/Math.LN2),_=Math.round(s*Math.pow(2,-g)*8388608)&8388607;a((h<<31|g+127<<23|_)>>>0,c,f)}}d.writeFloatLE=o.bind(null,i),d.writeFloatBE=o.bind(null,u);function r(a,s,c){var f=a(s,c),h=(f>>31)*2+1,g=f>>>23&255,_=f&8388607;return g===255?_?NaN:h*(1/0):g===0?h*1401298464324817e-60*_:h*Math.pow(2,g-150)*(_+8388608)}d.readFloatLE=r.bind(null,p),d.readFloatBE=r.bind(null,l)})(),typeof Float64Array<"u"?(function(){var o=new Float64Array([-0]),r=new Uint8Array(o.buffer),a=r[7]===128;function s(g,_,w){o[0]=g,_[w]=r[0],_[w+1]=r[1],_[w+2]=r[2],_[w+3]=r[3],_[w+4]=r[4],_[w+5]=r[5],_[w+6]=r[6],_[w+7]=r[7]}function c(g,_,w){o[0]=g,_[w]=r[7],_[w+1]=r[6],_[w+2]=r[5],_[w+3]=r[4],_[w+4]=r[3],_[w+5]=r[2],_[w+6]=r[1],_[w+7]=r[0]}d.writeDoubleLE=a?s:c,d.writeDoubleBE=a?c:s;function f(g,_){return r[0]=g[_],r[1]=g[_+1],r[2]=g[_+2],r[3]=g[_+3],r[4]=g[_+4],r[5]=g[_+5],r[6]=g[_+6],r[7]=g[_+7],o[0]}function h(g,_){return r[7]=g[_],r[6]=g[_+1],r[5]=g[_+2],r[4]=g[_+3],r[3]=g[_+4],r[2]=g[_+5],r[1]=g[_+6],r[0]=g[_+7],o[0]}d.readDoubleLE=a?f:h,d.readDoubleBE=a?h:f})():(function(){function o(a,s,c,f,h,g){var _=f<0?1:0;if(_&&(f=-f),f===0)a(0,h,g+s),a(1/f>0?0:2147483648,h,g+c);else if(isNaN(f))a(0,h,g+s),a(2146959360,h,g+c);else if(f>17976931348623157e292)a(0,h,g+s),a((_<<31|2146435072)>>>0,h,g+c);else{var w;if(f<22250738585072014e-324)w=f/5e-324,a(w>>>0,h,g+s),a((_<<31|w/4294967296)>>>0,h,g+c);else{var b=Math.floor(Math.log(f)/Math.LN2);b===1024&&(b=1023),w=f*Math.pow(2,-b),a(w*4503599627370496>>>0,h,g+s),a((_<<31|b+1023<<20|w*1048576&1048575)>>>0,h,g+c)}}}d.writeDoubleLE=o.bind(null,i,0,4),d.writeDoubleBE=o.bind(null,u,4,0);function r(a,s,c,f,h){var g=a(f,h+s),_=a(f,h+c),w=(_>>31)*2+1,b=_>>>20&2047,v=4294967296*(_&1048575)+g;return b===2047?v?NaN:w*(1/0):b===0?w*5e-324*v:w*Math.pow(2,b-1075)*(v+4503599627370496)}d.readDoubleLE=r.bind(null,p,0,4),d.readDoubleBE=r.bind(null,l,4,0)})(),d}function i(d,o,r){o[r]=d&255,o[r+1]=d>>>8&255,o[r+2]=d>>>16&255,o[r+3]=d>>>24}function u(d,o,r){o[r]=d>>>24,o[r+1]=d>>>16&255,o[r+2]=d>>>8&255,o[r+3]=d&255}function p(d,o){return(d[o]|d[o+1]<<8|d[o+2]<<16|d[o+3]<<24)>>>0}function l(d,o){return(d[o]<<24|d[o+1]<<16|d[o+2]<<8|d[o+3])>>>0}}),aE=de((exports,module)=>{"use strict";module.exports=inquire;function inquire(moduleName){try{var mod=eval("quire".replace(/^/,"re"))(moduleName);if(mod&&(mod.length||Object.keys(mod).length))return mod}catch(e){}return null}}),sE=de(e=>{"use strict";var t=e;t.length=function(n){for(var i=0,u=0,p=0;p<n.length;++p)u=n.charCodeAt(p),u<128?i+=1:u<2048?i+=2:(u&64512)===55296&&(n.charCodeAt(p+1)&64512)===56320?(++p,i+=4):i+=3;return i},t.read=function(n,i,u){var p=u-i;if(p<1)return"";for(var l=null,d=[],o=0,r;i<u;)r=n[i++],r<128?d[o++]=r:r>191&&r<224?d[o++]=(r&31)<<6|n[i++]&63:r>239&&r<365?(r=((r&7)<<18|(n[i++]&63)<<12|(n[i++]&63)<<6|n[i++]&63)-65536,d[o++]=55296+(r>>10),d[o++]=56320+(r&1023)):d[o++]=(r&15)<<12|(n[i++]&63)<<6|n[i++]&63,o>8191&&((l||(l=[])).push(String.fromCharCode.apply(String,d)),o=0);return l?(o&&l.push(String.fromCharCode.apply(String,d.slice(0,o))),l.join("")):String.fromCharCode.apply(String,d.slice(0,o))},t.write=function(n,i,u){for(var p=u,l,d,o=0;o<n.length;++o)l=n.charCodeAt(o),l<128?i[u++]=l:l<2048?(i[u++]=l>>6|192,i[u++]=l&63|128):(l&64512)===55296&&((d=n.charCodeAt(o+1))&64512)===56320?(l=65536+((l&1023)<<10)+(d&1023),++o,i[u++]=l>>18|240,i[u++]=l>>12&63|128,i[u++]=l>>6&63|128,i[u++]=l&63|128):(i[u++]=l>>12|224,i[u++]=l>>6&63|128,i[u++]=l&63|128);return u-p}}),uE=de((e,t)=>{"use strict";t.exports=n;function n(i,u,p){var l=p||8192,d=l>>>1,o=null,r=l;return function(a){if(a<1||a>d)return i(a);r+a>l&&(o=i(l),r=0);var s=u.call(o,r,r+=a);return r&7&&(r=(r|7)+1),s}}}),lE=de((e,t)=>{"use strict";t.exports=i;var n=Fn();function i(d,o){this.lo=d>>>0,this.hi=o>>>0}var u=i.zero=new i(0,0);u.toNumber=function(){return 0},u.zzEncode=u.zzDecode=function(){return this},u.length=function(){return 1};var p=i.zeroHash="\0\0\0\0\0\0\0\0";i.fromNumber=function(d){if(d===0)return u;var o=d<0;o&&(d=-d);var r=d>>>0,a=(d-r)/4294967296>>>0;return o&&(a=~a>>>0,r=~r>>>0,++r>4294967295&&(r=0,++a>4294967295&&(a=0))),new i(r,a)},i.from=function(d){if(typeof d=="number")return i.fromNumber(d);if(n.isString(d))if(n.Long)d=n.Long.fromString(d);else return i.fromNumber(parseInt(d,10));return d.low||d.high?new i(d.low>>>0,d.high>>>0):u},i.prototype.toNumber=function(d){if(!d&&this.hi>>>31){var o=~this.lo+1>>>0,r=~this.hi>>>0;return o||(r=r+1>>>0),-(o+r*4294967296)}return this.lo+this.hi*4294967296},i.prototype.toLong=function(d){return n.Long?new n.Long(this.lo|0,this.hi|0,!!d):{low:this.lo|0,high:this.hi|0,unsigned:!!d}};var l=String.prototype.charCodeAt;i.fromHash=function(d){return d===p?u:new i((l.call(d,0)|l.call(d,1)<<8|l.call(d,2)<<16|l.call(d,3)<<24)>>>0,(l.call(d,4)|l.call(d,5)<<8|l.call(d,6)<<16|l.call(d,7)<<24)>>>0)},i.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},i.prototype.zzEncode=function(){var d=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^d)>>>0,this.lo=(this.lo<<1^d)>>>0,this},i.prototype.zzDecode=function(){var d=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^d)>>>0,this.hi=(this.hi>>>1^d)>>>0,this},i.prototype.length=function(){var d=this.lo,o=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return r===0?o===0?d<16384?d<128?1:2:d<2097152?3:4:o<16384?o<128?5:6:o<2097152?7:8:r<128?9:10}}),Fn=de(e=>{"use strict";var t=e;t.asPromise=rE(),t.base64=nE(),t.EventEmitter=iE(),t.float=oE(),t.inquire=aE(),t.utf8=sE(),t.pool=uE(),t.LongBits=lE(),t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(u){return typeof u=="number"&&isFinite(u)&&Math.floor(u)===u},t.isString=function(u){return typeof u=="string"||u instanceof String},t.isObject=function(u){return u&&typeof u=="object"},t.isset=t.isSet=function(u,p){var l=u[p];return l!=null&&u.hasOwnProperty(p)?typeof l!="object"||(Array.isArray(l)?l.length:Object.keys(l).length)>0:!1},t.Buffer=(function(){try{var u=t.inquire("buffer").Buffer;return u.prototype.utf8Write?u:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(u){return typeof u=="number"?t.Buffer?t._Buffer_allocUnsafe(u):new t.Array(u):t.Buffer?t._Buffer_from(u):typeof Uint8Array>"u"?u:new Uint8Array(u)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||t.inquire("long"),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(u){return u?t.LongBits.from(u).toHash():t.LongBits.zeroHash},t.longFromHash=function(u,p){var l=t.LongBits.fromHash(u);return t.Long?t.Long.fromBits(l.lo,l.hi,p):l.toNumber(!!p)};function n(u,p,l){for(var d=Object.keys(p),o=0;o<d.length;++o)(u[d[o]]===void 0||!l)&&(u[d[o]]=p[d[o]]);return u}t.merge=n,t.lcFirst=function(u){return u.charAt(0).toLowerCase()+u.substring(1)};function i(u){function p(l,d){if(!(this instanceof p))return new p(l,d);Object.defineProperty(this,"message",{get:function(){return l}}),Error.captureStackTrace?Error.captureStackTrace(this,p):Object.defineProperty(this,"stack",{value:new Error().stack||""}),d&&n(this,d)}return p.prototype=Object.create(Error.prototype,{constructor:{value:p,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return u},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),p}t.newError=i,t.ProtocolError=i("ProtocolError"),t.oneOfGetter=function(u){for(var p={},l=0;l<u.length;++l)p[u[l]]=1;return function(){for(var d=Object.keys(this),o=d.length-1;o>-1;--o)if(p[d[o]]===1&&this[d[o]]!==void 0&&this[d[o]]!==null)return d[o]}},t.oneOfSetter=function(u){return function(p){for(var l=0;l<u.length;++l)u[l]!==p&&delete this[u[l]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var u=t.Buffer;if(!u){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=u.from!==Uint8Array.from&&u.from||function(p,l){return new u(p,l)},t._Buffer_allocUnsafe=u.allocUnsafe||function(p){return new u(p)}}}),D2=de((e,t)=>{"use strict";t.exports=a;var n=Fn(),i,u=n.LongBits,p=n.base64,l=n.utf8;function d(b,v,x){this.fn=b,this.len=v,this.next=void 0,this.val=x}function o(){}function r(b){this.head=b.head,this.tail=b.tail,this.len=b.len,this.next=b.states}function a(){this.len=0,this.head=new d(o,0,0),this.tail=this.head,this.states=null}var s=function(){return n.Buffer?function(){return(a.create=function(){return new i})()}:function(){return new a}};a.create=s(),a.alloc=function(b){return new n.Array(b)},n.Array!==Array&&(a.alloc=n.pool(a.alloc,n.Array.prototype.subarray)),a.prototype._push=function(b,v,x){return this.tail=this.tail.next=new d(b,v,x),this.len+=v,this};function c(b,v,x){v[x]=b&255}function f(b,v,x){for(;b>127;)v[x++]=b&127|128,b>>>=7;v[x]=b}function h(b,v){this.len=b,this.next=void 0,this.val=v}h.prototype=Object.create(d.prototype),h.prototype.fn=f,a.prototype.uint32=function(b){return this.len+=(this.tail=this.tail.next=new h((b=b>>>0)<128?1:b<16384?2:b<2097152?3:b<268435456?4:5,b)).len,this},a.prototype.int32=function(b){return b<0?this._push(g,10,u.fromNumber(b)):this.uint32(b)},a.prototype.sint32=function(b){return this.uint32((b<<1^b>>31)>>>0)};function g(b,v,x){for(;b.hi;)v[x++]=b.lo&127|128,b.lo=(b.lo>>>7|b.hi<<25)>>>0,b.hi>>>=7;for(;b.lo>127;)v[x++]=b.lo&127|128,b.lo=b.lo>>>7;v[x++]=b.lo}a.prototype.uint64=function(b){var v=u.from(b);return this._push(g,v.length(),v)},a.prototype.int64=a.prototype.uint64,a.prototype.sint64=function(b){var v=u.from(b).zzEncode();return this._push(g,v.length(),v)},a.prototype.bool=function(b){return this._push(c,1,b?1:0)};function _(b,v,x){v[x]=b&255,v[x+1]=b>>>8&255,v[x+2]=b>>>16&255,v[x+3]=b>>>24}a.prototype.fixed32=function(b){return this._push(_,4,b>>>0)},a.prototype.sfixed32=a.prototype.fixed32,a.prototype.fixed64=function(b){var v=u.from(b);return this._push(_,4,v.lo)._push(_,4,v.hi)},a.prototype.sfixed64=a.prototype.fixed64,a.prototype.float=function(b){return this._push(n.float.writeFloatLE,4,b)},a.prototype.double=function(b){return this._push(n.float.writeDoubleLE,8,b)};var w=n.Array.prototype.set?function(b,v,x){v.set(b,x)}:function(b,v,x){for(var T=0;T<b.length;++T)v[x+T]=b[T]};a.prototype.bytes=function(b){var v=b.length>>>0;if(!v)return this._push(c,1,0);if(n.isString(b)){var x=a.alloc(v=p.length(b));p.decode(b,x,0),b=x}return this.uint32(v)._push(w,v,b)},a.prototype.string=function(b){var v=l.length(b);return v?this.uint32(v)._push(l.write,v,b):this._push(c,1,0)},a.prototype.fork=function(){return this.states=new r(this),this.head=this.tail=new d(o,0,0),this.len=0,this},a.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new d(o,0,0),this.len=0),this},a.prototype.ldelim=function(){var b=this.head,v=this.tail,x=this.len;return this.reset().uint32(x),x&&(this.tail.next=b.next,this.tail=v,this.len+=x),this},a.prototype.finish=function(){for(var b=this.head.next,v=this.constructor.alloc(this.len),x=0;b;)b.fn(b.val,v,x),x+=b.len,b=b.next;return v},a._configure=function(b){i=b,a.create=s(),i._configure()}}),dE=de((e,t)=>{"use strict";t.exports=u;var n=D2();(u.prototype=Object.create(n.prototype)).constructor=u;var i=Fn();function u(){n.call(this)}u._configure=function(){u.alloc=i._Buffer_allocUnsafe,u.writeBytesBuffer=i.Buffer&&i.Buffer.prototype instanceof Uint8Array&&i.Buffer.prototype.set.name==="set"?function(l,d,o){d.set(l,o)}:function(l,d,o){if(l.copy)l.copy(d,o,0,l.length);else for(var r=0;r<l.length;)d[o++]=l[r++]}},u.prototype.bytes=function(l){i.isString(l)&&(l=i._Buffer_from(l,"base64"));var d=l.length>>>0;return this.uint32(d),d&&this._push(u.writeBytesBuffer,d,l),this};function p(l,d,o){l.length<40?i.utf8.write(l,d,o):d.utf8Write?d.utf8Write(l,o):d.write(l,o)}u.prototype.string=function(l){var d=i.Buffer.byteLength(l);return this.uint32(d),d&&this._push(p,d,l),this},u._configure()}),C2=de((e,t)=>{"use strict";t.exports=d;var n=Fn(),i,u=n.LongBits,p=n.utf8;function l(f,h){return RangeError("index out of range: "+f.pos+" + "+(h||1)+" > "+f.len)}function d(f){this.buf=f,this.pos=0,this.len=f.length}var o=typeof Uint8Array<"u"?function(f){if(f instanceof Uint8Array||Array.isArray(f))return new d(f);throw Error("illegal buffer")}:function(f){if(Array.isArray(f))return new d(f);throw Error("illegal buffer")},r=function(){return n.Buffer?function(f){return(d.create=function(h){return n.Buffer.isBuffer(h)?new i(h):o(h)})(f)}:o};d.create=r(),d.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,d.prototype.uint32=(function(){var f=4294967295;return function(){if(f=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(f=(f|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(f=(f|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(f=(f|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(f=(f|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return f;if((this.pos+=5)>this.len)throw this.pos=this.len,l(this,10);return f}})(),d.prototype.int32=function(){return this.uint32()|0},d.prototype.sint32=function(){var f=this.uint32();return f>>>1^-(f&1)|0};function a(){var f=new u(0,0),h=0;if(this.len-this.pos>4){for(;h<4;++h)if(f.lo=(f.lo|(this.buf[this.pos]&127)<<h*7)>>>0,this.buf[this.pos++]<128)return f;if(f.lo=(f.lo|(this.buf[this.pos]&127)<<28)>>>0,f.hi=(f.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return f;h=0}else{for(;h<3;++h){if(this.pos>=this.len)throw l(this);if(f.lo=(f.lo|(this.buf[this.pos]&127)<<h*7)>>>0,this.buf[this.pos++]<128)return f}return f.lo=(f.lo|(this.buf[this.pos++]&127)<<h*7)>>>0,f}if(this.len-this.pos>4){for(;h<5;++h)if(f.hi=(f.hi|(this.buf[this.pos]&127)<<h*7+3)>>>0,this.buf[this.pos++]<128)return f}else for(;h<5;++h){if(this.pos>=this.len)throw l(this);if(f.hi=(f.hi|(this.buf[this.pos]&127)<<h*7+3)>>>0,this.buf[this.pos++]<128)return f}throw Error("invalid varint encoding")}d.prototype.bool=function(){return this.uint32()!==0};function s(f,h){return(f[h-4]|f[h-3]<<8|f[h-2]<<16|f[h-1]<<24)>>>0}d.prototype.fixed32=function(){if(this.pos+4>this.len)throw l(this,4);return s(this.buf,this.pos+=4)},d.prototype.sfixed32=function(){if(this.pos+4>this.len)throw l(this,4);return s(this.buf,this.pos+=4)|0};function c(){if(this.pos+8>this.len)throw l(this,8);return new u(s(this.buf,this.pos+=4),s(this.buf,this.pos+=4))}d.prototype.float=function(){if(this.pos+4>this.len)throw l(this,4);var f=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,f},d.prototype.double=function(){if(this.pos+8>this.len)throw l(this,4);var f=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,f},d.prototype.bytes=function(){var f=this.uint32(),h=this.pos,g=this.pos+f;if(g>this.len)throw l(this,f);if(this.pos+=f,Array.isArray(this.buf))return this.buf.slice(h,g);if(h===g){var _=n.Buffer;return _?_.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,h,g)},d.prototype.string=function(){var f=this.bytes();return p.read(f,0,f.length)},d.prototype.skip=function(f){if(typeof f=="number"){if(this.pos+f>this.len)throw l(this,f);this.pos+=f}else do if(this.pos>=this.len)throw l(this);while(this.buf[this.pos++]&128);return this},d.prototype.skipType=function(f){switch(f){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(f=this.uint32()&7)!==4;)this.skipType(f);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+f+" at offset "+this.pos)}return this},d._configure=function(f){i=f,d.create=r(),i._configure();var h=n.Long?"toLong":"toNumber";n.merge(d.prototype,{int64:function(){return a.call(this)[h](!1)},uint64:function(){return a.call(this)[h](!0)},sint64:function(){return a.call(this).zzDecode()[h](!1)},fixed64:function(){return c.call(this)[h](!0)},sfixed64:function(){return c.call(this)[h](!1)}})}}),pE=de((e,t)=>{"use strict";t.exports=u;var n=C2();(u.prototype=Object.create(n.prototype)).constructor=u;var i=Fn();function u(p){n.call(this,p)}u._configure=function(){i.Buffer&&(u.prototype._slice=i.Buffer.prototype.slice)},u.prototype.string=function(){var p=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+p,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+p,this.len))},u._configure()}),cE=de((e,t)=>{"use strict";t.exports=i;var n=Fn();(i.prototype=Object.create(n.EventEmitter.prototype)).constructor=i;function i(u,p,l){if(typeof u!="function")throw TypeError("rpcImpl must be a function");n.EventEmitter.call(this),this.rpcImpl=u,this.requestDelimited=!!p,this.responseDelimited=!!l}i.prototype.rpcCall=function u(p,l,d,o,r){if(!o)throw TypeError("request must be specified");var a=this;if(!r)return n.asPromise(u,a,p,l,d,o);if(!a.rpcImpl){setTimeout(function(){r(Error("already ended"))},0);return}try{return a.rpcImpl(p,l[a.requestDelimited?"encodeDelimited":"encode"](o).finish(),function(s,c){if(s)return a.emit("error",s,p),r(s);if(c===null){a.end(!0);return}if(!(c instanceof d))try{c=d[a.responseDelimited?"decodeDelimited":"decode"](c)}catch(f){return a.emit("error",f,p),r(f)}return a.emit("data",c,p),r(null,c)})}catch(s){a.emit("error",s,p),setTimeout(function(){r(s)},0);return}},i.prototype.end=function(u){return this.rpcImpl&&(u||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),fE=de(e=>{"use strict";var t=e;t.Service=cE()}),hE=de((e,t)=>{"use strict";t.exports={}}),mE=de(e=>{"use strict";var t=e;t.build="minimal",t.Writer=D2(),t.BufferWriter=dE(),t.Reader=C2(),t.BufferReader=pE(),t.util=Fn(),t.rpc=fE(),t.roots=hE(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),gE=de((e,t)=>{"use strict";t.exports=mE()}),Oo=de((e,t)=>{"use strict";var n=gE(),i=n.Reader,u=n.Writer,p=n.util,l=n.roots.default||(n.roots.default={});l.onnx=(function(){var d={};return d.Version=(function(){var o={},r=Object.create(o);return r[o[0]="_START_VERSION"]=0,r[o[1]="IR_VERSION_2017_10_10"]=1,r[o[2]="IR_VERSION_2017_10_30"]=2,r[o[3]="IR_VERSION_2017_11_3"]=3,r[o[4]="IR_VERSION_2019_1_22"]=4,r[o[5]="IR_VERSION_2019_3_18"]=5,r[o[6]="IR_VERSION_2019_9_19"]=6,r[o[7]="IR_VERSION_2020_5_8"]=7,r[o[8]="IR_VERSION_2021_7_30"]=8,r[o[9]="IR_VERSION"]=9,r})(),d.AttributeProto=(function(){function o(r){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.name="",o.prototype.refAttrName="",o.prototype.docString="",o.prototype.type=0,o.prototype.f=0,o.prototype.i=p.Long?p.Long.fromBits(0,0,!1):0,o.prototype.s=p.newBuffer([]),o.prototype.t=null,o.prototype.g=null,o.prototype.sparseTensor=null,o.prototype.tp=null,o.prototype.floats=p.emptyArray,o.prototype.ints=p.emptyArray,o.prototype.strings=p.emptyArray,o.prototype.tensors=p.emptyArray,o.prototype.graphs=p.emptyArray,o.prototype.sparseTensors=p.emptyArray,o.prototype.typeProtos=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&a.uint32(10).string(r.name),r.f!=null&&Object.hasOwnProperty.call(r,"f")&&a.uint32(21).float(r.f),r.i!=null&&Object.hasOwnProperty.call(r,"i")&&a.uint32(24).int64(r.i),r.s!=null&&Object.hasOwnProperty.call(r,"s")&&a.uint32(34).bytes(r.s),r.t!=null&&Object.hasOwnProperty.call(r,"t")&&l.onnx.TensorProto.encode(r.t,a.uint32(42).fork()).ldelim(),r.g!=null&&Object.hasOwnProperty.call(r,"g")&&l.onnx.GraphProto.encode(r.g,a.uint32(50).fork()).ldelim(),r.floats!=null&&r.floats.length){a.uint32(58).fork();for(var s=0;s<r.floats.length;++s)a.float(r.floats[s]);a.ldelim()}if(r.ints!=null&&r.ints.length){a.uint32(66).fork();for(var s=0;s<r.ints.length;++s)a.int64(r.ints[s]);a.ldelim()}if(r.strings!=null&&r.strings.length)for(var s=0;s<r.strings.length;++s)a.uint32(74).bytes(r.strings[s]);if(r.tensors!=null&&r.tensors.length)for(var s=0;s<r.tensors.length;++s)l.onnx.TensorProto.encode(r.tensors[s],a.uint32(82).fork()).ldelim();if(r.graphs!=null&&r.graphs.length)for(var s=0;s<r.graphs.length;++s)l.onnx.GraphProto.encode(r.graphs[s],a.uint32(90).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(106).string(r.docString),r.tp!=null&&Object.hasOwnProperty.call(r,"tp")&&l.onnx.TypeProto.encode(r.tp,a.uint32(114).fork()).ldelim(),r.typeProtos!=null&&r.typeProtos.length)for(var s=0;s<r.typeProtos.length;++s)l.onnx.TypeProto.encode(r.typeProtos[s],a.uint32(122).fork()).ldelim();if(r.type!=null&&Object.hasOwnProperty.call(r,"type")&&a.uint32(160).int32(r.type),r.refAttrName!=null&&Object.hasOwnProperty.call(r,"refAttrName")&&a.uint32(170).string(r.refAttrName),r.sparseTensor!=null&&Object.hasOwnProperty.call(r,"sparseTensor")&&l.onnx.SparseTensorProto.encode(r.sparseTensor,a.uint32(178).fork()).ldelim(),r.sparseTensors!=null&&r.sparseTensors.length)for(var s=0;s<r.sparseTensors.length;++s)l.onnx.SparseTensorProto.encode(r.sparseTensors[s],a.uint32(186).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.AttributeProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.name=r.string();break}case 21:{c.refAttrName=r.string();break}case 13:{c.docString=r.string();break}case 20:{c.type=r.int32();break}case 2:{c.f=r.float();break}case 3:{c.i=r.int64();break}case 4:{c.s=r.bytes();break}case 5:{c.t=l.onnx.TensorProto.decode(r,r.uint32());break}case 6:{c.g=l.onnx.GraphProto.decode(r,r.uint32());break}case 22:{c.sparseTensor=l.onnx.SparseTensorProto.decode(r,r.uint32());break}case 14:{c.tp=l.onnx.TypeProto.decode(r,r.uint32());break}case 7:{if(c.floats&&c.floats.length||(c.floats=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.floats.push(r.float());else c.floats.push(r.float());break}case 8:{if(c.ints&&c.ints.length||(c.ints=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.ints.push(r.int64());else c.ints.push(r.int64());break}case 9:{c.strings&&c.strings.length||(c.strings=[]),c.strings.push(r.bytes());break}case 10:{c.tensors&&c.tensors.length||(c.tensors=[]),c.tensors.push(l.onnx.TensorProto.decode(r,r.uint32()));break}case 11:{c.graphs&&c.graphs.length||(c.graphs=[]),c.graphs.push(l.onnx.GraphProto.decode(r,r.uint32()));break}case 23:{c.sparseTensors&&c.sparseTensors.length||(c.sparseTensors=[]),c.sparseTensors.push(l.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 15:{c.typeProtos&&c.typeProtos.length||(c.typeProtos=[]),c.typeProtos.push(l.onnx.TypeProto.decode(r,r.uint32()));break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!p.isString(r.name))return"name: string expected";if(r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&!p.isString(r.refAttrName))return"refAttrName: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString))return"docString: string expected";if(r.type!=null&&r.hasOwnProperty("type"))switch(r.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(r.f!=null&&r.hasOwnProperty("f")&&typeof r.f!="number")return"f: number expected";if(r.i!=null&&r.hasOwnProperty("i")&&!p.isInteger(r.i)&&!(r.i&&p.isInteger(r.i.low)&&p.isInteger(r.i.high)))return"i: integer|Long expected";if(r.s!=null&&r.hasOwnProperty("s")&&!(r.s&&typeof r.s.length=="number"||p.isString(r.s)))return"s: buffer expected";if(r.t!=null&&r.hasOwnProperty("t")){var a=l.onnx.TensorProto.verify(r.t);if(a)return"t."+a}if(r.g!=null&&r.hasOwnProperty("g")){var a=l.onnx.GraphProto.verify(r.g);if(a)return"g."+a}if(r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")){var a=l.onnx.SparseTensorProto.verify(r.sparseTensor);if(a)return"sparseTensor."+a}if(r.tp!=null&&r.hasOwnProperty("tp")){var a=l.onnx.TypeProto.verify(r.tp);if(a)return"tp."+a}if(r.floats!=null&&r.hasOwnProperty("floats")){if(!Array.isArray(r.floats))return"floats: array expected";for(var s=0;s<r.floats.length;++s)if(typeof r.floats[s]!="number")return"floats: number[] expected"}if(r.ints!=null&&r.hasOwnProperty("ints")){if(!Array.isArray(r.ints))return"ints: array expected";for(var s=0;s<r.ints.length;++s)if(!p.isInteger(r.ints[s])&&!(r.ints[s]&&p.isInteger(r.ints[s].low)&&p.isInteger(r.ints[s].high)))return"ints: integer|Long[] expected"}if(r.strings!=null&&r.hasOwnProperty("strings")){if(!Array.isArray(r.strings))return"strings: array expected";for(var s=0;s<r.strings.length;++s)if(!(r.strings[s]&&typeof r.strings[s].length=="number"||p.isString(r.strings[s])))return"strings: buffer[] expected"}if(r.tensors!=null&&r.hasOwnProperty("tensors")){if(!Array.isArray(r.tensors))return"tensors: array expected";for(var s=0;s<r.tensors.length;++s){var a=l.onnx.TensorProto.verify(r.tensors[s]);if(a)return"tensors."+a}}if(r.graphs!=null&&r.hasOwnProperty("graphs")){if(!Array.isArray(r.graphs))return"graphs: array expected";for(var s=0;s<r.graphs.length;++s){var a=l.onnx.GraphProto.verify(r.graphs[s]);if(a)return"graphs."+a}}if(r.sparseTensors!=null&&r.hasOwnProperty("sparseTensors")){if(!Array.isArray(r.sparseTensors))return"sparseTensors: array expected";for(var s=0;s<r.sparseTensors.length;++s){var a=l.onnx.SparseTensorProto.verify(r.sparseTensors[s]);if(a)return"sparseTensors."+a}}if(r.typeProtos!=null&&r.hasOwnProperty("typeProtos")){if(!Array.isArray(r.typeProtos))return"typeProtos: array expected";for(var s=0;s<r.typeProtos.length;++s){var a=l.onnx.TypeProto.verify(r.typeProtos[s]);if(a)return"typeProtos."+a}}return null},o.fromObject=function(r){if(r instanceof l.onnx.AttributeProto)return r;var a=new l.onnx.AttributeProto;switch(r.name!=null&&(a.name=String(r.name)),r.refAttrName!=null&&(a.refAttrName=String(r.refAttrName)),r.docString!=null&&(a.docString=String(r.docString)),r.type){default:if(typeof r.type=="number"){a.type=r.type;break}break;case"UNDEFINED":case 0:a.type=0;break;case"FLOAT":case 1:a.type=1;break;case"INT":case 2:a.type=2;break;case"STRING":case 3:a.type=3;break;case"TENSOR":case 4:a.type=4;break;case"GRAPH":case 5:a.type=5;break;case"SPARSE_TENSOR":case 11:a.type=11;break;case"TYPE_PROTO":case 13:a.type=13;break;case"FLOATS":case 6:a.type=6;break;case"INTS":case 7:a.type=7;break;case"STRINGS":case 8:a.type=8;break;case"TENSORS":case 9:a.type=9;break;case"GRAPHS":case 10:a.type=10;break;case"SPARSE_TENSORS":case 12:a.type=12;break;case"TYPE_PROTOS":case 14:a.type=14;break}if(r.f!=null&&(a.f=Number(r.f)),r.i!=null&&(p.Long?(a.i=p.Long.fromValue(r.i)).unsigned=!1:typeof r.i=="string"?a.i=parseInt(r.i,10):typeof r.i=="number"?a.i=r.i:typeof r.i=="object"&&(a.i=new p.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber())),r.s!=null&&(typeof r.s=="string"?p.base64.decode(r.s,a.s=p.newBuffer(p.base64.length(r.s)),0):r.s.length>=0&&(a.s=r.s)),r.t!=null){if(typeof r.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");a.t=l.onnx.TensorProto.fromObject(r.t)}if(r.g!=null){if(typeof r.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");a.g=l.onnx.GraphProto.fromObject(r.g)}if(r.sparseTensor!=null){if(typeof r.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");a.sparseTensor=l.onnx.SparseTensorProto.fromObject(r.sparseTensor)}if(r.tp!=null){if(typeof r.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");a.tp=l.onnx.TypeProto.fromObject(r.tp)}if(r.floats){if(!Array.isArray(r.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");a.floats=[];for(var s=0;s<r.floats.length;++s)a.floats[s]=Number(r.floats[s])}if(r.ints){if(!Array.isArray(r.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");a.ints=[];for(var s=0;s<r.ints.length;++s)p.Long?(a.ints[s]=p.Long.fromValue(r.ints[s])).unsigned=!1:typeof r.ints[s]=="string"?a.ints[s]=parseInt(r.ints[s],10):typeof r.ints[s]=="number"?a.ints[s]=r.ints[s]:typeof r.ints[s]=="object"&&(a.ints[s]=new p.LongBits(r.ints[s].low>>>0,r.ints[s].high>>>0).toNumber())}if(r.strings){if(!Array.isArray(r.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");a.strings=[];for(var s=0;s<r.strings.length;++s)typeof r.strings[s]=="string"?p.base64.decode(r.strings[s],a.strings[s]=p.newBuffer(p.base64.length(r.strings[s])),0):r.strings[s].length>=0&&(a.strings[s]=r.strings[s])}if(r.tensors){if(!Array.isArray(r.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");a.tensors=[];for(var s=0;s<r.tensors.length;++s){if(typeof r.tensors[s]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");a.tensors[s]=l.onnx.TensorProto.fromObject(r.tensors[s])}}if(r.graphs){if(!Array.isArray(r.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");a.graphs=[];for(var s=0;s<r.graphs.length;++s){if(typeof r.graphs[s]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");a.graphs[s]=l.onnx.GraphProto.fromObject(r.graphs[s])}}if(r.sparseTensors){if(!Array.isArray(r.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");a.sparseTensors=[];for(var s=0;s<r.sparseTensors.length;++s){if(typeof r.sparseTensors[s]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");a.sparseTensors[s]=l.onnx.SparseTensorProto.fromObject(r.sparseTensors[s])}}if(r.typeProtos){if(!Array.isArray(r.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");a.typeProtos=[];for(var s=0;s<r.typeProtos.length;++s){if(typeof r.typeProtos[s]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");a.typeProtos[s]=l.onnx.TypeProto.fromObject(r.typeProtos[s])}}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.floats=[],s.ints=[],s.strings=[],s.tensors=[],s.graphs=[],s.typeProtos=[],s.sparseTensors=[]),a.defaults){if(s.name="",s.f=0,p.Long){var c=new p.Long(0,0,!1);s.i=a.longs===String?c.toString():a.longs===Number?c.toNumber():c}else s.i=a.longs===String?"0":0;a.bytes===String?s.s="":(s.s=[],a.bytes!==Array&&(s.s=p.newBuffer(s.s))),s.t=null,s.g=null,s.docString="",s.tp=null,s.type=a.enums===String?"UNDEFINED":0,s.refAttrName="",s.sparseTensor=null}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.f!=null&&r.hasOwnProperty("f")&&(s.f=a.json&&!isFinite(r.f)?String(r.f):r.f),r.i!=null&&r.hasOwnProperty("i")&&(typeof r.i=="number"?s.i=a.longs===String?String(r.i):r.i:s.i=a.longs===String?p.Long.prototype.toString.call(r.i):a.longs===Number?new p.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber():r.i),r.s!=null&&r.hasOwnProperty("s")&&(s.s=a.bytes===String?p.base64.encode(r.s,0,r.s.length):a.bytes===Array?Array.prototype.slice.call(r.s):r.s),r.t!=null&&r.hasOwnProperty("t")&&(s.t=l.onnx.TensorProto.toObject(r.t,a)),r.g!=null&&r.hasOwnProperty("g")&&(s.g=l.onnx.GraphProto.toObject(r.g,a)),r.floats&&r.floats.length){s.floats=[];for(var f=0;f<r.floats.length;++f)s.floats[f]=a.json&&!isFinite(r.floats[f])?String(r.floats[f]):r.floats[f]}if(r.ints&&r.ints.length){s.ints=[];for(var f=0;f<r.ints.length;++f)typeof r.ints[f]=="number"?s.ints[f]=a.longs===String?String(r.ints[f]):r.ints[f]:s.ints[f]=a.longs===String?p.Long.prototype.toString.call(r.ints[f]):a.longs===Number?new p.LongBits(r.ints[f].low>>>0,r.ints[f].high>>>0).toNumber():r.ints[f]}if(r.strings&&r.strings.length){s.strings=[];for(var f=0;f<r.strings.length;++f)s.strings[f]=a.bytes===String?p.base64.encode(r.strings[f],0,r.strings[f].length):a.bytes===Array?Array.prototype.slice.call(r.strings[f]):r.strings[f]}if(r.tensors&&r.tensors.length){s.tensors=[];for(var f=0;f<r.tensors.length;++f)s.tensors[f]=l.onnx.TensorProto.toObject(r.tensors[f],a)}if(r.graphs&&r.graphs.length){s.graphs=[];for(var f=0;f<r.graphs.length;++f)s.graphs[f]=l.onnx.GraphProto.toObject(r.graphs[f],a)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.tp!=null&&r.hasOwnProperty("tp")&&(s.tp=l.onnx.TypeProto.toObject(r.tp,a)),r.typeProtos&&r.typeProtos.length){s.typeProtos=[];for(var f=0;f<r.typeProtos.length;++f)s.typeProtos[f]=l.onnx.TypeProto.toObject(r.typeProtos[f],a)}if(r.type!=null&&r.hasOwnProperty("type")&&(s.type=a.enums===String?l.onnx.AttributeProto.AttributeType[r.type]===void 0?r.type:l.onnx.AttributeProto.AttributeType[r.type]:r.type),r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&(s.refAttrName=r.refAttrName),r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")&&(s.sparseTensor=l.onnx.SparseTensorProto.toObject(r.sparseTensor,a)),r.sparseTensors&&r.sparseTensors.length){s.sparseTensors=[];for(var f=0;f<r.sparseTensors.length;++f)s.sparseTensors[f]=l.onnx.SparseTensorProto.toObject(r.sparseTensors[f],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.AttributeProto"},o.AttributeType=(function(){var r={},a=Object.create(r);return a[r[0]="UNDEFINED"]=0,a[r[1]="FLOAT"]=1,a[r[2]="INT"]=2,a[r[3]="STRING"]=3,a[r[4]="TENSOR"]=4,a[r[5]="GRAPH"]=5,a[r[11]="SPARSE_TENSOR"]=11,a[r[13]="TYPE_PROTO"]=13,a[r[6]="FLOATS"]=6,a[r[7]="INTS"]=7,a[r[8]="STRINGS"]=8,a[r[9]="TENSORS"]=9,a[r[10]="GRAPHS"]=10,a[r[12]="SPARSE_TENSORS"]=12,a[r[14]="TYPE_PROTOS"]=14,a})(),o})(),d.ValueInfoProto=(function(){function o(r){if(r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.name="",o.prototype.type=null,o.prototype.docString="",o.create=function(r){return new o(r)},o.encode=function(r,a){return a||(a=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&a.uint32(10).string(r.name),r.type!=null&&Object.hasOwnProperty.call(r,"type")&&l.onnx.TypeProto.encode(r.type,a.uint32(18).fork()).ldelim(),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(26).string(r.docString),a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.ValueInfoProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.name=r.string();break}case 2:{c.type=l.onnx.TypeProto.decode(r,r.uint32());break}case 3:{c.docString=r.string();break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!p.isString(r.name))return"name: string expected";if(r.type!=null&&r.hasOwnProperty("type")){var a=l.onnx.TypeProto.verify(r.type);if(a)return"type."+a}return r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString)?"docString: string expected":null},o.fromObject=function(r){if(r instanceof l.onnx.ValueInfoProto)return r;var a=new l.onnx.ValueInfoProto;if(r.name!=null&&(a.name=String(r.name)),r.type!=null){if(typeof r.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");a.type=l.onnx.TypeProto.fromObject(r.type)}return r.docString!=null&&(a.docString=String(r.docString)),a},o.toObject=function(r,a){a||(a={});var s={};return a.defaults&&(s.name="",s.type=null,s.docString=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.type!=null&&r.hasOwnProperty("type")&&(s.type=l.onnx.TypeProto.toObject(r.type,a)),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ValueInfoProto"},o})(),d.NodeProto=(function(){function o(r){if(this.input=[],this.output=[],this.attribute=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.input=p.emptyArray,o.prototype.output=p.emptyArray,o.prototype.name="",o.prototype.opType="",o.prototype.domain="",o.prototype.attribute=p.emptyArray,o.prototype.docString="",o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)a.uint32(10).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)a.uint32(18).string(r.output[s]);if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&a.uint32(26).string(r.name),r.opType!=null&&Object.hasOwnProperty.call(r,"opType")&&a.uint32(34).string(r.opType),r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)l.onnx.AttributeProto.encode(r.attribute[s],a.uint32(42).fork()).ldelim();return r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(50).string(r.docString),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&a.uint32(58).string(r.domain),a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.NodeProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.input&&c.input.length||(c.input=[]),c.input.push(r.string());break}case 2:{c.output&&c.output.length||(c.output=[]),c.output.push(r.string());break}case 3:{c.name=r.string();break}case 4:{c.opType=r.string();break}case 7:{c.domain=r.string();break}case 5:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(l.onnx.AttributeProto.decode(r,r.uint32()));break}case 6:{c.docString=r.string();break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var a=0;a<r.input.length;++a)if(!p.isString(r.input[a]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var a=0;a<r.output.length;++a)if(!p.isString(r.output[a]))return"output: string[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!p.isString(r.name))return"name: string expected";if(r.opType!=null&&r.hasOwnProperty("opType")&&!p.isString(r.opType))return"opType: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!p.isString(r.domain))return"domain: string expected";if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var a=0;a<r.attribute.length;++a){var s=l.onnx.AttributeProto.verify(r.attribute[a]);if(s)return"attribute."+s}}return r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString)?"docString: string expected":null},o.fromObject=function(r){if(r instanceof l.onnx.NodeProto)return r;var a=new l.onnx.NodeProto;if(r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.NodeProto.input: array expected");a.input=[];for(var s=0;s<r.input.length;++s)a.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.NodeProto.output: array expected");a.output=[];for(var s=0;s<r.output.length;++s)a.output[s]=String(r.output[s])}if(r.name!=null&&(a.name=String(r.name)),r.opType!=null&&(a.opType=String(r.opType)),r.domain!=null&&(a.domain=String(r.domain)),r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");a.attribute=[];for(var s=0;s<r.attribute.length;++s){if(typeof r.attribute[s]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");a.attribute[s]=l.onnx.AttributeProto.fromObject(r.attribute[s])}}return r.docString!=null&&(a.docString=String(r.docString)),a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.input=[],s.output=[],s.attribute=[]),a.defaults&&(s.name="",s.opType="",s.docString="",s.domain=""),r.input&&r.input.length){s.input=[];for(var c=0;c<r.input.length;++c)s.input[c]=r.input[c]}if(r.output&&r.output.length){s.output=[];for(var c=0;c<r.output.length;++c)s.output[c]=r.output[c]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.opType!=null&&r.hasOwnProperty("opType")&&(s.opType=r.opType),r.attribute&&r.attribute.length){s.attribute=[];for(var c=0;c<r.attribute.length;++c)s.attribute[c]=l.onnx.AttributeProto.toObject(r.attribute[c],a)}return r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.NodeProto"},o})(),d.TrainingInfoProto=(function(){function o(r){if(this.initializationBinding=[],this.updateBinding=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.initialization=null,o.prototype.algorithm=null,o.prototype.initializationBinding=p.emptyArray,o.prototype.updateBinding=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.initialization!=null&&Object.hasOwnProperty.call(r,"initialization")&&l.onnx.GraphProto.encode(r.initialization,a.uint32(10).fork()).ldelim(),r.algorithm!=null&&Object.hasOwnProperty.call(r,"algorithm")&&l.onnx.GraphProto.encode(r.algorithm,a.uint32(18).fork()).ldelim(),r.initializationBinding!=null&&r.initializationBinding.length)for(var s=0;s<r.initializationBinding.length;++s)l.onnx.StringStringEntryProto.encode(r.initializationBinding[s],a.uint32(26).fork()).ldelim();if(r.updateBinding!=null&&r.updateBinding.length)for(var s=0;s<r.updateBinding.length;++s)l.onnx.StringStringEntryProto.encode(r.updateBinding[s],a.uint32(34).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.TrainingInfoProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.initialization=l.onnx.GraphProto.decode(r,r.uint32());break}case 2:{c.algorithm=l.onnx.GraphProto.decode(r,r.uint32());break}case 3:{c.initializationBinding&&c.initializationBinding.length||(c.initializationBinding=[]),c.initializationBinding.push(l.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 4:{c.updateBinding&&c.updateBinding.length||(c.updateBinding=[]),c.updateBinding.push(l.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.initialization!=null&&r.hasOwnProperty("initialization")){var a=l.onnx.GraphProto.verify(r.initialization);if(a)return"initialization."+a}if(r.algorithm!=null&&r.hasOwnProperty("algorithm")){var a=l.onnx.GraphProto.verify(r.algorithm);if(a)return"algorithm."+a}if(r.initializationBinding!=null&&r.hasOwnProperty("initializationBinding")){if(!Array.isArray(r.initializationBinding))return"initializationBinding: array expected";for(var s=0;s<r.initializationBinding.length;++s){var a=l.onnx.StringStringEntryProto.verify(r.initializationBinding[s]);if(a)return"initializationBinding."+a}}if(r.updateBinding!=null&&r.hasOwnProperty("updateBinding")){if(!Array.isArray(r.updateBinding))return"updateBinding: array expected";for(var s=0;s<r.updateBinding.length;++s){var a=l.onnx.StringStringEntryProto.verify(r.updateBinding[s]);if(a)return"updateBinding."+a}}return null},o.fromObject=function(r){if(r instanceof l.onnx.TrainingInfoProto)return r;var a=new l.onnx.TrainingInfoProto;if(r.initialization!=null){if(typeof r.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");a.initialization=l.onnx.GraphProto.fromObject(r.initialization)}if(r.algorithm!=null){if(typeof r.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");a.algorithm=l.onnx.GraphProto.fromObject(r.algorithm)}if(r.initializationBinding){if(!Array.isArray(r.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");a.initializationBinding=[];for(var s=0;s<r.initializationBinding.length;++s){if(typeof r.initializationBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");a.initializationBinding[s]=l.onnx.StringStringEntryProto.fromObject(r.initializationBinding[s])}}if(r.updateBinding){if(!Array.isArray(r.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");a.updateBinding=[];for(var s=0;s<r.updateBinding.length;++s){if(typeof r.updateBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");a.updateBinding[s]=l.onnx.StringStringEntryProto.fromObject(r.updateBinding[s])}}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.initializationBinding=[],s.updateBinding=[]),a.defaults&&(s.initialization=null,s.algorithm=null),r.initialization!=null&&r.hasOwnProperty("initialization")&&(s.initialization=l.onnx.GraphProto.toObject(r.initialization,a)),r.algorithm!=null&&r.hasOwnProperty("algorithm")&&(s.algorithm=l.onnx.GraphProto.toObject(r.algorithm,a)),r.initializationBinding&&r.initializationBinding.length){s.initializationBinding=[];for(var c=0;c<r.initializationBinding.length;++c)s.initializationBinding[c]=l.onnx.StringStringEntryProto.toObject(r.initializationBinding[c],a)}if(r.updateBinding&&r.updateBinding.length){s.updateBinding=[];for(var c=0;c<r.updateBinding.length;++c)s.updateBinding[c]=l.onnx.StringStringEntryProto.toObject(r.updateBinding[c],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TrainingInfoProto"},o})(),d.ModelProto=(function(){function o(r){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.irVersion=p.Long?p.Long.fromBits(0,0,!1):0,o.prototype.opsetImport=p.emptyArray,o.prototype.producerName="",o.prototype.producerVersion="",o.prototype.domain="",o.prototype.modelVersion=p.Long?p.Long.fromBits(0,0,!1):0,o.prototype.docString="",o.prototype.graph=null,o.prototype.metadataProps=p.emptyArray,o.prototype.trainingInfo=p.emptyArray,o.prototype.functions=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.irVersion!=null&&Object.hasOwnProperty.call(r,"irVersion")&&a.uint32(8).int64(r.irVersion),r.producerName!=null&&Object.hasOwnProperty.call(r,"producerName")&&a.uint32(18).string(r.producerName),r.producerVersion!=null&&Object.hasOwnProperty.call(r,"producerVersion")&&a.uint32(26).string(r.producerVersion),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&a.uint32(34).string(r.domain),r.modelVersion!=null&&Object.hasOwnProperty.call(r,"modelVersion")&&a.uint32(40).int64(r.modelVersion),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(50).string(r.docString),r.graph!=null&&Object.hasOwnProperty.call(r,"graph")&&l.onnx.GraphProto.encode(r.graph,a.uint32(58).fork()).ldelim(),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)l.onnx.OperatorSetIdProto.encode(r.opsetImport[s],a.uint32(66).fork()).ldelim();if(r.metadataProps!=null&&r.metadataProps.length)for(var s=0;s<r.metadataProps.length;++s)l.onnx.StringStringEntryProto.encode(r.metadataProps[s],a.uint32(114).fork()).ldelim();if(r.trainingInfo!=null&&r.trainingInfo.length)for(var s=0;s<r.trainingInfo.length;++s)l.onnx.TrainingInfoProto.encode(r.trainingInfo[s],a.uint32(162).fork()).ldelim();if(r.functions!=null&&r.functions.length)for(var s=0;s<r.functions.length;++s)l.onnx.FunctionProto.encode(r.functions[s],a.uint32(202).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.ModelProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.irVersion=r.int64();break}case 8:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(l.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 2:{c.producerName=r.string();break}case 3:{c.producerVersion=r.string();break}case 4:{c.domain=r.string();break}case 5:{c.modelVersion=r.int64();break}case 6:{c.docString=r.string();break}case 7:{c.graph=l.onnx.GraphProto.decode(r,r.uint32());break}case 14:{c.metadataProps&&c.metadataProps.length||(c.metadataProps=[]),c.metadataProps.push(l.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 20:{c.trainingInfo&&c.trainingInfo.length||(c.trainingInfo=[]),c.trainingInfo.push(l.onnx.TrainingInfoProto.decode(r,r.uint32()));break}case 25:{c.functions&&c.functions.length||(c.functions=[]),c.functions.push(l.onnx.FunctionProto.decode(r,r.uint32()));break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&!p.isInteger(r.irVersion)&&!(r.irVersion&&p.isInteger(r.irVersion.low)&&p.isInteger(r.irVersion.high)))return"irVersion: integer|Long expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var a=0;a<r.opsetImport.length;++a){var s=l.onnx.OperatorSetIdProto.verify(r.opsetImport[a]);if(s)return"opsetImport."+s}}if(r.producerName!=null&&r.hasOwnProperty("producerName")&&!p.isString(r.producerName))return"producerName: string expected";if(r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&!p.isString(r.producerVersion))return"producerVersion: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!p.isString(r.domain))return"domain: string expected";if(r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&!p.isInteger(r.modelVersion)&&!(r.modelVersion&&p.isInteger(r.modelVersion.low)&&p.isInteger(r.modelVersion.high)))return"modelVersion: integer|Long expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString))return"docString: string expected";if(r.graph!=null&&r.hasOwnProperty("graph")){var s=l.onnx.GraphProto.verify(r.graph);if(s)return"graph."+s}if(r.metadataProps!=null&&r.hasOwnProperty("metadataProps")){if(!Array.isArray(r.metadataProps))return"metadataProps: array expected";for(var a=0;a<r.metadataProps.length;++a){var s=l.onnx.StringStringEntryProto.verify(r.metadataProps[a]);if(s)return"metadataProps."+s}}if(r.trainingInfo!=null&&r.hasOwnProperty("trainingInfo")){if(!Array.isArray(r.trainingInfo))return"trainingInfo: array expected";for(var a=0;a<r.trainingInfo.length;++a){var s=l.onnx.TrainingInfoProto.verify(r.trainingInfo[a]);if(s)return"trainingInfo."+s}}if(r.functions!=null&&r.hasOwnProperty("functions")){if(!Array.isArray(r.functions))return"functions: array expected";for(var a=0;a<r.functions.length;++a){var s=l.onnx.FunctionProto.verify(r.functions[a]);if(s)return"functions."+s}}return null},o.fromObject=function(r){if(r instanceof l.onnx.ModelProto)return r;var a=new l.onnx.ModelProto;if(r.irVersion!=null&&(p.Long?(a.irVersion=p.Long.fromValue(r.irVersion)).unsigned=!1:typeof r.irVersion=="string"?a.irVersion=parseInt(r.irVersion,10):typeof r.irVersion=="number"?a.irVersion=r.irVersion:typeof r.irVersion=="object"&&(a.irVersion=new p.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber())),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");a.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");a.opsetImport[s]=l.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}if(r.producerName!=null&&(a.producerName=String(r.producerName)),r.producerVersion!=null&&(a.producerVersion=String(r.producerVersion)),r.domain!=null&&(a.domain=String(r.domain)),r.modelVersion!=null&&(p.Long?(a.modelVersion=p.Long.fromValue(r.modelVersion)).unsigned=!1:typeof r.modelVersion=="string"?a.modelVersion=parseInt(r.modelVersion,10):typeof r.modelVersion=="number"?a.modelVersion=r.modelVersion:typeof r.modelVersion=="object"&&(a.modelVersion=new p.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber())),r.docString!=null&&(a.docString=String(r.docString)),r.graph!=null){if(typeof r.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");a.graph=l.onnx.GraphProto.fromObject(r.graph)}if(r.metadataProps){if(!Array.isArray(r.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");a.metadataProps=[];for(var s=0;s<r.metadataProps.length;++s){if(typeof r.metadataProps[s]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");a.metadataProps[s]=l.onnx.StringStringEntryProto.fromObject(r.metadataProps[s])}}if(r.trainingInfo){if(!Array.isArray(r.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");a.trainingInfo=[];for(var s=0;s<r.trainingInfo.length;++s){if(typeof r.trainingInfo[s]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");a.trainingInfo[s]=l.onnx.TrainingInfoProto.fromObject(r.trainingInfo[s])}}if(r.functions){if(!Array.isArray(r.functions))throw TypeError(".onnx.ModelProto.functions: array expected");a.functions=[];for(var s=0;s<r.functions.length;++s){if(typeof r.functions[s]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");a.functions[s]=l.onnx.FunctionProto.fromObject(r.functions[s])}}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.opsetImport=[],s.metadataProps=[],s.trainingInfo=[],s.functions=[]),a.defaults){if(p.Long){var c=new p.Long(0,0,!1);s.irVersion=a.longs===String?c.toString():a.longs===Number?c.toNumber():c}else s.irVersion=a.longs===String?"0":0;if(s.producerName="",s.producerVersion="",s.domain="",p.Long){var c=new p.Long(0,0,!1);s.modelVersion=a.longs===String?c.toString():a.longs===Number?c.toNumber():c}else s.modelVersion=a.longs===String?"0":0;s.docString="",s.graph=null}if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&(typeof r.irVersion=="number"?s.irVersion=a.longs===String?String(r.irVersion):r.irVersion:s.irVersion=a.longs===String?p.Long.prototype.toString.call(r.irVersion):a.longs===Number?new p.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber():r.irVersion),r.producerName!=null&&r.hasOwnProperty("producerName")&&(s.producerName=r.producerName),r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&(s.producerVersion=r.producerVersion),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&(typeof r.modelVersion=="number"?s.modelVersion=a.longs===String?String(r.modelVersion):r.modelVersion:s.modelVersion=a.longs===String?p.Long.prototype.toString.call(r.modelVersion):a.longs===Number?new p.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber():r.modelVersion),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.graph!=null&&r.hasOwnProperty("graph")&&(s.graph=l.onnx.GraphProto.toObject(r.graph,a)),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var f=0;f<r.opsetImport.length;++f)s.opsetImport[f]=l.onnx.OperatorSetIdProto.toObject(r.opsetImport[f],a)}if(r.metadataProps&&r.metadataProps.length){s.metadataProps=[];for(var f=0;f<r.metadataProps.length;++f)s.metadataProps[f]=l.onnx.StringStringEntryProto.toObject(r.metadataProps[f],a)}if(r.trainingInfo&&r.trainingInfo.length){s.trainingInfo=[];for(var f=0;f<r.trainingInfo.length;++f)s.trainingInfo[f]=l.onnx.TrainingInfoProto.toObject(r.trainingInfo[f],a)}if(r.functions&&r.functions.length){s.functions=[];for(var f=0;f<r.functions.length;++f)s.functions[f]=l.onnx.FunctionProto.toObject(r.functions[f],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ModelProto"},o})(),d.StringStringEntryProto=(function(){function o(r){if(r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.key="",o.prototype.value="",o.create=function(r){return new o(r)},o.encode=function(r,a){return a||(a=u.create()),r.key!=null&&Object.hasOwnProperty.call(r,"key")&&a.uint32(10).string(r.key),r.value!=null&&Object.hasOwnProperty.call(r,"value")&&a.uint32(18).string(r.value),a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.StringStringEntryProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.key=r.string();break}case 2:{c.value=r.string();break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){return typeof r!="object"||r===null?"object expected":r.key!=null&&r.hasOwnProperty("key")&&!p.isString(r.key)?"key: string expected":r.value!=null&&r.hasOwnProperty("value")&&!p.isString(r.value)?"value: string expected":null},o.fromObject=function(r){if(r instanceof l.onnx.StringStringEntryProto)return r;var a=new l.onnx.StringStringEntryProto;return r.key!=null&&(a.key=String(r.key)),r.value!=null&&(a.value=String(r.value)),a},o.toObject=function(r,a){a||(a={});var s={};return a.defaults&&(s.key="",s.value=""),r.key!=null&&r.hasOwnProperty("key")&&(s.key=r.key),r.value!=null&&r.hasOwnProperty("value")&&(s.value=r.value),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.StringStringEntryProto"},o})(),d.TensorAnnotation=(function(){function o(r){if(this.quantParameterTensorNames=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.tensorName="",o.prototype.quantParameterTensorNames=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.tensorName!=null&&Object.hasOwnProperty.call(r,"tensorName")&&a.uint32(10).string(r.tensorName),r.quantParameterTensorNames!=null&&r.quantParameterTensorNames.length)for(var s=0;s<r.quantParameterTensorNames.length;++s)l.onnx.StringStringEntryProto.encode(r.quantParameterTensorNames[s],a.uint32(18).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.TensorAnnotation;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.tensorName=r.string();break}case 2:{c.quantParameterTensorNames&&c.quantParameterTensorNames.length||(c.quantParameterTensorNames=[]),c.quantParameterTensorNames.push(l.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.tensorName!=null&&r.hasOwnProperty("tensorName")&&!p.isString(r.tensorName))return"tensorName: string expected";if(r.quantParameterTensorNames!=null&&r.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(r.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var a=0;a<r.quantParameterTensorNames.length;++a){var s=l.onnx.StringStringEntryProto.verify(r.quantParameterTensorNames[a]);if(s)return"quantParameterTensorNames."+s}}return null},o.fromObject=function(r){if(r instanceof l.onnx.TensorAnnotation)return r;var a=new l.onnx.TensorAnnotation;if(r.tensorName!=null&&(a.tensorName=String(r.tensorName)),r.quantParameterTensorNames){if(!Array.isArray(r.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");a.quantParameterTensorNames=[];for(var s=0;s<r.quantParameterTensorNames.length;++s){if(typeof r.quantParameterTensorNames[s]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");a.quantParameterTensorNames[s]=l.onnx.StringStringEntryProto.fromObject(r.quantParameterTensorNames[s])}}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.quantParameterTensorNames=[]),a.defaults&&(s.tensorName=""),r.tensorName!=null&&r.hasOwnProperty("tensorName")&&(s.tensorName=r.tensorName),r.quantParameterTensorNames&&r.quantParameterTensorNames.length){s.quantParameterTensorNames=[];for(var c=0;c<r.quantParameterTensorNames.length;++c)s.quantParameterTensorNames[c]=l.onnx.StringStringEntryProto.toObject(r.quantParameterTensorNames[c],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorAnnotation"},o})(),d.GraphProto=(function(){function o(r){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.node=p.emptyArray,o.prototype.name="",o.prototype.initializer=p.emptyArray,o.prototype.sparseInitializer=p.emptyArray,o.prototype.docString="",o.prototype.input=p.emptyArray,o.prototype.output=p.emptyArray,o.prototype.valueInfo=p.emptyArray,o.prototype.quantizationAnnotation=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)l.onnx.NodeProto.encode(r.node[s],a.uint32(10).fork()).ldelim();if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&a.uint32(18).string(r.name),r.initializer!=null&&r.initializer.length)for(var s=0;s<r.initializer.length;++s)l.onnx.TensorProto.encode(r.initializer[s],a.uint32(42).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(82).string(r.docString),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)l.onnx.ValueInfoProto.encode(r.input[s],a.uint32(90).fork()).ldelim();if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)l.onnx.ValueInfoProto.encode(r.output[s],a.uint32(98).fork()).ldelim();if(r.valueInfo!=null&&r.valueInfo.length)for(var s=0;s<r.valueInfo.length;++s)l.onnx.ValueInfoProto.encode(r.valueInfo[s],a.uint32(106).fork()).ldelim();if(r.quantizationAnnotation!=null&&r.quantizationAnnotation.length)for(var s=0;s<r.quantizationAnnotation.length;++s)l.onnx.TensorAnnotation.encode(r.quantizationAnnotation[s],a.uint32(114).fork()).ldelim();if(r.sparseInitializer!=null&&r.sparseInitializer.length)for(var s=0;s<r.sparseInitializer.length;++s)l.onnx.SparseTensorProto.encode(r.sparseInitializer[s],a.uint32(122).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.GraphProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.node&&c.node.length||(c.node=[]),c.node.push(l.onnx.NodeProto.decode(r,r.uint32()));break}case 2:{c.name=r.string();break}case 5:{c.initializer&&c.initializer.length||(c.initializer=[]),c.initializer.push(l.onnx.TensorProto.decode(r,r.uint32()));break}case 15:{c.sparseInitializer&&c.sparseInitializer.length||(c.sparseInitializer=[]),c.sparseInitializer.push(l.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 10:{c.docString=r.string();break}case 11:{c.input&&c.input.length||(c.input=[]),c.input.push(l.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 12:{c.output&&c.output.length||(c.output=[]),c.output.push(l.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 13:{c.valueInfo&&c.valueInfo.length||(c.valueInfo=[]),c.valueInfo.push(l.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 14:{c.quantizationAnnotation&&c.quantizationAnnotation.length||(c.quantizationAnnotation=[]),c.quantizationAnnotation.push(l.onnx.TensorAnnotation.decode(r,r.uint32()));break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var a=0;a<r.node.length;++a){var s=l.onnx.NodeProto.verify(r.node[a]);if(s)return"node."+s}}if(r.name!=null&&r.hasOwnProperty("name")&&!p.isString(r.name))return"name: string expected";if(r.initializer!=null&&r.hasOwnProperty("initializer")){if(!Array.isArray(r.initializer))return"initializer: array expected";for(var a=0;a<r.initializer.length;++a){var s=l.onnx.TensorProto.verify(r.initializer[a]);if(s)return"initializer."+s}}if(r.sparseInitializer!=null&&r.hasOwnProperty("sparseInitializer")){if(!Array.isArray(r.sparseInitializer))return"sparseInitializer: array expected";for(var a=0;a<r.sparseInitializer.length;++a){var s=l.onnx.SparseTensorProto.verify(r.sparseInitializer[a]);if(s)return"sparseInitializer."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString))return"docString: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var a=0;a<r.input.length;++a){var s=l.onnx.ValueInfoProto.verify(r.input[a]);if(s)return"input."+s}}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var a=0;a<r.output.length;++a){var s=l.onnx.ValueInfoProto.verify(r.output[a]);if(s)return"output."+s}}if(r.valueInfo!=null&&r.hasOwnProperty("valueInfo")){if(!Array.isArray(r.valueInfo))return"valueInfo: array expected";for(var a=0;a<r.valueInfo.length;++a){var s=l.onnx.ValueInfoProto.verify(r.valueInfo[a]);if(s)return"valueInfo."+s}}if(r.quantizationAnnotation!=null&&r.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(r.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var a=0;a<r.quantizationAnnotation.length;++a){var s=l.onnx.TensorAnnotation.verify(r.quantizationAnnotation[a]);if(s)return"quantizationAnnotation."+s}}return null},o.fromObject=function(r){if(r instanceof l.onnx.GraphProto)return r;var a=new l.onnx.GraphProto;if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.GraphProto.node: array expected");a.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.GraphProto.node: object expected");a.node[s]=l.onnx.NodeProto.fromObject(r.node[s])}}if(r.name!=null&&(a.name=String(r.name)),r.initializer){if(!Array.isArray(r.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");a.initializer=[];for(var s=0;s<r.initializer.length;++s){if(typeof r.initializer[s]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");a.initializer[s]=l.onnx.TensorProto.fromObject(r.initializer[s])}}if(r.sparseInitializer){if(!Array.isArray(r.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");a.sparseInitializer=[];for(var s=0;s<r.sparseInitializer.length;++s){if(typeof r.sparseInitializer[s]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");a.sparseInitializer[s]=l.onnx.SparseTensorProto.fromObject(r.sparseInitializer[s])}}if(r.docString!=null&&(a.docString=String(r.docString)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.GraphProto.input: array expected");a.input=[];for(var s=0;s<r.input.length;++s){if(typeof r.input[s]!="object")throw TypeError(".onnx.GraphProto.input: object expected");a.input[s]=l.onnx.ValueInfoProto.fromObject(r.input[s])}}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.GraphProto.output: array expected");a.output=[];for(var s=0;s<r.output.length;++s){if(typeof r.output[s]!="object")throw TypeError(".onnx.GraphProto.output: object expected");a.output[s]=l.onnx.ValueInfoProto.fromObject(r.output[s])}}if(r.valueInfo){if(!Array.isArray(r.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");a.valueInfo=[];for(var s=0;s<r.valueInfo.length;++s){if(typeof r.valueInfo[s]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");a.valueInfo[s]=l.onnx.ValueInfoProto.fromObject(r.valueInfo[s])}}if(r.quantizationAnnotation){if(!Array.isArray(r.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");a.quantizationAnnotation=[];for(var s=0;s<r.quantizationAnnotation.length;++s){if(typeof r.quantizationAnnotation[s]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");a.quantizationAnnotation[s]=l.onnx.TensorAnnotation.fromObject(r.quantizationAnnotation[s])}}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.node=[],s.initializer=[],s.input=[],s.output=[],s.valueInfo=[],s.quantizationAnnotation=[],s.sparseInitializer=[]),a.defaults&&(s.name="",s.docString=""),r.node&&r.node.length){s.node=[];for(var c=0;c<r.node.length;++c)s.node[c]=l.onnx.NodeProto.toObject(r.node[c],a)}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.initializer&&r.initializer.length){s.initializer=[];for(var c=0;c<r.initializer.length;++c)s.initializer[c]=l.onnx.TensorProto.toObject(r.initializer[c],a)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.input&&r.input.length){s.input=[];for(var c=0;c<r.input.length;++c)s.input[c]=l.onnx.ValueInfoProto.toObject(r.input[c],a)}if(r.output&&r.output.length){s.output=[];for(var c=0;c<r.output.length;++c)s.output[c]=l.onnx.ValueInfoProto.toObject(r.output[c],a)}if(r.valueInfo&&r.valueInfo.length){s.valueInfo=[];for(var c=0;c<r.valueInfo.length;++c)s.valueInfo[c]=l.onnx.ValueInfoProto.toObject(r.valueInfo[c],a)}if(r.quantizationAnnotation&&r.quantizationAnnotation.length){s.quantizationAnnotation=[];for(var c=0;c<r.quantizationAnnotation.length;++c)s.quantizationAnnotation[c]=l.onnx.TensorAnnotation.toObject(r.quantizationAnnotation[c],a)}if(r.sparseInitializer&&r.sparseInitializer.length){s.sparseInitializer=[];for(var c=0;c<r.sparseInitializer.length;++c)s.sparseInitializer[c]=l.onnx.SparseTensorProto.toObject(r.sparseInitializer[c],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.GraphProto"},o})(),d.TensorProto=(function(){function o(r){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.dims=p.emptyArray,o.prototype.dataType=0,o.prototype.segment=null,o.prototype.floatData=p.emptyArray,o.prototype.int32Data=p.emptyArray,o.prototype.stringData=p.emptyArray,o.prototype.int64Data=p.emptyArray,o.prototype.name="",o.prototype.docString="",o.prototype.rawData=p.newBuffer([]),o.prototype.externalData=p.emptyArray,o.prototype.dataLocation=0,o.prototype.doubleData=p.emptyArray,o.prototype.uint64Data=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.dims!=null&&r.dims.length){a.uint32(10).fork();for(var s=0;s<r.dims.length;++s)a.int64(r.dims[s]);a.ldelim()}if(r.dataType!=null&&Object.hasOwnProperty.call(r,"dataType")&&a.uint32(16).int32(r.dataType),r.segment!=null&&Object.hasOwnProperty.call(r,"segment")&&l.onnx.TensorProto.Segment.encode(r.segment,a.uint32(26).fork()).ldelim(),r.floatData!=null&&r.floatData.length){a.uint32(34).fork();for(var s=0;s<r.floatData.length;++s)a.float(r.floatData[s]);a.ldelim()}if(r.int32Data!=null&&r.int32Data.length){a.uint32(42).fork();for(var s=0;s<r.int32Data.length;++s)a.int32(r.int32Data[s]);a.ldelim()}if(r.stringData!=null&&r.stringData.length)for(var s=0;s<r.stringData.length;++s)a.uint32(50).bytes(r.stringData[s]);if(r.int64Data!=null&&r.int64Data.length){a.uint32(58).fork();for(var s=0;s<r.int64Data.length;++s)a.int64(r.int64Data[s]);a.ldelim()}if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&a.uint32(66).string(r.name),r.rawData!=null&&Object.hasOwnProperty.call(r,"rawData")&&a.uint32(74).bytes(r.rawData),r.doubleData!=null&&r.doubleData.length){a.uint32(82).fork();for(var s=0;s<r.doubleData.length;++s)a.double(r.doubleData[s]);a.ldelim()}if(r.uint64Data!=null&&r.uint64Data.length){a.uint32(90).fork();for(var s=0;s<r.uint64Data.length;++s)a.uint64(r.uint64Data[s]);a.ldelim()}if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(98).string(r.docString),r.externalData!=null&&r.externalData.length)for(var s=0;s<r.externalData.length;++s)l.onnx.StringStringEntryProto.encode(r.externalData[s],a.uint32(106).fork()).ldelim();return r.dataLocation!=null&&Object.hasOwnProperty.call(r,"dataLocation")&&a.uint32(112).int32(r.dataLocation),a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.TensorProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{if(c.dims&&c.dims.length||(c.dims=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.dims.push(r.int64());else c.dims.push(r.int64());break}case 2:{c.dataType=r.int32();break}case 3:{c.segment=l.onnx.TensorProto.Segment.decode(r,r.uint32());break}case 4:{if(c.floatData&&c.floatData.length||(c.floatData=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.floatData.push(r.float());else c.floatData.push(r.float());break}case 5:{if(c.int32Data&&c.int32Data.length||(c.int32Data=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.int32Data.push(r.int32());else c.int32Data.push(r.int32());break}case 6:{c.stringData&&c.stringData.length||(c.stringData=[]),c.stringData.push(r.bytes());break}case 7:{if(c.int64Data&&c.int64Data.length||(c.int64Data=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.int64Data.push(r.int64());else c.int64Data.push(r.int64());break}case 8:{c.name=r.string();break}case 12:{c.docString=r.string();break}case 9:{c.rawData=r.bytes();break}case 13:{c.externalData&&c.externalData.length||(c.externalData=[]),c.externalData.push(l.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 14:{c.dataLocation=r.int32();break}case 10:{if(c.doubleData&&c.doubleData.length||(c.doubleData=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.doubleData.push(r.double());else c.doubleData.push(r.double());break}case 11:{if(c.uint64Data&&c.uint64Data.length||(c.uint64Data=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.uint64Data.push(r.uint64());else c.uint64Data.push(r.uint64());break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var a=0;a<r.dims.length;++a)if(!p.isInteger(r.dims[a])&&!(r.dims[a]&&p.isInteger(r.dims[a].low)&&p.isInteger(r.dims[a].high)))return"dims: integer|Long[] expected"}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&!p.isInteger(r.dataType))return"dataType: integer expected";if(r.segment!=null&&r.hasOwnProperty("segment")){var s=l.onnx.TensorProto.Segment.verify(r.segment);if(s)return"segment."+s}if(r.floatData!=null&&r.hasOwnProperty("floatData")){if(!Array.isArray(r.floatData))return"floatData: array expected";for(var a=0;a<r.floatData.length;++a)if(typeof r.floatData[a]!="number")return"floatData: number[] expected"}if(r.int32Data!=null&&r.hasOwnProperty("int32Data")){if(!Array.isArray(r.int32Data))return"int32Data: array expected";for(var a=0;a<r.int32Data.length;++a)if(!p.isInteger(r.int32Data[a]))return"int32Data: integer[] expected"}if(r.stringData!=null&&r.hasOwnProperty("stringData")){if(!Array.isArray(r.stringData))return"stringData: array expected";for(var a=0;a<r.stringData.length;++a)if(!(r.stringData[a]&&typeof r.stringData[a].length=="number"||p.isString(r.stringData[a])))return"stringData: buffer[] expected"}if(r.int64Data!=null&&r.hasOwnProperty("int64Data")){if(!Array.isArray(r.int64Data))return"int64Data: array expected";for(var a=0;a<r.int64Data.length;++a)if(!p.isInteger(r.int64Data[a])&&!(r.int64Data[a]&&p.isInteger(r.int64Data[a].low)&&p.isInteger(r.int64Data[a].high)))return"int64Data: integer|Long[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!p.isString(r.name))return"name: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString))return"docString: string expected";if(r.rawData!=null&&r.hasOwnProperty("rawData")&&!(r.rawData&&typeof r.rawData.length=="number"||p.isString(r.rawData)))return"rawData: buffer expected";if(r.externalData!=null&&r.hasOwnProperty("externalData")){if(!Array.isArray(r.externalData))return"externalData: array expected";for(var a=0;a<r.externalData.length;++a){var s=l.onnx.StringStringEntryProto.verify(r.externalData[a]);if(s)return"externalData."+s}}if(r.dataLocation!=null&&r.hasOwnProperty("dataLocation"))switch(r.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(r.doubleData!=null&&r.hasOwnProperty("doubleData")){if(!Array.isArray(r.doubleData))return"doubleData: array expected";for(var a=0;a<r.doubleData.length;++a)if(typeof r.doubleData[a]!="number")return"doubleData: number[] expected"}if(r.uint64Data!=null&&r.hasOwnProperty("uint64Data")){if(!Array.isArray(r.uint64Data))return"uint64Data: array expected";for(var a=0;a<r.uint64Data.length;++a)if(!p.isInteger(r.uint64Data[a])&&!(r.uint64Data[a]&&p.isInteger(r.uint64Data[a].low)&&p.isInteger(r.uint64Data[a].high)))return"uint64Data: integer|Long[] expected"}return null},o.fromObject=function(r){if(r instanceof l.onnx.TensorProto)return r;var a=new l.onnx.TensorProto;if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.TensorProto.dims: array expected");a.dims=[];for(var s=0;s<r.dims.length;++s)p.Long?(a.dims[s]=p.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?a.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?a.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(a.dims[s]=new p.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}if(r.dataType!=null&&(a.dataType=r.dataType|0),r.segment!=null){if(typeof r.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");a.segment=l.onnx.TensorProto.Segment.fromObject(r.segment)}if(r.floatData){if(!Array.isArray(r.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");a.floatData=[];for(var s=0;s<r.floatData.length;++s)a.floatData[s]=Number(r.floatData[s])}if(r.int32Data){if(!Array.isArray(r.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");a.int32Data=[];for(var s=0;s<r.int32Data.length;++s)a.int32Data[s]=r.int32Data[s]|0}if(r.stringData){if(!Array.isArray(r.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");a.stringData=[];for(var s=0;s<r.stringData.length;++s)typeof r.stringData[s]=="string"?p.base64.decode(r.stringData[s],a.stringData[s]=p.newBuffer(p.base64.length(r.stringData[s])),0):r.stringData[s].length>=0&&(a.stringData[s]=r.stringData[s])}if(r.int64Data){if(!Array.isArray(r.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");a.int64Data=[];for(var s=0;s<r.int64Data.length;++s)p.Long?(a.int64Data[s]=p.Long.fromValue(r.int64Data[s])).unsigned=!1:typeof r.int64Data[s]=="string"?a.int64Data[s]=parseInt(r.int64Data[s],10):typeof r.int64Data[s]=="number"?a.int64Data[s]=r.int64Data[s]:typeof r.int64Data[s]=="object"&&(a.int64Data[s]=new p.LongBits(r.int64Data[s].low>>>0,r.int64Data[s].high>>>0).toNumber())}if(r.name!=null&&(a.name=String(r.name)),r.docString!=null&&(a.docString=String(r.docString)),r.rawData!=null&&(typeof r.rawData=="string"?p.base64.decode(r.rawData,a.rawData=p.newBuffer(p.base64.length(r.rawData)),0):r.rawData.length>=0&&(a.rawData=r.rawData)),r.externalData){if(!Array.isArray(r.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");a.externalData=[];for(var s=0;s<r.externalData.length;++s){if(typeof r.externalData[s]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");a.externalData[s]=l.onnx.StringStringEntryProto.fromObject(r.externalData[s])}}switch(r.dataLocation){default:if(typeof r.dataLocation=="number"){a.dataLocation=r.dataLocation;break}break;case"DEFAULT":case 0:a.dataLocation=0;break;case"EXTERNAL":case 1:a.dataLocation=1;break}if(r.doubleData){if(!Array.isArray(r.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");a.doubleData=[];for(var s=0;s<r.doubleData.length;++s)a.doubleData[s]=Number(r.doubleData[s])}if(r.uint64Data){if(!Array.isArray(r.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");a.uint64Data=[];for(var s=0;s<r.uint64Data.length;++s)p.Long?(a.uint64Data[s]=p.Long.fromValue(r.uint64Data[s])).unsigned=!0:typeof r.uint64Data[s]=="string"?a.uint64Data[s]=parseInt(r.uint64Data[s],10):typeof r.uint64Data[s]=="number"?a.uint64Data[s]=r.uint64Data[s]:typeof r.uint64Data[s]=="object"&&(a.uint64Data[s]=new p.LongBits(r.uint64Data[s].low>>>0,r.uint64Data[s].high>>>0).toNumber(!0))}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.dims=[],s.floatData=[],s.int32Data=[],s.stringData=[],s.int64Data=[],s.doubleData=[],s.uint64Data=[],s.externalData=[]),a.defaults&&(s.dataType=0,s.segment=null,s.name="",a.bytes===String?s.rawData="":(s.rawData=[],a.bytes!==Array&&(s.rawData=p.newBuffer(s.rawData))),s.docString="",s.dataLocation=a.enums===String?"DEFAULT":0),r.dims&&r.dims.length){s.dims=[];for(var c=0;c<r.dims.length;++c)typeof r.dims[c]=="number"?s.dims[c]=a.longs===String?String(r.dims[c]):r.dims[c]:s.dims[c]=a.longs===String?p.Long.prototype.toString.call(r.dims[c]):a.longs===Number?new p.LongBits(r.dims[c].low>>>0,r.dims[c].high>>>0).toNumber():r.dims[c]}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&(s.dataType=r.dataType),r.segment!=null&&r.hasOwnProperty("segment")&&(s.segment=l.onnx.TensorProto.Segment.toObject(r.segment,a)),r.floatData&&r.floatData.length){s.floatData=[];for(var c=0;c<r.floatData.length;++c)s.floatData[c]=a.json&&!isFinite(r.floatData[c])?String(r.floatData[c]):r.floatData[c]}if(r.int32Data&&r.int32Data.length){s.int32Data=[];for(var c=0;c<r.int32Data.length;++c)s.int32Data[c]=r.int32Data[c]}if(r.stringData&&r.stringData.length){s.stringData=[];for(var c=0;c<r.stringData.length;++c)s.stringData[c]=a.bytes===String?p.base64.encode(r.stringData[c],0,r.stringData[c].length):a.bytes===Array?Array.prototype.slice.call(r.stringData[c]):r.stringData[c]}if(r.int64Data&&r.int64Data.length){s.int64Data=[];for(var c=0;c<r.int64Data.length;++c)typeof r.int64Data[c]=="number"?s.int64Data[c]=a.longs===String?String(r.int64Data[c]):r.int64Data[c]:s.int64Data[c]=a.longs===String?p.Long.prototype.toString.call(r.int64Data[c]):a.longs===Number?new p.LongBits(r.int64Data[c].low>>>0,r.int64Data[c].high>>>0).toNumber():r.int64Data[c]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.rawData!=null&&r.hasOwnProperty("rawData")&&(s.rawData=a.bytes===String?p.base64.encode(r.rawData,0,r.rawData.length):a.bytes===Array?Array.prototype.slice.call(r.rawData):r.rawData),r.doubleData&&r.doubleData.length){s.doubleData=[];for(var c=0;c<r.doubleData.length;++c)s.doubleData[c]=a.json&&!isFinite(r.doubleData[c])?String(r.doubleData[c]):r.doubleData[c]}if(r.uint64Data&&r.uint64Data.length){s.uint64Data=[];for(var c=0;c<r.uint64Data.length;++c)typeof r.uint64Data[c]=="number"?s.uint64Data[c]=a.longs===String?String(r.uint64Data[c]):r.uint64Data[c]:s.uint64Data[c]=a.longs===String?p.Long.prototype.toString.call(r.uint64Data[c]):a.longs===Number?new p.LongBits(r.uint64Data[c].low>>>0,r.uint64Data[c].high>>>0).toNumber(!0):r.uint64Data[c]}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.externalData&&r.externalData.length){s.externalData=[];for(var c=0;c<r.externalData.length;++c)s.externalData[c]=l.onnx.StringStringEntryProto.toObject(r.externalData[c],a)}return r.dataLocation!=null&&r.hasOwnProperty("dataLocation")&&(s.dataLocation=a.enums===String?l.onnx.TensorProto.DataLocation[r.dataLocation]===void 0?r.dataLocation:l.onnx.TensorProto.DataLocation[r.dataLocation]:r.dataLocation),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorProto"},o.DataType=(function(){var r={},a=Object.create(r);return a[r[0]="UNDEFINED"]=0,a[r[1]="FLOAT"]=1,a[r[2]="UINT8"]=2,a[r[3]="INT8"]=3,a[r[4]="UINT16"]=4,a[r[5]="INT16"]=5,a[r[6]="INT32"]=6,a[r[7]="INT64"]=7,a[r[8]="STRING"]=8,a[r[9]="BOOL"]=9,a[r[10]="FLOAT16"]=10,a[r[11]="DOUBLE"]=11,a[r[12]="UINT32"]=12,a[r[13]="UINT64"]=13,a[r[14]="COMPLEX64"]=14,a[r[15]="COMPLEX128"]=15,a[r[16]="BFLOAT16"]=16,a[r[17]="FLOAT8E4M3FN"]=17,a[r[18]="FLOAT8E4M3FNUZ"]=18,a[r[19]="FLOAT8E5M2"]=19,a[r[20]="FLOAT8E5M2FNUZ"]=20,a})(),o.Segment=(function(){function r(a){if(a)for(var s=Object.keys(a),c=0;c<s.length;++c)a[s[c]]!=null&&(this[s[c]]=a[s[c]])}return r.prototype.begin=p.Long?p.Long.fromBits(0,0,!1):0,r.prototype.end=p.Long?p.Long.fromBits(0,0,!1):0,r.create=function(a){return new r(a)},r.encode=function(a,s){return s||(s=u.create()),a.begin!=null&&Object.hasOwnProperty.call(a,"begin")&&s.uint32(8).int64(a.begin),a.end!=null&&Object.hasOwnProperty.call(a,"end")&&s.uint32(16).int64(a.end),s},r.encodeDelimited=function(a,s){return this.encode(a,s).ldelim()},r.decode=function(a,s){a instanceof i||(a=i.create(a));for(var c=s===void 0?a.len:a.pos+s,f=new l.onnx.TensorProto.Segment;a.pos<c;){var h=a.uint32();switch(h>>>3){case 1:{f.begin=a.int64();break}case 2:{f.end=a.int64();break}default:a.skipType(h&7);break}}return f},r.decodeDelimited=function(a){return a instanceof i||(a=new i(a)),this.decode(a,a.uint32())},r.verify=function(a){return typeof a!="object"||a===null?"object expected":a.begin!=null&&a.hasOwnProperty("begin")&&!p.isInteger(a.begin)&&!(a.begin&&p.isInteger(a.begin.low)&&p.isInteger(a.begin.high))?"begin: integer|Long expected":a.end!=null&&a.hasOwnProperty("end")&&!p.isInteger(a.end)&&!(a.end&&p.isInteger(a.end.low)&&p.isInteger(a.end.high))?"end: integer|Long expected":null},r.fromObject=function(a){if(a instanceof l.onnx.TensorProto.Segment)return a;var s=new l.onnx.TensorProto.Segment;return a.begin!=null&&(p.Long?(s.begin=p.Long.fromValue(a.begin)).unsigned=!1:typeof a.begin=="string"?s.begin=parseInt(a.begin,10):typeof a.begin=="number"?s.begin=a.begin:typeof a.begin=="object"&&(s.begin=new p.LongBits(a.begin.low>>>0,a.begin.high>>>0).toNumber())),a.end!=null&&(p.Long?(s.end=p.Long.fromValue(a.end)).unsigned=!1:typeof a.end=="string"?s.end=parseInt(a.end,10):typeof a.end=="number"?s.end=a.end:typeof a.end=="object"&&(s.end=new p.LongBits(a.end.low>>>0,a.end.high>>>0).toNumber())),s},r.toObject=function(a,s){s||(s={});var c={};if(s.defaults){if(p.Long){var f=new p.Long(0,0,!1);c.begin=s.longs===String?f.toString():s.longs===Number?f.toNumber():f}else c.begin=s.longs===String?"0":0;if(p.Long){var f=new p.Long(0,0,!1);c.end=s.longs===String?f.toString():s.longs===Number?f.toNumber():f}else c.end=s.longs===String?"0":0}return a.begin!=null&&a.hasOwnProperty("begin")&&(typeof a.begin=="number"?c.begin=s.longs===String?String(a.begin):a.begin:c.begin=s.longs===String?p.Long.prototype.toString.call(a.begin):s.longs===Number?new p.LongBits(a.begin.low>>>0,a.begin.high>>>0).toNumber():a.begin),a.end!=null&&a.hasOwnProperty("end")&&(typeof a.end=="number"?c.end=s.longs===String?String(a.end):a.end:c.end=s.longs===String?p.Long.prototype.toString.call(a.end):s.longs===Number?new p.LongBits(a.end.low>>>0,a.end.high>>>0).toNumber():a.end),c},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TensorProto.Segment"},r})(),o.DataLocation=(function(){var r={},a=Object.create(r);return a[r[0]="DEFAULT"]=0,a[r[1]="EXTERNAL"]=1,a})(),o})(),d.SparseTensorProto=(function(){function o(r){if(this.dims=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.values=null,o.prototype.indices=null,o.prototype.dims=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.values!=null&&Object.hasOwnProperty.call(r,"values")&&l.onnx.TensorProto.encode(r.values,a.uint32(10).fork()).ldelim(),r.indices!=null&&Object.hasOwnProperty.call(r,"indices")&&l.onnx.TensorProto.encode(r.indices,a.uint32(18).fork()).ldelim(),r.dims!=null&&r.dims.length){a.uint32(26).fork();for(var s=0;s<r.dims.length;++s)a.int64(r.dims[s]);a.ldelim()}return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.SparseTensorProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.values=l.onnx.TensorProto.decode(r,r.uint32());break}case 2:{c.indices=l.onnx.TensorProto.decode(r,r.uint32());break}case 3:{if(c.dims&&c.dims.length||(c.dims=[]),(f&7)===2)for(var h=r.uint32()+r.pos;r.pos<h;)c.dims.push(r.int64());else c.dims.push(r.int64());break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.values!=null&&r.hasOwnProperty("values")){var a=l.onnx.TensorProto.verify(r.values);if(a)return"values."+a}if(r.indices!=null&&r.hasOwnProperty("indices")){var a=l.onnx.TensorProto.verify(r.indices);if(a)return"indices."+a}if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var s=0;s<r.dims.length;++s)if(!p.isInteger(r.dims[s])&&!(r.dims[s]&&p.isInteger(r.dims[s].low)&&p.isInteger(r.dims[s].high)))return"dims: integer|Long[] expected"}return null},o.fromObject=function(r){if(r instanceof l.onnx.SparseTensorProto)return r;var a=new l.onnx.SparseTensorProto;if(r.values!=null){if(typeof r.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");a.values=l.onnx.TensorProto.fromObject(r.values)}if(r.indices!=null){if(typeof r.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");a.indices=l.onnx.TensorProto.fromObject(r.indices)}if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");a.dims=[];for(var s=0;s<r.dims.length;++s)p.Long?(a.dims[s]=p.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?a.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?a.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(a.dims[s]=new p.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.dims=[]),a.defaults&&(s.values=null,s.indices=null),r.values!=null&&r.hasOwnProperty("values")&&(s.values=l.onnx.TensorProto.toObject(r.values,a)),r.indices!=null&&r.hasOwnProperty("indices")&&(s.indices=l.onnx.TensorProto.toObject(r.indices,a)),r.dims&&r.dims.length){s.dims=[];for(var c=0;c<r.dims.length;++c)typeof r.dims[c]=="number"?s.dims[c]=a.longs===String?String(r.dims[c]):r.dims[c]:s.dims[c]=a.longs===String?p.Long.prototype.toString.call(r.dims[c]):a.longs===Number?new p.LongBits(r.dims[c].low>>>0,r.dims[c].high>>>0).toNumber():r.dims[c]}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.SparseTensorProto"},o})(),d.TensorShapeProto=(function(){function o(r){if(this.dim=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.dim=p.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.dim!=null&&r.dim.length)for(var s=0;s<r.dim.length;++s)l.onnx.TensorShapeProto.Dimension.encode(r.dim[s],a.uint32(10).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.TensorShapeProto;r.pos<s;){var f=r.uint32();f>>>3===1?(c.dim&&c.dim.length||(c.dim=[]),c.dim.push(l.onnx.TensorShapeProto.Dimension.decode(r,r.uint32()))):r.skipType(f&7)}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dim!=null&&r.hasOwnProperty("dim")){if(!Array.isArray(r.dim))return"dim: array expected";for(var a=0;a<r.dim.length;++a){var s=l.onnx.TensorShapeProto.Dimension.verify(r.dim[a]);if(s)return"dim."+s}}return null},o.fromObject=function(r){if(r instanceof l.onnx.TensorShapeProto)return r;var a=new l.onnx.TensorShapeProto;if(r.dim){if(!Array.isArray(r.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");a.dim=[];for(var s=0;s<r.dim.length;++s){if(typeof r.dim[s]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");a.dim[s]=l.onnx.TensorShapeProto.Dimension.fromObject(r.dim[s])}}return a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.dim=[]),r.dim&&r.dim.length){s.dim=[];for(var c=0;c<r.dim.length;++c)s.dim[c]=l.onnx.TensorShapeProto.Dimension.toObject(r.dim[c],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorShapeProto"},o.Dimension=(function(){function r(s){if(s)for(var c=Object.keys(s),f=0;f<c.length;++f)s[c[f]]!=null&&(this[c[f]]=s[c[f]])}r.prototype.dimValue=null,r.prototype.dimParam=null,r.prototype.denotation="";var a;return Object.defineProperty(r.prototype,"value",{get:p.oneOfGetter(a=["dimValue","dimParam"]),set:p.oneOfSetter(a)}),r.create=function(s){return new r(s)},r.encode=function(s,c){return c||(c=u.create()),s.dimValue!=null&&Object.hasOwnProperty.call(s,"dimValue")&&c.uint32(8).int64(s.dimValue),s.dimParam!=null&&Object.hasOwnProperty.call(s,"dimParam")&&c.uint32(18).string(s.dimParam),s.denotation!=null&&Object.hasOwnProperty.call(s,"denotation")&&c.uint32(26).string(s.denotation),c},r.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},r.decode=function(s,c){s instanceof i||(s=i.create(s));for(var f=c===void 0?s.len:s.pos+c,h=new l.onnx.TensorShapeProto.Dimension;s.pos<f;){var g=s.uint32();switch(g>>>3){case 1:{h.dimValue=s.int64();break}case 2:{h.dimParam=s.string();break}case 3:{h.denotation=s.string();break}default:s.skipType(g&7);break}}return h},r.decodeDelimited=function(s){return s instanceof i||(s=new i(s)),this.decode(s,s.uint32())},r.verify=function(s){if(typeof s!="object"||s===null)return"object expected";var c={};if(s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(c.value=1,!p.isInteger(s.dimValue)&&!(s.dimValue&&p.isInteger(s.dimValue.low)&&p.isInteger(s.dimValue.high))))return"dimValue: integer|Long expected";if(s.dimParam!=null&&s.hasOwnProperty("dimParam")){if(c.value===1)return"value: multiple values";if(c.value=1,!p.isString(s.dimParam))return"dimParam: string expected"}return s.denotation!=null&&s.hasOwnProperty("denotation")&&!p.isString(s.denotation)?"denotation: string expected":null},r.fromObject=function(s){if(s instanceof l.onnx.TensorShapeProto.Dimension)return s;var c=new l.onnx.TensorShapeProto.Dimension;return s.dimValue!=null&&(p.Long?(c.dimValue=p.Long.fromValue(s.dimValue)).unsigned=!1:typeof s.dimValue=="string"?c.dimValue=parseInt(s.dimValue,10):typeof s.dimValue=="number"?c.dimValue=s.dimValue:typeof s.dimValue=="object"&&(c.dimValue=new p.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber())),s.dimParam!=null&&(c.dimParam=String(s.dimParam)),s.denotation!=null&&(c.denotation=String(s.denotation)),c},r.toObject=function(s,c){c||(c={});var f={};return c.defaults&&(f.denotation=""),s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(typeof s.dimValue=="number"?f.dimValue=c.longs===String?String(s.dimValue):s.dimValue:f.dimValue=c.longs===String?p.Long.prototype.toString.call(s.dimValue):c.longs===Number?new p.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber():s.dimValue,c.oneofs&&(f.value="dimValue")),s.dimParam!=null&&s.hasOwnProperty("dimParam")&&(f.dimParam=s.dimParam,c.oneofs&&(f.value="dimParam")),s.denotation!=null&&s.hasOwnProperty("denotation")&&(f.denotation=s.denotation),f},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TensorShapeProto.Dimension"},r})(),o})(),d.TypeProto=(function(){function o(a){if(a)for(var s=Object.keys(a),c=0;c<s.length;++c)a[s[c]]!=null&&(this[s[c]]=a[s[c]])}o.prototype.tensorType=null,o.prototype.sequenceType=null,o.prototype.mapType=null,o.prototype.optionalType=null,o.prototype.sparseTensorType=null,o.prototype.denotation="";var r;return Object.defineProperty(o.prototype,"value",{get:p.oneOfGetter(r=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:p.oneOfSetter(r)}),o.create=function(a){return new o(a)},o.encode=function(a,s){return s||(s=u.create()),a.tensorType!=null&&Object.hasOwnProperty.call(a,"tensorType")&&l.onnx.TypeProto.Tensor.encode(a.tensorType,s.uint32(10).fork()).ldelim(),a.sequenceType!=null&&Object.hasOwnProperty.call(a,"sequenceType")&&l.onnx.TypeProto.Sequence.encode(a.sequenceType,s.uint32(34).fork()).ldelim(),a.mapType!=null&&Object.hasOwnProperty.call(a,"mapType")&&l.onnx.TypeProto.Map.encode(a.mapType,s.uint32(42).fork()).ldelim(),a.denotation!=null&&Object.hasOwnProperty.call(a,"denotation")&&s.uint32(50).string(a.denotation),a.sparseTensorType!=null&&Object.hasOwnProperty.call(a,"sparseTensorType")&&l.onnx.TypeProto.SparseTensor.encode(a.sparseTensorType,s.uint32(66).fork()).ldelim(),a.optionalType!=null&&Object.hasOwnProperty.call(a,"optionalType")&&l.onnx.TypeProto.Optional.encode(a.optionalType,s.uint32(74).fork()).ldelim(),s},o.encodeDelimited=function(a,s){return this.encode(a,s).ldelim()},o.decode=function(a,s){a instanceof i||(a=i.create(a));for(var c=s===void 0?a.len:a.pos+s,f=new l.onnx.TypeProto;a.pos<c;){var h=a.uint32();switch(h>>>3){case 1:{f.tensorType=l.onnx.TypeProto.Tensor.decode(a,a.uint32());break}case 4:{f.sequenceType=l.onnx.TypeProto.Sequence.decode(a,a.uint32());break}case 5:{f.mapType=l.onnx.TypeProto.Map.decode(a,a.uint32());break}case 9:{f.optionalType=l.onnx.TypeProto.Optional.decode(a,a.uint32());break}case 8:{f.sparseTensorType=l.onnx.TypeProto.SparseTensor.decode(a,a.uint32());break}case 6:{f.denotation=a.string();break}default:a.skipType(h&7);break}}return f},o.decodeDelimited=function(a){return a instanceof i||(a=new i(a)),this.decode(a,a.uint32())},o.verify=function(a){if(typeof a!="object"||a===null)return"object expected";var s={};if(a.tensorType!=null&&a.hasOwnProperty("tensorType")){s.value=1;{var c=l.onnx.TypeProto.Tensor.verify(a.tensorType);if(c)return"tensorType."+c}}if(a.sequenceType!=null&&a.hasOwnProperty("sequenceType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=l.onnx.TypeProto.Sequence.verify(a.sequenceType);if(c)return"sequenceType."+c}}if(a.mapType!=null&&a.hasOwnProperty("mapType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=l.onnx.TypeProto.Map.verify(a.mapType);if(c)return"mapType."+c}}if(a.optionalType!=null&&a.hasOwnProperty("optionalType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=l.onnx.TypeProto.Optional.verify(a.optionalType);if(c)return"optionalType."+c}}if(a.sparseTensorType!=null&&a.hasOwnProperty("sparseTensorType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=l.onnx.TypeProto.SparseTensor.verify(a.sparseTensorType);if(c)return"sparseTensorType."+c}}return a.denotation!=null&&a.hasOwnProperty("denotation")&&!p.isString(a.denotation)?"denotation: string expected":null},o.fromObject=function(a){if(a instanceof l.onnx.TypeProto)return a;var s=new l.onnx.TypeProto;if(a.tensorType!=null){if(typeof a.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");s.tensorType=l.onnx.TypeProto.Tensor.fromObject(a.tensorType)}if(a.sequenceType!=null){if(typeof a.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");s.sequenceType=l.onnx.TypeProto.Sequence.fromObject(a.sequenceType)}if(a.mapType!=null){if(typeof a.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");s.mapType=l.onnx.TypeProto.Map.fromObject(a.mapType)}if(a.optionalType!=null){if(typeof a.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");s.optionalType=l.onnx.TypeProto.Optional.fromObject(a.optionalType)}if(a.sparseTensorType!=null){if(typeof a.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");s.sparseTensorType=l.onnx.TypeProto.SparseTensor.fromObject(a.sparseTensorType)}return a.denotation!=null&&(s.denotation=String(a.denotation)),s},o.toObject=function(a,s){s||(s={});var c={};return s.defaults&&(c.denotation=""),a.tensorType!=null&&a.hasOwnProperty("tensorType")&&(c.tensorType=l.onnx.TypeProto.Tensor.toObject(a.tensorType,s),s.oneofs&&(c.value="tensorType")),a.sequenceType!=null&&a.hasOwnProperty("sequenceType")&&(c.sequenceType=l.onnx.TypeProto.Sequence.toObject(a.sequenceType,s),s.oneofs&&(c.value="sequenceType")),a.mapType!=null&&a.hasOwnProperty("mapType")&&(c.mapType=l.onnx.TypeProto.Map.toObject(a.mapType,s),s.oneofs&&(c.value="mapType")),a.denotation!=null&&a.hasOwnProperty("denotation")&&(c.denotation=a.denotation),a.sparseTensorType!=null&&a.hasOwnProperty("sparseTensorType")&&(c.sparseTensorType=l.onnx.TypeProto.SparseTensor.toObject(a.sparseTensorType,s),s.oneofs&&(c.value="sparseTensorType")),a.optionalType!=null&&a.hasOwnProperty("optionalType")&&(c.optionalType=l.onnx.TypeProto.Optional.toObject(a.optionalType,s),s.oneofs&&(c.value="optionalType")),c},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TypeProto"},o.Tensor=(function(){function a(s){if(s)for(var c=Object.keys(s),f=0;f<c.length;++f)s[c[f]]!=null&&(this[c[f]]=s[c[f]])}return a.prototype.elemType=0,a.prototype.shape=null,a.create=function(s){return new a(s)},a.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&c.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&l.onnx.TensorShapeProto.encode(s.shape,c.uint32(18).fork()).ldelim(),c},a.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},a.decode=function(s,c){s instanceof i||(s=i.create(s));for(var f=c===void 0?s.len:s.pos+c,h=new l.onnx.TypeProto.Tensor;s.pos<f;){var g=s.uint32();switch(g>>>3){case 1:{h.elemType=s.int32();break}case 2:{h.shape=l.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(g&7);break}}return h},a.decodeDelimited=function(s){return s instanceof i||(s=new i(s)),this.decode(s,s.uint32())},a.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!p.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var c=l.onnx.TensorShapeProto.verify(s.shape);if(c)return"shape."+c}return null},a.fromObject=function(s){if(s instanceof l.onnx.TypeProto.Tensor)return s;var c=new l.onnx.TypeProto.Tensor;if(s.elemType!=null&&(c.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");c.shape=l.onnx.TensorShapeProto.fromObject(s.shape)}return c},a.toObject=function(s,c){c||(c={});var f={};return c.defaults&&(f.elemType=0,f.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(f.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(f.shape=l.onnx.TensorShapeProto.toObject(s.shape,c)),f},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Tensor"},a})(),o.Sequence=(function(){function a(s){if(s)for(var c=Object.keys(s),f=0;f<c.length;++f)s[c[f]]!=null&&(this[c[f]]=s[c[f]])}return a.prototype.elemType=null,a.create=function(s){return new a(s)},a.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&l.onnx.TypeProto.encode(s.elemType,c.uint32(10).fork()).ldelim(),c},a.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},a.decode=function(s,c){s instanceof i||(s=i.create(s));for(var f=c===void 0?s.len:s.pos+c,h=new l.onnx.TypeProto.Sequence;s.pos<f;){var g=s.uint32();g>>>3===1?h.elemType=l.onnx.TypeProto.decode(s,s.uint32()):s.skipType(g&7)}return h},a.decodeDelimited=function(s){return s instanceof i||(s=new i(s)),this.decode(s,s.uint32())},a.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var c=l.onnx.TypeProto.verify(s.elemType);if(c)return"elemType."+c}return null},a.fromObject=function(s){if(s instanceof l.onnx.TypeProto.Sequence)return s;var c=new l.onnx.TypeProto.Sequence;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");c.elemType=l.onnx.TypeProto.fromObject(s.elemType)}return c},a.toObject=function(s,c){c||(c={});var f={};return c.defaults&&(f.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(f.elemType=l.onnx.TypeProto.toObject(s.elemType,c)),f},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Sequence"},a})(),o.Map=(function(){function a(s){if(s)for(var c=Object.keys(s),f=0;f<c.length;++f)s[c[f]]!=null&&(this[c[f]]=s[c[f]])}return a.prototype.keyType=0,a.prototype.valueType=null,a.create=function(s){return new a(s)},a.encode=function(s,c){return c||(c=u.create()),s.keyType!=null&&Object.hasOwnProperty.call(s,"keyType")&&c.uint32(8).int32(s.keyType),s.valueType!=null&&Object.hasOwnProperty.call(s,"valueType")&&l.onnx.TypeProto.encode(s.valueType,c.uint32(18).fork()).ldelim(),c},a.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},a.decode=function(s,c){s instanceof i||(s=i.create(s));for(var f=c===void 0?s.len:s.pos+c,h=new l.onnx.TypeProto.Map;s.pos<f;){var g=s.uint32();switch(g>>>3){case 1:{h.keyType=s.int32();break}case 2:{h.valueType=l.onnx.TypeProto.decode(s,s.uint32());break}default:s.skipType(g&7);break}}return h},a.decodeDelimited=function(s){return s instanceof i||(s=new i(s)),this.decode(s,s.uint32())},a.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.keyType!=null&&s.hasOwnProperty("keyType")&&!p.isInteger(s.keyType))return"keyType: integer expected";if(s.valueType!=null&&s.hasOwnProperty("valueType")){var c=l.onnx.TypeProto.verify(s.valueType);if(c)return"valueType."+c}return null},a.fromObject=function(s){if(s instanceof l.onnx.TypeProto.Map)return s;var c=new l.onnx.TypeProto.Map;if(s.keyType!=null&&(c.keyType=s.keyType|0),s.valueType!=null){if(typeof s.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");c.valueType=l.onnx.TypeProto.fromObject(s.valueType)}return c},a.toObject=function(s,c){c||(c={});var f={};return c.defaults&&(f.keyType=0,f.valueType=null),s.keyType!=null&&s.hasOwnProperty("keyType")&&(f.keyType=s.keyType),s.valueType!=null&&s.hasOwnProperty("valueType")&&(f.valueType=l.onnx.TypeProto.toObject(s.valueType,c)),f},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Map"},a})(),o.Optional=(function(){function a(s){if(s)for(var c=Object.keys(s),f=0;f<c.length;++f)s[c[f]]!=null&&(this[c[f]]=s[c[f]])}return a.prototype.elemType=null,a.create=function(s){return new a(s)},a.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&l.onnx.TypeProto.encode(s.elemType,c.uint32(10).fork()).ldelim(),c},a.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},a.decode=function(s,c){s instanceof i||(s=i.create(s));for(var f=c===void 0?s.len:s.pos+c,h=new l.onnx.TypeProto.Optional;s.pos<f;){var g=s.uint32();g>>>3===1?h.elemType=l.onnx.TypeProto.decode(s,s.uint32()):s.skipType(g&7)}return h},a.decodeDelimited=function(s){return s instanceof i||(s=new i(s)),this.decode(s,s.uint32())},a.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var c=l.onnx.TypeProto.verify(s.elemType);if(c)return"elemType."+c}return null},a.fromObject=function(s){if(s instanceof l.onnx.TypeProto.Optional)return s;var c=new l.onnx.TypeProto.Optional;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");c.elemType=l.onnx.TypeProto.fromObject(s.elemType)}return c},a.toObject=function(s,c){c||(c={});var f={};return c.defaults&&(f.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(f.elemType=l.onnx.TypeProto.toObject(s.elemType,c)),f},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Optional"},a})(),o.SparseTensor=(function(){function a(s){if(s)for(var c=Object.keys(s),f=0;f<c.length;++f)s[c[f]]!=null&&(this[c[f]]=s[c[f]])}return a.prototype.elemType=0,a.prototype.shape=null,a.create=function(s){return new a(s)},a.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&c.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&l.onnx.TensorShapeProto.encode(s.shape,c.uint32(18).fork()).ldelim(),c},a.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},a.decode=function(s,c){s instanceof i||(s=i.create(s));for(var f=c===void 0?s.len:s.pos+c,h=new l.onnx.TypeProto.SparseTensor;s.pos<f;){var g=s.uint32();switch(g>>>3){case 1:{h.elemType=s.int32();break}case 2:{h.shape=l.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(g&7);break}}return h},a.decodeDelimited=function(s){return s instanceof i||(s=new i(s)),this.decode(s,s.uint32())},a.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!p.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var c=l.onnx.TensorShapeProto.verify(s.shape);if(c)return"shape."+c}return null},a.fromObject=function(s){if(s instanceof l.onnx.TypeProto.SparseTensor)return s;var c=new l.onnx.TypeProto.SparseTensor;if(s.elemType!=null&&(c.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");c.shape=l.onnx.TensorShapeProto.fromObject(s.shape)}return c},a.toObject=function(s,c){c||(c={});var f={};return c.defaults&&(f.elemType=0,f.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(f.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(f.shape=l.onnx.TensorShapeProto.toObject(s.shape,c)),f},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.SparseTensor"},a})(),o})(),d.OperatorSetIdProto=(function(){function o(r){if(r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.domain="",o.prototype.version=p.Long?p.Long.fromBits(0,0,!1):0,o.create=function(r){return new o(r)},o.encode=function(r,a){return a||(a=u.create()),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&a.uint32(10).string(r.domain),r.version!=null&&Object.hasOwnProperty.call(r,"version")&&a.uint32(16).int64(r.version),a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.OperatorSetIdProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.domain=r.string();break}case 2:{c.version=r.int64();break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){return typeof r!="object"||r===null?"object expected":r.domain!=null&&r.hasOwnProperty("domain")&&!p.isString(r.domain)?"domain: string expected":r.version!=null&&r.hasOwnProperty("version")&&!p.isInteger(r.version)&&!(r.version&&p.isInteger(r.version.low)&&p.isInteger(r.version.high))?"version: integer|Long expected":null},o.fromObject=function(r){if(r instanceof l.onnx.OperatorSetIdProto)return r;var a=new l.onnx.OperatorSetIdProto;return r.domain!=null&&(a.domain=String(r.domain)),r.version!=null&&(p.Long?(a.version=p.Long.fromValue(r.version)).unsigned=!1:typeof r.version=="string"?a.version=parseInt(r.version,10):typeof r.version=="number"?a.version=r.version:typeof r.version=="object"&&(a.version=new p.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber())),a},o.toObject=function(r,a){a||(a={});var s={};if(a.defaults)if(s.domain="",p.Long){var c=new p.Long(0,0,!1);s.version=a.longs===String?c.toString():a.longs===Number?c.toNumber():c}else s.version=a.longs===String?"0":0;return r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.version!=null&&r.hasOwnProperty("version")&&(typeof r.version=="number"?s.version=a.longs===String?String(r.version):r.version:s.version=a.longs===String?p.Long.prototype.toString.call(r.version):a.longs===Number?new p.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber():r.version),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.OperatorSetIdProto"},o})(),d.OperatorStatus=(function(){var o={},r=Object.create(o);return r[o[0]="EXPERIMENTAL"]=0,r[o[1]="STABLE"]=1,r})(),d.FunctionProto=(function(){function o(r){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],r)for(var a=Object.keys(r),s=0;s<a.length;++s)r[a[s]]!=null&&(this[a[s]]=r[a[s]])}return o.prototype.name="",o.prototype.input=p.emptyArray,o.prototype.output=p.emptyArray,o.prototype.attribute=p.emptyArray,o.prototype.attributeProto=p.emptyArray,o.prototype.node=p.emptyArray,o.prototype.docString="",o.prototype.opsetImport=p.emptyArray,o.prototype.domain="",o.create=function(r){return new o(r)},o.encode=function(r,a){if(a||(a=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&a.uint32(10).string(r.name),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)a.uint32(34).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)a.uint32(42).string(r.output[s]);if(r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)a.uint32(50).string(r.attribute[s]);if(r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)l.onnx.NodeProto.encode(r.node[s],a.uint32(58).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&a.uint32(66).string(r.docString),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)l.onnx.OperatorSetIdProto.encode(r.opsetImport[s],a.uint32(74).fork()).ldelim();if(r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&a.uint32(82).string(r.domain),r.attributeProto!=null&&r.attributeProto.length)for(var s=0;s<r.attributeProto.length;++s)l.onnx.AttributeProto.encode(r.attributeProto[s],a.uint32(90).fork()).ldelim();return a},o.encodeDelimited=function(r,a){return this.encode(r,a).ldelim()},o.decode=function(r,a){r instanceof i||(r=i.create(r));for(var s=a===void 0?r.len:r.pos+a,c=new l.onnx.FunctionProto;r.pos<s;){var f=r.uint32();switch(f>>>3){case 1:{c.name=r.string();break}case 4:{c.input&&c.input.length||(c.input=[]),c.input.push(r.string());break}case 5:{c.output&&c.output.length||(c.output=[]),c.output.push(r.string());break}case 6:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(r.string());break}case 11:{c.attributeProto&&c.attributeProto.length||(c.attributeProto=[]),c.attributeProto.push(l.onnx.AttributeProto.decode(r,r.uint32()));break}case 7:{c.node&&c.node.length||(c.node=[]),c.node.push(l.onnx.NodeProto.decode(r,r.uint32()));break}case 8:{c.docString=r.string();break}case 9:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(l.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 10:{c.domain=r.string();break}default:r.skipType(f&7);break}}return c},o.decodeDelimited=function(r){return r instanceof i||(r=new i(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!p.isString(r.name))return"name: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var a=0;a<r.input.length;++a)if(!p.isString(r.input[a]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var a=0;a<r.output.length;++a)if(!p.isString(r.output[a]))return"output: string[] expected"}if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var a=0;a<r.attribute.length;++a)if(!p.isString(r.attribute[a]))return"attribute: string[] expected"}if(r.attributeProto!=null&&r.hasOwnProperty("attributeProto")){if(!Array.isArray(r.attributeProto))return"attributeProto: array expected";for(var a=0;a<r.attributeProto.length;++a){var s=l.onnx.AttributeProto.verify(r.attributeProto[a]);if(s)return"attributeProto."+s}}if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var a=0;a<r.node.length;++a){var s=l.onnx.NodeProto.verify(r.node[a]);if(s)return"node."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!p.isString(r.docString))return"docString: string expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var a=0;a<r.opsetImport.length;++a){var s=l.onnx.OperatorSetIdProto.verify(r.opsetImport[a]);if(s)return"opsetImport."+s}}return r.domain!=null&&r.hasOwnProperty("domain")&&!p.isString(r.domain)?"domain: string expected":null},o.fromObject=function(r){if(r instanceof l.onnx.FunctionProto)return r;var a=new l.onnx.FunctionProto;if(r.name!=null&&(a.name=String(r.name)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.FunctionProto.input: array expected");a.input=[];for(var s=0;s<r.input.length;++s)a.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.FunctionProto.output: array expected");a.output=[];for(var s=0;s<r.output.length;++s)a.output[s]=String(r.output[s])}if(r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");a.attribute=[];for(var s=0;s<r.attribute.length;++s)a.attribute[s]=String(r.attribute[s])}if(r.attributeProto){if(!Array.isArray(r.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");a.attributeProto=[];for(var s=0;s<r.attributeProto.length;++s){if(typeof r.attributeProto[s]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");a.attributeProto[s]=l.onnx.AttributeProto.fromObject(r.attributeProto[s])}}if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.FunctionProto.node: array expected");a.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");a.node[s]=l.onnx.NodeProto.fromObject(r.node[s])}}if(r.docString!=null&&(a.docString=String(r.docString)),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");a.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");a.opsetImport[s]=l.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}return r.domain!=null&&(a.domain=String(r.domain)),a},o.toObject=function(r,a){a||(a={});var s={};if((a.arrays||a.defaults)&&(s.input=[],s.output=[],s.attribute=[],s.node=[],s.opsetImport=[],s.attributeProto=[]),a.defaults&&(s.name="",s.docString="",s.domain=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.input&&r.input.length){s.input=[];for(var c=0;c<r.input.length;++c)s.input[c]=r.input[c]}if(r.output&&r.output.length){s.output=[];for(var c=0;c<r.output.length;++c)s.output[c]=r.output[c]}if(r.attribute&&r.attribute.length){s.attribute=[];for(var c=0;c<r.attribute.length;++c)s.attribute[c]=r.attribute[c]}if(r.node&&r.node.length){s.node=[];for(var c=0;c<r.node.length;++c)s.node[c]=l.onnx.NodeProto.toObject(r.node[c],a)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var c=0;c<r.opsetImport.length;++c)s.opsetImport[c]=l.onnx.OperatorSetIdProto.toObject(r.opsetImport[c],a)}if(r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.attributeProto&&r.attributeProto.length){s.attributeProto=[];for(var c=0;c<r.attributeProto.length;++c)s.attributeProto[c]=l.onnx.AttributeProto.toObject(r.attributeProto[c],a)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.FunctionProto"},o})(),d})(),t.exports=l});Re=X(()=>{"use strict";q1(),We=ye(Oo()),bi(),co=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},u_=class{static preprocessInputShapes(e,t){let n=e.length===1?[1,e[0]]:e,i=t.length===1?[t[0],1]:t;return[n,i]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},wr=class fo{static calcShape(t,n,i=!1){let u=t.length,p=n.length;if(u===0)return n;if(p===0)return t;let l=Math.max(t.length,n.length),d=new Array(l);if(i){if(u<2||p<2)return;let o=u_.calcMatMulShape([t[u-2],t[u-1]],[n[p-2],n[p-1]]);if(o===void 0)return;[d[l-2],d[l-1]]=o}for(let o=i?3:1;o<=l;o++){let r=u-o<0?1:t[u-o],a=p-o<0?1:n[p-o];if(r!==a&&r>1&&a>1)return;d[l-o]=Math.max(r,a)}return d}static index(t,n){let i=new Array(n.length);return fo.fillIndex(t,n,i),i}static fillIndex(t,n,i){let u=t.length-n.length;for(let p=0;p<n.length;p++)i[p]=t[u+p]%n[p]}static calc(t,n,i,u,p){let l=fo.calcShape(t.dims,n.dims);if(l){if(u&&!we.areEqual(l,t.dims))return;let d=we.size(l),o=u?t:new Dt(l,p||t.type);if(l.length===0)o.set([],i(t.get([]),n.get([])));else{let r=new Array(l.length),a=new Array(t.dims.length),s=new Array(n.dims.length),c=0,f=0,h=!1,g=!1;t.dims.length===0&&(c=t.get([]),h=!0),n.dims.length===0&&(f=n.get([]),g=!0);let _;for(let w=0;w<d;w++){_=w;for(let b=l.length-1;b>=0;b--)r[b]=_%l[b],_=Math.floor(_/l[b]);h||(fo.fillIndex(r,t.dims,a),c=t.get(a)),g||(fo.fillIndex(r,n.dims,s),f=n.get(s)),o.set(r,i(c,f))}}return o}}static isValidBroadcast(t,n){let i=t.length,u=n.length;if(i>u)return!1;for(let p=1;p<=i;p++)if(t[i-p]!==1&&t[i-p]!==n[u-p])return!1;return!0}static getBroadcastDims(t,n){let i=t.length,u=[];for(let p=0;p<i;p++){let l=i-1-p,d=t[l]||1;(n[n.length-1-p]||1)>1&&d===1&&u.unshift(l)}return u}},N2=class{static getShapeOfGemmResult(e,t,n,i,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let p,l,d;t?(p=e[1],l=e[0]):(p=e[0],l=e[1]);let o=-1;if(i?(d=n[0],o=1):(d=n[1],o=0),n[o]!==l)throw new Error("dimension mismatch");if(p<=0||d<=0||l<=0)throw new Error("invalid shape specified");if(u&&!wr.isValidBroadcast(u,[p,d]))throw new Error("gemm: invalid bias shape for broadcast");return[p,d,l]}},kt=class Qd{static tensorDataTypeFromProto(t){switch(t){case We.onnx.TensorProto.DataType.INT8:return"int8";case We.onnx.TensorProto.DataType.UINT8:return"uint8";case We.onnx.TensorProto.DataType.BOOL:return"bool";case We.onnx.TensorProto.DataType.INT16:return"int16";case We.onnx.TensorProto.DataType.UINT16:return"uint16";case We.onnx.TensorProto.DataType.INT32:return"int32";case We.onnx.TensorProto.DataType.UINT32:return"uint32";case We.onnx.TensorProto.DataType.FLOAT:return"float32";case We.onnx.TensorProto.DataType.DOUBLE:return"float64";case We.onnx.TensorProto.DataType.STRING:return"string";case We.onnx.TensorProto.DataType.INT64:return"int32";case We.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${We.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return We.onnx.TensorProto.DataType.INT8;case"uint8":return We.onnx.TensorProto.DataType.UINT8;case"bool":return We.onnx.TensorProto.DataType.BOOL;case"int16":return We.onnx.TensorProto.DataType.INT16;case"uint16":return We.onnx.TensorProto.DataType.UINT16;case"int32":return We.onnx.TensorProto.DataType.INT32;case"uint32":return We.onnx.TensorProto.DataType.UINT32;case"float32":return We.onnx.TensorProto.DataType.FLOAT;case"float64":return We.onnx.TensorProto.DataType.DOUBLE;case"string":return We.onnx.TensorProto.DataType.STRING;case"int64":return We.onnx.TensorProto.DataType.INT64;case"uint64":return We.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(n=>Bn.isLong(n)?n.toNumber():n)}static tensorValueTypeFromProto(t){return{tensorType:Qd.tensorDataTypeFromProto(t.elemType),shape:{dims:Qd.tensorDimsFromProto(t.shape.dim.map(n=>n.dimValue))}}}static tensorDimsFromORTFormat(t){let n=[];for(let i=0;i<t.dimsLength();i++)n.push(yr.longToNumber(t.dims(i)));return n}static tensorAttributesFromORTFormat(t){let n=[];for(let i=0;i<t.attributesLength();i++)n.push(t.attributes(i));return n}},yr=class{static longToNumber(e){return Bn.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return Bn.isLong(e)||typeof e=="bigint"}},we=class Hr{static size(t){return Hr.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Hr.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Hr.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,i){let u=1;for(let p=n;p<i;p++){if(t[p]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");u*=t[p]}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let i=new Array(n);i[n-1]=1,i[n-2]=t[n-1];for(let u=n-3;u>=0;--u)i[u]=i[u+1]*t[u+1];return i}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,n,i){i===void 0&&(i=t.length);let u=0;for(let p=0;p<i;++p)u+=n[p]*t[p];return u}static offsetToIndices(t,n){let i=n.length;if(i===0)return[];if(i===1)return[t*n[0]];let u=new Array(n.length);for(let p=0;p<u.length-1;++p)u[p]=Math.floor(t/n[p]),t-=u[p]*n[p];return u[u.length-1]=t,u}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(i=>this.normalizeAxis(i,n))}static incrementIndex(t,n,i){if(n.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(i===void 0)i=n.length;else if(i<=0||i>n.length)throw new Error("Incorrect axis to increment on");for(let u=i-1;u>=0&&(t[u]++,!(t[u]<n[u]));--u)t[u]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||Hr.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let i=n.length,u=new Array(i),p=-1,l=1;for(let o=0;o<i;o++){if(n[o]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(n[o]===-1){if(p!==-1)throw new Error("at most one dimension in shape hints can be -1");p=o}else{if(n[o]===0){if(o>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");u[o]=t[o]}else u[o]=n[o];l*=u[o]}}let d=Hr.size(t);if(p!==-1){if(d%l!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);u[p]=d/l}else if(l!==d)throw new Error("reshapedDims and originalDims don't have matching sizes");return u}static sortBasedOnPerm(t,n){return n?n.map(i=>t[i]):t.slice().reverse()}static padShape(t,n){let i=t.length;return t.map((u,p)=>u+n[p]+n[p+i])}static areEqual(t,n){return t.length!==n.length?!1:t.every((i,u)=>i===n[u])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let n=1;for(let i of t){if(!Number.isInteger(i))throw new TypeError(`Invalid shape: ${i} is not an integer`);if(i<0||i>2147483647)throw new TypeError(`Invalid shape: length ${i} is not allowed`);n*=i}return n}static flattenShape(t,n){n<0&&(n+=t.length);let i=t.reduce((p,l)=>p*l,1),u=t.slice(n).reduce((p,l)=>p*l,1);return[i/u,u]}static squeezeShape(t,n){let i=new Array;n=Hr.normalizeAxes(n,t.length);for(let u=0;u<t.length;u++){let p=n.indexOf(u)>=0;if(p&&t[u]!==1)throw new Error("squeeze an axis of size different than 1");(n.length===0&&t[u]>1||n.length>0&&!p)&&i.push(t[u])}return i}static unsqueezeShape(t,n){let i=new Array(t.length+n.length);i.fill(0);for(let p=0;p<n.length;p++){let l=Hr.normalizeAxis(n[p],i.length);if(l>=i.length)throw new Error("'axes' has an out of range axis");if(i[l]!==0)throw new Error("'axes' has a duplicate axis");i[l]=1}let u=0;for(let p=0;p<i.length;p++)i[p]===0&&(i[p]=t[u++]);if(u!==t.length)throw new Error("the unsqueezed dimension could not be established");return i}},Jd=class z2{static splitShape(t,n,i,u){if(i.length===0){if(!u)throw new Error("need to know number of outputs when the 'split' attribute is not specified");z2.determineSplit(t[n],u,i)}let p=[],l=[0];for(let d=0;d<i.length;++d){d!==0&&l.push(l[d-1]+i[d-1]);let o=t.slice();o[n]=i[d],p.push(o)}return[p,l]}static determineSplit(t,n,i){if(t%n!==0)throw new Error("cannot split tensor to equal sized parts");for(let u=0;u<n;++u)i.push(t/n)}},Va=class ho{static adjustPoolAttributes(t,n,i,u,p,l){if(!t&&i.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let d=0;d<n.length-2;d++)d>=i.length?i.push(n[d+2]):i[d]=n[d+2];for(let d=0;d<i.length;d++)if(d<u.length){if(u[d]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let d=0;d<i.length;d++)if(d<p.length){if(p[d]<0)throw new Error("dilations should be greater than or equal to 1")}else p.push(1);for(let d=0;d<i.length*2;d++)if(d<l.length){if(l[d]<0)throw new Error("pad should be greater than or equal to 1")}else l.push(0);for(let d=0;d<i.length;d++){if(i[d]<=0)throw new Error("kernel shapes need to be greater than 0");if(l[d]>=i[d]||l[d+i.length]>=i[d])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,i,u,p,l){if(l){if(p.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)ho.adjustPadAndReturnShape(t[d+2],n[d],i[d],u[d],p,d,d+t.length-2,l)}}static computePoolOutputShape(t,n,i,u,p,l,d){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let o=[n[0],n[1]];return ho.computeShapeHelper(t,n,o,i,u,p,l,d),o}static computeConvOutputShape(t,n,i,u,p,l,d){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],n[0]];return ho.computeShapeHelper(!1,t,o,i,u,p,l,d),o}static computeShapeHelper(t,n,i,u,p,l,d,o){if(t)for(let r=0;r<n.length-2;r++)i.push(1);else for(let r=0;r<n.length-2;r++)i.push(ho.adjustPadAndReturnShape(n[r+2],u[r],p[r],l[r],d,r,r+n.length-2,o))}static adjustPadAndReturnShape(t,n,i,u,p,l,d,o){let r=i*(u-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return p[l]=0,p[d]=0,Math.floor((t-r)/n+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let a=((t+n-1)/n-1)*n+u-t;return p[l]=Math.floor(o==="SAME_LOWER"?(a+1)/2:a/2),p[d]=a-p[l],Math.floor((t+a-u)/n+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+p[l]+p[d]-r)/n+1)}},To=-34028234663852886e22,Io=34028234663852886e22});bi=X(()=>{"use strict";p_=ye(xO()),q1(),Ja(),_e=ye(Oo()),Re(),Dt=class ja{constructor(t,n,i,u,p,l=p_.Guid.create()){this.dims=t,this.type=n,this.dataProvider=i,this.asyncDataProvider=u,this.cache=p,this.dataId=l,this.size=we.validateDimsAndCalcSize(t);let d=this.size,o=i===void 0&&u===void 0&&p===void 0;if(p!==void 0&&p.length!==d)throw new RangeError("Input dims doesn't match data length.");if(n==="string"){if(p!==void 0&&(!Array.isArray(p)||!p.every(r=>typeof r=="string")))throw new TypeError("cache should be a string array");o&&(this.cache=new Array(d))}else{if(p!==void 0){let r=R2(n);if(!(p instanceof r))throw new TypeError(`cache should be type ${r.name}`)}if(o){let r=new ArrayBuffer(d*bE(n));this.cache=yE(r,n)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[we.indicesToOffset(t,this.strides)]}set(t,n){this.data[we.indicesToOffset(t,this.strides)]=n}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=we.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=kt.tensorDataTypeFromProto(t.dataType),i=kt.tensorDimsFromProto(t.dims),u=new ja(i,n);if(n==="string")t.stringData.forEach((p,l)=>{u.data[l]=Zd(p)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let p=u.data,l=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),d=l_(t.dataType),o=t.rawData.byteLength/d;if(t.rawData.byteLength%d!==0)throw new Error("invalid buffer length");if(p.length!==o)throw new Error("buffer length mismatch");for(let r=0;r<o;r++){let a=d_(l,t.dataType,r*d);p[r]=a}}else{let p;switch(t.dataType){case _e.onnx.TensorProto.DataType.FLOAT:p=t.floatData;break;case _e.onnx.TensorProto.DataType.INT32:case _e.onnx.TensorProto.DataType.INT16:case _e.onnx.TensorProto.DataType.UINT16:case _e.onnx.TensorProto.DataType.INT8:case _e.onnx.TensorProto.DataType.UINT8:case _e.onnx.TensorProto.DataType.BOOL:p=t.int32Data;break;case _e.onnx.TensorProto.DataType.INT64:p=t.int64Data;break;case _e.onnx.TensorProto.DataType.DOUBLE:p=t.doubleData;break;case _e.onnx.TensorProto.DataType.UINT32:case _e.onnx.TensorProto.DataType.UINT64:p=t.uint64Data;break;default:throw new Error("unspecific error")}if(p==null)throw new Error("failed to populate data from a tensorproto value");let l=u.data;if(l.length!==p.length)throw new Error("array length mismatch");for(let d=0;d<p.length;d++){let o=p[d];Bn.isLong(o)?l[d]=Yd(o,t.dataType):l[d]=o}}return u}static fromData(t,n,i){return new ja(n,i,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=kt.tensorDimsFromORTFormat(t),i=kt.tensorDataTypeFromProto(t.dataType()),u=new ja(n,i);if(i==="string")for(let p=0;p<t.stringDataLength();p++)u.data[p]=t.stringData(p);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let p=u.data,l=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),d=l_(t.dataType()),o=t.rawDataLength()/d;if(t.rawDataLength()%d!==0)throw new Error("invalid buffer length");if(p.length!==o)throw new Error("buffer length mismatch");for(let r=0;r<o;r++){let a=d_(l,t.dataType(),r*d);p[r]=a}}return u}}});tt=X(()=>{"use strict";B2={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},M2={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),ke=X(()=>{"use strict"});kr=X(()=>{"use strict";Re()});yi=X(()=>{"use strict";kr()});OE=X(()=>{"use strict";tt(),ke(),kr(),yi(),ld={name:"pack",inputNames:["A"],inputTypes:[1]},f_=(e,t)=>{let n=Ie(e.session.backend.glContext.version),i=t.dims,u=i.length,p=t.dims.length,l=Xr(p),d=Sp("rc",p),o=SE(p,d,i[i.length-2],i[i.length-1]),r;u===0?r=[1,1]:u===1?r=[i[0],1]:r=[i[p-1],i[p-2]];let a=TE(p,r,d),s=IE(i,d),c=`
        void main() {
          ${l} rc = getOutputCoords();

          if(${a}) {
            ${n.output} = vec4(0);
          } else {
            ${o}

            ${n.output} = vec4(${s});
          }
        }
      `;return{...ld,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:c}},F2=(e,t)=>({...ld,get:()=>f_(e,t)})});PE=X(()=>{"use strict";Re(),tt(),ke(),yi(),m_=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),g_=(e,t,n,i)=>{let u=t.dims,p=i,l="";for(let r=0;r<4;r++){let a="";switch(r){case 0:a="outputCoords = rc;";break;case 1:a="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:a="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:a="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}l+=`
        ${a}
        ${r>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${r>0?"}":""}
      `}let d=Ie(e.session.backend.glContext.version),o=`
      ${AE(u)}
      ${kE(p)}
      ${Eo()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${p[2]};
        int cols = ${p[1]};

        ${l}
        ${d.output} = result;
      }
    `;return{...n,output:{dims:p,type:t.type,textureType:2},shaderSource:o,hasMain:!0}},j2=(e,t,n)=>{let i=m_(n);return{...i,get:()=>g_(e,t,i,n)}}}),DE=X(()=>{"use strict";tt(),ke(),ep=(e,t)=>{let n=t.shape,i=Ie(e.session.backend.glContext.version),u=`
    const float FLOAT_MAX = 1.70141184e38;
    const float FLOAT_MIN = 1.17549435e-38;

    bool isNaN(float val) {
      return (val < 1.0 || 0.0 < val || val == 0.0) ? false : true;
    }

    highp vec4 encodeAsUint8(highp float v) {
      if (isNaN(v)) {
        return vec4(255, 255, 255, 255);
      }

      highp float av = abs(v);

      if(av < FLOAT_MIN) {
        return vec4(0.0, 0.0, 0.0, 0.0);
      } else if(v > FLOAT_MAX) {
        return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
      } else if(v < -FLOAT_MAX) {
        return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
      }

      highp vec4 c = vec4(0,0,0,0);

      highp float e = floor(log2(av));
      highp float m = exp2(fract(log2(av))) - 1.0;

      c[2] = floor(128.0 * m);
      m -= c[2] / 128.0;
      c[1] = floor(32768.0 * m);
      m -= c[1] / 32768.0;
      c[0] = floor(8388608.0 * m);

      highp float ebias = e + 127.0;
      c[3] = floor(ebias / 2.0);
      ebias -= c[3] * 2.0;
      c[2] += floor(ebias) * 128.0;

      c[3] += 128.0 * step(0.0, -v);

      return c / 255.0;
    }

    void main() {
      float value = ${i.texture2D}(X,TexCoords).r;
      ${i.output} = encodeAsUint8(value);
    }`,p={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:u,hasMain:!0};return e.executeProgram(p,[t.tensor])}});NE=X(()=>{"use strict";tt(),ke(),kr(),yi(),dd={name:"unpack",inputNames:["A"],inputTypes:[2]},b_=(e,t)=>{let n=t.dims.length,i=Sp("rc",n),u=i.slice(-2),p=Xr(n),l=Eo(),d=t.dims.length===0?"":CE(n,i),o=n<=1?"rc":`vec2(${u.join(",")})`,r=Ie(e.session.backend.glContext.version),a=`
    ${l}
    void main() {
      ${p} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${d});

       ${r.output} = vec4(getChannel(packedInput, ${o}), 0, 0, 0);
     }
   `;return{...dd,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:a}},L2=(e,t)=>({...dd,get:()=>b_(e,t)})}),qa=X(()=>{"use strict";dr(),U2=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,i;return e.constructor!==Float32Array&&(nt.warning("Encoder","data was not of type Float32; creating new Float32Array"),i=new Float32Array(e)),t*this.channelSize>e.length?(nt.warning("Encoder","Source data too small. Allocating larger array"),i=e,n=this.allocate(t*this.channelSize),i.forEach((u,p)=>n[p]=u)):(i=e,n=i),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,i)=>i%4===0).subarray(0,t):e.subarray(0,t)}},tp=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(nt.verbose("Encoder","Exploding into a larger array"),n=this.allocate(t),e.forEach((i,u)=>n[u*4]=i)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,i)=>i%4===0).subarray(0,t):e.subarray(0,t)}},V2=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),zE=X(()=>{"use strict";Re(),ke(),wo=(e,t,n)=>{let i=n===0||n===1?1:4,u=n===2,p=n===1||n===2,l=n===4?t.length-1:void 0,d=n===4?t.map((o,r)=>r===t.length-1?o*4:o):void 0;return rp(e,t,i,d,{isPacked:u,reverseWH:p,breakAxis:l})},q2=(e,t,n)=>{let i=wo(e,t,n);return[i.width,i.height]},rp=(e,t,n=1,i,u)=>{let p=!!(u&&u.isPacked),[l,d]=e.computeTextureWH(p&&i||t,u),o=t.length,r=t.slice(0);if(o===0&&(r=[1]),n===1)i=t;else if(p){if(n!==4)throw new Error("a packed texture must be 4-channel");i=t,o>0&&(r[o-1]=Math.ceil(r[o-1]/2)),o>1&&(r[o-2]=Math.ceil(r[o-2]/2))}else if(!i)throw new Error("Unpacked shape is needed when using channels > 1");return{width:l,height:d,channels:n,isPacked:p,shape:r,strides:we.computeStrides(r),unpackedShape:i,reversedWH:u&&u.reverseWH}}}),RE=X(()=>{"use strict";dr(),bi(),Re(),OE(),PE(),DE(),NE(),qa(),zE(),ke(),y_=(e,t)=>{let n=t.map(u=>`${u.unpackedShape.join(",")};${u.width}x${u.height}`).join("_"),i=e.name;return e.cacheHint&&(i+="["+e.cacheHint+"]"),i+=":"+n,i},G2=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return q2(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let n=[];for(let o=0;o<e.inputNames.length;++o)n[o]=this.getOrCreateTextureData(t[o],e.inputTypes[o]);let i=y_(e,n),u=this.session.programManager.getArtifact(i),p=u?u.programInfo:typeof e.get=="function"?e.get():e,l=wo(this.session.layoutStrategy,p.output.dims,p.output.textureType),d=this.createTextureData(l,p.output.type);return u||(u=this.session.programManager.build(p,n,d),this.session.programManager.setArtifact(i,u)),this.runProgram(u,n,d),d}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let i=0;i<t.length;++i)if(!!t[i].isPacked!=(e.programInfo.inputTypes[i]===2))throw new Error(`input[${i}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let i=wo(this.session.layoutStrategy,e.dims,t);if(t===4){let u=e.dims;if(u.length===4){let p=[u[0],Math.ceil(u[1]*u[2]*u[3]/4)],l=wo(this.session.layoutStrategy,p,t),d=e.numberData;if(u[1]*u[2]*u[3]%4!==0){let o=u[0],r=u[1]*u[2]*u[3],a=Math.ceil(r*1/4)*4,s=o*a;d=new Float32Array(s);for(let c=0;c<o;++c){let f=c*r,h=c*a+c%1*r;d.set(e.numberData.subarray(f,f+r),h)}}return this.createTextureData(l,e.type,d,e,1)}}if(t===2){let u=rp(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),p=this.createTextureData(u,e.type,e.numberData,e,1);n=this.pack(p)}else n=this.createTextureData(i,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,i){return this.createTextureData(e,t,n,i,1)}createTextureData(e,t,n,i,u){nt.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let p=this.session.textureManager.createTextureFromLayout(t,e,n,u);return this.createTextureDataFromTexture(e,t,p,i)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),i={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:we.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(i,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(EE(e.dims,t)){let d={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:we.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(d,e.type,n.texture).tensor}let i=h_(e.dims),u=h_(t),p=this.reshapePacked(e,i),l=this.run(j2(this,p,u),[p]);return this.reshapePacked(l,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,i,u){let p={...e,tensor:i||new Dt(e.unpackedShape,t,l=>this.readTexture(p),async l=>this.readTextureAsync(p),void 0,u),texture:n};return this.setTextureData(p.tensor.dataId,p,e.isPacked),p}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(ep(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(ep(this,e))}pack(e){return this.executeProgram(F2(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(L2(this,e.tensor),[e.tensor])}}}),ct=X(()=>{"use strict";w_=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ke=e=>new w_(e)}),BE=X(()=>{"use strict";ct(),tt(),ke(),pd={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},W2=(e,t,n)=>(v_(t),[e.run({...pd,cacheHint:n.cacheKey,get:()=>__(e,t,n)},t)]),H2=e=>{let t=e.attributes.getFloat("epsilon",1e-5),n=e.attributes.getFloat("momentum",.9),i=e.attributes.getInt("spatial",1);return Ke({epsilon:t,momentum:n,spatial:i})},__=(e,t,n)=>{let i=Ie(e.session.backend.glContext.version),u=t[0].dims.length,[p,l]=e.calculateTextureWidthAndHeight(t[1].dims,0),d=`
  float process(int[${u}] indices) {
    vec2 position = offsetToCoords(indices[1], ${p}, ${l});
    float scale = getColorAsFloat(${i.texture2D}(Scale, position));
    float mean = getColorAsFloat(${i.texture2D}(Mean, position));
    float variance = getColorAsFloat(${i.texture2D}(Variance, position));
    float b = getColorAsFloat(${i.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...pd,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:d}},v_=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],n=e[1],i=e[2],u=e[3],p=e[4];if(t.dims.length<3||n.dims.length!==1||i.dims.length!==1||u.dims.length!==1||p.dims.length!==1)throw new Error("invalid input shape.");if(n.dims[0]!==t.dims[1]||i.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1]||p.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||i.type!=="float32"&&i.type!=="float64"||u.type!=="float32"&&u.type!=="float64"||p.type!=="float32"&&p.type!=="float64")throw new Error("invalid input tensor types.")}}),Zr=X(()=>{"use strict";K2=class{constructor(e,t,n,i){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=i}},wi=class{constructor(e){this.context=e}},ie=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},np=class{constructor(e,t,n){this.name=e,n?this.dependencies=n:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},X2=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,n=new Set,i=new Array;return this.createOrderedNodes(e,t,n,i),i}static createOrderedNodes(e,t,n,i){for(let u=0;u<e.length;++u)this.dfsTraverse(e[u],t,n,i)}static dfsTraverse(e,t,n,i){if(!e||n.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let u=e.dependencies;if(u&&u.length>0)for(let p=0;p<u.length;++p)this.dfsTraverse(u[p],t,n,i);i.push(e),n.add(e.name),t.delete(e.name)}}});JE=X(()=>{"use strict";Re(),Zr(),tt(),ke(),At=(e,t,n,i=t[0].type,u)=>{let p=e.session.pack?2:0;return{name:n.name,inputNames:["A","B"],inputTypes:[p,p],cacheHint:u,get:()=>x_(e,t,n,i)}},x_=(e,t,n,i=t[0].type)=>{let u=e.session.pack?2:0,p=!we.areEqual(t[0].dims,t[1].dims),l=t[0].dims,d=e.session.pack;if(p){let a=wr.calcShape(t[0].dims,t[1].dims,!1);if(!a)throw new Error("Can't perform binary op on the given tensors");l=a;let s=l.length,c=t[0].dims.length!==0?t[0].dims.length:1,f=t[1].dims.length!==0?t[1].dims.length:1,h=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",g=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",_=Ie(e.session.backend.glContext.version),w=d?`
      ${n.body}
      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();
        vec4 result = ${n.name}(a, b);
        ${_.output} = result;
      }`:`
      ${n.body}
      float process(int indices[${s}]) {
        int aindices[${c}];
        int bindices[${f}];
        ${h}
        ${g}
        return ${n.name}(_A(aindices), _B(bindices));
      }`;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:l,type:i,textureType:u},shaderSource:w,hasMain:d}}let o=Ie(e.session.backend.glContext.version),r=`
    ${n.body}
    void main() {
      vec4 v1 = ${o.texture2D}(A, TexCoords);
      vec4 v2 = ${o.texture2D}(B, TexCoords);
      vec4 result = ${n.name}(v1, v2);
      ${o.output} = result;
    }
    `;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:t[0].dims,type:i,textureType:u},shaderSource:r,hasMain:!0}},Z2=(e,t)=>[e.run(At(e,t,ME()),t)],J2=(e,t)=>[e.run(At(e,t,GE(),"bool"),t)],Q2=(e,t)=>[e.run(At(e,t,FE()),t)],Y2=(e,t)=>[e.run(At(e,t,UE(),"bool"),t)],ex=(e,t)=>[e.run(At(e,t,VE(),"bool"),t)],tx=(e,t)=>[e.run(At(e,t,qE(),"bool"),t)],rx=(e,t)=>[e.run(At(e,t,jE()),t)],nx=(e,t)=>[e.run(At(e,t,WE(),"bool"),t)],ix=(e,t)=>[e.run(At(e,t,KE()),t)],ox=(e,t)=>[e.run(At(e,t,XE()),t)],ax=(e,t)=>[e.run(At(e,t,LE()),t)],sx=(e,t)=>[e.run(At(e,t,HE(),"bool"),t)]}),QE=X(()=>{"use strict";Re(),ux=(e,t,n)=>($_(t),[e.cast(t[0],n)]),lx=e=>kt.tensorDataTypeFromProto(e.attributes.getInt("to")),$_=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),YE=X(()=>{"use strict";tt(),ke(),kr(),yi(),T_=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(n,i)=>`X${i}`),inputTypes:Array(e).fill(2),cacheHint:t}),I_=(e,t,n,i)=>{let u=n[0].dims.slice();if(i>=u.length||i<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");i<0&&(i=u.length+i);let p=u.slice(0);for(let T=1;T<n.length;T++){let S=n[T].dims.slice();for(let O=0;O<u.length;O++)if(O===i)p[i]+=S[O];else if(u[O]!==S[O])throw new Error("non concat dimensions must match")}let l=p.length,d=Sp("coords",l),o=Xr(l),r=Eo(),a=n.map(T=>T.dims),s=gi(l),c=new Array(a.length-1);c[0]=a[0][i];for(let T=1;T<c.length;T++)c[T]=c[T-1]+a[T][i];let f=s[i],h=s.slice(-2),g=s.join(),_=`if (${f} < ${c[0]}) {
        return getChannel(
            getX0(${g}), vec2(${h.join()}));
        }`;for(let T=1;T<c.length;T++){let S=c[T-1];_+=`
            if (${f} < ${c[T]}  && ${f} >= ${c[T-1]}) {
              return getChannel(
                getX${T}(${so(s,f,S)}),
                vec2(${so(h,f,S)}));
            }`}let w=c.length,b=c[c.length-1];_+=`
            return getChannel(
              getX${w}(${so(s,f,b)}),
              vec2(${so(h,f,b)}));`;let v=Ie(e.session.backend.glContext.version),x=`
          ${r}
          float getValue(${s.map(T=>"int "+T)}) {
            ${_}
          }

          void main() {
            ${o} coords = getOutputCoords();
            int lastDim = coords.${s[l-1]};
            coords.${s[l-1]} = coords.${s[l-2]};
            coords.${s[l-2]} = lastDim;

            vec4 result = vec4(getValue(${d}), 0., 0., 0.);

            ${d[l-1]} = ${d[l-1]} + 1;
            if (${d[l-1]} < ${p[l-1]}) {
              result.g = getValue(${d});
            }

            ${d[l-2]} = ${d[l-2]} + 1;
            if (${d[l-2]} < ${p[l-2]}) {
              result.a = getValue(${d});
            }

            ${d[l-1]} = ${d[l-1]} - 1;
            if (${d[l-2]} < ${p[l-2]} &&
                ${d[l-1]} < ${p[l-1]}) {
              result.b = getValue(${d});
            }
            ${v.output} = result;
          }
        `;return{...t,output:{dims:p,type:n[0].type,textureType:2},shaderSource:x,hasMain:!0}},dx=(e,t,n)=>{let i=T_(t.length,n.cacheKey);return{...i,get:()=>I_(e,i,t,n.axis)}},so=(e,t,n)=>{let i=e.indexOf(t);return e.map((u,p)=>p===i?`${u} - ${n}`:u).join()}}),eA=X(()=>{"use strict";ct(),ke(),YE(),px=(e,t,n)=>(D_(t),e.session.pack&&t[0].dims.length>1?[e.run(dx(e,t,n),t)]:[e.run(E_(e,t,n),t)]),S_=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(n,i)=>`X${i}`),inputTypes:Array(e).fill(0),cacheHint:t}),O_=(e,t,n,i)=>{let u=n[0].dims.slice();if(i>=u.length||i<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");i<0&&(i=u.length+i);let p=u.slice(0);for(let f=1;f<n.length;f++){let h=n[f].dims.slice();for(let g=0;g<u.length;g++)if(g===i)p[i]+=h[g];else if(u[g]!==h[g])throw new Error("non concat dimensions must match")}let l=p.length,d=new Array(n.length),o=0;for(let f=0;f<d.length;++f)o+=n[f].dims[i],d[f]=o;let r="";n.length<5?r=cd(d):r=A_(d);let a=k_(n.length,l),s=P_(d),c=`
        ${a}
        ${s}
        ${r}
        float process(int indices[${l}]) {
          int textureIndex = getTextureWhereDataResides (indices[${i}]);

          if(textureIndex != 0) {
            indices[${i}] = indices[${i}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:p,type:n[0].type,textureType:0},shaderSource:c}},E_=(e,t,n)=>{let i=S_(t.length,n.cacheKey);return{...i,get:()=>O_(e,i,t,n.axis)}},cd=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,n)=>`if(index<${t}) {return ${n};}
`).join("")}
    }`,A_=e=>cd(e),k_=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let i=0;i<e;++i)i===0?n.push(`	if (textureIndex == ${i}) { return _X${i}(indices); }`):i===e-1?n.push(`	else { return _X${i}(indices); }`):n.push(`	else if (textureIndex == ${i}) { return _X${i}(indices); }`);return n.push("	}"),n.join(`
`)},P_=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push("	}"),t.join(`
`)},cx=e=>Ke({axis:e.attributes.getInt("axis")}),D_=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,n=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let i of e){if(i.type!==t)throw new Error("input tensors should be one type");if(i.dims.length!==n)throw new Error("input tensors should have the same shape")}}});Fx=X(()=>{"use strict";ct(),Re(),Zr(),tt(),ke(),C_=(e,t,n,i)=>{let u=e.session.pack?2:0,p=Ie(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:u},shaderSource:`
     ${i.body}
     void main() {
       vec4 v = ${p.texture2D}(A, TexCoords);
       v = ${i.name}_(v);
       ${p.output} = v;
     }
     `,hasMain:!0}},rt=(e,t,n,i)=>{let u=e.session.pack?2:0,p={name:n.name,inputTypes:[u],inputNames:["A"],cacheHint:i};return{...p,get:()=>C_(e,p,t,n)}},gx=(e,t)=>[e.run(rt(e,t[0],tA()),t)],bx=(e,t)=>[e.run(rt(e,t[0],rA()),t)],yx=(e,t)=>[e.run(rt(e,t[0],nA()),t)],wx=(e,t)=>[e.run(rt(e,t[0],iA()),t)],ip=(e,t,n)=>[e.run(rt(e,t[0],fx(n.min,n.max),n.cacheKey),t)],_x=e=>Ke({min:e.attributes.getFloat("min",To),max:e.attributes.getFloat("max",Io)}),vx=(e,t)=>{let n=N_(e,t);return ip(e,[t[0]],n)},N_=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let n=t.length>=3?t[1].numberData[0]:To,i=t.length>=3?t[2].numberData[0]:Io;return Ke({min:n,max:i})},xx=(e,t)=>[e.run(rt(e,t[0],oA()),t)],$x=(e,t)=>[e.run(rt(e,t[0],aA()),t)],Tx=(e,t,n)=>[e.run(rt(e,t[0],sA(n.alpha),n.cacheKey),t)],Ix=e=>Ke({alpha:e.attributes.getFloat("alpha",1)}),Sx=(e,t)=>[e.run(rt(e,t[0],uA()),t)],Ox=(e,t)=>[e.run(rt(e,t[0],lA()),t)],op=(e,t)=>[e.run(rt(e,t[0],dA()),t)],Ex=(e,t,n)=>[e.run(rt(e,t[0],pA(n.alpha),n.cacheKey),t)],Ax=e=>Ke({alpha:e.attributes.getFloat("alpha",.01)}),kx=(e,t)=>[e.run(rt(e,t[0],cA()),t)],Px=(e,t)=>[e.run(rt(e,t[0],fA()),t)],Dx=(e,t)=>[e.run(rt(e,t[0],hA()),t)],Cx=(e,t)=>[e.run(rt(e,t[0],hx()),t)],Nx=(e,t)=>[e.run(rt(e,t[0],mx()),t)],zx=(e,t)=>[e.run(rt(e,t[0],mA()),t)],Rx=(e,t)=>[e.run(rt(e,t[0],gA()),t)],Bx=(e,t)=>[e.run(rt(e,t[0],bA()),t)],Mx=(e,t)=>[e.run(rt(e,t[0],yA()),t)]});_i=X(()=>{"use strict";Re(),Fx(),Qa=e=>{let t=e.getString("activation","");if(t==="Clip"){let[n,i]=e.getFloats("activation_params",[To,Io]);return{activation:t,clipMax:i,clipMin:n,activationCacheKey:`${t}:${n},${i}`}}return{activation:t,activationCacheKey:t}}}),wA=X(()=>{"use strict";dr(),tt(),ke(),Ap(),_i(),z_=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),R_=(e,t,n,i)=>{let u=t.length>2?"value += getBias(output_channel);":"",p=t[0].dims.slice(),l=t[1].dims.slice(),d=l[0]/i.group;nt.verbose("GroupedConv",`autpPad:${i.autoPad}, dilations:${i.dilations}, group:${i.group}, kernelShape:${i.kernelShape}, pads:${i.pads}, strides:${i.strides}`);let o=_o(p,l,i.dilations,i.pads,i.strides),r=Ie(e.session.backend.glContext.version),{activationFunction:a,applyActivation:s}=Ao(i),c=`
  const ivec2 strides = ivec2(${i.strides[0]}, ${i.strides[1]});
  const ivec2 pads = ivec2(${i.pads[0]}, ${i.pads[1]});
  ${a}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;
    ivec2 xRCCorner = coords.zw * strides - pads;
    int group_id = output_channel / ${d};

    float value = 0.0;
    for (int wInChannel = 0; wInChannel < ${l[1]}; wInChannel++) {
      int input_channel = group_id * ${l[1]} + wInChannel;
      for (int wHeight = 0; wHeight < ${l[2]}; wHeight++) {
        int xHeight = xRCCorner.x + wHeight * ${i.dilations[0]};

        if (xHeight < 0 || xHeight >= ${p[2]}) {
          continue;
        }

        for (int wWidth = 0; wWidth < ${l[3]}; wWidth++) {
          int xWidth = xRCCorner.y + wWidth * ${i.dilations[1]};
          if (xWidth < 0 || xWidth >= ${p[3]}) {
            continue;
          }

          float xVal = getX(batch, input_channel, xWidth, xHeight);
          float wVal = getW(output_channel, wInChannel, wWidth, wHeight);
          value += xVal*wVal;
        }
      }
    }
    ${u}
    ${s}
    ${r.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:o,type:t[0].type,textureType:0},shaderSource:c,hasMain:!0}},jx=(e,t,n)=>{let i=z_(t.length>2,n.cacheKey);return{...i,get:()=>R_(e,t,i,n)}}}),_A=X(()=>{"use strict";tt(),ke(),yi(),B_=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),M_=(e,t,n,i,u,p)=>{let l=n.dims,d=i.dims,o=2,r=3,a=u.length,s=[d[1]*d[2]*d[3],u[2]*u[3]],c=d[2]*d[3],f=Eo(),h=Ie(e.session.backend.glContext.version),g="";for(let w=0;w<=1;w++)for(let b=0;b<=1;b++)g+=`
            blockIndex = rc.x + ${b};
            pos = rc.y + ${w};

            if(blockIndex < ${s[1]} && pos < ${s[0]}) {
              offsetY = int(blockIndex / (${u[a-1]})) * ${p.strides[0]} -
                ${p.pads[0]};
              d0 = offsetY + ${p.dilations[0]} * (imod(pos, ${c}) / ${d[2]});

              if(d0 < ${l[o]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${u[a-1]}) * ${p.strides[1]} -
                  ${p.pads[1]};
                d1 = offsetX + ${p.dilations[1]} * imod(imod(pos, ${c}), ${d[2]});

                if(d1 < ${l[r]} && d1 >= 0) {

                  ch = int(float(pos)/ ${c}.);
                    innerDims = vec2(d0, d1);
                    result[${w*2+b}] = getChannel(
                      getA(0, ch, int(innerDims.x),
                      int(innerDims.y)), innerDims);
                }
              }
            }

          `;let _=`
      ${f}

      void main() {
        ivec2 rc = getOutputCoords();
          vec4 result = vec4(0.0);
          int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
          vec2 innerDims;
          ${g}
          ${h.output} = result;
      }
            `;return{...t,output:{dims:s,type:n.type,textureType:2},shaderSource:_,hasMain:!0}},Lx=(e,t,n,i,u)=>{let p=B_(u.cacheKey);return{...p,get:()=>M_(e,p,t,n,i,u)}}});Op=X(()=>{"use strict";Re(),ke(),kr(),_i(),Hx(),qx=(e,t,n)=>(F_(t),e.session.pack?[e.run(Ep(e,t,n),t)]:[e.run(Ux(t,n),t)]),Gx=e=>Qa(e.attributes),Wx=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),F_=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});Hx=X(()=>{"use strict";Re(),tt(),ke(),kr(),_i(),Op(),j_=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),L_=(e,t,n,i)=>{let u=n.length>2,p=u?"value += getBiasForMatmul();":"",l=n[0].dims,d=n[1].dims,o=wr.calcShape(l,d,!0),r=!we.areEqual(n[0].dims,n[1].dims);if(!o)throw new Error("Can't use matmul on the given tensors");let a=l[l.length-1],s=Math.ceil(a/2),c=l.length,f=d.length,h=Ie(e.session.backend.glContext.version),g=Xr(o.length),_=o.length,w=gi(),{activationFunction:b,applyActivation:v}=Ao(i),x=u?`${Vx(g,w,n[2].dims,o,!0)}`:"",T=r?`${xA(g,w,n,o)}`:"",S=r?"getAAtOutCoordsMatmul(i)":`getA(${$A(w,c)})`,O=r?"getBAtOutCoordsMatmul(i)":`getB(${TA(w,f)})`,A=r?"":`${g} rc =
          getOutputCoords(); int lastDim = rc.${w[_-1]}; rc.${w[_-1]} =
          rc.${w[_-2]}; rc.${w[_-2]} = lastDim;
      `,P=`
            ${T}
            ${x}
            ${b}
            void main() {
              ${A}

              vec4 value = vec4(0);
              for (int i = 0; i < ${s}; i++) {
                vec4 a = ${S};
                vec4 b = ${O};

                value += (a.rrbb * b.rgrg);
                value += (a.ggaa * b.baba);
              }
              ${p}
              ${v}
              ${h.output} = value;
            }`;return{...t,output:{dims:o,type:n[0].type,textureType:2},shaderSource:P,hasMain:!0}},Ep=(e,t,n)=>{let i=j_(t.length>2,n.activationCacheKey);return{...i,get:()=>L_(e,i,t,n)}}}),IA=X(()=>{"use strict";Ap(),_A(),Hx(),Kx=(e,t,n)=>{let i=t[0].dims,u=t[1].dims,p=_o(i,u,n.dilations,n.pads,n.strides),l=e.run(Lx(e,t[0],t[1],p,n),[t[0]]),d=e.reshapePacked(t[1],[u[0],u[1]*u[2]*u[3]]),o=t.length===3?[d,l,t[2]]:[d,l],r=e.run(Ep(e,o,n),o);return e.reshapePacked(r,p)}}),Zx=X(()=>{"use strict";ke(),U_=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),V_=(e,t,n,i,u,p)=>{let l=n.dims,d=i.dims,o=u.length,r=ap(l,d,u,4),a=`
        const int XC = ${l[1]};
        const int XH = ${l[2]};
        const int XW = ${l[3]};
        const int KH = ${p.kernelShape[0]};
        const int KW = ${p.kernelShape[1]};
        const int dilationH = ${p.dilations[0]};
        const int dilationW = ${p.dilations[1]};
        const int strideH = ${p.strides[0]};
        const int strideW = ${p.strides[1]};
        const int padH = ${p.pads[0]};
        const int padW = ${p.pads[1]};
        const int KHKW = KH*KW;
        const int XCKHKW = XC * KHKW;
        const int outputChannels = 4;
        vec4 process(int indices[${o}]) {
          int b  = indices[0]; // batch size
          int oh = indices[1] * strideH - padH; //output height
          int ow = indices[2] * strideW - padW; //output width
          int p = indices[3] * outputChannels; //patch
          vec4 value = vec4(0.0);
          for(int i=0; i < outputChannels; ++i) {
            if(p < XCKHKW) {
              int patchC = p / KHKW;
              int patchH = (p - patchC*KHKW) / KW;
              int patchW = (p - patchC*KHKW) - patchH * KW;
              int xh2 = oh + patchH * dilationH;
              int xw2 = ow + patchW * dilationW;
              int x[${l.length}];
              x[0] = b;
              x[1] = patchC;
              x[2] = xh2;
              x[3] = xw2;
              if(xh2 >= 0 &&
                  xh2 < XH &&
                  xw2 >= 0 &&
                  xw2 < XW) {
                value[i] = _X(x);
              }
            }
            ++p;
          }
          return value;
        }
        `;return{...t,output:{dims:r,type:n.type,textureType:4},shaderSource:a}},Xx=(e,t,n,i,u)=>{let p=U_(u.cacheKey);return{...p,get:()=>V_(e,p,t,n,i,u)}},ap=(e,t,n,i=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/i)]}),SA=X(()=>{"use strict";Re(),tt(),ke(),_i(),Zx(),q_=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),G_=(e,t,n,i,u)=>{let p=n[0].dims,l=n[1].dims,d=[l[0],Math.ceil(p[1]*l[2]*l[3]/4)],o=ap(p,l,i),[r,a]=e.calculateTextureWidthAndHeight(d,4),s=we.computeStrides(o),[c,f]=e.calculateTextureWidthAndHeight(o,4),h=i.length,g=n.length<3?"0.0":"_B(b)",_=Math.ceil(p[1]*l[2]*l[3]/4),{activationFunction:w,applyActivation:b}=Ao(u),v=Ie(e.session.backend.glContext.version),x=`
${w}
float process(int indices[${h}]) {
  int b[1];
  b[0] = indices[1];
  int im2col[4];
  im2col[0] = indices[0];
  im2col[1] = indices[2];
  im2col[2] = indices[3];
  int im2colOffset = im2col[0] * ${s[0]} + im2col[1] * ${s[1]} + im2col[2] * ${s[2]};
  int kernelOffset = indices[1] * ${d[1]};
  float value = ${g};
  for (int i = 0; i < ${_}; ++i) {
    vec2 im2colCoords = offsetToCoords(im2colOffset, ${c}, ${f});
    vec2 kernelCoords = offsetToCoords(kernelOffset, ${r}, ${a});
    value += dot(${v.texture2D}(Im2Col, im2colCoords), ${v.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${b}
  return value;
}`;return{...t,output:{dims:i,type:n[0].type,textureType:0},shaderSource:x}},Jx=(e,t,n,i)=>{let u=q_(t.length>2,i);return{...u,get:()=>G_(e,u,t,n,i)}}}),Ap=X(()=>{"use strict";ct(),Re(),wA(),IA(),SA(),_i(),Zx(),Op(),_o=(e,t,n,i,u)=>{let p=e[0],l=e.slice(2),d=l.length,o=t[0],r=t.slice(2).map((s,c)=>s+(s-1)*(n[c]-1)),a=l.map((s,c)=>s+i[c]+i[c+d]).map((s,c)=>Math.floor((s-r[c]+u[c])/u[c]));return[p,o].concat(...a)},sp=(e,t,n)=>(Z_(t,n),W_(e,t,n)),W_=(e,t,n)=>{let i=X_(n,t),u=e.session.pack,p=i.kernelShape[0]===1&&i.kernelShape[1]===1;return i.group>1?[e.run(jx(e,t,i),t)]:p&&u?[H_(e,t,i)]:u&&t[0].dims.length===4&&t[0].dims[0]===1&&!p?[Kx(e,t,i)]:[K_(e,t,i)]},H_=(e,t,n)=>{let i=t[0].dims,u=t[1].dims,p=_o(i,u,n.dilations,n.pads,n.strides),l=e.reshapeUnpacked(t[0],[i[1],i[2]*i[3]]),d=e.reshapeUnpacked(t[1],[u[0],u[1]]),o=t.length>2?[d,l,t[2]]:[d,l],r=e.run(Ux(o,n),o);return e.reshapeUnpacked(r,p)},K_=(e,t,n)=>{let i=t[0].dims,u=t[1].dims,p=_o(i,u,n.dilations,n.pads,n.strides),l=e.run(Xx(e,t[0],t[1],p,n),[t[0]]),d=t.length===3?[l,t[1],t[2]]:[l,t[1]];return e.run(Jx(e,t,p,n),d)},X_=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let p=2;p<t[1].dims.length;++p)n.push(t[1].dims[p]);let i=e.pads.slice();Va.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,i,e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:i,cacheKey:e.cacheKey}),u},up=e=>{let t=e.attributes,n=Qa(t),i=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),p=t.getInt("group",1),l=t.getInts("kernel_shape",[]),d=t.getInts("pads",[0,0,0,0]),o=t.getInts("strides",[1,1]);return Ke({autoPad:i,dilations:u,group:p,kernelShape:l,pads:d,strides:o,...n})},Z_=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],i=e[1].dims[1]*t.group;if(n!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),OA=X(()=>{"use strict";ct(),tt(),ke(),_i(),J_=(e,t,n,i,u,p)=>(e-1)*t+n+(i-1)*u+1-p,Q_=(e,t,n,i,u)=>{let p=Math.floor(e/2);t==="SAME_UPPER"?(n[i]=p,n[u]=e-p):t==="SAME_LOWER"&&(n[i]=e-p,n[u]=p)},Y_=(e,t,n,i,u,p,l,d)=>{let o=e.length-2,r=d.length===0;for(let a=0;a<o;++a){let s=r?e[a+2]*p[a]:d[a],c=J_(e[a+2],p[a],u[a],t[a],n[a],s);Q_(c,i,u,a,a+o),r&&d.push(p[a]*(e[a+2]-1)+l[a]+(t[a]-1)*n[a]+1-u[a]-u[a+o])}},Qx=(e,t,n)=>(av(t,n),ev(e,t,n)),ev=(e,t,n)=>{let i=ov(n,t);return[iv(e,t,i)]},tv=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),rv=(e,t,n,i)=>{let u=t.length>2?"getB(output_channel)":"0.0",p=t[0].dims,l=t[1].dims,d=l[1],o=l[0]/i.group,r=[t[0].dims[0],t[1].dims[1]*i.group,...i.outputShape],a=Ie(e.session.backend.glContext.version),{activationFunction:s,applyActivation:c}=Ao(i),f=`
  const ivec2 strides = ivec2(${i.strides[0]}, ${i.strides[1]});
  const ivec2 pads = ivec2(${i.pads[0]}, ${i.pads[1]});
  ${s}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${d};
    int wOutChannel = output_channel - group_id * ${d};

    float value = ${u};
    for (int inChannelOffset = 0; inChannelOffset < ${o}; inChannelOffset++) {
      int input_channel = group_id * ${o} + inChannelOffset;
      for (int wWOff = 0; wWOff < ${l[2]}; wWOff++) {
        for (int wHOff = 0; wHOff < ${l[3]}; wHOff++) {
          ivec2 wOff = ivec2(wWOff * ${i.dilations[0]}, wHOff * ${i.dilations[1]});
          ivec2 wLoc = loc - wOff;
          ivec2 wLocIn = wLoc / strides;
          if (
            wLocIn * strides == wLoc &&
            wLocIn.x >= 0 && wLocIn.x < ${p[2]} &&
            wLocIn.y >= 0 && wLocIn.y < ${p[3]}
          ) {
            float xVal = getX(batch, input_channel, wLocIn.y, wLocIn.x);
            float wVal = getW(input_channel, wOutChannel, wHOff, wWOff);
            value += xVal * wVal;
          }
        }
      }
    }
    ${c}
    ${a.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:r,type:t[0].type,textureType:0},shaderSource:f,hasMain:!0}},nv=(e,t,n)=>{let i=tv(t.length>2,n.cacheKey);return{...i,get:()=>rv(e,t,i,n)}},iv=(e,t,n)=>e.run(nv(e,t,n),t),ov=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let d=2;d<t[1].dims.length;++d)n.push(t[1].dims[d]);let i=e.pads.slice(),u=e.outputShape.slice(),p=t[0].dims;Y_(p,n,e.dilations,e.autoPad,i,e.strides,e.outputPadding,u);let l=Object.assign({},e);return Object.assign(l,{kernelShape:n,pads:i,outputShape:u,cacheKey:e.cacheKey}),l},Yx=e=>{let t=e.attributes,n=Qa(t),i=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),p=t.getInt("group",1),l=t.getInts("kernel_shape",[]),d=t.getInts("output_padding",[0,0]),o=t.getInts("output_shape",[]),r=t.getInts("pads",[0,0,0,0]),a=t.getInts("strides",[1,1]);return Ke({autoPad:i,dilations:u,group:p,kernelShape:l,outputPadding:d,outputShape:o,pads:r,strides:a,...n})},av=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],i=e[1].dims[0];if(n!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let p=e[0].dims.length-2;if(t.dilations.length!==p)throw new Error(`dilations should be ${p}D`);if(t.strides.length!==p)throw new Error(`strides should be ${p}D`);if(t.pads.length!==p*2)throw new Error(`pads should be ${p*2}D`);if(t.outputPadding.length!==p)throw new Error(`output_padding should be ${p}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),kp=X(()=>{"use strict";ct(),Re(),ke(),fd={name:"Transpose",inputNames:["A"],inputTypes:[0]},So=(e,t,n)=>(dv(t),[e.run({...fd,cacheHint:n.cacheKey,get:()=>sv(e,t[0],n.perm)},t)]),e$=e=>Ke({perm:e.attributes.getInts("perm",[])}),sv=(e,t,n)=>{let i=t.dims;n=hd(i,n);let u=uv(i,n),p=i.length,l=`
      ${lv("perm",n,p)}
      float process(int indices[${p}]) {
        int a[${p}];
        perm(a, indices);
        return _A(a);
      }`;return{...fd,output:{dims:u,type:t.type,textureType:0},shaderSource:l}},hd=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),uv=(e,t)=>(t=hd(e,t),we.sortBasedOnPerm(e,t)),lv=(e,t,n)=>{let i=[];i.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let u=0;u<n;++u)i.push(`	a[${t[u]}]=src[${u}];`);return i.push("	}"),i.join(`
`)},dv=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),EA=X(()=>{"use strict";kp(),t$=(e,t,n)=>{pv(t);let i=n.blocksize,u=i*i,p=n.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],l=n.mode==="DCR"?[t[0].dims[0],i,i,t[0].dims[1]/u,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/u,i,i,t[0].dims[2],t[0].dims[3]],d=e.reshapeUnpacked(t[0],l),o={perm:p,cacheKey:`${p}`},[r]=So(e,[d],o),a=[t[0].dims[0],t[0].dims[1]/u,t[0].dims[2]*i,t[0].dims[3]*i];return[e.reshapeUnpacked(r,a)]},r$=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString("mode","DCR");if(n!=="DCR"&&n!=="CRD")throw new Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},pv=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),AA=X(()=>{"use strict";Re(),n$=(e,t,n)=>{cv(t,n);let i=we.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],i)]},i$=e=>e.attributes.getInt("axis",1),cv=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let n=e[0].dims.length;if(n===0)throw new Error("scalar tensor is not supported.");if(t<-n||t>n)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),Ya=X(()=>{"use strict";ko=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),kA=X(()=>{"use strict";ct(),Ya(),Re(),ke(),o$=(e,t,n)=>(gv(t,n.axis),[e.run(mv(e,t,n),t)]),a$=e=>Ke({axis:e.attributes.getInt("axis",0)}),fv={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},hv=(e,t,n,i)=>{let u=n[0].dims.slice(),p=n[1].dims.slice(),l=new Array(u.length+p.length-1);i=we.normalizeAxis(i,u.length);let d=[];for(let c=0;c<l.length;c++)c<i?(l[c]=u[c],d.push(`inputIdx[${c}] = outputIdx[${c}];`)):c<i+p.length?(l[c]=p[c-i],d.push(`indexDataIdx[${c-i}] = outputIdx[${c}];`)):(l[c]=u[c-p.length+1],d.push(`inputIdx[${c-p.length+1}] = outputIdx[${c}];`));let o=l.length||1,r=u.length,a=p.length||1,s=`
      float process(int outputIdx[${o}]) {
        int inputIdx[${r}];
        int indexDataIdx[${a}];
        indexDataIdx[0] = 0;
        ${d.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${i}] = idx < 0 ? idx + ${u[i]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:l,type:n[0].type,textureType:0},shaderSource:s}},mv=(e,t,n)=>{let i={...fv,cacheHint:n.cacheKey};return{...i,get:()=>hv(e,i,t,n.axis)}},gv=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let n=e[0].dims.length;if(n<1)throw new Error("Invalid input shape.");if(t<-n||t>n-1)throw new Error("Invalid axis.");if(ko.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),PA=X(()=>{"use strict";ct(),Re(),ke(),lp=(e,t,n)=>(wv(t,n),[e.run(bv(t,n),t)]),md=(e,t)=>{let n=e.attributes.getInt("transA",0)!==0,i=e.attributes.getInt("transB",0)!==0,u=e.attributes.getFloat("alpha",1),p=e.attributes.getFloat("beta",1);return Ke({transA:n,transB:i,alpha:u,beta:p,isOptionalC:t})},s$=e=>md(e,!1),u$=e=>md(e,!0),bv=(e,t)=>{let n={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>yv(n,e,t)}},yv=(e,t,n)=>{let i=t[0].dims.slice(),u=t[1].dims.slice(),[p,l]=N2.getShapeOfGemmResult(i,n.transA,u,n.transB,t.length===3?t[2].dims:void 0),d=[p,l];if(!d)throw new Error("Can't use gemm on the given tensors");let o=i[i.length-1],r="";n.transA&&(o=i[0]),n.transA&&n.transB?r="value += _A_T(a) * _B_T(b);":n.transA&&!n.transB?r="value += _A_T(a) * _B(b);":!n.transA&&n.transB?r="value += _A(a) * _B_T(b);":!n.transA&&!n.transB&&(r="value += _A(a) * _B(b);");let a=d.length,s=t.length===3?`int c[${t[2].dims.length}];`:"",c=t.length===3?"bcastIndices_C(indices, c);":"",f=t.length===3?"value += beta * _C(c);":"",h=`
      float process(int indices[${a}]) {
          int a[${a}];
          int b[${a}];
          ${s}

          copyVec(indices, a);
          copyVec(indices, b);
          ${c}

          float value = 0.0;
          for (int k=0; k<${o}; ++k) {
              a[${a-1}] = k;
              b[${a-2}] = k;
              ${r}
          }

          value = value * alpha;
          ${f}
          return value;
      }`;return{...e,output:{dims:d,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:n.alpha},{name:"beta",type:"float",data:n.beta}],shaderSource:h}},wv=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),DA=X(()=>{"use strict";ct(),ke(),l$=(e,t,n)=>(Tv(t),[e.run(xv(e,t,n),t)]),d$=e=>{let t=e.attributes.getFloat("scale"),n=e.attributes.getFloats("bias");return Ke({scale:t,bias:n})},_v={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},vv=(e,t,n,i)=>{let u=n[0].dims.slice(),p=u.length,l=`
      ${$v(i.bias.length)}
      float process(int indices[${p}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:u,type:n[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:i.bias.length,data:i.bias},{name:"scale",type:"float",data:i.scale}],shaderSource:l}},xv=(e,t,n)=>{let i={..._v,cacheHint:n.cacheKey};return{...i,get:()=>vv(e,i,t,n)}},$v=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push("	}"),t.join(`
`)},Tv=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),CA=X(()=>{"use strict";tt(),ke(),p$=(e,t,n)=>{kv(t);let i=e.run(Sv(t[0]),t);return[e.run(Av(e,t[0],n,i.dims),[t[0],i,t[1],t[2]])]},c$=e=>e.attributes.getFloat("epsilon",1e-5),gd={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},Iv=(e,t)=>{let n=t.dims.slice(),i=n[1],u=n[2]*n[3],p=[n[0],i],l=`
      vec4 process(int[2] indices) {
        vec4 v = vec4(0.0);
        int a[4];
        a[0] = indices[0];
        a[1] = indices[1];
        float temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += x;
          }
        }
        float mean = temp / float(${u});
        temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += (x - mean) * (x - mean);
          }
        }
        v.r = mean;
        v.g = temp / float(${u});

        return v;
      }`;return{...e,output:{dims:p,type:t.type,textureType:4},shaderSource:l}},Sv=e=>({...gd,get:()=>Iv(gd,e)}),Ov={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},Ev=(e,t,n,i,u)=>{let p=Ie(e.session.backend.glContext.version),[l,d]=e.calculateTextureWidthAndHeight(u,4),[o,r]=[l/4,d],a=`
      vec4 get_MeanAndVariance(int[2] mv) {
        int offset = indicesToOffset_MeanAndVariance(mv);
        vec2 coords = offsetToCoords(offset, ${o}, ${r});
        return ${p.texture2D}(MeanAndVariance, coords);
      }

      float process(int[4] indices) {
        int mv[2];
        mv[0] = indices[0];
        mv[1] = indices[1];
        vec4 mean_and_variance = get_MeanAndVariance(mv);
        float mean = mean_and_variance.r;
        float variance = mean_and_variance.g;

        int sb[1];
        sb[0] = indices[1];
        float scale = _Scale(sb);
        float b = _B(sb);

        return scale * (_X(indices) - mean) / sqrt(variance + epsilon) + b;
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:"epsilon",type:"float",data:i}],shaderSource:a}},Av=(e,t,n,i)=>{let u={...Ov,cacheHint:`${n}`};return{...u,get:()=>Ev(e,u,t,n,i)}},kv=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],n=e[1],i=e[2];if(t.dims.length<3||n.dims.length!==1||i.dims.length!==1)throw new Error("Invalid input shape.");if(n.dims[0]!==t.dims[1]||i.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||i.type!=="float32"&&i.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});RA=X(()=>{"use strict";ct(),ke(),f$=(e,t,n)=>(Pv(t),[e.run(zA(t,n),t)]),h$=e=>{let t=e.attributes.getFloat("alpha",1e-4),n=e.attributes.getFloat("beta",.75),i=e.attributes.getFloat("bias",1),u=e.attributes.getInt("size");return Ke({alpha:t,beta:n,bias:i,size:u})},Pp={name:"LRN",inputNames:["X"],inputTypes:[0]},Pv=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),BA=X(()=>{"use strict";ct(),Re(),tt(),ke(),Dv={name:"Pad",inputNames:["A"],inputTypes:[0]},dp=(e,t,n)=>(zv(t),[e.run({...Dv,cacheHint:n.cacheKey,get:()=>Nv(e,t[0],n)},t)]),m$=e=>{let t=e.attributes.getString("mode","constant"),n=e.attributes.getFloat("value",0),i=e.attributes.getInts("pads");return Ke({mode:t,value:n,pads:i})},g$=(e,t,n)=>{Rv(t);let i=Cv(e,t,n);return dp(e,[t[0]],i)},b$=e=>e.attributes.getString("mode","constant"),Cv=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let i=Array.from(t[1].integerData),u=t.length>=3?t[2].floatData[0]:0;return Ke({mode:n,pads:i,value:u})},Nv=(e,t,n)=>{let i=we.padShape(t.dims.slice(),n.pads),u=i.length,p=`
      ${Bv(e,t,n)}
      float process(int[${u}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:i,type:t.type,textureType:0},shaderSource:p}},zv=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Rv=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},Bv=(e,t,n)=>{let i=Ie(e.session.backend.glContext.version),[u,p]=e.calculateTextureWidthAndHeight(t.dims,0),l=we.computeStrides(t.dims);switch(n.mode){case"constant":return Mv(i,t.dims,l,u,p,n.pads,n.value);case"reflect":return Fv(i,t.dims,l,u,p,n.pads);case"edge":return jv(i,t.dims,l,u,p,n.pads);default:throw new Error("Invalid mode")}},Mv=(e,t,n,i,u,p,l)=>{let d=t.length,o="";for(let r=d-1;r>=0;--r)o+=`
        k = m[${r}] - ${p[r]};
        if (k < 0)  return constant;
        if (k >= ${t[r]}) return constant;
        offset += k * ${n[r]};
        `;return`
      float padA(int m[${d}]) {
        const float constant = float(${l});
        int offset = 0;
        int k = 0;
        ${o}
        vec2 coords = offsetToCoords(offset, ${i}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Fv=(e,t,n,i,u,p)=>{let l=t.length,d="";for(let o=l-1;o>=0;--o)d+=`
        k = m[${o}] - ${p[o]};
        if (k < 0) { k = -k; }
        {
          const int _2n_1 = ${2*(t[o]-1)};
          k = int( mod( float(k), float(_2n_1) ) ) ;
          if(k >= ${t[o]}) { k = _2n_1 - k; }
        }
        offset += k * ${n[o]};
        `;return`
      float padA(int m[${l}]) {
        int offset = 0;
        int k = 0;
        ${d}
        vec2 coords = offsetToCoords(offset, ${i}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},jv=(e,t,n,i,u,p)=>{let l=t.length,d="";for(let o=l-1;o>=0;--o)d+=`
        k = m[${o}] - ${p[o]};
        if (k < 0)  k = 0;
        if (k >= ${t[o]}) k = ${t[o]-1};
        offset += k * ${n[o]};
      `;return`
      float padA(int m[${l}]) {
        int offset = 0;
        int k = 0;
        ${d}
        vec2 coords = offsetToCoords(offset, ${i}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),MA=X(()=>{"use strict";ct(),Re(),ke(),y$=(e,t,n)=>{uo(t);let i={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...i,get:()=>bd(t,i,!1,n)},t)]},w$=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),i=e.attributes.getInt("count_include_pad",0)!==0,u=e.attributes.getInts("kernel_shape"),p=e.attributes.getInts("strides",[]),l=e.attributes.getInts("pads",[]);if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return Ke({autoPad:t,ceilMode:n,countIncludePad:i,kernelShape:u,strides:p,pads:l})},bd=(e,t,n,i)=>{let[u,p]=wd(e,i,n),l=we.size(u.kernelShape),d="value += _X(x);",o="";u.countIncludePad?o+=`value /= float(${l});`:o+=`value /= float(${l} - pad);`;let r=`
        ${vd(e[0].dims,u,d,o,"0.0")}
      `;return{...t,output:{dims:p,type:e[0].type,textureType:0},shaderSource:r}},_$=(e,t,n)=>{uo(t);let i={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...i,get:()=>bd(t,i,!0,n)},t)]},v$=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return Ke({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},x$=(e,t,n)=>{uo(t);let i={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...i,get:()=>yd(t,i,!1,n)},t)]},$$=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),i=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),p=e.attributes.getInts("pads",[]),l=e.attributes.getInt("storage_order",0),d=e.attributes.getInts("dilations",[]);if(l!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return Ke({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:i,strides:u,pads:p,storageOrder:l,dilations:d})},yd=(e,t,n,i)=>{let[u,p]=wd(e,i,n),l=`
      ${vd(e[0].dims,u,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:p,type:e[0].type,textureType:0},shaderSource:l}},wd=(e,t,n)=>{let i=e[0].dims.slice(),u=Object.hasOwnProperty.call(t,"dilations"),p=t.kernelShape.slice(),l=t.strides.slice(),d=u?t.dilations.slice():[],o=t.pads.slice();Va.adjustPoolAttributes(n,i,p,l,d,o);let r=Va.computePoolOutputShape(n,i,l,d,p,o,t.autoPad),a=Object.assign({},t);return u?Object.assign(a,{kernelShape:p,strides:l,pads:o,dilations:d,cacheKey:t.cacheKey}):Object.assign(a,{kernelShape:p,strides:l,pads:o,cacheKey:t.cacheKey}),[a,r]},Lv={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},_d={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},T$=(e,t)=>(uo(t),[e.run({..._d,get:()=>yd(t,_d,!0,Lv)},t)]),uo=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},vd=(e,t,n,i,u)=>{let p=e.length;if(t.kernelShape.length<=2){let l=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],o=t.pads[t.pads.length/2-1],r=t.pads[t.pads.length-1],a=e[p-1],s="",c="",f="";if(o+r!==0?s=`
          for (int i = 0; i < ${l}; i++) {
            x[${p} - 1] = indices[${p} - 1] * ${d} - ${o} + i;
            if (x[${p} - 1] < 0 || x[${p} - 1] >= ${a}) {
              pad++;
              continue;
            }
            ${n}
          }`:s=`
          for (int i = 0; i < ${l}; i++) {
            x[${p} - 1] = indices[${p} - 1] * ${d} - ${o} + i;
            ${n}
          }`,t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],g=t.strides[t.strides.length-2],_=t.pads[t.pads.length/2-2],w=t.pads[t.pads.length-2],b=e[p-2];_+w!==0?c=`
            for (int j = 0; j < ${h}; j++) {
              x[${p} - 2] = indices[${p} - 2] * ${g} - ${_} + j;
              if (x[${p} - 2] < 0 || x[${p} - 2] >= ${b}) {
                pad+= ${l};
                continue;
              }
          `:c=`
            for (int j = 0; j < ${h}; j++) {
              x[${p} - 2] = indices[${p} - 2] * ${g} - ${_} + j;
            `,f=`
          }
        `}return`
        float process(int indices[${p}]) {
          int x[${p}];
          copyVec(indices, x);

          float value = ${u};
          int pad = 0;
          ${c}
          ${s}
          ${f}
          ${i}
          return value;
        }
      `}else{let l=we.size(t.kernelShape),d=we.computeStrides(t.kernelShape),o=d.length,r=t.pads.length,a=Uv(o),s=lo(e,"inputDims"),c=lo(t.pads,"pads"),f=lo(d,"kernelStrides"),h=lo(t.strides,"strides"),g=t.pads.reduce((w,b)=>w+b),_="";return g?_=`
            if (x[j] >= inputDims[j] || x[j] < 0) {
              pad++;
              isPad = true;
              break;
            }
          }
          if (!isPad) {
            ${n}
          }`:_=`
          }
          ${n}
        `,`
        ${a}
        float process(int indices[${p}]) {
          int x[${p}];
          copyVec(indices, x);
          int offset[${o}];
          int pads[${r}];
          int inputDims[${p}];
          int kernelStrides[${o}];
          int strides[${o}];
          ${c}
          ${s}
          ${h}
          ${f}

          float value = ${u};
          int pad = 0;
          bool isPad = false;
          for (int i = 0; i < ${l}; i++) {
            offsetToIndices(i, kernelStrides, offset);
            isPad = false;
            for (int j = ${p} - ${o}; j < ${p}; j++) {
              x[j] = indices[j] * strides[j - ${p} + ${o}]
                + offset[j - ${p} + ${o}] - pads[j - 2];
              ${_}
          }
          ${i}

          return value;
        }
      `}},lo=(e,t)=>{let n="";for(let i=0;i<e.length;i++)n+=`
      ${t}[${i}] = ${e[i]};
    `;return n},Uv=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),FA=X(()=>{"use strict";ct(),Ya(),Re(),ke(),Vr=(e,t,n,i,u)=>{qv(t);let p={name:i,inputNames:["A"],inputTypes:[0]};return[e.run({...p,cacheHint:n.cacheKey,get:()=>Vv(e,t,n,i,u,p)},t)]},Kr=e=>{let t=e.attributes.getInts("axes",[]),n=e.attributes.getInt("keepdims",1)===1;return Ke({axes:t,keepDims:n})},Vv=(e,t,n,i,u,p)=>{let l=[],d=t[0].dims.length||1,o=[],r=we.normalizeAxes(n.axes,t[0].dims.length),a=u(t,r),s=a[1];for(let f=0;f<t[0].dims.length;f++)r.indexOf(f)>=0||r.length===0?(n.keepDims&&l.push(1),s=`
          for(int j${f} = 0; j${f} < ${t[0].dims[f]}; j${f}++) {
            inputIdx[${f}] = j${f};
            ${s}
          }`):(o.push(`inputIdx[${f}] = outputIdx[${l.length}];`),l.push(t[0].dims[f]));let c=`
      float process(int outputIdx[${l.length||1}]) {
        float value;                 // final result
        int inputIdx[${d}];      // addressing input data
        ${o.join(`
`)}
        ${a[0]}       // init ops for reduce max/min
        ${s}
        ${a[2]}       // final computation for reduce mean
        return value;
      }`;return{...p,output:{dims:l,type:t[0].type,textureType:0},shaderSource:c}},qv=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if(ko.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},I$=(e,t,n)=>Vr(e,t,n,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),S$=(e,t,n)=>Vr(e,t,n,"ReduceMean",(i,u)=>{let p=1;for(let l=0;l<i[0].dims.length;l++)(u.indexOf(l)>=0||u.length===0)&&(p*=i[0].dims[l]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${p}.;`]}),O$=(e,t,n)=>Vr(e,t,n,"ReduceMax",(i,u)=>{let p=[];for(let l=0;l<i[0].dims.length;l++)(u.indexOf(l)>=0||u.length===0)&&p.push(`inputIdx[${l}] = 0;`);return[`${p.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),E$=(e,t,n)=>Vr(e,t,n,"ReduceMin",(i,u)=>{let p=[];for(let l=0;l<i[0].dims.length;l++)(u.indexOf(l)>=0||u.length===0)&&p.push(`inputIdx[${l}] = 0;`);return[`${p.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),A$=(e,t,n)=>Vr(e,t,n,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),k$=(e,t,n)=>Vr(e,t,n,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),P$=(e,t,n)=>Vr(e,t,n,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),jA=X(()=>{"use strict";Re(),D$=(e,t)=>{let n=we.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),z$=X(()=>{"use strict";ct(),tt(),ke(),xd={name:"Upsample",inputNames:["X"],inputTypes:[0]},pp=(e,t,n)=>(cp(t,n),[e.run({...xd,cacheHint:n.cacheKey,get:()=>Gv(e,t,n)},t)]),C$=e=>vo(e,7),N$=e=>vo(e,9),vo=(e,t)=>{let n=t>=10,i=e.attributes.getString("mode","nearest");if(i!=="nearest"&&i!=="linear"&&(t<11||i!=="cubic"))throw new Error(`unrecognized mode: ${i}`);let u=[];t<9&&(u=e.attributes.getFloats("scales"),Ga(u,i,n));let p=e.attributes.getFloat("extrapolation_value",0),l=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(l)===-1)throw new Error(`coordinate_transform_mode '${l}' is not supported`);let d=l==="tf_crop_and_resize",o=d,r=i==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(r)===-1)throw new Error(`nearest_mode '${r}' is not supported`);let a=e.attributes.getFloat("cubic_coeff_a",-.75),s=e.attributes.getInt("exclude_outside",0)!==0;if(s&&i!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let c=t<11?!0:i==="nearest"&&l==="asymmetric"&&r==="floor",f=0,h=0,g=0;return t>10?e.inputs.length>2?(f=1,h=2,g=3):(h=1,g=2):t===9&&(h=1),Ke({opset:t,isResize:n,mode:i,scales:u,extrapolationValue:p,coordinateTransformMode:l,useExtrapolation:o,needRoiInput:d,nearestMode:r,cubicCoefficientA:a,excludeOutside:s,useNearest2xOptimization:c,roiInputIdx:f,scalesInputIdx:h,sizesInputIdx:g})},Gv=(e,t,n)=>{let i=Ie(e.session.backend.glContext.version),[u,p]=e.calculateTextureWidthAndHeight(t[0].dims,0),l=t[0].dims.map((g,_)=>Math.floor(g*n.scales[_])),[d,o]=e.calculateTextureWidthAndHeight(l,0),r=l.length,a=new Array(r),s=new Array(r),c=`
      int output_pitches[${r}];
      int input_pitches[${r}];
      `;for(let g=r-1;g>=0;g--)a[g]=g===r-1?1:a[g+1]*l[g+1],s[g]=g===r-1?1:s[g+1]*t[0].dims[g+1],c+=`
        output_pitches[${g}] = ${a[g]};
        input_pitches[${g}] = ${s[g]};
        `;let f=`
      float getInputFloat(int index) {
        vec2 coords = offsetToCoords(index, ${u}, ${p});
        float value = getColorAsFloat(${i.texture2D}(X, coords));
        return value;
      }
      `,h=n.mode==="nearest"?`
    ${f}
    float process(int indices[${r}]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${d}, ${o});

      ${c}

      int d, m;
      for (int dim = 0; dim < ${r}; ++dim) {
        d = output_index / output_pitches[dim];
        m = output_index - d * output_pitches[dim];
        output_index = m;

        if (scales[dim] != 1 && d > 0) {
          int d2 = d / scales[dim];
          m = d - d2 * scales[dim];
          d = d2;
        }
        input_index += input_pitches[dim] * d;
      }

      return getInputFloat(input_index);
    }`:r===4?`
    ${f}
    float process(int indices[4]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${d}, ${o});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1, index_of_dim2, index_of_dim3;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m / output_pitches[1];
      m = m - index_of_dim1 * output_pitches[1];
      index_of_dim2 = m / output_pitches[2];
      m = m - index_of_dim2 * output_pitches[2];
      index_of_dim3 = m;

      int index_of_input_dim2, index_of_input_dim3, x_offset, y_offset;
      index_of_input_dim2 = index_of_dim2 / scales[2];
      y_offset = index_of_dim2 - index_of_input_dim2 * scales[2];
      index_of_input_dim3 = index_of_dim3 / scales[3];
      x_offset = index_of_dim3 - index_of_input_dim3 * scales[3];

      input_index = index_of_dim0 * input_pitches[0] +
            index_of_dim1 * input_pitches[1] +
            index_of_input_dim2 * input_pitches[2] +
            index_of_input_dim3;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim2 = false;
      if (index_of_input_dim2 == (${t[0].dims[2]} - 1)) {
        // It's the end in dimension 2
        x01 = x00;
        end_of_dim2 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[2]);
      }

      if (index_of_input_dim3 == (input_pitches[2] - 1)) {
        // It's the end in dimension 3
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim2 ? x10 : getInputFloat(input_index + input_pitches[2] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[2]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[2]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[3]);
    }`:`
    ${f}
    float process(int indices[2]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${d}, ${o});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m;

      int index_of_input_dim0, index_of_input_dim1, x_offset, y_offset;
      index_of_input_dim0 = index_of_dim0 / scales[0];
      y_offset = index_of_dim0 - index_of_input_dim0 * scales[0];
      index_of_input_dim1 = index_of_dim1 / scales[1];
      x_offset = index_of_dim1 - index_of_input_dim1 * scales[1];

      input_index = index_of_input_dim0 * input_pitches[0] + index_of_input_dim1;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim0 = false;
      if (index_of_input_dim0 == (${t[0].dims[0]} - 1)) {
        // It's the end in dimension 0
        x01 = x00;
        end_of_dim0 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[0]);
      }

      if (index_of_input_dim1 == (input_pitches[0] - 1)) {
        // It's the end in dimension 1
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim0 ? x10 : getInputFloat(input_index + input_pitches[0] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[0]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[0]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[1]);
    }`;return{...xd,output:{dims:l,type:t[0].type,textureType:0},shaderSource:h,variables:[{name:"scales",type:"int",arrayLength:n.scales.length,data:n.scales.map(g=>Math.ceil(g))}]}},cp=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},Ga=(e,t,n)=>{if(n){for(let i of e)if(i<=0)throw new Error("Scale value should be greater than 0.")}else for(let i of e)if(i<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?"Resize":"Upsample"} opeartor.`)}}),LA=X(()=>{"use strict";tt(),ke(),kr(),yi(),z$(),Ba={name:"Resize",inputNames:["A"],inputTypes:[2]},fp=(e,t,n)=>(cp(t,n),[e.run({...Ba,cacheHint:n.cacheKey,get:()=>Wv(e,t,n)},t)]),R$=e=>vo(e,10),B$=e=>vo(e,11),Wv=(e,t,n)=>{let i=Ie(e.session.backend.glContext.version),[u,p]=Hv(t,n);if(u.every(b=>b===1)&&n.coordinateTransformMode!=="tf_crop_and_resize")return{...Ba,output:{dims:p,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${i.texture2D}(X, TexCoords);
                    ${i.output} = v;
                }`};let l=p.length;if(l<2)throw new Error(`output dimension should be at least 2, but got ${l}`);let d=p[l-2],o=p[l-1],r=t[0].dims;if(l!==r.length)throw new Error(`output dimension should match input ${r.length}, but got ${l}`);let a=r[l-2],s=r[l-1],c=u[l-2],f=u[l-1],h="";if(n.mode!=="linear")throw new Error(`resize (packed) does not support mode: '${n.mode}'`);switch(n.coordinateTransformMode){case"asymmetric":h=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return vec4(coords) / scaleWHWH;
                    }
                `;break;case"half_pixel":h=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return (vec4(coords) + 0.5) / scaleWHWH - 0.5;
                    }
                `;break;case"pytorch_half_pixel":h=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 fcoords = vec4(coords);
                        return vec4(
                            ${o}.0 > 1.0 ? (fcoords.x + 0.5) / scaleWHWH.x - 0.5 : 0.0,
                            ${d}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${o}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${d}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case"align_corners":h=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${o}.0 - 1.0, ${d}.0 - 1.0, ${o}.0 - 1.0,
                            ${d}.0 - 1.0);
                        vec4 original = vec4(${s}.0 - 1.0, ${a}.0 - 1.0, ${s}.0 - 1.0,
                            ${a}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let g=Xr(l),_=Eo(),w=`
            const vec2 inputWH = vec2(${a}.0, ${s}.0);
            const vec4 scaleWHWH = vec4(float(${c}), float(${f}), float(${c}), float(${f}));
            ${_}
            ${h}
            float getAValue(int x10, int r, int c, int d) {
                return getChannel(getA(x10, r, c, d), vec2(c, d));
            }
            void main() {
                ${g} rc = getOutputCoords();

                int batch = rc[0];
                int depth = rc[1];

                // retrieve the 4 coordinates that is used in the 4 packed output values.
                ivec4 coords = ivec4(rc.wz, rc.w + 1, rc.z + 1);

                // calculate the source index in fraction
                vec4 sourceFrac = getSourceFracIndex(coords);

                // get the lower and upper bound of the 4 values that will be packed into one texel.
                ivec4 x00 = ivec4(max(sourceFrac.xy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xy)));
                ivec4 x01 = ivec4(max(sourceFrac.xw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xw)));
                ivec4 x10 = ivec4(max(sourceFrac.zy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zy)));
                ivec4 x11 = ivec4(max(sourceFrac.zw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zw)));

                bool hasNextRow = rc.w < ${d-1};
                bool hasNextCol = rc.z < ${o-1};

                // pack x00, x01, x10, x11's top-left corner into one vec4 structure
                vec4 topLeft = vec4(
                    getAValue(batch, depth, x00.x, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.y) : 0.0);

                // pack x00, x01, x10, x11's top-right corner into one vec4 structure
                vec4 topRight = vec4(
                    getAValue(batch, depth, x00.x, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.w) : 0.0);

                // pack x00, x01, x10, x11's bottom-left corner into one vec4 structure
                vec4 bottomLeft = vec4(
                    getAValue(batch, depth, x00.z, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.y) : 0.0);

                // pack x00, x01, x10, x11's bottom-right corner into one vec4 structure
                vec4 bottomRight = vec4(
                    getAValue(batch, depth, x00.z, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.w) : 0.0);

                // calculate the interpolation fraction on u and v direction
                vec4 frac = vec4(sourceFrac) - floor(sourceFrac);
                vec4 clampFrac = clamp(frac, vec4(0.0), vec4(1.0));

                vec4 top = mix(topLeft, topRight, clampFrac.ywyw);
                vec4 bottom = mix(bottomLeft, bottomRight, clampFrac.ywyw);
                vec4 newValue = mix(top, bottom, clampFrac.xxzz);

                ${i.output} = vec4(newValue);
            }
        `;return{...Ba,output:{dims:p,type:t[0].type,textureType:2},hasMain:!0,shaderSource:w}},Hv=(e,t)=>{let n=e[0].dims,i=t.scales,u;if(i.length===0){let l=e[t.scalesInputIdx];if(l&&l.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");i=Kv(l,t.mode,t.isResize)}else{let d=e[t.sizesInputIdx];if(!d||d.size===0)throw new Error("Either scales or sizes MUST be provided as input.");u=Array.from(d.integerData),i=Xv(u,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let p=u||n.map((l,d)=>Math.floor(l*i[d]));return[i,p]},Kv=(e,t,n)=>{let i=Array.from(e.floatData);return Ga(i,t,n),i},Xv=(e,t,n,i)=>{let u=t.length,p=new Array(u);for(let l=0,d=u;l<d;l++)if(t[l]===0){if(e[l]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");p[l]=1}else p[l]=e[l]/t[l];return Ga(p,n,i),p}}),UA=X(()=>{"use strict";bi(),M$=(e,t)=>(Zv(t),[new Dt([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),Zv=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),VA=X(()=>{"use strict";ct(),Ya(),Re(),ke(),Ma={name:"Slice",inputNames:["A"],inputTypes:[0]},F$=(e,t,n)=>(Jv(t),[e.run({...Ma,cacheHint:n.cacheKey,get:()=>$d(e,t[0],n)},t)]),j$=e=>{let t=e.attributes.getInts("starts"),n=e.attributes.getInts("ends"),i=e.attributes.getInts("axes",[]);return Ke({starts:t,ends:n,axes:i})},$d=(e,t,n)=>{let i=n.axes.length===0?t.dims.slice(0).map((a,s)=>s):n.axes,u=we.normalizeAxes(i,t.dims.length),p=n.starts.map((a,s)=>a>t.dims[u[s]]-1?t.dims[u[s]]:we.normalizeAxis(a,t.dims[u[s]])),l=n.ends.map((a,s)=>a>t.dims[u[s]]-1?t.dims[u[s]]:we.normalizeAxis(a,t.dims[u[s]])),d=t.dims.slice(),o=[];for(let a=0;a<u.length;a++)d[u[a]]=l[a]-p[a],p[a]>0&&o.push(`outputIdx[${u[a]}] += ${p[a]};`);let r=`
      float process(int outputIdx[${d.length}]) {
        ${o.join(`
      `)}
        return _A(outputIdx);
      }`;return{...Ma,output:{dims:d,type:t.type,textureType:0},shaderSource:r}},Jv=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if(ko.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},L$=(e,t)=>{Yv(t);let n=Qv(e,t);return[e.run({...Ma,cacheHint:n.cacheKey,get:()=>$d(e,t[0],n)},[t[0]])]},Qv=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(l=>l!==1))throw new Error("currently non-1 steps is not supported for Slice");let n=Array.from(t[1].integerData),i=Array.from(t[2].integerData),u=t.length>=4?Array.from(t[3].integerData):[],p=`${u};${n};${i}`;return{starts:n,ends:i,axes:u,cacheKey:p}},Yv=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),qA=X(()=>{"use strict";ct(),Re(),tt(),ke(),kp(),Td={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},Id={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},Sd={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},U$=(e,t,n)=>{Ed(t);let i=t[0].dims.slice(),u=we.normalizeAxis(n.axis,i.length),p=we.sizeToDimension(i,u),l=we.sizeFromDimension(i,u);return Od(e,t,n,p,l)},V$=e=>Ke({axis:e.attributes.getInt("axis",1)}),q$=e=>Ke({axis:e.attributes.getInt("axis",-1)}),G$=(e,t,n)=>{Ed(t);let i=t[0].dims.slice(),u=we.normalizeAxis(n.axis,i.length),p=i.length,l=u!==p-1,d=[],o=[],r=[],a;l&&(o=Array.from({length:p}).map((h,g)=>g),o[u]=p-1,o[p-1]=u,o.map(h=>d.push(i[h])),a=Ke({perm:o}),r=So(e,t,a));let s=l?we.sizeToDimension(d,p-1):we.sizeToDimension(i,p-1),c=l?we.sizeFromDimension(d,p-1):we.sizeFromDimension(i,p-1),f=Od(e,l?r:t,n,s,c);return l?So(e,f,a):f},Od=(e,t,n,i,u)=>{let p=e1(e,t[0],i,u,[i]),l=e.run({...Td,cacheHint:n.cacheKey,get:()=>p},t),d=t1(e,t[0],i,u,p.output.dims,[i]),o=e.run({...Id,cacheHint:n.cacheKey,get:()=>d},[t[0],l]),r=r1(e,t[0],i,u,p.output.dims,d.output.dims);return[e.run({...Sd,cacheHint:n.cacheKey,get:()=>r},[t[0],l,o])]},e1=(e,t,n,i,u)=>{let[p,l]=e.calculateTextureWidthAndHeight(t.dims,0),d=u.length;if(n<1||i<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==n)throw new Error("Shape of the output should be equal to logical row count");let o=Ie(e.session.backend.glContext.version),r=`
      float process(int[${d}] indices) {
        int logical_row_start_offset = indices[0] * ${i};

        float max = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset, ${p},
        ${l} )));
        for(int i=1; i<${i}; ++i)
        {
          float current = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${p}, ${l})));
          if(current > max)
          max = current;
        }

        return max;
      }`;return{...Td,output:{dims:u,type:t.type,textureType:0},shaderSource:r}},t1=(e,t,n,i,u,p)=>{let[l,d]=e.calculateTextureWidthAndHeight(t.dims,0),o=p.length;if(n<1||i<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(p.length!==1)throw new Error("Dimensionality of the output should be 1");if(p[0]!==n)throw new Error("Shape of the output should be equal to logical row count");if(u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=Ie(e.session.backend.glContext.version),a=`
      float process(int[${o}] indices) {
        int logical_row_start_offset = indices[0] * ${i};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${i}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${r.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${l}, ${d}))) - max);
        }

        return norm_factor;
      }`;return{...Id,output:{dims:p,type:t.type,textureType:0},shaderSource:a}},r1=(e,t,n,i,u,p)=>{let[l,d]=e.calculateTextureWidthAndHeight(t.dims,0),o=t.dims.length;if(n<1||i<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1||p.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n||p[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=`
      float process(int[${o}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${l}, ${d});

      //determine the logical row for this index
      int logical_row_index[1];
      logical_row_index[0] = offset / ${i};

      float norm_factor = _Norm(logical_row_index);

      // avoid possible division by 0
      // if norm_facor is 0, all elements are zero
      // if so, return 0
      if(norm_factor == 0.0)
        return 0.0;

      return exp(_A(indices) - _Max(logical_row_index)) / norm_factor;
    }`;return{...Sd,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:r}},Ed=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),GA=X(()=>{"use strict";ct(),Re(),ke(),Ad={name:"Split",inputNames:["A"],inputTypes:[0]},W$=(e,t,n)=>{o1(t);let i=we.normalizeAxis(n.axis,t[0].dims.length),u=n1(e,t,i,n),p=[];for(let l=0;l<u;++l)p.push(e.run({...Ad,cacheHint:`${n.cacheKey};${l}`,get:()=>i1(e,t[0],n,i,l)},t));return p},H$=e=>{let t=e.attributes.getInt("axis",0),n=e.attributes.getInts("split",[]),i=e.outputs.length;return Ke({axis:t,split:n,numOutputs:i})},n1=(e,t,n,i)=>{let[,u]=Jd.splitShape(t[0].dims,n,i.split,i.numOutputs);return u.length},i1=(e,t,n,i,u)=>{let[p,l]=Jd.splitShape(t.dims,i,n.split,n.numOutputs),d=l[u],o=p[u],r=`
      float process(int indices[${o.length}]) {
        indices[${i}] += ${d};
        return _A(indices);
      }
    `;return{...Ad,cacheHint:`${n.cacheKey}:${u}`,output:{dims:o,type:t.type,textureType:0},shaderSource:r}},o1=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),WA=X(()=>{"use strict";Re(),hp=(e,t,n)=>{a1(t);let i=we.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],i)]},K$=(e,t)=>(s1(t),hp(e,[t[0]],Array.from(t[1].integerData))),X$=e=>e.attributes.getInts("axes"),a1=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},s1=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),HA=X(()=>{"use strict";tt(),ke(),Z$=(e,t)=>{l1(t);let n={name:"Sum",inputNames:t.map((i,u)=>`X${u}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...n,get:()=>u1(e,t,n)},t)]},u1=(e,t,n)=>{let i=Ie(e.session.backend.glContext.version),u=t[0].dims.slice(),p=`
      void main() {
        vec4 result = ${t.map((l,d)=>`${i.texture2D}(X${d},TexCoords)`).join(" + ")};
        ${i.output} = result;
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},hasMain:!0,shaderSource:p}},l1=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw new Error("Input shapes are mismatched.");for(let i=0;i<t;i++)if(e[0].dims[i]!==e[n].dims[i])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let n=1;n<e.length;n++)if(e[0].type!==e[n].type)throw new Error("Input types are not matched.")}}),KA=X(()=>{"use strict";Ya(),ke(),J$=(e,t)=>{p1(t);let n={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...n,get:()=>d1(e,t,n)},t)]},d1=(e,t,n)=>{let i=t[0].dims.slice(),u=new Array(i.length),p=[];for(let o=0;o<i.length;o++)u[o]=i[o]*t[1].numberData[o],p.push(`inputIdx[${o}] = int(mod(float(outputIdx[${o}]), ${i[o]}.));`);let l=u.length,d=`
      float process(int outputIdx[${l}]) {
        int inputIdx[${l}];
        ${p.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},shaderSource:d}},p1=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if(ko.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),XA=X(()=>{"use strict";Re(),mp=(e,t,n)=>{c1(t);let i=we.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],i)]},Q$=(e,t)=>(f1(t),mp(e,[t[0]],Array.from(t[1].integerData))),Y$=e=>e.attributes.getInts("axes"),c1=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},f1=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),ZA=X(()=>{"use strict";BE(),JE(),QE(),eA(),Ap(),OA(),EA(),AA(),kA(),PA(),DA(),CA(),RA(),Op(),BA(),MA(),FA(),jA(),LA(),UA(),VA(),qA(),GA(),WA(),HA(),KA(),kp(),Fx(),XA(),z$(),eT=[["Abs","","6+",gx],["Acos","","7+",bx],["Add","","7+",Z2],["And","","7+",J2],["Asin","","7+",yx],["Atan","","7+",wx],["AveragePool","","7+",y$,w$],["BatchNormalization","","7+",W2,H2],["Cast","","6+",ux,lx],["Ceil","","6+",xx],["Clip","","6-10",ip,_x],["Clip","","11+",vx],["Concat","","4+",px,cx],["Conv","","1+",sp,up],["ConvTranspose","","1+",Qx,Yx],["Cos","","7+",$x],["Div","","7+",Q2],["Dropout","","7+",op],["DepthToSpace","","1+",t$,r$],["Equal","","7+",Y2],["Elu","","6+",Tx,Ix],["Exp","","6+",Sx],["Flatten","","1+",n$,i$],["Floor","","6+",Ox],["FusedConv","com.microsoft","1+",sp,up],["Gather","","1+",o$,a$],["Gemm","","7-10",lp,s$],["Gemm","","11+",lp,u$],["GlobalAveragePool","","1+",_$,v$],["GlobalMaxPool","","1+",T$],["Greater","","7+",ex],["Identity","","1+",op],["ImageScaler","","1+",l$,d$],["InstanceNormalization","","6+",p$,c$],["LeakyRelu","","6+",Ex,Ax],["Less","","7+",tx],["LRN","","1+",f$,h$],["Log","","6+",kx],["MatMul","","1+",qx,Gx],["MaxPool","","1+",x$,$$],["Mul","","7+",rx],["Neg","","6+",Px],["Not","","1+",Dx],["Or","","7+",nx],["Pad","","2-10",dp,m$],["Pad","","11+",g$,b$],["Pow","","7+",ix],["PRelu","","7+",ox],["ReduceLogSum","","1+",k$,Kr],["ReduceMax","","1+",O$,Kr],["ReduceMean","","1+",S$,Kr],["ReduceMin","","1+",E$,Kr],["ReduceProd","","1+",A$,Kr],["ReduceSum","","1-12",I$,Kr],["ReduceSumSquare","","1+",P$,Kr],["Relu","","6+",Cx],["Reshape","","5+",D$],["Resize","","10",fp,R$],["Resize","","11+",fp,B$],["Shape","","1+",M$],["Sigmoid","","6+",Nx],["Sin","","7+",zx],["Slice","","10+",L$],["Slice","","1-9",F$,j$],["Softmax","","1-12",U$,V$],["Softmax","","13+",G$,q$],["Split","","2-12",W$,H$],["Sqrt","","6+",Rx],["Squeeze","","1-12",hp,X$],["Squeeze","","13+",K$],["Sub","","7+",ax],["Sum","","6+",Z$],["Tan","","7+",Bx],["Tanh","","6+",Mx],["Tile","","6+",J$],["Transpose","","1+",So,e$],["Upsample","","7-8",pp,C$],["Upsample","","9",pp,N$],["Unsqueeze","","1-12",mp,Y$],["Unsqueeze","","13+",Q$],["Xor","","7+",sx]]});QA=X(()=>{"use strict";gp=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,tT="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});nT=X(()=>{"use strict";dr(),Re(),rT=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let i=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let l=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((o,r)=>o*r),d=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((o,r)=>o*r);if(l>i||d>i)nt.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[l,d]}let u=e.slice(0);n&&(i=i*2,u=u.map((l,d)=>d>=u.length-2?u[d]%2===0?u[d]:u[d]+1:u[d]),u.length===1&&(u=[2,u[0]])),u.length!==2&&(u=mo(u).newShape);let p=t4(u);return u.length<=1&&p<=i?[1,p]:u.length===2&&u[0]<=i&&u[1]<=i?u:u.length===3&&u[0]*u[1]<=i&&u[2]<=i?[u[0]*u[1],u[2]]:u.length===3&&u[0]<=i&&u[1]*u[2]<=i?[u[0],u[1]*u[2]]:u.length===4&&u[0]*u[1]*u[2]<=i&&u[3]<=i?[u[0]*u[1]*u[2],u[3]]:u.length===4&&u[0]<=i&&u[1]*u[2]*u[3]<=i?[u[0],u[1]*u[2]*u[3]]:n?h1(p/4).map(l=>l*2):h1(p)}}}),r4=X(()=>{"use strict";Re(),Zr(),tt(),nT(),kr(),iT=class extends wi{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new ie(`
      vec2 ${e}(int offset, int width, int height) {
        int t = offset / width;
        int s = offset - t*width;
        vec2 coords = (vec2(s,t) + vec2(0.5,0.5)) / vec2(width, height);
        return coords;
      }
      `)}}coordsToOffset(){let e="coordsToOffset";return{coordsToOffset:new ie(`
      int ${e}(vec2 coords, int width, int height) {
        float s = coords.s * float(width);
        float t = coords.t * float(height);
        int offset = int(t) * width + int(s);
        return offset;
      }
      `)}}getOutputSamplingSnippet(){let e=this.context.outputTextureLayout;return e.isPacked?this.getPackedOutputSamplingSnippet(e):this.getUnpackedOutputSamplingSnippet(e)}getPackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],i={},u="getOutputCoords";switch(t.length){case 0:i[u]=this.getOutputScalarCoords();break;case 1:i[u]=this.getOutputPacked1DCoords(t,n);break;case 2:i[u]=this.getOutputPacked2DCoords(t,n);break;case 3:i[u]=this.getOutputPacked3DCoords(t,n);break;default:i[u]=this.getOutputPackedNDCoords(t,n)}let p=`
      void setOutput(vec4 val) {
        ${Ie(this.context.glContext.version).output} = val;
      }
    `,l="floatTextureSetRGBA";return i[l]=new ie(p),i}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],i={},u="getOutputCoords";switch(t.length){case 0:i[u]=this.getOutputScalarCoords();break;case 1:i[u]=this.getOutputUnpacked1DCoords(t,n);break;case 2:i[u]=this.getOutputUnpacked2DCoords(t,n);break;case 3:i[u]=this.getOutputUnpacked3DCoords(t,n);break;case 4:i[u]=this.getOutputUnpacked4DCoords(t,n);break;case 5:i[u]=this.getOutputUnpacked5DCoords(t,n);break;case 6:i[u]=this.getOutputUnpacked6DCoords(t,n);break;default:throw new Error(`Unsupported output dimensionality: ${t.length}`)}let p=`
        void setOutput(float val) {
          ${Ie(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `,l="floatTextureSetR";return i[l]=new ie(p),i}getOutputScalarCoords(){return new ie(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let n=t,i="";return n[0]===1?(i=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${n[1]}.0);
          }
        `,new ie(i)):n[1]===1?(i=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${n[0]}.0);
          }
        `,new ie(i)):(i=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${n[0]}, ${n[1]}));
          return 2 * (resTexRC.y * ${n[0]} + resTexRC.x);
        }
      `,new ie(i))}getOutputPacked2DCoords(e,t){let n="";if(co.arraysEqual(e,t))return n=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new ie(n);let i=t,u=Math.ceil(e[1]/2);return n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${i[0]}, ${i[1]}));

          int index = resTexRC.y * ${i[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${u}) * 2;
          int c = 2 * (index / ${u});

          return ivec2(r, c);
        }
      `,new ie(n)}getOutputPacked3DCoords(e,t){let n=[t[0],t[1]],i=Math.ceil(e[2]/2),u=i*Math.ceil(e[1]/2),p=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${n[0]}, ${n[1]}));
          int index = resTexRC.y * ${n[0]} + resTexRC.x;

          int b = index / ${u};
          index -= b * ${u};

          // reverse r and c order for packed texture
          int r = imod(index, ${i}) * 2;
          int c = 2 * (index / ${i});

          return ivec3(b, r, c);
        }
      `;return new ie(p)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],i=Math.ceil(e[e.length-1]/2),u=i*Math.ceil(e[e.length-2]/2),p=u,l="",d="b, r, c";for(let r=2;r<e.length-1;r++)p*=e[e.length-r-1],l=`
      int b${r} = index / ${p};
      index -= b${r} * ${p};
    `+l,d=`b${r}, `+d;let o=`
      ivec${e.length} getOutputCoords() {
        ivec2 resTexRC = ivec2(TexCoords.xy *
                              vec2(${n[0]}, ${n[1]}));
        int index = resTexRC.y * ${n[0]} + resTexRC.x;

        ${l}

        int b = index / ${u};
        index -= b * ${u};

        // reverse r and c order for packed texture
        int r = imod(index, ${i}) * 2;
        int c = 2 * (index / ${i});

        return ivec${e.length}(${d});
      }
    `;return new ie(o)}getOutputUnpacked1DCoords(e,t){let n=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          return resTexRC.y * ${t[0]} + resTexRC.x;
        }
      `;return new ie(n)}getOutputUnpacked2DCoords(e,t){let n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          int r = index / ${e[1]};
          int c = index - r * ${e[1]};
          return ivec2(r, c);
        }
      `;return new ie(n)}getOutputUnpacked3DCoords(e,t){let n="",i=e.length,u=null;i<2&&(u=[]),u=new Array(i-1),u[i-2]=e[i-1];for(let d=i-3;d>=0;--d)u[d]=u[d+1]*e[d+1];let p=["r","c","d"],l=u.map((d,o)=>{let r=`int ${p[o]} = index / ${d}`,a=o===u.length-1?`int ${p[o+1]} = index - ${p[o]} * ${d}`:`index -= ${p[o]} * ${d}`;return`${r}; ${a};`}).join("");return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${l}
          return ivec3(r, c, d);
        }
      `,new ie(n)}getOutputUnpacked4DCoords(e,t){let n="",i=e.length,u=null;i<2&&(u=[]),u=new Array(i-1),u[i-2]=e[i-1];for(let d=i-3;d>=0;--d)u[d]=u[d+1]*e[d+1];let p=["r","c","d","d2"],l=u.map((d,o)=>{let r=`int ${p[o]} = index / ${d}`,a=o===u.length-1?`int ${p[o+1]} = index - ${p[o]} * ${d}`:`index -= ${p[o]} * ${d}`;return`${r}; ${a};`}).join("");return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${l}
          return ivec4(r, c, d, d2);
        }
      `,new ie(n)}getOutputUnpacked5DCoords(e,t){let n="",i=e.length,u=null;i<2&&(u=[]),u=new Array(i-1),u[i-2]=e[i-1];for(let d=i-3;d>=0;--d)u[d]=u[d+1]*e[d+1];let p=["r","c","d","d2","d3"],l=u.map((d,o)=>{let r=`int ${p[o]} = index / ${d}`,a=o===u.length-1?`int ${p[o+1]} = index - ${p[o]} * ${d}`:`index -= ${p[o]} * ${d}`;return`${r}; ${a};`}).join("");return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${l}
          return ivec5(r, c, d, d2, d3);
        }
      `,new ie(n)}getOutputUnpacked6DCoords(e,t){let n="",i=e.length,u=null;i<2&&(u=[]),u=new Array(i-1),u[i-2]=e[i-1];for(let d=i-3;d>=0;--d)u[d]=u[d+1]*e[d+1];let p=["r","c","d","d2","d3","d4"],l=u.map((d,o)=>{let r=`int ${p[o]} = index / ${d}`,a=o===u.length-1?`int ${p[o+1]} = index - ${p[o]} * ${d}`:`index -= ${p[o]} * ${d}`;return`${r}; ${a};`}).join("");return n=`
     ivec6 getOutputCoords() {
         ivec2 resTexRC = ivec2(TexCoords.xy *
                               vec2(${t[0]}, ${t[1]}));
         int index = resTexRC.y * ${t[0]} + resTexRC.x;
         ${l}
         return ivec6(r, c, d, d2, d3, d4);
       }
     `,new ie(n)}getCommonUtilFuncs(){let e={},t="uvFromFlat";e[t]=new ie(`
    vec2 uvFromFlat(int texNumR, int texNumC, int index) {
      int texC = index / texNumR;
      int texR = index - texC * texNumR;
      // TODO: swap texR, texC order in following function so row is corresponding to u and column is corresponding to
      //       v.
      return (vec2(texR, texC) + halfCR) / vec2(texNumR, texNumC);
    }
    `),t="packedUVfrom1D",e[t]=new ie(`
      vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
        int texelIndex = index / 2;
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom2D",e[t]=new ie(`
      vec2 packedUVfrom2D(int texNumR, int texNumC, int texelsInLogicalRow, int row, int col) {
        int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom3D",e[t]=new ie(`
      vec2 packedUVfrom3D(int texNumR, int texNumC,
          int texelsInBatch, int texelsInLogicalRow, int b,
          int row, int col) {
        int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = index / texNumC;
        int texC = index - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="sampleTexture";let n=Ie(this.context.glContext.version);return e[t]=new ie(`
        float sampleTexture(sampler2D textureSampler, vec2 uv) {
            return ${n.texture2D}(textureSampler, uv).r;
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,i)=>{let u=this.context.inputTextureLayouts[i],p=ud(n);u.isPacked?e[p]=this.getPackedSamplerFromInput(p,n,u):e[p]=this.getUnpackedSamplerFromInput(p,n,u);let l=xE(n);u.unpackedShape.length<=t.unpackedShape.length&&(u.isPacked?e[l]=this.getPackedSamplerAtOutputCoords(l,u,t,n):e[l]=this.getUnpackedSamplerAtOutputCoords(l,u,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,i){let u=t.unpackedShape,p=n.unpackedShape,l=ud(i),d=u.length,o=p.length,r=wr.getBroadcastDims(u,p),a=Xr(o),s=o-d,c,f=gi();d===0?c="":o<2&&r.length>=1?c="coords = 0;":c=r.map(x=>`coords.${f[x+s]} = 0;`).join(`
`);let h="";o<2&&d>0?h="coords":h=u.map((x,T)=>`coords.${f[T+s]}`).join(", ");let g="return outputValue;",_=we.size(u)===1,w=we.size(p)===1;if(d===1&&!_&&!w)g=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(_&&!w)o===1?g=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:g=`
          return vec4(outputValue.x);
        `;else if(r.length){let x=d-2,T=d-1;r.indexOf(x)>-1&&r.indexOf(T)>-1?g="return vec4(outputValue.x);":r.indexOf(x)>-1?g="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":r.indexOf(T)>-1&&(g="return vec4(outputValue.xx, outputValue.zz);")}let b=`
        int lastDim = coords.${f[o-1]};
        coords.${f[o-1]} = coords.${f[o-2]};
        coords.${f[o-2]} = lastDim;
      `,v=`
      vec4 ${e}() {
        ${a} coords = getOutputCoords();
        ${b}
        ${c}
        vec4 outputValue = ${l}(${h});
        ${g}
      }
    `;return new ie(v,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,n,i){let u=[n.width,n.height],p=[t.width,t.height],l=t.unpackedShape.length,d=n.unpackedShape.length,o=t.unpackedShape,r=n.unpackedShape,a=ud(i);if(l===d&&co.arraysEqual(p,u)){let b=`
          float ${e}() {
            return sampleTexture(${i}, TexCoords);
          }
        `;return new ie(b,["coordinates.sampleTexture"])}let s=Xr(d),c=wr.getBroadcastDims(o,r),f=d-l,h,g=gi();l===0?h="":d<2&&c.length>=1?h="coords = 0;":h=c.map(b=>`coords.${g[b+f]} = 0;`).join(`
`);let _="";d<2&&l>0?_="coords":_=t.unpackedShape.map((b,v)=>`coords.${g[v+f]}`).join(", ");let w=`
        float ${e}() {
          ${s} coords = getOutputCoords();
          ${h}
          return ${a}(${_});
        }
      `;return new ie(w,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let i=n.unpackedShape;switch(i.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw new Error(`Unsupported dimension ${i.length}-D`)}}getPackedSamplerScalar(e,t){let n=Ie(this.context.glContext.version),i=`
          vec4 ${e}() {
            return ${n.texture2D}(${t}, halfCR);
          }
        `;return new ie(i)}getPackedSampler1D(e,t,n){let i=[n.width,n.height],u=[i[1],i[0]],p=Ie(this.context.glContext.version),l=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${u[0]}, ${u[1]}, index);
      return ${p.texture2D}(${t}, uv);
    }`;return new ie(l,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,n){let i=n.unpackedShape,u=[n.width,n.height],p=Ie(this.context.glContext.version),l=u[0],d=u[1];if(u!=null&&co.arraysEqual(i,u)){let s=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${d}.0, ${l}.0);
        return ${p.texture2D}(${t}, uv);
      }`;return new ie(s)}let o=u,r=Math.ceil(i[1]/2),a=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${o[1]}, ${o[0]}, ${r}, row, col);
      return ${p.texture2D}(${t}, uv);
    }`;return new ie(a,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,n){let i=n.unpackedShape,u=[n.width,n.height],p=[u[0],u[1]],l=Ie(this.context.glContext.version);if(i[0]===1){let c=i.slice(1),f=[1,2],h=oo(i,c),g=["b","row","col"],_=JSON.parse(JSON.stringify(n));_.unpackedShape=h;let w=this.getPackedSamplerFromInput(e,t,_),b=`${w.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${ao(g,f)});
      } `;return new ie(b,w.dependencies)}let d=p[0],o=p[1],r=Math.ceil(i[2]/2),a=r*Math.ceil(i[1]/2),s=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${o}, ${d}, ${a}, ${r}, b, row, col);
      return ${l.texture2D}(${t}, uv);}`;return new ie(s,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,n){let i=n.unpackedShape,u=i.length,p=[n.width,n.height],l=Ie(this.context.glContext.version),d=[p[0],p[1]],o=d[1],r=d[0],a=Math.ceil(i[u-1]/2),s=a*Math.ceil(i[u-2]/2),c="int b, int row, int col",f=`b * ${s} + (row / 2) * ${a} + (col / 2)`;for(let g=2;g<u-1;g++)c=`int b${g}, `+c,s*=i[u-g-1],f=`b${g} * ${s} + `+f;let h=`vec4 ${e}(${c}) {
      int index = ${f};
      int texR = index / ${r};
      int texC = index - texR * ${r};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}, ${o});
      return ${l.texture2D}(${t}, uv);
    }`;return new ie(h)}getUnpackedSamplerScalar(e,t,n){let[i,u]=[n.width,n.height];if(i===1&&u===1){let l=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new ie(l,["coordinates.sampleTexture"])}let p=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${i}, ${u});
          vec2 uv = uvFromFlat(${i}, ${u}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new ie(p,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler1D(e,t,n){let i=n.width,u=n.height;if(u===1&&i===1){let l=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new ie(l,["coordinates.sampleTexture"])}if(u===1){let l=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${i}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new ie(l,["coordinates.sampleTexture"])}if(i===1){let l=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${u}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new ie(l,["coordinates.sampleTexture"])}let p=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${i}, ${u}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new ie(p,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,n){let i=n.unpackedShape,u=[n.height,n.width];if(u!=null&&co.arraysEqual(i,u)){let s=u[1],c=u[0],f=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${s}.0, ${c}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new ie(f,["coordinates.sampleTexture"])}let{newShape:p,keptDims:l}=mo(i),d=p;if(d.length<i.length){let s=oo(i,d),c=JSON.parse(JSON.stringify(n));c.unpackedShape=s;let f=["col","row"],h=`
          ${this.getUnpackedSamplerFromInput(e,t,c).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${ao(f,l)});
          }
        `;return new ie(h,["coordinates.sampleTexture"])}let o=u[1],r=u[0];if(r===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${i[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${o}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new ie(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}if(o===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${i[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${r}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new ie(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}let a=`
        float ${e}(int row, int col) {
          int index = col * ${i[1]} + row;
          vec2 uv = uvFromFlat(${o}, ${r}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new ie(a,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,n){let i=n.unpackedShape,u=i[1]*i[2],p=i[2],{newShape:l,keptDims:d}=mo(i),o=l;if(o.length<i.length){let c=oo(i,o),f=["batch","col","row"],h=JSON.parse(JSON.stringify(n));h.unpackedShape=c;let g=this.getUnpackedSamplerFromInput(e,t,h),_=d.reverse(),w=`
          ${g.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${ao(f,_)});
          }
        `;return new ie(w,g.dependencies)}let r=n.width,a=n.height,s=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${u} + col * ${p} + row;
            vec2 uv = uvFromFlat(${r}, ${a}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new ie(s,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,n){let i=n.unpackedShape,u=i[3],p=i[2]*u,l=i[1]*p,d=n.width,o=n.height,r=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${l} + col * ${p} +
              depth2 * ${u} + depth;
          vec2 uv = uvFromFlat(${d}, ${o}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new ie(r,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,n){let i=n.unpackedShape,u=i[4],p=i[3]*u,l=i[2]*p,d=i[1]*l,{newShape:o,keptDims:r}=mo(i);if(o.length<i.length){let f=oo(i,o),h=["row","col","depth","depth2","depth3"],g=JSON.parse(JSON.stringify(n));g.unpackedShape=f;let _=`
          ${this.getUnpackedSamplerFromInput(e,t,g).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${ao(h,r)});
          }
        `;return new ie(_,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let a=n.width,s=n.height,c=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${d} + col * ${l} + depth * ${p} +
          depth3 * ${u} + depth2;
          vec2 uv = uvFromFlat(${a}, ${s}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new ie(c,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,n){let i=n.unpackedShape,u=i[5],p=i[4]*u,l=i[3]*p,d=i[2]*l,o=i[1]*d,{newShape:r,keptDims:a}=mo(i);if(r.length<i.length){let h=oo(i,r),g=["row","col","depth","depth2","depth3","depth4"],_=JSON.parse(JSON.stringify(n));_.unpackedShape=h;let w=`
            ${this.getUnpackedSamplerFromInput(e,t,_).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${ao(g,a)});
            }
          `;return new ie(w,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let s=n.width,c=n.height,f=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${o} + col * ${d} + depth * ${l} +
            depth2 * ${p} + depth3 * ${u} + depth4;
            vec2 uv = uvFromFlat(${s}, ${c}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new ie(f,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,i=e.width,u=e.height,p=[];for(let d=0;d<t-1;++d)p.push(`
        c[${d}] = offset / ${n[d]};`),p.push(`
        offset -= c[${d}] * ${n[d]};`);p.push(`
        c[${t-1}] = offset;`);let l=`
      void toVec(vec2 texCoords, out int c[${t}]) {
        int offset = coordsToOffset(texCoords, ${i}, ${u});
        ${p.join("")}
      }
      void toVec(int offset, out int c[${t}]) {
        ${p.join("")}
      }
    `;return{toVec:new ie(l,["coordinates.coordsToOffset"])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let i=this.context.inputTextureLayouts[n],u=(i.unpackedShape.length>0?i.unpackedShape:i.shape).length,p=`_${t}`;e[p]=new ie(this.getValueFromSingle(t,u,i.width,i.height,!1),[`shapeUtils.indicesToOffset${p}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"]),p=p+"_T",e[p]=new ie(this.getValueFromSingle(t,u,i.width,i.height,!0),[`shapeUtils.indicesToOffset${p}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"])}),e}getValueFromSingle(e,t,n,i,u){let p=`_${e}`;u&&(p=p+"_T");let l=Ie(this.context.glContext.version);return`
        float ${p}(int m[${t}]) {
          int offset = indicesToOffset${p}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${i});
          float value = getColorAsFloat(${l.texture2D}(${e}, coords));
          return value;
        }
        `}getPackedValueFrom(e,t,n,i,u){let p=`_${e}_Pack`;u&&(p=p+"_T");let l=Ie(this.context.glContext.version);return`
        vec4 ${p}(int m[${t}]) {
          int offset = indicesToOffset_${e}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${i});
          return ${l.texture2D}(${e}, coords);
        }
        `}}}),n4=X(()=>{"use strict";Zr(),oT=class bp extends wi{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new ie(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new ie(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=bp.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new ie(`
      highp vec4 encode(highp float f) {
        highp float F = abs(f);
        highp float Sign = step(0.0,-f);
        highp float Exponent = floor(log2(F));
        highp float Mantissa = (exp2(- Exponent) * F);
        Exponent = floor(log2(F) + 127.0) + floor(log2(Mantissa));
        highp vec4 rgba;
        rgba[0] = 128.0 * Sign  + floor(Exponent*exp2(-1.0));
        rgba[1] = 128.0 * mod(Exponent,2.0) + mod(floor(Mantissa*128.0),128.0);
        rgba[2] = floor(mod(floor(Mantissa*exp2(23.0 -8.0)),exp2(8.0)));
        rgba[3] = floor(exp2(23.0)*mod(Mantissa,exp2(-15.0)));
        ${t}
        rgba = rgba / 255.0; // values need to be normalized to [0,1]
        return rgba;
    }
        `)}}decodeUint8(){let t=bp.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new ie(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),n=new Uint32Array(t),i=new Uint8Array(t);if(n[0]=3735928559,i[0]===239)return!0;if(i[0]===222)return!1;throw new Error("unknown endianness")}}}),i4=X(()=>{"use strict";Zr(),tt(),aT=class extends wi{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=Ie(this.context.glContext.version);return{setFragColor:new ie(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new ie(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),o4=X(()=>{"use strict";Zr(),sT=class go extends wi{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((i,u)=>{let p=this.context.inputTextureLayouts[u].unpackedShape;if(p.length<=t){let l=p.length,d=t-l,o=`bcastIndices_${i}`,r="";for(let s=0;s<l;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${d+s}]), ${p[s]}.0) );
          `;let a=`
        void ${o} (int bcastedIndices[${t}], out int realIndices[${l}]) {
          ${r}
        }
        `;n[o]=new ie(a)}}),n}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((i,u)=>{let p=this.context.inputTextureLayouts[u].shape;if(!(p.length<2||p.length>t)){let l=p.length,d=t-l,o=`bcastMatmulIndices_${i}`,r="";for(let s=0;s<l-2;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${d+s}]), ${p[s]}.0) );
          `;let a=`
        void ${o}(int bcastedIndices[${t}], out int realIndices[${l}]) {
          ${r}
          realIndices[${l-1}] = bcastedIndices[${t-1}];
          realIndices[${l-2}] = bcastedIndices[${t-2}];
        }
        `;n[o]=new ie(a)}}),n}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,i)=>{let u=this.context.inputTextureLayouts[i].shape,p=this.context.inputTextureLayouts[i].strides,l=u.length,d=`indicesToOffset_${n}`;t[d]=new ie(go.indexToOffsetSingle(d,l,p)),d=`indicesToOffset_${n}_T`,t[d]=new ie(go.indexToOffsetSingle(d,l,p.slice().reverse()))}),t}static indexToOffsetSingle(t,n,i){let u="";for(let p=n-1;p>=0;--p)u+=`
        offset += indices[${p}] * ${i[p]};
        `;return`
      int ${t}(int indices[${n}]) {
        int offset = 0;
        ${u}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,i)=>{let u=this.context.inputTextureLayouts[i].shape,p=this.context.inputTextureLayouts[i].strides,l=u.length,d=`offsetToIndices_${n}`;t[d]=new ie(go.offsetToIndicesSingle(d,l,p)),d=`offsetToIndices_${n}_T`,t[d]=new ie(go.offsetToIndicesSingle(d,l,p.slice().reverse()))}),t}static offsetToIndicesSingle(t,n,i){let u=[];for(let p=0;p<n-1;++p)u.push(`
      indices[${p}] = offset / ${i[p]};`),u.push(`
        offset -= indices[${p}] * ${i[p]};`);return u.push(`
      indices[${n-1}] = offset;`),`
      void ${t}(int offset, out int indices[${n}]) {
        ${u.join("")}
      }
      `}incrementIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,i)=>{let u=this.context.inputTextureLayouts[i].shape,p=u.length,l=`incrementIndices_${n}`,d="";for(let r=0;r<p;++r)d+=`
        shape[${r}] = ${u[r]};`;let o=`
        void ${l}(int axis, out int indices[${p}]) {
          int shape[${p}];
          ${d};
          for(int i = ${p} -1 ; i >= 0; --i) {
            if(i > axis) continue;
            indices[i] += 1;
            if(indices[i] < shape[i]) {
              break;
            }
            indices[i] = 0;
          }
        }
        `;t[l]=new ie(o)}),t}}}),a4=X(()=>{"use strict";Zr(),uT=class extends wi{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},n={};for(let i in t){let u=`${i}Vec`,p="";for(let d=0;d<e;++d)p+=`
          dest[${d}] ${t[i]} src[${d}];
          `;let l=`
        void ${u}(int src[${e}], out int dest[${e}]) {
          ${p}
        }
        `;n[u]=new ie(l)}return n}copyVec(){let e=this.context.outputTextureLayout.shape.length,t="";for(let i=0;i<e;++i)t+=`
        dest[${i}] = src[${i}];
        `;let n=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new ie(n)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index =${e} + index;
        if (index == 0)
            m[0] = value;
        `;for(let i=1;i<e-1;++i)t+=`
        else if (index == ${i})
            m[${i}] = value;
            `;t+=`
        else
            m[${e-1}] = value;
        `;let n=`
      void setVecItem(out int m[${e}], int index, int value) {
        ${t}
      }
        `;return{setVecItem:new ie(n)}}getVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index = ${e} + index;
        if (index == 0)
            return m[0];
      `;for(let i=1;i<e-1;++i)t+=`
        else if (index == ${i})
            return m[${i}];
      `;t+=`
        else
            return m[${e-1}];
        `;let n=`
      int getVecItem(int m[${e}], int index) {
        ${t}
      }
    `;return{getVecItem:new ie(n)}}}}),s4=X(()=>{"use strict";r4(),n4(),i4(),o4(),a4(),yp={encoding:oT,fragcolor:aT,vec:uT,shapeUtils:sT,coordinates:iT}}),u4=X(()=>{"use strict";Zr(),QA(),s4(),tt(),lT=class{constructor(e,t,n,i){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new K2(e,t,n,i),Object.keys(yp).forEach(p=>{let l=new yp[p](this.context);this.libs[p]=l});let u=this.glslLibRoutineDependencyGraph;for(let p in this.libs){let l=this.libs[p].getFunctions();for(let d in l){let o=p+"."+d,r;u[o]?(r=u[o],r.routineBody=l[d].routineBody):(r=new np(o,l[d].routineBody),u[o]=r);let a=l[d].dependencies;if(a)for(let s=0;s<a.length;++s)if(u[a[s]])r.addDependency(u[a[s]]);else{let c=new np(a[s]);u[a[s]]=c,r.addDependency(c)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${vE(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=JA(t),`${_E(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let n="";for(let i=0;i<t.length;++i)if(t[i].routineBody)n+=t[i].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[i].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let i=n.split(".")[1];e.indexOf(i)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),X2.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let i of e)n.push(`uniform sampler2D ${i};`);if(t)for(let i of t)n.push(`uniform ${i.type} ${i.name}${i.arrayLength?`[${i.arrayLength}]`:""};`);return n.join(`
`)}}}),l4=X(()=>{"use strict";Mn(),dr(),u4(),tt(),dT=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let i=this.glContext.gl,u=e.program;i.useProgram(u);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(p){throw nt.error("ProgramManager",e.programInfo.shaderSource),p}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event("backend","ProgramManager.build",()=>{let i=new lT(this.glContext,e,t,n),u=i.preprocess(),p=this.compile(u);return{programInfo:e,program:p,uniformLocations:this.getUniformLocations(p,i.context.programInfo.inputNames,i.context.programInfo.variables),attribLocations:this.getAttribLocations(p)}})}compile(e){if(!this.vertexShader){nt.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let i=wE(this.glContext.version);this.vertexShader=this.glContext.compileShader(i,this.glContext.gl.VERTEX_SHADER)}at.debug&&nt.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;nt.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let i=this.glContext.gl,u=0;for(let{name:p,type:l,location:d,arrayLength:o}of e){let r=t.find(a=>a.name===p)?.data;if(l!=="sampler2D"&&!r)throw new Error(`variable '${p}' does not have data defined in program info`);switch(l){case"sampler2D":this.bindTexture(n[u],d,u),u++;break;case"float":o?i.uniform1fv(d,r):i.uniform1f(d,r);break;case"int":o?i.uniform1iv(d,r):i.uniform1i(d,r);break;default:throw new Error(`Uniform not implemented: ${l}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,n){let i=[];if(t)for(let u of t)i.push({name:u,type:"sampler2D",location:this.getUniformLocation(e,u)});if(n)for(let u of n)i.push({...u,location:this.getUniformLocation(e,u.name)});return i}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw new Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),d4=X(()=>{"use strict";dr(),qa(),pT=class{constructor(e,t,n,i){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=i,this.pendingRead=new Map,i.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,n,i){let u=this.toEncoderType(e),p=this.glContext.getEncoder(u,t.channels||1,i);if(t.isPacked&&i===1)throw new Error("not implemented");let l=t.width,d=t.height,o,r;if(this.config.reuseTextures){o=`${l}x${d}_${p.format}_${p.internalFormat}_${p.textureType}`,r=this.inUseTextures.get(o),r||(r=[],this.inUseTextures.set(o,r));let s=this.idleTextures.get(o);if(s&&s.length>0){let c=s.pop();return r.push(c),i===1&&this.glContext.updateTexture(c,l,d,p,this.toTextureData(e,n)),c}}nt.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let a=this.glContext.allocateTexture(l,d,p,this.toTextureData(e,n));return this.config.reuseTextures&&(r.push(a),this.textureLookup.set(a,o)),a}readTexture(e,t,n){return n||(n=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let i=e.shape.reduce((p,l)=>p*l)*n,u=this.glContext.readTexture(e.texture,e.width,e.height,i,this.toEncoderType(t),n);return this.toTensorData(t,u)})}async readTextureAsync(e,t,n){let i=e.tensor.dataId;if(n||(n=1),this.pendingRead.has(i)){let u=this.pendingRead.get(i);return new Promise(p=>u?.push(p))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(i,[]);let u=e.shape.reduce((o,r)=>o*r)*n;await this.glContext.createAndWaitForFence();let p=this.glContext.readTexture(e.texture,e.width,e.height,u,this.toEncoderType(t),n),l=this.toTensorData(t,p),d=this.pendingRead.get(i);return this.pendingRead.delete(i),d?.forEach(o=>o(l)),l})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((i,u)=>i*u),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let i=this.inUseTextures.get(n);if(i){let u=i.indexOf(e.texture);if(u!==-1){i.splice(u,1);let p=this.idleTextures.get(n);p||(p=[],this.idleTextures.set(n,p)),p.push(e.texture)}}}(!n||t)&&(nt.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),p4=X(()=>{"use strict";dr(),vO(),RE(),ZA(),l4(),nT(),d4(),cT=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new rT(e.glContext.maxTextureSize),this.programManager=new dT(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new pT(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new G2(this)}onGraphInitialized(e){let t=e.getValues().filter(n=>n.from===-1&&n.tensor).map(n=>n.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){nt.verbose("WebGLSessionHandler","Storing Texture data in cache"),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,n){let i=wO(e,t,eT);return{impl:i.opImpl,context:i.opInit?i.opInit(e,n):e}}}});f4=X(()=>{"use strict";Mn(),qa(),qa(),kr(),wp=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,i){let u=this.gl,p=u.createTexture();u.bindTexture(u.TEXTURE_2D,p),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let l=i?n.encode(i,e*t):null;return u.texImage2D(u.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,l),this.checkError(),p}updateTexture(e,t,n,i,u){let p=this.gl;p.bindTexture(p.TEXTURE_2D,e);let l=i.encode(u,t*n);p.texSubImage2D(p.TEXTURE_2D,0,0,0,t,n,i.format,i.textureType,l),this.checkError()}attachFramebuffer(e,t,n){let i=this.gl;i.bindTexture(i.TEXTURE_2D,e),i.bindFramebuffer(i.FRAMEBUFFER,this.framebuffer),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0),this.checkError(),i.viewport(0,0,t,n),i.scissor(0,0,t,n)}readTexture(e,t,n,i,u,p){let l=this.gl;p||(p=1),this.frameBufferBound||this.attachFramebuffer(e,t,n);let d=this.getEncoder(u,p),o=d.allocate(t*n);return l.bindTexture(l.TEXTURE_2D,e),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0),l.readPixels(0,0,t,n,l.RGBA,d.textureType,o),this.checkError(),d.decode(o,i)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,i=n.createProgram();return n.attachShader(i,e),n.attachShader(i,t),n.linkProgram(i),i}compileShader(e,t){let n=this.gl,i=n.createShader(t);if(!i)throw new Error(`createShader() returned null with type ${t}`);if(n.shaderSource(i,e),n.compileShader(i),n.getShaderParameter(i,n.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${n.getShaderInfoLog(i)}
Shader source:
${e}`);return i}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let i=this.gl;i.activeTexture(i.TEXTURE0+t),this.checkError(),i.bindTexture(i.TEXTURE_2D,e),this.checkError(),i.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(at.debug){let e=this.gl,t=e.getError(),n="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n="INVALID_ENUM";break;case e.INVALID_VALUE:n="INVALID_VALUE";break;case e.INVALID_OPERATION:n="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:n="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:n="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:n="CONTEXT_LOST_WEBGL";break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new U2(this.gl,t);switch(e){case"float":return n===1||this.isRenderFloat32Supported?new tp(this.gl,t):new tp(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new V2(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(i),u}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,i,u,p;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let l=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,l,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),i=e.createShader(e.VERTEX_SHADER),!i||(e.shaderSource(i,"void main(){}"),e.compileShader(i),u=e.createShader(e.FRAGMENT_SHADER),!u)||(e.shaderSource(u,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(u),p=e.createProgram(),!p)?!1:(e.attachShader(p,i),e.attachShader(p,u),e.linkProgram(p),e.useProgram(p),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),p&&e.deleteProgram(p),i&&e.deleteShader(i),u&&e.deleteShader(u),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let i=this.gl,u=this.disjointTimerQueryWebgl2Extension;t=i.getQueryParameter(e,i.QUERY_RESULT_AVAILABLE),n=i.getParameter(u.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await c_(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,i=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),i===null?t=()=>!0:t=()=>{let u=n.clientWaitSync(i,0,0);return u===n.ALREADY_SIGNALED||u===n.CONDITION_SATISFIED},{query:i,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=c4(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await c_(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});g4=X(()=>{"use strict";dr(),f4(),Cn={}}),b4=X(()=>{"use strict";Mn(),dr(),p4(),g4(),hT=class{get contextId(){return at.webgl.contextId}set contextId(e){at.webgl.contextId=e}get matmulMaxBatchSize(){return at.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){at.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return at.webgl.textureCacheMode}set textureCacheMode(e){at.webgl.textureCacheMode=e}get pack(){return at.webgl.pack}set pack(e){at.webgl.pack=e}get async(){return at.webgl.async}set async(e){at.webgl.async=e}initialize(){try{return this.glContext=fT(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),nt.setWithEnv(at),at.webgl.context||Object.defineProperty(at.webgl,"context",{value:this.glContext.gl}),nt.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return nt.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new cT(this,e)}dispose(){this.glContext.dispose()}}});_4=X(()=>{"use strict";b4(),Dp=new Map,gT={webgl:new hT}}),v4=X(()=>{"use strict";dr(),g1=class{constructor(e,t){this.op=e,this.node=t}},bT=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((n,i)=>new g1(n,t[i])),this.reset(),this._starter=[],this._ops.forEach((n,i)=>{let u=!0;for(let p of n.node.inputs)if(!this._values[p]&&this.graph.getInputIndices().indexOf(p)===-1){u=!1;break}u&&this._starter.push(i)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let n=e.createInferenceHandler(),i=this.graph.getInputIndices();if(t.length!==i.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${i.length}`);t.forEach((r,a)=>{let s=i[a];this._values[s]=r});let u=this._starter.slice(0),p=this.graph.getValues(),l=this.graph.getNodes(),d=0;for(;d<u.length;){let r=u[d++],a=this._ops[r],s=a.node.inputs.map(g=>this._values[g]);if(s.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${a.node}`);let c=s;nt.verbose("ExecPlan",`Running op:${a.node.name} (${c.map((g,_)=>`'${a.node.inputs[_]}': ${g.type}[${g.dims.join(",")}]`).join(", ")})`);let f=await this.profiler.event("node",a.node.name,async()=>a.op.impl(n,c,a.op.context));if(f.length!==a.node.outputs.length)throw new Error("the size of output does not match model definition.");f.forEach((g,_)=>{let w=a.node.outputs[_];if(this._values[w])throw new Error(`output [${w}] already has value: op:${a.node.name}`);this._values[w]=g});let h=new Set;f.forEach((g,_)=>{let w=a.node.outputs[_];for(let b of p[w].to){let v=l[b],x=!0;for(let T of v.inputs)if(!this._values[T]){x=!1;break}x&&h.add(b)}}),u.push(...h)}let o=[];for(let r=0;r<this.graph.getOutputIndices().length;r++){let a=this.graph.getOutputIndices()[r],s=this._values[a];if(s===void 0)throw new Error(`required output [${a}] does not have value`);a===0?await s.getData():s.data,o.push(s)}return nt.verbose("ExecPlan","disposing of inferenceHandler"),n.dispose(),o})}}}),x4=X(()=>{"use strict";Ja(),xe=ye(Oo()),bi(),Re(),_p=class bo{constructor(t){if(this._attributes=new Map,t!=null){for(let n of t)n instanceof xe.onnx.AttributeProto?this._attributes.set(n.name,[bo.getValue(n),bo.getType(n)]):n instanceof Xd.Attribute&&this._attributes.set(n.name(),[bo.getValue(n),bo.getType(n)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,n,i){this._attributes.set(t,[i,n])}delete(t){this._attributes.delete(t)}getFloat(t,n){return this.get(t,"float",n)}getInt(t,n){return this.get(t,"int",n)}getString(t,n){return this.get(t,"string",n)}getTensor(t,n){return this.get(t,"tensor",n)}getFloats(t,n){return this.get(t,"floats",n)}getInts(t,n){return this.get(t,"ints",n)}getStrings(t,n){return this.get(t,"strings",n)}getTensors(t,n){return this.get(t,"tensors",n)}get(t,n,i){let u=this._attributes.get(t);if(u===void 0){if(i!==void 0)return i;throw new Error(`required attribute not found: ${t}`)}if(u[1]!==n)throw new Error(`type mismatch: expected ${n} but got ${u[1]}`);return u[0]}static getType(t){let n=t instanceof xe.onnx.AttributeProto?t.type:t.type();switch(n){case xe.onnx.AttributeProto.AttributeType.FLOAT:return"float";case xe.onnx.AttributeProto.AttributeType.INT:return"int";case xe.onnx.AttributeProto.AttributeType.STRING:return"string";case xe.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case xe.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case xe.onnx.AttributeProto.AttributeType.INTS:return"ints";case xe.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case xe.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${xe.onnx.AttributeProto.AttributeType[n]}`)}}static getValue(t){let n=t instanceof xe.onnx.AttributeProto?t.type:t.type();if(n===xe.onnx.AttributeProto.AttributeType.GRAPH||n===xe.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let i=this.getValueNoCheck(t);if(n===xe.onnx.AttributeProto.AttributeType.INT&&yr.isLong(i))return yr.longToNumber(i);if(n===xe.onnx.AttributeProto.AttributeType.INTS){let u=i,p=new Array(u.length);for(let l=0;l<u.length;l++){let d=u[l];p[l]=yr.longToNumber(d)}return p}if(n===xe.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof xe.onnx.AttributeProto?Dt.fromProto(i):Dt.fromOrtTensor(i);if(n===xe.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof xe.onnx.AttributeProto)return i.map(u=>Dt.fromProto(u));if(t instanceof Xd.Attribute)return i.map(u=>Dt.fromOrtTensor(u))}return n===xe.onnx.AttributeProto.AttributeType.STRING&&t instanceof xe.onnx.AttributeProto?Zd(i):n===xe.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof xe.onnx.AttributeProto?i.map(Zd):i}static getValueNoCheck(t){return t instanceof xe.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case xe.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case xe.onnx.AttributeProto.AttributeType.INT:return t.i;case xe.onnx.AttributeProto.AttributeType.STRING:return t.s;case xe.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case xe.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case xe.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case xe.onnx.AttributeProto.AttributeType.INTS:return t.ints;case xe.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case xe.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case xe.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${xe.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case lr.AttributeType.FLOAT:return t.f();case lr.AttributeType.INT:return t.i();case lr.AttributeType.STRING:return t.s();case lr.AttributeType.TENSOR:return t.t();case lr.AttributeType.GRAPH:return t.g();case lr.AttributeType.FLOATS:return t.floatsArray();case lr.AttributeType.INTS:{let n=[];for(let i=0;i<t.intsLength();i++)n.push(t.ints(i));return n}case lr.AttributeType.STRINGS:{let n=[];for(let i=0;i<t.stringsLength();i++)n.push(t.strings(i));return n}case lr.AttributeType.TENSORS:{let n=[];for(let i=0;i<t.tensorsLength();i++)n.push(t.tensors(i));return n}default:throw new Error(`unsupported attribute type: ${lr.AttributeType[t.type()]}`)}}}}),$4=X(()=>{"use strict";x4(),Ja(),kd=ye(Oo()),bi(),Re(),vp={from:(e,t)=>new b1(e,t)},Er=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=kt.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},Pd=class{constructor(e,t){e instanceof kd.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new _p(e.attribute)):e instanceof A2.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new _p(kt.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},b1=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof kd.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof O2.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map;if(!e.input)throw new Error("missing information in graph: input");let i=[];for(let u of e.input){if(t.has(u.name))throw new Error(`duplicated input name: ${u.name}`);let p=this._allData.push(new Er(u))-1;t.set(u.name,p),i.push(u.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let u of e.initializer){let p=t.get(u.name);if(p===void 0){let l=new Er;l.type={shape:{dims:kt.tensorDimsFromProto(u.dims)},tensorType:kt.tensorDataTypeFromProto(u.dataType)},p=this._allData.push(l)-1,t.set(u.name,p)}this._allData[p]._from=-1,this._allData[p].tensor=Dt.fromProto(u)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(i[u]));if(!e.output)throw new Error("missing information in graph: output");for(let u of e.output){if(t.has(u.name))throw new Error(`duplicated output name: ${u.name}`);let p=this._allData.push(new Er(u))-1;t.set(u.name,p),this._allOutputIndices.push(p),this._allOutputNames.push(u.name)}if(!e.node)throw new Error("missing information in graph: node");for(let u of e.node){if(!u.name)for(let l=0;;l++){let d=`unnamed_${u.opType}_${l}`;if(!n.has(d)){u.name=d;break}}if(n.has(u.name))throw new Error(`duplicated node name: ${u.name}`);let p=this._nodes.push(new Pd(u))-1;n.set(u.name,p)}for(let u=0;u<this._nodes.length;u++){let p=this._nodes[u],l=e.node[u];if(!l.output)throw new Error(`missing output for node: ${l.name}`);for(let d of l.output){let o=t.get(d);if(typeof o>"u"&&(o=this._allData.push(new Er)-1,t.set(d,o)),p.outputs.push(o),this._allData[o]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${o}`);if(this._allData[o]._from=u,l.opType==="Constant"){if(!l.attribute||l.attribute.length!==1||!l.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!l.output||l.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");p.outputs.pop(),p.executeNode=!1,this._allData[o]._from=-1,this._allData[o].tensor=Dt.fromProto(l.attribute[0].t)}}}for(let u=0;u<this._nodes.length;u++){let p=this._nodes[u],l=e.node[u];if(!l.input)throw new Error(`missing input for node: ${l.name}`);for(let d of l.input){let o=t.get(d);if(typeof o>"u"){if(d===""&&(l.input.length===3||l.input.length===4)&&l.opType==="Resize")continue;throw new Error(`unrecognized input '${d}' for node: ${l.name}`)}p.inputs.push(o),this._allData[o]._to.push(u)}}return!0}buildGraphFromOrtFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map,i=[];for(let u=0;u<e.inputsLength();u++){let p=e.inputs(u);if(t.has(p))throw new Error(`duplicated input name: ${p}`);for(let l=0;l<e.nodeArgsLength();l++)if(e.nodeArgs(l)?.name()===p){let d=new Er;if(e.nodeArgs(l)?.type()?.valueType()!==P2.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let o=e.nodeArgs(l).type().value(new k2.TensorTypeAndShape),r=kt.tensorDataTypeFromProto(o.elemType()),a=o.shape(),s=[];for(let f=0;f<a.dimLength();f++)s.push(yr.longToNumber(a.dim(f).value().dimValue()));d.type={shape:{dims:s},tensorType:r};let c=this._allData.push(d)-1;t.set(p,c),i.push(p)}}for(let u=0;u<e.initializersLength();u++){let p=e.initializers(u),l=t.get(p.name());if(l===void 0){let d=new Er,o=kt.tensorDimsFromORTFormat(p),r=kt.tensorDataTypeFromProto(p.dataType());d.type={shape:{dims:o},tensorType:r},l=this._allData.push(d)-1,t.set(p.name(),l)}this._allData[l]._from=-1,this._allData[l].tensor=Dt.fromOrtTensor(p)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(i[u]));for(let u=0;u<e.outputsLength();u++){let p=e.outputs(u);if(t.has(p))throw new Error(`duplicated output name: ${p}`);let l=this._allData.push(new Er)-1;t.set(p,l),this._allOutputIndices.push(l),this._allOutputNames.push(p)}if(!e.nodes)throw new Error("missing information in graph: node");for(let u=0;u<e.nodesLength();u++){let p=e.nodes(u),l=p.name();if(!l)for(let o=0;l=`unnamed_${p.opType()}_${o}`,!!n.has(l);o++);if(n.has(l))throw new Error(`duplicated node name: ${l}`);let d=this._nodes.push(new Pd(p,l))-1;n.set(l,d)}for(let u=0;u<this._nodes.length;u++){let p=this._nodes[u],l=e.nodes(u);if(l==null)throw new Error(`No node exists at index ${u}`);if(l?.outputsLength()===0)throw new Error(`missing output for node: ${l.name}`);for(let d=0;d<l?.outputsLength();d++){let o=l?.outputs(d),r=t.get(o);if(typeof r>"u"&&(r=this._allData.push(new Er)-1,t.set(o,r)),p.outputs.push(r),this._allData[r]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${r}`);if(this._allData[r]._from=u,l.opType()==="Constant"){if(l.attributesLength()!==1||!l.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(l.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");p.outputs.pop(),p.executeNode=!1,this._allData[r]._from=-1,this._allData[r].tensor=Dt.fromOrtTensor(l.attributes(0).t())}}}for(let u=0;u<this._nodes.length;u++){let p=this._nodes[u],l=e.nodes(u);if(l.inputsLength()===0)throw new Error(`missing input for node: ${l.name}`);for(let d=0;d<l.inputsLength();d++){let o=l.inputs(d),r=t.get(o);if(typeof r>"u")throw new Error(`unrecognized input '${o}' for node: ${l.name()}`);p.inputs.push(r),this._allData[r]._to.push(u)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(i=>{this._allData[i]._to.forEach(u=>{e.add(u)})});let t=Array.from(e),n=new Array(this._nodes.length).fill("white");for(;t.length>0;){let i=t.pop();n[i]==="gray"?n[i]="black":(t.push(i),n[i]="gray",this._nodes[i].outputs.forEach(u=>{let p=this._allData[u];if(typeof p.tensor<"u")throw new Error("node outputs should not be initialized");if(p._from!==i)throw new Error("from property of the Value object doesn't match index of Node being processed");p._to.forEach(l=>{if(n[l]==="gray")throw new Error("model graph is cyclic");n[l]==="white"&&t.push(l)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),n=0;for(let i=0;i<this._nodes.length;i++)t[i]=n,this._nodes[i].executeNode?(n!==i&&(this._nodes[n]=this._nodes[i]),n++):this._nodes[i].outputs.forEach(u=>{this._allData[u]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let i=0;i<this._allData.length;i++){let u=this._allData[i];u._from!==void 0&&u._from!==-1&&u._from!==-2&&(u._from=t[u._from]);for(let p=0;p<u._to.length;p++)if(u._to[p]>=0)u._to[p]=t[u._to[p]];else throw new Error("Trying to update a removed node")}e=0;for(let i=0;i<this._allData.length;i++){if(this._allData[i].from===-2&&this._allOutputIndices.indexOf(i+e)===-1){e++,this._allData.splice(i,1),i--;continue}if(e>0){let u=-1;this._allData[i].from!==void 0&&this._allData[i].from!==-1?(u=this._nodes[this._allData[i].from].outputs.indexOf(i+e),u!==-1&&(this._nodes[this._allData[i].from].outputs[u]=i)):(u=this._allInputIndices.indexOf(i+e),u!==-1&&(this._allInputIndices[u]=i)),this._allData[i].to.forEach(p=>{u=this._nodes[p].inputs.indexOf(i+e),u!==-1&&(this._nodes[p].inputs[u]=i)}),this._allData[i].to.length===0&&(u=this._allOutputIndices.indexOf(i+e),u!==-1&&(this._allOutputIndices[u]=i))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let l=1;l<t.outputs.length;l++)if(this._allData[t.outputs[l]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let n=t.inputs[0],i=t.outputs[0],u=this._allData[i].to;for(let l=0;l<t.inputs.length;l++){let d=this._allData[t.inputs[l]].to.indexOf(e);if(d===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[l]].to.splice(d,1)}this._allData[i]._to=[];let p=this._allOutputIndices.indexOf(i);if(p!==-1&&(this._allOutputIndices[p]=n),u&&u.length>0)for(let l of u){let d=this._nodes[l].inputs.indexOf(i);if(d===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[l].inputs[d]=n,this._allData[n].to.push(l)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType==="Clip")if(n.inputs.length===1)try{e.attributes.set("activation_params","floats",[n.attributes.getFloat("min"),n.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[To,Io])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",n.opType),this.deleteNode(t[0])}}}}}),T4=X(()=>{"use strict";y1=ye(ze()),$4(),Ja(),w1=ye(Oo()),Re(),yT=class{constructor(){}load(e,t,n){let i;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(u){if(n!==void 0)throw u;i=u}try{this.loadFromOrtFormat(e,t)}catch(u){throw n!==void 0?u:new Error(`Failed to load model as ONNX format: ${i}
as ORT format: ${u}`)}}loadFromOnnxFormat(e,t){let n=w1.onnx.ModelProto.decode(e);if(yr.longToNumber(n.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=n.opsetImport.map(i=>({domain:i.domain,version:yr.longToNumber(i.version)})),this._graph=vp.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new y1.ByteBuffer(e),i=E2.InferenceSession.getRootAsInferenceSession(n).model();if(yr.longToNumber(i.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let u=0;u<i.opsetImportLength();u++){let p=i.opsetImport(u);this._opsets.push({domain:p?.domain(),version:yr.longToNumber(p.version())})}this._graph=vp.from(i.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),I4=X(()=>{"use strict";_4(),v4(),dr(),T4(),wT=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=V1.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event("session","Session.loadModel",async()=>{let i=await mT(this.backendHint);if(this.sessionHandler=i.createSessionHandler(this.context),this._model=new yT,typeof e=="string"){let u=e.endsWith(".ort");{let p=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(p),u)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let u=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(u)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new bT(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=new Array(e.size),i=0;for(let u=0;u<t.length;++u){let p=e.get(t[u]);if(!p)throw new Error(`missing input tensor for: '${name}'`);n[i++]=p}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let n=this._model.graph.getInputIndices(),i=this._model.graph.getValues(),u=new Array(n.length);for(let p=0;p<n.length;++p){let l=i[n[p]];u[p]=l.type.shape.dims,this.context.graphInputTypes.push(l.type.tensorType),this.context.graphInputDims.push(e[p].dims)}this.validateInputTensorDims(u,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let i=e[n],u=t[n].type;if(i!==u)throw new Error(`input tensor[${n}] check failed: expected type '${i}' but got ${u}`)}}validateInputTensorDims(e,t,n){for(let i=0;i<t.length;i++){let u=e[i],p=t[i].dims;if(!this.compareTensorDims(u,p,n))throw new Error(`input tensor[${i}] check failed: expected shape '[${u.join(",")}]' but got [${p.join(",")}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let i=0;i<e.length;++i)if(e[i]!==t[i]&&(!n||e[i]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let n=new Map;for(let i=0;i<t.length;++i)n.set(t[i],e[i]);return n}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),S4=X(()=>{"use strict";Mn(),bi(),_T=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,n){let i=new Map;for(let l in e)if(Object.hasOwnProperty.call(e,l)){let d=e[l];i.set(l,new Dt(d.dims,d.type,void 0,void 0,d.data))}let u=await this.session.run(i),p={};return u.forEach((l,d)=>{p[d]=new Ar(l.type,l.data,l.dims)}),p}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),vT={};v1(vT,{onnxjsBackend:()=>xT});O4=X(()=>{"use strict";I4(),S4(),_1=class{async init(){}async createInferenceSessionHandler(e,t){let n=new wT(t);return typeof e=="string"?await n.loadModel(e):await n.loadModel(e),new _T(n)}},xT=new _1});Mn();Mn();Mn();E4="1.22.0",A4=L1;{let e=(O4(),iO(vT)).onnxjsBackend;Ha("webgl",e,-10)}Object.defineProperty(at.versions,"web",{value:E4,enumerable:!0});});var CT={};Yo(CT,{default:()=>zp,engine:()=>G4,gpu:()=>DT});async function DT(){let e=await globalThis.navigator?.gpu?.requestAdapter({powerPreference:"high-performance"}).catch(()=>null);return!e||e.info?.isFallbackAdapter||!["subgroups","chromium-experimental-subgroup-matrix"].every(n=>e.features.has(n))||![...e.info.subgroupMatrixConfigs??[]].some(n=>n.componentType==="f32"&&n.M===8&&n.N===8&&n.K===8)?null:e.requestDevice({requiredFeatures:["subgroups","chromium-experimental-subgroup-matrix"],requiredLimits:{maxComputeWorkgroupStorageSize:32768,maxStorageBufferBindingSize:e.limits.maxStorageBufferBindingSize,maxBufferSize:e.limits.maxBufferSize}}).catch(()=>null)}async function G4(e,t,n){if(n??=await DT(),!n)return null;let i=await zp(n,e,t),{freqs:u,frames:p}=e;return{inputs:[{name:"mix_spec",dims:[1,4,u,p],type:"float32"}],outputs:[{name:"stems_spec",dims:[1,4,u,p],type:"float32"}],backend:"roformer",async run(l){return{stems_spec:{data:await i.run(l.mix_spec.data),dims:[1,4,u,p],type:"float32"}}},free(){n.destroy()}}}async function zp(e,t,n){let{frames:i,freqs:u,channels:p,dim:l,heads:d,depth:o,bands:r,groups:a}=t,s=64,c=1536,f=1536,h=Math.ceil(i/32)*32,g=3*d*s,_=Math.ceil((g+d)/32)*32,w=u*p*2,b=Math.ceil(i/16)*16,v=Math.ceil(r/16)*16,x=L=>Math.ceil(L/16)*16,T=a.map(([L,j,ae])=>({b0:L,b1:j,n:j-L,W:ae,Wp:x(ae)})),S=L=>{let j=t.tensors[L],ae=j.shape.reduce((Be,Se)=>Be*Se,1);return j.type==="float16"?new Float16Array(n.buffer,n.byteOffset+j.offset,ae):j.type==="int32"?new Int32Array(n.buffer,n.byteOffset+j.offset,ae):new Float32Array(n.buffer,n.byteOffset+j.offset,ae)},O=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,A=(L,j="f32")=>e.createBuffer({size:Math.max(16,L*4),usage:O}),P=L=>{let j=e.createBuffer({size:Math.max(16,L.byteLength),usage:O,mappedAtCreation:!0});return new L.constructor(j.getMappedRange()).set(L),j.unmap(),j},C=L=>L instanceof Float32Array?L:Float32Array.from(L),R=(L,j,ae,Be,Se,Ye,qe=(gt,dt)=>gt*Ye+dt)=>{let gt=new Float32Array(j*Se*Ye);for(let dt=0;dt<j;dt++)for(let Me=0;Me<ae;Me++)for(let Oe=0;Oe<Be;Oe++)gt[dt*Se*Ye+qe(Me,Oe)]=L[(dt*ae+Me)*Be+Oe];return gt},N={split:[],splitB:[],splitIdx:[],m2:[],m2B:[]};for(let[L,j]of T.entries()){N.split.push(P(R(S(`split_w.${L}`),j.n,j.W,l,j.Wp,l))),N.splitB.push(P(C(S(`split_b.${L}`))));let ae=S(`si${L}`),Be=new Int32Array(j.n*j.Wp).fill(w);for(let Me=0;Me<j.n;Me++)for(let Oe=0;Oe<j.W;Oe++)Be[Me*j.Wp+Oe]=ae[Me*j.W+Oe];N.splitIdx.push(P(Be));let Se=S(`m2_w.${L}`),Ye=S(`m2_b.${L}`),qe=j.Wp,gt=new Float32Array(j.n*f*2*qe),dt=new Float32Array(j.n*2*qe);for(let Me=0;Me<j.n;Me++){for(let Oe=0;Oe<f;Oe++)for(let fr=0;fr<j.W;fr++)gt[(Me*f+Oe)*2*qe+fr]=Se[(Me*f+Oe)*2*j.W+fr],gt[(Me*f+Oe)*2*qe+qe+fr]=Se[(Me*f+Oe)*2*j.W+j.W+fr];for(let Oe=0;Oe<j.W;Oe++)dt[Me*2*qe+Oe]=Ye[Me*2*j.W+Oe],dt[Me*2*qe+qe+Oe]=Ye[Me*2*j.W+j.W+Oe]}N.m2.push(P(gt)),N.m2B.push(P(dt))}N.mw=[0,1].map(L=>P(C(S(`mw.${L}`)))),N.mb=[0,1].map(L=>P(C(S(`mb.${L}`)))),N.blocks=[];for(let L=0;L<o;L++)for(let j=0;j<2;j++){let ae=`blocks.${L}.${j}.`,Be=ae+"layers.0.0.",Se=ae+"layers.0.1.";N.blocks.push({out:P(C(S(ae+"out"))),qkvg:P(R(S(Be+"qkvg"),1,l,g+d,l,_)),gb:P(C(S(Be+"gb"))),wo:P(C(S(Be+"wo"))),w1:P(C(S(Se+"w1"))),b1:P(C(S(Se+"b1"))),w2:P(C(S(Se+"w2"))),b2:P(C(S(Se+"b2")))})}let G=L=>{let j=S(`blocks.0.${L}.layers.0.0.cos`),ae=S(`blocks.0.${L}.layers.0.0.sin`);return[P(C(j)),P(C(ae))]},[k,U]=G(0),[W,M]=G(1),ee=S("i1"),H=S("i2"),Z=S("wt"),B=[],K=[],re=0,z=0;for(let L of T)B.push(re),K.push(z),re+=L.n*h*L.Wp,z+=L.n*L.W;let ne=L=>{if(L>=z)return[0,0,0];let j=K.findLastIndex(qe=>qe<=L),ae=T[j],Be=L-K[j],Se=Math.floor(Be/ae.W),Ye=Be%ae.W;return[B[j]+Se*h*ae.Wp+Ye,ae.Wp,1]},$e=new Uint32Array(w*8);for(let L=0;L<w;L++)$e.set([...ne(ee[L]),...ne(H[L])],L*8);let Qe=P($e),he=P(Float32Array.from({length:w},(L,j)=>Z[j])),ce=A(h*(w+1)),Te=A(r*h*l),it=A(r*h*l),_r=A(r*h*_),Pr=Math.max(r*d*b,i*d*v)*s,vr=A(Pr),xr=A(Pr),Vn=A(Pr),Ht=A(Pr),Ti=A(r*h*d),qn=A(r*h*d*s),Gn=A(r*h*c),Do=A(r*h*f),Wn=A(re),Ii=A(4*u*i),Hn=T.map(L=>A(L.n*h*L.Wp)),Si=T.map(L=>A(L.n*h*2*L.Wp)),pr=A(4),je=new Map,Ct=(L,j)=>je.get(L)??je.set(L,e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:j}),entryPoint:"main"}})).get(L),Kt=(...L)=>{let j=e.createBuffer({size:Math.ceil(L.length/4)*16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(j,0,new Uint32Array(L.map(ae=>typeof ae=="number"&&!Number.isInteger(ae)?new Uint32Array(new Float32Array([ae]).buffer)[0]:ae))),j},Yr=[],lt=(L,j,ae)=>Yr.push([L,e.createBindGroup({layout:L.getBindGroupLayout(0),entries:j.map((Be,Se)=>({binding:Se,resource:{buffer:Be}}))}),ae]),_t=`enable subgroups;
enable chromium_experimental_subgroup_matrix;
`,Co=L=>Ct("mm"+L,_t+`
@group(0) @binding(0) var<storage, read> A: array<f32>;
@group(0) @binding(1) var<storage, read> Bm: array<f32>;
@group(0) @binding(2) var<storage, read_write> C: array<f32>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
struct P { M: u32, N: u32, K: u32, a0: u32, sa: u32, b0: u32, sb: u32, c0: u32, sc: u32, ldc: u32, bias0: u32, sbias: u32 }
@group(0) @binding(4) var<uniform> p: P;
var<workgroup> tile: array<f32, 1024>;
@compute @workgroup_size(32)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(subgroup_invocation_id) lane: u32) {
  _ = bias[0];   // bound whether read or not: the layout is the module's own
  let r0 = wg.y * 32u; let n0 = wg.x * 32u; let b = wg.z;
  let ab = p.a0 + b * p.sa + r0 * p.K; let bb = p.b0 + b * p.sb + n0;
  ${[0,1,2,3].map(j=>[0,1,2,3].map(ae=>`var c${j}${ae}: subgroup_matrix_result<f32, 8, 8>;`).join(" ")).join(`
  `)}
  for (var k = 0u; k < p.K; k += 8u) {
    ${[0,1,2,3].map(j=>`let a${j} = subgroupMatrixLoad<subgroup_matrix_left<f32, 8, 8>>(&A, ab + ${j*8}u * p.K + k, false, p.K);`).join(`
    `)}
    ${[0,1,2,3].map(j=>`let b${j} = subgroupMatrixLoad<subgroup_matrix_right<f32, 8, 8>>(&Bm, bb + k * p.N + ${j*8}u, false, p.N);`).join(`
    `)}
    ${[0,1,2,3].map(j=>[0,1,2,3].map(ae=>`c${j}${ae} = subgroupMatrixMultiplyAccumulate(a${j}, b${ae}, c${j}${ae});`).join(" ")).join(`
    `)}
  }
  ${[0,1,2,3].map(j=>[0,1,2,3].map(ae=>`subgroupMatrixStore(&tile, ${j*8*32+ae*8}u, c${j}${ae}, false, 32u);`).join(" ")).join(`
  `)}
  workgroupBarrier();
  for (var e = lane; e < 1024u; e += 32u) {
    let r = r0 + e / 32u; let n = n0 + e % 32u;
    if (r < p.M && n < p.N) {
      var v = tile[e];
      ${L.includes("b")?"v += bias[p.bias0 + b * p.sbias + n];":""}
      ${L.includes("g")?"v = 0.5 * v * (1.0 + erf_(v * 0.7071067811865476));":L.includes("t")?"v = tanh(v);":""}
      let o = p.c0 + b * p.sc + r * p.ldc + n;
      ${L.includes("r")?"C[o] += v;":"C[o] = v;"}
    }
  }
}
fn erf_(x: f32) -> f32 {   // Abramowitz & Stegun 7.1.26 is 1.5e-7; GELU's own float32 erf is as close
  let t = 1.0 / (1.0 + 0.3275911 * abs(x));
  let y = 1.0 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * exp(-x * x);
  return select(-y, y, x >= 0.0);
}`),ft=(L,j,ae,Be,Se,{M:Ye,N:qe,K:gt,batch:dt=1,a0:Me=0,sa:Oe=0,b0:fr=0,sb:Nt=0,c0:Oi=0,sc:Ei=0,ldc:ds=qe,bias0:Zt=0,sbias:jo=0})=>lt(Co(L),[j,ae,Be,Se??he,Kt(Ye,qe,gt,Me,Oe,fr,Nt,Oi,Ei,ds,Zt,jo)],[qe/32,Ye/32,dt]),No=L=>Ct("norm"+L,_t+`
@group(0) @binding(0) var<storage, read_write> x: array<f32>;
@group(0) @binding(1) var<storage, read_write> y: array<f32>;
@group(0) @binding(2) var<storage, read> g: array<f32>;
struct P { rows: u32, n: u32 }
@group(0) @binding(3) var<uniform> p: P;
@compute @workgroup_size(32)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(subgroup_invocation_id) lane: u32) {
  _ = g[0]; _ = y[0];
  let r = wg.x + wg.y * 65535u;
  if (r >= p.rows) { return; }
  var s = 0.0;
  for (var i = lane; i < p.n; i += 32u) { let v = x[r * p.n + i]; s += v * v; }
  let k = 1.0 / max(sqrt(subgroupAdd(s)), 1e-12);
  for (var i = lane; i < p.n; i += 32u) { ${L?"x[r * p.n + i] = x[r * p.n + i] * k * g[i];":"y[r * p.n + i] = x[r * p.n + i] * k;"} }
}`),zo=L=>[Math.min(L,65535),Math.ceil(L/65535),1],Kn=(L,j,ae,Be,Se)=>lt(No(!!Se),[L,Se?pr:j,Se??he,Kt(ae,Be)],zo(ae)),Ro=Ct("split",_t+`
@group(0) @binding(0) var<storage, read> E: array<f32>;
@group(0) @binding(1) var<storage, read> idx: array<i32>;
@group(0) @binding(2) var<storage, read_write> A: array<f32>;
struct P { Wp: u32, Tp: u32, T: u32, cols: u32 }
@group(0) @binding(3) var<uniform> p: P;
@compute @workgroup_size(32)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(subgroup_invocation_id) lane: u32) {
  let t = wg.x; let j = wg.y;
  var s = 0.0;
  for (var e = lane; e < p.Wp; e += 32u) { let v = select(0.0, E[t * (p.cols + 1u) + u32(idx[j * p.Wp + e])], t < p.T); s += v * v; }
  let k = 1.0 / max(sqrt(subgroupAdd(s)), 1e-12);
  for (var e = lane; e < p.Wp; e += 32u) {
    let v = select(0.0, E[t * (p.cols + 1u) + u32(idx[j * p.Wp + e])], t < p.T);
    A[(j * p.Tp + t) * p.Wp + e] = v * k;
  }
}`),us=Ct("rope",_t+`
@group(0) @binding(0) var<storage, read> Yq: array<f32>;
@group(0) @binding(1) var<storage, read_write> Q: array<f32>;
@group(0) @binding(2) var<storage, read_write> K: array<f32>;
@group(0) @binding(3) var<storage, read_write> V: array<f32>;
@group(0) @binding(4) var<storage, read_write> Gt: array<f32>;
@group(0) @binding(5) var<storage, read> cs: array<f32>;
@group(0) @binding(6) var<storage, read> sn: array<f32>;
@group(0) @binding(7) var<storage, read> gb: array<f32>;
struct P { time: u32, Tp: u32, T: u32, L: u32, ld: u32 }
@group(0) @binding(8) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) li: vec3u) {
  let t = wg.x; let band = wg.y; let h = wg.z; let d = li.x;
  if (t >= p.T) { return; }
  let r = band * p.Tp + t;
  var seq = band; var pos = t;
  if (p.time == 0u) { seq = t; pos = band; }
  let o = ((seq * ${d}u + h) * p.L + pos) * 64u + d;
  let y = r * p.ld + h * 64u;
  let rot = select(Yq[y + d - 32u], -Yq[y + d + 32u], d < 32u);
  let rk = select(Yq[y + ${d*s}u + d - 32u], -Yq[y + ${d*s}u + d + 32u], d < 32u);
  Q[o] = Yq[y + d] * cs[pos * 64u + d] + rot * sn[pos * 64u + d];
  K[o] = Yq[y + ${d*s}u + d] * cs[pos * 64u + d] + rk * sn[pos * 64u + d];
  V[o] = Yq[y + ${2*d*s}u + d];
  if (d == 0u) { Gt[r * ${d}u + h] = 1.0 / (1.0 + exp(-(Yq[r * p.ld + ${g}u + h] + gb[h]))); }
}`),ls=Ct("merge",_t+`
@group(0) @binding(0) var<storage, read> O: array<f32>;
@group(0) @binding(1) var<storage, read> Gt: array<f32>;
@group(0) @binding(2) var<storage, read_write> Zb: array<f32>;
struct P { time: u32, Tp: u32, T: u32, L: u32 }
@group(0) @binding(3) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) li: vec3u) {
  let t = wg.x; let band = wg.y; let h = wg.z; let d = li.x;
  let r = band * p.Tp + t;
  if (t >= p.T) { Zb[r * ${d*s}u + h * 64u + d] = 0.0; return; }
  var seq = band; var pos = t;
  if (p.time == 0u) { seq = t; pos = band; }
  Zb[r * ${d*s}u + h * 64u + d] = O[((seq * ${d}u + h) * p.L + pos) * 64u + d] * Gt[r * ${d}u + h];
}`),Xn=16,vt=32,Dr=4,Xt=[0,1],cr=[0,1,2,3],Zn=[...Array(8).keys()],Ze=`${Xt.map(L=>cr.map(j=>`var s${L}_${j}: subgroup_matrix_result<f32, 8, 8>;`).join(" ")).join(`
    `)}
    for (var k = 0u; k < 8u; k++) {
      ${Xt.map(L=>`let q${L} = subgroupMatrixLoad<subgroup_matrix_left<f32, 8, 8>>(&Q, base + (r0 + ${L*8}u) * 64u + k * 8u, false, 64u);`).join(`
      `)}
      ${cr.map(L=>`let k${L} = subgroupMatrixLoad<subgroup_matrix_right<f32, 8, 8>>(&K, base + (c0 + ${L*8}u) * 64u + k * 8u, true, 64u);`).join(`
      `)}
      ${Xt.map(L=>cr.map(j=>`s${L}_${j} = subgroupMatrixMultiplyAccumulate(q${L}, k${j}, s${L}_${j});`).join(" ")).join(`
      `)}
    }
    ${Xt.map(L=>cr.map(j=>`subgroupMatrixStore(&S[sg], ${L*8*vt+j*8}u, s${L}_${j}, false, ${vt}u);`).join(" ")).join(`
    `)}
    workgroupBarrier();`,Bo=Ct("att",_t+`
@group(0) @binding(0) var<storage, read> Q: array<f32>;
@group(0) @binding(1) var<storage, read> K: array<f32>;
@group(0) @binding(2) var<storage, read> V: array<f32>;
@group(0) @binding(3) var<storage, read_write> O: array<f32>;
struct P { n: u32, np: u32 }
@group(0) @binding(4) var<uniform> p: P;
var<workgroup> S: array<array<f32, ${Xn*vt}>, ${Dr}>;
var<workgroup> Ow: array<array<f32, ${Xn*64}>, ${Dr}>;
@compute @workgroup_size(${32*Dr})
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(subgroup_id) sg: u32, @builtin(subgroup_invocation_id) lane: u32) {
  let b = wg.y;
  let r0 = (wg.x * ${Dr}u + sg) * ${Xn}u;
  let base = b * p.np * 64u;
  let row = lane / 2u; let half = (lane % 2u) * ${vt/2}u;    // two lanes a row, 16 columns each
  var mx = -1e30;
  for (var c0 = 0u; c0 < p.n; c0 += ${vt}u) {
    ${Ze}
    for (var j = 0u; j < ${vt/2}u; j++) { if (c0 + half + j < p.n) { mx = max(mx, S[sg][row * ${vt}u + half + j]); } }
    workgroupBarrier();
  }
  mx = max(mx, subgroupShuffleXor(mx, 1u));
  var l = 0.0;
  ${Xt.map(L=>Zn.map(j=>`var o${L}_${j}: subgroup_matrix_result<f32, 8, 8>;`).join(" ")).join(`
  `)}
  for (var c0 = 0u; c0 < p.n; c0 += ${vt}u) {
    ${Ze}
    for (var j = 0u; j < ${vt/2}u; j++) {
      let at = row * ${vt}u + half + j;
      let e = select(0.0, exp(S[sg][at] - mx), c0 + half + j < p.n);
      S[sg][at] = e; l += e;
    }
    workgroupBarrier();
    ${Xt.map(L=>cr.map(j=>`let p${L}_${j} = subgroupMatrixLoad<subgroup_matrix_left<f32, 8, 8>>(&S[sg], ${L*8*vt+j*8}u, false, ${vt}u);`).join(" ")).join(`
    `)}
    ${Zn.map(L=>cr.map(j=>`let v${j}_${L} = subgroupMatrixLoad<subgroup_matrix_right<f32, 8, 8>>(&V, base + (c0 + ${j*8}u) * 64u + ${L*8}u, false, 64u);`).join(" ")+`
    `+Xt.map(j=>cr.map(ae=>`o${j}_${L} = subgroupMatrixMultiplyAccumulate(p${j}_${ae}, v${ae}_${L}, o${j}_${L});`).join(" ")).join(" ")).join(`
    `)}
    workgroupBarrier();
  }
  l += subgroupShuffleXor(l, 1u);
  ${Xt.map(L=>Zn.map(j=>`subgroupMatrixStore(&Ow[sg], ${L*8*64+j*8}u, o${L}_${j}, false, 64u);`).join(" ")).join(`
  `)}
  workgroupBarrier();
  // lane pairs hold their row's sum; each lane writes half its row
  for (var d = 0u; d < 32u; d++) {
    let r = r0 + row;
    if (r < p.n) { O[base + r * 64u + half * 2u + d] = Ow[sg][row * 64u + half * 2u + d] / l; }
  }
}`),Mo=Ct("glu",_t+`
@group(0) @binding(0) var<storage, read> Yg: array<f32>;
@group(0) @binding(1) var<storage, read_write> Mo: array<f32>;
struct P { rows: u32, Wp: u32, at: u32 }
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gi: vec3u) {
  let i = gi.x + gi.y * 65535u * 64u;
  if (i >= p.rows * p.Wp) { return; }
  let r = i / p.Wp; let e = i % p.Wp;
  Mo[p.at + i] = Yg[r * 2u * p.Wp + e] / (1.0 + exp(-Yg[r * 2u * p.Wp + p.Wp + e]));
}`),Fo=Ct("mask",_t+`
@group(0) @binding(0) var<storage, read> Mo: array<f32>;
@group(0) @binding(1) var<storage, read> map: array<u32>;
@group(0) @binding(2) var<storage, read> wt: array<f32>;
@group(0) @binding(3) var<storage, read> E: array<f32>;
@group(0) @binding(4) var<storage, read_write> Out: array<f32>;
struct P { T: u32, F: u32, cols: u32 }
@group(0) @binding(5) var<uniform> p: P;
fn mask(t: u32, o: u32) -> f32 {
  let a = map[o * 8u]; let sa = map[o * 8u + 1u]; let on1 = map[o * 8u + 2u];
  let b = map[o * 8u + 3u]; let sb = map[o * 8u + 4u]; let on2 = map[o * 8u + 5u];
  var v = 0.0;
  if (on1 == 1u) { v += Mo[a + t * sa]; }
  if (on2 == 1u) { v += Mo[b + t * sb]; }
  return v * wt[o];
}
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gi: vec3u) {
  let t = gi.x; let fs = gi.y;          // fs = f\xB7S + s
  if (t >= p.T) { return; }
  let f = fs / ${p}u; let s = fs % ${p}u;
  let o = fs * 2u;
  let er = E[t * (p.cols + 1u) + o]; let ei = E[t * (p.cols + 1u) + o + 1u];
  let mr = mask(t, o); let mi = mask(t, o + 1u);
  Out[((s * 2u) * p.F + f) * p.T + t] = er * mr - ei * mi;
  Out[((s * 2u + 1u) * p.F + f) * p.T + t] = er * mi + ei * mr;
}`);for(let[L,j]of T.entries())lt(Ro,[ce,N.splitIdx[L],Hn[L],Kt(j.Wp,h,i,w)],[h,j.n,1]),ft("b",Hn[L],N.split[L],Te,N.splitB[L],{M:h,N:l,K:j.Wp,batch:j.n,sa:h*j.Wp,sb:j.Wp*l,c0:j.b0*h*l,sc:h*l,sbias:l});for(let[L,j]of N.blocks.entries()){let ae=L%2===0,Be=ae?b:v,Se=ae?i:r,Ye=ae?r:i;Kn(Te,it,r*h,l),ft("",it,j.qkvg,_r,null,{M:r*h,N:_,K:l}),lt(us,[_r,vr,xr,Vn,Ti,ae?k:W,ae?U:M,j.gb,Kt(ae?1:0,h,i,Be,_)],[h,r,d]),lt(Bo,[vr,xr,Vn,Ht,Kt(Se,Be)],[Math.ceil(Be/(Xn*Dr)),Ye*d,1]),lt(ls,[Ht,Ti,qn,Kt(ae?1:0,h,i,Be)],[h,r,d]),ft("r",qn,j.wo,Te,null,{M:r*h,N:l,K:d*s}),Kn(Te,it,r*h,l),ft("bg",it,j.w1,Gn,j.b1,{M:r*h,N:c,K:l}),ft("br",Gn,j.w2,Te,j.b2,{M:r*h,N:l,K:c}),Kn(Te,Te,r*h,l,j.out)}ft("bt",Te,N.mw[0],Gn,N.mb[0],{M:h,N:f,K:l,batch:r,sa:h*l,sb:l*f,sc:h*f,sbias:f}),ft("bt",Gn,N.mw[1],Do,N.mb[1],{M:h,N:f,K:f,batch:r,sa:h*f,sb:f*f,sc:h*f,sbias:f});for(let[L,j]of T.entries()){ft("b",Do,N.m2[L],Si[L],N.m2B[L],{M:h,N:2*j.Wp,K:f,batch:j.n,a0:j.b0*h*f,sa:h*f,sb:f*2*j.Wp,sc:h*2*j.Wp,sbias:2*j.Wp});let ae=j.n*h*j.Wp;lt(Mo,[Si[L],Wn,Kt(j.n*h,j.Wp,B[L])],[Math.min(Math.ceil(ae/64),65535),Math.ceil(ae/64/65535),1])}lt(Fo,[Wn,Qe,he,ce,Ii,Kt(i,u,w)],[Math.ceil(i/64),u*p,1]);let $r=e.createCommandEncoder();for(let L of[vr,xr,Vn])$r.clearBuffer(L);e.queue.submit([$r.finish()]);let Jn=new Float32Array(h*(w+1)),en=e.createBuffer({size:4*u*i*4,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});return{steps:Yr.length,async run(L){Jn.fill(0);for(let Se=0;Se<p;Se++)for(let Ye=0;Ye<2;Ye++)for(let qe=0;qe<u;qe++){let gt=((Se*2+Ye)*u+qe)*i,dt=(qe*p+Se)*2+Ye;for(let Me=0;Me<i;Me++)Jn[Me*(w+1)+dt]=L[gt+Me]}e.queue.writeBuffer(ce,0,Jn);let j=e.createCommandEncoder(),ae=j.beginComputePass();for(let[Se,Ye,qe]of Yr)ae.setPipeline(Se),ae.setBindGroup(0,Ye),ae.dispatchWorkgroups(...qe);ae.end(),j.copyBufferToBuffer(Ii,0,en,0,4*u*i*4),e.queue.submit([j.finish()]),await en.mapAsync(GPUMapMode.READ);let Be=new Float32Array(en.getMappedRange().slice(0));return en.unmap(),Be}}}var NT=Qo(()=>{});var nI=6.283185307179586,Sc=new Map,Tc=0,Ic=null;function iI(e){let t=e>>>1,n=new Float64Array(e),i=new Float64Array(t),u=new Float64Array(t+1),l=[n.subarray(0,t+1),u],d=2/e,o=31-Math.clz32(e),r=new Uint32Array(e);for(let w=0;w<e;w++){let b=0,v=w;for(let x=0;x<o;x++)b=b<<1|v&1,v>>=1;r[w]=b}let a=0,s=2,c=t,f=[];for(;c=c>>>1;){s=s<<1;let w=s>>>3,b=w>1?w-1:0;f.push({offset:a,count:b}),a+=b}let h=new Float64Array(a<<2);s=2,c=t;let g=0;for(;c=c>>>1;){s=s<<1;let w=s>>>3,b=nI/s,v=f[g].offset<<2;for(let x=1;x<w;x++){let T=x*b,S=Math.sin(T),O=Math.cos(T),A=v+(x-1<<2);h[A]=O,h[A+1]=S,h[A+2]=4*O*(O*O-.75),h[A+3]=4*S*(.75-S*S)}g++}let _={x:n,spectrum:i,complex:l,bSi:d,tw:h,stages:f,perm:r};return Sc.set(e,_),_}function Oc(e){if(e===Tc)return Ic;let t=Sc.get(e)||iI(e);return Tc=e,Ic=t,t}function oI(e){let t=e.length;if(t<2||t&t-1)throw Error("Input length must be a power of 2 (>= 2).");let n=Oc(t),{x:i,tw:u,stages:p,perm:l}=n;for(let a=0;a<t;a++)i[a]=e[l[a]];for(let a=0,s=4;a<t;s*=4){for(let c=a;c<t;c+=s){let f=i[c]-i[c+1];i[c]+=i[c+1],i[c+1]=f}a=2*(s-1)}let d=2,o=t>>>1,r=0;for(;o=o>>>1;){let a=0;d=d<<1;let s=d<<1,c=d>>>2,f=d>>>3;do{if(c!==1)for(let _=a;_<t;_+=s){let w=_,b=w+c,v=b+c,x=v+c,T=i[v]+i[x];i[x]-=i[v],i[v]=i[w]-T,i[w]+=T,w+=f,b+=f,v+=f,x+=f,T=i[v]+i[x];let S=i[v]-i[x];T=-T*Math.SQRT1_2,S*=Math.SQRT1_2;let O=i[b];i[x]=T+O,i[v]=T-O,i[b]=i[w]-S,i[w]+=S}else for(let _=a;_<t;_+=s){let w=_,b=w+2,v=b+1,x=i[b]+i[v];i[v]-=i[b],i[b]=i[w]-x,i[w]+=x}a=(s<<1)-d,s=s<<2}while(a<t);let{offset:h,count:g}=p[r];for(let _=0;_<g;_++){let w=h+_<<2,b=u[w],v=u[w+1],x=u[w+2],T=u[w+3];a=0,s=d<<1;do{for(let S=a;S<t;S+=s){let O=S+_+1,A=O+c,P=A+c,C=P+c,R=S+c-_-1,N=R+c,G=N+c,k=G+c,U=i[G]*b-i[P]*v,W=i[G]*v+i[P]*b,M=i[k]*x-i[C]*T,ee=i[k]*T+i[C]*x,H=U-M;U+=M,M=H,i[k]=U+i[N],i[P]=U-i[N];let Z=ee-W;W+=ee,ee=Z,i[C]=ee+i[A],i[G]=ee-i[A],i[N]=i[O]-W,i[O]+=W,i[A]=M+i[R],i[R]-=M}a=(s<<1)-d,s=s<<2}while(a<t)}r++}return n}function Ec(e,t){let n=oI(e),i=e.length,u=i>>>1,{x:p,complex:l}=n;if(t){let o=t[0],r=t[1];for(let a=0;a<=u;a++)o[a]=p[a];r[0]=0,r[u]=0;for(let a=1;a<u;a++)r[a]=p[i-a];return t}let d=l[1];d[0]=0,d[u]=0;for(let o=1;o<u;o++)d[o]=p[i-o];return l}function aI(e,t){let{x:n,tw:i,stages:u}=t,p=u.length,l=e<<1;for(let d=0;d<p;d++){l>>=1;let o=l>>>2,r=o>>>1,a=p-1-d,s=0,c=l<<1;do{for(let g=s;g<e;g+=c){let _=g,w=_+o,b=w+o,v=b+o,x=n[_]-n[b];n[_]+=n[b],n[w]+=n[w],n[v]+=n[v],n[b]=x-n[v],n[v]+=x}s=(c<<1)-l,c<<=2}while(s<e);if(r>=1){s=0,c=l<<1;do{for(let g=s;g<e;g+=c){let _=g+r,w=_+o,b=w+o,v=b+o,x=n[_]-n[w];n[_]+=n[w];let T=n[v]+n[b];n[w]=n[v]-n[b],T=-T*Math.SQRT2,x*=Math.SQRT2,n[b]=T+x,n[v]=T-x}s=(c<<1)-l,c<<=2}while(s<e)}let{offset:f,count:h}=u[a];for(let g=0;g<h;g++){let _=f+g<<2,w=i[_],b=i[_+1],v=i[_+2],x=i[_+3];s=0,c=l<<1;do{for(let T=s;T<e;T+=c){let S=T+g+1,O=S+o,A=O+o,P=A+o,C=T+o-g-1,R=C+o,N=R+o,G=N+o,k=n[S]-n[R];n[S]+=n[R];let U=n[C]-n[O];n[C]+=n[O];let W=n[G]+n[A];n[R]=n[G]-n[A];let M=n[P]+n[N];n[O]=n[P]-n[N];let ee=k-M;k+=M,M=U-W,U+=W,n[N]=ee*b-M*w,n[A]=ee*w+M*b,n[P]=k*v-U*x,n[G]=k*x+U*v}s=(c<<1)-l,c<<=2}while(s<e)}}for(let d=0,o=4;d<e;o*=4){for(let r=d;r<e;r+=o){let a=n[r]-n[r+1];n[r]+=n[r+1],n[r+1]=a}d=2*(o-1)}}function Ac(e,t,n){let u=e.length-1<<1;if(u<2||u&u-1)throw Error("Input must have N/2+1 bins where N is power of 2 (>= 2).");let p=Oc(u),{x:l}=p,d=u>>>1;l[0]=e[0],l[d]=e[d];for(let a=1;a<d;a++)l[a]=e[a],l[u-a]=t[a];aI(u,p);let{perm:o}=p,r=1/u;if(n&&n.buffer!==l.buffer){for(let a=0;a<u;a++)n[a]=l[o[a]]*r;return n}for(let a=0;a<u;a++){let s=o[a];if(a<s){let c=l[a];l[a]=l[s],l[s]=c}}for(let a=0;a<u;a++)l[a]*=r;if(n){for(let a=0;a<u;a++)n[a]=l[a];return n}return l}var ea=e=>e===0?1:Math.sin(Math.PI*e)/(Math.PI*e),kc=(e,t)=>t?kc(t,e%t):e,Pc=e=>Math.ceil(16/e),ki=new Map;function sI(e,t){let n=Number.isInteger(e)&&Number.isInteger(t)?kc(e,t):0;if(!n)return null;let i=t/n,u=e/n,p=u+"/"+i,l=ki.get(p);if(l)return l;let d=e/t,o=d>1?1/d:1,r=Pc(o),a=2*r;if(i*a>262144)return null;let s=new Float64Array(i*a),c=new Int32Array(i),f=new Int32Array(i);for(let h=0;h<i;h++){let g=a,_=0;for(let w=0;w<a;w++){let b=(w+1-r-h/i)*o;Math.abs(b)>=16||(s[h*a+w]=ea(b)*ea(b/16),w<g&&(g=w),_=w+1)}c[h]=g,f[h]=_}return ki.size>=8&&ki.delete(ki.keys().next().value),ki.set(p,l={L:i,M:u,T:r,W:s,J0:c,J1:f}),l}function ta(e,{from:t,to:n}={}){if(!(t>0)||!(n>0))throw new RangeError("resample: from/to must be positive sample rates");if(t===n)return Float32Array.from(e);let i=t/n,u=e.length,p=Math.round(u*n/t),l=new Float32Array(p),d=i>1?1/i:1,o=Pc(d),r=sI(t,n);if(r){let{L:g,M:_,W:w,J0:b,J1:v}=r,x=2*o;for(let T=0,S=0,O=0;T<p;T++){let A=O+1-o,P=S*x-A,C=0,R=0;for(let N=Math.max(0,A+b[S]),G=Math.min(u,A+v[S]);N<G;N++){let k=w[P+N];C+=e[N]*k,R+=k}if(l[T]=R!==0?C/R:0,(S+=_)>=g){let N=Math.floor(S/g);O+=N,S-=N*g}}return l}let a=new Float64Array(2*o),s=new Float64Array(2*o),c=new Float64Array(2*o),f=new Float64Array(2*o);for(let g=0,_=1-o;_<=o;_++,g++){let w=Math.PI*d*_;a[g]=Math.sin(w),s[g]=Math.cos(w),c[g]=Math.sin(w/16),f[g]=Math.cos(w/16)}let h=16/(Math.PI*Math.PI);for(let g=0;g<p;g++){let _=g*i,w=Math.floor(_),b=_-w,v=Math.PI*d*b,x=Math.sin(v),T=Math.cos(v),S=Math.sin(v/16),O=Math.cos(v/16),A=0,P=0;for(let C=0,R=1-o;R<=o;R++,C++){let N=w+R;if(N<0||N>=u)continue;let G=(R-b)*d;if(Math.abs(G)>=16)continue;let k=Math.abs(G)<.001?ea(G)*ea(G/16):(a[C]*T-s[C]*x)*(c[C]*O-f[C]*S)*h/(G*G);A+=e[N]*k,P+=k}l[g]=P!==0?A/P:0}return l}var Cp={wasm:()=>Promise.resolve().then(()=>(su(),Ff)),webgpu:()=>Promise.resolve().then(()=>(r_(),t_)),webgl:()=>Promise.resolve().then(()=>(TT(),$T))};function k4(e){return!e||e==="auto"?"wasm":e}var ST=new Set(["webgpu","coreml"]),P4=e=>e,Np=new Map;function OT(e){if(!1)throw new Error(`neural-runtime: backend '${e}' needs a browser (onnxruntime-web) \u2014 Node runs backend 'node' (onnxruntime-node), and 'webgpu' and 'coreml' as its providers`);if(!!1&&e==="node")throw new Error("neural-runtime: backend 'node' needs Node.js (onnxruntime-node) \u2014 in a browser use 'wasm' or 'webgpu' (onnxruntime-web)");if(!Object.hasOwn(Cp,e))throw new Error(`neural-runtime: unknown backend '${e}' (want 'auto', 'node', 'wasm', 'webgpu', or 'webgl')`);let t=Np.get(e);return t||(t=Cp[e]().then(n=>n.default??n).catch(n=>{Np.delete(e);let i="onnxruntime-web";throw new Error(`neural-runtime: ${i} is required for backend '${e}' \u2014 install it: npm install ${i} (${n.message})`)}),Np.set(e,t)),t}var D4=new Map([[Float32Array,"float32"],[Int32Array,"int32"],[BigInt64Array,"int64"],[Uint8Array,"uint8"]]);function jn(e,t,n){if(!t)throw new Error("neural-runtime: tensor() needs dims");if(!n&&(n=D4.get(e?.constructor),!n&&Array.isArray(e)&&e.every(i=>typeof i=="string")&&(n="string"),!n))throw new Error(`neural-runtime: tensor() can't infer a type for ${e?.constructor?.name??typeof e} \u2014 pass type explicitly`);return{data:e,dims:t,type:n}}function C4(e,t){if(!t||t.data==null||!t.dims||!t.type)throw new Error("neural-runtime: feed tensor needs { data, dims, type } \u2014 build it with tensor()");return new e.Tensor(t.type,t.data,t.dims)}function N4(e){return{data:e.data,dims:Array.from(e.dims),type:e.type}}function IT(e,t){let n=e[t+"Names"]||[],i;try{i=e[t+"Metadata"]}catch{}return i?i.map((u,p)=>u.isTensor?{name:u.name??n[p],dims:Array.from(u.shape),type:u.type}:{name:u.name??n[p]}):n.map(u=>({name:u}))}var z4="CAgSFmF1ZGlvanMtbmV1cmFsLXJ1bnRpbWU6hwEKFgoBeAoDdHdvEgJ4dBoDbXVsIgNNdWwKFgoCeHQKA29uZRIBeRoDYWRkIgNBZGQSC3NjYWxlLXNoaWZ0Kg0QASIEAAAAQEIDdHdvKg0QASIEAACAP0IDb25lWhQKAXgSDwoNCAESCQoHEgViYXRjaGIUCgF5Eg8KDQgBEgkKBxIFYmF0Y2hCBAoAEA0=",R4,B4=e=>R4??=e.InferenceSession.create(Uint8Array.from(atob(z4),t=>t.charCodeAt(0)),{executionProviders:["webgpu"]}).then(t=>(t.release?.(),!0),()=>!1);async function ET(){if(!1){let n=await OT("node").catch(()=>null),i=new Set((n?.listSupportedBackends?.()??[]).map(u=>u.name));return i.has("webgpu")&&!await B4(n)&&i.delete("webgpu"),["node",...[...ST].filter(u=>i.has(u))]}let e=["wasm"],t=typeof navigator<"u"&&await navigator.gpu?.requestAdapter().catch(()=>null);return t&&!t.info?.isFallbackAdapter&&t.info?.architecture!=="swiftshader"&&e.push("webgpu"),e}async function M4(e,t){if(e instanceof Uint8Array)return e;if(e instanceof ArrayBuffer)return new Uint8Array(e);if(typeof e=="string")return es(e,t);throw new Error("neural-runtime: load() expects a URL string, Uint8Array, or ArrayBuffer")}async function AT(e,t={}){let n=await M4(e,t),i=k4(t.backend),u=P4(i),p=await OT(u);t.wasmPaths!==void 0&&p.env?.wasm&&(p.env.wasm.wasmPaths=t.wasmPaths),t.threads!==void 0&&p.env?.wasm&&(p.env.wasm.numThreads=t.threads),t.logLevel!==void 0&&p.env&&(p.env.logLevel=t.logLevel);let l={...t.sessionOptions},d=t.executionProviders??(i==="node"?void 0:[i]);d&&(l.executionProviders=d),t.graphOptimizationLevel&&(l.graphOptimizationLevel=t.graphOptimizationLevel);let o;try{o=await p.InferenceSession.create(n,l)}catch(s){throw i==="webgpu"&&/Failed to get a WebGPU adapter/.test(s.message)?new Error(`neural-runtime: backend 'webgpu' found no GPU adapter on this machine (no GPU, or no driver for one) \u2014 ${s.message}`):new Error(`neural-runtime: failed to load model \u2014 ${s.message}`)}let r=!1,a=Promise.resolve();return{inputs:IT(o,"input"),outputs:IT(o,"output"),backend:i,async run(s,c){if(r)throw new Error("neural-runtime: run() called after free()");let f={};for(let b in s)f[b]=C4(p,s[b]);let h=()=>c?o.run(f,c):o.run(f),g=a.then(h,h);a=g.then(()=>{},()=>{});let _=await g,w={};for(let b in _)w[b]=N4(_[b]);return w},free(){r||(r=!0,o.release().catch(()=>{}))}}}async function kT(e,t){let n=e.body;if(!n?.getReader){let o=new Uint8Array(await e.arrayBuffer());return t(o.length),o}let i=n.getReader(),u=[],p=0;for(;;){let{done:o,value:r}=await i.read();if(o)break;u.push(r),p+=r.length,t(p)}let l=new Uint8Array(p),d=0;for(let o of u)l.set(o,d),d+=o.length;return l}async function F4(e){let[{readFileSync:t},{fileURLToPath:n}]=await Promise.all([import("node:fs"),import("node:url")]);return new Uint8Array(t(n(e)))}async function j4(e){let[t,n,i]=await Promise.all([import("node:path"),import("node:os"),import("node:crypto")]),u=process.env.AUDIO_NEURAL_CACHE||t.join(n.homedir(),".cache","audiojs","neural"),p=t.join(u,i.createHash("sha256").update(e).digest("hex"));return{dir:u,file:p}}async function L4(e){let t=await import("node:fs");if(!t.existsSync(e)||!t.existsSync(e+".size"))return null;let n=Number(t.readFileSync(e+".size","utf8")),i=t.readFileSync(e);return i.length!==n?null:new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}async function U4(e,t,n){let i=await import("node:fs");i.mkdirSync(e,{recursive:!0}),i.writeFileSync(t,n),i.writeFileSync(t+".size",String(n.length))}async function V4(e,{cache:t,progress:n,fetch:i}){let u,p;if(t){({dir:u,file:p}=await j4(e));let r=await L4(p);if(r)return n?.({loaded:r.length,total:r.length}),r}let l=await i(e);if(!l.ok)throw new Error(`neural-runtime: fetch failed for ${e}: ${l.status} ${l.statusText}`);let d=Number(l.headers.get("content-length"))||null,o=await kT(l,r=>n?.({loaded:r,total:d}));return t&&await U4(u,p,o),o}async function q4(e,{cache:t,progress:n,fetch:i}){let u=t&&typeof caches<"u"?await caches.open("audio-neural"):null;if(u){let d=await u.match(e);if(d){let o=new Uint8Array(await d.arrayBuffer());return n?.({loaded:o.length,total:o.length}),o}}let p=await i(e);if(!p.ok)throw new Error(`neural-runtime: fetch failed for ${e}: ${p.status} ${p.statusText}`);u?.put(e,p.clone()).catch(d=>console.warn(`neural-runtime: ${e} not cached (${d.message})`));let l=Number(p.headers.get("content-length"))||null;return kT(p,d=>n?.({loaded:d,total:l}))}async function es(e,t={}){let n=String(e),{cache:i=!0,progress:u,fetch:p}=t;if(n.startsWith("file://")){if(!!1)throw new Error("neural-runtime: file:// URLs are only readable in Node");let d=await F4(n);return u?.({loaded:d.length,total:d.length}),d}let l=p||globalThis.fetch;if(!l)throw new Error("neural-runtime: no fetch available in this environment \u2014 pass opts.fetch");return q4(n,{cache:i,progress:u,fetch:l})}async function PT(e,t){let n=await es(e,t);return JSON.parse(new TextDecoder().decode(n))}var W4=Math.PI*2,Po=globalThis.process?.release?.name==="node",zT=new Map;function xi(e){let t=zT.get(e);if(!t){t=new Float64Array(e);for(let n=0;n<e;n++)t[n]=.5-.5*Math.cos(W4*n/e);zT.set(e,t)}return t}function ts(e,t){if(t===1)return 0;let n=2*(t-1);return e=(e%n+n)%n,e<t?e:n-e}function Qr(e,t){let n=e.length/t,i=new Array(n);for(let u=0;u<n;u++)i[u]=e.subarray(u*t,(u+1)*t);return i}function ns(e,t,n,i,u){let p=e.length,l=(t>>1)+1,d=u?t>>1:0,o=u?1+Math.floor(p/n):p<t?0:1+Math.floor((p-t)/n),r=new Float64Array(o*l),a=new Float64Array(o*l),s=new Float64Array(t);for(let c=0;c<o;c++){let f=c*n-d;if(f<0||f+t>p)for(let _=0;_<t;_++)s[_]=(u?e[ts(f+_,p)]:e[f+_]??0)*i[_];else for(let _=0;_<t;_++)s[_]=e[f+_]*i[_];let[h,g]=Ec(s);r.set(h,c*l),a.set(g,c*l)}return{re:r,im:a,T:o,bins:l}}function is(e,t,n,i,u,p,l){for(let d=0;d<e.length;d++){let o=Ac(e[d],t[d]);for(let r=0,a=(i+d)*p;r<u;r++)n[a+r]+=o[r]*l[r]}}function os(e,t,n,i){let u=new Float64Array(e>0?(e-1)*n+t:0);for(let p=0;p<e;p++)for(let l=0;l<t;l++)u[p*n+l]+=i[l]*i[l];return u}function as(e,t,n,i,u){let p=i?n>>1:0;u??=Math.max(0,e.length-2*p);let l=new Float32Array(u);for(let d=0,o=p;d<u&&o<e.length;d++,o++)t[o]>1e-8&&(l[d]=e[o]/t[o]);return l}function H4(e,t,n,i,u,{iterations:p=1,softmask:l=!1,residual:d=!1,eps:o=1e-10,scaleFactor:r=10}={}){let a=e.length,s=n.length,c=s+(d?1:0),f=i*u,h=1;if(p>0){let v=0;for(let x=0;x<a;x++){let T=e[x],S=t[x];for(let O=0;O<f;O++){let A=T[O]*T[O]+S[O]*S[O];A>v&&(v=A)}}h=1/Math.max(1,Math.sqrt(v)/r)}let g=Array.from({length:c},()=>Array.from({length:a},()=>new Float64Array(f))),_=Array.from({length:c},()=>Array.from({length:a},()=>new Float64Array(f))),w=new Float64Array(f),b=new Float64Array(f);for(let v=0;v<a;v++){let x=e[v],T=t[v];if(l){w.fill(o);for(let S=0;S<s;S++){let O=n[S][v];for(let A=0;A<f;A++)w[A]+=O[A]}for(let S=0;S<s;S++){let O=n[S][v],A=g[S][v],P=_[S][v];for(let C=0;C<f;C++){let R=O[C]/w[C]*h;A[C]=R*x[C],P[C]=R*T[C]}}}else{for(let S=0;S<f;S++){let O=Math.sqrt(x[S]*x[S]+T[S]*T[S]);w[S]=(O>0?x[S]/O:1)*h,b[S]=O>0?T[S]/O*h:0}for(let S=0;S<s;S++){let O=n[S][v],A=g[S][v],P=_[S][v];for(let C=0;C<f;C++)A[C]=O[C]*w[C],P[C]=O[C]*b[C]}}if(d){let S=g[s][v],O=_[s][v];for(let A=0;A<f;A++)S[A]=x[A]*h,O[A]=T[A]*h;for(let A=0;A<s;A++){let P=g[A][v],C=_[A][v];for(let R=0;R<f;R++)S[R]-=P[R],O[R]-=C[R]}}}return p>0&&K4(g,_,e,t,i,u,p,o,h),{Yr:g,Yi:_}}function K4(e,t,n,i,u,p,l,d,o){let r=e.length,a=n.length,s=u*p,c=[];for(let b=0;b<a;b++)for(let v=b;v<a;v++)c.push([b,v]);let f=Array.from({length:r},()=>new Float64Array(s)),h=Array.from({length:r},()=>c.map(()=>new Float64Array(p))),g=Array.from({length:r},()=>c.map(()=>new Float64Array(p))),_=new Float64Array(p),w=Math.sqrt(d);for(let b=0;b<l;b++){for(let x=0;x<r;x++){let T=f[x];T.fill(0);for(let S=0;S<a;S++){let O=e[x][S],A=t[x][S];for(let P=0;P<s;P++)T[P]+=O[P]*O[P]+A[P]*A[P]}for(let S=0;S<s;S++)T[S]/=a;_.fill(d);for(let S=0;S<s;S+=p)for(let O=0;O<p;O++)_[O]+=T[S+O];c.forEach(([S,O],A)=>{let P=e[x][S],C=t[x][S],R=e[x][O],N=t[x][O],G=h[x][A],k=g[x][A];G.fill(0),k.fill(0);for(let U=0;U<s;U+=p)for(let W=0,M=U;W<p;W++,M++)G[W]+=P[M]*R[M]+C[M]*N[M],k[W]+=C[M]*R[M]-P[M]*N[M];for(let U=0;U<p;U++)G[U]/=_[U],k[U]/=_[U]})}let v=b===l-1?1/o:1;a===2?X4(e,t,n,i,f,h,g,s,p,w,o,v):Z4(e,t,n,i,f,h,g,c,s,p,w,o,v)}}function X4(e,t,n,i,u,p,l,d,o,r,a,s){let c=u.length,f=new Float64Array(o*c*4),h=new Float64Array(d*c),g=new Float64Array(d*c*4);for(let x=0;x<c;x++){let T=p[x][0],S=p[x][1],O=l[x][1],A=p[x][2],P=u[x];for(let C=0,R=x*4;C<o;C++,R+=c*4)f[R]=T[C],f[R+1]=S[C],f[R+2]=O[C],f[R+3]=A[C];for(let C=0,R=x;C<d;C++,R+=c)h[R]=P[C]}let[_,w]=n,[b,v]=i;for(let x=0;x<d;x+=o)for(let T=0,S=x;T<o;T++,S++){let O=r,A=r,P=0,C=0,R=T*c*4,N=S*c;for(let re=0,z=R;re<c;re++,z+=4){let ne=h[N+re];O+=ne*f[z],P+=ne*f[z+1],C+=ne*f[z+2],A+=ne*f[z+3]}let G=O*A-P*P-C*C,k=G!==0?1/G:0,U=_[S]*a,W=b[S]*a,M=w[S]*a,ee=v[S]*a,H=(A*U-P*M+C*ee)*k,Z=(A*W-P*ee-C*M)*k,B=(O*M-P*U-C*W)*k,K=(O*ee-P*W+C*U)*k;for(let re=0,z=R,ne=N*4;re<c;re++,z+=4,ne+=4){let $e=h[N+re]*s,Qe=f[z],he=f[z+1],ce=f[z+2],Te=f[z+3];g[ne]=$e*(Qe*H+he*B-ce*K),g[ne+1]=$e*(Qe*Z+he*K+ce*B),g[ne+2]=$e*(he*H+ce*Z+Te*B),g[ne+3]=$e*(he*Z-ce*H+Te*K)}}for(let x=0;x<c;x++){let T=e[x][0],S=t[x][0],O=e[x][1],A=t[x][1];for(let P=0,C=x*4;P<d;P++,C+=c*4)T[P]=g[C],S[P]=g[C+1],O[P]=g[C+2],A[P]=g[C+3]}}function Z4(e,t,n,i,u,p,l,d,o,r,a,s,c){let f=u.length,h=n.length,g=h*h,_=new Float64Array(g),w=new Float64Array(g),b=new Float64Array(g),v=new Float64Array(g),x=new Float64Array(2*g),T=new Float64Array(2*g),S=new Float64Array(h),O=new Float64Array(h),A=new Float64Array(g),P=new Float64Array(g),C=(R,N)=>d.forEach(([G,k],U)=>{A[G*h+k]=p[R][U][N],P[G*h+k]=l[R][U][N],A[k*h+G]=p[R][U][N],P[k*h+G]=-l[R][U][N]});for(let R=0;R<o;R+=r)for(let N=0,G=R;N<r;N++,G++){_.fill(0),w.fill(0);for(let k=0;k<f;k++){let U=u[k][G];C(k,N);for(let W=0;W<g;W++)_[W]+=U*A[W],w[W]+=U*P[W]}for(let k=0;k<h;k++)_[k*h+k]+=a;J4(_,w,b,v,h,x,T);for(let k=0;k<h;k++){let U=0,W=0;for(let M=0;M<h;M++){let ee=b[k*h+M],H=v[k*h+M],Z=n[M][G]*s,B=i[M][G]*s;U+=ee*Z-H*B,W+=ee*B+H*Z}S[k]=U,O[k]=W}for(let k=0;k<f;k++){let U=u[k][G]*c;C(k,N);for(let W=0;W<h;W++){let M=0,ee=0;for(let H=0;H<h;H++){let Z=A[W*h+H],B=P[W*h+H];M+=Z*S[H]-B*O[H],ee+=Z*O[H]+B*S[H]}e[k][W][G]=U*M,t[k][W][G]=U*ee}}}}function J4(e,t,n,i,u,p,l){let d=u*2;for(let o=0;o<u;o++){for(let r=0;r<u;r++)p[o*d+r]=e[o*u+r],l[o*d+r]=t[o*u+r];for(let r=u;r<d;r++)p[o*d+r]=0,l[o*d+r]=0;p[o*d+u+o]=1}for(let o=0;o<u;o++){let r=o,a=p[o*d+o]**2+l[o*d+o]**2;for(let h=o+1;h<u;h++){let g=p[h*d+o]**2+l[h*d+o]**2;g>a&&(a=g,r=h)}if(r!==o)for(let h=0;h<d;h++){let g=p[o*d+h];p[o*d+h]=p[r*d+h],p[r*d+h]=g;let _=l[o*d+h];l[o*d+h]=l[r*d+h],l[r*d+h]=_}let s=p[o*d+o],c=l[o*d+o],f=s*s+c*c||1e-300;for(let h=0;h<d;h++){let g=p[o*d+h],_=l[o*d+h];p[o*d+h]=(g*s+_*c)/f,l[o*d+h]=(_*s-g*c)/f}for(let h=0;h<u;h++){if(h===o)continue;let g=p[h*d+o],_=l[h*d+o];if(!(g===0&&_===0))for(let w=0;w<d;w++){let b=p[o*d+w],v=l[o*d+w];p[h*d+w]-=g*b-_*v,l[h*d+w]-=g*v+_*b}}}for(let o=0;o<u;o++)for(let r=0;r<u;r++)n[o*u+r]=p[o*d+u+r],i[o*u+r]=l[o*d+u+r]}var rs=["drums","bass","other","vocals"],RT={modelType:"complex",sampleRate:44100,targets:rs,n:4096,hop:1024,window:"ones",normalized:!0,segment:97020,frames:96},Q4={modelType:"multires",sampleRate:44100,targets:["dialogue","music","effects"],sources:["music","dialogue","effects"],windows:[1024,2048,8192],hop:256,loudness:-27,mono:!0,chunk:20,script:"export-mrx.py"},Y4={modelType:"complex",sampleRate:44100,targets:["dialogue","music","effects"],sources:["dialogue","music","effects"],n:2048,hop:512,window:"hann",normalized:!1,segment:529200,frames:1034,step:1/3,fade:0,pad:"zero",standardize:!1,mono:!0,script:"export-tiger.py"},ek={modelType:"complex",sampleRate:44100,targets:["vocals"],sources:["vocals"],n:2048,hop:441,window:"hann",normalized:!1,segment:352800,frames:801,step:.5,standardize:!1,gpu:!0,script:"export-roformer.py",engine:{meta:"mel-roformer.engine.json",bin:"mel-roformer.engine.bin",sha256:"140fedcd9d03a8f918b235688c69f4dfdd86b08f9d430277659c095688a026ff"}},tk={modelType:"complex",sampleRate:44100,targets:["dry"],sources:["dry"],n:2048,hop:512,window:"hann",normalized:!1,segment:384e3,frames:751,step:.5,standardize:!1,mono:!0,gpu:!0,script:"export-roformer.py"},vi={"scnet-large":{file:"scnet-large.int8.onnx",repo:"audiojs/scnet-large",sha256:"b2dc586a1e0e6c0afe4915e9057ea29111397b7bbf589edc3d85de91de79cd72"},scnet:{file:"compact96.onnx",repo:"audiojs/scnet",sha256:"5d3cafb75f5a2679955c8b6c55ef273b39f0d23311d2c74ef5bce821c6fb5fbf"},mrx:{file:"mrx.int8.onnx",repo:"audiojs/mrx",sha256:"d876c92d224f5d8cd2207d528b23369da895a6de71fb24132416fcb16f9f8424"},tiger:{file:"tiger.int8.onnx",repo:"audiojs/tiger-dnr",sha256:"2189859ac7e89cf4d9d284c6f393e737aaa2b3233ed7ee424ad622012bce7bca"},"mel-roformer":{file:"mel-roformer.fp16.onnx",repo:"audiojs/mel-roformer",sha256:"adcbbb826f12453fbb86652b503242d565a9c81cdef1bca2fe0e54752eba91ef"},"dereverb-room":{file:"dereverb-room.fp16.onnx",repo:"audiojs/dereverb-room",sha256:"99797e086a71d1cb57d50f3b5be93dcb7c89c49d1537c60487a488a24aaee9ee"}},Rp={"scnet-large":"95f22d9e68f6cab78aef358f1a0de248d4edf805",scnet:"e71bcdb42bce1d62b7fae25ba90fcbcf90f73f46",mrx:"dedc823a0bea2ed085d19e8b7f32589d35169ee8",tiger:"1c959ab7ff8794dc5663b104ba301687ab95d2ab","mel-roformer":"c1aba02c00a0bee852d6754fe6ede8164f90a4b3","dereverb-room":"b4c2d14da9f2199099656195b06fd8253fd16e1d"},Bp=e=>Un[e].repo&&Rp[e]?`https://huggingface.co/${Un[e].repo}/resolve/${Rp[e]}/${Un[e].file}`:null,Un={umxhq:{modelType:"openunmix",sampleRate:44100,targets:["vocals","drums","bass","other"],perTarget:!0},htdemucs:{modelType:"hybrid",sampleRate:44100,targets:rs},htdemucs_ft:{modelType:"hybrid",sampleRate:44100,targets:rs,perTarget:!0},"scnet-large":{...RT,...vi["scnet-large"]},scnet:{...RT,...vi.scnet},mrx:{...Q4,...vi.mrx},tiger:{...Y4,...vi.tiger},"mel-roformer":{...ek,...vi["mel-roformer"]},"dereverb-room":{...tk,...vi["dereverb-room"]}};async function rk(){if(process.env.AUDIO_NEURAL_CACHE)return process.env.AUDIO_NEURAL_CACHE;let[e,t]=await Promise.all([import("node:path"),import("node:os")]);return e.join(t.homedir(),".cache","audiojs","neural")}async function MT(e,t){let n=e.weights;if(n==null&&!Po)throw new Error(`neural-separate: model '${t}' needs opts.weights in the browser: the URL its files are served from (${t}/<file>.onnx)`);if(n==null&&(n=await rk()),/^[a-z][a-z0-9+.-]+:/i.test(n))return n.endsWith("/")?n:n+"/";if(!Po)throw new Error(`neural-separate: opts.weights must be a URL in the browser, got '${n}'`);let{pathToFileURL:i}=await import("node:url");return i(n.endsWith("/")?n:n+"/").href}async function nk(e,t,n){let[i,{fileURLToPath:u}]=await Promise.all([import("node:fs"),import("node:url")]),p=c=>typeof c.spec=="string"&&c.spec.startsWith("file:")?u(c.spec):null,l=c=>!p(c)||i.existsSync(p(c)),d=Un[t],o="",r=c=>({...c,spec:c.spec.replace(/[^/]*$/,`${t}.onnx`),sha256:null});d.file&&(e=await Promise.all(e.map(async c=>{if(!p(c))return c;let f=n.weights==null;if(l(c)&&(!f||await FT(i.readFileSync(p(c)))===d.sha256))return{...c,sha256:null};if(l(r(c)))return r(c);if(f&&Bp(t))try{return{...c,spec:await sk(t,p(c)),sha256:null}}catch(h){o=` (${h.message})`}return{...c,sha256:null}})));let a=e.filter(c=>!l(c)).map(p);if(!a.length)return e;let s=d.script??{hybrid:"export-htdemucs.py",complex:"export-scnet.py"}[d.modelType]??"export-openunmix.py";throw new Error(`neural-separate: ${t} weights not found: ${a.join(", ")}${o}. Produce them with python3 node_modules/@audio/neural-separate/scripts/${s} --model ${t}`+(d.file?` (and scripts/compact.py --model ${t} for ${d.file})`:"")+`, or pass opts.weights: a URL or directory holding ${t}/<file>.onnx`)}var ik=6e4,Ln=null;function ok(e,t){let n=e.model,i=`${n}:${e.weights??""}:${t.engine.sha256}`;if(Ln?.key===i)return clearTimeout(Ln.timer),Ln.session;Ln?.session.then(p=>p?.drop());let u={key:i,timer:null};return u.session=ak(e,t,n).then(p=>p&&{...p,drop:p.free,free(){clearTimeout(u.timer),u.timer=setTimeout(()=>{Ln===u&&(Ln=null),p.free()},ik)}}),(Ln=u).session}async function ak(e,t,n){let{engine:i,gpu:u}=await Promise.resolve().then(()=>(NT(),CT)),p=await u();if(!p)return null;try{let l=e.weights!=null?`${await MT(e,n)}${n}/`:`https://huggingface.co/${t.repo}/resolve/${Rp[n]}/`,[d,o]=await Promise.all([PT(l+t.engine.meta),Mp(l+t.engine.bin,t.engine.sha256)]);return await i(d,o,p)}catch(l){return p.destroy(),console.warn(`neural-separate: ${n}'s own engine stands aside (${l.message})`),null}}async function sk(e,t){let[n,i,{pathToFileURL:u}]=await Promise.all([import("node:fs"),import("node:path"),import("node:url")]),p=await Mp(Bp(e),Un[e].sha256,{cache:!1});return n.mkdirSync(i.dirname(t),{recursive:!0}),n.writeFileSync(t+".part",p),n.renameSync(t+".part",t),u(t).href}async function uk(e){let t=e.model;if(t==null)throw new Error("neural-separate: opts.model is required (preset name | url | bytes | {target: url, ...} | {url, targets})");let n=e.targets,i=p=>n?p.filter(l=>n.includes(l)):p;if(typeof t=="string"&&Object.hasOwn(Un,t)){let p=Un[t],l=!Po&&e.weights==null&&Bp(t),d=l?"":await MT(e,t);if(n){for(let s of n)if(!p.targets.includes(s))throw new Error(`neural-separate: ${t} has no target '${s}' (has ${p.targets.join(", ")})`)}let o=i(p.targets),r=p.sources??(p.modelType==="hybrid"||p.modelType==="complex"?rs:null),a=p.perTarget?o.map(s=>({spec:`${d}${t}/${s}.onnx`,sources:r??[s],keep:[s]})):[{spec:l||`${d}${t}/${p.file??`${t}.onnx`}`,sources:r??p.targets,keep:o,sha256:p.sha256}];return Po&&(a=await nk(a,t,e)),{graphs:a,modelType:p.modelType,sampleRate:p.sampleRate,targets:o,preset:p}}let u;if(typeof t=="string"||t instanceof Uint8Array)u=[{spec:t,sources:["stem"],keep:["stem"]}];else if(t.url!=null&&Array.isArray(t.targets))u=[{spec:t.url,sources:t.targets,keep:i(t.targets)}];else{let p=Object.keys(t);if(!p.length)throw new Error("neural-separate: opts.model target map is empty");u=i(p).map(l=>{let d=t[l];return d?.url!=null&&Array.isArray(d.targets)?{spec:d.url,sources:d.targets,keep:[l]}:{spec:d,sources:[l],keep:[l]}})}if(u=u.filter(p=>p.keep.length),!u.length)throw new Error(`neural-separate: none of targets ${n} is in the model`);return{graphs:u,modelType:e.modelType??"openunmix",sampleRate:null,targets:u.flatMap(p=>p.keep)}}var lk={enableCpuMemArena:!1,enableMemPattern:!1};function dk(e,t){let n=e.device??(t?.gpu?ET().then(u=>u.includes("webgpu")?"webgpu":void 0):void 0),i=!e.device&&!e.session&&t?.engine&&!Po?ok(e,t):null;return async u=>{if(e.session)return e.session(u.spec,e);let p=i&&await i;if(p)return p;let l=u.sha256&&!u.spec.startsWith("file:")?await Mp(u.spec,u.sha256):u.spec;return AT(l,{backend:await n,sessionOptions:lk,wasmPaths:e.wasmPaths})}}async function Mp(e,t,n){let i=await es(e,n),u=await FT(i);if(u!==t)throw new Error(`neural-separate: ${e} has SHA-256 ${u}, expected ${t}: a partial or altered download (clear the 'audio-neural' cache), or another build of the file`);return i}async function FT(e){let t=globalThis.crypto?.subtle??(await import("node:crypto")).webcrypto.subtle;return Array.from(new Uint8Array(await t.digest("SHA-256",e)),n=>n.toString(16).padStart(2,"0")).join("")}function $i(e,t,n=0){let i=e.outputs?.[n]?.name;if(i&&t[i])return t[i];let u=Object.values(t);if(!u[n])throw new Error(`neural-separate: model returned ${u.length} output(s), expected at least ${n+1}`);return u[n]}async function ss(e,t,n,i,u,p,l){let d=null,o=new Float64Array(e);for(let a=0;a<n.length;a++){let s=n[a],c=Math.min(i,e-s);l?.({chunk:a+1,totalChunks:n.length});let f=await p(s,c);if(!d){d={};for(let g in f)d[g]=Array.from({length:t},()=>new Float64Array(e))}let h=new Float64Array(c);for(let g=0;g<c;g++)h[g]=u(g,c),o[s+g]+=h[g];for(let g in f)for(let _=0;_<t;_++){let w=f[g][_],b=d[g][_];for(let v=0;v<c;v++)b[s+v]+=w[v]*h[v]}}let r={};for(let a in d)r[a]=d[a].map(s=>{let c=new Float32Array(e);for(let f=0;f<e;f++)o[f]>0&&(c[f]=s[f]/o[f]);return c});return r}function Fp(e,t,n){let i=n.chunk??30,u=n.overlap??2;if(u>=i)throw new Error("neural-separate: opts.overlap must be smaller than opts.chunk");let p=Math.max(1,Math.round(i*t)),l=Math.max(0,Math.round(u*t)),d=[0];if(e>p){d=[];for(let r=0;r<e&&(d.push(r),!(r+p>=e));r+=p-l);}return{starts:d,size:p,weight:l?(r,a)=>Math.min(1,(r+.5)/l,(a-r-.5)/l):()=>1}}var jT=(e,t,n)=>e.map(i=>i.subarray(t,t+n));function pk(e,t,n){let i=e.length,u=new Float32Array(i*n*t);return e.forEach(({re:p,im:l},d)=>{for(let o=0,r=d*n*t;o<t;o++)for(let a=0,s=o*n;a<n;a++,s++)u[r+a*t+o]=Math.sqrt(p[s]*p[s]+l[s]*l[s])}),jn(u,[1,i,n,t],"float32")}function ck(e,t,n,i,u,p,l,d,o){return Array.from({length:i},(r,a)=>{let s=new Float64Array((d-l)*p),c=t+a*p*u,f=a*p*u;if(o)for(let h=0;h<p;h++)for(let g=l,_=h;g<d;g++,_+=p)s[_]=e[c+h*u+g]*n[f+h*u+g];else for(let h=0;h<p;h++)for(let g=l,_=h;g<d;g++,_+=p)s[_]=e[c+h*u+g];return s})}async function fk(e,t,n,i,u,p){let l=n.n??4096,d=n.hop??1024,o=xi(l),r=n.wiener??1,a=n.wienerWindow??300,s=i.flatMap(g=>g.keep),c=s.length===1&&r>0,f={iterations:r,softmask:n.softmask??!1,eps:n.eps,residual:c},h=[];try{for(let x of i)h.push(await p(x));let g=e.length,_=e[0].length,{starts:w,size:b,weight:v}=Fp(_,t,n);return await ss(_,g,w,b,v,async(x,T)=>{let S=jT(e,x,T).map(k=>ns(k,l,d,o,!0)),{T:O,bins:A}=S[0],P=pk(S,O,A),C={};for(let k=0;k<i.length;k++){let U=h[k],W=$i(U,await U.run({[U.inputs?.[0]?.name??"input"]:P}));for(let M of i[k].keep)C[M]={data:W.data,base:i[k].sources.indexOf(M)*g*A*O}}let R=s.map(()=>Array.from({length:g},()=>new Float64Array((O-1)*d+l)));for(let k=0;k<O;k+=a){let U=Math.min(O,k+a),W=Z=>Z.subarray(k*A,U*A),M=s.map(Z=>ck(C[Z].data,C[Z].base,P.data,g,O,A,k,U,u==="mask")),{Yr:ee,Yi:H}=H4(S.map(Z=>W(Z.re)),S.map(Z=>W(Z.im)),M,U-k,A,f);s.forEach((Z,B)=>{for(let K=0;K<g;K++)is(Qr(ee[B][K],A),Qr(H[B][K],A),R[B][K],k,l,d,o)})}let N=os(O,l,d,o),G={};return s.forEach((k,U)=>{G[k]=R[U].map(W=>as(W,N,l,!0,T))}),G},n.progress)}finally{for(let g of h)g.free?.()}}function LT(e){let t=e.length,n=e[0].length,i=new Float64Array(n),u=0,p=0;for(let d of e)for(let o=0;o<n;o++)i[o]+=d[o]/t;for(let d=0;d<n;d++)u+=i[d];u/=n;for(let d=0;d<n;d++)p+=(i[d]-u)**2;let l=Math.sqrt(p/Math.max(1,n-1))+1e-8;return{norm:e.map(d=>Float32Array.from(d,o=>(o-u)/l)),back:d=>{for(let o=0;o<d.length;o++)d[o]=d[o]*l+u;return d},scale:d=>{for(let o=0;o<d.length;o++)d[o]*=l;return d}}}async function hk(e,t,n,i,u){let p=t.length,l=t[0].length,d=xi(i),o=Math.ceil(l/u),r=(u>>1)*3,a=i>>1,s=a+1,c=1/Math.sqrt(i),f=new Float32Array(p*2*a*o),h=new Float32Array(p*l);t.forEach((O,A)=>{let P=new Float64Array(o*u+2*r);for(let k=0;k<P.length;k++)P[k]=O[ts(k-r,l)];let{re:C,im:R}=ns(P,i,u,d,!0),N=f.subarray(2*A*a*o),G=f.subarray((2*A+1)*a*o);for(let k=0,U=0;k<a;k++)for(let W=0,M=2*s+k;W<o;W++,M+=s,U++)N[U]=C[M]*c,G[U]=R[M]*c;h.set(O,A*l)});let g=e.inputs??[{name:"mix"},{name:"mix_spec"}],_=await e.run({[g[0].name]:jn(h,[1,p,l],"float32"),[g[1].name]:jn(f,[1,2*p,a,o],"float32")}),w=$i(e,_,0).data,b=$i(e,_,1).data,v=o+4,x=u*o+2*r,T=Math.sqrt(i),S=os(v,i,u,d);return n.map(O=>Array.from({length:p},(A,P)=>{let C=new Float64Array(v*s),R=new Float64Array(v*s),N=(O*2*p+2*P)*a*o;for(let M=0,ee=N;M<a;M++)for(let H=0,Z=2*s+M;H<o;H++,Z+=s,ee++)C[Z]=w[ee]*T,R[Z]=w[ee+a*o]*T;let G=new Float64Array((v-1)*u+i);is(Qr(C,s),Qr(R,s),G,0,i,u,d);let k=as(G,S,i,!0,x),U=new Float32Array(l),W=(O*p+P)*l;for(let M=0;M<l;M++)U[M]=k[r+M]+b[W+M];return U}))}async function mk(e,t,n,i,u){let p=n.n??4096,l=n.hop??1024,d=e.length,o=e[0].length,{norm:r,back:a}=LT(e),s={};for(let c of i){let f=await u(c);try{let h=f.inputs?.[0]?.dims?.[2];h=typeof h=="number"&&h>0?h:n.segment??343980;let g=Math.floor(.75*h),_=[];for(let T=0;T<o;T+=g)_.push(T);let w=h>>1,b=T=>(T<w?T+1:h-T)/w,v=c.keep.map(T=>c.sources.indexOf(T)),x=await ss(o,d,_,h,b,async(T,S)=>{let O=T-(h-S>>1),A=r.map(N=>{let G=new Float32Array(h),k=Math.max(0,O);return G.set(N.subarray(k,Math.min(o,O+h)),k-O),G}),P=await hk(f,A,v,p,l),C=h-S>>1,R={};return c.keep.forEach((N,G)=>{R[N]=P[G].map(k=>k.subarray(C,C+S))}),R},n.progress);for(let T in x)s[T]=x[T].map(a)}finally{f.free?.()}}return s}async function BT(e,t,n,i,u,p,l,d){let o=t.length,r=t[0].length,a=(i>>1)+1,s=new Float32Array(2*o*a*d);t.forEach((g,_)=>{let w=new Float64Array(Math.max(r,(d-1)*u));w.set(g);let{re:b,im:v}=ns(w,i,u,p,!0),x=s.subarray(2*_*a*d),T=s.subarray((2*_+1)*a*d);for(let S=0,O=0;S<a;S++)for(let A=0,P=S;A<d;A++,P+=a,O++)x[O]=b[P]*l,T[O]=v[P]*l});let c=e.inputs?.[0]?.name??"mix_spec",f=$i(e,await e.run({[c]:jn(s,[1,2*o,a,d],"float32")})).data,h=os(d,i,u,p);return n.map(g=>Array.from({length:o},(_,w)=>{let b=new Float64Array(d*a),v=new Float64Array(d*a),x=2*(g*o+w)*a*d;for(let S=0,O=x;S<a;S++)for(let A=0,P=S;A<d;A++,P+=a,O++)b[P]=f[O]/l,v[P]=f[O+a*d]/l;let T=new Float64Array((d-1)*u+i);return is(Qr(b,a),Qr(v,a),T,0,i,u,p),as(T,h,i,!0,r)}))}async function gk(e,t,n,i,u,p){let l=n.n??p?.n??4096,d=n.hop??p?.hop??1024,o=(n.window??p?.window)==="ones"?new Float64Array(l).fill(1):xi(l),r=n.normalized??p?.normalized??!0?1/Math.sqrt(l):1,a=e.length,s=e[0].length,c=(n.pad??p?.pad)==="zero",{norm:f,scale:h}=n.standardize??p?.standardize??!0?LT(e):{norm:e,scale:_=>_},g={};for(let _ of i){let w=await u(_);try{let b=w.inputs?.[0]?.dims?.[3];b=typeof b=="number"&&b>0?b:n.frames??p?.frames;let v=n.segment??p?.segment??(b-1)*d,x=Math.max(1,Math.floor(v*(n.step??p?.step??.25))),T=v-x,S=T>0&&(c||s>2*T),O=S?f.map(k=>Float32Array.from({length:s+2*T},(U,W)=>c?W<T||W>=T+s?0:k[W-T]:k[ts(W-T,s)])):f,A=O[0].length,P=Math.floor(v*(n.fade??p?.fade??.1)),C=[];for(let k=0;C.push(k),!(k+v>=A);k+=x);let R=_.keep.map(k=>_.sources.indexOf(k)),N=_.keep.map(()=>Array.from({length:a},()=>new Float64Array(A))),G=new Float64Array(A);for(let k=0;k<C.length;k++){let U=C[k],W=Math.min(v,A-U),M=!c&&W>v/2;n.progress?.({chunk:k+1,totalChunks:C.length});let ee=O.map(Z=>{let B=new Float32Array(v);for(let K=0;K<v;K++)B[K]=K<W?Z[U+K]:M?Z[U+ts(K,W)]:0;return B}),H=p?.mono?[]:await BT(w,ee,R,l,d,o,r,b);if(p?.mono)for(let Z=0;Z<a;Z++)(await BT(w,[ee[Z]],R,l,d,o,r,b)).forEach((B,K)=>(H[K]??=[])[Z]=B[0]);for(let Z=0;Z<W;Z++){let B=1;k>0&&Z<P&&(B=Z/(P-1)),k<C.length-1&&Z>=v-P&&(B=Math.min(B,(v-1-Z)/(P-1))),G[U+Z]+=B;for(let K=0;K<R.length;K++)for(let re=0;re<a;re++)N[K][re][U+Z]+=H[K][re][Z]*B}}_.keep.forEach((k,U)=>{g[k]=N[U].map(W=>h(Float32Array.from({length:s},(M,ee)=>G[ee+(S?T:0)]>0?W[ee+(S?T:0)]/G[ee+(S?T:0)]:0)))})}finally{w.free?.()}}return g}async function bk(e,t,n,i,u,p){let l=n.windows??p?.windows,d=n.hop??p?.hop??256,o=e.length,r=e[0].length,a={};for(let s of i){let c=await u(s);try{let{starts:f,size:h,weight:g}=Fp(r,t,{...n,chunk:n.chunk??p?.chunk});Object.assign(a,await ss(r,o,f,h,g,async(_,w)=>{let b=Object.fromEntries(s.keep.map(v=>[v,[]]));for(let v=0;v<o;v++){let x=e[v].subarray(_,_+w),T={},S=l.map((P,C)=>{let{re:R,im:N,T:G,bins:k}=ns(x,P,d,xi(P),!0),U=new Float32Array(k*G),W=1/Math.sqrt(P);for(let M=0,ee=0;M<G;M++)for(let H=0;H<k;H++,ee++)U[H*G+M]=Math.hypot(R[ee],N[ee])*W;return T[c.inputs?.[C]?.name??`mag_${P}`]=jn(U,[1,k,G],"float32"),{re:Float32Array.from(R),im:Float32Array.from(N),T:G,F:k}}),O=await c.run(T),A=s.keep.map(()=>new Float64Array(w));S.forEach(({re:P,im:C,T:R,F:N},G)=>{let k=l[G],U=$i(c,O,G).data,W=new Float64Array(R*N),M=new Float64Array(R*N);s.keep.forEach((ee,H)=>{let Z=s.sources.indexOf(ee)*N*R;for(let re=0;re<N;re++)for(let z=0,ne=re,$e=Z+re*R;z<R;z++,ne+=N,$e++)W[ne]=P[ne]*U[$e],M[ne]=C[ne]*U[$e];let B=new Float64Array((R-1)*d+k);is(Qr(W,N),Qr(M,N),B,0,k,d,xi(k));let K=as(B,os(R,k,d,xi(k)),k,!0,w);for(let re=0;re<w;re++)A[H][re]+=K[re]})}),s.keep.forEach((P,C)=>b[P].push(A[C]))}return b},n.progress))}finally{c.free?.()}}return a}function yk(e,t){let n=(w,b,v)=>{let x=10**(w/40),T=2*Math.PI*v/t,S=Math.sin(T)/(2*b),O=Math.cos(T),A=2*Math.sqrt(x)*S;return[x*(x+1+(x-1)*O+A),-2*x*(x-1+(x+1)*O),x*(x+1+(x-1)*O-A),x+1-(x-1)*O+A,2*(x-1-(x+1)*O),x+1-(x-1)*O-A]},i=(w,b)=>{let v=2*Math.PI*b/t,x=Math.sin(v)/(2*w),T=Math.cos(v);return[(1+T)/2,-(1+T),(1+T)/2,1+x,-2*T,1-x]},u=[n(4,1/Math.sqrt(2),1500),i(.5,38)],p=e[0].length,l=.4,d=.25,r=(w=>{let b=Math.floor(w),v=w-b;return v>.5||v===.5&&b%2?b+1:b})((p/t-l)/(l*d))+1;if(!(r>0))return-1/0;let a=new Float64Array(r),s=[1,1,1,1.41,1.41];e.forEach((w,b)=>{let v=Float64Array.from(w);for(let[x,T,S,O,A,P]of u){x/=O,T/=O,S/=O,A/=O,P/=O;let C=0,R=0;for(let N=0;N<p;N++){let G=v[N],k=x*G+C;C=T*G-A*k+R,R=S*G-P*k,v[N]=k}}for(let x=0;x<r;x++){let T=Math.trunc(l*(x*d)*t),S=Math.min(p,Math.trunc(l*(x*d+1)*t)),O=0;for(let A=T;A<S;A++)O+=v[A]*v[A];a[x]+=(s[b]??1)*O/(l*t)}});let c=w=>-.691+10*Math.log10(w),f=w=>w.reduce((b,v)=>b+v,0)/w.length,h=[...a].filter(w=>c(w)>=-70);if(!h.length)return-1/0;let g=c(f(h))-10,_=[...a].filter(w=>c(w)>g&&c(w)>-70);return _.length?c(f(_)):-1/0}async function wk(e,t,n,i,u){let p=e.length,l=e[0].length,{starts:d,size:o,weight:r}=Fp(l,t,n),a={};for(let s of i){let c=await u(s);try{let f=await ss(l,p,d,o,r,async(h,g)=>{let _=new Float32Array(p*g);jT(e,h,g).forEach((v,x)=>_.set(v,x*g));let w=$i(c,await c.run({[c.inputs?.[0]?.name??"input"]:jn(_,[1,p,g],"float32")})).data,b={};for(let v of s.keep){let x=s.sources.indexOf(v);b[v]=Array.from({length:p},(T,S)=>w.subarray((x*p+S)*g,(x*p+S+1)*g))}return b},n.progress);Object.assign(a,f)}finally{c.free?.()}}return a}function _k(e,t){let n,i;if(Array.isArray(e))n=e,i=t.sampleRate;else if(e&&e.channelData)n=e.channelData,i=e.sampleRate??t.sampleRate;else throw new Error("neural-separate: audio must be Float32Array[] or { channelData, sampleRate }");if(!i)throw new Error("neural-separate: sampleRate is required (opts.sampleRate, or audio.sampleRate)");if(!n.length)throw new Error("neural-separate: audio has no channels");return{channelData:n,sampleRate:i}}function vk(e,t){if(e.length===t)return e;let n=new Float32Array(t);return n.set(e.subarray(0,Math.min(t,e.length))),n}async function jp(e,t={}){if(t.dtype&&t.dtype!=="float32")throw new Error(`neural-separate: dtype '${t.dtype}' not supported: only 'float32' tensor marshalling is implemented`);let{channelData:n,sampleRate:i}=_k(e,t),{graphs:u,modelType:p,sampleRate:l,targets:d,preset:o}=await uk(t);n.length===1&&!o?.mono&&(n=[n[0],n[0]]);let r=()=>n.map(()=>new Float32Array(0));if(!n[0].length)return{stems:Object.fromEntries(d.map(v=>[v,r()])),sampleRate:i,residual:r()};let a=t.targetRate??l??i,s=a!==i?n.map(v=>ta(v,{from:i,to:a})):n,c=dk(t,o),f=o?.loudness==null?-1/0:yk(s,a),h=Number.isFinite(f)?10**((o.loudness-f)/20):1;h!==1&&(s=s.map(v=>v.map(x=>x*h)));let g=p==="hybrid"?await mk(s,a,t,u,c):p==="complex"?await gk(s,a,t,u,c,o):p==="multires"?await bk(s,a,t,u,c,o):p==="waveform"?await wk(s,a,t,u,c):await fk(s,a,t,u,p,c),_=n[0].length,w={};for(let v of d)w[v]=g[v].map(x=>(h!==1&&(x=Float32Array.from(x,T=>T/h)),vk(a!==i?ta(x,{from:a,to:i}):x,_)));let b=n.map((v,x)=>{let T=Float32Array.from(v);for(let S of d){let O=w[S][x];for(let A=0;A<_;A++)T[A]-=O[A]}return T});return{stems:w,sampleRate:i,residual:b}}su();Ge.wasm.numThreads=1;// One SCNet session per worker, released when the worker is terminated.
const baseOptions={sampleRate:44100,model:"scnet",device:"wasm",weights:new URL("./",self.location.href).href,wasmPaths:new URL("./",import.meta.url).href,step:1}
let cachedSession
async function session(){
 if(!cachedSession){
  const {graphs,preset}=await uk(baseOptions)
  const model=await dk(baseOptions,preset)(graphs[0])
  cachedSession={inputs:model.inputs,outputs:model.outputs,run:model.run.bind(model)}
 }
 return cachedSession
}
self.onmessage=async({data:e})=>{
 try{
  const {stems}=await jp(e,{...baseOptions,step:e[0].length>97020?.9:1,session})
  const audio=["vocals","drums","bass","other"].flatMap(i=>stems[i])
  self.postMessage({audio},audio.map(i=>i.buffer))
 }catch(t){console.error(t);self.postMessage({error:String(t)})}
}
/*! Bundled license information:

onnxruntime-web/dist/ort.wasm.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.22.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)

onnxruntime-web/dist/ort.webgpu.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.22.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

onnxruntime-web/dist/ort.webgl.min.mjs:
  (*!
   * ONNX Runtime Web v1.22.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
  (*! Bundled license information:
  
  long/index.js:
    (**
     * @license
     * Copyright 2009 The Closure Library Authors
     * Copyright 2020 Daniel Wirtz / The long.js Authors.
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *     http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     *
     * SPDX-License-Identifier: Apache-2.0
     *)
  *)
*/
