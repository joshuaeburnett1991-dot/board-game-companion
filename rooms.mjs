import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, signInAnonymously, connectAuthEmulator } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getDatabase, ref, get, onValue, set, runTransaction, serverTimestamp, connectDatabaseEmulator } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js';
import { connectRooms, parseRoomCode } from './room-transport.mjs?v=invite2';
import { phases } from './room-state.mjs';

const app = initializeApp({
  apiKey: 'AIzaSyAq2UozR84T3-cu7CHw7UfJ-rIc6Hb8uRc',
  authDomain: 'board-game-companion-86d3f.firebaseapp.com',
  databaseURL: 'https://board-game-companion-86d3f-default-rtdb.firebaseio.com',
  projectId: 'board-game-companion-86d3f',
  appId: '1:136471129732:web:49fcec594101a0ace05cd1'
});
const auth = getAuth(app);
const database = getDatabase(app);
if (['localhost', '127.0.0.1'].includes(location.hostname)) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectDatabaseEmulator(database, '127.0.0.1', 9000);
}

const el = id => document.getElementById(id);
const msg = text => { el('notice').textContent = text; };
const storageKey = 'bgc-room-code-v1';
let transport, online = false, busy = false, code = '', room = null;
const invitedCode = new URLSearchParams(location.hash.slice(1)).get('room');
const pendingKey = storageKey + '-pending';
function pending(value) {
  try { if(value) localStorage.setItem(pendingKey,value); else localStorage.removeItem(pendingKey); } catch {}
}
let unsubscribe, approvalTimer, expiresTimer, correctionRevision;
const controls = ['advance', 'spend', 'addGold', 'removeGold'];

function remember(value) {
  try {
    if (value) localStorage.setItem(storageKey, value);
    else localStorage.removeItem(storageKey);
  } catch {}
}

function render() {
  el('connection').textContent = online ? 'Connected' : 'Reconnecting…';
  el('lobby').hidden = Boolean(code);
  el('room').hidden = !code;
  for (const id of ['create', 'join', 'resume']) el(id).disabled = !online || busy;
  el('leave').disabled = busy;
  el('resume').hidden = !el('invite').value.trim();
  if (!code) return;

  el('code').textContent = code.match(/.{4}/g).join('-');
  const host = room?.host === transport?.uid;
  const ready = Boolean(room?.guest);
  el('waiting').textContent = !room ? 'Waiting for access. The host must approve your seat.' :
    ready ? room.hostName + ' and ' + room.guest.name : 'Share the code with one player, then approve their request.';
  const requests = el('requests');
  requests.replaceChildren();
  if (host && !ready) {
    for (const [uid, request] of Object.entries(room.requests || {})) {
      const button = document.createElement('button');
      button.textContent = 'Approve ' + request.name;
      button.disabled = !online || busy;
      button.onclick = () => perform(async () => {
        if (!await transport.approve(code, uid)) msg('A seat has already been approved.');
      });
      requests.append(button);
    }
  }
  el('table').hidden = !ready;
  if (!ready) return;

  const state = room.state;
  const canAct = online && !busy && !state.paused && (host || state.activeSeat === 1);
  el('turn').textContent = (state.activeSeat === 0 ? room.hostName : room.guest.name) + '’s turn';
  el('phase').textContent = 'Round ' + state.round + ' · ' + phases[state.phase] + (state.paused ? ' · Paused' : '');
  el('counters').textContent = state.ap + ' AP left · Gold: ' + state.gold0 + ' / ' + state.gold1 + ' (host / guest)';
  el('advance').textContent = state.phase === 3 ? 'End turn' : 'Next phase';
  for (const id of controls) el(id).disabled = !canAct;
  el('spend').disabled ||= state.phase !== 1 || !state.ap;
  el('addGold').disabled ||= state.phase !== 2 || state['gold' + state.activeSeat] === 12;
  el('removeGold').disabled ||= state.phase !== 2 || state['gold' + state.activeSeat] === 0;
  el('pause').hidden = !host;
  el('pause').disabled = !online || busy;
  el('pause').textContent = state.paused ? 'Resume play' : 'Pause room';
  el('corrections').hidden = !host;
  el('apply').disabled = !online || busy;
}

function stopWatching() {
  unsubscribe?.();
  unsubscribe = undefined;
  clearTimeout(approvalTimer);
  clearTimeout(expiresTimer);
}

