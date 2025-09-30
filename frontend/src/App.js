import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import ReasonsGrid from './components/ReasonsGrid';
import { Toaster } from './components/ui/toaster';
import { Button } from './components/ui/button';
import { Volume2, VolumeX, Upload } from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  
  const handleStart = () => {
    setCurrentView('reasons');
    // Auto-play music when starting the experience
    if (audioFile && audioRef.current) {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };
  
  const handleBack = () => {
    setCurrentView('landing');
    // Pause music when going back to landing
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };
  
  const toggleMusic = () => {
    if (!audioRef.current || !audioFile) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };
  
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      const url = URL.createObjectURL(file);
      setAudioFile(url);
      
      // If we're in the reasons view, start playing automatically
      if (currentView === 'reasons') {
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play().catch(console.error);
            setIsPlaying(true);
          }
        }, 100);
      }
    }
  };
  
  useEffect(() => {
    if (audioRef.current && audioFile) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3; // Set to 30% volume
    }
  }, [audioFile]);
  
  return (
    <div className="App">
      {/* Music Upload and Controls */}
      <div className="fixed top-2 right-2 sm:top-4 sm:right-4 z-50 flex flex-col gap-2">
        {!audioFile && (
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 sm:p-3 shadow-lg border border-rose-200">
            <Button
              onClick={() => fileInputRef.current?.click()}
              size="sm"
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs sm:text-sm touch-manipulation"
            >
              <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Add Music
            </Button>
            <p className="text-xs text-gray-600 mt-1 hidden sm:block">Upload an MP3 file</p>
          </div>
        )}
        
        {audioFile && (
          <Button
            onClick={toggleMusic}
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm border-rose-200 hover:bg-rose-50 p-2 sm:p-3 touch-manipulation"
          >
            {isPlaying ? (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600" />
            ) : (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            )}
          </Button>
        )}
      </div>
      
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="hidden"
      />
      
      {/* Background audio */}
      {audioFile && (
        <audio ref={audioRef} src={audioFile} preload="auto" />
      )}
      
      {/* Main content */}
      {currentView === 'landing' ? (
        <LandingPage onStart={handleStart} />
      ) : (
        <ReasonsGrid onBack={handleBack} />
      )}
      <Toaster />
    </div>
  );
};

export default App;