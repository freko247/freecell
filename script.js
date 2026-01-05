document.addEventListener('DOMContentLoaded', () => {
    const SUITS = ["hearts", "diamonds", "clubs", "spades"];
    const RANKS = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"];

    let gameState = {};
    let selected = null; // { element, type ('tableau' or 'freeCell'), card, pileIndex, cardIndex }

    // --- Classes ---
    class Card {
        constructor(suit, rank) {
            this.suit = suit;
            this.rank = rank;
            this.faceUp = false;
        }

        getHTML() {
            const cardDiv = document.createElement('div');
            cardDiv.classList.add('card', this.suit);
            cardDiv.dataset.rank = this.rank;
            cardDiv.dataset.suit = this.suit;

            if (this.faceUp) {
                cardDiv.classList.add('face-up');
                let rankDisplay = this.rank.charAt(0).toUpperCase();
                if (this.rank === '10') rankDisplay = '10';
                if (this.rank === 'ace') rankDisplay = 'A';
                if (this.rank === 'jack') rankDisplay = 'J';
                if (this.rank === 'queen') rankDisplay = 'Q';
                if (this.rank === 'king') rankDisplay = 'K';
                
                cardDiv.innerHTML = `
                    <div class="rank">${rankDisplay}</div>
                    <div class="suit">${this.suit === 'diamonds' ? '&diams;' : '&' + this.suit + ';'}</div>
                `;
            } else {
                cardDiv.classList.add('face-down');
            }
            return cardDiv;
        }
    }

    class Deck {
        constructor() {
            this.cards = [];
            for (const suit of SUITS) {
                for (const rank of RANKS) {
                    this.cards.push(new Card(suit, rank));
                }
            }
        }

        shuffle() {
            for (let i = this.cards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
            }
        }
    }

    // --- Game Logic ---
    function startNewGame() {
        console.log('Starting a new game...');
        selected = null;
        gameState = {
            tableau: Array(8).fill(null).map(() => []),
            freeCells: Array(4).fill(null),
            foundations: Array(4).fill(null).map(() => []),
        };

        const deck = new Deck();
        deck.shuffle();

        let currentPile = 0;
        while (deck.cards.length > 0) {
            const card = deck.cards.pop();
            card.faceUp = true;
            gameState.tableau[currentPile].push(card);
            currentPile = (currentPile + 1) % 8;
        }
        
        renderGame();
        console.log('Game dealt.');
    }

    function selectCard(element, type, pileIndex, cardIndex) {
        const card = (type === 'tableau') ? gameState.tableau[pileIndex][cardIndex] : gameState.freeCells[pileIndex];
        
        // Prevent selecting non-top cards in tableau
        if (type === 'tableau' && cardIndex !== gameState.tableau[pileIndex].length - 1) {
            return;
        }

        if (selected) {
            selected.element.classList.remove('selected');
            if (selected.card === card) { // Deselect
                selected = null;
                return;
            }
        }
        
        selected = { element, type, card, pileIndex, cardIndex };
        element.classList.add('selected');
    }

    function selectFreeCell(cellIndex) {
        if (!selected) return; // Nothing selected

        if (gameState.freeCells[cellIndex] === null) {
            // Move card from its original location
            if (selected.type === 'tableau') {
                const pile = gameState.tableau[selected.pileIndex];
                pile.pop();
            } else { // from another free cell
                gameState.freeCells[selected.pileIndex] = null;
            }
            
            gameState.freeCells[cellIndex] = selected.card;
            selected = null;
            renderGame();
        }
    }

    function selectTableauPile(pileIndex) {
        if (!selected) return; // Nothing selected

        const destinationPile = gameState.tableau[pileIndex];
        if (isValidTableauMove(selected.card, destinationPile)) {
            // Move card from its original location
            if (selected.type === 'tableau') {
                gameState.tableau[selected.pileIndex].pop();
            } else { // from a free cell
                gameState.freeCells[selected.pileIndex] = null;
            }
            
            destinationPile.push(selected.card);
            selected = null;
            renderGame();
        } else if (selected) {
            // If the move is invalid, just deselect the card
            selected.element.classList.remove('selected');
            selected = null;
        }
    }

    function handleTableauCardClick(e, element, pileIndex, cardIndex) {
        e.stopPropagation();

        if (selected) {
            // If a card is already selected, treat this as a move attempt to this pile.
            selectTableauPile(pileIndex);
        } else {
            // If no card is selected, select this one.
            selectCard(element, 'tableau', pileIndex, cardIndex);
        }
    }

    function isValidTableauMove(cardToMove, destinationPile) {
        if (destinationPile.length === 0) {
            return true;
        }
        const topCard = destinationPile[destinationPile.length - 1];
        const cardColor = (cardToMove.suit === 'hearts' || cardToMove.suit === 'diamonds') ? 'red' : 'black';
        const topCardColor = (topCard.suit === 'hearts' || topCard.suit === 'diamonds') ? 'red' : 'black';

        if (cardColor === topCardColor) {
            return false;
        }

        const rankIndex = RANKS.indexOf(cardToMove.rank);
        const topRankIndex = RANKS.indexOf(topCard.rank);

        return topRankIndex === rankIndex + 1;
    }

    function selectFoundation(foundationIndex) {
        if (!selected) return;

        const destinationPile = gameState.foundations[foundationIndex];
        if (isValidFoundationMove(selected.card, destinationPile)) {
            // Move card from its original location
            if (selected.type === 'tableau') {
                gameState.tableau[selected.pileIndex].pop();
            } else { // from a free cell
                gameState.freeCells[selected.pileIndex] = null;
            }
            
            destinationPile.push(selected.card);
            selected = null;
            renderGame();
        }
    }

    function isValidFoundationMove(cardToMove, destinationPile) {
        const topCard = destinationPile.length > 0 ? destinationPile[destinationPile.length - 1] : null;

        if (!topCard) { // Pile is empty
            return cardToMove.rank === 'ace';
        }

        if (cardToMove.suit !== topCard.suit) {
            return false;
        }

        const rankIndex = RANKS.indexOf(cardToMove.rank);
        const topRankIndex = RANKS.indexOf(topCard.rank);

        return rankIndex === topRankIndex + 1;
    }

    // --- Rendering ---
    function renderGame() {
        // Render Tableau
        const tableauContainer = document.querySelector('.tableau');
        tableauContainer.innerHTML = '';
        gameState.tableau.forEach((pile, pileIndex) => {
            const pileDiv = document.createElement('div');
            pileDiv.classList.add('column');
            pileDiv.addEventListener('click', () => selectTableauPile(pileIndex));
            pile.forEach((card, cardIndex) => {
                const cardElement = card.getHTML();
                cardElement.addEventListener('click', (e) => handleTableauCardClick(e, cardElement, pileIndex, cardIndex));
                pileDiv.appendChild(cardElement);
            });
            tableauContainer.appendChild(pileDiv);
        });

        // Render FreeCells
        const freeCellsContainer = document.querySelector('.cells');
        freeCellsContainer.innerHTML = '';
        gameState.freeCells.forEach((card, index) => {
            const cellDiv = document.createElement('div');
            cellDiv.classList.add('cell', 'free-cell');
            cellDiv.addEventListener('click', () => selectFreeCell(index));
            if (card) {
                const cardElement = card.getHTML();
                cardElement.addEventListener('click', (e) => {
                    e.stopPropagation(); // Prevent cell click from firing
                    selectCard(cardElement, 'freeCell', index, 0);
                });
                cellDiv.appendChild(cardElement);
            }
            freeCellsContainer.appendChild(cellDiv);
        });

        // Render Foundations
        const foundationsContainer = document.querySelector('.foundations');
        foundationsContainer.innerHTML = '';
        gameState.foundations.forEach((pile, index) => {
            const foundationDiv = document.createElement('div');
            foundationDiv.classList.add('cell', 'foundation');
            foundationDiv.addEventListener('click', () => selectFoundation(index));
            if (pile.length > 0) {
                const topCard = pile[pile.length - 1];
                foundationDiv.appendChild(topCard.getHTML());
            }
            foundationsContainer.appendChild(foundationDiv);
        });
    }

    // --- Initial Setup ---
    const newGameButton = document.getElementById('new-game');
    newGameButton.addEventListener('click', startNewGame);
    startNewGame(); // Start a game on load
});
