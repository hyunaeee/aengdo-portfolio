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
  let current
  function stop() {
    if (!current) return false
    const {audio,url,playing} = current
    current = null
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    if (url) URL.revokeObjectURL(url)
    return playing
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
  return {stop,speak}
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
