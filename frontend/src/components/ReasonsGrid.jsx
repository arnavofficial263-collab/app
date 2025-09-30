import React, { useState, useEffect } from 'react';
import ReasonCard from './ReasonCard';
import FinalMessage from './FinalMessage';
import { mockReasons } from '../mock';
import { Button } from './ui/button';
import { ArrowLeft, Heart } from 'lucide-react';

const ReasonsGrid = ({ onBack }) => {
  const [revealedReasons, setRevealedReasons] = useState([]);
  const [showFinal, setShowFinal] = useState(false);
  
  const handleRevealReason = (reasonId) => {
    if (!revealedReasons.includes(reasonId)) {
      const newRevealed = [...revealedReasons, reasonId];
      setRevealedReasons(newRevealed);
      
      // Show final message when all reasons are revealed
      if (newRevealed.length === mockReasons.length) {
        setTimeout(() => setShowFinal(true), 1000);
      }
    }
  };
  
  const revealedCount = revealedReasons.length;
  const progress = (revealedCount / mockReasons.length) * 100;
  
  if (showFinal) {
    return <FinalMessage onBack={onBack} />;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <Button 
            onClick={onBack}
            variant="ghost" 
            className="absolute top-4 left-4 text-rose-600 hover:text-rose-700 hover:bg-rose-100"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-rose-100 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">
              16 Reasons Why I Love You
            </h2>
            
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 font-medium">Progress</span>
                <span className="text-rose-600 font-bold">{revealedCount} / {mockReasons.length}</span>
              </div>
              <div className="w-full bg-rose-100 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-rose-500 to-pink-500 h-3 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Heart className="w-5 h-5 text-rose-500 fill-current animate-pulse" />
              <span>Click on each card to discover why you're so special</span>
            </div>
          </div>
        </div>
        
        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-0">
          {mockReasons.map((reason) => (
            <ReasonCard
              key={reason.id}
              reason={reason}
              index={reason.id}
              totalReasons={mockReasons.length}
              isRevealed={revealedReasons.includes(reason.id)}
              onReveal={() => handleRevealReason(reason.id)}
            />
          ))}
        </div>
        
        {revealedCount > 0 && revealedCount < mockReasons.length && (
          <div className="text-center mt-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-rose-100 inline-block">
              <p className="text-gray-700 font-medium">
                Keep going! {mockReasons.length - revealedCount} more reason{mockReasons.length - revealedCount !== 1 ? 's' : ''} to discover 💕
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReasonsGrid;