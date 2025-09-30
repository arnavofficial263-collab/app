import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { wordGameData } from '../../mock';
import { Heart, CheckCircle } from 'lucide-react';

const WordGame = ({ onComplete }) => {
  const [currentSentence, setCurrentSentence] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  const handleAnswerSelect = (answerIndex) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    setTimeout(() => {
      if (currentSentence < wordGameData.sentences.length - 1) {
        setCurrentSentence(currentSentence + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameComplete(true);
        setTimeout(() => onComplete(), 2000);
      }
    }, 2000);
  };

  if (gameComplete) {
    return (
      <div className="text-center p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border border-rose-200">
        <div className="text-6xl mb-4">💖</div>
        <h3 className="text-xl font-bold text-rose-600 mb-2">You Complete Me!</h3>
        <p className="text-gray-700 mb-4">Just like you complete every sentence in my heart 💕</p>
        <div className="text-sm text-gray-600">Loading your special message...</div>
      </div>
    );
  }

  const sentence = wordGameData.sentences[currentSentence];

  return (
    <div className="p-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Complete My Heart 💝</h3>
        <div className="text-sm text-gray-600">
          Sentence {currentSentence + 1} of {wordGameData.sentences.length}
        </div>
      </div>
      
      <Card className="p-6 bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200 mb-4">
        <div className="text-center mb-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">
            "{sentence.text}"
          </h4>
          <p className="text-sm text-gray-600">Choose what completes this sentence:</p>
        </div>
        
        <div className="space-y-2">
          {sentence.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === index ? "default" : "outline"}
              className={`w-full text-center transition-all duration-300 ${
                showResult && index === sentence.correct
                  ? 'bg-green-100 border-green-300 text-green-700'
                  : selectedAnswer === index
                  ? 'bg-rose-500 text-white'
                  : 'hover:bg-rose-50 hover:border-rose-300'
              }`}
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
            >
              {showResult && index === sentence.correct && (
                <CheckCircle className="w-4 h-4 mr-2" />
              )}
              {option}
            </Button>
          ))}
        </div>
      </Card>
      
      {showResult && (
        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <div className="text-center">
            <Heart className="w-6 h-6 text-rose-500 mx-auto mb-2 fill-current animate-pulse" />
            <p className="text-sm text-gray-700 font-medium">
              Perfect! That's exactly how I feel 💕
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default WordGame;