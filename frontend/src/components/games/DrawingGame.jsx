import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Brush, Eraser, RotateCcw, Heart } from 'lucide-react';

const DrawingGame = ({ onComplete }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(5);
  const [brushColor, setBrushColor] = useState('#e11d48');
  const [isEraser, setIsEraser] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const startDrawing = (e) => {
    setIsDrawing(true);
    draw(e);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    ctx.lineWidth = brushSize;
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = brushColor;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const finishDrawing = () => {
    setGameComplete(true);
    setTimeout(() => onComplete(), 2000);
  };

  if (gameComplete) {
    return (
      <div className="text-center p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border border-rose-200">
        <div className="text-6xl mb-4">🎨</div>
        <h3 className="text-xl font-bold text-rose-600 mb-2">Beautiful Art!</h3>
        <p className="text-gray-700 mb-4">Your creativity is one of the many reasons I love you! 💕</p>
        <div className="text-sm text-gray-600">Saving your masterpiece...</div>
      </div>
    );
  }

  const colors = ['#e11d48', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ef4444', '#06b6d4'];

  return (
    <div className="p-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Draw Our Love 💝</h3>
        <p className="text-sm text-gray-600">Create something that represents us!</p>
      </div>
      
      <Card className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200">
        <div className="mb-4 flex flex-wrap justify-center items-center gap-2">
          <div className="flex gap-1">
            {colors.map(color => (
              <button
                key={color}
                className={`w-6 h-6 rounded-full border-2 ${
                  brushColor === color ? 'border-gray-800' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color }}
                onClick={() => {
                  setBrushColor(color);
                  setIsEraser(false);
                }}
              />
            ))}
          </div>
          
          <div className="flex gap-2 ml-2">
            <Button
              size="sm"
              variant={isEraser ? "default" : "outline"}
              onClick={() => setIsEraser(!isEraser)}
              className="p-2"
            >
              <Eraser className="w-4 h-4" />
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              onClick={clearCanvas}
              className="p-2"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="mb-4 text-center">
          <label className="text-sm text-gray-600 mr-2">Brush Size:</label>
          <input
            type="range"
            min="1"
            max="20"
            value={brushSize}
            onChange={(e) => setBrushSize(e.target.value)}
            className="w-20"
          />
          <span className="text-sm text-gray-600 ml-2">{brushSize}px</span>
        </div>
        
        <canvas
          ref={canvasRef}
          width={300}
          height={200}
          className="border border-gray-300 rounded mx-auto block cursor-crosshair bg-white"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={(e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousedown', {
              clientX: touch.clientX,
              clientY: touch.clientY
            });
            startDrawing(mouseEvent);
          }}
          onTouchMove={(e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousemove', {
              clientX: touch.clientX,
              clientY: touch.clientY
            });
            draw(mouseEvent);
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            stopDrawing();
          }}
        />
        
        <div className="mt-4 text-center">
          <Button
            onClick={finishDrawing}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white"
          >
            <Heart className="w-4 h-4 mr-2 fill-current" />
            I'm Done Creating!
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default DrawingGame;