function leave() {
  stopWatching();
  room = null;
  code = '';
  remember('');
  pending('');
  render();
}

function watch(requestPending = false) {
  stopWatching();
  const target = code;
  unsubscribe = transport.watchRoom(target, value => {
    if (code !== target) return;
    if (!value) {
      leave();
      msg('The room is no longer available.');
      return;
    }
    room = value;
    pending('');
    remember(target);
    clearTimeout(expiresTimer);
    expiresTimer = setTimeout(() => {
      leave();
      msg('This room has expired.');
    }, Math.max(0, value.createdAt + 86400000 - Date.now()));
    render();
  }, error => {
    if (code !== target) return;
    if (requestPending && /permission.denied/i.test(error.code || error.message)) {
      approvalTimer = setTimeout(() => watch(true), 3000);
      return;
    }
    leave();
    msg('This room is unavailable or your seat has not been approved.');
  });
}

async function perform(task) {
  if (busy || !online) return;
  busy = true;
  msg('');
  render();
  try { await task(); }
  catch (error) {
    msg(/permission.denied/i.test(error.code || error.message) ?
      'Room access was denied. Check the room code and approval status.' : error.message);
  } finally {
    busy = false;
    render();
  }
}

async function dispatch(type, patch = {}, revision = room?.state.revision) {
  if (!room) return;
  const accepted = await transport.dispatch(code, room, { type, ...patch, revision });
  if (!accepted) msg('The room has changed. Review the latest turn before trying again.');
}

el('create').onclick = () => perform(async () => {
  code = await transport.create(el('alias').value.trim() || 'Host');
  watch();
});
el('lobby').onsubmit = event => {
  event.preventDefault();
  perform(async () => {
    const target = parseRoomCode(el('invite').value);
    if (await transport.alreadySeated(target)) {
      code = target;
      watch();
      return;
    }
    await transport.requestSeat(target, el('alias').value.trim() || 'Guest');
    remember(target);
    pending(target);
    code = target;
    watch(true);
  });
};
el('resume').onclick = () => perform(async () => {
  code = parseRoomCode(el('invite').value);
  watch();
});
el('invite').oninput = render;
el('leave').onclick = leave;
const share = document.createElement('button');
share.textContent = 'Copy guest invite link';
el('copy').after(share);
share.onclick = async () => {
  const invite = new URL(location.href);
  invite.hash = new URLSearchParams({room:code}).toString();
  try { await navigator.clipboard.writeText(invite.href); msg('Guest invite link copied.'); }
  catch { msg(invite.href); }
};
el('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(code); msg('Room code copied.'); }
  catch { msg('Select the room code above to copy it.'); }
};
el('advance').onclick = () => perform(() => dispatch('advance'));
el('spend').onclick = () => perform(() => dispatch('spendAction'));
el('addGold').onclick = () => perform(() => dispatch('gold', { delta: 1 }));
el('removeGold').onclick = () => perform(() => dispatch('gold', { delta: -1 }));
el('pause').onclick = () => perform(() => dispatch('pause', { paused: !room.state.paused }));
el('corrections').ontoggle = () => {
  if (!el('corrections').open || !room) return;
  const state = room.state;
  correctionRevision = state.revision;
  for (const field of ['activeSeat', 'round', 'phase', 'ap', 'gold0', 'gold1']) {
    el('correct').elements[field].value = state[field];
  }
};
el('correct').onsubmit = event => {
  event.preventDefault();
  const patch = Object.fromEntries(Array.from(new FormData(el('correct')), ([key, value]) => [key, Number(value)]));
  perform(async () => {
    await dispatch('correct', patch, correctionRevision);
    el('corrections').open = false;
  });
};

connectRooms({ auth, database, signInAnonymously, ref, get, onValue, set, runTransaction, serverTimestamp })
  .then(session => {
    transport = session;
    transport.watchConnection(connected => {
      online = connected;
      render();
    });
    try {
      const previous = localStorage.getItem(storageKey);
      if (invitedCode && parseRoomCode(invitedCode) !== previous) {
        el('invite').value = parseRoomCode(invitedCode);
        msg('Your invitation is ready. Choose Request a seat to join.');
        render();
      } else if (previous) {
        code = parseRoomCode(previous);
        el('invite').value = code;
        watch(localStorage.getItem(pendingKey) === code);
      }
    } catch {}
  })
  .catch(error => {
    el('connection').textContent = 'Connection unavailable';
    msg(error.message);
  });
