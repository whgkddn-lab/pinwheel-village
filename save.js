// 저장: 마을 세 칸. 이 기기에 바로 적고, 쓸 수 있으면 계정 저장소에도 적어 다른 기기에서 잇는다.
const KEY = 'pinwheel-village-1', PICK = 'pinwheel-village-slot', keyOf = n => n === 1 ? KEY : `${KEY}-s${n}`, docOf = n => n === 1 ? 'saves/main' : `saves/s${n}`;
export const SLOTS = [1, 2, 3];
let db = null, busy = false, last = 0, slot = 1, timer; const wait = {}, ok = {}, far = {}; // ok: 계정에 적어도 되는 칸, far: 계정에서 읽은 것
try { const n = +localStorage.getItem(PICK); if (SLOTS.includes(n)) slot = n; } catch { }
export const works = () => { try { localStorage.setItem('pinwheel-try', '1'); localStorage.removeItem('pinwheel-try'); return true; } catch { return false; } };
export const cloud = () => !!db && !!ok[slot], current = () => slot;
export function select(n) { slot = n; try { localStorage.setItem(PICK, n); } catch { } }
export function local(n = slot) { try { return JSON.parse(localStorage.getItem(keyOf(n))); } catch { return null; } }
export function peek(n) { const a = local(n), b = far[n]; return a?.started && !(b?.started && b.saved > a.saved) ? a : b?.started ? b : null; }
export function put(S) { S.saved = Date.now(); const s = JSON.stringify(S); try { localStorage.setItem(keyOf(slot), s); } catch { } wait[slot] = s; push(); }
async function push() { const n = SLOTS.find(n => ok[n] && wait[n]); if (!db || busy || !n) return; clearTimeout(timer); const gap = 4000 - (Date.now() - last); if (gap > 0) { timer = setTimeout(push, gap); return; } busy = true; const s = wait[n]; delete wait[n]; let bad = false; try { await db.doc(docOf(n)).set({ t: JSON.parse(s).saved, json: s }); } catch { bad = true; wait[n] ||= s; } last = Date.now(); busy = false; timer = setTimeout(push, bad ? 5000 : 0); }
export async function link() { try { const d = await window.claude?.use?.('db'); if (!d) return; db = d; await Promise.all(SLOTS.map(async n => { try { const s = await d.doc(docOf(n)).get(); if (s.exists) far[n] = JSON.parse(s.data().json); else if (!s.metadata?.fromCache) far[n] = null; } catch { } })); } catch { } }
// 지금 칸의 계정 저장이 이 기기의 것보다 새것이면 돌려준다. 고를 때까지는 계정에 덮어쓰지 않는다
export function check() { const n = slot; if (!db || far[n] === undefined || ok[n]) return null; const mine = local(n), r = far[n]; if (r && (!mine || r.saved > mine.saved)) return { save: r, keep: () => { ok[n] = 1; push(); } }; ok[n] = 1; if (mine) { wait[n] ||= JSON.stringify(mine); push(); } return null; }
