# Board Game Companion — preview 0.5.2
Mobile-first installable web app. Static hosting only; no paid AI, API keys, server, or network calls for basic tracking. Dark mode defaults on once during migration and can be switched in Settings. Saved sessions remain local on the device; backups include the additional game sessions.

## Playable manual guides
Command of Nature (base, 2 or 4 players), Disney Villainous (The Worst Takes It All, 2–6), Marvel Villainous (Infinite Power, 2–4), Marvel United: X-Men (standard cooperative, 2–4 Heroes), Star Wars: Rivals (Series 1, 2), Wyrmspan (base multiplayer, 2–5), Disney Lorcana (constructed head-to-head, 2), Azul (original colored wall, 2–4), Ticket to Ride (USA, 2–5), Happy Little Dinosaurs (base, 2–4), Bears vs Babies (standard, 2–5), Rummikub (Classic 106-tile, 2–4), Life in Reterra (base, 2–4), Cosmolancer (base, 2–4). Mahjong requires a ruleset selection before implementation. Each guide has a source link, setup reminders, turn or round steps, and manual counters. Additional games have independent saved sessions and undo/redo.

These are early manual guides, not automatic referees or complete character/card catalogs. Expansion rules, alternate editions, unsupported solo/cooperative modes, character-specific objectives, full scoring automation, and special effects still need further research and testing. The printed rules and cards remain authoritative; Oxen Avenger simultaneous triggers remain an interpretation. No copyrighted card scans are embedded.

## Rules assistance
Search the saved rules and reminders offline. The optional Ask ChatGPT panel copies a game-specific question and opens chatgpt.com separately. Users use their own ChatGPT account and plan, subject to its limits. No AI is embedded; no credentials, prompts, or API charges are handled by this app. Do not add a paid API or backend without explicit approval. A future supported Sign in with ChatGPT integration would require separate registration, eligibility and security review.

## Deployment and testing
GitHub Pages: main, root. Open the site online and check Preview 0.4.1, then install from Chrome on Android if desired. Test airplane-mode reload before relying on offline functionality. JavaScript smoke tests passed for the 40 currently implemented game/player-count combinations, including selected action limits, turn transitions, setup, undo/redo, correction panels and help rendering. Tests used a simulated DOM, not a real phone or full playthrough. Public deployment, device storage and offline installation still require verification.

Version 0.3.1: all 11 original Disney/Marvel base villains have concise objective and turn reminders; character selection validates distinct listed villains. Disney original edition remains provisional. Mahjong card-game identity is pending.

Version 0.3.3: Game help navigation opens a local searchable rules dialog and clearly labeled external ChatGPT handoff; no embedded AI. Individual saved sessions can be deleted from Library or Settings, with confirmation and preservation of other games and preferences. Simulated DOM tests passed for deletion isolation. No remote deletion of device storage.

Version 0.4.0: optional Command of Nature formation tracker with six positions per player, printed HP and remaining HP, manual DMG/shield/boost counters, position swap, clear and undo/redo. Shared team gold remains in the turn tracker. No automatic AP, legal-target, defeat, level or trigger resolution. Read-aloud controls added to gameplay screens, subject to browser speech support. Simulated DOM tests passed for 2/4-player formation data and speech-control rendering for 13 additional guides. Physical device, narration, and offline behavior still need testing.

Version 0.4.1: formation counters now show Boosts, Remaining HP and Shields, in the same order as the compact physical card-top tracker. HP buttons update underlying damage and clamp to zero/printed HP. Manual effects and defeat resolution remain with players. Simulated tests passed; device testing pending.


## Development roadmap — 2026-11-29
The installed v0.4.1 application remains the stable baseline. The following is the proposed implementation plan, not a claim that the features are live.

