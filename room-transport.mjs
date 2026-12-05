import { initialState, updateState } from './room-state.mjs';

const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function newCode() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => alphabet[byte & 31]).join('');
}

export function parseRoomCode(input) {
  const code = input.toUpperCase().replace(/[\s-]/g, '');
  if (!/^[A-HJ-NP-Z2-9]{16}$/.test(code)) throw new Error('Enter the full room code.');
  return code;
}

function alias(value) {
  const name = value.trim();
  if (!name || name.length > 24) throw new Error('Enter a display name of 1 to 24 characters.');
  return name;
}

// The caller supplies the Firebase modular SDK. Offline gameplay never loads it.
export async function connectRooms({ auth, database, signInAnonymously, ref, get, onValue, set, runTransaction, serverTimestamp }) {
  await auth.authStateReady();
  const user = auth.currentUser || (await signInAnonymously(auth)).user;
  const uid = user.uid;
  const roomRef = (code, child = '') => ref(database, 'rooms/' + parseRoomCode(code) + child);
  let connected = false;
  const stopConnection = onValue(ref(database, '.info/connected'), snapshot => {
    connected = snapshot.val() === true;
  });

  function requireConnection() {
    if (!connected) throw new Error('Waiting for the room connection. Try again when online.');
  }

  return {
    uid,
    disconnect: stopConnection,
    watchConnection: (receive) => onValue(ref(database, '.info/connected'), snapshot => receive(snapshot.val() === true)),
    watchRoom: (code, receive, denied) => onValue(roomRef(code), snapshot => receive(snapshot.val()), denied),
    watchRequest: (code, receive, denied) => onValue(roomRef(code, '/requests/' + uid), snapshot => receive(snapshot.val()), denied),

    async create(name) {
      requireConnection();
      const code = newCode();
      await set(roomRef(code), { host: uid, createdAt: serverTimestamp(), hostName: alias(name), state: initialState() });
      return code;
    },

    async alreadySeated(code) {
      try {
        const room = (await get(roomRef(code))).val();
        return room?.host === uid || room?.guest?.uid === uid;
      } catch (error) {
        if (/permission.denied/i.test(error.code || error.message)) return false;
        throw error;
      }
    },

    async requestSeat(code, name) {
      requireConnection();
      await set(roomRef(code, '/requests/' + uid), { name: alias(name) });
    },

    async approve(code, guestUid) {
      requireConnection();
      if (!/^[A-Za-z0-9_-]{1,128}$/.test(guestUid) || guestUid === uid) throw new Error('Choose a guest request.');
      const request = await get(roomRef(code, '/requests/' + guestUid));
      if (!request.exists()) throw new Error('That request is no longer available.');
      const seat = await runTransaction(roomRef(code, '/guest'), current => {
        if (current === null) return { uid: guestUid, name: request.val().name };
      }, { applyLocally: false });
      return seat.committed;
    },

    async dispatch(code, room, action) {
      requireConnection();
      const host = room.host === uid;
      const seat = host ? 0 : room.guest?.uid === uid ? 1 : -1;
      if (seat === -1) return false;
      const target = roomRef(code, '/state');
      // Prime a fresh session's reference before the first transaction callback.
      await get(target);
      const result = await runTransaction(target, state => updateState(state, { host, seat }, action), { applyLocally: false });
      return result.committed;
    }
  };
}
