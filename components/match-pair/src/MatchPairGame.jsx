import React, { useState, useEffect } from 'react';
import './MatchPairGame.css';

const initialEmojis = ['❤️', '🍀', '🌎', '🍎', '⚽️', '🚗', '⛵️', '💎'];

const shuffleArray = (list) => {
  const copy = [...list];
  const n = list.length;
  for (let i = n - 1; i >= 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [copy[j], copy[i]] = [copy[j], copy[i]];
  }

  return copy;
}

const generatePairs = () => {
  const allValue = [...initialEmojis, ...initialEmojis];
  const shuffledValue = shuffleArray(allValue);
  return shuffledValue.map((value, id) => ({
    id,
    value,
    revealed: false,
    matched: false
  }))
}

const MatchPairGame = () => {
  const [cards, setCards] = useState([]); // Each card: { id, value, revealed, matched }
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    // TODO: Shuffle the emoji list and initialize the cards array
    setCards([...generatePairs()]);
  }, []);

  useEffect(() => {
    if (firstCard && secondCard) {
      if (firstCard.value === secondCard.value) {
        setCards((prev) => {
          const temp = [...prev];
          temp[firstCard.id].matched = true;
          temp[secondCard.id].matched = true;

          setFirstCard(null);
          setSecondCard(null);

          return temp;
        });
      }
      else {
        setTimeout(() => setCards((prev) => {
          const temp = [...prev];
          temp[firstCard.id].revealed = false;
          temp[secondCard.id].revealed = false;

          setFirstCard(null);
          setSecondCard(null);

          return temp;
        }), 1000);
      }
    }
    setWon(cards.every((card) => card.matched));
  }, [cards])

  const handleClick = (card) => {
    // TODO: Handle card click logic here
    if (!firstCard) {
      setFirstCard(card);
      setCards((prev) => {
        const temp = [...prev];
        temp[card.id].revealed = true;
        return temp;
      });
    }
    else {
      setMoves((prev) => prev + 1);
      setSecondCard(card);
      setCards((prev) => {
        const temp = [...prev];
        temp[card.id].revealed = true;
        return temp;
      });
    }
  };

  const resetGame = () => {
    // TODO: Reset the game to initial state
    setCards([...generatePairs()]);
    setFirstCard(null);
    setSecondCard(null);
    setMoves(0);
    setWon(false);
  };

  return (
    <div className="game-container">
      <h1>Match Pair Game</h1>
      <div className="grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`card ${card.revealed || card.matched ? 'revealed' : ''}`}
            onClick={() => handleClick(card)}
          >
            {(card.revealed || card.matched) && card.value}
          </div>
        ))}
      </div>
      <p>Moves: {moves}</p>
      {won && <p className="won">🎉 You won!</p>}
      <button onClick={resetGame}>Reset</button>
    </div>
  );
};

export default MatchPairGame;
