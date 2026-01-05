## ADDED Requirements
### Requirement: Move Card to a Free Cell
The system SHALL allow a user to move the top card from any tableau column to any empty free cell.

#### Scenario: Valid move to an empty free cell
- **GIVEN** a card is selected from the top of a tableau column
- **AND** there is at least one empty free cell
- **WHEN** the user clicks on an empty free cell
- **THEN** the selected card SHALL be moved from the tableau column to the free cell.
- **AND** the game board display SHALL be updated to reflect the move.

#### Scenario: Invalid move to an occupied free cell
- **GIVEN** a card is selected from the top of a tableau column
- **AND** a free cell is already occupied by another card
- **WHEN** the user clicks on the occupied free cell
- **THEN** the move SHALL be rejected.
- **AND** the selected card SHALL remain in its original position.
