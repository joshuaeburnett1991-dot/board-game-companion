# Shared table rooms
This feature is separate from the existing Command of Nature room. It supports Disney Villainous base, Marvel Villainous Infinite Power, Marvel United: X-Men standard co-op, Star Wars: Rivals Series 1 Premier, Wyrmspan base, Ticket to Ride USA, and Happy Little Dinosaurs base. It tracks the public phase, round and active seat. The host controls the marker; other devices follow. Players still resolve gameplay and reveal their own cards at the physical table. It is not a synchronized hand, rules engine, shared score ledger or replay log. No room data is passed to Gemini.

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
3. Open `/shared-room.html` from localhost in two isolated browser profiles. Host a table, request a seat, approve the guest, change the marker, reload the guest, and close the room. The localhost page connects only to local emulators.

## Production rollout
The existing Spark project remains free and the two-player Command of Nature room is unchanged. The deployed rules have the existing rules plus a separate `/tableRoomsV2` policy. The pre-release rules were verified against the immutable repository revision `4e7574879a47efda7bce56aa7d5eccf157076899`; compare current rules before any rollback or new deployment.

A live Disney Villainous smoke test verified host create, pending guest denied before approval, host admission, guest read-only display, turn and pause synchronization, then deletion and guest return to the lobby. All seven editions were visible in the live picker. The local emulator suite covers rules separately across all seven profiles; this does not imply seven live playthroughs.

The host can close the room. Access expires after 24 hours; expiry is not automatic database deletion. Use nicknames only and keep cards and player strategy at the physical table.