### Shared play modes
- Keep existing single-device offline play. Add a landscape-friendly tabletop view with large active-player/phase/action controls, optional read-aloud, shared scores and compact roster. No external service needed for tabletop.
- Add optional online rooms through Firebase Realtime Database on the Spark plan, retaining GitHub Pages hosting. Do not enable billing, upgrade to Blaze, add paid AI or publish a permissive database. Same Wi-Fi alone does not make browsers synchronize. Internet required for cloud rooms; local-only peer-to-peer is a separate future experiment, not the default.
- Host selects game, exact edition, official mode, player count and seating order. Players join using a short code or QR invitation, choose display name and seat, and are approved by host. Use anonymous authentication for device identity; no required Google login for guests. Short code is a locator, not authorization; enforce membership/host privileges using server-side database security rules. Use random room IDs and invite tokens, no publicly enumerable roster or state. Don't store secrets in this public repo.
- Current turn/phase, shared resources and public reminders synchronize; private hand/strategy stays on the physical table or local device. One canonical room state with revision numbers, validated transactions, idempotent action IDs, active-seat/team authorization, separate simultaneous and reaction permissions, host correction and pause/resume. Host can advance on behalf of an offline player. Stale clients must resync and cannot silently overwrite room state.
- Connection status, reconnect, safe local recovery snapshot, room expiry/access cutoff, host deletion, manual cleanup on Spark. No assumption that Firebase web SDK persists pending writes across browser reloads. No cloud personal data beyond temporary aliases and gameplay state. Test room isolation and deny-by-default rules with emulator before enabling public connections. Cloud rooms remain feature-disabled until configuration and validation are complete.
- Shared state adapters per game (sequential, team, cooperative, simultaneous phases, round/passing, optional reaction prompts). Avoid a generic end-turn button that misrepresents game rules. Existing 14 guides are preliminary; expand rules verification and device tests before declaring finished.

### Command of Nature
- Separate base head-to-head (2) and base team (4) from Sage Arena (4 with base, up to 6 with Sand & Wind and enough distinct factions). Sage Arena has Phase 0 Crown opponent selection, four markets, one Crown in four-player play/two with 5–6, and first defeated opposing Sage wins. Do not implement as a simple six-seat version of base team game. Source: https://unstablegameswiki.com/images/7/7e/CNAT_Sage-Arena-Rules.pdf (publisher variant, reviewed).
- Physical counters remain preferred for damage/boosts/shields; digital formation tracker optional separate screen, especially useful on tablet. No mandatory card-by-card input. Physical tracker v0.4 test printed; physical fit/click/legibility feedback pending. No further CAD changes until feedback.
- Capture recent gameplay rule questions as a verification backlog: Leaf Charm defeat and attack resolution; Iguana Guard self-entry timing; Petal Mage forced entry into Row II; immediate faction unlock timing and usage; Torrent unrestricted swap wording; forced formation-gap filling; shield removal; Frostfall Emperor triggered DMG vs Natural Defense. Verify source wording and official/interpretation distinction before changing rule answers.

### Library intake and reusable architecture
- Accept game-box photos or names. Identify edition, publisher, expansions and actual supported counts/modes. Ask only if identity or source cannot be determined. Follow the release gate in RESEARCH.md; do not silently assume a variant. Mahjong card-game identity and exact Disney Villainous edition remain unresolved; Ticket to Ride USA confirmed, Marvel Villainous base assumed.
- Refactor monolithic HTML and per-game code incrementally into reusable profile schema, state transitions, rule records, UI and optional transport. Keep saved-data migration and offline assets compatible. Test changes on a separate preview branch/fixture before touching the stable app; verify update and reload.
- Priority: concise phase guidance and contextual reminders, accessible dark/light/tablet layout and narration, rule verification, calculators, original animal/game-appropriate artwork, local player profiles, then shared room pilot for Command of Nature followed by other modes. New game profiles can be developed in parallel without requiring room infrastructure.
- AI: existing external ChatGPT handoff and local rules search remain. Sign in with ChatGPT interest submitted; approval pending, not a live integration. No separate API billing or credentials without express approval.

