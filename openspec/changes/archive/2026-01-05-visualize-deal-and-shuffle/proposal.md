# Change: Visualize the deck, shuffling, and dealing

## Why
To make the game interactive and playable, the user needs to see the cards on the screen. This change focuses on rendering the initial state of the game, including the deck, the shuffling process, and the final dealt tableau.

## What Changes
- Render card elements in the DOM.
- Create visual representations for the tableau, stock, and waste piles.
- Display cards as face-up or face-down.
- Add a visual indicator for shuffling.
- Animate the dealing of cards to the tableau.

## Impact
- **Affected specs**: `game`
- **Affected code**: `script.js`, `style.css`, `index.html`
