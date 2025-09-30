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
    if (!audioRef.current || !audioFile) return;\n    \n    if (isPlaying) {\n      audioRef.current.pause();\n    } else {\n      audioRef.current.play().catch(console.error);\n    }\n    setIsPlaying(!isPlaying);\n  };\n  \n  const handleFileUpload = (e) => {\n    const file = e.target.files[0];\n    if (file && file.type.startsWith('audio/')) {\n      const url = URL.createObjectURL(file);\n      setAudioFile(url);\n      \n      // If we're in the reasons view, start playing automatically\n      if (currentView === 'reasons') {\n        setTimeout(() => {\n          if (audioRef.current) {\n            audioRef.current.play().catch(console.error);\n            setIsPlaying(true);\n          }\n        }, 100);\n      }\n    }\n  };\n  \n  useEffect(() => {\n    if (audioRef.current && audioFile) {\n      audioRef.current.loop = true;\n      audioRef.current.volume = 0.3; // Set to 30% volume\n    }\n  }, [audioFile]);\n  \n  return (\n    <div className=\"App\">\n      {/* Music Upload and Controls */}\n      <div className=\"fixed top-4 right-4 z-50 flex flex-col gap-2\">\n        {!audioFile && (\n          <div className=\"bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-rose-200\">\n            <Button\n              onClick={() => fileInputRef.current?.click()}\n              size=\"sm\"\n              className=\"bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white\"\n            >\n              <Upload className=\"w-4 h-4 mr-2\" />\n              Add Music\n            </Button>\n            <p className=\"text-xs text-gray-600 mt-1\">Upload an MP3 file</p>\n          </div>\n        )}\n        \n        {audioFile && (\n          <Button\n            onClick={toggleMusic}\n            size=\"sm\"\n            variant=\"outline\"\n            className=\"bg-white/90 backdrop-blur-sm border-rose-200 hover:bg-rose-50\"\n          >\n            {isPlaying ? (\n              <Volume2 className=\"w-4 h-4 text-rose-600\" />\n            ) : (\n              <VolumeX className=\"w-4 h-4 text-gray-600\" />\n            )}\n          </Button>\n        )}\n      </div>\n      \n      {/* Hidden file input */}\n      <input\n        ref={fileInputRef}\n        type=\"file\"\n        accept=\"audio/*\"\n        onChange={handleFileUpload}\n        className=\"hidden\"\n      />\n      \n      {/* Background audio */}\n      {audioFile && (\n        <audio ref={audioRef} src={audioFile} preload=\"auto\" />\n      )}\n      \n      {/* Main content */}\n      {currentView === 'landing' ? (\n        <LandingPage onStart={handleStart} />\n      ) : (\n        <ReasonsGrid onBack={handleBack} />\n      )}\n      <Toaster />\n    </div>\n  );\n};\n\nexport default App;