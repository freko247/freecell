## ADDED Requirements
### Requirement: Move Card to Foundation
The system SHALL allow a user to move a card from a tableau column or a free cell to a foundation pile, provided the move adheres to the rules of FreeCell.

#### Scenario: Valid move of an Ace to an empty foundation
- **GIVEN** an Ace is selected from a tableau pile or free cell
- **AND** a foundation pile is empty
- **WHEN** the user clicks on the empty foundation pile
- **THEN** the Ace SHALL be moved to the foundation pile.

#### Scenario: Valid move of a sequential card to a foundation
- **GIVEN** the top card of the Hearts foundation is an Ace
- **AND** the 2 of Hearts is selected
- **WHEN** the user clicks on the Hearts foundation pile
- **THEN** the 2 of Hearts SHALL be moved to the foundation pile.

#### Scenario: Invalid move of a non-Ace card to an empty foundation
- **GIVEN** a 2 of Spades is selected
- **AND** a foundation pile is empty
- **WHEN** the user clicks on the empty foundation pile
- **THEN** the move SHALL be rejected.

#### Scenario: Invalid move due to wrong suit
- **GIVEN** the top card of the Hearts foundation is an Ace
- **AND** the 2 of Spades is selected
- **WHEN** the user clicks on the Hearts foundation pile
- **THEN** the move SHALL be rejected.

#### Scenario: Invalid move due to non-sequential rank
- **GIVEN** the top card of the Hearts foundation is an Ace
- **AND** the 3 of Hearts is selected
- **WHEN** the user clicks on the Hearts foundation pile
- **THEN** the move SHALL be rejected.