### Infrastructure reference
- Firebase Spark Realtime Database: 100 simultaneous connections, 1 GB stored, 10 GB/month downloads; no billed overages on Spark (service limits apply). https://firebase.google.com/docs/database/usage/limits ; https://firebase.google.com/docs/database/usage/billing ; https://firebase.google.com/docs/database/security/
- GitHub Pages is static hosting: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Google AI Studio Build is optional development tooling, not a requirement or free production backend: https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- Firebase Console project creation, anonymous authentication, database provisioning and deployment of tested restrictive rules require project-owner configuration/access. No Firebase project or billing created by this roadmap.

## Release 0.5.0 — photo intake and simplified play (2026-11-29)
- 37 library entries (15 existing, 22 added including standard playing cards). 17 preliminary interactive guides: original 14 plus Blank Slate, Herd Mentality and Ransom Notes. The remaining 19 new entries are reference-only, not completed game engines. Mahjong is identified as a floral 152-card set, but the instructions/ruleset are pending. Unidentified or partly obscured boxes and standalone puzzles are excluded pending clarification. Adult games have no reproduced prompt cards.
- New guides support manual scores and simultaneous round guidance; physical score awards, judge/Selector rotation, Pink Cow and ties remain manual. Publisher references: https://theop.games/products/blank-slate ; https://bigpotato.com/en-ca/blogs/how-to-play/herd-mentality ; https://www.veryspecialgames.com/pages/ransom-notes-faq .
- Searchable library; expanded Command of Nature FAQ with eight recent questions, explicit interpretation labels for unsettled card timing, Torrent naming, undo/redo visible near top, optional combat tracker under Optional tools, named action choices in Learning mode only; guided mode records one action with a single button. Wide screen layout improved but full tabletop mode not yet implemented.
- Simulated DOM smoke tests passed for all 22 new library selections, assistant selection, largest player counts for three new guides, round transitions and undo/redo, FAQ count and optional combat controls. Not full playthroughs or real-device tests. Deployment not independently verified.
- Firebase remains unconfigured and multiplayer disabled. Owner should create Spark project, register Web app, enable Anonymous Authentication, create Realtime Database in Locked mode, then provide ordinary web config. No password, admin key, service account, billing or unrestricted rules. Security rules and multiplayer implementation/testing remain pending.

## Release 0.5.2 — character selection and source review
Actual dropdowns with unique selection for Disney/Marvel Villainous, X-Men, Rivals side, and Happy Little Dinosaurs. Occupied choices swap between seats; invalid/duplicate rosters cannot start a new game. X-Men adds opposing villain choice and rejects same Anti-Hero on both sides. Happy Little Dinosaurs roster verified against publisher rulebook: Nervous Rex, Bad Luck Bronto, Cry Ceratops, Stego. Two-player deck removal before dealing; tie, scoring, and timing reminders expanded. Six reference pages updated with more specific publisher links and edition cautions. Sources: https://unstablegameswiki.com/images/3/31/Happy_Little_Dinosaurs-Rules_v5.pdf ; https://resources.cmon.com/Marvel_United_X-Men_Rulebook.pdf . PDF text reviewed; web page-image retrieval failed. Simulated DOM tests passed; actual device and full playthrough tests pending. No additional full interactive guides in this release. Reference-only games still need research and edition verification. Firebase not provisioned; no billing authorized.


## Multiplayer pilot and tabletop preview

Firebase project `board-game-companion-86d3f` is on Spark. The Board Game Companion Web app is registered, Anonymous Authentication is enabled, and the Realtime Database in `us-central1` is initialized with all client reads and writes denied. Current public hosting remains GitHub Pages. This supersedes the earlier provisioning status above.

This preview branch refreshes the library cards, headings, and gameplay panel hierarchy using the existing offline assets. Browser and installed-PWA checks are pending.

The multiplayer release gate remains open:

- Implement two-seat base Command of Nature first, with host-approved seats and unlisted room codes.
- Add versioned turn and shared-counter updates, reconnect to the last accepted state, and host pause, correction, and advance controls.
- Validate room isolation, membership, active-seat writes, host permissions, stale revisions, and expiry in the emulator before connecting clients to the live database.
- Test two independent browser sessions, network loss and refresh, phone layouts, and offline play and saves before merging for Pages.
- Add four-player team play and other game-specific turn or round models after the pilot.
