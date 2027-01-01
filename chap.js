// 2장부터 5장까지의 진행을 하나로 묶어 main.js에 건넨다
import * as reef from './reef.js?v=151';
import * as vale from './vale.js?v=151';
import * as snow from './snow.js?v=151';
import * as deep from './deep.js?v=151';
import * as town from './town.js?v=151';
let G; const V = m => vale.isVale(m), N = m => snow.isSnow(m), D = m => deep.isDeep(m), ALL = [reef, vale, snow, deep];
export { town };
export { TALK } from './reefdata.js?v=151';
export const freshReef = () => ({ ...reef.freshReef(), ...vale.freshVale(), ...snow.freshSnow(), ...deep.freshDeep() }), isSea = m => reef.isSea(m) || V(m) || N(m) || D(m), isVale = V, isSnow = N, isDeep = D, under = deep.under, horn = deep.horn, melody = deep.melody, rideActs = deep.rideActs, soft = deep.soft, WH = deep.WH, isSub = m => ['canal', 'tide', 'cliff', 'shrine', 'lake', 'obs', 'slope', 'wreck', 'palace'].includes(m), charm = reef.charm, tea = vale.tea, hook = vale.hook, ember = snow.ember, onIce = snow.onIce, spa = snow.spa, dig = reef.dig, walled = reef.walled, shield = reef.shield, target = vale.target;
export const isKind = k => reef.isKind(k) || vale.isKind(k) || snow.isKind(k) || deep.isKind(k), isMid = k => reef.isMid(k) || vale.isMid(k) || snow.isMid(k) || deep.isMid(k), mesh = k => reef.mesh(k) || vale.mesh(k) || snow.mesh(k) || deep.mesh(k);
const of = f => deep.isKind(f.k) ? deep : snow.isKind(f.k) ? snow : vale.isKind(f.k) ? vale : reef;
export const tickFoe = (f, dt, o) => of(f).tickFoe(f, dt, o), guard = (f, by) => of(f).guard(f, by), wet = f => of(f).wet(f), blow = f => of(f).blow(f), arm = f => of(f).arm(f), tickMid = (f, dt) => of(f).tickMid(f, dt), midEnd = f => of(f).midEnd(f);
const now = () => D(G.map) ? deep : N(G.map) ? snow : V(G.map) ? vale : reef;
export const midDue = () => now().midDue(), startMid = () => now().startMid(), fill = () => ALL.forEach(c => c.fill()), acts = add => now().acts(add), sign = p => now().sign(p), blowProps = reef.blowProps;
export const cut = p => deep.cut(p) || snow.cut(p) || vale.cut(p) || reef.cut(p), tick = dt => ALL.forEach(c => c.tick(dt)), enterVillage = () => ALL.forEach(c => c.enterVillage()), villageActs = add => ALL.forEach(c => c.villageActs(add));
export const quest = () => deep.under() && deep.quest() || reef.quest() || vale.quest() || snow.quest() || deep.quest(), talkOps = id => ALL.flatMap(c => c.talkOps(id)), newDay = g => ALL.forEach(c => c.newDay(g));
export async function housed(id) { await reef.housed(id); vale.housed(id); snow.housed(id); deep.housed(id); }
export const init = g => { G = g; ALL.forEach(c => c.init(g)); }, adopt = S => ALL.forEach(c => c.adopt(S)), pool = () => ALL.flatMap(c => c.pool()), bosses = () => ALL.flatMap(c => c.bosses());
