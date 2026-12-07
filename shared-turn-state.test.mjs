import assert from 'node:assert/strict';
import { ROOM_PROFILES, ROOM_GAME_IDS, roomRecommendation, initialSharedTurn, updateSharedTurn, validSharedTurn } from './shared-turn-state.mjs';

const host = {host:true,seat:0};
const guest = seat => ({host:false,seat});
const actions = (state,actor,type,details) => updateSharedTurn(state,actor,{revision:state.revision,type,...details});
assert.equal(Object.keys(ROOM_PROFILES).length,7);
for (const [game,p] of Object.entries(ROOM_PROFILES)) {
  for (let seats=0;seats<=7;seats++) {
    const initial = initialSharedTurn(game,seats);
    assert.equal(initial !== undefined,p.counts.includes(seats),game);
    if (initial) assert.ok(validSharedTurn(initial),game);
  }
}
assert.equal(initialSharedTurn('constructor',2),undefined);
assert.equal(initialSharedTurn('star-wars-rivals',2,2),undefined);
assert.equal(ROOM_GAME_IDS[3],'xmen-united');
assert.equal(roomRecommendation(8).status,'optional');
assert.equal(roomRecommendation(7).status,'no-room');
assert.equal(roomRecommendation(14).status,'consider');
assert.equal(roomRecommendation('constructor').status,'not-planned');

for (const game of ['disney-villainous','marvel-villainous','ticket-to-ride-usa']) {
  const start = Object.freeze(initialSharedTurn(game,3,1));
  assert.equal(actions(start,guest(0),'endTurn'),undefined);
  assert.equal(actions(start,guest(9),'endTurn'),undefined);
  const step = actions(start,guest(1),'endTurn',{seats:999,game:'wyrmspan',revision:0,hand:[1,2,3]});
  assert.deepEqual(step,{...start,activeSeat:2,revision:1});
  assert.equal(start.activeSeat,1);
  assert.equal(actions(step,guest(2),'endTurn',{revision:0}),undefined);
  const wrapped = actions(step,host,'endTurn');
  assert.deepEqual(wrapped,{...step,activeSeat:0,revision:2});
  assert.equal(actions(wrapped,guest(0),'pause',{paused:true}),undefined);
  const paused = actions(wrapped,host,'pause',{paused:true});
  assert.equal(actions(paused,guest(0),'endTurn'),undefined);
  assert.equal(actions(paused,host,'cursor',{phase:'finished',round:1,activeSeat:-1}),undefined);
  const corrected = actions(paused,host,'correct',{phase:'turn',round:3,activeSeat:1});
  const resumed = actions(corrected,host,'pause',{paused:false});
  const done = actions(resumed,host,'cursor',{phase:'finished',round:3,activeSeat:-1});
  assert.equal(actions(done,host,'endTurn'),undefined);
}
for (const game of ['xmen-united','star-wars-rivals','wyrmspan','happy-little-dinosaurs']) {
  const state = initialSharedTurn(game,2);
  assert.equal(actions(state,host,'endTurn'),undefined);
  assert.equal(actions(state,guest(0),'cursor',{phase:'finished',round:1,activeSeat:-1}),undefined);
  assert.ok(actions(state,host,'cursor',{phase:'finished',round:1,activeSeat:-1}));
  assert.equal(actions(state,host,'cursor',{phase:'finished',round:1,activeSeat:1}),undefined);
}
const happy = initialSharedTurn('happy-little-dinosaurs',4);
assert.equal(happy.activeSeat,-1);
assert.equal(actions(happy,host,'cursor',{phase:'score',round:3,activeSeat:-1}),undefined);
const xmen = initialSharedTurn('xmen-united',4);
assert.equal(xmen.phase,'villain');
assert.equal(actions(xmen,host,'cursor',{phase:'hero',round:1,activeSeat:3}).activeSeat,3);
const wyrm = initialSharedTurn('wyrmspan',2);
assert.equal(actions(wyrm,host,'correct',{phase:'turn',round:5,activeSeat:0}),undefined);
assert.equal(validSharedTurn({...wyrm, privateHand:['bad']}),false);
assert.equal(updateSharedTurn({...wyrm,revision:Number.MAX_SAFE_INTEGER},host,{type:'pause',paused:true,revision:Number.MAX_SAFE_INTEGER}),undefined);
console.log('Shared turn model passed (7 profiles; counts, roles, revisions, rollback/correction, manual phases, no private fields).');
