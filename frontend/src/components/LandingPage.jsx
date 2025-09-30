import React from 'react';
import { Button } from './ui/button';
import { Heart, Gift } from 'lucide-react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="text-center max-w-2xl mx-auto w-full">
        <div className="mb-6 sm:mb-8 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-rose-100">
            <Gift className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-rose-500 animate-bounce" />
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-red-500 bg-clip-text text-transparent mb-4 leading-tight">
              Happy 16th Birthday!
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-2 font-medium">
              To My Beautiful Girlfriend
            </p>
            <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed px-2">
              I made something special for you... 💕<br />
              16 reasons why I love you, for your 16th birthday
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 bg-rose-100 px-3 sm:px-4 py-2 rounded-full">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 fill-current animate-pulse" />
                <span className="text-rose-700 font-medium text-sm sm:text-base">Made with Love</span>
              </div>
              <div className="bg-pink-100 px-3 sm:px-4 py-2 rounded-full">
                <span className="text-pink-700 font-medium text-sm sm:text-base">From Your Long Distance Love</span>
              </div>
            </div>

            <Button 
              onClick={onStart}
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold py-4 sm:py-6 px-8 sm:px-12 rounded-xl sm:rounded-2xl text-base sm:text-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl touch-manipulation"
            >
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 fill-current animate-pulse" />
              Open Your Surprise
            </Button>
          </div>
        </div>
        
        <div className="text-xs sm:text-sm text-gray-500 mt-6 sm:mt-8 px-4">
          <p>Click above to discover why you mean the world to me 💖</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;