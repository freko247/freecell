# FreeCell Solitaire

This project is a web-based implementation of the card game FreeCell Solitaire, built using HTML, CSS, and vanilla JavaScript.

## How to Play

1.  Open the `index.html` file in a modern web browser.
2.  Click the "New Game" button to start.
3.  The objective is to move all 52 cards to the four foundation piles, one for each suit, in ascending order from Ace to King.
4.  Use the four "free cells" in the top-left as temporary storage for single cards.
5.  Move cards between the eight tableau columns in the main area. Cards must be stacked in descending order and alternating colors.

## Development Process using OpenSpec

This project was developed using a spec-driven methodology, guided by the `openspec` tool. The development was done in an iterative manner, with each new piece of functionality being defined in a "change proposal" before any code was written.

This process ensured that every feature was well-defined, with clear requirements and acceptance criteria. The history of the development can be seen in the archived change proposals:

1.  **`add-deck-and-deal-logic`**: This was the first step, establishing the basic data structures for a deck of cards and the logic for shuffling and dealing them according to the rules of FreeCell.

2.  **`visualize-deal-and-shuffle`**: With the core logic in place, this change focused on rendering the game state in the browser, making the deck, cards, and tableau visible to the user.

3.  **`add-move-card-to-free-cell`**: This introduced the first piece of interactive gameplay, allowing the player to move a card from the top of a tableau column into an empty free cell.

4.  **`add-move-free-cell-to-tableau`**: This added the ability to move cards *out* of the free cells and back onto the tableau, a crucial strategic element of the game.

5.  **`add-move-to-foundation`**: This implemented the final core mechanic and the primary win condition: moving cards to the foundation piles.

Each of these changes included a proposal, a detailed task list, and a spec file defining the requirements, which can be found in the `openspec/changes/archive/` directory. This structured approach, facilitated by `openspec`, allowed for a clear and organized development process from the initial concept to a playable game.
