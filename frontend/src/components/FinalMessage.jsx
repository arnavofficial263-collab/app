import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { birthdayMessage } from '../mock';
import { Heart, ArrowLeft, Sparkles, Gift } from 'lucide-react';

const FinalMessage = ({ onBack }) => {
  const [showMessage, setShowMessage] = useState(false);
  const [showButton, setShowButton] = useState(false);
  
  useEffect(() => {
    const timer1 = setTimeout(() => setShowMessage(true), 500);
    const timer2 = setTimeout(() => setShowButton(true), 2000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <Button 
          onClick={onBack}
          variant="ghost" 
          className="absolute top-4 left-4 text-rose-600 hover:text-rose-700 hover:bg-rose-100"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Button>
        
        {/* Celebration Animation */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400 via-pink-400 to-red-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="relative flex justify-center items-center mb-6">
            <Gift className="w-20 h-20 text-rose-500 animate-bounce mr-4" />
            <Sparkles className="w-16 h-16 text-pink-500 animate-pulse" />
            <Heart className="w-18 h-18 text-red-500 fill-current animate-pulse ml-4" />
          </div>
        </div>
        
        {/* Final Message Card */}
        <Card className={`bg-white/90 backdrop-blur-sm border-rose-200 shadow-2xl rounded-3xl transition-all duration-1000 transform ${
          showMessage ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'
        }`}>
          <div className="p-8 md:p-12">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-red-500 bg-clip-text text-transparent mb-6">
              {birthdayMessage.title}
            </h1>
            
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 mb-8 border border-rose-100">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed whitespace-pre-line">
                {birthdayMessage.message}
              </p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <div className="bg-rose-100 px-6 py-3 rounded-full">
                <span className="text-rose-700 font-bold text-lg">16 Reasons ✓</span>
              </div>
              <div className="bg-pink-100 px-6 py-3 rounded-full">
                <span className="text-pink-700 font-bold text-lg">16th Birthday ✓</span>
              </div>
              <div className="bg-red-100 px-6 py-3 rounded-full">
                <span className="text-red-700 font-bold text-lg">Infinite Love ∞</span>
              </div>
            </div>
            
            {showButton && (
              <div className="space-y-4 animate-fade-in">
                <p className="text-gray-600 text-lg font-medium">
                  Distance means nothing when someone means everything 💕
                </p>
                <Button 
                  onClick={onBack}
                  size="lg"
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-6 px-12 rounded-2xl text-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <Heart className="w-6 h-6 mr-3 fill-current animate-pulse" />
                  Read Again
                </Button>
              </div>
            )}
          </div>
        </Card>
        
        {/* Footer */}
        <div className="mt-8 text-gray-500">
          <p className="text-sm">Created with 💖 for the most amazing person in my world</p>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FinalMessage;