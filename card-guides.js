/* Original quick-start summaries for named table variants. No game engine or scoring automation. */
const cardGuides = [
  {
    name: 'Euchre',
    players: '4',
    difficulty: 'Intermediate',
    variant: '24-card partnership Euchre, first to 10',
    source: 'https://bicyclecards.com/how-to-play/euchre',
    setup: 'Keep 9 through ace of every suit, no joker. Partners sit opposite. Deal five to each player in two packets (2 then 3, or 3 then 2) and flip the top card of the four remaining cards.',
    steps: [
      'Choose trump: starting left of the dealer, accept the face-up suit or pass. If anyone accepts, the dealer takes that card and discards one. The team that picked trump must take at least three of the five tricks.',
      'If everyone passed, turn that card down. Starting at the same seat, name a different suit or pass. If everyone passes again, deal rotates left and a new hand begins. “Stick the dealer” is a different house rule.',
      'Read the jacks before playing: the jack of trump is strongest, then the other jack of the same color. That second jack counts as trump, not its printed suit. Then come ace, king, queen, 10 and 9 of trump.',
      'Play a trick (one card per player). Start to the dealer’s left, skipping that seat if the player is sitting out for a loner. Match the lead suit if you can; otherwise play any card. Highest trump wins, or the highest card of the lead suit if no trump was played. The winner leads next.',
      'Score the hand: makers get 1 for three or four tricks, 2 for all five. If they take fewer than three, defenders get 2. A maker who calls “alone” when choosing trump sits their partner out and earns 4 for all five, or 1 for three or four.'
    ]
  },
  {
    name: 'Basic Rummy',
    players: '2–6',
    difficulty: 'Easy',
    variant: 'Straight Rummy, ace low',
    source: 'https://bicyclecards.com/how-to-play/rummy-rum',
    setup: 'Use one 52-card deck, no jokers. Deal 10 each for two players, 7 each for three or four, or 6 each for five or six. Set the rest face-down and flip the top card beside it as the discard pile. The player left of the dealer starts.',
    steps: [
      'Draw one card: take the top face-down card or the top discard. You cannot take cards from deeper in the discard pile in this version.',
      'If you can, play a meld: three or four cards of the same rank, or three or more consecutive cards of one suit. For example, 4♥, 5♥, 6♥ is a run. Ace goes below 2.',
      'You may add matching cards to melds already on the table. For example, add 7♥ to that heart run. Keep these additions on the table.',
      'Discard one card to finish your turn if you have any left. If you drew the top discard, you cannot throw that same card back immediately. If the stock runs out, the next player may draw the top discard or turn the discard pile over without shuffling.',
      'Go out by using or discarding your last card. Score opponents’ leftovers: face cards 10, aces 1, others face value. Double that score if your first meld or layoff of the hand also empties your hand.'
    ]
  },
  {
    name: 'Gin Rummy',
    players: '2',
    difficulty: 'Intermediate',
    variant: 'Classic 10-card Gin, 20-point gin and 10-point undercut',
    source: 'https://www.pagat.com/rummy/ginrummy.html',
    setup: 'Use one 52-card deck without jokers. Deal 10 cards to each player, and flip the next card to start the discard pile. The non-dealer gets first refusal on that face-up card.',
    steps: [
      'For the opening card, the non-dealer may take it or pass, then the dealer may take it or pass. If both pass, the non-dealer must draw from the stock.',
      'From then on, draw the top stock or discard card and finish by discarding. Do not immediately discard the card you took from the discard pile.',
      'Keep melds in your hand until the hand ends. Sets are three or four of the same rank; runs are three or more consecutive cards of one suit, with ace low. Unmatched cards (deadwood) count ace 1, face cards 10 and number cards at face value.',
      'After discarding, you can knock with 10 or fewer deadwood points, or declare gin at zero. Both hands are shown. The opponent may add unmatched cards to your melds after a knock, but not after gin.',
      'Score the difference if the knocker has less deadwood. If the opponent ties or beats the knocker, the opponent scores the difference plus 10. Gin scores 20 plus the opponent’s deadwood. With no knock after the third-to-last stock card is drawn and discarded, redeal without scoring. Play hands toward 100.'
    ]
  },
  {
    name: '500 Rummy',
    players: '2–8',
    difficulty: 'Intermediate',
    variant: '500 Rum with wild jokers (Pagat rules)',
    source: 'https://www.pagat.com/rummy/500rum.html',
    setup: 'Use a deck with two jokers for 2–4 players, or two such decks for 5–8. Deal 13 each for two players or 7 each otherwise. Flip one card beside the stock. Spread face-up discards so you can see their order.',
    steps: [
      'Draw one from stock or take the top discard. To take a deeper discard, you must play that specific card in a meld immediately and pick up every discard above it too.',
      'Meld three or four cards of a rank (different suits) or at least three consecutive cards of one suit. An ace can go before 2 or after king, never wrap around. Say what a joker represents when you play it.',
      'Lay off on existing melds if you can. Keep all cards you personally play in front of you for scoring, and tell the table which meld each layoff extends.',
      'Discard one unless you have melded out. If you took just the top discard, throw away a different card. The hand ends when someone empties their hand or stock is empty and the next player declines the discard.',
      'Add the value you played and subtract the value still in your hand: faces 10, numbers at face value, jokers/aces 15, except an ace played low in a run counts 1. Highest total wins once someone reaches 500.'
    ]
  },
  {
    name: 'Go Fish',
    players: '2–5',
    difficulty: 'Easy',
    variant: 'Four-of-a-kind books',
    source: 'https://bicyclecards.com/how-to-play/go-fish',
    setup: 'Remove jokers. Deal 7 each for two or three players, or 5 each for four or five. Leave the rest face-down. Start left of the dealer.',
    steps: [
      'Pick any opponent and ask for a rank you already hold. For example, if you have a 7, ask someone for all their 7s.',
      'If they have any, take all cards of that rank and ask again. If they say “Go fish,” draw one card. Show it and ask again only if it matches the rank you requested; otherwise the turn passes left.',
      'Lay down all four cards of a rank as soon as you have them. If your hand is empty when your turn comes, draw from the stock if you can.',
      'When all 13 books are on the table, the most books wins.'
    ]
  },
  {
    name: 'Crazy Eights',
    players: '2–5+',
    difficulty: 'Easy',
    variant: 'Five-card deal; draw until playable',
    source: 'https://bicyclecards.com/how-to-play/crazy-eights',
    setup: 'Use 52 cards without jokers. Deal five to each player, and flip a starter from the rest. If it is an eight, return it to the middle of the stock and flip another. Start on the dealer’s left.',
    steps: [
      'Play one card of the same rank or suit as the top card. On a queen of clubs, any queen or any club will work.',
      'An eight is wild. If you play one, name a suit. The next player must play that suit or another eight.',
      'If you cannot play, draw until you can play or the stock runs out. Pass if it runs out and you are still stuck. This version also lets you choose to draw even when you already hold a playable card.',
      'The first empty hand wins. To keep a score, count the other hands: 50 per eight, 10 per face card or ten, 1 per ace, and face value for the rest.'
    ]
  },
  {
    name: 'Old Maid',
    players: '2–5+',
    difficulty: 'Easy',
    variant: 'One queen removed, pairs by rank',
    source: 'https://bicyclecards.com/how-to-play/old-maid',
    setup: 'Remove the jokers and one queen from the deck. Deal all 51 cards one at a time around the table. Unequal hands are fine.',
    steps: [
      'Everyone puts down matching pairs from their hand. For three of a kind, remove just one pair.',
      'The dealer fans out their cards with backs toward the player on their left. That player draws a card without seeing its face, checks for a pair, then offers their own hand to the next player on the left.',
      'Keep going around the table, skipping players who have no cards. The last unpaired card is a queen. Try not to be the person left holding it.'
    ]
  },
  {
    name: 'War',
    players: '2',
    difficulty: 'Easy',
    variant: 'One face-down card per tie',
    source: 'https://bicyclecards.com/how-to-play/war',
    setup: 'Use the whole 52-card deck without jokers. Deal 26 cards to each player. Keep both stacks face-down. Ace is high and suits do not matter.',
    steps: [
      'Flip your top cards at the same time. The higher rank takes both cards and puts them on the bottom of their stack.',
      'On a tie, both players put one card face-down and then flip another face-up. The higher face-up rank takes the whole pile. Repeat if you tie again.',
      'One player wins when they have all the cards. Agree before play on how to handle a player running short in a tie; for example, losing if they cannot complete the tie.'
    ]
  },
  {
    name: 'Hearts',
    players: '4',
    difficulty: 'Intermediate',
    variant: 'American Hearts; left, right, across, keep',
    source: 'https://www.pagat.com/reverse/hearts.html',
    setup: 'Use 52 cards without jokers. Deal 13 each. In the first hand, everyone chooses three cards to pass left before picking up their new cards. Pass right on hand two, across on hand three and keep all cards on hand four. Repeat.',
    steps: [
      'The 2♣ holder opens with that card. Play one card of the same suit as the first card if you can. Otherwise play any suit. There is no trump.',
      'Highest card of the leading suit wins the four-card trick. The winner sets those cards aside and leads next. Do not lead a heart until someone has played a heart, unless only hearts remain in your hand.',
      'After 13 tricks, add one penalty point for each heart you took and 13 for Q♠. For this table, if someone took all 26 penalty points, give everyone else 26 instead (shooting the moon).',
      'When someone reaches 100 or more, lowest total wins. This guide follows Pagat’s first-trick rule; some tables forbid throwing a penalty card on the first trick, so agree before dealing.'
    ]
  },
  {
    name: 'Spades',
    players: '4',
    difficulty: 'Intermediate',
    variant: 'Partnership Spades; nil and bags, no blind nil',
    source: 'https://www.pagat.com/auctionwhist/spades.html',
    setup: 'Partners sit opposite. Use 52 cards without jokers. Deal 13 each. Starting left of the dealer, each player bids how many tricks they expect to win. Add the partners’ bids for the team target.',
    steps: [
      'Left of the dealer leads a non-spade. Follow the lead suit if you can. If you cannot, you may play any card. Spades are always trump: highest spade wins, otherwise highest of the lead suit.',
      'The trick winner leads next. You may lead spades once someone has played a spade on another suit, or if your hand has only spades. Play until all 13 tricks are taken.',
      'Make your team bid for 10 points per trick bid plus 1 per extra trick (a bag). Miss the bid and lose 10 per trick bid. Every 10 bags costs the team 100 points.',
      'A nil bid means that player aims to win no tricks. It pays +100 if successful or −100 if it fails, separate from their partner’s contract. Tricks from a failed nil do not help the partner’s bid and count as bags in this version.',
      'Play to 500. If both teams get there in the same hand, the higher score wins.'
    ]
  }
];
