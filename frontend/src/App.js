import React, { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import ReasonsGrid from './components/ReasonsGrid';
import { Toaster } from './components/ui/toaster';

const App = () => {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' or 'reasons'
  
  const handleStart = () => {
    setCurrentView('reasons');
  };
  
  const handleBack = () => {
    setCurrentView('landing');
  };
  
  return (
    <div className="App">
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