export const sample = () => ({ id: 'YW-1024', room: '연남 스튜디오 A', date: '12월 28일 월요일', hour: 14, cancelled: false, version: 1 })
export const slots = [10, 11, 14, 16, 17]
export const clock = hour => (hour < 12 ? '오전 ' : '오후 ') + (hour % 12 || 12) + '시'
export const docs = [
  { id: 'R01', title: '예약 조회', tags: '예약 확인 언제 몇시 조회 알려 찾아 시간 일정 내역 장소 스튜디오', body: '샘플 YW-1024 한 건의 시간과 상태만 조회합니다. 촬영 시간은 1시간입니다.' },
  { id: 'R02', title: '시간 변경', tags: '변경 바꿔 옮겨 바꾸 늦춰 미뤄 조정 가능한 시간 몇시로 앞당겨', body: '같은 날짜의 오전 10시, 11시, 오후 2시, 4시, 5시 중 빈 시간으로 변경할 수 있어요. 변경 전 확인이 필요합니다.' },
  { id: 'R03', title: '취소 및 수수료', tags: '취소 수수료 환불 위약금 철회 비용 무료', body: '샘플 예약은 수수료 없이 취소할 수 있어요. 취소는 확인 후 확정되며 되돌릴 수 없습니다.' },
  { id: 'R04', title: '방문 안내', tags: '주차 위치 어디 가는길 교통 입장 도착 주소', body: '연남 스튜디오는 홍대입구역 3번 출구에서 걸어서 5분 거리예요. 주차 공간은 없습니다.' }
]

const compact = text => text.replace(/[\s.,!?~。]/gu, '').toLowerCase()
// Lexical retrieval for a deliberately small, inspectable policy corpus.
export function retrieve(text) {
  const query = compact(text)
  return docs.map(d => {
    const hits = d.tags.split(' ').filter(tag => query.includes(tag))
    const score = hits.reduce((s, w) => s + (w === '예약' || w === '시간' ? 1 : w.length * 2), 0)
    return { ...d, score, hits }
  }).filter(d => d.score).sort((a,b) => b.score - a.score).slice(0,2)
}

export const decisions = ['lookup','change','cancel','policy','unknown']
export const agreed = text => /^(네|예|응|그래|확인|확정|네확인|네확인합니다|확인합니다|확정해주세요|진행해주세요|네진행해주세요|네맞아요|맞아요)$/.test(compact(text))
const declined = text => /^(아니|아뇨|아니요|아니오|거절|그대로|하지마|보류|됐어|괜찮아|그만|안할래|취소할게아니야)/.test(compact(text))

function parseTime(text) {
  let t = compact(text).replaceAll('오후네시','오후4시').replaceAll('16:00','16시')
  for (const [word, num] of Object.entries({열두:12,열한:11,열:10,한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9})) {
    t = t.replace(word+'시', num+'시')
  }
  const m = [...t.matchAll(/(오전|오후|저녁|아침)?(\d{1,2})(?:시|:00)/g)]
  if (m.length !== 1 || /반|[1-9]\d*분|:[0-9]*[1-9]|\d{3}시/.test(t)) return null
  const [, period, h] = m[0]
  const hour = Number(h)
  if (period && hour > 12) return null
  if (period === '오전' || period === '아침') return hour % 12
  if (period) return hour % 12 + 12
  return hour < 10 ? null : hour
}

