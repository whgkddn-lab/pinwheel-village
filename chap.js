// 2장과 3장의 진행을 하나로 묶어 main.js에 건넨다
import * as reef from './reef.js?v=7';
import * as vale from './vale.js?v=7';
let G; const V = m => vale.isVale(m);
export { TALK } from './reefdata.js?v=7';
export const freshReef = () => ({ ...reef.freshReef(), ...vale.freshVale() }), isSea = m => reef.isSea(m) || V(m), isVale = V, isSub = m => ['canal', 'tide', 'cliff', 'shrine'].includes(m), charm = reef.charm, tea = vale.tea, hook = vale.hook, dig = reef.dig, walled = reef.walled, shield = reef.shield, target = vale.target;
export const isKind = k => reef.isKind(k) || vale.isKind(k), isMid = k => reef.isMid(k) || vale.isMid(k), mesh = k => reef.mesh(k) || vale.mesh(k);
const of = f => vale.isKind(f.k) ? vale : reef;
export const tickFoe = (f, dt, o) => of(f).tickFoe(f, dt, o), guard = (f, by) => of(f).guard(f, by), wet = f => of(f).wet(f), blow = f => of(f).blow(f), arm = f => of(f).arm(f), tickMid = (f, dt) => of(f).tickMid(f, dt), midEnd = f => of(f).midEnd(f);
const now = () => V(G.map) ? vale : reef;
export const midDue = () => now().midDue(), startMid = () => now().startMid(), fill = () => { reef.fill(); vale.fill(); }, acts = add => now().acts(add), sign = p => now().sign(p), blowProps = reef.blowProps;
export const cut = p => vale.cut(p) || reef.cut(p), tick = dt => { reef.tick(dt); vale.tick(dt); }, enterVillage = () => { reef.enterVillage(); vale.enterVillage(); }, villageActs = add => { reef.villageActs(add); vale.villageActs(add); };
export const quest = () => reef.quest() || vale.quest(), talkOps = id => [...reef.talkOps(id), ...vale.talkOps(id)], newDay = g => { reef.newDay(g); vale.newDay(g); };
export async function housed(id) { await reef.housed(id); vale.housed(id); }
export const init = g => { G = g; reef.init(g); vale.init(g); }, adopt = S => { reef.adopt(S); vale.adopt(S); }, pool = () => [...reef.pool(), ...vale.pool()], bosses = () => [...reef.bosses(), ...vale.bosses()];
