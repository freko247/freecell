## ADDED Requirements
### Requirement: Move Card from Free Cell to Tableau
The system SHALL allow a user to move a card from a free cell to a tableau column, provided the move adheres to the rules of FreeCell.

#### Scenario: Valid move to an empty tableau column
- **GIVEN** a card is selected from a free cell
- **AND** a tableau column is empty
- **WHEN** the user clicks on the empty tableau column
- **THEN** the selected card SHALL be moved from the free cell to the tableau column.

#### Scenario: Valid move to a non-empty tableau column
- **GIVEN** a card is selected from a free cell (e.g., the 7 of Hearts)
- **AND** the top card of a tableau column is of a different color and one rank higher (e.g., the 8 of Spades)
- **WHEN** the user clicks on that tableau column
- **THEN** the selected card SHALL be placed on top of the destination tableau column.

#### Scenario: Invalid move due to same color
- **GIVEN** a card is selected from a free cell (e.g., the 7 of Hearts)
- **AND** the top card of a tableau column is of the same color (e.g., the 8 of Diamonds)
- **WHEN** the user clicks on that tableau column
- **THEN** the move SHALL be rejected and the card SHALL remain in the free cell.

#### Scenario: Invalid move due to non-sequential rank
- **GIVEN** a card is selected from a free cell (e.g., the 7 of Hearts)
- **AND** the top card of a tableau column is of a different color but not sequentially the next rank (e.g., the 9 of Spades)
- **WHEN** the user clicks on that tableau column
- **THEN** the move SHALL be rejected and the card SHALL remain in the free cell.

#### Scenario: Invalid move due to higher rank
- **GIVEN** a card is selected from a free cell (e.g., the 7 of Hearts)
- **AND** the top card of a tableau column is of a different color but a lower rank (e.g., the 6 of Clubs)
- **WHEN** the user clicks on that tableau column
- **THEN** the move SHALL be rejected and the card SHALL remain in the free cell.
