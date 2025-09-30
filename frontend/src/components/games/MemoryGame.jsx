import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import * as LucideIcons from 'lucide-react';
import { memoryGameData } from '../../mock';

const MemoryGame = ({ onComplete }) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Shuffle cards and assign unique indexes
    const shuffled = [...memoryGameData.cards].sort(() => Math.random() - 0.5);
    setCards(shuffled.map((card, index) => ({ 
      ...card, 
      uniqueId: `${card.id}-${index}`,
      index, 
      flipped: false,
      matched: false
    })));
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2 && !isProcessing) {
      setIsProcessing(true);
      setMoves(prev => prev + 1);
      
      const [firstIndex, secondIndex] = flippedCards;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];
      
      if (firstCard && secondCard && firstCard.icon === secondCard.icon) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.index === firstIndex || card.index === secondIndex 
              ? { ...card, matched: true, flipped: true }
              : card
          ));
          setMatchedPairs(prev => prev + 1);
          setFlippedCards([]);
          setIsProcessing(false);
          
          // Check if game is complete
          if (matchedPairs + 1 >= memoryGameData.cards.length / 2) {
            setGameComplete(true);
            setTimeout(() => onComplete(), 1500);
          }
        }, 800);
      } else {
        // No match - flip back
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.index === firstIndex || card.index === secondIndex 
              ? { ...card, flipped: false }
              : card
          ));
          setFlippedCards([]);
          setIsProcessing(false);
        }, 800);
      }
    }
  }, [flippedCards, cards, matchedPairs, onComplete, isProcessing]);

  const handleCardClick = (index) => {
    if (isProcessing || flippedCards.length >= 2 || cards[index]?.flipped || cards[index]?.matched) {
      return;
    }
    
    setCards(prev => prev.map(card => 
      card.index === index ? { ...card, flipped: true } : card
    ));
    setFlippedCards(prev => [...prev, index]);
  };

  if (gameComplete) {
    return (
      <div className="text-center p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border border-rose-200">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-xl font-bold text-rose-600 mb-2">Perfect Match!</h3>
        <p className="text-gray-700 mb-4">Just like us! You completed it in {moves} moves 💕</p>
        <div className="text-sm text-gray-600">Revealing your special message...</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Memory Game 💝</h3>
        <div className="flex justify-center gap-4 text-sm text-gray-600">
          <span>Moves: {moves}</span>
          <span>Pairs: {matchedPairs}/{memoryGameData.cards.length / 2}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-2 max-w-xs sm:max-w-sm mx-auto touch-manipulation">
        {cards.map((card) => {
          const IconComponent = LucideIcons[card.icon];
          const isFlipped = card.flipped || card.matched;
          return (
            <Card 
              key={card.uniqueId}
              className={`aspect-square p-2 cursor-pointer transition-all duration-300 transform touch-manipulation select-none ${
                isFlipped
                  ? 'bg-gradient-to-br from-rose-200 to-pink-200 scale-105 border-rose-300' 
                  : 'bg-gradient-to-br from-gray-200 to-gray-300 hover:scale-105 active:scale-95 border-gray-300'
              } ${isProcessing ? 'pointer-events-none' : ''}`}
              onClick={() => handleCardClick(card.index)}
              onTouchEnd={(e) => {
                e.preventDefault();
                handleCardClick(card.index);
              }}
            >
              <div className="h-full flex items-center justify-center">
                {isFlipped ? (
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600" />
                ) : (
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-400 rounded"></div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      
      <p className="text-center text-sm text-gray-600 mt-4">
        Find matching pairs! Each match represents something I love about us 💕
      </p>
    </div>
  );
};

export default MemoryGame;