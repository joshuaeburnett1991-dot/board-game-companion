import { ROOM_PROFILES, initialSharedTurn, validSharedTurn, updateSharedTurn } from './shared-turn-state.mjs';
import { parseRoomCode } from './room-transport.mjs';

const el = id => document.getElementById(id);
const say = text => { el('notice').textContent = text; };
const onEmulators = ['localhost','127.0.0.1','[::1]'].includes(location.hostname) && ['http:','https:'].includes(location.protocol);
const onProduction = location.protocol==='https:' && location.port==='' &&
  location.hostname==='joshuaeburnett1991-dot.github.io' && location.pathname==='/board-game-companion/shared-room.html';
const query = new URLSearchParams(location.search);
// Deliberately ephemeral: two tabs have independent anonymous auth and room
// state, even when a browser copies sessionStorage into a duplicated tab.
const smoke = query.get('smoke')==='ephemeral';
const storeKey = 'bgc-shared-table-v2';
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codeForRoom = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), n => alphabet[n&31]).join('');
const draftCode = new URLSearchParams(location.hash.slice(1)).get('room');
const requestName = () => {
  const name = el('alias').value.trim();
  if (!name || name.length > 24) throw Error('Enter a display name of 1–24 characters.');
  return name;
};
let saved = {};
try { if(!smoke) saved=JSON.parse(localStorage.getItem(storeKey)||'{}') || {}; } catch {}
if (typeof saved!=='object') saved = {};
function remember(next) {
  saved = next;
  try { if(!smoke) localStorage.setItem(storeKey, JSON.stringify(next)); } catch {}
}
const inviteOption = query.get('game');
const currentStart = inviteOption && Object.hasOwn(ROOM_PROFILES,inviteOption) ? inviteOption : 'disney-villainous';
function option(value,label) {
  const opt = document.createElement('option');
  opt.value = String(value);
  opt.textContent = label;
  return opt;
}
function selectRows(id,rows,selected) {
  const field=el(id);
  field.replaceChildren(...rows.map(([value,label])=>option(value,label)));
  if(selected!==undefined)field.value=String(selected);
}

