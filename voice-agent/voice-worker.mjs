// Dedicated worker. Only public model assets cross the network.
import {env,pipeline} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.numThreads=1
const examples={
  lookup:['내 예약 보여 주세요','몇 시까지 가면 돼요?','제가 예약한 날짜랑 시간이 기억이 안 나요','예약 내역을 조회하고 싶어요','스튜디오 예약을 확인하고 싶어요','예약이 언제였죠?'],
  change:['예약 시간을 바꿀래요','조금 늦게 갈 수 있을까요?','오후 네 시로 미뤄 줘','예약을 앞당기고 싶어요','오후 5시로 바꿔주세요.','오전 11시로 예약 변경을 부탁해요'],
  cancel:['예약을 취소할게요','잡아 둔 예약을 없애 줘','예약을 철회하고 싶어요'],
  fees:['취소하면 돈을 내야 하나요?','환불이나 취소 수수료가 있나요?','취소하면 얼마예요?'],
  visit:['차를 가져가도 되나요?','근처에 주차장이 있나요?','스튜디오에 어떻게 찾아가나요?','지하철역에서 멀어요?'],
  hours:['선택할 수 있는 시간이 어떻게 되나요?','몇 시로 옮길 수 있나요?','변경 가능한 시간이 궁금해요'],
  hello:['안녕하세요','반가워요','무엇을 도와줄 수 있나요?'],
  thanks:['고마워요','감사합니다','수고하세요'],
  unknown:['지금 날씨가 어때','재미있는 이야기 해줘','모르겠어요','아무거나','오늘의 뉴스를 말해 줘']
}
const samples=Object.entries(examples).flatMap(([label,items])=>items.map(text=>({label,text})))
let stt,engine,language,embeddings
const sizes=new Map()
let last=0
function progress(item) {
  if(item.status!=='progress') return
  sizes.set(item.name+'/'+item.file,item.loaded)
  if(performance.now()-last<150) return
  last=performance.now()
  postMessage({progress:Math.round([...sizes.values()].reduce((sum,v)=>sum+v,0)/1e6)})
}
const options=revision=>({revision,device:'wasm',dtype:'q8',progress_callback:progress})
const embed=async texts=>(await language(texts.map(s=>'query: '+s),{pooling:'mean',normalize:true})).tolist()
async function init(type) {
  engine=type
  stt=await pipeline('automatic-speech-recognition','onnx-community/whisper-base',options('27a07b4b52b3a4c5886134bb4320e93e1a4bbc7c'))
  if(type==='qwen'){
    language=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',options('22942cb7d7ba4cc81bb4673549ca4d4614469b5e'))
  } else {
    language=await pipeline('feature-extraction','Xenova/multilingual-e5-small',options('761b726dd34fb83930e26aab4e9ac3899aa1fa78'))
    embeddings=await embed(samples.map(s=>s.text))
  }
  return true
}
async function route({text,context}) {
  if(engine==='qwen'){
    const prompt='고객의 요청을 한 단어로 요약합니다. 참고 문서: '+context+'\n고객: 안녕\n분류: 인사\n고객: 주차장이 있나요\n분류: 주차\n고객: 예약 취소할게요\n분류: 취소\n고객: 예약 확인해주세요\n분류: 조회\n고객: 다섯 시로 바꿔줘\n분류: 변경\n고객: '+text.replace(/\s+/g,' ')+'\n분류:'
    const answer=(await language(prompt,{do_sample:false,max_new_tokens:5,return_full_text:false}))[0].generated_text.trim().split('\n')[0]
    return {intent:({인사:'hello',주차장:'visit',주차:'visit',위치:'visit',취소:'cancel',변경:'change',조회:'lookup',확인:'lookup',수수료:'fees',감사:'thanks'})[answer]||'unknown'}
  }
  const [v]=await embed([text])
  const scores=embeddings.map((e,i)=>({label:samples[i].label,score:e.reduce((n,x,j)=>n+x*v[j],0)})).sort((a,b)=>b.score-a.score)
  const best=scores[0]
  const next=scores.find(s=>s.label!==best.label)
  return {intent:best.score>=.85 && best.score-next.score>=.006?best.label:'unknown',similarity:best.score}
}
async function transcribe(samples) {
  const result=await stt(samples,{language:'ko',task:'transcribe',max_new_tokens:60,do_sample:false})
  return result.text.trim().slice(0,180)
}
let queue=Promise.resolve()
self.onmessage=({data:{id,method,payload}})=>{
  queue=queue.then(async()=>{
    try {
      const result=await ({init,route,transcribe})[method](payload)
      postMessage({id,result})
    } catch(error) {
      postMessage({id,error:error.name || 'Error'})
    }
  })
}