// Model output is a routing hint. It cannot supply a booking, arguments or consent.
export function plan(text, pending, model, waitingForTime = false) {
  const q = compact(text)
  if (agreed(text)) return pending ? { op:'confirm', token:pending.token, confirmation:text } : { say:'대기 중인 요청이 없습니다. 예약을 먼저 조회하거나 변경을 요청해 주세요.' }
  if (/^(안녕|안녕하세요|반가워요|여보세요|뭘할수있어|누구세요)$/.test(q))
    return {say:'안녕하세요. 저는 여울이에요. 예약 시간을 확인하거나 바꿔 드릴까요?'}
  if (/^(고마워|감사합니다|고맙습니다|고마워요|수고하세요)$/.test(q))
    return {say:'도움이 되어 기뻐요. 더 궁금한 게 있으면 말씀해 주세요.'}
  if ((declined(text) && !/로(바|옮|변)/.test(q)) || /하지마|안할|말아|하지않|하지말|안해|말고$|싫어|취소안|변경안|안취소|안바꿔|하지는마/.test(q))
    return { say:'요청을 진행하지 않았어요. 기존 예약을 유지합니다.' }
  if (/다른예약|새예약|신규|타인|예약번호|yw-?(?!1024)\d|내일|오늘|모레|다음주|이번주|\d+[월일]|요일|날짜|인원|분뒤/.test(q))
    return { say:'이 데모에서는 12월 28일 샘플 예약 한 건만 조회하고, 시간을 변경하거나 예약을 취소할 수 있어요.' }
  const cancel = /취소|철회/.test(q) || (model==='cancel' && /없애|지워|없던일/.test(q))
  const change = /변경|바꿔|바꾸|옮|미뤄|늦춰|조정|당겨|앞당|로해|로할|로부탁/.test(q)
  const time = parseTime(text)
  const policy = /환불|위약|수수료|주차|교통|가는길|위치|주소|입장|도착|규정|정책|어떻게|가능|비용|무료|어디|방법/.test(q)
  if (cancel && change) return { say:'변경과 취소 중 하나만 말씀해 주세요.' }
  if (!policy && !change && !cancel && !/조회|확인|언제|몇시|예약시간/.test(q)) {
    if (model==='fees') return {say:docs[2].body,doc:'R03'}
    if (model==='visit') return {say:docs[3].body,doc:'R04'}
    if (model==='hours') return {say:docs[1].body,doc:'R02'}
    if (model==='hello') return plan('안녕하세요')
    if (model==='thanks') return plan('감사합니다')
  }
  if (policy || model === 'policy' && !change && !cancel) {
    const doc = retrieve(text)[0]
    if (doc && doc.score > 1 && doc.id !== 'R01') return { say:doc.body, doc:doc.id }
    if (policy && !/몇시/.test(q)) return {say:'해당 안내는 등록된 규정에서 찾지 못했어요. 스튜디오에 직접 확인해 주세요.'}
  }
  if (cancel) return { op:'prepare', action:'cancel' }
  if (change || (waitingForTime || pending?.action==='change') && /시|:\d/.test(q) || /시로$/.test(q) || model === 'change' && (time !== null || /늦|옮|미루|바꿀|당기/.test(q))) {
    if (!slots.includes(time)) return { say:'몇 시로 변경할까요? 오전 10시, 11시, 오후 2시, 4시, 5시 중 하나를 말씀해 주세요.', doc:'R02', askTime:true }
    return { op:'prepare', action:'change', hour:time }
  }
  if (/조회|내예약|예약(을|좀)?확인|몇시|언제|예약내역|예약시간|스케줄|일정|예약좀|^예약$|예약.*알려/.test(q) || model === 'lookup') return { op:'read' }
  return { say:'예약 조회, 시간 변경, 취소를 도와드려요. “내 예약 알려줘”처럼 말씀해 주세요.' }
}

export const fault = (status, message) => Object.assign(new Error(message), {status})
export function bookingService(now = Date.now) {
  const booking = sample()
  let pending
  const receipts = new Map()
  return request => {
    if (request.id && request.id !== booking.id) throw fault(400,'샘플 예약만 허용합니다.')
    const {op, token, action, hour, confirmation} = request
    if (op === 'confirm') {
      if (typeof confirmation !== 'string' || !agreed(confirmation)) throw fault(400,'명시적인 확인이 필요합니다.')
      if (receipts.has(token)) return { ...receipts.get(token), duplicate:true }
      if (!pending || token !== pending.token || pending.expires <= now() || pending.version !== booking.version)
        throw fault(409,'확인 시간이 지났거나 요청이 바뀌었습니다. 다시 조회해 주세요.')
      if (pending.action === 'cancel') booking.cancelled = true
      else booking.hour = pending.hour
      booking.version++
      const receipt = { booking:{...booking}, applied:pending.action }
      receipts.set(token, receipt)
      if (receipts.size > 50) receipts.delete(receipts.keys().next().value)
      pending = null
      return receipt
    }
    pending = null
    if (op === 'read') return {booking:{...booking}}
    if (op !== 'prepare' || !['change','cancel'].includes(action) || (action === 'change' && !slots.includes(hour)))
      throw fault(400, '지원하지 않는 예약 요청입니다.')
    if (!booking.cancelled && !(action === 'change' && hour === booking.hour)) {
      pending = { token:crypto.randomUUID(), action, hour, version:booking.version, expires:now()+120000 }
    }
    return { booking:{...booking}, pending:pending && {...pending} }
  }
}

export function reply(result) {
  const {booking:b, pending:p, applied} = result
  if (b.cancelled) return applied ? '예약 취소가 완료됐어요. 취소 수수료는 없습니다.' : '이미 취소된 예약입니다. 새 샘플로 시작하려면 초기화를 눌러 주세요.'
  if (applied) return '12월 28일 ' + clock(b.hour) + '로 예약을 변경했어요.'
  if (p?.action === 'cancel') return '12월 28일 ' + clock(b.hour) + ' 예약을 취소할까요? 수수료는 없으며, 취소 후 되돌릴 수 없어요.'
  if (p) return '12월 28일 ' + clock(b.hour) + ' 예약을 ' + clock(p.hour) + '로 변경할까요?'
  return b.room + ', ' + b.date + ' ' + clock(b.hour) + '부터 한 시간 예약되어 있어요. 시간 변경이나 취소도 도와드릴까요?'
}

export async function retry(call, log, signal) {
  for (let attempt = 1; ; attempt++) {
    signal.throwIfAborted()
    try { return await call(attempt) }
    catch(e) {
      if (signal.aborted || attempt >= 2 || ![502,503,504].includes(e.status)) throw e
      log(e.status)
      await new Promise(resolve => setTimeout(resolve, 250))
    }
  }
}
