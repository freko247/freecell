## ADDED Requirements
### Requirement: Card Visualization
The system SHALL render cards on the screen, showing their rank and suit if face-up, or a card back if face-down.

#### Scenario: Face-up card
- **GIVEN** a card is face-up
- **WHEN** the game board is rendered
- **THEN** the card's rank and suit SHALL be clearly visible.

#### Scenario: Face-down card
- **GIVEN** a card is face-down
- **WHEN** the game board is rendered
- **THEN** a generic card back design SHALL be displayed.

### Requirement: Game Board Visualization
The system SHALL render the tableau and stock piles in their designated areas on the screen.

#### Scenario: Initial Deal
- **GIVEN** a new game has been started
- **WHEN** the cards are dealt
- **THEN** the seven tableau piles SHALL be rendered in their correct layout.
- **AND** the stock pile SHALL be rendered with the remaining cards.
