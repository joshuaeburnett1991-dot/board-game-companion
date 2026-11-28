# Board Game Companion — preview 0.4.1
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
