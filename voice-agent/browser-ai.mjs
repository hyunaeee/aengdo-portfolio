let worker,sequence=0,model,showProgress
const inflight=new Map()
export function unload() {
  worker?.terminate()
  worker=null
  model=null
  for(const {reject} of inflight.values())reject(new DOMException('Stopped','AbortError'))
  inflight.clear()
}
function invoke(method,payload,signal) {
  return new Promise((resolve,reject)=>{
    signal?.throwIfAborted()
    if(!worker)throw Error('모델이 준비되지 않았습니다.')
    const id=++sequence
    const abort=()=>{inflight.delete(id);reject(signal.reason)}
    signal?.addEventListener('abort',abort,{once:true})
    const timer=setTimeout(()=>{
      if(inflight.has(id)){reject(Error('시간 초과'));unload()}
    },method==='init'?240000:60000)
    function finish(callback,value) {
      clearTimeout(timer)
      signal?.removeEventListener('abort',abort)
      callback(value)
    }
    inflight.set(id,{resolve:value=>finish(resolve,value),reject:error=>finish(reject,error)})
    worker.postMessage({id,method,payload},payload instanceof Float32Array?[payload.buffer]:[])
  })
}
export async function prepare(type,progress) {
  if(model===type)return
  unload()
  showProgress=progress
  worker=new Worker(new URL('./voice-worker.mjs',import.meta.url),{type:'module'})
  worker.onmessage=({data})=>{
    if(data.progress!=null){showProgress(data.progress);return}
    const p=inflight.get(data.id)
    if(!p)return
    inflight.delete(data.id)
    if(data.error)p.reject(Error('모델 실행 실패'))
    else p.resolve(data.result)
  }
  worker.onerror=()=>{
    for(const p of inflight.values())p.reject(Error('모델을 불러오지 못했습니다.'))
    unload()
  }
  await invoke('init',type)
  model=type
}
export const classify=(text,documents,signal)=>invoke('route',{text,context:documents.map(d=>d.title).join(', ')},signal)
export function transcript(frames,signal) {
  const samples=new Float32Array(frames.length*512)
  frames.forEach((f,i)=>samples.set(f,i*512))
  return invoke('transcribe',samples,signal)
}
export async function tryClip(signal) {
  const context=new AudioContext({sampleRate:16000})
  try {
    const res=await fetch('clips/browser.wav',{signal})
    const decoded=await context.decodeAudioData(await res.arrayBuffer())
    const samples=new Float32Array(decoded.length+10000)
    samples.set(decoded.getChannelData(0),2500)
    return invoke('transcribe',samples,signal)
  } finally {await context.close()}
}
