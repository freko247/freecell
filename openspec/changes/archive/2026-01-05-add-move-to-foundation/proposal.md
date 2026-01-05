# Change: Make it possible to move a card to the foundation

## Why
Moving cards to the foundation is the primary way to win the game of FreeCell. This change implements the logic required for players to complete the game.

## What Changes
- Implement game logic to validate moves from a tableau pile or a free cell to a foundation pile.
- A move is valid if the card is an Ace and the foundation is empty, or if the card is of the same suit and one rank higher than the top card of the foundation pile.
- Add event listeners to the foundation piles to handle move attempts.
- Update the game state and re-render the board after a successful move.

## Impact
- **Affected specs**: `game`
- **Affected code**: `script.js`
