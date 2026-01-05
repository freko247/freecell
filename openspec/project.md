# Project Context

## Purpose
To create a classic, web-based FreeCell solitaire game that is lightweight, easy to play in any modern browser, and has a clean, polished user interface.

## Tech Stack
- **HTML:** For the basic structure and layout of the game board.
- **CSS:** For all styling, including the cards, board, and UI elements.
- **JavaScript (Vanilla):** For all game logic, including shuffling, move validation, and drag-and-drop functionality.

## Project Conventions

### Code Style
- **Formatting:** Use Prettier with default settings for consistent code formatting.
- **Naming:** Use camelCase for variables and functions. Use PascalCase for classes if any are introduced.
- **Structure:** Separate HTML, CSS, and JavaScript into their own files (`index.html`, `style.css`, `script.js`).

### Architecture Patterns
- A simple Model-View-Controller (MVC) approach will be used:
  - **Model:** The core game state and logic (deck, cells, foundations, rules) will be managed in JavaScript.
  - **View:** The HTML and CSS will represent the visual state of the game.
  - **Controller:** JavaScript event listeners will handle user input (e.g., clicks, drag-and-drop) and update the Model and View.

### Testing Strategy
- **Initial Phase:** Manual testing will be sufficient to ensure all game rules and user interactions work as expected.
- **Future Scope:** Unit tests could be added using a framework like Jest to verify the core game logic.

### Git Workflow
- **Branching:** The `main` branch will hold the stable, playable version of the game. Feature development will occur on separate branches (e.g., `feat/drag-and-drop`).
- **Commits:** Commits should follow the Conventional Commits specification (e.g., `feat:`, `fix:`, `style:`).

## Domain Context
- The game follows the standard rules of FreeCell solitaire.
- **Goal:** Move all 52 cards to the four foundation piles, one for each suit, in ascending order from Ace to King.
- **Free Cells:** Four cells that can each hold one card.
- **Tableau:** Eight columns of cards. Cards can be moved between columns in descending order and alternating colors.
- **Moves:** Only the top card of any tableau column or any card in a free cell can be moved.

## Important Constraints
- The project should remain dependency-free (no external libraries or frameworks).
- The game must be fully playable without a server (i.e., it can be run by opening `index.html` locally).

## External Dependencies
- None.
