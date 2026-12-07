// Original, edition-specific tabletop prompts. These do not enforce card legality.
const firstPlayGuides = {
  4: {
    source: 'https://funko.com/on/demandware.static/-/Sites-funko-master-catalog/default/dw5fee19ae/images/Games%20PDFs/69256-SWRivals-s1-PREMIER-SET-Instructions.pdf',
    setup: [
      'Choose Light or Dark. Each side needs three characters. In the Series 1 Premier Set, use the matching character token for a missing mover.',
      'Each side shuffles its characters’ Action cards together and draws three privately.',
      'Shuffle the Locations, reveal three, and number them with the markers. Set the −1 tokens nearby.',
      'Pick a starting player and hand them the die and High Ground marker.'
    ],
    steps: [
      ['Deploy one character at a time', 'High Ground places first, then alternate until all six are placed. Put each character beside a Location, even one already occupied, or send it to the Bacta Tank.', 'A character in the tank stays there this round. Read Location effects before choosing.'],
      ['Find the Locations that can score', 'Roll the prism die and find the indicated Location markers. A gold triangle means the faceup Location or Locations with the highest point value.', 'With six or fewer Locations in the collection, reroll results that pick every Location until the deck runs out. Once it is empty, skip the roll and use all remaining Locations.'],
      ['Choose Action cards in secret', 'Each player selects one card face down. High Ground reveals and resolves first, then the other player resolves theirs.', 'A card may be chosen regardless of where its character is. Apply the card’s text, not an assumed target. You can score qualifying missions when their conditions are met, following the card’s wording.'],
      ['Compare influence and collect points', 'Score the eligible Locations in marker order. Add together the influence of your characters at each, after tokens and effects. The larger total wins; a positive tie goes to High Ground.', 'Zero influence never claims a Location. Put earned Locations and scored missions in your score pile.'],
      ['Reset and pass High Ground', 'Replace scored Locations if possible, clear −1 tokens only from characters in the Bacta Tank, and take back your characters. Discard played Actions and refill as allowed by your hand limit.', 'Pass High Ground to the other player. When the last Location has been scored, compare point totals; break a tie by counting scored Locations.']
    ]
  },
  6: {
    source: 'https://files.disneylorcana.com/Shimmering-Skies_Quick_Start_Book_EN.pdf',
    setup: [
      'Use two ready-to-play starter decks for a standard game. Keep the decks separate and shuffle each one.',
      'Put damage counters and a lore tracker nearby. Set both players to zero lore and randomly choose the starting player.',
      'Draw seven cards each and keep them private. For a first learning game, you can skip the optional opening hand change.'
    ],
    steps: [
      ['Ready, check, draw', 'Stand your sideways cards upright. Resolve any start-of-turn effects and gain lore from locations already in play. Then draw one card.', 'The starting player skips the draw on their first turn.'],
      ['Add ink if useful', 'Find a card in your hand with the inkwell symbol around its cost. Reveal it, then put it face down in the inkwell, where it is worth one ink.', 'Normally add at most one card to the inkwell each turn. Spending ink means turning ink cards sideways, not removing them.'],
      ['Play a card you can afford', 'Turn ready ink cards sideways to pay the cost in the upper left. Put a character, item or location into play; resolve and discard an Action.', 'A new character normally waits until your next turn to quest, challenge or use an ability that requires turning sideways.'],
      ['Choose what your ready characters do', 'Turn an eligible character sideways to quest and gain its printed lore, or to challenge an opposing sideways character. For a character challenge, each deals its Strength in damage to the other at the same time.', 'Damage stays on cards; discard a character when damage reaches its Willpower. The same character normally cannot quest and challenge in one turn. Use the rulebook for abilities, songs, and location challenges.'],
      ['Finish your turn or win', 'You may play cards, use abilities and act with eligible characters in any legal order. When you are done, pass.', 'Track lore as it is earned. Reaching 20 or more wins the standard game. This guide is not for Pack Rush or a custom starter scenario.']
    ]
  },
  12: {
    source: 'https://rummikub.com/wp-content/uploads/2025/06/4600-0236-0013-EN-_rummikub-Classic.pdf',
    setup: [
      'For Classic, mix all 106 tiles face down. Each player draws a tile; highest number starts. Return those tiles and mix again.',
      'Give everyone 14 tiles face down. Stand them on private racks and leave the rest as the shared draw pool.',
      'Look for groups (same number, different colors) or runs (consecutive numbers in one color). A set needs at least three tiles.'
    ],
    steps: [
      ['Make your first play from your own rack', 'You need one or more legal sets totaling at least 30. For example, 9–10–11 in one color totals 30. If you cannot or choose not to open, draw one and pass.', 'Count only tiles from your rack for this opening. A drawn tile must wait until your next turn. A 1 cannot follow a 13.'],
      ['Build on the table after opening', 'On a later turn, play another set, add one of your tiles to a legal set, or rearrange tiles to make new sets. If you do not play, draw one and end your turn.', 'Every tile on the table must finish in a legal set with no loose tiles. A same-number group cannot repeat a color.'],
      ['Use jokers carefully', 'A joker stands for a missing tile. After opening, you may free a joker with a legal replacement or rearrangement and use it in a new set that turn.', 'You must also use at least one rack tile that turn. See your rule sheet for the timing and penalty rules.'],
      ['Check whether the game is over', 'The first person to empty their rack wins. If the draw pool is empty, keep playing until nobody can play; the lowest remaining rack value wins.', 'For ordinary scoring, leftover tile numbers are penalties and a joker counts 30; the winner earns the sum of the other players’ penalties. Follow the printed scoring sheet if the pool runs out.']
    ]
  },
  13: {
    source: 'https://assets-us-01.kc-usercontent.com/500e0a65-283d-00ef-33b2-7f1f20488fe2/e871dba4-8cac-486f-bf67-1a67cc42ce66/F88470000_INST_526375_LIFE_IN_RETERRA_F24.pdf',
    setup: [
      'Unfold the setup board. For your first game, use Set 1 Essentials, purple side up. Stock the building spaces for your player count.',
      'Put out inhabitants and junk tokens. Give each player one random logo starter tile faceup and three other land tiles to keep private.',
      'Lay five land tiles faceup and stack the rest face down. Choose the first player; then go left.'
    ],
    steps: [
      ['Place one land tile', 'Choose one from the public row or your three private tiles. Rotate it as needed and line up an entire tile edge with your community.', 'Terrain does not have to match, but connected matching terrain can score. Keep the community within four land tiles across and four down.'],
      ['Decide if you want a building or inhabitant', 'If the new tile has a gear, you may put an inhabitant on one of its gears, or place one building over the matching layout of gears.', 'Building spaces must all share one terrain type and have gears, with at least one on this turn’s new tile. You can skip this action.'],
      ['Check powers, then refill', 'Use eligible building powers when they apply. Unless a card says otherwise, a building starts working on your next turn. Replace a tile you took from the public row.', 'You never replace a private tile. If a power says neighbor, check the person immediately to your left or right as applicable.'],
      ['Score completed communities', 'When everyone has a 4-by-4 community, use the score pad for terrain, surrounded energy, relics, inhabitants, buildings and junk.', 'Highest score wins. The pad and building cards are the scoring reference; use the app to record the outcome.']
    ]
   },
  9: {
    source: 'https://unstablegameswiki.com/images/3/31/Happy_Little_Dinosaurs-Rules_v5.pdf',
    setup: [
      'Each player takes a dinosaur board and its matching piece. Start on the first space of your escape route.',
      'Separate the two decks. In the published two-player variant, first remove Point cards valued 1, 2 or 3. Deal five Main cards to everyone.',
      'Leave room for the faceup Disaster and for a Main-deck discard pile.'
    ],
    steps: [
      ['Reveal a disaster and choose a card', 'Turn over a Disaster and read it aloud. Everyone chooses one Point card face down, then reveals together.', 'If you have no Point card at selection, discard your hand and draw five until you can play one.'],
      ['Work out everyone’s score', 'Start with the number on your Point card. Apply the current Disaster type’s dinosaur trait and any relevant Point and Instant effects at their printed timing.', 'Most Point effects resolve low value first; check the rules if values tie or a card specifies a different timing.'],
      ['Award points and assign the disaster', 'The highest scorer moves that many spaces; multiple highest scorers can all score. The lowest takes the Disaster. If lowest is tied, use Sudden Death under the printed rules.', 'If everyone tied, return the Disaster to the bottom and nobody earns round points. A player taking a Disaster can discard one card from hand.'],
      ['Escape, refill and check for a winner', 'Check disaster elimination, then surviving dinosaurs move a space for every Disaster in their own area, refill to five, and clear played cards.', 'The first to 50 or last surviving dinosaur wins. Two-player elimination thresholds differ; follow the two-player section, not the standard three-disaster rule.']
    ]
  },
  14: {
    source: 'https://www.youtube.com/watch?v=QgRJaarwmb0',
    // Details cross-checked against the published Dized rules adaptation:
    // https://rules.dized.com/game/bV599iuFT2683nQZHFosqA/faq
    setup: [
      'Choose device colors and take your Tier 2–4 devices. Take four Tier 1s with two players, three with three, or two with four.',
      'Give everyone 50 Interstellar Credits. Mix the tiles face down and give each person one secret tile.',
      'Put the Cruiser on Cycle I and have the best photographer take the first turn. Continue clockwise.'
    ],
    steps: [
      ['Take one action', 'Choose one empty space. Put down one of your Imaging Devices, draw and place a random tile faceup, or place your secret tile faceup.', 'A placed piece stays where it is this Cycle. Pass only if there is nothing you can play.'],
      ['Plan both lines', 'Look across the row and down the column before placing a device. Photo Ops add value; Hazards reduce it. A high Tier amplifies either result.', 'Save a high Tier for a line worth committing to. Check the rules for special tiles instead of treating them as ordinary numbered tiles.'],
      ['Score when the grid fills', 'Go through lines 1–11. For each line, total Photo Ops minus Hazards and account for special tiles. Each player multiplies the result by their own total device Tiers in that line.', 'Record the increase or loss in Credits. A device counts once in its row and once in its column.'],
      ['Reset the Cycle or count the winner', 'Recover used Tier 1 devices and return used higher Tiers to the box. Use the rulebook reset for the next Cycle and advance the Cruiser.', 'After the third Cycle, compare Credits. The most Credits wins.']
    ]
  },
  32: {
    source: 'https://bigpotato.com/products/herd-mentality',
    // Examples checked against Big Potato’s printed rule sheet:
    // https://www.bsbwlibrary.org/wp-content/uploads/2025/02/Herd-Mentality-Resized.pdf
    setup: [
      'Put the cow tokens and Pink Cow within reach. Give everyone something to write on.',
      'Choose someone to read the cards and hand out cows. They also play.'
    ],
    steps: [
      ['Read a question and answer privately', 'The reader reads one question aloud. Everyone writes an answer they think others will choose.', 'No discussion or peeking until everyone is ready.'],
      ['Reveal answers and look for the biggest group', 'Start with the reader and reveal everyone’s answers. Each person in the single largest matching group gets one cow.', 'If the largest groups tie, nobody earns a cow. For example, two matching pairs split the vote.'],
      ['Find out whether the Pink Cow moves', 'If exactly one person gave an answer that matched nobody else, that person takes the Pink Cow.', 'If multiple answers stood alone, the cow stays where it is. Its holder can score, but cannot win while holding it.'],
      ['Check the win and start another question', 'A player with eight cows can win if they are not holding the Pink Cow. If multiple players reach eight together, increase the target and keep playing until a legal winner takes the lead.', 'Record cow totals and who holds the Pink Cow; secret answers stay on paper.']
    ]
   },
  27: {
    source: 'https://cdn.shopify.com/s/files/1/0611/3958/3198/files/Blank_Slate_Rules_Rev_2026.pdf?v=1786470266',
    setup: [
      'Give everyone a slate and marker, write their names on the matching color bars of the score board, and pick the first cue reader.'
    ],
    steps: [
      ['Read the cue, then write privately', 'The reader shows a Word Cue and reads it aloud. Everyone writes a word that completes the phrase on their slate.', 'Try to match exactly one other person, without giving a hint.'],
      ['Reveal and score matching groups', 'Show answers and score each group of matching words. A matching pair earns three points each; a group of three or more earns one each.', 'Answers with no match score zero. Apply the printed matching-word rules if a spelling or word-form disagreement comes up.'],
      ['Pass the reader role and check the score', 'Erase answers, choose the next cue reader as directed, and play another cue if needed.', 'Keep cumulative scores. The goal is 25 points; use the printed tie rule if needed.']
    ]
  },
  30: {
    source: 'https://www.explodingkittens.com/pages/how-to-play-exploding-kittens',
    // Original edition rule sheet: https://cdn.svc.asmodee.net/staging-asmodeeca/uploads/2023/04/English.pdf
    setup: [
      'For the 2–5-player Original Edition, remove all Exploding Kittens and Defuses. Give one Defuse to each player.',
      'Mix the rest of the Defuses back in, except for two or three players use only two extras. Shuffle and deal seven more cards each.',
      'Shuffle in one fewer Exploding Kitten than the number of players. Set aside the rest. Pick who starts and leave a discard area.'
    ],
    steps: [
      ['Play any number of cards or pass', 'You can play no cards, one card, or several before drawing. Play them face up and resolve each instruction as you go.', 'Read the card. For example, See the Future lets you look ahead, and Skip ends the turn without drawing.'],
      ['Draw to end your turn', 'If an action did not end your turn or change how you draw, take the top card. A normal draw ends your turn; go clockwise.', 'An opponent’s Attack can require separate full turns, not just an immediate double draw.'],
      ['Handle an Exploding Kitten', 'Reveal it right away. To survive, discard a Defuse and secretly place the Kitten anywhere back in the draw pile. Do not reorder or inspect the other cards.', 'If you cannot Defuse, you are out. A Nope cannot cancel a Kitten or Defuse. The last player left wins.']
    ]
  },
  34: {
    source: 'https://www.explodingkittens.com/pages/rules-throw-throw-burrito-original-edition',
    // Original rule sheet: https://cdn.svc.asmodee.net/staging-asmodeeca/uploads/2023/04/burrito-english.pdf
    setup: [
      'Clear a safe play area and use only the soft pieces. Set the two Burritos and Bruises where people can reach them.',
      'Follow the box’s deal: a right-hand personal draw pile for each player, two community piles and five cards in hand.'
    ],
    steps: [
      ['Everyone draws and discards together', 'Pass one unwanted card facedown to the player on your left, then draw from your right-hand pile. Use a community pile only while your own is empty.', 'Always discard before drawing. Keep at most five cards in hand.'],
      ['Lay down a matching set', 'Put three identical cards faceup beside you and refill your hand. Normal sets earn one point. A matching battle set earns two and stops all play while the battle happens.', 'Call the battle type. A Brawl is for your two neighbors, a War for everyone except you, and a Duel for two players you choose. Use the book’s special rules for two players.'],
      ['Resolve the battle and restart', 'Use the printed battle rules for hits, misses and catches. Give a single Bruise to the loser, return the Burritos, then resume the card play.', 'Each Bruise costs one point; the battle winner gets no direct points.'],
      ['Score the round, then the match', 'The last Bruise ends the round. Total sets and subtract Bruises. Give the first-round winner the badge, reset, and play the second round.', 'If the badge holder wins again, they win the game. If not, the two round winners Duel. See the manual for tied scores.']
    ]
  },
  35: {
    source: 'https://tacocatgames.com/wp-content/uploads/2022/05/taco_cat_instructions_2022.pdf',
    setup: [
      'Shuffle and divide the cards evenly as directed by the Original Edition sheet. Keep your pile face down without looking at it. Leave a shared pile space in the middle.'
    ],
    steps: [
      ['Say the next word and flip a card', 'The player to the dealer’s left says Taco and flips outward so everyone sees the card together. Continue left through Taco, Cat, Goat, Cheese and Pizza, then repeat.', 'Pay attention to the word and the newly flipped card, not the card below it.'],
      ['React to a match or a special card', 'If card and word match, reach for the center. For Gorilla, beat your chest first; Groundhog, knock with both hands; Narwhal, make a horn above your head.', 'Use a gentle tap. Last to react correctly takes the pile; mistakes such as a false start can also make you take it.'],
      ['Restart the chant and check for a winner', 'Whoever picks up the pile puts it under their own cards and starts again at Taco.', 'An empty pile is not an automatic win. Keep saying words without flipping; be the first to react correctly on a match or special card to win.']
    ]
  }
};
