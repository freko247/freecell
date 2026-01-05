# Change: Move a card from a free cell to a tableau

## Why
This change implements another core mechanic of FreeCell: moving cards from the free cells back to the tableau. This allows players to strategically rearrange the board to access other cards or build sequences.

## What Changes
- Implement game logic to validate moves from a free cell to a tableau pile.
- The move is valid if the destination pile is empty, or if the moved card has a different color and is one rank lower than the top card of the destination pile.
- Update event listeners on tableau piles to handle these moves.
- Update the game state and re-render the board after a successful move.

## Impact
- **Affected specs**: `game`
- **Affected code**: `script.js`
