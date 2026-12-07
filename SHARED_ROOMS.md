# Shared table rooms: emulator preview, not live
This preview is separate from the existing Command of Nature room. It supports Disney Villainous base, Marvel Villainous Infinite Power, Marvel United: X-Men standard co-op, Star Wars: Rivals Series 1 Premier, Wyrmspan base, Ticket to Ride USA, and Happy Little Dinosaurs base. It tracks the public phase, round and active seat. The host controls the marker; other devices follow. Players still resolve gameplay and reveal their own cards at the physical table. It is not a synchronized hand, rules engine, shared score ledger or replay log. No room data is passed to Gemini.

## When a room is worth it
- Disney and Marvel Villainous: useful for long turns and knowing who is next; keep the separate rules.
- X-Men United: useful for showing Villain/Hero cadence; the Villain is not a seat in co-op.
- Star Wars Rivals: useful for phase and priority; never force simultaneous commitments into clockwise turns.
- Wyrmspan: useful for turn order after passes and host-controlled end of round.
- Happy Little Dinosaurs: useful for the common phase and reveal, not as a sequential turn queue.
- Ticket to Ride: optional convenience on a crowded table. Keep destination tickets private.
- Lorcana: Learn offline first. A future room can show public Lore and whose turn, not hands.
- Azul, Mahjong, Rummikub: keep single-device or table-only for now.
- Bears vs Babies and Cosmolancer: learn the games first; add a tracker only if it saves table work.

## Local validation
1. Start the Firebase Auth and Realtime Database emulators for the existing project, then serve the repo by HTTP on localhost.
2. Run `node shared-turn-state.test.mjs`, `node room-emulator.test.mjs` and `node shared-room-emulator.test.mjs`. The REST test is restricted to local addresses.
3. Open `/shared-room.html` from localhost in two isolated browser profiles. Host a table, request a seat, approve the guest, change the marker, reload the guest, and close the room. The preview only connects to local emulators.

## Production gate
The current GitHub Pages deploy is not a Firebase rules deploy. Before enabling a live UI: obtain authorized project access, read and back up the actual deployed rules, compare them with the repository, then append/merge only the separate `/tableRoomsV2` branch while preserving existing access policies. Never replace production rules from an unchecked local copy. Confirm authenticated multi-device smoke testing, room closure, unexpected denial behavior and a rollback path. Use the existing free project; do not enable billing. The stored host can close the room, and access expires after 24 hours; expiration is not automatic database deletion. Only then open production room entry points and test from two independent sessions.
