import {phrases} from './lines.mjs'
import {sample,bookingService,docs,retrieve,plan,reply,clock,retry,fault} from './core.mjs'
import {output,post,microphone,detector,encode,sampleAudio} from './audio.mjs'

const $ = id => document.getElementById(id)
const paths = {
  play:'M6 4 20 12 6 20Z', stop:'M5 5H19V19H5Z',
  external:'M6 18 18 6M7 6H18V17', right:'m9 6 6 6-6 6', down:'m6 9 6 6 6-6',
  layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  volume:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  muted:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6',
  reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8',x:'M5 5l14 14M5 19 19 5',
  mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3',
  send:'M12 20V4M5 11l7-7 7 7',shield:'M12 2 3 6v6q1 7 9 10 8-3 9-10V6ZM8 12l3 3 5-6',
  audio:'M3 10v4M7 6v12M12 2v20M17 7v10M21 10v4',calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 11h18',
  activity:'M2 12h5l3-9 4 18 3-9h5',book:'M4 3h12l4 4v14H4ZM8 11h8M8 15h5M14 3v5h6',
  ai:'M12 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M19 2v5M16.5 4.5h5',
  api:'M8 6 2 12l6 6M16 6l6 6-6 6M14 3l-4 18'
}
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['play','stop'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[name]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
function element(tag,content,cls) {
  const el=document.createElement(tag)
  if (cls) el.className=cls
  if (content) el.textContent=content
  return el
}
const now=()=>performance.now()
const ms=n=> n==null ? '—' : (n<1 ? '<1' : Math.round(n))+' ms'
const history=[]
const speaker=output()
let capabilities={}, session, booking, service, pending, pendingTimer, waitingForTime, active, controller
let unmute=true, live=false, running=false, writing=false, speaking=false, mic, micId=0, demoTimer
const scope=()=>capabilities.api?'로컬 HTTP':'메모리'
function notice(message='') {
  $('notice').hidden=!message
  $('notice').textContent=message
}
function state(label) {
  $('state').textContent=label || (mic?'듣는 중':'입력 대기')
  $('waveLabel').textContent=speaking?'여울 · 음성 안내 중':mic?'한국어 · 마이크 켜짐':'한국어 · 텍스트 입력'
  wave()
}
function message(content,cls='agent') {
  const row=element('div',null,'msg '+cls)
  if (cls==='agent') {
    row.innerHTML='<img src="mark.svg" alt=""><div><b>여울</b></div>'
    row.lastChild.append(element('p',content))
  } else row.append(element('p',content))
  $('messages').append(row)
  $('messages').scrollTop=$('messages').scrollHeight
}
function event(text,warn=false) {
  $('messages').append(element('div',text,warn?'event warn':'event'))
  $('messages').scrollTop=$('messages').scrollHeight
}
function ticket() {
  $('hour').textContent=booking.cancelled?'취소됨':booking.hour+':00 – '+(booking.hour+1)+':00'
  $('badge').textContent=pending?'확인 대기':booking.cancelled?'예약 취소':booking.version>1?'변경 완료':'예약 확정'
  $('badge').className=pending?'pending':booking.cancelled?'off':''
  const change=pending?.action==='change'
  const label=change?clock(booking.hour)+' → '+clock(pending.hour)+' 변경':'예약 취소'
  $('preview').lastElementChild.textContent=pending?label+' · 확인 전': '변경·취소는 확인 후 샘플에만 반영됩니다.'
  $('question').textContent=label+'할까요?'
  $('yes').textContent=change?'변경 확정':'취소 확정'
  $('confirm').hidden=!pending
  $('choices').hidden=!!pending
  clearTimeout(pendingTimer)
  if (pending) pendingTimer=setTimeout(()=>{
    pending=null
    ticket()
    event('확인 만료 · 예약을 다시 조회해 주세요.',true)
  },Math.max(0,pending.expires-Date.now()))
}
const steps=[['mic','입력'],['book','문서 검색'],['ai','의도 분류'],['api','예약 API'],['volume','음성 응답']]
function renderTrace(t) {
  const defaults=['텍스트','RAG', live?'Qwen':'규칙 기반',scope(),unmute?(live?'TTS':'저장 음성'):'꺼짐']
  $('steps').replaceChildren(...steps.map(([glyph,label],index)=>{
    const step=t?.steps[index]
    const line=element('li',null,step?'done':'')
    line.innerHTML='<span class="dot">'+icon(glyph)+'</span>'
    const title=element('span',label)
    title.append(element('small',step?.label || defaults[index]))
    line.append(title,element('span',ms(step?.elapsed),'ms'))
    return line
  }))
  const latency=t?.soundMs ?? t?.textMs
  $('latency').textContent=latency==null?'—':latency<1?'<1':Math.round(latency)
  $('measure').textContent=t?.textMs!=null && t.soundMs==null?'입력 → 텍스트':'입력 → 첫 소리'
  $('evidence').replaceChildren()
  for (const d of t?.documents || []) {
    const detail=element('details')
    const summary=element('summary','근거 '+d.id+' · '+d.title)
    summary.insertAdjacentHTML('afterbegin',icon('down'))
    detail.append(summary,element('p',d.body))
    $('evidence').append(detail)
  }
  if (!$('ops').hidden) dashboard()
}

function dashboard() {
  const filter=$('filter').value
  const median=useAI=>{
    const times=history.filter(t=>t.live===useAI).map(t=>t.soundMs).filter(Number.isFinite).sort((a,b)=>a-b)
    return [(useAI?'로컬 AI':'재현')+' · 첫 소리 p50 ('+times.length+')',ms(times[Math.ceil(times.length*.5)-1]),'activity']
  }
  const stats=[median(false),median(true),['끼어들기',history.filter(t=>t.interrupt).length+'건','audio'],
    ['복구 / 재시도',history.filter(t=>t.recovered).length+' / '+history.filter(t=>t.retry).length,'reset']]
  $('stats').replaceChildren(...stats.map(([s,n,glyph])=>{
    const box=element('div',s,'stat card')
    box.insertAdjacentHTML('beforeend',icon(glyph))
    box.append(element('strong',n))
    return box
  }))
  const rows=history.filter(t=>filter==='all'||t[filter]||(filter==='error' && t.audioError)).slice().reverse().map(t=>{
    const row=element('details')
    const head=element('summary')
    head.append(element('time',t.at),element('b',t.query),element('span',t.live?'로컬 AI':'재현'))
    if(t.interrupt) head.append(element('span','끼어들기','tag'))
    if(t.recovered) head.append(element('span','복구 성공','tag'))
    if(t.error || t.audioError) head.append(element('span','오류','err'))
    head.append(element('small',t.outcome),element('small',t.soundMs!=null?'음성 '+ms(t.soundMs):'텍스트 '+ms(t.textMs)))
    head.insertAdjacentHTML('beforeend',icon('down'))
    const list=element('ul')
    const bars=element('div',null,'durations')
    const total=t.steps.reduce((sum,s)=>sum+(s?.elapsed || 0),0)
    t.steps.forEach((s,i)=>{
      const line=element('div')
      const track=element('div')
      const fill=element('div')
      fill.style.width=(total && s.elapsed!=null?s.elapsed*100/total:0)+'%'
      track.append(fill)
      line.append(element('span',steps[i][1]+' · '+s.label),track,element('span',ms(s.elapsed)))
      bars.append(line)
    })
    const logs=[...t.events]
    for (const log of logs) if(log) list.append(element('li',log))
    for (const doc of t.documents) list.append(element('li',doc.id+' · '+doc.body))
    row.append(head,element('p',t.answer),bars,list)
    return row
  })
  $('records').replaceChildren(...(rows.length?rows:[element('p','조건에 맞는 상담 내역이 없습니다. 상담실에서 데모를 재생해 보세요.')]))
}
function demoButton(on) {
  running=on
  $('demo').innerHTML=icon(on?'stop':'play')+(on?'데모 중지':live?'합성 음성 테스트':'데모 재생')
}
function stop(reason) {
  const start=now()
  const stopped=speaker.stop()
  const delay=now()-start
  speaking=false
  if (stopped && reason==='interrupt' && active) {
    active.interrupt=true
    const note='끼어들기 · 재생 중단 '+ms(delay)
    active.events.push(note)
    event(note)
  }
  if (!writing) controller?.abort()
  if (active && !active.answer && !writing) active.outcome='중단'
  state()
}
function reset() {
  if (writing) return
  clearTimeout(demoTimer)
  demoButton(false)
  turnOffMic()
  stop()
  session=crypto.randomUUID()
  booking=sample()
  service=bookingService()
  active=pending=null
  waitingForTime=false
  $('messages').replaceChildren()
  $('input').value=''
  $('fault').checked=false
  notice()
  ticket()
  message('안녕하세요, 연남 스튜디오의 예약 도우미 여울입니다.\n예약 조회, 시간 변경, 취소 중 무엇을 도와드릴까요?')
  renderTrace()
}

async function ask(query,{auto=false,stt,started=now(),signal:voiceSignal}={}) {
  query=query.trim()
  if (!query || writing || voiceSignal?.aborted) return
  clearTimeout(demoTimer)
  if (!auto) demoButton(false)
  if (!voiceSignal) {
    stop('interrupt')
    controller=new AbortController()
  }
  const {signal}=controller
  const t=active={query,at:new Date().toLocaleTimeString('ko-KR'),live,steps:[],events:[],documents:[],outcome:'처리 중'}
  history.push(t)
  if (history.length>100) history.shift()
  const step=(i,label,elapsed)=>{t.steps[i]={label,elapsed};renderTrace(t)}
  const prior=pending
  const follow=waitingForTime
  pending=null
  waitingForTime=false
  ticket()
  notice()
  message(query,'user')
  state('요청 분석 중')
  step(0,stt?'Whisper':'텍스트',stt)
  const search=now()
  t.documents=retrieve(query)
  step(1,t.documents.length+'건',now()-search)
  let answer
  try {
    const intentStart=now()
    let model
    if (live) {
      model=(await post('llm',{text:query},signal)).value
      signal.throwIfAborted()
      t.events.push('Qwen 분류 · '+model)
    }
    const request=plan(query,prior,model,follow)
    step(2,live?'Qwen · '+model:'규칙 기반',now()-intentStart)
    waitingForTime=!!request.askTime
    const action=request.op==='confirm'?prior.action:request.action
    const policyId=request.doc || ({change:'R02',cancel:'R03',read:'R01'})[action || request.op]
    if (policyId && !t.documents.some(d=>d.id===policyId)) {
      t.documents.unshift(docs.find(d=>d.id===policyId))
      t.events.push('처리 규정 추가 · '+policyId)
    }
    if (!request.op) {
      answer=request.say
      t.outcome=request.doc?'규정 안내':'추가 안내'
    } else {
      const apiStart=now()
      const failOnce=$('fault').checked
      $('fault').checked=false
      writing=request.op==='confirm'
      state(writing?'예약 반영 중':'예약 확인 중')
      const result=await retry(attempt=>{
        const fail=failOnce && attempt===1
        if (capabilities.api) return post('booking',{session,request,fail},signal)
        if (fail) throw fault(503,'테스트 장애')
        return service(request)
      },status=>{
        t.retry=true
        t.retryStatus=status
        const note=status+' 오류 · 250ms 후 한 번 재시도'
        t.events.push(note)
        event(note,true)
        state('API 재시도 중')
      },signal)
      signal.throwIfAborted()
      writing=false
      if (t.retry) {
        t.recovered=true
        event('재시도 성공 · 예약 API 복구')
      }
      t.events.push(scope()+' · '+request.op+' · v'+result.booking.version+(result.duplicate?' · 중복 방지':''))
      step(3,t.retry?t.retryStatus+' → 200':scope(),now()-apiStart)
      booking=result.booking
      pending=result.pending
      ticket()
      answer=reply(result)
      if (request.op==='prepare' && !pending && !booking.cancelled) answer='현재 예약과 같은 시간입니다. 다른 시간을 선택해 주세요.'
      t.outcome=pending?'확인 대기':result.applied?'확정':'조회'
    }
  } catch (error) {
    if (signal.aborted) return
    const uncertain=writing && error.status===504
    writing=false
    t.error=true
    t.outcome='처리 실패'
    t.events.push('오류 · '+(error.status || '연결 실패'))
    answer=uncertain?'처리 결과를 확인하지 못했습니다. 다시 조회해 주세요.':error.status===409?error.message:'요청을 처리하지 못했어요. 잠시 후 다시 조회해 주세요.'
  }
  t.textMs=now()-started
  t.answer=answer
  message(answer)
  renderTrace(t)
  const after=()=>{
    if (auto && running && !t.error) {
      demoTimer=setTimeout(()=>{
        if (signal.aborted) return
        demoButton(false)
        $('fault').checked=true
        ask('잠깐만요, 오후 4시로 변경해 주세요')
      },1800)
    } else demoButton(false)
  }
  if (unmute) {
    const synth=now()
    state('음성 준비 중')
    try {
      if (!live && !capabilities.tts && !Object.values(phrases).includes(answer)) {
        notice('이 응답은 정적 데모에서 텍스트로만 제공합니다.')
        t.events.push('저장 음성 없음 · 텍스트 응답')
        state()
        after()
        return
      }
      await speaker.speak(answer,live || !Object.values(phrases).includes(answer),signal,label=>{
        speaking=true
        t.soundMs=now()-started
        step(4,label,now()-synth)
        state('응답 재생 중')
        after()
      },()=>{speaking=false;state()})
    } catch {
      if (signal.aborted) return
      notice('음성을 재생할 수 없어 텍스트로 안내합니다.')
      t.audioError=true
      t.events.push('TTS 또는 재생 실패 · 텍스트 전환')
      state()
      after()
    }
  } else {
    state()
    after()
  }
}

function turnOffMic() {
  micId++
  mic?.()
  mic=null
  $('mic').setAttribute('aria-pressed','false')
  $('mic').title='마이크 켜기'
  $('mic').setAttribute('aria-label',$('mic').title)
  $('privacy').lastChild.textContent='마이크 꺼짐'
  $('mic').innerHTML=icon('mic')
  state()
}

async function recognize(audio,signal,start=now()) {
  state('음성 인식 중')
  try {
    const {value}=await post('stt',{audio},signal)
    if (signal.aborted) return
    if (!value) throw Error()
    await ask(value,{stt:now()-start,started:start,signal})
  } catch {
    if (signal.aborted) return
    notice('음성을 인식하지 못했어요. 다시 말하거나 텍스트를 입력해 주세요.')
    state()
  }
}

async function toggleMic() {
  if (mic) { turnOffMic(); stop(); notice(); return }
  if (!capabilities.stt || !capabilities.llm || !capabilities.tts) {
    notice('로컬 Whisper와 Qwen이 준비되어야 마이크를 쓸 수 있습니다. 텍스트 입력은 바로 가능합니다.')
    return
  }
  if (writing) return
  if (!live) {
    $('mode').value='live'
    changeMode()
  }
  const id=++micId
  let signal, busy=false
  const frames=detector(()=>{
    if (writing) { signal=null; return }
    stop('interrupt')
    controller=new AbortController()
    signal=controller.signal
    state('발화 감지')
    notice()
  },async parts=>{
    if (busy || !signal || signal.aborted) return
    const interim=signal
    busy=true
    try {
      const {value}=await post('stt',{audio:encode(parts)},interim)
      if (value && interim===signal && !interim.aborted) notice('인식 중 · '+value)
    } catch { /* Final recognition is authoritative. */ }
    finally { busy=false }
  },parts=>{
    if (!signal || signal.aborted) return
    const finalSignal=signal
    signal=null
    recognize(encode(parts),finalSignal)
  })
  $('mic').disabled=true
  try {
    const close=await microphone(frame=>{if (id===micId) frames(frame)},turnOffMic)
    if (id!==micId) { close(); return }
    mic=close
    $('mic').setAttribute('aria-pressed','true')
    $('mic').title='마이크 끄기'
    $('mic').setAttribute('aria-label',$('mic').title)
    $('privacy').lastChild.textContent='마이크 켜짐'
    $('mic').innerHTML=icon('stop')
    notice('말씀해 주세요. 안내 중에도 끼어들 수 있어요. 이어폰 사용을 권장합니다.')
    state()
  } catch {
    notice('마이크를 열지 못했어요. 권한과 장치를 확인하거나 텍스트로 이용해 주세요.')
  } finally { $('mic').disabled=false }
}

function changeMode() {
  if (writing) { $('mode').value=live?'live':'replay'; return }
  live=$('mode').value==='live'
  clearTimeout(demoTimer)
  stop()
  turnOffMic()
  demoButton(false)
  notice()
  $('intro').textContent=live?'마이크를 누르거나 합성 음성으로 로컬 Whisper와 Qwen을 시험해 보세요.':'마이크 없이 안내 도중 끼어들기와 API 오류 복구를 체험해 보세요.'
  $('scope').textContent=(live?'Whisper · Qwen':'규칙 기반')+' · '+scope()+' · 샘플'
  renderTrace()
}
async function availability() {
  const local=['127.0.0.1','localhost'].includes(location.hostname)
  if (local) {
    try {
      const status=await fetch('api/status',{signal:AbortSignal.timeout(2000)})
      if (status.ok && status.headers.get('content-type')?.includes('json')) capabilities=await status.json()
    } catch { /* Static server. */ }
  }
  const ready=capabilities.stt && capabilities.llm && capabilities.tts
  $('mode').options[1].disabled=!ready
  $('mode').options[1].textContent=ready?'로컬 AI':'AI 미연결'
  if (!local) {
    $('mode').parentElement.hidden=true
    $('mic').hidden=true
    $('input').placeholder='예약 요청을 입력하세요'
    $('privacy').lastChild.textContent='마이크 사용 안 함'
    $('intro').textContent='안내 도중 끼어들기와 API 오류 복구를 마이크 없이 체험해 보세요.'
    const info=element('a','재현 모드 안내','mode-info')
    info.href='#about'
    info.insertAdjacentHTML('afterbegin',icon('layers'))
    $('demo').before(info)
  }
  $('availability').textContent='예약 처리 · '+scope()+' / '+['stt','llm','tts'].map(k=>k.toUpperCase()+(capabilities[k]?' 연결됨':' 미연결')).join(' / ')
  if (!active) renderTrace()
  $('scope').textContent=local?(live?'Whisper · Qwen':'규칙 기반')+' · '+scope()+' · 샘플':'규칙 기반 · 저장 음성 · 샘플'
  if (capabilities.api && !ready) setTimeout(availability,10000)
}

function navigate() {
  const tab=['ops','about'].includes(location.hash.slice(1))?location.hash.slice(1):'desk'
  for (const link of document.querySelectorAll('[data-tab]')) {
    const current=tab===link.dataset.tab
    $(link.dataset.tab).hidden=!current
    if (current) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  if (tab!=='desk') turnOffMic()
  if (tab==='ops') dashboard()
  window.scrollTo(0,0)
  wave()
}

// A drawn signal indicates playback state, independent of speech measurements.
let animation=0
function wave() {
  cancelAnimationFrame(animation)
  const canvas=$('wave')
  if (!canvas.offsetWidth) return
  const w=canvas.offsetWidth,h=canvas.offsetHeight,dpr=Math.min(2,devicePixelRatio)
  if (canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)) {
    canvas.width=w*dpr; canvas.height=h*dpr
  }
  const ctx=canvas.getContext('2d')
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.clearRect(0,0,w,h)
  const moving=(speaking||mic)&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  const time=moving?now()*.0038:0
  const grad=ctx.createLinearGradient(0,0,w,0)
  for(const [x,c] of [[0,'#b6e7db'],[.22,'#28bc97'],[.43,'#00a69e'],[.61,'#0088ae'],[.8,'#46a0d0'],[1,'#afddea']]) grad.addColorStop(x,c)
  ctx.strokeStyle=grad
  for(let layer=0;layer<2;layer++) {
    for(let i=0;i<=35;i++) {
      const n=i/35
      ctx.beginPath()
      ctx.globalAlpha=.22+Math.pow(Math.cos(Math.PI*n),6)*.37
      ctx.lineWidth=i%35===0?1.3:.65
      for(let x=0;x<=w+1;x+=2) {
        const u=x/w
        const envelope=Math.exp(-Math.pow((u-.5)/.30,2))
        const flow=(u*14.8-4.3)+(n-.5)*2+time
        const y=layer===0?Math.sin(flow)*(.47+.53*n)+.18*Math.cos(25*u+time+n*4):
          Math.cos(flow*1.12+n*1.6-1.7)*(.65-.32*n)+.2*Math.sin(21*u+n*3+time)
        ctx.lineTo(x,h*.52+(h*.267*envelope+2)*y)
      }
      ctx.stroke()
    }
  }
  if(moving) animation=requestAnimationFrame(wave)
}
$('demo').onclick=async()=>{
  if (writing) return
  if (running) {
    clearTimeout(demoTimer)
    demoButton(false)
    stop()
    return
  }
  if (live) {
    stop('interrupt')
    controller=new AbortController()
    const {signal}=controller
    try {
      const audio=await sampleAudio('request')
      if (!signal.aborted) recognize(audio,signal)
    } catch {notice('합성 음성 샘플을 읽지 못했습니다.')}
    return
  }
  reset()
  demoButton(true)
  ask('제 예약을 조회해 주세요',{auto:true})
}
$('reset').onclick=reset
$('mode').onchange=changeMode
$('mic').onclick=toggleMic
$('filter').onchange=dashboard
$('sound').onclick=()=>{
  unmute=!unmute
  $('sound').innerHTML=icon(unmute?'volume':'muted')
  $('sound').title=unmute?'음성 응답 끄기':'음성 응답 켜기'
  $('sound').setAttribute('aria-label',$('sound').title)
  $('sound').setAttribute('aria-pressed',String(unmute))
  if (!unmute) {
    speaker.stop()
    speaking=false
    if(active?.answer && !active.soundMs) {controller.abort();demoButton(false)}
    state()
  }
  renderTrace(active)
}
$('form').onsubmit=e=>{
  e.preventDefault()
  if (writing) return
  ask($('input').value)
  $('input').value=''
}
$('choices').onclick=e=>{
  const query=e.target.closest('button')?.dataset.query
  if (query) ask(query)
}
$('yes').onclick=()=>ask('네, 확인')
$('no').onclick=()=>ask('아니요')
for(const d of docs) $('policies').append(element('b',d.id+' · '+d.title),element('p',d.body))
window.addEventListener('resize',()=>{wave();$('messages').scrollTop=$('messages').scrollHeight})
window.addEventListener('hashchange',navigate)
window.addEventListener('pagehide',()=>{turnOffMic(); stop()})
document.addEventListener('visibilitychange',()=>{if(document.hidden) turnOffMic()})
reset()
navigate()
availability()
