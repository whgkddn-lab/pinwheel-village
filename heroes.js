// 주인공 다섯. 이름은 모두 받침이 없어 대사의 '나루'를 그대로 바꿔 쓸 수 있다
import { LOOKS } from './models.js?v=151';
export const HERO = {
  naru: { n: '나루', t: '할머니의 낫을 물려받은 다정한 모험가', skirt: 1 },
  maru: { n: '마루', t: '말수는 적지만 누구보다 먼저 손을 내미는 사람', c: ['#35323c', '#68637a'], look: { skin: '#f3cba4', eye: '#4a3226', scarf: '#3f6098', style: 'messy' } },
  bori: { n: '보리', t: '길가의 풀꽃 이름까지 다 외우는 사람', skirt: 1, c: ['#8a5636', '#b98058'], look: { skin: '#ffe2c8', eye: '#b0762c', scarf: '#e0aa3c', style: 'curl' } },
  narae: { n: '나래', t: '조용히 웃으며 끝까지 해내는 사람', skirt: 1, c: ['#35345c', '#62609a'], look: { skin: '#ffe8d8', eye: '#6a56b0', scarf: '#b394d0', style: 'long' } },
  mir: { n: '미르', t: '웃음도 걸음도 큰, 겁 없는 사람', c: ['#c85630', '#f08a54'], look: { skin: '#ffdcc0', eye: '#2f9a58', scarf: '#3f9a90', style: 'tail' } } };
for (const k in HERO) if (k !== 'naru') LOOKS[k] = { ...LOOKS.naru, hair: HERO[k].c[0], hair2: HERO[k].c[1], ...HERO[k].look };
// 바지를 입는 주인공은 치마가 든 옷을 바지 차림으로 바꾼다
const PANTS = { sailor: { skirt: 0, leg: '#3f6fb0' }, hanbok: { top: '#f4a3b4', skirt: 0, long: 0 }, party: { top: '#ef6f8f', skirt: 0, long: 0, leg: '#fff4ea', cape: '#ffd0dc', dots: 0 }, wedding: { skirt: '#ffffff', long: 0, veil: 0, dots: 0 }, mermaid: { top: '#ff9f96', skirt: '#7fd8d0', long: 0, leg: '#5ab8b0' }, teaha: { long: 0 }, fesd: { long: 0, leg: '#4a8ad0' }, tower: { skirt: '#fff4dc' }, atlan: { long: 0, skirt: '#f4fbff', leg: '#7fdcd8' }, seol: { top: '#3c5080', skirt: 0, long: 0, leg: '#e0dce4', dots: 0 }, chus: { top: '#e0a840', skirt: 0, long: 0, leg: '#fff6e0', dots: 0 }, kid: { skirt: 0, leg: '#3f5488' }, hallo: { skirt: 0 }, santa: { skirt: 0 }, ranch: { skirt: 0, leg: '#5577a8' } };
const NAME = { party: '축제 예복', mermaid: '산호 예복' };
export const wear = (who, o, v) => HERO[who].skirt ? v : { ...v, ...PANTS[o] };
export const wearName = (who, o, n) => HERO[who].skirt ? n : NAME[o] || n;
export const art = (who, o) => `./art/${who === 'naru' ? 'o' : who}_${o}.webp`;
export const call = (who, s) => who === 'naru' ? s : s.replaceAll('나루', HERO[who].n);
