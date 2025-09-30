import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import * as LucideIcons from 'lucide-react';
import MemoryGame from './games/MemoryGame';
import QuizGame from './games/QuizGame';
import WordGame from './games/WordGame';
import DrawingGame from './games/DrawingGame';
import PuzzleGame from './games/PuzzleGame';

const ReasonCard = ({ reason, index, isRevealed, onReveal, totalReasons }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  
  const IconComponent = LucideIcons[reason.icon] || LucideIcons.Heart;
  
  const handleReveal = () => {
    if (reason.type === 'message') {
      setIsAnimating(true);
      setTimeout(() => {
        onReveal();
        setIsAnimating(false);
      }, 300);
    } else {
      // It's a game, show the game interface
      setShowGame(true);
    }
  };
  
  const handleGameComplete = () => {
    setGameCompleted(true);
    setShowGame(false);
    setTimeout(() => {
      onReveal();
    }, 500);
  };
  
  const renderGame = () => {
    switch (reason.type) {
      case 'memory-game':
        return <MemoryGame onComplete={handleGameComplete} />;
      case 'quiz-game':
        return <QuizGame onComplete={handleGameComplete} />;
      case 'word-game':
        return <WordGame onComplete={handleGameComplete} />;
      case 'drawing-game':
        return <DrawingGame onComplete={handleGameComplete} />;
      case 'puzzle-game':
        return <PuzzleGame onComplete={handleGameComplete} />;
      default:
        return null;
    }
  };
  
  if (showGame) {
    return (
      <Card className="p-4 bg-gradient-to-br from-white to-rose-50 border-rose-300 shadow-lg">
        {renderGame()}
      </Card>
    );
  }
  
  if (!isRevealed) {
    const isGameCard = reason.type !== 'message';
    return (
      <Card className="p-6 bg-gradient-to-br from-rose-100 to-pink-100 border-rose-200 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
            onClick={handleReveal}>
        <div className="text-center">
          <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center animate-pulse ${
            isGameCard 
              ? 'bg-gradient-to-br from-purple-300 to-pink-300' 
              : 'bg-gradient-to-br from-rose-300 to-pink-300'
          }`}>
            {isGameCard ? (
              <IconComponent className="w-10 h-10 text-white" />
            ) : (
              <span className="text-2xl font-bold text-white">#{index}</span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            {isGameCard ? reason.title : `Reason #${index}`}
          </h3>
          <p className="text-gray-600 mb-4">
            {isGameCard ? 'Click to play!' : 'Click to reveal why I love you'}
          </p>
          <Button 
            variant="outline" 
            size="sm"
            className={`transition-all duration-300 ${
              isGameCard 
                ? 'border-purple-300 text-purple-600 hover:bg-purple-50'
                : 'border-rose-300 text-rose-600 hover:bg-rose-50'
            }`}
          >
            {isGameCard ? 'Play 🎮' : 'Reveal 💕'}
          </Button>
        </div>
      </Card>
    );
  }
  
  return (
    <Card className={`p-6 bg-gradient-to-br from-white to-rose-50 border-rose-300 shadow-lg transition-all duration-500 transform ${
      isAnimating ? 'scale-110 rotate-1' : 'hover:scale-105'
    }`}>
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
          <IconComponent className="w-10 h-10 text-white" />
        </div>
        <div className="mb-4">
          <span className="inline-block bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium mb-2">
            {reason.type === 'message' ? `Reason #${index} of ${totalReasons}` : `Mini Game #${index} Completed! 🎉`}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">{reason.title}</h3>
        <p className="text-gray-700 leading-relaxed text-base">{reason.description}</p>
        {reason.type !== 'message' && gameCompleted && (
          <div className="mt-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
            <div className="text-green-700 font-medium text-sm">
              🎉 Game completed! Thanks for playing with my heart 💚
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ReasonCard;