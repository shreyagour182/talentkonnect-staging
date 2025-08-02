import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import JigsawPuzzle from './modules/JigsawPuzzle/JigsawPuzzle';
import ReferralTracker from './modules/ReferralTracker/ReferralTracker';

function App() {
  const activeLinkClass = "bg-indigo-600 text-white";
  const inactiveLinkClass = "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700";

  return (
    <div className="min-h-screen font-sans text-gray-800">
      <header className="bg-white shadow-sm">
        <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600">TalentKonnect</h1>
          <div className="flex items-center space-x-2 rounded-lg bg-gray-100 p-1">
            <NavLink
              to="/modules/jigsaw-ui"
              className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200`}
            >
              Jigsaw Puzzle
            </NavLink>
            <NavLink
              to="/modules/referral"
              className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200`}
            >
              Referral Tracker
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        <Routes>
          <Route path="/modules/jigsaw-ui" element={<JigsawPuzzle />} />
          <Route path="/modules/referral" element={<ReferralTracker />} />
          <Route path="/" element={
             <div className="text-center mt-20">
                <h2 className="text-3xl font-semibold">Assessment Home</h2>
                <p className="text-gray-500 mt-2">Upar diye gaye links se modules select karein.</p>
             </div>
            } />
        </Routes>
      </main>
    </div>
  );
}

export default App;
