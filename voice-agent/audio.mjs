import {phrases} from './lines.mjs'

export async function post(route, body, signal) {
  const timeout = AbortSignal.timeout(route === 'booking' ? 3000 : 22000)
  try {
    const res = await fetch('api/'+route,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body),signal:signal ? AbortSignal.any([timeout,signal]) : timeout})
    if (!res.ok) throw Object.assign(new Error((await res.json()).message),{status:res.status})
    return route === 'tts' ? await res.blob() : await res.json()
  } catch (error) {
    if (signal?.aborted) throw signal.reason
    if (error.status) throw error
    throw Object.assign(new Error('로컬 연결을 확인해 주세요.'),{status:504})
  }
}

export function output() {
  let current, context, fallback
  function unlock() {
    if (!context || context.state==='closed') context=new AudioContext()
    context.resume().catch(()=>{})
    window.speechSynthesis?.getVoices()
  }
  function stop() {
    if (!current) return false
    const {audio,url,playing} = current
    const cancel=current.cancel
    current = null
    if (cancel) {cancel();return playing}
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    if (url) URL.revokeObjectURL(url)
    return playing
  }
  async function device(text,signal,onstart,onend) {
    const synth=window.speechSynthesis
    const voice=synth?.getVoices().find(v=>v.localService && /^ko([-_]|$)/i.test(v.lang))
    if(voice) {
      const utterance=new SpeechSynthesisUtterance(text)
      utterance.voice=voice
      utterance.lang='ko-KR'
      const started=await new Promise(resolve=>{
        const item=current={playing:false,cancel:()=>{clearTimeout(timer);synth.cancel();resolve(true)}}
        const timer=setTimeout(()=>{if(current===item && !item.playing){current=null;synth.cancel();resolve(false)}},3000)
        utterance.onstart=()=>{
          if(current!==item)return
          clearTimeout(timer)
          item.playing=true
          onstart('기기 TTS')
          resolve(true)
        }
        utterance.onend=utterance.onerror=()=>{
          if(current!==item)return
          clearTimeout(timer)
          current=null
          if(item.playing)onend()
          resolve(item.playing)
        }
        synth.speak(utterance)
      })
      if(started)return
    }
    const key=Object.keys(phrases).find(k=>phrases[k]===text)
    if(!key && !fallback) fallback=await (await fetch('fallback.json',{signal})).json()
    const file=key?'clips/'+key+'.wav':fallback[text]
    if(!file || !context || context.state!=='running')throw Error('음성 재생 불가')
    const bytes=await (await fetch(file,{signal})).arrayBuffer()
    const player=context.createBufferSource()
    player.buffer=await context.decodeAudioData(bytes)
    signal.throwIfAborted()
    player.connect(context.destination)
    const item=current={playing:true,cancel:()=>{player.stop();player.disconnect()}}
    player.onended=()=>{if(current===item){current=null;player.disconnect();onend()}}
    player.start()
    onstart('저장 음성')
  }
  async function speak(text, dynamic, signal, onstart, onend) {
    const key = Object.keys(phrases).find(key => phrases[key] === text)
    const useFile = !dynamic && key
    const blob = useFile ? null : await post('tts',{text},signal)
    signal.throwIfAborted()
    const url = blob ? URL.createObjectURL(blob) : null
    const audio = new Audio(url || 'clips/'+key+'.wav')
    const item = current = {audio,url,playing:false}
    audio.onended = () => {
      if (current === item) { stop(); onend() }
    }
    try {
      await audio.play()
      if (current !== item) return
      item.playing = true
      onstart(url ? 'Windows TTS' : '저장 음성')
    } catch (e) {
      if (current === item) { stop(); throw e }
    }
  }
  return {stop,speak,device,unlock}
}

// Detect speech on-device before waiting for a transcription. Keep 256 ms of pre-roll.
export function detector(start, partial, end) {
  let frames = [], loud = 0, silent = 0, live = false, floor = .003
  return frame => {
    let power = 0
    for (const v of frame) power += v*v
    const rms = Math.sqrt(power / frame.length)
    const voiced = rms > Math.max(.015, floor * 3)
    frames.push(frame)
    if (!live) {
      if (!voiced) floor = floor*.97 + rms*.03
      if (frames.length>8) frames.shift()
      loud = voiced ? loud+1 : 0
      if (loud < 3) return
      live = true
      start()
    }
    silent = voiced ? 0 : silent+1
    if (silent >= 18 || frames.length >= 375) {
      const done = frames
      frames = []
      live = false
      loud = silent = 0
      end(done)
    } else if (frames.length % 40 === 0) partial(frames)
  }
}

export function encode(frames) {
  let raw = ''
  for (const frame of frames) {
    const block = Int16Array.from(frame,v=>Math.round(Math.max(-1,Math.min(1,v))*32767))
    raw += String.fromCharCode(...new Uint8Array(block.buffer))
  }
  return btoa(raw)
}

export async function microphone(onFrame, disconnected) {
  const context = new AudioContext({sampleRate:16000})
  let stream, node
  function close() {
    if (node) {node.port.onmessage=null; node.disconnect()}
    stream?.getTracks().forEach(t=>t.stop())
    context.close()
  }
  try {
    await context.audioWorklet.addModule('capture.mjs')
    stream = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}})
    stream.getAudioTracks()[0].onended = disconnected
    const source = context.createMediaStreamSource(stream)
    node = new AudioWorkletNode(context,'frames')
    node.port.onmessage = e=>onFrame(e.data)
    source.connect(node).connect(context.destination)
    await context.resume()
    return close
  } catch (e) {close(); throw e}
}

export async function sampleAudio(name) {
  const context = new AudioContext({sampleRate:16000})
  try {
    const res = await fetch('clips/'+name+'.wav')
    const audio = await context.decodeAudioData(await res.arrayBuffer())
    return encode([audio.getChannelData(0)])
  } finally { await context.close() }
}
