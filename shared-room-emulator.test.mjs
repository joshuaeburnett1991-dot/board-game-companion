// Run only against the local Auth and Realtime Database emulators; never production.
import assert from 'node:assert/strict';
import { initialSharedTurn, updateSharedTurn, ROOM_PROFILES } from './shared-turn-state.mjs';

const project = 'board-game-companion-86d3f';
const database = 'http://127.0.0.1:9000/';
const authUrl = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo';
const roomPath = 'tableRoomsV2/ABCDEFGHJKLMNPQ2';
const roomCode = n => 'tableRoomsV2/ABCDEFGHJKLMNPQ' + n;
const time = { '.sv': 'timestamp' };
const hostRole = { host: true, seat: 0 };

async function signin() {
  const response = await fetch(authUrl, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ returnSecureToken: true })
  });
  assert.equal(response.status, 200);
  return response.json();
}
async function db(path, account, method = 'GET', body, outcome = 'allow') {
  const url = new URL(path + '.json', database);
  url.searchParams.set('ns', project + '-default-rtdb');
  const headers = { 'Content-Type': 'application/json' };
  if (account === 'emulator-fixture-only') headers.Authorization = 'Bearer owner';
  else if (account?.idToken) url.searchParams.set('auth', account.idToken);
  const r = await fetch(url, { method, headers, body: JSON.stringify(body) });
  const raw = await r.text();
  if (outcome === 'deny') assert.ok([401,403].includes(r.status), method+' '+path+' should reject, got '+r.status+' '+raw);
  else assert.equal(r.status, 200, method+' '+path+' '+raw);
  return raw ? JSON.parse(raw) : null;
}

const [host, one, two, outsider] = await Promise.all([signin(), signin(), signin(), signin()]);
let state = initialSharedTurn('disney-villainous', 3);
const make = (s = state) => ({ host: host.localId, hostName: 'Host', createdAt: time, state: s });
const roomState = roomPath + '/state';
const req = account => roomPath + '/requests/' + account.localId;
const member = account => roomPath + '/members/' + account.localId;

await db('tableRoomsV2', host, 'GET', undefined, 'deny');
await db(roomPath, null, 'PUT', make(), 'deny');
await db(roomPath, outsider, 'PUT', make(), 'deny');
await db(roomPath, host, 'PUT', make({...state, revision:1}), 'deny');
await db(roomPath, host, 'PUT', make({...state, seats:2.5}), 'deny');
await db(roomPath, host, 'PUT', make({...state, phase:'finished', activeSeat:-1}), 'deny');
await db(roomPath, host, 'PUT', make({...state, cards:['secret']}), 'deny');
await db(roomPath, host, 'PUT', {...make(), members:{[one.localId]:{name:'Self-seated', seat:1}}}, 'deny');
await db(roomPath, host, 'PUT', {...make(), extra:'not accepted'}, 'deny');
await db(roomPath, host, 'PUT', make());
await db(roomPath, one, 'GET', undefined, 'deny');
await db(roomPath, null, 'GET', undefined, 'deny');
await db(roomPath+'/host', host, 'PUT', one.localId, 'deny');
await db(member(one), host, 'PUT', { name:'One', seat:1 }, 'deny');
await db(req(one), outsider, 'PUT', { name:'Forged' }, 'deny');
await db(req(one), one, 'PUT', { name:'One', hiddenHand:'do not sync' }, 'deny');
await db(req(one), one, 'PUT', { name:'One' });
await db(req(two), two, 'PUT', { name:'Two' });
await db(req(one), outsider, 'GET', undefined, 'deny');
assert.equal(await db(member(one), one), null);
await db(roomPath, one, 'GET', undefined, 'deny');
await db(member(one), one, 'PUT', { name:'One', seat:1 }, 'deny');
await db(member(one), host, 'PUT', { name:'Wrong', seat:1 }, 'deny');
await db(member(one), host, 'PUT', { name:'One', seat:0 }, 'deny');
await db(member(one), host, 'PUT', { name:'One', seat:3 }, 'deny');
await db(member(one), host, 'PUT', { name:'One', seat:1 });
await db(member(two), host, 'PUT', { name:'Two', seat:2 });
assert.equal((await db(roomPath, one)).members[two.localId].seat, 2);
assert.equal((await db(member(two), two)).name, 'Two');
await db(member(two), host, 'PUT', { name:'Two', seat:1 }, 'deny');
await db(req(one), one, 'PUT', { name:'Changed' }, 'deny');
await db(roomPath, outsider, 'GET', undefined, 'deny');
await db(roomState, host, 'DELETE', undefined, 'deny');
await db(roomState, host, 'PUT', {...state, revision:2}, 'deny');
await db(roomState, host, 'PUT', {...state, revision:1, seats:4}, 'deny');
await db(roomState, host, 'PUT', {...state, revision:1, game:'marvel-villainous'}, 'deny');
await db(roomState, host, 'PUT', {...state, revision:1, phase:'final'}, 'deny');
await db(roomState, host, 'PUT', {...state, revision:1, activeSeat:-1}, 'deny');
await db(roomState, host, 'PUT', {...state, revision:1, activeSeat:1.5}, 'deny');
await db(roomState, host, 'PUT', {...state, revision:1, paused:'no'}, 'deny');
let next = updateSharedTurn(state, hostRole, { type:'endTurn', revision:state.revision });
await db(roomState, one, 'PUT', next, 'deny');
await db(roomState, host, 'PUT', next);
await db(roomState, host, 'PUT', next, 'deny');
assert.deepEqual((await db(roomPath, two)).state, next);
await db(roomPath, outsider, 'DELETE', undefined, 'deny');
await db(roomPath, one, 'DELETE', undefined, 'deny');
await db(roomPath, host, 'DELETE');

// Each supported profile must accept its exact initial shape and reject a bad seat count.
let n=3;
for (const [game, p] of Object.entries(ROOM_PROFILES)) {
  const example = initialSharedTurn(game,p.counts.at(-1));
  const path = roomCode(String(n++));
  await db(path, host, 'PUT', make({...example,seats:p.counts.at(-1)+1}), 'deny');
  await db(path, host, 'PUT', make(example));
  assert.deepEqual((await db(path,host)).state,example);
  if (game==='wyrmspan') await db(path+'/state', host, 'PUT', {...example,revision:1,round:5}, 'deny');
  if (game==='happy-little-dinosaurs') await db(path+'/state', host, 'PUT', {...example,revision:1,phase:'reveal',activeSeat:0}, 'deny');
  await db(path, host, 'DELETE');
}
const expired = 'tableRoomsV2/ABCDEFGHJKLMNPQA';
await db(expired, 'emulator-fixture-only', 'PUT', {...make(),createdAt:Date.now()-86401000});
await db(expired, host, 'GET', undefined, 'deny');
await db(expired+'/requests/'+one.localId, one, 'PUT', {name:'Too late'}, 'deny');
await db(expired+'/state', host, 'PUT', next, 'deny');
await db(expired, host, 'DELETE');
console.log('Passed V2 Firebase emulator admission, multi-seat isolation, immutable profiles, host-only revision updates, unsupported states, and expiry.');
