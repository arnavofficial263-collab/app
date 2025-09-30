import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Shuffle, RotateCcw } from 'lucide-react';

const PuzzleGame = ({ onComplete }) => {
  const [pieces, setPieces] = useState([]);
  const [draggedPiece, setDraggedPiece] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [moves, setMoves] = useState(0);

  const puzzleData = [
    { id: 1, content: "❤️", correctPosition: 0 },
    { id: 2, content: "💕", correctPosition: 1 },
    { id: 3, content: "🥰", correctPosition: 2 },
    { id: 4, content: "😍", correctPosition: 3 },
    { id: 5, content: "💖", correctPosition: 4 },
    { id: 6, content: "🌹", correctPosition: 5 },
    { id: 7, content: "💐", correctPosition: 6 },
    { id: 8, content: "🎂", correctPosition: 7 },
    { id: 9, content: "🎉", correctPosition: 8 }
  ];

  useEffect(() => {
    // Shuffle pieces
    const shuffled = [...puzzleData].sort(() => Math.random() - 0.5);
    setPieces(shuffled.map(piece => ({ ...piece, currentPosition: shuffled.indexOf(piece) })));
  }, []);

  const handleDragStart = (e, piece) => {
    setDraggedPiece(piece);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (!draggedPiece) return;

    const newPieces = [...pieces];
    const draggedIndex = newPieces.findIndex(p => p.id === draggedPiece.id);
    const targetPiece = newPieces[targetIndex];
    
    // Swap positions
    newPieces[draggedIndex] = { ...targetPiece, currentPosition: draggedIndex };
    newPieces[targetIndex] = { ...draggedPiece, currentPosition: targetIndex };
    
    setPieces(newPieces);
    setDraggedPiece(null);
    setMoves(moves + 1);
    
    // Check if puzzle is complete
    const isComplete = newPieces.every(piece => piece.currentPosition === piece.correctPosition);
    if (isComplete) {
      setGameComplete(true);
      setTimeout(() => onComplete(), 2000);
    }
  };

  const shufflePieces = () => {
    const shuffled = [...puzzleData].sort(() => Math.random() - 0.5);
    setPieces(shuffled.map(piece => ({ ...piece, currentPosition: shuffled.indexOf(piece) })));
    setMoves(0);
  };

  if (gameComplete) {
    return (
      <div className="text-center p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border border-rose-200">
        <div className="text-6xl mb-4">🧩</div>
        <h3 className="text-xl font-bold text-rose-600 mb-2">Puzzle Complete!</h3>
        <p className="text-gray-700 mb-4">You solved it in {moves} moves! Just like how perfectly we fit together 💕</p>
        <div className="text-sm text-gray-600">Loading your reward...</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Heart Puzzle 💝</h3>
        <div className="text-sm text-gray-600 mb-2">Moves: {moves}</div>
        <p className="text-xs text-gray-500">Drag and drop to arrange the pieces!</p>
      </div>
      
      <Card className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200 mb-4">
        <div className="grid grid-cols-3 gap-2 max-w-48 mx-auto mb-4">
          {pieces.map((piece, index) => {
            const isCorrect = piece.currentPosition === piece.correctPosition;
            return (
              <div
                key={`${piece.id}-${index}`}
                className={`aspect-square border-2 rounded-lg flex items-center justify-center text-2xl cursor-move transition-all duration-300 ${
                  isCorrect 
                    ? 'border-green-300 bg-green-100' 
                    : 'border-gray-300 bg-white hover:border-rose-300 hover:bg-rose-50'
                }`}
                draggable
                onDragStart={(e) => handleDragStart(e, piece)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
              >
                {piece.content}
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <Button
            onClick={shufflePieces}
            variant="outline"
            size="sm"
            className="text-rose-600 border-rose-300 hover:bg-rose-50"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Shuffle Again
          </Button>
        </div>
      </Card>
      
      <div className="text-center text-xs text-gray-500">
        Arrange the emojis to complete our love story! 💖
      </div>
    </div>
  );
};

export default PuzzleGame;