# Board Game Companion — research & implementation register
Version 0.1 | 2026-11-27 | Initial source discovery; not a completed rules audit or deployed application.

## Product requirements
Offline-first installable web application, hosted via HTTPS (GitHub Pages candidate). No external dependencies for core gameplay. Local save with versioned schema, undo/redo, manual corrections, export/import, family profiles, large accessible buttons, plain language, learning/guided/experienced modes, phase-sensitive checklists and reminders, optional read-aloud, searchable offline FAQs. Optional online research is separate from core gameplay. Physical cards and boards remain authoritative; do not require card-by-card entry. Do not expose private objectives or family data in public source code. No automatic AI interpretation should be treated as a verified ruling.

## Research register
Status: Initial source discovery only. Each entry requires complete edition-specific rulebook review, errata check, data implementation, and acceptance tests before being marked playable. Player counts below are initial base-edition targets, not blanket expansion support.

| Game | Initial count / format | Mechanics to model | Source and open questions |
|---|---|---|---|
| Command of Nature | 2, 4 | Individual vs team turns; 4 vs 6 AP; separate decks, shared gold in team game; formation geometry; champions; damage; shields; market; daybreak; faction abilities | [Official rules](https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2024/09/CNAT_Rules_KS_Compressed.pdf); [publisher wiki](https://www.unstablegameswiki.com/index.php?title=Command_Of_Nature). Confirm expansion and Sage Arena ownership; simultaneous effects FAQ. |
| Disney Villainous | 2–6 original; 2–4 Introduction to Evil | Villain objectives, location actions, Fate, edition-specific starting rules | [Original](https://www.ravensburger.us/en-US/pdp/60001739); [Introduction to Evil](https://www.ravensburger.us/en-US/products/games/family-games/disney-villainous-introduction-to-evil-60001998). Identify owned sets and individual villain guides. |
| Marvel Villainous | 2–4 base | Shared Fate, events, specialties, objectives, difficulty and setup | [Infinite Power](https://www.ravensburger.us/en-US/pdp/60001871); [publisher series](https://www.ravensburger.us/en-US/products/games/villainous-games). Identify expansions and possible edition-specific solo variants. |
| Marvel United: X-Men | 1–5 by mode | Cooperative/solo/super villain; hero and villain turns, missions, challenges and KO | [CMON rulebook](https://cmon-files.s3.amazonaws.com/pdf/assets_item/resource/306/Marvel_United_X-Men_Rulebook.pdf). Verify each mode, heroes, villains and expansions. |
| Star Wars: Rivals (Funko) | 2 | Light/Dark, three characters per side, locations, influence and high ground | [Premier Set manual](https://funko.com/on/demandware.static/-/Sites-funko-master-catalog/default/dw5fee19ae/images/Games%20PDFs/69256-SWRivals-s1-PREMIER-SET-Instructions.pdf). Inventory character and location packs. |
| Wyrmspan | 1–5 | Guild side by count, round goals, coins, actions, resources and scoring; Automa | [Publisher](https://store.stonemaiergames.com/products/wyrmspan). Review full multiplayer and Automa manuals; identify expansion ownership. |
| Disney Lorcana | Format-dependent | Turn steps, lore, ink, multiplayer, cooperative variants, keyword timing | [Official resources](https://disneylorcana.com/en/resources/); [multiplayer beta announcement](https://disneylorcana.com/en/news/2026/08/format-coconut/). Pin rules revision and supported formats; don't promise exhaustive card adjudication. |
| Azul | 2–4 original | Factory count 5/7/9; draft, wall placement, penalties, scoring, end trigger | [Publisher manual](https://cdn.svc.asmodee.net/production-nextmove/uploads/sites/4/2024/06/EN-Azul-Rules-Next-Move-web.pdf). Confirm original vs other Azul titles and wall variant. |
| Ticket to Ride | 2–5 USA | Double-route restrictions at 2/3 players; train supply, legal turn choices, tickets and final scoring | [Publisher rules downloads](https://www.daysofwonder.com/game/ticket-to-ride/). Confirm map and edition; original and newer manuals available. |
| Happy Little Dinosaurs | 2–4 base | Simultaneous round, traits, disasters, effects and ties; recommended 2-player changes | [Publisher manual](https://unstablegameswiki.com/images/3/31/Happy_Little_Dinosaurs-Rules_v5.pdf); [publisher wiki](https://www.unstablegameswiki.com/index.php?title=Happy_Little_Dinosaurs). Verify expansion and alternate 5–6 rules. |
| Mahjong | Variant-dependent | Draw/discard, claims, winds, legal winning hands, scoring | Variant must be confirmed (American, Chinese, Japanese riichi, or another ruleset). Obtain appropriate governing body/rules source. Do not assume solitaire or allow a two-player mode without defined rules. |
| Bears vs Babies | 2–5 | Standard action budgets 4/3/2/2, learning variant, provoke, monster/baby combat | [Publisher rules](https://www.explodingkittens.com/pages/rules-bears-vs-babies); [library-hosted manual copy](https://www.buffalolib.org/sites/default/files/gaming-unplugged/inst/Bears%20vs%20Babies%20Instructions.pdf). Publisher PDF too large for retrieval in initial pass; cross-check full current edition. |
| Rummikub | 2–4 classic | Initial meld, valid runs/groups, manipulation, joker rules, scoring | [Publisher rules downloads](https://rummikub.com/rules/). Confirm classic and joker variant. |
| Life in Reterra | 2–4 | Building inventory by player count, building powers, neighbors, 4x4 community, end score | [Hasbro instructions](https://instructions.hasbro.com/en-us/instruction/life-in-reterra-board-game-tile-laying-strategy-games-for-adults-and-kids-ages-10); [publisher-verified Dized rules](https://rules.dized.com/game/2V1HuXdrSNG9gJJdC6HDFQ/life-in-reterra). Verify every building set. |
| Cosmolancer | 2–4 | Starting imaging-device counts, three cycles, scoring row/column, special tiles | [Publisher-verified Dized rules](https://rules.dized.com/game/bV599iuFT2683nQZHFosqA/cosmolancer); [publisher announcement](https://www.hasbropulse.com/blog/avalon-hill-introduces-cosmolancer-a-reimaging-of-reiner-knizias-game-kingdoms). Verify all device counts and tie rules. |

## Command of Nature: initial test cases grounded in base manual
- Two players: 4 AP per turn, 12 gold maximum, second player starts with 3 gold, one opposing Sage to win. Four players: team shares 6 AP, maximum 20 gold, second team starts with 4 gold, both opposing Sages must be defeated. Team players maintain individual decks/discards. Test both supported counts; reject 3 in base mode.
- Turn phases: daybreak (eligible row at start), actions, market, hand cleanup. Unused AP expire. Standard actions cost one AP. Faction actions have a per-turn limit; verify detailed four-player interpretation before implementation.
- Market: refill each empty slot immediately; purchases normally go to discard, add 2 gold to summon a purchased Elemental if space permits; refresh costs one gold; sell only from hand; removed cards do not recycle.
- Draw: exhaust current deck before shuffling discard. No automatic replacement after an Instant Command. Hand cleanup draws up to five if possible.
- Champions: unlock at 4/6/8; review exact timing and ownership in team mode. Distinguish unlocked faction action from passive or daybreak ability.
- Shields: incoming damage is reduced by shield count; all shields are removed following the relevant damage event. Test one damage versus two shields. Review utility damage vs attack damage vs triggered effect; do not assume all reactions are equivalent.
- Camou Chameleon: card wording supports choosing self when in Row II; record as card-text interpretation and confirm any publisher FAQ.
- Oxen Avenger: one trigger per Elemental losing any number of shields is working interpretation; simultaneous shield removal and repeated targeting not confirmed by publisher. Never label definitive without support. Allow manual resolution.
- User's prior questions to include: refill after Instant, purchased cards and shuffling, discard vs removed cards, filling gaps and summoning, connected/diagonal formation, unlock timing, shield stacking and removal, utility damage and Instant restrictions, shopping and market refresh, retaliation.

## Release gate per game profile
1. Pin title/edition/expansion/mode, source URL and rules version/date. Record official errata, source section, and status for each rule. Use short original explanations, not wholesale copyrighted rulebook reproduction.
2. Enumerate permitted player counts and count-specific differences: setup, turn order, team/simultaneous/shared phases, action budgets, resources, reactions, end conditions and scoring.
3. Specify character roster, objectives, abilities, timing and unlock conditions where relevant. Require owned pack selection only when it materially changes rules.
4. Implement profile with optional manual counters. Show active turn, current step, legal options, short reminders, help and manual override. No hidden information required.
5. Test every allowed count and mode independently; include unsupported count, end-game/tie, special timing, undo/redo, reload and import/export, and correction-panel cases.
6. Validate offline reload after install and update, backup restore, mobile layout, keyboard/focus, contrast and readable text. Clearly flag unknown rulings and distinguish optional/house rules from official rules.
7. Mark research complete separately from implemented, tested and published. Do not claim deployment without verifying live URL and device behavior.

## Open project decisions
- Exact editions and owned expansions can be selected during library setup; Mahjong variant is essential before its legal hand/scoring profile can be written.
- Solo modes and expansion-only modes should be included where owned, not silently merged into base games.
- GitHub account access was confirmed in conversation; repository creation/Pages publishing have not been performed. Core app not yet created or tested in this research pass.
- Some official PDF screenshots failed due to size or host access; full source and visual verification remain outstanding for affected games. No AI or sync service is assumed in the initial free offline release.
