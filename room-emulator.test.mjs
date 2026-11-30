import assert from 'node:assert/strict';
import { initialState, updateState } from './room-state.mjs';

const project = 'board-game-companion-86d3f';
const code = 'ABCDEFGHJKLMNPQR';
const room = 'rooms/' + code;
const authUrl = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo';
const db = 'http://127.0.0.1:9000/';
const guestRole = { host: false, seat: 1 };
const hostRole = { host: true, seat: 0 };

async function signIn() {
  const response = await fetch(authUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }) });
  assert.equal(response.status, 200);
  return response.json();
}
async function request(path, user, method = 'GET', body, expected = 200) {
  const url = new URL(path + '.json', db);
  url.searchParams.set('ns', project + '-default-rtdb');
  if (user) url.searchParams.set('auth', user.idToken);
  const response = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const raw = await response.text();
  if (expected === 401) assert.ok([401,403].includes(response.status), method + ' ' + path + ' expected deny, got ' + response.status);
  else assert.equal(response.status, expected, method + ' ' + path + ' ' + raw);
  return raw ? JSON.parse(raw) : null;
}

const [host, guest, outsider] = await Promise.all([signIn(), signIn(), signIn()]);
let state = initialState();
await request(room, null, 'GET', undefined, 401);
await request(room, host, 'PUT', { host: host.localId, hostName: 'Host', createdAt: { '.sv': 'timestamp' }, state });
await request('rooms', host, 'GET', undefined, 401);
await request(room, guest, 'GET', undefined, 401);
const application = room + '/requests/' + guest.localId;
await request(application, guest, 'PUT', { name: 'Guest' });
await request(application, outsider, 'GET', undefined, 401);
await request(room, guest, 'GET', undefined, 401);
await request(room + '/guest', host, 'PUT', { uid: guest.localId, name: 'Guest' });
assert.equal((await request(room, guest)).guest.uid, guest.localId);
await request(room, outsider, 'GET', undefined, 401);
const target = room + '/state';
await request(target, guest, 'PUT', { ...state, phase: 1, revision: 1 }, 401);
for (let i = 0; i < 4; i++) {
  state = updateState(state, hostRole, { type: 'advance', revision: state.revision });
  await request(target, host, 'PUT', state);
  assert.deepEqual((await request(room, guest)).state, state);
}
const current = state;
state = updateState(state, guestRole, { type: 'advance', revision: state.revision });
await request(target, guest, 'PUT', state);
await request(target, guest, 'PUT', current, 401);
await request(target, guest, 'PUT', { ...state, phase: 3, revision: state.revision + 1 }, 401);
state = updateState(state, hostRole, { type: 'pause', paused: true, revision: state.revision });
await request(target, host, 'PUT', state);
await request(target, guest, 'PUT', { ...state, phase: 2, revision: state.revision + 1 }, 401);
state = updateState(state, hostRole, { type: 'correct', revision: state.revision, activeSeat: 0, round: 2, phase: 2, ap: 1, gold0: 4, gold1: 2 });
await request(target, host, 'PUT', state);
assert.deepEqual((await request(room, guest)).state, state);
await request(room, guest, 'DELETE', undefined, 401);
await request(room, host, 'DELETE');
console.log('Passed emulator room admission, isolation, turn changes, stale revisions, pause, correction, and host deletion.');
