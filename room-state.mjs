// Shared public state for the two-player base game.
export const phases = Object.freeze(['Daybreak', 'Actions', 'Markets', 'Hand cleanup']);

export function initialState() {
  return { revision: 0, activeSeat: 0, round: 1, phase: 0, ap: 4, gold0: 0, gold1: 3, paused: false };
}

function integerBetween(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

// Call from a database transaction with the revision the player saw.
// Return undefined to abort stale, unauthorized, or invalid changes.
export function updateState(state, { host, seat }, action) {
  if (!state || action.revision !== state.revision) return;
  const canPlay = !state.paused && (host || seat === state.activeSeat);
  const next = { ...state, revision: state.revision + 1 };

  switch (action.type) {
    case 'advance':
      if (!canPlay) return;
      if (state.phase < phases.length - 1) {
        next.phase += 1;
      } else {
        if (state.activeSeat === 1 && state.round === 9999) return;
        next.round += state.activeSeat;
        next.activeSeat = 1 - state.activeSeat;
        next.phase = 0;
        next.ap = 4;
      }
      break;
    case 'spendAction':
      if (!canPlay || state.phase !== 1 || state.ap === 0) return;
      next.ap -= 1;
      break;
    case 'gold':
      if (!canPlay || state.phase !== 2 || ![-1, 1].includes(action.delta)) return;
      {
        const key = state.activeSeat === 0 ? 'gold0' : 'gold1';
        next[key] += action.delta;
        if (!integerBetween(next[key], 0, 12)) return;
      }
      break;
    case 'pause':
      if (!host || typeof action.paused !== 'boolean' || state.paused === action.paused) return;
      next.paused = action.paused;
      break;
    case 'correct':
      if (!host ||
          !integerBetween(action.activeSeat, 0, 1) ||
          !integerBetween(action.round, 1, 9999) ||
          !integerBetween(action.phase, 0, phases.length - 1) ||
          !integerBetween(action.ap, 0, 4) ||
          !integerBetween(action.gold0, 0, 12) ||
          !integerBetween(action.gold1, 0, 12)) return;
      Object.assign(next, {
        activeSeat: action.activeSeat, round: action.round, phase: action.phase,
        ap: action.ap, gold0: action.gold0, gold1: action.gold1
      });
      break;
    default:
      return;
  }
  return next;
}
