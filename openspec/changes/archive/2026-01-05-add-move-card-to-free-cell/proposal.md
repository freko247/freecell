# Change: Make it possible to move a top card to a free cell

## Why
A core mechanic of FreeCell is the ability to temporarily store cards in the "free cells" to unlock other cards in the tableau. This change is the first step towards implementing playable game logic.

## What Changes
- Implement logic to handle moving a card from the top of a tableau column to an empty free cell.
- Add click handlers to cards and free cells to manage selection and movement.
- Update the game state and re-render the board after a successful move.
- Add visual feedback for selected cards.

## Impact
- **Affected specs**: `game`
- **Affected code**: `script.js`, `style.css`
