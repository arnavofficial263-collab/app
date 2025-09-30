import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import * as LucideIcons from 'lucide-react';

const ReasonCard = ({ reason, index, isRevealed, onReveal, totalReasons }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  
  const IconComponent = LucideIcons[reason.icon] || LucideIcons.Heart;
  
  const handleReveal = () => {
    setIsAnimating(true);
    setTimeout(() => {
      onReveal();
      setIsAnimating(false);
    }, 300);
  };
  
  if (!isRevealed) {
    return (
      <Card className="p-6 bg-gradient-to-br from-rose-100 to-pink-100 border-rose-200 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
            onClick={handleReveal}>
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-rose-300 to-pink-300 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-2xl font-bold text-white">#{index}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Reason #{index}</h3>
          <p className="text-gray-600 mb-4">Click to reveal why I love you</p>
          <Button 
            variant="outline" 
            size="sm"
            className="border-rose-300 text-rose-600 hover:bg-rose-50 transition-all duration-300"
          >
            Reveal 💕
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
            Reason #{index} of {totalReasons}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">{reason.title}</h3>
        <p className="text-gray-700 leading-relaxed text-base">{reason.description}</p>
      </div>
    </Card>
  );
};

export default ReasonCard;