if(onEmulators) {
  el('preview').textContent='Local preview only. This page connects to the Firebase emulators, not the live database.';
  el('create').textContent='Create a test room';
}
if(smoke && (onProduction||onEmulators)) {
  const previewNote=document.createElement('span');
  previewNote.textContent=' Test session: use fictional nicknames. Refreshing this tab resets its identity, so keep it open and have the host close the test room when done.';
  el('preview').append(previewNote);
}
async function startRooms() {
  const sdk = 'https://www.gstatic.com/firebasejs/13.4.0/firebase-';
  const [{initializeApp}, {getAuth,initializeAuth,inMemoryPersistence,signInAnonymously,connectAuthEmulator}, d] = await Promise.all(
    ['app','auth','database'].map(name=>import(sdk+name+'.js'))
  );
  const app = initializeApp({
    apiKey:onEmulators?'demo-key':'AIzaSyAq2UozR84T3-cu7CHw7UfJ-rIc6Hb8uRc',
    authDomain:'board-game-companion-86d3f.firebaseapp.com',
    projectId:'board-game-companion-86d3f',
    databaseURL:'https://board-game-companion-86d3f-default-rtdb.firebaseio.com',
    appId:'1:136471129732:web:49fcec594101a0ace05cd1'
  },onEmulators?'shared-table-preview':smoke?'shared-table-smoke':'shared-table-live');
  const auth = smoke ? initializeAuth(app,{persistence:inMemoryPersistence}) : getAuth(app);
  if(onEmulators)connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
  const db = d.getDatabase(app);
  if(onEmulators)d.connectDatabaseEmulator(db,'127.0.0.1',9000);
  await auth.authStateReady();
  const uid = (auth.currentUser || (await signInAnonymously(auth)).user).uid;

  const rootRef = (code, child='') => d.ref(db,'tableRoomsV2/'+parseRoomCode(code)+child);
  let connected=false,busy=false,code='',pending='',room=null,unsubRoom,unsubApproval,expiry;
  let editorRevision=-1;
  const readInvite=()=>parseRoomCode(el('invite').value);
  const stopListeners=()=>{
    unsubRoom?.();unsubApproval?.();clearTimeout(expiry);
    unsubRoom=unsubApproval=undefined;expiry=undefined;
  };
  const host=()=>room?.host===uid;
  const available=()=>connected&&!busy;
  const setSeats=()=>selectRows('seats',ROOM_PROFILES[el('game').value].counts.map(n=>[n,n]));
  const openLobby=(message='')=>{
    stopListeners();code=pending='';room=null;editorRevision=-1;remember({});
    if (message) say(message);
    render();
  };
  function seatNames() {
    const seats = Array.from({length:room.state.seats},(_,i)=>i===0?room.hostName:'Seat '+(i+1)+' (open)');
    for (const member of Object.values(room.members||{})) {
      if(Number.isInteger(member.seat)&&member.seat>0&&member.seat<seats.length)seats[member.seat]=member.name;
    }
    return seats;
  }
  function chooseSeatDisplay() {
    const kind=ROOM_PROFILES[room.state.game].phases.find(p=>p.id===el('cursorPhase').value)?.actor;
    el('cursorSeatLabel').hidden=kind!=='seat';
  }
  function updateRequests() {
    const rows=el('requestRows');
    rows.replaceChildren();
    if(!host())return;
    const occupied=new Set(Object.values(room.members||{}).map(m=>m.seat));
    const firstFree=Array.from({length:room.state.seats-1},(_,i)=>i+1).find(i=>!occupied.has(i));
    for(const [guest,request] of Object.entries(room.requests||{})) {
      if(!request?.name||room.members?.[guest])continue;
      const row=document.createElement('p');row.className='row';
      const name=document.createElement('span');name.textContent=request.name;
      const button=document.createElement('button');button.textContent=firstFree===undefined?'Table full':'Approve for seat '+(firstFree+1);
      button.disabled=!available()||firstFree===undefined;
      button.onclick=()=>act(async()=>{
        if(!host())return;
        const latest=(await d.get(rootRef(code))).val();
        if(!latest?.requests?.[guest]||latest.members?.[guest])return say('This request has already changed.');
        const used=new Set(Object.values(latest.members||{}).map(m=>m.seat));
        const seat=Array.from({length:latest.state.seats-1},(_,i)=>i+1).find(i=>!used.has(i));
        if(seat===undefined)return say('All seats are filled.');
        await d.set(rootRef(code,'/members/'+guest),{name:latest.requests[guest].name,seat});
        say('Seat approved.');
      });
      row.append(name,button);rows.append(row);
    }
    if(!rows.childElementCount)rows.textContent='No pending requests.';
  }
  function render() {
    el('connection').textContent=onEmulators
      ? (connected?'Connected to local emulators.':'Waiting for local emulators…')
      : (connected?'Connected':'Connecting or reconnecting…');
    el('lobby').hidden=Boolean(room);
    el('room').hidden=!room;
    for(const id of ['create','join','resume'])el(id).disabled=!available();
    if(!room)return;
    const s=room.state,p=ROOM_PROFILES[s.game],phase=p.phases.find(item=>item.id===s.phase);
    const seats=seatNames();
    el('roomGame').textContent=p.title;
    el('edition').textContent=p.edition;
    el('recommendation').textContent=p.why;
    el('manual').href=p.source;
    el('code').textContent=code.match(/.{1,4}/g)?.join(' ')||code;
    el('round').textContent='Round or cycle '+s.round;
    el('turn').textContent=s.activeSeat===-1?'Shared table step':seats[s.activeSeat]+' · seat '+(s.activeSeat+1);
    el('phase').textContent=(s.paused?'Paused · ':'')+phase.label;
    el('members').replaceChildren(...seats.map((name,i)=>{
      const row=document.createElement('li');row.textContent=name;
      if(i===s.activeSeat)row.setAttribute('aria-current','true');
      return row;
    }));
    el('hostStatus').textContent=host()?'You are the host. Only you can move the shared marker.':'The host moves the marker. Your view updates automatically.';
    for(const id of ['remove','requests','hostControls'])el(id).hidden=!host();
    el('advance').hidden=p.style!=='sequential';
    el('advance').disabled=!available()||s.paused||s.activeSeat===-1;
    el('pause').disabled=!available();
    el('pause').textContent=s.paused?'Resume room':'Pause room';
    el('remove').disabled=!available();
    el('apply').disabled=!available();
    if(host()&&editorRevision!==s.revision){
      editorRevision=s.revision;
      el('cursorRound').value=String(s.round);el('cursorRound').max=String(p.roundLimit);
      selectRows('cursorPhase',p.phases.map(item=>[item.id,item.label]),s.phase);
      selectRows('cursorSeat',seats.map((name,i)=>[i,name]),Math.max(0,s.activeSeat));
      chooseSeatDisplay();
    }else if(host()) {
      const selected=el('cursorSeat').value;
      selectRows('cursorSeat',seats.map((name,i)=>[i,name]),selected);
    }
    updateRequests();
    const context=p.title+' — '+p.edition;
    let help=el('roomHelp').querySelector('gemini-rules');
    if(!help){help=document.createElement('gemini-rules');el('roomHelp').append(help);}
    if(help.getAttribute('game')!==context)help.setAttribute('game',context);
  }
  let firstConnection=true;
  d.onValue(d.ref(db,'.info/connected'), snap=>{
    connected=snap.val()===true;
    if(connected&&firstConnection) {
      firstConnection=false;
      let entry=draftCode||saved.code;
      if(entry){try {entry=parseRoomCode(entry);el('invite').value=entry;
        if(saved.pending&&saved.code===entry)waitApproval(entry);
        else watchRoom(entry,true);
      } catch {say('The saved invite code was not valid.');}}
    }
    render();
  });
  function watchRoom(target,fallBack=false) {
    stopListeners();code=target;pending='';room=null;editorRevision=-1;
    unsubRoom=d.onValue(rootRef(target), snap=>{
      if(code!==target)return;
      const next=snap.val();
      if(!next||!validSharedTurn(next.state)||!Number.isFinite(next.createdAt))return openLobby('This room is unavailable or has closed.');
      const remaining=next.createdAt+86400000-Date.now();
      if(remaining<=0)return openLobby('This room has expired.');
      clearTimeout(expiry);
      expiry=setTimeout(()=>openLobby('This room has expired.'),remaining);
      room=next;remember({code:target});say('');render();
    },()=>{
      if(code!==target)return;
      openLobby(fallBack&&!room?'Room access is not active yet. Request a seat if you have an invite.':'The room closed or access expired.');
      el('invite').value=target;
    });
  }
  function waitApproval(target) {
    stopListeners();code='';room=null;pending=target;editorRevision=-1;
    remember({code:target,pending:true});
    say('Waiting for the host to approve your seat.');
    unsubApproval=d.onValue(rootRef(target,'/members/'+uid),snap=>{
      if(pending===target&&snap.exists())watchRoom(target);
    },()=>{
      if(pending===target)openLobby('This room no longer accepts your seat request.');
    });
    render();
  }
  async function act(fn) {
    if(!available())return;
    busy=true;render();
    try{await fn();}
    catch(error){
      say(/permission.denied|permission_denied/i.test(error.message||error.code||'')
        ?'Room access was denied. Check the code, wait for host approval, or ask the host to reopen the table.'
        :error.message||'Room action failed. Try again once connected.');
    }
    finally{busy=false;render();}
  }
  async function mutate(action) {
    if(!host()||!room)return;
    const revision=editorRevision;
    const result=await d.runTransaction(rootRef(code,'/state'), current=>
      updateSharedTurn(current,{host:true,seat:0},{...action,revision}),{applyLocally:false});
    if(!result.committed) say('Nothing changed. The latest shared marker is shown when it arrives.');
  }
  el('lobby').hidden=false;
  selectRows('game',Object.entries(ROOM_PROFILES).map(([key,p])=>[key,p.title+' · '+p.edition]),currentStart);
  el('game').onchange=setSeats;setSeats();
  el('lobby').onsubmit=event=>event.preventDefault();
  el('create').onclick=()=>act(async()=>{
    const state=initialSharedTurn(el('game').value,Number(el('seats').value));
    if(!state)throw Error('Choose a supported game and player count.');
    const next=codeForRoom();
    await d.set(rootRef(next),{host:uid,hostName:requestName(),createdAt:d.serverTimestamp(),state});
    watchRoom(next);
  });
  el('join').onclick=()=>act(async()=>{
    const target=readInvite();
    await d.set(rootRef(target,'/requests/'+uid),{name:requestName()});
    waitApproval(target);
  });
  el('resume').onclick=()=>act(async()=>{
    const target=readInvite();
    if(saved.pending&&saved.code===target)waitApproval(target);
    else watchRoom(target,true);
  });
  el('cursorPhase').onchange=chooseSeatDisplay;
  el('cursor').onsubmit=event=>{
    event.preventDefault();
    const round=Number(el('cursorRound').value),phase=el('cursorPhase').value;
    const activeSeat=el('cursorSeatLabel').hidden?-1:Number(el('cursorSeat').value);
    act(()=>mutate({type:'correct',round,phase,activeSeat}));
  };
  el('advance').onclick=()=>act(()=>mutate({type:'endTurn'}));
  el('pause').onclick=()=>act(()=>mutate({type:'pause',paused:!room.state.paused}));
  el('leave').onclick=()=>{
    const previous=code;
    openLobby('Left this screen. Reuse the code to resume this browser’s seat.');
    el('invite').value=previous;
  };
  el('remove').onclick=()=>act(async()=>{
    if(!host()||!confirm('Close this room for everyone?'))return;
    await d.set(rootRef(code),null);openLobby('Room closed.');
  });
  el('copy').onclick=async()=>{
    const invite=new URL(location.pathname,location.origin);
    if(smoke)invite.searchParams.set('smoke','ephemeral');
    invite.hash=new URLSearchParams({room:code}).toString();
    try {await navigator.clipboard.writeText(invite.href);say('Invite link copied.');}
    catch {say('Copy the displayed room code to share it.');}
  };
  render();
}
if (!onEmulators && !onProduction) {
  el('connection').textContent='Rooms are disabled on this copy. Open the official Board Game Companion site to use online rooms.';
} else {
  startRooms().catch(()=>{
    el('connection').textContent=onEmulators?'Could not connect to the local Firebase emulators.':'Could not connect to online rooms.';
    say(onEmulators?'Start both local emulators before opening this preview.':'Reload once when you are online, or use the local game guide.');
  });
}
