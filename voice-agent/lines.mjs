import {sample, reply, docs} from './core.mjs'
const booking = sample()
export const phrases = {
  lookup:reply({booking}),
  change:reply({booking,pending:{action:'change',hour:16}}),
  changed:reply({booking:{...booking,hour:16},applied:'change'}),
  cancel:reply({booking,pending:{action:'cancel'}}),
  cancelled:reply({booking:{...booking,cancelled:true},applied:'cancel'}),
  kept:'요청을 진행하지 않았어요. 기존 예약을 유지합니다.',
  visit:docs[3].body,
  fees:docs[2].body,
  request:'제 예약 시간을 오후 네 시로 변경해 주세요.',
  query:'제 예약을 조회해 주세요.',
  stop:'예약을 취소해 주세요.'
}
