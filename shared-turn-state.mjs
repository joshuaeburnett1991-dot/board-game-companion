// Public tabletop cursor only. Admission, rule enforcement, hidden cards, scoring,
// and database writes do not belong here. This module does not enable rooms.
const profile = (title, edition, counts, source, style, phases, why, initialPhase = 'turn', roundLimit = 9999) =>
  Object.freeze({
    title, edition, counts: Object.freeze(counts), source, style, initialPhase, roundLimit, why,
    phases: Object.freeze(phases.map(([id,label,actor]) => Object.freeze({id,label,actor})))
  });
const phaseTurn = ['turn','Player turn','seat'];
const endPhase = ['finished','Game finished','table'];

export const ROOM_PROFILES = Object.freeze({
  'disney-villainous': profile('Disney Villainous','The Worst Takes It All',[2,3,4,5,6],
    'https://www.ravensburger.us/en-US/pdp/60001739','sequential',
    [phaseTurn,endPhase],
    'Useful for passing the turn. Keep hands, individual objectives, and action eligibility on the table.'),
  'marvel-villainous': profile('Marvel Villainous','Infinite Power',[2,3,4],
    'https://www.ravensburger.us/en-US/pdp/60001871','sequential',
    [phaseTurn,endPhase],
    'Useful for turn order. The room does not resolve shared Fate, Events, or individual win conditions.'),
  'xmen-united': profile('Marvel United: X-Men','Base game, cooperative with human players on the Hero side',[2,3,4],
    'https://resources.cmon.com/Marvel_United_X-Men_Rulebook.pdf','host-cursor',
    [['villain','Resolve the Villain turn','table'],['hero','Hero turn','seat'],endPhase],
    'Useful for showing which Hero or Villain goes next. The host follows the Storyline and mission-dependent cadence; the app never guesses it.',
    'villain'),
  'star-wars-rivals': profile('Star Wars: Rivals','Series 1 Premier Set',[2],
    'https://funko.com/on/demandware.static/-/Sites-funko-master-catalog/default/dw5fee19ae/images/Games%20PDFs/69256-SWRivals-s1-PREMIER-SET-Instructions.pdf','host-cursor',
    [['deploy','Deploy characters','seat'],['roll','Roll the die','table'],['action','Choose and resolve Action cards','table'],['score','Score the indicated locations','table'],['cleanup','Reset the table for the next round','table'],endPhase],
    'Useful for alternating deployment and tracking the current round step. The host reads the High Ground marker and cards; no automatic influence, initiative or scoring.',
    'deploy'),
  'wyrmspan': profile('Wyrmspan','Base multiplayer, no Automa',[2,3,4,5],
    'https://store.stonemaiergames.com/products/wyrmspan','host-cursor',
    [phaseTurn,['round-end','Round-end steps','table'],endPhase],
    'Useful at a bigger table to show who is still taking turns. The host skips players who passed and advances the round once the table is ready.',
    'turn',4),
  'ticket-to-ride-usa': profile('Ticket to Ride','Original USA board',[2,3,4,5],
    'https://www.daysofwonder.com/game/ticket-to-ride/','sequential',
    [phaseTurn,['final','Final turns, confirmed by host','seat'],endPhase],
    'Optional. A plain turn indicator helps a larger table. The host marks the final turns; cards and tickets stay off the room.'),
  'happy-little-dinosaurs': profile('Happy Little Dinosaurs','Base game, no 5–6 player expansion',[2,3,4],
    'https://unstablegames.com/products/happy-little-dinosaurs-base-game','host-cursor',
    [['choose','Choose cards privately','table'],['reveal','Reveal and resolve cards','table'],['score','Score and apply the disaster','table'],endPhase],
    'Useful as a shared round board, not a turn spinner. Players choose simultaneously and resolve effects on the table before the host moves the cursor.',
    'choose')
});

export const ROOM_GAME_IDS = Object.freeze({
  1:'disney-villainous',2:'marvel-villainous',3:'xmen-united',4:'star-wars-rivals',
  5:'wyrmspan',8:'ticket-to-ride-usa',9:'happy-little-dinosaurs'
});

