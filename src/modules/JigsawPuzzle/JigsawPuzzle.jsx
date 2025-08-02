import React, { useState } from 'react';
import './JigsawPuzzle.css';

// Puzzle ke tiles ka data
const tiles = [
  { id: 1, position: '0% 0%' },
  { id: 2, position: '100% 0%' },
  { id: 3, position: '0% 100%' },
  { id: 4, position: '100% 100%' },
];

const JigsawPuzzle = () => {
  const [completedQuestions, setCompletedQuestions] = useState(0);
  const imageUrl = 'https://images.freeimages.com/variants/Y75aNNHeFo5wupAqkn7mBwGr/624f0dc1dff9bdccab032f93c33e79de78481770e79e21d3b0469daf51f02797'; // Ensure this image is in the /public folder

  const handleCompleteQuestion = () => {
    setCompletedQuestions(prev => (prev < 4 ? prev + 1 : 4));
  };

  const handleReset = () => {
    setCompletedQuestions(0);
  };

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Jigsaw Puzzle UI</h2>
        <p className="text-center text-gray-500 mb-6">Har sahi jawaab par image ka ek tukda reveal hoga.</p>
        
        {/* Puzzle Grid */}
        <div className="puzzle-container shadow-2xl rounded-xl overflow-hidden">
          {tiles.map(tile => {
            const isRevealed = completedQuestions >= tile.id;
            return (
              <div
                key={tile.id}
                className={`puzzle-tile ${isRevealed ? 'is-revealed' : ''}`}
                style={{
                  '--bg-image': `url(${imageUrl})`,
                  '--bg-pos': tile.position,
                }}
                role="img"
                aria-label={`Puzzle piece ${tile.id}`}
              >
                <div className="puzzle-overlay">
                  <span className="text-4xl font-bold text-white opacity-50">?</span>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Controls */}
        <div className="mt-8 text-center">
          <p className="text-lg font-medium text-gray-700 mb-4">
            Sawaal Complete: <span className="font-bold text-indigo-600">{completedQuestions} / 4</span>
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleCompleteQuestion}
              disabled={completedQuestions >= 4}
              className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Sahi Jawaab Dein
            </button>
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors duration-200"
            >
              Reset
            </button>
          </div>
           {completedQuestions === 4 && (
            <p className="mt-6 text-xl font-semibold text-green-600 animate-pulse">
              Badhai ho! Aapne puzzle solve kar liya!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default JigsawPuzzle;
