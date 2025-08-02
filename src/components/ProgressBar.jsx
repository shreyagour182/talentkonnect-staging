import React from 'react';

const ProgressBar = ({ currentValue, maxValue }) => {
  // Calculate the percentage, ensuring it doesn't go over 100%
  const percentage = Math.min((currentValue / maxValue) * 100, 100);

  return (
    <div>
      {/* Labels for the progress bar */}
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-indigo-700">Referral Progress</span>
        <span className="text-sm font-medium text-indigo-700">{currentValue} / {maxValue} Entries</span>
      </div>
      
      {/* The progress bar container */}
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        {/* The filled part of the progress bar */}
        <div
          className="bg-indigo-600 h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;