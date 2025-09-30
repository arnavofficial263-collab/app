import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { quizGameData } from '../../mock';
import { Heart, CheckCircle } from 'lucide-react';

const QuizGame = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const handleAnswerSelect = (answerIndex) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === quizGameData.questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentQuestion < quizGameData.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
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
        <div className="text-6xl mb-4">💕</div>
        <h3 className="text-xl font-bold text-rose-600 mb-2">You Know Me So Well!</h3>
        <p className="text-gray-700 mb-4">You got {score}/{quizGameData.questions.length} right!</p>
        <p className="text-sm text-gray-600">But honestly, just knowing you love me is a perfect score 💖</p>
      </div>
    );
  }

  const question = quizGameData.questions[currentQuestion];

  return (
    <div className="p-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Love Quiz 💝</h3>
        <div className="text-sm text-gray-600">
          Question {currentQuestion + 1} of {quizGameData.questions.length}
        </div>
      </div>
      
      <Card className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200 mb-4">
        <h4 className="text-base font-semibold text-gray-800 mb-4 text-center">
          {question.question}
        </h4>
        
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === index ? "default" : "outline"}
              className={`w-full text-left justify-start transition-all duration-300 ${
                showResult && index === question.correct
                  ? 'bg-green-100 border-green-300 text-green-700'
                  : showResult && selectedAnswer === index && index !== question.correct
                  ? 'bg-red-100 border-red-300 text-red-700'
                  : selectedAnswer === index
                  ? 'bg-rose-500 text-white'
                  : 'hover:bg-rose-50 hover:border-rose-300'
              }`}
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
            >
              {showResult && index === question.correct && (
                <CheckCircle className="w-4 h-4 mr-2" />
              )}
              {option}
            </Button>
          ))}
        </div>
      </Card>
      
      {showResult && (
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div className="text-center">
            <Heart className="w-6 h-6 text-rose-500 mx-auto mb-2 fill-current" />
            <p className="text-sm text-gray-700">{question.explanation}</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default QuizGame;