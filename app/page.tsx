'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Home, RotateCcw, Trophy } from 'lucide-react';

const LETTER_TO_ANIMAL = {
  'A': { name: 'Ant', emoji: '🐜', color: '#FF6B6B' },
  'B': { name: 'Bee', emoji: '🐝', color: '#FFD93D' },
  'C': { name: 'Cat', emoji: '🐱', color: '#FF8FB1' },
  'D': { name: 'Dog', emoji: '🐕', color: '#A8E6CF' },
  'E': { name: 'Elephant', emoji: '🐘', color: '#B4A7D6' },
  'F': { name: 'Frog', emoji: '🐸', color: '#95E1D3' },
  'G': { name: 'Giraffe', emoji: '🦒', color: '#FECA57' },
  'H': { name: 'Horse', emoji: '🐴', color: '#DDA15E' },
  'I': { name: 'Iguana', emoji: '🦎', color: '#90EE90' },
  'J': { name: 'Jaguar', emoji: '🐆', color: '#FFA07A' },
};

export default function LetterAnimalGame() {
  const [gameState, setGameState] = useState('home');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [currentLetter, setCurrentLetter] = useState('');
  const [options, setOptions] = useState([]);
  const [feedback, setFeedback] = useState({ show: false, correct: false, message: '' });
  const [draggedItem, setDraggedItem] = useState(null);
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  const [celebration, setCelebration] = useState(false);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setAttempts(0);
    nextProblem();
  };

  const nextProblem = () => {
    const letters = Object.keys(LETTER_TO_ANIMAL);
    const correct = letters[Math.floor(Math.random() * letters.length)];
    setCurrentLetter(correct);
    
    const wrongLetters = letters.filter(l => l !== correct);
    const wrongs = [];
    while (wrongs.length < 2) {
      const random = wrongLetters[Math.floor(Math.random() * wrongLetters.length)];
      if (!wrongs.includes(random)) wrongs.push(random);
    }
    
    const choices = [correct, ...wrongs].sort(() => Math.random() - 0.5);
    setOptions(choices);
    setFeedback({ show: false, correct: false, message: '' });
    setCelebration(false);
  };

  const handleDragStart = (e, letter) => {
    setDraggedItem(letter);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsOverDropZone(true);
  };

  const handleDragLeave = () => {
    setIsOverDropZone(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOverDropZone(false);
    
    if (draggedItem === currentLetter) {
      handleCorrect();
    } else {
      handleIncorrect(draggedItem);
    }
    setDraggedItem(null);
  };

  const handleCorrect = () => {
    setScore(score + 1);
    setAttempts(attempts + 1);
    setFeedback({ 
      show: true, 
      correct: true, 
      message: '✨ Amazing! You got it!' 
    });
    setCelebration(true);
    
    setTimeout(() => {
      nextProblem();
    }, 2000);
  };

  const handleIncorrect = (chosen) => {
    setAttempts(attempts + 1);
    const chosenAnimal = LETTER_TO_ANIMAL[chosen]?.name || 'Unknown';
    const correctAnimal = LETTER_TO_ANIMAL[currentLetter]?.name || '';
    setFeedback({ 
      show: true, 
      correct: false, 
      message: `Oops! That was ${chosenAnimal}. Try ${correctAnimal}!` 
    });
    
    setTimeout(() => {
      setFeedback({ show: false, correct: false, message: '' });
    }, 2000);
  };

  if (gameState === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-yellow-300 flex items-center justify-center p-4">
        <div className="text-center animate-fade-in">
          <div className="mb-8 animate-bounce">
            <Sparkles className="w-24 h-24 mx-auto text-yellow-400 drop-shadow-lg" />
          </div>
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg animate-slide-down" 
              style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            🐾 Letter Match Game 🐾
          </h1>
          <p className="text-2xl text-white mb-8 drop-shadow animate-slide-up" 
             style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            Drag the animal to match the letter!
          </p>
          <button
            onClick={startGame}
            className="bg-green-500 hover:bg-green-600 text-white text-3xl font-bold py-6 px-12 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 animate-pulse"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
          >
            🎮 Start Game
          </button>
        </div>
      </div>
    );
  }

  const currentAnimal = LETTER_TO_ANIMAL[currentLetter];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 via-purple-200 to-pink-300 p-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl p-4 flex justify-between items-center">
          <div className="flex gap-3">
            <button
              onClick={() => setGameState('home')}
              className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
            >
              <Home className="w-5 h-5" /> Home
            </button>
            <button
              onClick={() => { setScore(0); setAttempts(0); nextProblem(); }}
              className="bg-blue-400 hover:bg-blue-500 text-white px-6 py-3 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" /> Reset
            </button>
          </div>
          <div className="flex items-center gap-3 text-xl font-bold text-gray-700">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span>Score: {score} | Tries: {attempts}</span>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="max-w-6xl mx-auto">
        {/* Drop Zone */}
        <div className="mb-8 animate-slide-down">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-8 border-8 transition-all duration-300 ${
              isOverDropZone 
                ? 'border-yellow-400 scale-105 bg-yellow-50' 
                : feedback.show && feedback.correct
                ? 'border-green-400 bg-green-50'
                : feedback.show && !feedback.correct
                ? 'border-red-400 bg-red-50'
                : 'border-purple-300'
            }`}
          >
            <p className="text-center text-2xl font-bold text-gray-700 mb-4"
               style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              🎯 Match this letter:
            </p>
            <div className="flex justify-center items-center gap-4">
              <div className={`text-9xl font-bold text-purple-600 drop-shadow-lg ${celebration ? 'animate-bounce' : ''}`}
                   style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                {currentLetter}
              </div>
              <div className={`text-9xl font-bold text-orange-500 drop-shadow-lg ${celebration ? 'animate-bounce' : ''}`}
                   style={{ fontFamily: 'Comic Sans MS, cursive', animationDelay: '100ms' }}>
                {currentLetter.toLowerCase()}
              </div>
            </div>
            {celebration && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute text-4xl animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 0.5}s`,
                      animationDuration: `${1 + Math.random()}s`
                    }}
                  >
                    ⭐
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Feedback */}
        {feedback.show && (
          <div className={`mb-6 text-center animate-bounce`}>
            <div className={`inline-block px-8 py-4 rounded-full text-2xl font-bold shadow-xl ${
              feedback.correct ? 'bg-green-400 text-white' : 'bg-red-400 text-white'
            }`} style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              {feedback.message}
            </div>
          </div>
        )}

        {/* Options */}
        <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
          {options.map((letter, index) => {
            const animal = LETTER_TO_ANIMAL[letter];
            return (
              <div
                key={letter}
                draggable
                onDragStart={(e) => handleDragStart(e, letter)}
                className="cursor-move transform hover:scale-110 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`bg-white rounded-3xl shadow-2xl p-6 border-4 hover:border-yellow-400 transition-all`}
                     style={{ borderColor: animal.color }}>
                  <div className="text-8xl text-center mb-3 animate-wiggle">
                    {animal.emoji}
                  </div>
                  <div className="text-center text-2xl font-bold"
                       style={{ color: animal.color, fontFamily: 'Comic Sans MS, cursive' }}>
                    {animal.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-down {
          from { transform: translateY(-30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }
        @keyframes float {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-down {
          animation: slide-down 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        .animate-wiggle:hover {
          animation: wiggle 0.5s ease-in-out;
        }
        .animate-float {
          animation: float 2s ease-out forwards;
        }
      `}</style>
    </div>
  );
}