const recommendations = Object.freeze({
  0: ['existing','Use the existing two-player Command of Nature room; separate from this model.'],
  6: ['defer','Start with an in-person beginner guide; lore and turn tracking can follow without syncing hands, decks, or effects.'],
  7: ['no-room','Local play is enough for Azul; separate devices add little to shared tiles and scoring.'],
  10: ['no-room','No room requested. Choose the exact Mahjong ruleset before introducing guided play.'],
  11: ['consider','Learn Bears vs Babies locally first; a room is optional if turn order still causes friction, but it should not infer attacks or monster strength.'],
  12: ['no-room','A local setup and first-play guide fits Rummikub; no room requested.'],
  13: ['local-first','Use names and colors for Life in Reterra; no character picker is needed. Revisit shared play only if the table benefits.'],
  14: ['consider','Cosmolancer could use a shared turn and cycle indicator if useful in play; keep the board and scoring decisions physical.']
});

export function roomRecommendation(appGameId) {
  const game = Number.isSafeInteger(appGameId) ? ROOM_GAME_IDS[appGameId] : undefined;
  if (game) return {status: appGameId === 8 ? 'optional' : 'recommended', game, note: ROOM_PROFILES[game].why};
  const recommendation = Number.isSafeInteger(appGameId) ? recommendations[appGameId] : undefined;
  const [status,note] = recommendation ?? ['not-planned','Use the local guide first; no shared room is planned.'];
  return {status,note};
}

const integer = (value,min,max) => Number.isSafeInteger(value) && value >= min && value <= max;
const getProfile = game => typeof game === 'string' && Object.hasOwn(ROOM_PROFILES,game) ? ROOM_PROFILES[game] : undefined;
const phaseFor = (p,phase) => p.phases.find(entry => entry.id === phase);
const seatFits = (phase,seats,seat) => phase?.actor === 'seat' ? integer(seat,0,seats-1) : phase?.actor === 'table' && seat === -1;
const stateKeys = ['game','seats','revision','round','activeSeat','phase','paused'];

export function validSharedTurn(state) {
  if (!state || typeof state !== 'object' || Object.keys(state).length !== stateKeys.length ||
      !stateKeys.every(key=>Object.hasOwn(state,key))) return false;
  const p = getProfile(state.game);
  return Boolean(p && p.counts.includes(state.seats) && integer(state.revision,0,Number.MAX_SAFE_INTEGER) &&
    integer(state.round,1,p.roundLimit) && typeof state.paused === 'boolean' &&
    seatFits(phaseFor(p,state.phase),state.seats,state.activeSeat));
}

export function initialSharedTurn(game,seats,startingSeat=0) {
  const p = getProfile(game);
  if (!p || !p.counts.includes(seats) || !integer(startingSeat,0,seats-1)) return;
  const phase = p.initialPhase;
  return {game,seats,revision:0,round:1,activeSeat:phaseFor(p,phase).actor === 'seat' ? startingSeat : -1,phase,paused:false};
}

// Return a new state or undefined to abort. The server must derive actor from
// authenticated membership, validate the same transitions, and enforce revisions.
export function updateSharedTurn(state, actor, action) {
  if (!validSharedTurn(state) || !actor || !action ||
      state.revision !== action.revision || state.revision === Number.MAX_SAFE_INTEGER) return;
  const p = getProfile(state.game);
  const isHost = actor.host === true;
  const validSeat = integer(actor.seat,0,state.seats-1);
  if (!isHost && !validSeat) return;
  const change = patch => ({...state,...patch,revision:state.revision+1});
  switch (action.type) {
    case 'endTurn': {
      if (p.style !== 'sequential' || state.paused || state.phase === 'finished' ||
          state.activeSeat < 0 || (!isHost && actor.seat !== state.activeSeat)) return;
      const activeSeat = (state.activeSeat + 1) % state.seats;
      // Round is a host-labelled table marker, not inferred from crossing seat 0.
      return change({activeSeat});
    }
    case 'cursor': {
      if (!isHost || state.paused || state.phase === 'finished') return;
      // Intentional manual cursor; hosts may skip irrelevant phases per cards.
      const {round,phase,activeSeat} = action;
      if (!integer(round,state.round,Math.min(state.round+1,p.roundLimit)) ||
          !seatFits(phaseFor(p,phase),state.seats,activeSeat) ||
          (round === state.round && phase === state.phase && activeSeat === state.activeSeat)) return;
      return change({round,phase,activeSeat});
    }
    case 'correct': {
      if (!isHost) return;
      const {round,phase,activeSeat} = action;
      if (!integer(round,1,p.roundLimit) || !seatFits(phaseFor(p,phase),state.seats,activeSeat) ||
          (round === state.round && phase === state.phase && activeSeat === state.activeSeat)) return;
      return change({round,phase,activeSeat});
    }
    case 'pause':
      if (!isHost || typeof action.paused !== 'boolean' || action.paused === state.paused) return;
      return change({paused:action.paused});
    default:
      return;
  }
}
