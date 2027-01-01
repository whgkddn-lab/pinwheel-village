// 생활 요소의 이름과 숫자: 작물, 물고기, 조개, 요리, 가구, 옷, 하늘, 연애
import { ITEMS, CROPS, OBJ } from './data.js?v=151';
ITEMS.coin = ['냥', '#ffc83d'];
Object.assign(ITEMS, { s_carrot: ['당근 씨앗', '#f3c79a'], s_tomato: ['토마토 씨앗', '#f3a08c'], s_corn: ['옥수수 씨앗', '#f0dc8a'], s_melon: ['수박 씨앗', '#9fc77f'], carrot: ['당근', '#f5873c'], tomato: ['토마토', '#ea4b3c'], corn: ['옥수수', '#f7d34a'], melon: ['수박', '#3f9a55'] });
Object.assign(CROPS, { carrot: { days: 2, give: 2 }, tomato: { days: 3, give: 3 }, corn: { days: 3, give: 2 }, melon: { days: 4, give: 2 } });
export const PRICE = { wood: 2, stone: 2, orb: 5, radish: 12, pumpkin: 22, berry: 15, carrot: 16, tomato: 18, corn: 28, melon: 52 };
export const SEEDS = { radish: 5, berry: 10, pumpkin: 12, carrot: 8, tomato: 14, corn: 15, melon: 26 };
// 물고기: 이름, 색, 곳(sea 바다, pond 숲 연못, marsh 습지), 때(d 낮, n 밤, 빈칸 언제나), 드문 정도 1~4, 값, 크기 [작게, 크게]
export const FISH = {
  jack: ['전갱이', '#8fb8c8', 'sea', '', 1, 18, [15, 35]], mackerel: ['고등어', '#4f8fb0', 'sea', '', 1, 22, [25, 50]], flat: ['가자미', '#b99a6c', 'sea', 'd', 1, 26, [20, 45]], squid: ['오징어', '#f0c4c0', 'sea', 'n', 1, 28, [18, 40]],
  puffer: ['복어', '#f2dc8a', 'sea', 'd', 2, 48, [15, 40]], bream: ['도미', '#f08a82', 'sea', 'd', 2, 58, [30, 80]], hairtail: ['갈치', '#dfe8f0', 'sea', 'n', 2, 55, [60, 140]], octo: ['문어', '#c8574f', 'sea', '', 2, 62, [40, 110]],
  tuna: ['참치', '#3b5f94', 'sea', 'd', 3, 150, [90, 220]], manta: ['별무늬 가오리', '#5b6fc0', 'sea', 'n', 3, 165, [90, 240]], sail: ['달빛 돛새치', '#8d7cf0', 'sea', 'n', 4, 480, [180, 330]],
  crucian: ['붕어', '#a8a05c', 'pond', '', 1, 16, [10, 30]], loach: ['미꾸라지', '#8a7350', 'pond', '', 1, 18, [8, 20]], carp: ['잉어', '#e88f4c', 'pond', 'd', 2, 46, [30, 80]], sweet: ['은어', '#b9dcc0', 'pond', 'd', 2, 50, [12, 28]], mandarin: ['쏘가리', '#c9a640', 'pond', 'n', 3, 130, [25, 60]], king: ['이끼 용왕잉어', '#3fae7c', 'pond', '', 4, 420, [90, 160]],
  cat: ['메기', '#6d6a7a', 'marsh', '', 1, 30, [30, 90]], snake: ['가물치', '#5f7a52', 'marsh', 'd', 2, 60, [35, 90]], eel: ['뱀장어', '#4c5a78', 'marsh', 'n', 2, 78, [40, 100]], firefish: ['반딧불붕어', '#c8f070', 'marsh', 'n', 3, 140, [8, 18]], lotus: ['연꽃 철갑상어', '#f0a8c8', 'marsh', 'd', 4, 450, [110, 210]],
};
export const SHELL = { clam: ['바지락', '#d8c8a8', 10], conch: ['소라', '#e8a878', 18], scallop: ['가리비', '#f0a0a8', 20], glass: ['바다 유리', '#8fdcd0', 30], starf: ['불가사리', '#f58a5a', 24], pearl: ['진주', '#f6f0ff', 120] };
for (const k in FISH) { ITEMS[k] = [FISH[k][0], FISH[k][1]]; PRICE[k] = FISH[k][5]; } for (const k in SHELL) { ITEMS[k] = [SHELL[k][0], SHELL[k][1]]; PRICE[k] = SHELL[k][2]; }
// 요리: '#fish'와 '#shell'은 아무 물고기, 아무 조개. heal은 반 칸 단위, up은 힘이 세지는 초
export const DISH = {
  d_kimchi: { n: '무김치', c: '#f0776a', cost: { radish: 2 }, p: 36, heal: 3 }, d_jam: { n: '딸기잼', c: '#d93a55', cost: { berry: 3 }, p: 66, heal: 4 }, d_grill: { n: '생선구이', c: '#c98f52', cost: { '#fish': 1 }, p: 44, heal: 4 }, d_clam: { n: '조개탕', c: '#d8e4dc', cost: { '#shell': 2, radish: 1 }, p: 66, heal: 5 },
  d_jeon: { n: '호박전', c: '#f0b64a', cost: { pumpkin: 2 }, p: 66, heal: 5 }, d_cornbread: { n: '옥수수빵', c: '#f2cf6a', cost: { corn: 2 }, p: 86, heal: 5, up: 20 }, d_stew: { n: '토마토 스튜', c: '#e2583e', cost: { tomato: 3, carrot: 1 }, p: 104, heal: 6, up: 30 }, d_spicy: { n: '매운탕', c: '#e04a2a', cost: { '#fish': 2, radish: 2 }, p: 105, heal: 6, up: 40 },
  d_cake: { n: '당근 케이크', c: '#f3a86a', cost: { carrot: 3, berry: 1 }, p: 98, heal: 6 }, d_punch: { n: '수박화채', c: '#f58a94', cost: { melon: 1, berry: 2 }, p: 128, heal: 7 }, d_pajeon: { n: '해물파전', c: '#d8b45a', cost: { squid: 1, '#shell': 1, corn: 1 }, p: 112, heal: 7, up: 30 }, d_eel: { n: '장어덮밥', c: '#8a5230', cost: { eel: 1, carrot: 1 }, p: 150, heal: 8, up: 60 },
  d_bream: { n: '도미찜', c: '#f3988e', cost: { bream: 1, radish: 2, tomato: 1 }, p: 160, heal: 8, up: 40 }, d_sushi: { n: '참치초밥', c: '#e87a80', cost: { tuna: 1, corn: 1 }, p: 270, heal: 10, up: 60 }, d_feast: { n: '바람개비 잔칫상', c: '#ffd166', cost: { d_jeon: 1, d_grill: 1, d_cake: 1, melon: 1 }, p: 420, heal: 20, up: 90 },
};
for (const k in DISH) { ITEMS[k] = [DISH[k].n, DISH[k].c]; PRICE[k] = DISH[k].p; }
// 집 안 가구. warm은 아늑함, lay 0 바닥에 서는 것, 1 깔개, 2 벽에 거는 것
const F = (n, w, d, warm, coin, o = {}) => ({ n, w, d, warm, tab: '가구', cost: { coin }, in: 1, lay: 0, ...o }), R = (n, w, d, warm, coin) => F(n, w, d, warm, coin, { tab: '깔개', lay: 1, flat: 1 }), H = (n, w, warm, coin, o) => F(n, w, 1, warm, coin, { tab: '벽걸이', lay: 2, flat: 1, ...o });
Object.assign(OBJ, {
  i_bed: F('나무 침대', 2, 2, 4, 120, { act: 'bed' }), i_cloud: F('구름 침대', 2, 2, 14, 900, { act: 'bed' }), i_double: F('둘이 쓰는 침대', 3, 2, 20, 1200, { act: 'bed', need: 'wed' }), i_table: F('둥근 탁자', 2, 2, 4, 90), i_chair: F('나무 의자', 1, 1, 2, 40), i_sofa: F('폭신한 소파', 2, 1, 8, 320), i_book: F('책장', 2, 1, 7, 260), i_closet: F('옷장', 2, 1, 6, 220, { act: 'closet' }),
  i_stove: F('부엌 화덕', 2, 1, 9, 380, { act: 'stove' }), i_lamp: F('종이 등', 1, 1, 5, 140), i_plant: F('큰 화분', 1, 1, 3, 70), i_tank: F('어항', 2, 1, 11, 520), i_fire: F('벽난로', 2, 1, 13, 780), i_piano: F('작은 피아노', 2, 1, 14, 980, { act: 'piano' }), i_clock: F('괘종시계', 1, 1, 9, 460), i_mill: F('장난감 풍차', 1, 1, 6, 210), i_doll: F('포롱 인형', 1, 1, 7, 240), i_chest: F('보물 상자', 1, 1, 8, 360), i_trophy: F('별 트로피', 1, 1, 15, 1100, { need: 'boss' }),
  i_r1: R('빨간 둥근 깔개', 3, 3, 5, 130), i_r2: R('바다 줄무늬 깔개', 3, 2, 5, 150), i_r3: R('별밤 깔개', 4, 3, 10, 480), i_r4: R('꽃잎 깔개', 2, 2, 6, 230),
  i_w1: H('바다 그림', 2, 4, 110), i_w2: H('말린 꽃다발', 1, 3, 60), i_w3: H('벽 선반', 2, 5, 170), i_w4: H('둥근 창', 2, 7, 300), i_w5: H('물고기 탁본', 2, 8, 350), i_w6: H('결혼 사진', 1, 15, 300, { need: 'wed' }),
  fount: { n: '분수', w: 3, d: 3, warm: 20, tab: '장식', cost: { coin: 900, stone: 20 } }, swing: { n: '그네', w: 2, d: 1, warm: 8, tab: '장식', cost: { coin: 280, wood: 6 } }, clockt: { n: '시계탑', w: 2, d: 2, warm: 24, tab: '장식', cost: { coin: 1500, stone: 20 } }, boat: { n: '조각배', w: 3, d: 1, warm: 10, tab: '장식', cost: { coin: 360, wood: 8 } }, startree: { n: '별빛 나무', w: 1, d: 1, warm: 9, tab: '장식', cost: { coin: 420, orb: 5 } },
});
export const WALLS = { cream: ['크림 벽지', 0, '#fbf0da', '#eedcb8'], mint: ['박하 벽지', 200, '#d4efe2', '#a9d9c6'], rose: ['장미 벽지', 260, '#fbdcdc', '#f0b0b4'], sky: ['하늘 벽지', 260, '#d3e8f8', '#a6cdea'], wood: ['통나무 벽', 380, '#d9a86c', '#b98154'], night: ['별밤 벽지', 700, '#4a5490', '#ffe07a'] };
export const FLOORS = { oak: ['참나무 바닥', 0, '#d8aa72', '#c4935c'], light: ['자작나무 바닥', 200, '#eed9b4', '#dcc296'], tile: ['바둑판 바닥', 300, '#f3efe6', '#9fc4c0'], dark: ['호두나무 바닥', 300, '#8f6244', '#7a5238'], tatami: ['돗자리 바닥', 340, '#c9d19a', '#a9b377'], cloud: ['구름 바닥', 700, '#eef6ff', '#cfe3f8'] };
export const ROOMS = [[10, 8, 0], [12, 9, 1500], [14, 10, 4000]];
export const COZY = [[30, { coin: 200 }], [70, { coin: 400, orb: 15 }], [120, { coin: 600 }, 1], [200, { coin: 1500, orb: 40 }, 1]];
// 옷: LOOKS.naru에 덮어쓰는 색과 부품
export const OUTFIT = {
  travel: ['여행 옷', 0, {}], farm: ['농부 작업복', 180, { top: '#e8604f', leg: '#4d6a9e', skirt: 0, belt: 0, bib: '#4d6a9e', scarf: '#ffd166' }], sailor: ['바닷가 세일러', 320, { top: '#ffffff', skirt: '#3f6fb0', belt: '#ffd166', scarf: '#3f6fb0', leg: '#ffe0c4', shoe: '#3f6fb0' }], hanbok: ['봄빛 한복', 520, { top: '#ffe9a8', skirt: '#f07f98', long: 1, belt: 0, scarf: '#ffffff', leg: '#ffffff', shoe: '#f07f98' }], rain: ['노란 우비', 360, { top: '#ffd23f', skirt: '#ffd23f', belt: 0, scarf: '#ffe98a', leg: '#7a6a94', shoe: '#e0593f', cape: '#ffd23f' }],
  snow: ['눈토끼 외투', 560, { top: '#f4f8ff', skirt: '#f4f8ff', belt: '#9cc4ea', scarf: '#9cc4ea', leg: '#7f93b8', shoe: '#ffffff', fur: '#ffffff' }], bee: ['꿀벌 옷', 480, { top: '#ffcf3a', skirt: '#4a3a30', belt: '#4a3a30', scarf: '#4a3a30', leg: '#4a3a30', shoe: '#ffcf3a', wings: 1 }], pajama: ['구름 잠옷', 450, { top: '#a9cdea', skirt: 0, belt: 0, scarf: '#ffffff', leg: '#a9cdea', shoe: '#ffffff', dots: '#ffffff' }], star: ['별밤 마법옷', 900, { top: '#4a4f9c', skirt: '#4a4f9c', long: 1, belt: '#ffe07a', scarf: '#8d7cf0', leg: '#33386f', shoe: '#ffe07a', cape: '#5f55b8', dots: '#ffe07a' }], party: ['축제 드레스', 1200, { top: '#ef6f8f', skirt: '#ffd0dc', long: 1, belt: '#ffd166', scarf: '#ffd0dc', leg: '#ffffff', shoe: '#ef6f8f', dots: '#ffffff' }],
  hero: ['바람 용사 옷', 1500, { top: '#e9f7f3', skirt: '#2f9c8f', belt: '#ffd166', scarf: '#ff6f5e', leg: '#2b5f66', shoe: '#ffd166', cape: '#2f9c8f' }, 'boss'], wedding: ['결혼 예복', 0, { top: '#ffffff', skirt: '#ffffff', long: 1, belt: '#ffe3ea', scarf: '#ffe3ea', leg: '#ffffff', shoe: '#ffffff', dots: '#ffd166', veil: 1 }, 'wed'],
};
export const ACC = { none: ['장식 없음', 0], straw: ['밀짚모자', 90], ribbon: ['큰 리본', 120], flower: ['꽃관', 180], bunny: ['토끼 귀', 260], cat: ['고양이 귀', 260], glasses: ['둥근 안경', 200], witch: ['마법 모자', 420], crown: ['작은 왕관', 1600] };
export const HAIR = [['꿀빛', '#f2bd5e', '#ffdf93'], ['밤색', '#8a5234', '#b5764a'], ['먹빛', '#3d3a48', '#6a657c'], ['벚꽃빛', '#ee91aa', '#ffc4d2'], ['바다빛', '#4f9fc0', '#9fdcea'], ['은빛', '#cfd3e2', '#f4f6ff']];
export const RODS = [null, ['대나무 낚싯대', 0], ['단단한 낚싯대', 600], ['별빛 낚싯대', 2400]];
// 하늘 친구: 이름, 색, 설명
export const SKYF = { bird: ['종이새', '#ffffff', '낮 하늘을 줄지어 난다'], whale: ['구름고래', '#a8d4f0', '아주 천천히 헤엄친다'], fishy: ['바람 물고기', '#8fe0c8', '바람길을 따라 떼 지어 난다'], owl: ['별부엉이', '#8d7cf0', '밤에만 보인다'], drake: ['꼬마 비구름 용', '#f0a0b8', '아주 가끔 나타난다'] };
export const AGE = { naru: 24, duri: 27, ara: 28, byeol: 26 };
export const LOVES = { duri: ['berry', 'd_cornbread', 'd_cake', 'carp'], ara: ['pumpkin', 'd_eel', 'd_spicy', 'glass'], byeol: ['radish', 'd_punch', 'bream', 'pearl'] };
export const CONFESS = {
  duri: [['naru', '두리 씨. 이 꽃, 받아 줄래요? 친구로서가 아니라… 좋아해요.'], ['duri', '어, 어어? 나, 나를? 흙투성이인데?'], ['naru', '흙투성이라서 좋은 거예요.'], ['duri', '…나도 좋아해. 네가 숲에 가면 저녁까지 밭을 세 번이나 다시 갈았어.'], ['duri', '이 꽃, 제일 볕 좋은 데 심을게. 우리 같이 키우자.']],
  ara: [['naru', '아라 씨, 할 말이 있어요. 저, 아라 씨를 좋아해요.'], ['ara', '…망치 떨어뜨릴 뻔했잖아.'], ['naru', '대답은 천천히 해도 돼요.'], ['ara', '천천히는 무슨. 쇠는 뜨거울 때 두드리는 거야. 나도 좋아한다.'], ['ara', '웃지 마. 얼굴이 빨간 건 화덕 때문이니까.']],
  byeol: [['naru', '한별 씨, 오늘은 밥 말고 이걸 가져왔어요.'], ['byeol', '별꽃이네. …나루, 이 꽃이 무슨 뜻인지 알고 주는 거지?'], ['naru', '알아요. 좋아한다는 뜻이잖아요.'], ['byeol', '매일 네 그릇에만 고명을 하나 더 얹었는데, 이제 들켜도 되겠다.'], ['byeol', '나도 좋아해. 오늘부터는 마주 앉아서 먹자.']],
};
// 데이트: 곳마다 [제목, 자리, 때] 그리고 이웃마다 처음 가는 장면
export const DATES = { sea: ['바닷가 걷기', [-6, 13.6]], mill: ['풍차 아래 도시락', [3.4, -5]], fly: ['하늘 날기', [0, 2]], star: ['별 보기', [6, 12.6]] };
export const DATE = {
  duri: { sea: [['duri', '바다는 밭이랑 비슷해. 매일 다른데 매일 거기 있잖아.'], ['naru', '두리 씨도 그래요. 매일 다른 얘기를 하고, 매일 여기 있고.'], ['duri', '…손, 잡아도 돼? 방금 씻었어. 두 번.']], mill: [['duri', '짠! 내가 싼 도시락이야. 무밥, 무전, 무조림.'], ['naru', '전부 무네요?'], ['duri', '사랑도 한 우물이랬어!']], fly: [['duri', '으아아, 나 땅에서 떨어진 거 처음이야!'], ['naru', '눈 떠 봐요. 두리 씨 밭이 보여요.'], ['duri', '와… 우리 밭이 초록색 이불 같다. 너랑 보니까 더.']], star: [['duri', '저 별은 씨앗 같고, 저건 쟁기 같아.'], ['naru', '저기 두 개 붙어 있는 건요?'], ['duri', '저건… 너랑 나로 하자.']] },
  ara: { sea: [['ara', '소금 바람은 쇠에 안 좋아. 녹이 슬거든.'], ['naru', '그럼 돌아갈까요?'], ['ara', '누가 돌아가재. 녹슬면 닦으면 되지. 조금 더 걷자.']], mill: [['ara', '도시락은… 조금 탔다. 불 조절은 잘하는 줄 알았는데.'], ['naru', '맛있어요. 바삭해서.'], ['ara', '거짓말도 할 줄 아네. …다 먹어 줘서 고맙다.']], fly: [['ara', '내가 만든 날개니까 떨어질 일은 없어. 그러니까 꽉 잡아.'], ['naru', '떨어질 일이 없는데 왜 꽉 잡아요?'], ['ara', '…잡으라면 잡아.']], star: [['ara', '할아버지가 그랬지. 별은 하늘 대장간에서 튄 불똥이라고.'], ['naru', '예쁜 말이네요.'], ['ara', '하나 떨어지면 주워서 네 반지를… 아니다. 못 들은 걸로 해.']] },
  byeol: { sea: [['byeol', '파도 소리가 국 끓는 소리 같지 않아?'], ['naru', '배고파서 그런 거 아니에요?'], ['byeol', '들켰네. 돌아가면 둘이 먹을 만큼만 끓이자. 딱 둘이.']], mill: [['byeol', '오늘 도시락은 세 단이야. 네가 좋아한다고 한 번이라도 말한 건 다 넣었어.'], ['naru', '전부 기억하고 있었어요?'], ['byeol', '맛있다는 네 얼굴은 하나도 안 잊어버려.']], fly: [['byeol', '구름은 무슨 맛일까? 늘 궁금했어.'], ['naru', '한 입 먹어 봐요.'], ['byeol', '…차갑고 조금 달아. 옆에 네가 있어서 그런가.']], star: [['byeol', '식당이 망한 날에도 이렇게 별이 많았어. 그때는 하나도 안 예뻤는데.'], ['naru', '오늘은요?'], ['byeol', '오늘은 전부 설탕 같아.']] },
};
export const PROPOSE = {
  duri: [['naru', '두리 씨, 나랑 같은 집에서 살래요? 평생이요.'], ['duri', '반지…? 잠깐, 나 울어도 돼? 벌써 울고 있지만!'], ['duri', '응. 할게! 결혼할게! 매일 아침 제일 싱싱한 걸 뽑아다 줄게!']],
  ara: [['naru', '아라 씨, 저랑 결혼해 주세요.'], ['ara', '…바보. 반지는 대장장이가 만드는 건데 먼저 가져오면 어떡해.'], ['ara', '좋아. 네 반지는 내가 만든다. 세상에서 제일 안 부러지는 걸로. 그러니까, 그래. 결혼하자.']],
  byeol: [['naru', '한별 씨, 앞으로의 밥도 전부 같이 먹고 싶어요. 결혼해 줄래요?'], ['byeol', '그 말, 내가 하려고 케이크 안에 반지를 숨겨 뒀는데!'], ['byeol', '당연히 좋지. 이제 "다녀왔습니다"를 매일 들을 수 있겠다.']],
};
export const VOW = {
  duri: [['duri', '나 두리는, 비가 오나 가뭄이 드나 나루의 옆을 지키겠습니다! 거름처럼!'], ['naru', '거름은 좀… 하지만 좋아요. 저도 늘 옆에 있을게요.']],
  ara: [['ara', '나 아라는, 나루가 무뎌지면 갈아 주고, 부러지면 이어 붙이겠다.'], ['naru', '저도 아라 씨의 불이 꺼지지 않게 바람을 불어 줄게요.']],
  byeol: [['byeol', '나 한별은, 나루가 배고픈 채로 잠드는 날이 없게 하겠습니다.'], ['naru', '저는 한별 씨의 솥이 식을 틈이 없게 할게요.']],
};
export const SPOUSE = {
  duri: ['잘 잤어? 아침 이슬 묻은 걸로 골라 왔어.', '네 신발 옆에 내 장화가 있는 게 아직도 신기해.', '오늘 숲에 가? 도시락에 무 넣었어. 많이.'], ara: ['일어났어? 연장은 다 손봐 뒀다.', '코 골더라. …귀여웠다는 뜻이야.', '다치지 말고 와. 기다리는 거, 생각보다 힘드니까.'], byeol: ['아침 다 됐어. 따뜻할 때 먹자.', '오늘 국은 네 생각 하면서 끓였어. 어제도 그랬지만.', '다녀와. 저녁은 네가 좋아하는 걸로 할게.'],
};
export const LOVER = { duri: '왔구나! 방금 네 생각 하고 있었어. 진짜야!', ara: '…왔어? 기다린 건 아니고.', byeol: '어서 와, 내 제일 소중한 손님.' };
